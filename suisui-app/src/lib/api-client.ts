/**
 * API 客户端
 * 统一管理所有 API 调用，包含错误处理、重试逻辑等
 */

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: ApiError;
}

/**
 * API 客户端类
 */
class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || '';
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  /**
   * 设置认证 token
   */
  setAuthToken(token: string) {
    this.defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  /**
   * 清除认证 token
   */
  clearAuthToken() {
    delete this.defaultHeaders['Authorization'];
  }

  /**
   * 通用请求方法
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = endpoint.startsWith('http') ? endpoint : `${this.baseUrl}${endpoint}`;

    const config: RequestInit = {
      ...options,
      headers: {
        ...this.defaultHeaders,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        return {
          error: {
            message: data?.error || data?.message || '请求失败',
            code: data?.code,
            status: response.status,
          },
        };
      }

      return { data };
    } catch (error) {
      console.error('API request failed:', error);
      return {
        error: {
          message: '网络请求失败，请检查网络连接',
        },
      };
    }
  }

  /**
   * GET 请求
   */
  async get<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  /**
   * POST 请求
   */
  async post<T>(endpoint: string, body?: unknown, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * PUT 请求
   */
  async put<T>(endpoint: string, body?: unknown, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * DELETE 请求
   */
  async delete<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }

  /**
   * 带重试的请求
   */
  async requestWithRetry<T>(
    requestFn: () => Promise<ApiResponse<T>>,
    maxRetries = 3,
    delay = 1000
  ): Promise<ApiResponse<T>> {
    let lastError: ApiError | undefined;

    for (let i = 0; i < maxRetries; i++) {
      const result = await requestFn();

      if (!result.error) {
        return result;
      }

      lastError = result.error;

      // 如果是客户端错误（4xx），不重试
      if (result.error.status && result.error.status >= 400 && result.error.status < 500) {
        return result;
      }

      // 等待后重试
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
      }
    }

    return { error: lastError };
  }
}

// 创建单例
export const apiClient = new ApiClient();

// ==================== API 路由定义 ====================

export const apiRoutes = {
  chat: '/api/chat',
  auth: {
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    register: '/api/auth/register',
  },
  health: {
    records: '/api/health/records',
    bp: '/api/health/bp',
  },
  user: {
    profile: '/api/user/profile',
    settings: '/api/user/settings',
  },
  family: {
    info: '/api/family',
    invite: '/api/family/invite',
    join: '/api/family/join',
  },
  medication: {
    list: '/api/medication',
    create: '/api/medication',
    update: (id: string) => `/api/medication/${id}`,
    delete: (id: string) => `/api/medication/${id}`,
  },
} as const;

// ==================== API 函数 ====================

/**
 * 发送聊天消息
 */
export async function sendChatMessage(message: string, history?: Array<{ role: string; content: string }>) {
  return apiClient.post(apiRoutes.chat, { message, history });
}

/**
 * 登录
 */
export async function login(phone: string, code: string) {
  return apiClient.post(apiRoutes.auth.login, { phone, code });
}

/**
 * 获取健康记录
 */
export async function getHealthRecords(params?: { type?: string; limit?: number }) {
  const queryString = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
  return apiClient.get(`${apiRoutes.health.records}${queryString}`);
}

/**
 * 保存血压数据
 */
export async function saveBPData(sys: number, dia: number) {
  return apiClient.post(apiRoutes.health.bp, { sys, dia });
}

// ==================== 用户相关 API ====================

export interface UserData {
  id: string;
  phone: string;
  name: string;
  avatar: string | null;
  petName: string;
  petType: string;
  petHunger: number;
  petEnergy: number;
  petMood: number;
  role: string;
  familyCircleId: string | null;
  familyCircle?: {
    id: string;
    name: string;
    inviteCode: string;
  };
}

/**
 * 获取用户信息
 */
export async function getUser(userId?: string) {
  const query = userId ? `?userId=${userId}` : '';
  return apiClient.get<{ success: boolean; user: UserData }>(`/api/user${query}`);
}

/**
 * 更新用户信息
 */
export async function updateUser(data: {
  userId?: string;
  name?: string;
  avatar?: string;
  petName?: string;
  petType?: string;
  petHunger?: number;
  petEnergy?: number;
  petMood?: number;
}) {
  return apiClient.put<{ success: boolean; user: UserData; message: string }>('/api/user', data);
}

// ==================== 健康数据 API ====================

export interface HealthRecord {
  id: string;
  userId: string;
  type: 'bp' | 'heart_rate' | 'steps' | 'weight';
  value: string;
  recordedAt: string;
}

export interface HealthSummary {
  avgBP: { sys: number; dia: number } | null;
  totalRecords: number;
  bpRecords: number;
}

/**
 * 获取健康数据
 */
export async function getHealthData(params?: { userId?: string; type?: string; days?: number }) {
  const queryParts: string[] = [];
  if (params?.userId) queryParts.push(`userId=${params.userId}`);
  if (params?.type) queryParts.push(`type=${params.type}`);
  if (params?.days) queryParts.push(`days=${params.days}`);
  const query = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';

  return apiClient.get<{ success: boolean; records: HealthRecord[]; summary: HealthSummary }>(`/api/health${query}`);
}

