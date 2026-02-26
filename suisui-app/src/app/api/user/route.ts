import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 默认用户 ID (张爷爷)
const DEFAULT_USER_ID = "user_grandpa_001";

// GET /api/user - 获取用户信息
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || DEFAULT_USER_ID;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        phone: true,
        name: true,
        avatar: true,
        petName: true,
        petType: true,
        petHunger: true,
        petEnergy: true,
        petMood: true,
        role: true,
        familyCircleId: true,
        createdAt: true,
        updatedAt: true,
        familyCircle: {
          select: {
            id: true,
            name: true,
            inviteCode: true,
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

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("获取用户信息失败:", error);
    return NextResponse.json(
      { success: false, error: "获取用户信息失败" },
      { status: 500 }
    );
  }
}

// PUT /api/user - 更新用户信息
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = DEFAULT_USER_ID, name, avatar, petName, petType, petHunger, petEnergy, petMood } = body;

    // 验证用户存在
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) {
      return NextResponse.json(
        { success: false, error: "用户不存在" },
        { status: 404 }
      );
    }

    // 构建更新数据
    const updateData: {
      name?: string;
      avatar?: string;
      petName?: string;
      petType?: string;
      petHunger?: number;
      petEnergy?: number;
      petMood?: number;
    } = {};

    if (name !== undefined) {
      if (typeof name !== "string" || name.trim().length === 0 || name.length > 50) {
        return NextResponse.json(
          { success: false, error: "用户名无效" },
          { status: 400 }
        );
      }
      updateData.name = name.trim();
    }

    if (avatar !== undefined) {
      updateData.avatar = avatar;
    }

    if (petName !== undefined) {
      if (typeof petName !== "string" || petName.trim().length === 0 || petName.length > 20) {
        return NextResponse.json(
          { success: false, error: "灵宠名称无效" },
          { status: 400 }
        );
      }
      updateData.petName = petName.trim();
    }

    if (petType !== undefined) {
      const validPetTypes = ["cat", "bear", "panda", "dog", "fox"];
      if (!validPetTypes.includes(petType)) {
        return NextResponse.json(
          { success: false, error: "无效的灵宠类型" },
          { status: 400 }
        );
      }
      updateData.petType = petType;
    }

    if (petHunger !== undefined) {
      if (typeof petHunger !== "number" || petHunger < 0 || petHunger > 100) {
        return NextResponse.json(
          { success: false, error: "饥饿度值无效" },
          { status: 400 }
        );
      }
      updateData.petHunger = petHunger;
    }

    if (petEnergy !== undefined) {
      if (typeof petEnergy !== "number" || petEnergy < 0 || petEnergy > 100) {
        return NextResponse.json(
          { success: false, error: "体力值无效" },
          { status: 400 }
        );
      }
      updateData.petEnergy = petEnergy;
    }

    if (petMood !== undefined) {
      if (typeof petMood !== "number" || petMood < 0 || petMood > 100) {
        return NextResponse.json(
          { success: false, error: "心情值无效" },
          { status: 400 }
        );
      }
      updateData.petMood = petMood;
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        phone: true,
        name: true,
        avatar: true,
        petName: true,
        petType: true,
        petHunger: true,
        petEnergy: true,
        petMood: true,
        role: true,
        familyCircleId: true,
      },
    });

    return NextResponse.json({
      success: true,
      user: updatedUser,
      message: "用户信息更新成功",
    });
  } catch (error) {
    console.error("更新用户信息失败:", error);
    return NextResponse.json(
      { success: false, error: "更新用户信息失败" },
      { status: 500 }
    );
  }
}

// POST /api/user - 创建新用户
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phone, name, avatar, role = "member" } = body;

    // 验证必填字段
    if (!phone || !name) {
      return NextResponse.json(
        { success: false, error: "手机号和姓名为必填项" },
        { status: 400 }
      );
    }

    // 验证手机号格式
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { success: false, error: "手机号格式无效" },
        { status: 400 }
      );
    }

    // 验证姓名
    if (typeof name !== "string" || name.trim().length === 0 || name.length > 50) {
      return NextResponse.json(
        { success: false, error: "姓名无效" },
        { status: 400 }
      );
    }

    // 检查手机号是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { phone },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "该手机号已注册" },
        { status: 400 }
      );
    }

    // 创建用户
    const user = await prisma.user.create({
      data: {
        phone,
        name: name.trim(),
        avatar: avatar || null,
        role,
      },
      select: {
        id: true,
        phone: true,
        name: true,
        avatar: true,
        petName: true,
        petType: true,
        role: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      user,
      message: "用户创建成功",
    });
  } catch (error) {
    console.error("创建用户失败:", error);
    return NextResponse.json(
      { success: false, error: "创建用户失败" },
      { status: 500 }
    );
  }
}
