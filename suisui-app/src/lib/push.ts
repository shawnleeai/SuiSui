/**
 * Web Push 推送服务
 */

import webPush from 'web-push';
import { prisma } from './prisma';

// VAPID 密钥对（必须设置环境变量才能使用推送功能）
const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
const VAPID_PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY;
const VAPID_SUBJECT = process.env.VAPID_SUBJECT || 'mailto:admin@suisui.app';

// 仅在密钥存在时配置 web-push
if (VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY) {
  webPush.setVapidDetails(
    VAPID_SUBJECT,
    VAPID_PUBLIC_KEY,
    VAPID_PRIVATE_KEY
  );
}

// 导出公钥（供前端使用）
export const PUBLIC_KEY = VAPID_PUBLIC_KEY || '';

export interface PushSubscription {
  endpoint: string;
  expirationTime?: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
}

/**
 * 检查推送服务是否已配置
 */
export function isPushConfigured(): boolean {
  return !!(VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY);
}

/**
 * 保存用户推送订阅
 */
export async function saveSubscription(userId: string, subscription: PushSubscription) {
  if (!isPushConfigured()) {
    console.warn('推送服务未配置，跳过保存订阅');
    return false;
  }
  
  try {
    // 检查是否已存在相同的订阅
    const existing = await prisma.pushSubscription.findFirst({
      where: {
        userId,
        endpoint: subscription.endpoint,
      },
    });

    if (existing) {
      // 更新现有订阅
      await prisma.pushSubscription.update({
        where: { id: existing.id },
        data: {
          p256dh: subscription.keys.p256dh,
          auth: subscription.keys.auth,
          updatedAt: new Date(),
        },
      });
    } else {
      // 创建新订阅
      await prisma.pushSubscription.create({
        data: {
          userId,
          endpoint: subscription.endpoint,
          p256dh: subscription.keys.p256dh,
          auth: subscription.keys.auth,
        },
      });
    }

    return true;
  } catch (error) {
    console.error('保存推送订阅失败:', error);
    return false;
  }
}

/**
 * 删除用户推送订阅
 */
export async function removeSubscription(userId: string, endpoint: string) {
  try {
    await prisma.pushSubscription.deleteMany({
      where: {
        userId,
        endpoint,
      },
    });
    return true;
  } catch (error) {
    console.error('删除推送订阅失败:', error);
    return false;
  }
}

/**
 * 获取用户的所有推送订阅
 */
export async function getUserSubscriptions(userId: string) {
  try {
    const subscriptions = await prisma.pushSubscription.findMany({
      where: { userId },
    });
    return subscriptions;
  } catch (error) {
    console.error('获取推送订阅失败:', error);
    return [];
  }
}

/**
 * 发送推送通知给指定用户
 */
export async function sendPushToUser(
  userId: string,
  title: string,
  body: string,
  url: string = '/'
) {
  if (!isPushConfigured()) {
    console.warn('推送服务未配置，无法发送推送');
    return false;
  }
  
  try {
    const subscriptions = await getUserSubscriptions(userId);

    if (subscriptions.length === 0) {
      console.log(`用户 ${userId} 没有推送订阅`);
      return false;
    }

    const payload = JSON.stringify({
      title,
      body,
      url,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      vibrate: [100, 50, 100],
    });

    // 向所有订阅发送推送
    const results = await Promise.allSettled(
      subscriptions.map(async (sub) => {
        try {
          await webPush.sendNotification(
            {
              endpoint: sub.endpoint,
              keys: {
                p256dh: sub.p256dh,
                auth: sub.auth,
              },
            },
            payload
          );
          return true;
        } catch (error) {
          // 如果推送失败（如订阅已过期），删除该订阅
          if ((error as webPush.WebPushError).statusCode === 410) {
            await prisma.pushSubscription.delete({ where: { id: sub.id } });
            console.log(`删除过期订阅: ${sub.endpoint}`);
          }
          return false;
        }
      })
    );

    const successCount = results.filter(r => r.status === 'fulfilled' && r.value).length;
    console.log(`推送发送完成: ${successCount}/${subscriptions.length} 成功`);
    return successCount > 0;
  } catch (error) {
    console.error('发送推送失败:', error);
    return false;
  }
}

/**
 * 检查并发送用药提醒
 * 这个函数应该被定时任务调用
 */
export async function checkAndSendMedicationReminders() {
  try {
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const currentMinute = currentTime; // 格式: HH:mm

    console.log(`[${currentMinute}] 检查用药提醒...`);

    // 查找当前时间应该服用的药物
    const medications = await prisma.medication.findMany({
      where: {
        enabled: true,
        time: currentMinute,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    console.log(`找到 ${medications.length} 个需要提醒的用药`);

    // 发送推送通知
    for (const med of medications) {
      if (!med.user) continue;

      const title = '⏰ 用药提醒';
      const body = `${med.user.name}，该服用 ${med.name}${med.dosage ? ` (${med.dosage})` : ''} 啦~`;

      await sendPushToUser(med.userId, title, body, '/health');

      // 同时创建应用内通知
      await prisma.notification.create({
        data: {
          userId: med.userId,
          title: '用药提醒',
          content: `该服用 ${med.name}${med.dosage ? ` (${med.dosage})` : ''} 了`,
          type: 'warning',
        },
      });
    }

    return medications.length;
  } catch (error) {
    console.error('检查用药提醒失败:', error);
    return 0;
  }
}

/**
 * 发送测试推送
 */
export async function sendTestPush(userId: string) {
  return sendPushToUser(
    userId,
    '🌱 岁岁测试推送',
    '这是一条测试推送消息，说明推送服务正常工作~',
    '/'
  );
}
