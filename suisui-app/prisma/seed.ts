import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * 演示数据种子脚本
 *
 * 注意：此文件包含的是演示/测试数据，非真实用户信息
 * 手机号为虚构的测试号码，仅用于开发测试目的
 */

// 固定的测试用户 ID（与 API 默认用户一致）
const USER_IDS = {
  grandpa: "user_grandpa_001",
  daughter: "user_daughter_001",
  grandson: "user_grandson_001",
};

async function main() {
  console.log("🌱 开始播种演示数据...\n");
  console.log("⚠️  注意：以下数据为演示测试数据，非真实用户信息\n");

  // 1. 创建主用户（爷爷）
  console.log("👤 创建用户...");
  const user = await prisma.user.upsert({
    where: { id: USER_IDS.grandpa },
    update: {},
    create: {
      id: USER_IDS.grandpa,
      phone: "13800138001",
      name: "张爷爷",
      avatar: "👴",
      petName: "岁岁",
      petType: "cat",
      petHunger: 45,
      petEnergy: 60,
      petMood: 70,
      role: "elder",
    },
  });
  console.log(`   ✅ 创建用户: ${user.name} (${user.id})`);

  // 2. 创建家庭成员
  const daughter = await prisma.user.upsert({
    where: { id: USER_IDS.daughter },
    update: {},
    create: {
      id: USER_IDS.daughter,
      phone: "13800138002",
      name: "小王",
      avatar: "👩",
      petName: "团子",
      petType: "panda",
      petHunger: 50,
      petEnergy: 50,
      petMood: 80,
      role: "family",
    },
  });
  console.log(`   ✅ 创建用户: ${daughter.name} (${daughter.id})`);

  const grandson = await prisma.user.upsert({
    where: { id: USER_IDS.grandson },
    update: {},
    create: {
      id: USER_IDS.grandson,
      phone: "13800138003",
      name: "小明",
      avatar: "👦",
      petName: "柴柴",
      petType: "dog",
      petHunger: 60,
      petEnergy: 70,
      petMood: 90,
      role: "family",
    },
  });
  console.log(`   ✅ 创建用户: ${grandson.name} (${grandson.id})`);

  // 3. 创建家庭圈
  console.log("\n👨‍👩‍👧 创建家庭圈...");
  const familyCircle = await prisma.familyCircle.upsert({
    where: { inviteCode: "SUI2026" },
    update: {},
    create: {
      name: "张家大院",
      inviteCode: "SUI2026",
    },
  });
  console.log(`   ✅ 创建家庭圈: ${familyCircle.name} (邀请码: ${familyCircle.inviteCode})`);

  // 4. 将用户加入家庭圈
  await prisma.user.update({
    where: { id: user.id },
    data: { familyCircleId: familyCircle.id },
  });
  await prisma.user.update({
    where: { id: daughter.id },
    data: { familyCircleId: familyCircle.id },
  });
  await prisma.user.update({
    where: { id: grandson.id },
    data: { familyCircleId: familyCircle.id },
  });
  console.log(`   ✅ 已将 3 位成员加入家庭圈`);

  // 5. 创建健康记录
  console.log("\n💊 创建健康记录...");

  // 清除旧记录
  await prisma.healthRecord.deleteMany({
    where: { userId: user.id },
  });

  // 血压记录（最近7天）
  const bpRecords = [
    { sys: 135, dia: 88, daysAgo: 6 },
    { sys: 132, dia: 85, daysAgo: 5 },
    { sys: 128, dia: 82, daysAgo: 4 },
    { sys: 130, dia: 84, daysAgo: 3 },
    { sys: 126, dia: 80, daysAgo: 2 },
    { sys: 128, dia: 82, daysAgo: 1 },
    { sys: 125, dia: 78, daysAgo: 0 },
  ];

  for (const record of bpRecords) {
    await prisma.healthRecord.create({
      data: {
        userId: user.id,
        type: "bp",
        value: JSON.stringify({ sys: record.sys, dia: record.dia }),
        recordedAt: new Date(Date.now() - record.daysAgo * 24 * 60 * 60 * 1000),
      },
    });
  }
  console.log(`   ✅ 创建 ${bpRecords.length} 条血压记录`);

  // 心率记录
  const heartRates = [72, 75, 68, 71, 74, 70, 73];
  for (let i = 0; i < heartRates.length; i++) {
    await prisma.healthRecord.create({
      data: {
        userId: user.id,
        type: "heart_rate",
        value: JSON.stringify({ rate: heartRates[i] }),
        recordedAt: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000),
      },
    });
  }
  console.log(`   ✅ 创建 ${heartRates.length} 条心率记录`);

  // 步数记录
  const steps = [3200, 4500, 2800, 5100, 4200, 3800, 4600];
  for (let i = 0; i < steps.length; i++) {
    await prisma.healthRecord.create({
      data: {
        userId: user.id,
        type: "steps",
        value: JSON.stringify({ count: steps[i] }),
        recordedAt: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000),
      },
    });
  }
  console.log(`   ✅ 创建 ${steps.length} 条步数记录`);

  // 6. 创建用药提醒
  console.log("\n💊 创建用药提醒...");
  await prisma.medication.deleteMany({
    where: { userId: user.id },
  });

  const medications = [
    { name: "降压药", time: "08:00", dosage: "1片" },
    { name: "降压药", time: "20:00", dosage: "1片" },
    { name: "钙片", time: "12:00", dosage: "2片" },
  ];

  for (const med of medications) {
    await prisma.medication.create({
      data: {
        userId: user.id,
        name: med.name,
        time: med.time,
        dosage: med.dosage,
        enabled: true,
      },
    });
  }
  console.log(`   ✅ 创建 ${medications.length} 个用药提醒`);

  // 7. 创建通知
  console.log("\n🔔 创建通知...");
  await prisma.notification.deleteMany({
    where: { userId: user.id },
  });

  const notifications = [
    {
      title: "欢迎使用岁岁",
      content: "爷爷好！我是您的数字灵宠岁岁，以后我会每天陪伴您，提醒您吃药哦~",
      type: "info",
    },
    {
      title: "家庭圈动态",
      content: "小王查看了您的健康报告，为您点赞了！",
      type: "info",
    },
    {
      title: "用药提醒",
      content: "记得晚上8点吃降压药哦~",
      type: "warning",
    },
  ];

  for (const notif of notifications) {
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: notif.title,
        content: notif.content,
        type: notif.type,
        read: false,
      },
    });
  }
  console.log(`   ✅ 创建 ${notifications.length} 条通知`);

  // 8. 创建聊天记录
  console.log("\n💬 创建聊天记录...");
  await prisma.chatMessage.deleteMany({
    where: { userId: user.id },
  });

  const chatMessages = [
    { role: "user", content: "你好", emotion: null },
    { role: "assistant", content: "爷爷好呀！今天感觉怎么样？", emotion: "happy" },
    { role: "user", content: "我今天血压有点高", emotion: null },
    { role: "assistant", content: "爷爷要注意休息哦~要不要记录一下血压数据呢？", emotion: "worried" },
  ];

  for (const msg of chatMessages) {
    await prisma.chatMessage.create({
      data: {
        userId: user.id,
        role: msg.role,
        content: msg.content,
        emotion: msg.emotion,
      },
    });
  }
  console.log(`   ✅ 创建 ${chatMessages.length} 条聊天记录`);

  console.log("\n✅ 测试数据播种完成！");
  console.log("\n📊 数据统计:");
  console.log(`   - 用户: 3 人`);
  console.log(`   - 家庭圈: 1 个`);
  console.log(`   - 健康记录: ${bpRecords.length + heartRates.length + steps.length} 条`);
  console.log(`   - 用药提醒: ${medications.length} 个`);
  console.log(`   - 通知: ${notifications.length} 条`);
  console.log(`   - 聊天记录: ${chatMessages.length} 条`);
  console.log("\n🔑 默认测试用户 ID: user_grandpa_001 (张爷爷)");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
