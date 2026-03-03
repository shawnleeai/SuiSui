import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { verifyCode, generateToken } from '@/lib/auth';

// 验证请求体
const registerSchema = z.object({
  phone: z.string().regex(/^1[3-9]\d{9}$/, '手机号格式不正确'),
  code: z.string().regex(/^\d{6}$/, '验证码为6位数字'),
  name: z.string().min(1, '请输入昵称').max(20, '昵称最多20个字符'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 验证输入
    const result = registerSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.issues[0]?.message || '输入格式错误' },
        { status: 400 }
      );
    }

    const { phone, code, name } = result.data;

    // 检查手机号是否已注册
    const existingUser = await prisma.user.findUnique({
      where: { phone },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: '该手机号已注册，请直接登录' },
        { status: 400 }
      );
    }

    // 验证验证码
    const valid = await verifyCode(phone, code, 'register');
    if (!valid) {
      return NextResponse.json(
        { success: false, error: '验证码错误或已过期' },
        { status: 400 }
      );
    }

    // 创建新用户
    const user = await prisma.user.create({
      data: {
        phone,
        name,
        petName: '岁岁',
        petType: 'sprout',
        petHunger: 50,
        petEnergy: 50,
        petMood: 70,
        role: 'member',
      },
    });

    // 生成 JWT Token
    const token = generateToken({
      userId: user.id,
      phone: user.phone,
      role: user.role,
    });

    return NextResponse.json({
      success: true,
      message: '注册成功',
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
        },
      },
    });
  } catch (error) {
    console.error('注册失败:', error);
    return NextResponse.json(
      { success: false, error: '服务器内部错误' },
      { status: 500 }
    );
  }
}
