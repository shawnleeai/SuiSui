import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 默认用户 ID (张爷爷)
const DEFAULT_USER_ID = "user_grandpa_001";

// GET /api/notifications - 获取通知列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || DEFAULT_USER_ID;
    const unreadOnly = searchParams.get("unreadOnly") === "true";
    const limit = parseInt(searchParams.get("limit") || "20");

    const whereClause: {
      userId: string;
      read?: boolean;
    } = {
      userId,
    };

    if (unreadOnly) {
      whereClause.read = false;
    }

    const notifications = await prisma.notification.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    const unreadCount = await prisma.notification.count({
      where: {
        userId,
        read: false,
      },
    });

    return NextResponse.json({
      success: true,
      notifications,
      unreadCount,
      total: notifications.length,
    });
  } catch (error) {
    console.error("获取通知失败:", error);
    return NextResponse.json(
      { success: false, error: "获取通知失败" },
      { status: 500 }
    );
  }
}

// POST /api/notifications - 创建通知
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = DEFAULT_USER_ID, title, content, type = "info" } = body;

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: "标题和内容不能为空" },
        { status: 400 }
      );
    }

    // 验证类型
    const validTypes = ["info", "warning", "success", "error"];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { success: false, error: "无效的通知类型" },
        { status: 400 }
      );
    }

    const notification = await prisma.notification.create({
      data: {
        userId,
        title,
        content,
        type,
      },
    });

    return NextResponse.json({
      success: true,
      notification,
      message: "通知创建成功",
    });
  } catch (error) {
    console.error("创建通知失败:", error);
    return NextResponse.json(
      { success: false, error: "创建通知失败" },
      { status: 500 }
    );
  }
}

// PUT /api/notifications - 标记通知为已读
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { notificationId, markAllRead, userId = DEFAULT_USER_ID } = body;

    if (markAllRead) {
      // 标记所有通知为已读
      await prisma.notification.updateMany({
        where: {
          userId,
          read: false,
        },
        data: {
          read: true,
        },
      });

      return NextResponse.json({
        success: true,
        message: "所有通知已标记为已读",
      });
    }

    if (!notificationId) {
      return NextResponse.json(
        { success: false, error: "通知ID不能为空" },
        { status: 400 }
      );
    }

    // 标记单个通知为已读
    const notification = await prisma.notification.update({
      where: { id: notificationId },
      data: { read: true },
    });

    return NextResponse.json({
      success: true,
      notification,
      message: "通知已标记为已读",
    });
  } catch (error) {
    console.error("标记通知失败:", error);
    return NextResponse.json(
      { success: false, error: "标记通知失败" },
      { status: 500 }
    );
  }
}

// DELETE /api/notifications - 删除通知
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const notificationId = searchParams.get("id");

    if (!notificationId) {
      return NextResponse.json(
        { success: false, error: "通知ID不能为空" },
        { status: 400 }
      );
    }

    await prisma.notification.delete({
      where: { id: notificationId },
    });

    return NextResponse.json({
      success: true,
      message: "通知已删除",
    });
  } catch (error) {
    console.error("删除通知失败:", error);
    return NextResponse.json(
      { success: false, error: "删除通知失败" },
      { status: 500 }
    );
  }
}
