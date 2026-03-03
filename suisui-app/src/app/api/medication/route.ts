import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";

// 验证用户身份
async function authenticate(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const token = getTokenFromHeader(authHeader || undefined);

  if (!token) {
    return { error: "未登录", status: 401 };
  }

  const payload = verifyToken(token);
  if (!payload) {
    return { error: "登录已过期", status: 401 };
  }

  return { userId: payload.userId };
}

// GET /api/medication - 获取药品列表
export async function GET(request: NextRequest) {
  try {
    const auth = await authenticate(request);
    if ("error" in auth) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const { searchParams } = new URL(request.url);
    const enabledOnly = searchParams.get("enabledOnly") === "true";

    const whereClause: { userId: string; enabled?: boolean } = {
      userId: auth.userId,
    };

    if (enabledOnly) {
      whereClause.enabled = true;
    }

    const medications = await prisma.medication.findMany({
      where: whereClause,
      orderBy: [{ time: "asc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({
      success: true,
      medications,
      total: medications.length,
    });
  } catch (error) {
    console.error("获取药品列表失败:", error);
    return NextResponse.json(
      { success: false, error: "获取药品列表失败" },
      { status: 500 }
    );
  }
}

// POST /api/medication - 创建药品
export async function POST(request: NextRequest) {
  try {
    const auth = await authenticate(request);
    if ("error" in auth) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const body = await request.json();
    const { name, time, dosage, enabled = true } = body;

    // 验证输入
    if (!name || !time) {
      return NextResponse.json(
        { success: false, error: "药品名称和服用时间不能为空" },
        { status: 400 }
      );
    }

    // 验证时间格式 (HH:mm)
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (!timeRegex.test(time)) {
      return NextResponse.json(
        { success: false, error: "时间格式不正确，应为 HH:mm" },
        { status: 400 }
      );
    }

    // 验证药品名称长度
    if (name.length > 50) {
      return NextResponse.json(
        { success: false, error: "药品名称不能超过50个字符" },
        { status: 400 }
      );
    }

    // 验证剂量长度
    if (dosage && dosage.length > 50) {
      return NextResponse.json(
        { success: false, error: "剂量说明不能超过50个字符" },
        { status: 400 }
      );
    }

    // 检查同一时间的药品数量限制（最多10个）
    const existingCount = await prisma.medication.count({
      where: { userId: auth.userId },
    });

    if (existingCount >= 20) {
      return NextResponse.json(
        { success: false, error: "最多只能添加20个用药提醒" },
        { status: 400 }
      );
    }

    const medication = await prisma.medication.create({
      data: {
        userId: auth.userId,
        name: name.trim(),
        time,
        dosage: dosage?.trim() || null,
        enabled,
      },
    });

    return NextResponse.json({
      success: true,
      medication,
      message: "用药提醒添加成功",
    });
  } catch (error) {
    console.error("创建药品失败:", error);
    return NextResponse.json(
      { success: false, error: "创建药品失败" },
      { status: 500 }
    );
  }
}

// PUT /api/medication - 更新药品
export async function PUT(request: NextRequest) {
  try {
    const auth = await authenticate(request);
    if ("error" in auth) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const body = await request.json();
    const { id, name, time, dosage, enabled } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "缺少药品ID" },
        { status: 400 }
      );
    }

    // 验证药品存在且属于当前用户
    const existingMedication = await prisma.medication.findFirst({
      where: { id, userId: auth.userId },
    });

    if (!existingMedication) {
      return NextResponse.json(
        { success: false, error: "药品不存在或无权修改" },
        { status: 404 }
      );
    }

    // 验证时间格式
    if (time) {
      const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
      if (!timeRegex.test(time)) {
        return NextResponse.json(
          { success: false, error: "时间格式不正确，应为 HH:mm" },
          { status: 400 }
        );
      }
    }

    // 验证名称长度
    if (name && name.length > 50) {
      return NextResponse.json(
        { success: false, error: "药品名称不能超过50个字符" },
        { status: 400 }
      );
    }

    // 验证剂量长度
    if (dosage && dosage.length > 50) {
      return NextResponse.json(
        { success: false, error: "剂量说明不能超过50个字符" },
        { status: 400 }
      );
    }

    const updateData: { name?: string; time?: string; dosage?: string | null; enabled?: boolean } = {};
    if (name !== undefined) updateData.name = name.trim();
    if (time !== undefined) updateData.time = time;
    if (dosage !== undefined) updateData.dosage = dosage?.trim() || null;
    if (enabled !== undefined) updateData.enabled = enabled;

    const medication = await prisma.medication.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      medication,
      message: "用药提醒更新成功",
    });
  } catch (error) {
    console.error("更新药品失败:", error);
    return NextResponse.json(
      { success: false, error: "更新药品失败" },
      { status: 500 }
    );
  }
}

// DELETE /api/medication - 删除药品
export async function DELETE(request: NextRequest) {
  try {
    const auth = await authenticate(request);
    if ("error" in auth) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "缺少药品ID" },
        { status: 400 }
      );
    }

    // 验证药品存在且属于当前用户
    const existingMedication = await prisma.medication.findFirst({
      where: { id, userId: auth.userId },
    });

    if (!existingMedication) {
      return NextResponse.json(
        { success: false, error: "药品不存在或无权删除" },
        { status: 404 }
      );
    }

    await prisma.medication.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "用药提醒删除成功",
    });
  } catch (error) {
    console.error("删除药品失败:", error);
    return NextResponse.json(
      { success: false, error: "删除药品失败" },
      { status: 500 }
    );
  }
}
