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
