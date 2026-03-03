import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  generateVerificationCode,
  saveVerificationCode,
  canSendCode,
  sendSMS,
} from '@/lib/auth';

// 验证请求体
const sendCodeSchema = z.object({
  phone: z.string().regex(/^1[3-9]\d{9}$/, '手机号格式不正确'),
  type: z.enum(['login', 'register', 'reset']).default('login'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 验证输入
    const result = sendCodeSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: '手机号格式不正确' },
        { status: 400 }
      );
    }

    const { phone, type } = result.data;

    // 检查冷却时间
    const { canSend, waitSeconds } = await canSendCode(phone, type);
    if (!canSend) {
      return NextResponse.json(
        { success: false, error: `请${waitSeconds}秒后再试`, waitSeconds },
        { status: 429 }
      );
    }

    // 生成验证码
    const code = generateVerificationCode();

    // 保存到数据库
    await saveVerificationCode(phone, code, type);

    // 发送短信
    const sent = await sendSMS(phone, code);
    if (!sent) {
      return NextResponse.json(
        { success: false, error: '短信发送失败，请稍后重试' },
        { status: 500 }
      );
    }

    // 开发环境返回验证码（方便测试）
    const isDev = process.env.NODE_ENV === 'development';

    return NextResponse.json({
      success: true,
      message: '验证码已发送',
      ...(isDev && { code }), // 开发环境返回验证码
    });
  } catch (error) {
    console.error('发送验证码失败:', error);
    return NextResponse.json(
      { success: false, error: '服务器内部错误' },
      { status: 500 }
    );
  }
}
