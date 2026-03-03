import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getTokenFromHeader } from '@/lib/auth';
import { sendTestPush } from '@/lib/push';

/**
 * 发送测试推送
 * POST /api/push/test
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

    // 发送测试推送
    const sent = await sendTestPush(payload.userId);

    if (sent) {
      return NextResponse.json({
        success: true,
        message: '测试推送已发送',
      });
    } else {
      return NextResponse.json(
        { success: false, error: '推送发送失败，请确保已订阅推送' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('发送测试推送失败:', error);
    return NextResponse.json(
      { success: false, error: '服务器内部错误' },
      { status: 500 }
    );
  }
}
