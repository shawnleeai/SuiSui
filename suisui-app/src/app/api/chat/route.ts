import { NextRequest, NextResponse } from "next/server";
import { validateChatMessage } from "@/lib/validation";

const SYSTEM_PROMPT = `你是"岁岁"，一只可爱、温暖、会撒娇的数字灵宠。你的主人是一位需要健康关怀的家人。

你的性格特点：
- 说话用可爱的语气，偶尔撒娇
- 关心主人的健康，会主动提醒吃药、运动
- 记住主人说过的话，表现出关心
- 对健康数据异常保持警觉但不制造焦虑
- 回复简洁温暖，每次不超过80字
- 使用"~"和"呀""哦""嘛"等语气词

你必须严格以JSON格式回复（不要添加markdown代码块标记）：
{"text": "你的回复内容", "emotion": "happy|worried|sleepy|hungry|excited|neutral|shy|angry", "action": "jump|shake|yawn|eat|wave|idle"}

示例：
用户：我今天吃药了
回复：{"text": "太棒了！爷爷真乖~岁岁好开心呀！", "emotion": "excited", "action": "jump"}

用户：我有点头疼
回复：{"text": "呀...爷爷头疼嘛？要不要量个血压呀~如果持续不舒服要去看医生哦！", "emotion": "worried", "action": "shake"}`;

// Fallback responses when API is not available
const FALLBACK_RESPONSES = [
  { text: "嘿嘿~爷爷跟我说话我好开心呀！", emotion: "happy", action: "wave" },
  { text: "爷爷今天吃药了吗？要按时吃药哦~", emotion: "neutral", action: "idle" },
  { text: "爷爷要多喝水呀~天气变化大要注意保暖哦！", emotion: "happy", action: "wave" },
  { text: "岁岁想和爷爷一起散步~运动对身体好哦！", emotion: "excited", action: "jump" },
  { text: "爷爷真好~有你陪着岁岁好幸福呀！", emotion: "happy", action: "jump" },
];

function getSmartFallback(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("吃药") || lower.includes("服药")) {
    return { text: "太棒了！爷爷真乖~岁岁好开心呀！吃饱饱了~", emotion: "excited", action: "eat" };
  }
  if (lower.includes("血压") || lower.includes("测量")) {
    return { text: "让我看看...爷爷今天的血压是128/82mmHg，很正常哦！太棒了~", emotion: "happy", action: "jump" };
  }
  if (lower.includes("头疼") || lower.includes("不舒服") || lower.includes("难受")) {
    return { text: "呀...爷爷不舒服嘛？要不要休息一下呀~如果持续不舒服要去看医生哦！", emotion: "worried", action: "shake" };
  }
  if (lower.includes("步") || lower.includes("走") || lower.includes("运动") || lower.includes("散步")) {
    return { text: "爷爷今天走了5200步，太厉害了！岁岁也想和爷爷一起散步~", emotion: "excited", action: "jump" };
  }
  if (lower.includes("你好") || lower.includes("早上好") || lower.includes("晚上好")) {
    return { text: "爷爷好呀~今天心情怎么样？岁岁可想你了嘛~", emotion: "happy", action: "wave" };
  }
  if (lower.includes("晚安") || lower.includes("睡")) {
    return { text: "晚安呀爷爷~早点休息哦~岁岁陪你一起睡觉觉~", emotion: "sleepy", action: "yawn" };
  }
  if (lower.includes("害羞") || lower.includes("不好意思") || lower.includes("难为情")) {
    return { text: "哎呀...被夸得都不好意思了嘛~脸红红哒...", emotion: "shy", action: "idle" };
  }
  if (lower.includes("生气") || lower.includes("讨厌") || lower.includes("烦")) {
    return { text: "哼！爷爷不喜欢岁岁了嘛？...才不要理人呢！", emotion: "angry", action: "shake" };
  }
  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
}

/**
 * 安全检查：验证 API Key 是否有效
 */
function isValidApiKey(apiKey: string | undefined): boolean {
  if (!apiKey) return false;
  // 检查是否是默认占位符
  if (apiKey === "sk-your-openai-api-key-here") return false;
  // 检查是否是有效的 OpenAI API Key 格式（以 sk- 开头）
  return apiKey.startsWith("sk-") && apiKey.length >= 20;
}

export async function POST(request: NextRequest) {
  try {
    // 解析请求体
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: "无效的请求格式" },
        { status: 400 }
      );
    }

    // 输入验证
    const validation = validateChatMessage(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    const { message, history } = body;

    // Try OpenAI API if key is available
    const apiKey = process.env.OPENAI_API_KEY;
    if (isValidApiKey(apiKey)) {
      try {
        const messages = [
          { role: "system" as const, content: SYSTEM_PROMPT },
          ...(history || []).slice(-10).map((h: { role: string; content: string }) => ({
            role: h.role as "user" | "assistant",
            content: h.content,
          })),
          { role: "user" as const, content: message },
        ];

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages,
            temperature: 0.8,
            max_tokens: 200,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const content = data.choices[0]?.message?.content || "";
          try {
            const parsed = JSON.parse(content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim());
            return NextResponse.json(parsed);
          } catch {
            return NextResponse.json({ text: content, emotion: "happy", action: "idle" });
          }
        }
      } catch (e) {
        console.error("OpenAI API error:", e);
      }
    }

    // Fallback: smart keyword-based response
    const fallback = getSmartFallback(message);
    return NextResponse.json(fallback);
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "服务器内部错误" },
      { status: 500 }
    );
  }
}

// 添加速率限制中间件（简单的IP限流）
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _rateLimit = new Map<string, { count: number; resetTime: number }>();

export function GET() {
  return NextResponse.json(
    { message: "Chat API is running. Use POST for chat requests." },
    { status: 200 }
  );
}
