/**
 * 验证函数测试
 * 使用 Jest 或 Vitest 运行
 */

import { describe, it, expect } from 'vitest';
import {
  validateString,
  validateChatMessage,
  validateBPData,
  validateInviteCode,
  validateUserName,
} from '../validation';

describe('validateString', () => {
  it('应该接受有效的字符串', () => {
    expect(validateString('Hello', 1, 100)).toBe(null);
  });

  it('应该拒绝非字符串输入', () => {
    expect(validateString(123, 1, 100)).toBe('必须是字符串');
    expect(validateString(null, 1, 100)).toBe('必须是字符串');
    expect(validateString(undefined, 1, 100)).toBe('必须是字符串');
  });

  it('应该检查最小长度', () => {
    expect(validateString('', 1, 100)).toBe('最少需要 1 个字符');
    expect(validateString('Hi', 3, 100)).toBe('最少需要 3 个字符');
  });

  it('应该检查最大长度', () => {
    expect(validateString('a'.repeat(101), 1, 100)).toBe('最多 100 个字符');
  });

  it('应该拒绝脚本标签', () => {
    expect(validateString('<script>alert("xss")</script>', 1, 100)).toBe('内容包含不允许的字符');
  });

  it('应该拒绝 javascript: 伪协议', () => {
    expect(validateString('javascript:alert("xss")', 1, 100)).toBe('内容包含不允许的字符');
  });

  it('应该拒绝事件处理器', () => {
    expect(validateString('<div onclick="alert(1)">', 1, 100)).toBe('内容包含不允许的字符');
  });

  it('应该拒绝 base64 data URL', () => {
    expect(validateString('data:image/png;base64,iVBORw0KGgo=', 1, 100)).toBe('内容包含不允许的字符');
  });
});

describe('validateChatMessage', () => {
  it('应该接受有效的聊天消息', () => {
    const input = {
      message: '你好',
      history: [{ role: 'user', content: 'test' }],
    };
    expect(validateChatMessage(input).valid).toBe(true);
  });

  it('应该拒绝无效的请求格式', () => {
    expect(validateChatMessage(null).valid).toBe(false);
    expect(validateChatMessage('string').valid).toBe(false);
    expect(validateChatMessage({}).valid).toBe(false);
  });

  it('应该验证消息内容', () => {
    expect(validateChatMessage({ message: '' }).valid).toBe(false);
    expect(validateChatMessage({ message: '<script>alert(1)</script>' }).valid).toBe(false);
  });

  it('应该验证历史记录格式', () => {
    const invalidHistory = {
      message: 'test',
      history: 'not an array',
    };
    expect(validateChatMessage(invalidHistory).valid).toBe(false);
  });

  it('应该限制历史消息数量', () => {
    const longHistory = {
      message: 'test',
      history: Array(21).fill({ role: 'user', content: 'test' }),
    };
    expect(validateChatMessage(longHistory).valid).toBe(false);
  });

  it('应该验证历史消息角色', () => {
    const invalidRole = {
      message: 'test',
      history: [{ role: 'admin', content: 'test' }],
    };
    expect(validateChatMessage(invalidRole).valid).toBe(false);
  });
});

describe('validateBPData', () => {
  it('应该接受有效的血压数据', () => {
    expect(validateBPData({ systolic: 120, diastolic: 80 }).valid).toBe(true);
  });

  it('应该拒绝无效的请求格式', () => {
    expect(validateBPData(null).valid).toBe(false);
    expect(validateBPData({}).valid).toBe(false);
  });

  it('应该验证收缩压范围', () => {
    expect(validateBPData({ systolic: 30, diastolic: 80 }).valid).toBe(false);
    expect(validateBPData({ systolic: 300, diastolic: 80 }).valid).toBe(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(validateBPData({ systolic: '120' as any, diastolic: 80 }).valid).toBe(false);
  });

  it('应该验证舒张压范围', () => {
    expect(validateBPData({ systolic: 120, diastolic: 20 }).valid).toBe(false);
    expect(validateBPData({ systolic: 120, diastolic: 200 }).valid).toBe(false);
  });

  it('应该确保收缩压大于舒张压', () => {
    expect(validateBPData({ systolic: 80, diastolic: 120 }).valid).toBe(false);
    expect(validateBPData({ systolic: 100, diastolic: 100 }).valid).toBe(false);
  });
});

describe('validateInviteCode', () => {
  it('应该接受有效的邀请码', () => {
    expect(validateInviteCode('AB12CD').valid).toBe(true);
    expect(validateInviteCode('123456').valid).toBe(true);
  });

  it('应该拒绝短邀请码', () => {
    expect(validateInviteCode('ABC').valid).toBe(false);
  });

  it('应该拒绝非字母数字字符', () => {
    expect(validateInviteCode('AB-CD').valid).toBe(false);
    expect(validateInviteCode('AB CD').valid).toBe(false);
    expect(validateInviteCode('ABCD@').valid).toBe(false);
  });

  it('应该只允许大写字母', () => {
    expect(validateInviteCode('ABCD12').valid).toBe(true);
    expect(validateInviteCode('AbCd12').valid).toBe(false); // 小写字母不允许
  });
});

describe('validateUserName', () => {
  it('应该接受有效的用户名', () => {
    expect(validateUserName('张三').valid).toBe(true);
    expect(validateUserName('John').valid).toBe(true);
    expect(validateUserName('张三123').valid).toBe(true);
  });

  it('应该拒绝空用户名', () => {
    expect(validateUserName('').valid).toBe(false);
  });

  it('应该拒绝过长的用户名', () => {
    expect(validateUserName('A'.repeat(21)).valid).toBe(false);
  });

  it('应该拒绝特殊字符', () => {
    expect(validateUserName('张三!').valid).toBe(false);
    expect(validateUserName('John@').valid).toBe(false);
  });
});
