import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  verifyCode,
  generateToken,
  findOrCreateUser,
} from '@/lib/auth';

// 验证请求体
const loginSchema = z.object({
  phone: z.string().regex(/^1[3-9]\d{9}$/, '手机号格式不正确'),
  code: z.string().regex(/^\d{6}$/, '验证码为6位数字'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 验证输入
    const result = loginSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: '手机号或验证码格式不正确' },
        { status: 400 }
      );
    }

    const { phone, code } = result.data;

    // 验证验证码
    const valid = await verifyCode(phone, code, 'login');
    if (!valid) {
      return NextResponse.json(
        { success: false, error: '验证码错误或已过期' },
        { status: 400 }
      );
    }

    // 查找或创建用户
    const user = await findOrCreateUser(phone);

    // 生成 JWT Token
    const token = generateToken({
      userId: user.id,
      phone: user.phone,
      role: user.role,
    });

    // 返回用户信息和token
    return NextResponse.json({
      success: true,
      message: '登录成功',
      data: {
        token,
        user: {
          id: user.id,
          phone: user.phone,
          name: user.name,
          avatar: user.avatar,
          petName: user.petName,
          petType: user.petType,
          petHunger: user.petHunger,
          petEnergy: user.petEnergy,
          petMood: user.petMood,
          role: user.role,
          familyCircleId: user.familyCircleId,
        },
      },
    });
  } catch (error) {
    console.error('登录失败:', error);
    return NextResponse.json(
      { success: false, error: '服务器内部错误' },
      { status: 500 }
    );
  }
}
