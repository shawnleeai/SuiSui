import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getTokenFromHeader } from '@/lib/auth';
import { saveSubscription, PUBLIC_KEY } from '@/lib/push';

/**
 * 获取 VAPID 公钥
 * GET /api/push/subscribe
 */
export async function GET() {
  return NextResponse.json({
    success: true,
    publicKey: PUBLIC_KEY,
  });
}

/**
 * 订阅推送
 * POST /api/push/subscribe
 */
export async function POST(request: NextRequest) {
  try {
    // 验证用户身份
    const authHeader = request.headers.get('authorization');
    const token = getTokenFromHeader(authHeader || undefined);

    if (!token) {
      return NextResponse.json(
        { success: false, error: '未登录' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: '登录已过期' },
        { status: 401 }
      );
    }

    // 获取订阅信息
    const body = await request.json();
    const { subscription } = body;

    if (!subscription || !subscription.endpoint || !subscription.keys) {
      return NextResponse.json(
        { success: false, error: '无效的订阅信息' },
        { status: 400 }
      );
    }

    // 保存订阅
    const saved = await saveSubscription(payload.userId, subscription);

    if (saved) {
      return NextResponse.json({
        success: true,
        message: '推送订阅成功',
      });
    } else {
      return NextResponse.json(
        { success: false, error: '订阅保存失败' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('订阅推送失败:', error);
    return NextResponse.json(
      { success: false, error: '服务器内部错误' },
      { status: 500 }
    );
  }
}
