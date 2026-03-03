/**
 * 认证相关工具函数
 */

import jwt from 'jsonwebtoken';
import { prisma } from './prisma';

// JWT 配置（生产环境必须设置 JWT_SECRET 环境变量）
const JWT_SECRET_RAW = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = '7d'; // token 有效期7天

// 检查 JWT_SECRET 是否设置
if (!JWT_SECRET_RAW) {
  console.error('❌ 错误: 未设置 JWT_SECRET 环境变量');
  console.error('请复制 .env.example 为 .env 并设置 JWT_SECRET');
  console.error('生成随机密钥: node -e "console.log(require(\'crypto\').randomBytes(64).toString(\'hex\'))"');
  throw new Error('JWT_SECRET environment variable is required');
}

// 确认 JWT_SECRET 已定义
const JWT_SECRET: string = JWT_SECRET_RAW;

// 验证码配置
const CODE_EXPIRES_MINUTES = 5; // 验证码有效期5分钟
const CODE_COOLDOWN_SECONDS = 60; // 发送间隔60秒

export interface TokenPayload {
  userId: string;
  phone: string;
  role: string;
}

/**
 * 生成 JWT Token
 */
export function generateToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

/**
 * 验证 JWT Token
 */
export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

/**
 * 生成6位数字验证码
 */
export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * 保存验证码到数据库
 */
export async function saveVerificationCode(
  phone: string,
  code: string,
  type: 'login' | 'register' | 'reset'
): Promise<void> {
  const expiresAt = new Date(Date.now() + CODE_EXPIRES_MINUTES * 60 * 1000);

  // 将同一手机号同一类型的旧验证码标记为已使用
  await prisma.verificationCode.updateMany({
    where: { phone, type, used: false },
    data: { used: true },
  });

  // 创建新验证码
  await prisma.verificationCode.create({
    data: {
      phone,
      code,
      type,
      expiresAt,
    },
  });
}

/**
 * 验证验证码
 */
export async function verifyCode(
  phone: string,
  code: string,
  type: 'login' | 'register' | 'reset'
): Promise<boolean> {
  const record = await prisma.verificationCode.findFirst({
    where: {
      phone,
      code,
      type,
      used: false,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  });

  if (!record) {
    return false;
  }

  // 标记为已使用
  await prisma.verificationCode.update({
    where: { id: record.id },
    data: { used: true },
  });

  return true;
}

/**
 * 检查是否可以发送验证码（冷却时间）
 */
export async function canSendCode(phone: string, type: string): Promise<{ canSend: boolean; waitSeconds: number }> {
  const lastCode = await prisma.verificationCode.findFirst({
    where: { phone, type },
    orderBy: { createdAt: 'desc' },
  });

  if (!lastCode) {
    return { canSend: true, waitSeconds: 0 };
  }

  const secondsSinceLastCode = (Date.now() - lastCode.createdAt.getTime()) / 1000;
  const waitSeconds = Math.max(0, CODE_COOLDOWN_SECONDS - secondsSinceLastCode);

  return {
    canSend: waitSeconds <= 0,
    waitSeconds: Math.ceil(waitSeconds),
  };
}

/**
 * 模拟发送短信（开发环境）
 * 生产环境应接入阿里云/腾讯云短信服务
 */
export async function sendSMS(phone: string, code: string): Promise<boolean> {
  // 开发环境：直接打印到控制台
  console.log(`\n========================================`);
  console.log(`📱 短信发送给: ${phone}`);
  console.log(`🔢 验证码: ${code}`);
  console.log(`========================================\n`);

  // TODO: 生产环境接入真实短信服务
  // 阿里云短信: https://help.aliyun.com/document_detail/101414.html
  // 腾讯云短信: https://cloud.tencent.com/document/product/382

  return true;
}

/**
 * 根据手机号查找或创建用户
 */
export async function findOrCreateUser(phone: string, name?: string) {
  let user = await prisma.user.findUnique({
    where: { phone },
  });

  if (!user) {
    // 新用户注册
    user = await prisma.user.create({
      data: {
        phone,
        name: name || `用户${phone.slice(-4)}`,
        petName: '岁岁',
        petType: 'sprout',
        role: 'member',
      },
    });
  }

  return user;
}

/**
 * 从请求头中获取 token
 */
export function getTokenFromHeader(authHeader?: string): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.slice(7);
}
