"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import PageTransition from "@/components/layout/PageTransition";
import { speak, stopSpeaking } from "@/lib/voice";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  emotion?: string;
  action?: string;
  timestamp: Date;
}

const QUICK_ACTIONS = [
  { label: "🩸 测血压", message: "我想测一下血压" },
  { label: "💊 吃药了", message: "我已经吃药了" },
  { label: "🚶 散步", message: "我今天出去散步了" },
  { label: "😴 晚安", message: "晚安" },
  { label: "👋 你好", message: "你好" },
  { label: "❤️ 抱抱", message: "抱抱你" },
];

// 聊天气泡组件
function ChatBubble({ message, isUser, petType }: { message: Message; isUser: boolean; petType: string }) {
  const petEmojis: Record<string, string> = {
    cat: "🐱",
    bear: "🐻",
    panda: "🐼",
    dog: "🐶",
    fox: "🦊",
  };
  const petEmoji = petEmojis[petType] || "🐱";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 mb-4 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* 头像 */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 shadow-md ${
          isUser
            ? "bg-gradient-to-br from-[#6C9BCF] to-[#5BA3D9]"
            : "bg-gradient-to-br from-[#FFB347] to-[#FF9F40]"
        }`}
      >
        {isUser ? "👤" : petEmoji}
      </motion.div>

      {/* 消息气泡 */}
      <div
        className={`max-w-[75%] rounded-3xl px-5 py-3.5 ${
          isUser
            ? "bg-gradient-to-br from-[#6C9BCF] to-[#5BA3D9] text-white rounded-tr-lg"
            : "bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-tl-lg shadow-lg"
        }`}
      >
        <p className="text-[15px] leading-relaxed">{message.content}</p>
        <p className={`text-[10px] mt-1.5 ${isUser ? "text-white/60" : "text-gray-400"}`}>
          {message.timestamp.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
    </motion.div>
  );
}

// 语音按钮组件
function VoiceButton({
  onResult,
  isListening,
  setIsListening,
}: {
  onResult: (text: string) => void;
  isListening: boolean;
  setIsListening: (v: boolean) => void;
}) {
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("您的浏览器不支持语音识别，请使用Chrome浏览器");
      return;
    }

    const recognition = new SR();
    recognition.lang = "zh-CN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const text = event.results[0][0].transcript;
      onResult(text);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={toggleListening}
      className={`relative w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 ${
        isListening
          ? "bg-gradient-to-br from-[#FF6B6B] to-[#FF8585] text-white shadow-lg shadow-red-300/40"
          : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
      }`}
    >
      {isListening ? (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          🎤
        </motion.div>
      ) : (
        "🎤"
      )}
      {isListening && (
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-[#FF6B6B]"
          animate={{ scale: [1, 1.3], opacity: [1, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
}

// 打字动画指示器
function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex gap-3 mb-4"
    >
      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FFB347] to-[#FF9F40] flex items-center justify-center text-xl shadow-md">
        🐱
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-3xl rounded-tl-lg px-5 py-4 shadow-lg">
        <div className="flex gap-1.5">
          {[0, 0.15, 0.3].map((delay, i) => (
            <motion.div
              key={i}
              className="w-2.5 h-2.5 bg-gradient-to-r from-[#FFB347] to-[#FF9F40] rounded-full"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ChatPage() {
  const router = useRouter();
  const { petName, petType, setPetState, recordMedication } = useAppStore();

  const petEmojis: Record<string, string> = {
    cat: "🐱",
    bear: "🐻",
    panda: "🐼",
    dog: "🐶",
    fox: "🦊",
  };
  const petEmoji = petEmojis[petType] || "🐱";

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `你好呀~我是${petName}！有什么想跟我说的嘛？`,
      emotion: "happy",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isPetSpeaking, setIsPetSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const processVoiceCommand = (text: string): { action?: string; response?: string } => {
    const lowerText = text.toLowerCase();

    if (lowerText.includes("测血压") || lowerText.includes("血压")) {
      return { action: "navigate_health", response: "好的~我们去测血压吧！" };
    }
    if (lowerText.includes("吃药") || lowerText.includes("服药")) {
      return { action: "record_med", response: "太棒了！我来帮你记录一下~" };
    }
    if (lowerText.includes("散步") || lowerText.includes("运动")) {
      return { action: "navigate_health", response: "运动真棒！我也要跟着一起~" };
    }
    if (lowerText.includes("晚安")) {
      return { action: "sleep", response: "晚安~做个好梦哦！" };
    }
    if (lowerText.includes("你好") || lowerText.includes("嗨")) {
      return { response: "你好呀~今天心情怎么样？" };
    }
    if (lowerText.includes("抱抱") || lowerText.includes("喜欢")) {
      return { response: "我也好喜欢你~给你一个大大的拥抱！" };
    }
    return {};
  };

  const handleCommandAction = (action?: string) => {
    setTimeout(() => {
      switch (action) {
        case "navigate_health":
          router.push("/health");
          break;
        case "record_med":
          recordMedication();
          break;
        case "sleep":
          setPetState("sleeping");
          break;
      }
    }, 1500);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const commandResult = processVoiceCommand(text);
    if (commandResult.action && commandResult.response) {
      const userMsg: Message = {
        id: `msg-${Date.now()}`,
        role: "user",
        content: text.trim(),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");

      const assistantMsg: Message = {
        id: `msg-${Date.now()}-cmd`,
        role: "assistant",
        content: commandResult.response,
        emotion: "happy",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      speak(commandResult.response, () => setIsPetSpeaking(true), () => setIsPetSpeaking(false));
      handleCommandAction(commandResult.action);
      return;
    }

    stopSpeaking();
    setIsPetSpeaking(false);

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text.trim(),
          history: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();

      const assistantMsg: Message = {
        id: `msg-${Date.now()}-reply`,
        role: "assistant",
        content: data.text || "嘿嘿~",
        emotion: data.emotion,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (data.text) {
        speak(data.text, () => setIsPetSpeaking(true), () => setIsPetSpeaking(false));
      }

      const emotionToState: Record<string, string> = {
        excited: "happy",
        happy: "happy",
        worried: "idle",
        sleepy: "sleeping",
        hungry: "hungry",
        neutral: "idle",
        shy: "shy",
        angry: "angry",
      };
      const newState = emotionToState[data.emotion] || "idle";
      setPetState(newState as "happy" | "sleeping" | "hungry" | "idle" | "shy" | "angry");
      if (newState !== "idle") {
        setTimeout(() => setPetState("idle"), 15000);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-err`,
          role: "assistant",
          content: "哎呀~我没听清，再说一遍好不好？",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="flex flex-col h-screen max-h-screen bg-[#FAFAF5] dark:bg-[#1A1A2E]">
        {/* 顶部导航 */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 px-5 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-700 sticky top-0 z-20"
        >
          <Link href="/" className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
            ←
          </Link>
          <div className="flex items-center gap-3">
            <motion.div
              className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FFB347] to-[#FF9F40] flex items-center justify-center text-2xl shadow-lg"
              animate={isPetSpeaking ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.5, repeat: isPetSpeaking ? Infinity : 0 }}
            >
              {petEmoji}
            </motion.div>
            <div>
              <h1 className="text-base font-bold text-gray-800 dark:text-white">{petName}</h1>
              <p className={`text-xs ${isPetSpeaking ? "text-[#7FD8BE]" : "text-gray-400"}`}>
                {isPetSpeaking ? "正在说话..." : "在线"}
              </p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              if (isPetSpeaking) {
                stopSpeaking();
                setIsPetSpeaking(false);
              } else {
                const lastMsg = messages.filter((m) => m.role === "assistant").pop();
                if (lastMsg) {
                  speak(lastMsg.content, () => setIsPetSpeaking(true), () => setIsPetSpeaking(false));
                }
              }
            }}
            className={`ml-auto w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all ${
              isPetSpeaking
                ? "bg-gradient-to-br from-[#FF6B6B] to-[#FF8585] text-white shadow-lg"
                : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            {isPetSpeaking ? "🔊" : "🔈"}
          </motion.button>
        </motion.header>

        {/* 消息区域 */}
        <div className="flex-1 overflow-y-auto px-4 py-4 pb-44">
          {messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} isUser={msg.role === "user"} petType={petType} />
          ))}

          <AnimatePresence>
            {isLoading && <TypingIndicator />}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* 快捷操作 */}
        <div className="fixed bottom-[152px] left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 z-10">
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {QUICK_ACTIONS.map((qa) => (
              <motion.button
                key={qa.label}
                whileTap={{ scale: 0.92 }}
                onClick={() => sendMessage(qa.message)}
                className="flex-shrink-0 px-4 py-2.5 bg-white dark:bg-gray-800 rounded-2xl text-sm text-[#FF9F40] font-medium shadow-md hover:shadow-lg hover:bg-orange-50 dark:hover:bg-gray-700 transition-all"
              >
                {qa.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* 输入框 */}
        <div className="fixed bottom-[72px] left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border-t border-gray-100 dark:border-gray-700 px-4 py-4 z-10">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder="和我说点什么..."
              className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-2xl px-5 py-3.5 text-[15px] outline-none focus:ring-2 focus:ring-[#FF9F40]/30 transition-all dark:text-white dark:placeholder-gray-400"
            />
            <VoiceButton
              onResult={(text) => sendMessage(text)}
              isListening={isListening}
              setIsListening={setIsListening}
            />
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all ${
                input.trim()
                  ? "bg-gradient-to-br from-[#FF9F40] to-[#FFB347] text-white shadow-lg shadow-orange-300/40"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-400"
              }`}
            >
              📤
            </motion.button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
