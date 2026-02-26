/**
 * 输入验证 schemas
 * 用于 API 路由的数据验证
 */

/**
 * 验证字符串长度
 */
export function validateString(value: unknown, min = 1, max = 5000): string | null {
  if (typeof value !== 'string') return '必须是字符串';
  if (value.length < min) return `最少需要 ${min} 个字符`;
  if (value.length > max) return `最多 ${max} 个字符`;

  // 防止XSS攻击 - 检查潜在的脚本标签
  const dangerousPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi,  // onclick, onerror等事件处理器
    /data:\w+\/\w+;base64/gi,  // data URL
  ];

  for (const pattern of dangerousPatterns) {
    if (pattern.test(value)) {
      return '内容包含不允许的字符';
    }
  }

  return null;
}

/**
 * 验证聊天消息
 */
export interface ChatMessageInput {
  message: string;
  history?: Array<{ role: string; content: string }>;
}

export function validateChatMessage(input: unknown): { valid: boolean; error?: string } {
  if (!input || typeof input !== 'object') {
    return { valid: false, error: '无效的请求格式' };
  }

  const data = input as ChatMessageInput;

  // 验证 message
  const messageError = validateString(data.message, 1, 500);
  if (messageError) {
    return { valid: false, error: `消息无效: ${messageError}` };
  }

  // 验证 history（如果存在）
  if (data.history) {
    if (!Array.isArray(data.history)) {
      return { valid: false, error: '历史记录格式错误' };
    }

    if (data.history.length > 20) {  // 限制历史消息数量
      return { valid: false, error: '历史记录过多' };
    }

    for (let i = 0; i < data.history.length; i++) {
      const msg = data.history[i];
      if (typeof msg !== 'object' || msg === null) {
        return { valid: false, error: `历史记录[${i}]格式错误` };
      }
      if (typeof msg.role !== 'string' ||
!['user', 'assistant', 'system'].includes(msg.role)
) {
        return { valid: false, error: `历史记录[${i}]角色无效` };
      }
      const contentError = validateString(msg.content, 0, 1000);
      if (contentError) {
        return { valid: false, error: `历史记录[${i}]内容无效` };
      }
    }
  }

  return { valid: true };
}

/**
 * 验证血压数据
 */
export interface BPDataInput {
  systolic: number;
  diastolic: number;
}

export function validateBPData(input: unknown): { valid: boolean; error?: string } {
  if (!input || typeof input !== 'object') {
    return { valid: false, error: '无效的请求格式' };
  }

  const data = input as BPDataInput;

  if (typeof data.systolic !== 'number' || data.systolic < 50 || data.systolic > 250) {
    return { valid: false, error: '收缩压必须在50-250之间' };
  }

  if (typeof data.diastolic !== 'number' || data.diastolic < 30 || data.diastolic > 150) {
    return { valid: false, error: '舒张压必须在30-150之间' };
  }

  if (data.systolic <= data.diastolic) {
    return { valid: false, error: '收缩压必须大于舒张压' };
  }

  return { valid: true };
}

/**
 * 验证邀请码
 */
export function validateInviteCode(code: unknown): { valid: boolean; error?: string } {
  const error = validateString(code, 4, 10);
  if (error) {
    return { valid: false, error };
  }

  const codeStr = code as string;
  if (!/^[A-Z0-9]+$/.test(codeStr)) {
    return { valid: false, error: '邀请码只能包含大写字母和数字' };
  }

  return { valid: true };
}

/**
 * 验证用户名
 */
export function validateUserName(name: unknown): { valid: boolean; error?: string } {
  const error = validateString(name, 1, 20);
  if (error) {
    return { valid: false, error };
  }

  const nameStr = name as string;
  // 只允许中文、英文字母、数字
  if (!/^[\u4e00-\u9fa5a-zA-Z0-9]+$/.test(nameStr)) {
    return { valid: false, error: '用户名只能包含中文、字母和数字' };
  }

  return { valid: true };
}
