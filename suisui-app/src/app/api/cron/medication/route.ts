import { NextRequest, NextResponse } from 'next/server';
import { checkAndSendMedicationReminders } from '@/lib/push';

/**
 * 定时任务：检查用药提醒并发送推送
 * GET /api/cron/medication
 *
 * 这个接口应该被定时任务服务调用（如 Vercel Cron、GitHub Actions 等）
 * 建议每 1 分钟调用一次
 *
 * 环境变量 CRON_SECRET 用于验证请求来源
 */
export async function GET(request: NextRequest) {
  try {
    // 验证请求来源（简单安全验证）
    const authHeader = request.headers.get('authorization');
    const cronSecret = process.env.CRON_SECRET;

    // 如果设置了 CRON_SECRET，需要验证
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { success: false, error: '未授权' },
        { status: 401 }
      );
    }

    // 执行用药提醒检查
    const reminderCount = await checkAndSendMedicationReminders();

    return NextResponse.json({
      success: true,
      message: `检查完成，发送了 ${reminderCount} 个提醒`,
      reminderCount,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('定时任务执行失败:', error);
    return NextResponse.json(
      { success: false, error: '任务执行失败' },
      { status: 500 }
    );
  }
}

/**
 * 同样支持 POST 方法
 */
export async function POST(request: NextRequest) {
  return GET(request);
}
