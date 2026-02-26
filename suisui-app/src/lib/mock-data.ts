// 模拟健康数据 - 7天血压记录
export const mockBPData = [
  { day: "周一", sys: 128, dia: 82, date: "2/3" },
  { day: "周二", sys: 135, dia: 88, date: "2/4" },
  { day: "周三", sys: 125, dia: 80, date: "2/5" },
  { day: "周四", sys: 142, dia: 92, date: "2/6" },
  { day: "周五", sys: 130, dia: 85, date: "2/7" },
  { day: "周六", sys: 126, dia: 81, date: "2/8" },
  { day: "周日", sys: 128, dia: 82, date: "2/9" },
];

// 用药日历数据 - 当月
export const mockMedCalendar = [
  { date: 1, taken: true },
  { date: 2, taken: true },
  { date: 3, taken: true },
  { date: 4, taken: false },
  { date: 5, taken: true },
  { date: 6, taken: true },
  { date: 7, taken: true },
  { date: 8, taken: true },
  { date: 9, taken: false }, // 今天还没吃
];

// 家庭成员数据
export const mockFamilyMembers = [
  {
    id: "demo-user-1",
    name: "张爷爷",
    role: "长辈",
    avatar: "👴",
    petName: "岁岁",
    petMood: "happy",
    healthSummary: {
      bp: "128/82 mmHg",
      bpStatus: "normal" as const,
      medTaken: 2,
      medTotal: 3,
      steps: 4500,
    },
    lastActivity: "10分钟前服用了降压药",
  },
  {
    id: "demo-user-2",
    name: "小王",
    role: "子女",
    avatar: "👩",
    petName: "团团",
    petMood: "happy",
    healthSummary: {
      bp: "118/75 mmHg",
      bpStatus: "normal" as const,
      medTaken: 0,
      medTotal: 0,
      steps: 8200,
    },
    lastActivity: "1小时前查看了健康报告",
  },
  {
    id: "demo-user-3",
    name: "小明",
    role: "孙辈",
    avatar: "👦",
    petName: "蹦蹦",
    petMood: "excited",
    healthSummary: {
      bp: "-",
      bpStatus: "normal" as const,
      medTaken: 0,
      medTotal: 0,
      steps: 12000,
    },
    lastActivity: "完成了散步任务",
  },
];

// 动态流数据
export const mockActivities = [
  { id: "a1", user: "张爷爷", action: "已服用降压药", time: "10分钟前", type: "medication" as const },
  { id: "a2", user: "小王", action: "查看了健康报告", time: "1小时前", type: "view" as const },
  { id: "a3", user: "小明", action: "完成了散步任务", time: "2小时前", type: "task" as const },
  { id: "a4", user: "张爷爷", action: "血压测量: 128/82 mmHg", time: "3小时前", type: "health" as const },
  { id: "a5", user: "小王", action: "发送了鼓励消息", time: "昨天", type: "message" as const },
];

// 健康摘要
export function calculateHealthScore(bpSys: number, bpDia: number, medCompliance: number): number {
  let score = 100;

  // 血压评分 (最高扣30分)
  if (bpSys > 140 || bpDia > 90) score -= 20;
  else if (bpSys > 130 || bpDia > 85) score -= 10;
  else if (bpSys < 90 || bpDia < 60) score -= 15;

  // 用药依从性 (最高扣30分)
  score -= Math.round((1 - medCompliance) * 30);

  return Math.max(0, Math.min(100, score));
}

export function getHealthLevel(score: number): { label: string; color: string } {
  if (score >= 90) return { label: "非常好", color: "#7FD8BE" };
  if (score >= 75) return { label: "良好", color: "#FF9F40" };
  if (score >= 60) return { label: "一般", color: "#FFB347" };
  if (score >= 45) return { label: "需注意", color: "#FF6B6B" };
  return { label: "请就医", color: "#FF4444" };
}
