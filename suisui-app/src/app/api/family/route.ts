import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 默认用户 ID (张爷爷)
const DEFAULT_USER_ID = "user_grandpa_001";

// 生成6位邀请码
function generateInviteCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// GET /api/family - 获取家庭圈信息
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || DEFAULT_USER_ID;

    // 获取用户信息
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        familyCircle: {
          include: {
            members: {
              select: {
                id: true,
                name: true,
                avatar: true,
                role: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "用户不存在" },
        { status: 404 }
      );
    }

    if (!user.familyCircle) {
      return NextResponse.json({
        success: true,
        hasFamilyCircle: false,
        familyCircle: null,
        members: [],
      });
    }

    return NextResponse.json({
      success: true,
      hasFamilyCircle: true,
      familyCircle: {
        id: user.familyCircle.id,
        name: user.familyCircle.name,
        inviteCode: user.familyCircle.inviteCode,
        createdAt: user.familyCircle.createdAt,
      },
      members: user.familyCircle.members,
      memberCount: user.familyCircle.members.length,
    });
  } catch (error) {
    console.error("获取家庭圈信息失败:", error);
    return NextResponse.json(
      { success: false, error: "获取家庭圈信息失败" },
      { status: 500 }
    );
  }
}

// POST /api/family - 创建家庭圈
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = DEFAULT_USER_ID, name } = body;

    if (!name || name.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "家庭圈名称不能为空" },
        { status: 400 }
      );
    }

    // 检查用户是否已有家庭圈
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { familyCircleId: true },
    });

    if (existingUser?.familyCircleId) {
      return NextResponse.json(
        { success: false, error: "您已加入家庭圈，无法创建新的" },
        { status: 400 }
      );
    }

    // 生成唯一邀请码
    let inviteCode = generateInviteCode();
    let existingCode = await prisma.familyCircle.findUnique({
      where: { inviteCode },
    });

    while (existingCode) {
      inviteCode = generateInviteCode();
      existingCode = await prisma.familyCircle.findUnique({
        where: { inviteCode },
      });
    }

    // 创建家庭圈并更新用户
    const familyCircle = await prisma.familyCircle.create({
      data: {
        name: name.trim(),
        inviteCode,
      },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { familyCircleId: familyCircle.id },
    });

    return NextResponse.json({
      success: true,
      familyCircle: {
        id: familyCircle.id,
        name: familyCircle.name,
        inviteCode: familyCircle.inviteCode,
      },
      message: "家庭圈创建成功",
    });
  } catch (error) {
    console.error("创建家庭圈失败:", error);
    return NextResponse.json(
      { success: false, error: "创建家庭圈失败" },
      { status: 500 }
    );
  }
}

// PUT /api/family - 加入家庭圈
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = DEFAULT_USER_ID, inviteCode } = body;

    if (!inviteCode || inviteCode.length !== 6) {
      return NextResponse.json(
        { success: false, error: "邀请码无效" },
        { status: 400 }
      );
    }

    // 检查用户是否已有家庭圈
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { familyCircleId: true },
    });

    if (existingUser?.familyCircleId) {
      return NextResponse.json(
        { success: false, error: "您已加入家庭圈" },
        { status: 400 }
      );
    }

    // 查找家庭圈
    const familyCircle = await prisma.familyCircle.findUnique({
      where: { inviteCode: inviteCode.toUpperCase() },
    });

    if (!familyCircle) {
      return NextResponse.json(
        { success: false, error: "邀请码不存在" },
        { status: 404 }
      );
    }

    // 检查成员数量限制
    const memberCount = await prisma.user.count({
      where: { familyCircleId: familyCircle.id },
    });

    if (memberCount >= 10) {
      return NextResponse.json(
        { success: false, error: "家庭圈成员已满" },
        { status: 400 }
      );
    }

    // 加入家庭圈
    await prisma.user.update({
      where: { id: userId },
      data: { familyCircleId: familyCircle.id },
    });

    return NextResponse.json({
      success: true,
      familyCircle: {
        id: familyCircle.id,
        name: familyCircle.name,
      },
      message: "成功加入家庭圈",
    });
  } catch (error) {
    console.error("加入家庭圈失败:", error);
    return NextResponse.json(
      { success: false, error: "加入家庭圈失败" },
      { status: 500 }
    );
  }
}

// DELETE /api/family - 退出家庭圈
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || DEFAULT_USER_ID;

    // 更新用户，移除家庭圈关联
    await prisma.user.update({
      where: { id: userId },
      data: { familyCircleId: null },
    });

    return NextResponse.json({
      success: true,
      message: "已退出家庭圈",
    });
  } catch (error) {
    console.error("退出家庭圈失败:", error);
    return NextResponse.json(
      { success: false, error: "退出家庭圈失败" },
      { status: 500 }
    );
  }
}
