import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 默认用户 ID (张爷爷)
const DEFAULT_USER_ID = "user_grandpa_001";

// GET /api/health - 获取健康数据
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || DEFAULT_USER_ID;
    const type = searchParams.get("type");
    const days = parseInt(searchParams.get("days") || "7");

    const whereClause: {
      userId: string;
      type?: string;
      recordedAt?: {
        gte: Date;
      };
    } = {
      userId,
    };

    if (type) {
      whereClause.type = type;
    }

    if (days > 0) {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);
      whereClause.recordedAt = { gte: startDate };
    }

    const records = await prisma.healthRecord.findMany({
      where: whereClause,
      orderBy: { recordedAt: "desc" },
      take: 100,
    });

    // 计算摘要统计
    const bpRecords = records.filter((r) => r.type === "bp");
    const avgBP = bpRecords.length > 0
      ? bpRecords.reduce((acc, r) => {
          try {
            const value = JSON.parse(r.value);
            if (typeof value.sys === 'number' && typeof value.dia === 'number') {
              return { sys: acc.sys + value.sys, dia: acc.dia + value.dia, count: acc.count + 1 };
            }
          } catch {
            console.warn('Invalid BP value:', r.value);
          }
          return acc;
        }, { sys: 0, dia: 0, count: 0 })
      : null;

    const summary = {
      avgBP: avgBP ? { sys: Math.round(avgBP.sys / avgBP.count), dia: Math.round(avgBP.dia / avgBP.count) } : null,
      totalRecords: records.length,
      bpRecords: bpRecords.length,
    };

    return NextResponse.json({
      success: true,
      records,
      summary,
    });
  } catch (error) {
    console.error("获取健康数据失败:", error);
    return NextResponse.json(
      { success: false, error: "获取健康数据失败" },
      { status: 500 }
    );
  }
}

// POST /api/health - 记录健康数据
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = DEFAULT_USER_ID, type, value } = body;

    // 验证输入
    if (!type || !value) {
      return NextResponse.json(
        { success: false, error: "缺少必要参数" },
        { status: 400 }
      );
    }

    // 验证类型
    const validTypes = ["bp", "heart_rate", "steps", "weight"];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { success: false, error: "无效的健康数据类型" },
        { status: 400 }
      );
    }

    // 根据类型验证值
    if (type === "bp") {
      const { sys, dia } = value;
      if (typeof sys !== "number" || typeof dia !== "number" || sys < 60 || sys > 250 || dia < 40 || dia > 150) {
        return NextResponse.json(
          { success: false, error: "血压值无效" },
          { status: 400 }
        );
      }
    } else if (type === "heart_rate") {
      if (typeof value !== "number" || value < 30 || value > 220) {
        return NextResponse.json(
          { success: false, error: "心率值无效" },
          { status: 400 }
        );
      }
    } else if (type === "steps") {
      if (typeof value !== "number" || value < 0 || value > 100000) {
        return NextResponse.json(
          { success: false, error: "步数值无效" },
          { status: 400 }
        );
      }
    }

    const record = await prisma.healthRecord.create({
      data: {
        userId,
        type,
        value: typeof value === "object" ? JSON.stringify(value) : String(value),
      },
    });

    return NextResponse.json({
      success: true,
      record,
      message: "健康数据记录成功",
    });
  } catch (error) {
    console.error("记录健康数据失败:", error);
    return NextResponse.json(
      { success: false, error: "记录健康数据失败" },
      { status: 500 }
    );
  }
}

// PUT /api/health - 更新健康记录
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, value, userId = DEFAULT_USER_ID } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "缺少记录 ID" },
        { status: 400 }
      );
    }

    // 验证记录存在且属于该用户
    const existingRecord = await prisma.healthRecord.findFirst({
      where: { id, userId },
    });

    if (!existingRecord) {
      return NextResponse.json(
        { success: false, error: "记录不存在或无权修改" },
        { status: 404 }
      );
    }

    // 根据类型验证新值
    if (value !== undefined) {
      if (existingRecord.type === "bp") {
        const { sys, dia } = value;
        if (typeof sys !== "number" || typeof dia !== "number" || sys < 60 || sys > 250 || dia < 40 || dia > 150) {
          return NextResponse.json(
            { success: false, error: "血压值无效" },
            { status: 400 }
          );
        }
      } else if (existingRecord.type === "heart_rate") {
        if (typeof value !== "number" || value < 30 || value > 220) {
          return NextResponse.json(
            { success: false, error: "心率值无效" },
            { status: 400 }
          );
        }
      } else if (existingRecord.type === "steps") {
        if (typeof value !== "number" || value < 0 || value > 100000) {
          return NextResponse.json(
            { success: false, error: "步数值无效" },
            { status: 400 }
          );
        }
      }
    }

    const updatedRecord = await prisma.healthRecord.update({
      where: { id },
      data: {
        value: typeof value === "object" ? JSON.stringify(value) : String(value),
      },
    });

    return NextResponse.json({
      success: true,
      record: updatedRecord,
      message: "健康数据更新成功",
    });
  } catch (error) {
    console.error("更新健康数据失败:", error);
    return NextResponse.json(
      { success: false, error: "更新健康数据失败" },
      { status: 500 }
    );
  }
}

// DELETE /api/health - 删除健康记录
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const userId = searchParams.get("userId") || DEFAULT_USER_ID;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "缺少记录 ID" },
        { status: 400 }
      );
    }

    // 验证记录存在且属于该用户
    const existingRecord = await prisma.healthRecord.findFirst({
      where: { id, userId },
    });

    if (!existingRecord) {
      return NextResponse.json(
        { success: false, error: "记录不存在或无权删除" },
        { status: 404 }
      );
    }

    await prisma.healthRecord.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "健康数据删除成功",
    });
  } catch (error) {
    console.error("删除健康数据失败:", error);
    return NextResponse.json(
      { success: false, error: "删除健康数据失败" },
      { status: 500 }
    );
  }
}