/**
 * 记录健康数据
 */
export async function createHealthRecord(data: {
  userId?: string;
  type: 'bp' | 'heart_rate' | 'steps' | 'weight';
  value: { sys: number; dia: number } | number;
}) {
  return apiClient.post<{ success: boolean; record: HealthRecord; message: string }>('/api/health', data);
}

/**
 * 更新健康记录
 */
export async function updateHealthRecord(id: string, value: { sys: number; dia: number } | number, userId?: string) {
  return apiClient.put<{ success: boolean; record: HealthRecord; message: string }>('/api/health', { id, value, userId });
}

/**
 * 删除健康记录
 */
export async function deleteHealthRecord(id: string, userId?: string) {
  const queryParts: string[] = [`id=${id}`];
  if (userId) queryParts.push(`userId=${userId}`);
  return apiClient.delete<{ success: boolean; message: string }>(`/api/health?${queryParts.join('&')}`);
}

// ==================== 通知 API ====================

export interface NotificationData {
  id: string;
  userId: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: string;
}

/**
 * 获取通知列表
 */
export async function getNotifications(params?: { userId?: string; unreadOnly?: boolean; limit?: number }) {
  const queryParts: string[] = [];
  if (params?.userId) queryParts.push(`userId=${params.userId}`);
  if (params?.unreadOnly) queryParts.push(`unreadOnly=true`);
  if (params?.limit) queryParts.push(`limit=${params.limit}`);
  const query = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';

  return apiClient.get<{ success: boolean; notifications: NotificationData[]; unreadCount: number; total: number }>(`/api/notifications${query}`);
}

/**
 * 创建通知
 */
export async function createNotification(data: {
  userId?: string;
  title: string;
  content: string;
  type?: 'info' | 'warning' | 'success' | 'error';
}) {
  return apiClient.post<{ success: boolean; notification: NotificationData; message: string }>('/api/notifications', data);
}

/**
 * 标记通知为已读
 */
export async function markNotificationRead(notificationId?: string, markAllRead?: boolean, userId?: string) {
  return apiClient.put<{ success: boolean; message: string }>('/api/notifications', {
    notificationId,
    markAllRead,
    userId,
  });
}

/**
 * 删除通知
 */
export async function deleteNotification(id: string) {
  return apiClient.delete<{ success: boolean; message: string }>(`/api/notifications?id=${id}`);
}

// ==================== 药品管理 API ====================

export interface MedicationData {
  id: string;
  userId: string;
  name: string;
  time: string;
  dosage: string | null;
  enabled: boolean;
  createdAt: string;
}

/**
 * 获取药品列表
 */
export async function getMedications(params?: { enabledOnly?: boolean }) {
  const queryParts: string[] = [];
  if (params?.enabledOnly) queryParts.push('enabledOnly=true');
  const query = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';

  return apiClient.get<{ success: boolean; medications: MedicationData[]; total: number }>(`/api/medication${query}`);
}

/**
 * 创建药品提醒
 */
export async function createMedication(data: {
  name: string;
  time: string;
  dosage?: string;
  enabled?: boolean;
}) {
  return apiClient.post<{ success: boolean; medication: MedicationData; message: string }>('/api/medication', data);
}

/**
 * 更新药品提醒
 */
export async function updateMedication(id: string, data: {
  name?: string;
  time?: string;
  dosage?: string;
  enabled?: boolean;
}) {
  return apiClient.put<{ success: boolean; medication: MedicationData; message: string }>('/api/medication', { id, ...data });
}

/**
 * 删除药品提醒
 */
export async function deleteMedication(id: string) {
  return apiClient.delete<{ success: boolean; message: string }>(`/api/medication?id=${id}`);
}

// ==================== 家庭圈 API ====================

export interface FamilyMember {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
}

export interface FamilyCircleData {
  id: string;
  name: string;
  inviteCode: string;
  createdAt?: string;
}

export interface FamilyInfoResponse {
  success: boolean;
  hasFamilyCircle: boolean;
  familyCircle: FamilyCircleData | null;
  members: FamilyMember[];
  memberCount?: number;
}

/**
 * 获取家庭圈信息
 */
export async function getFamilyInfo(userId?: string) {
  const query = userId ? `?userId=${userId}` : '';
  return apiClient.get<FamilyInfoResponse>(`/api/family${query}`);
}

/**
 * 创建家庭圈
 */
export async function createFamilyCircle(name: string, userId?: string) {
  return apiClient.post<{ success: boolean; familyCircle: FamilyCircleData; message: string }>('/api/family', {
    name,
    userId,
  });
}

/**
 * 加入家庭圈
 */
export async function joinFamilyCircle(inviteCode: string, userId?: string) {
  return apiClient.put<{ success: boolean; familyCircle: FamilyCircleData; message: string }>('/api/family', {
    inviteCode,
    userId,
  });
}

/**
 * 退出家庭圈
 */
export async function leaveFamilyCircle(userId?: string) {
  const query = userId ? `?userId=${userId}` : '';
  return apiClient.delete<{ success: boolean; message: string }>(`/api/family${query}`);
}
