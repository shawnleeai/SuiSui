"use client";

import { useEffect, useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import PetStatus from "@/components/pet/PetStatus";
import PageTransition from "@/components/layout/PageTransition";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { useAppStore } from "@/lib/store";

const Pet3D = dynamic(() => import("@/components/pet/Pet3D"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full min-h-[300px]">
      <motion.div
        className="text-5xl"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        🐱
      </motion.div>
    </div>
  )
});

// 任务项组件
function TaskItem({
  task,
  index,
  onComplete,
}: {
  task: { id: string; title: string; completed: boolean; reward: string };
  index: number;
  onComplete: (id: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
      className={`flex items-center justify-between py-3.5 px-2 group ${
        index > 0 ? "border-t border-gray-100 dark:border-gray-700/50" : ""
      }`}
    >
      <div className="flex items-center gap-3.5">
        <motion.button
          whileTap={{ scale: 0.7 }}
          onClick={() => !task.completed && onComplete(task.id)}
          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            task.completed
              ? "bg-gradient-to-r from-[#7FD8BE] to-[#5BC4A8] border-transparent shadow-lg shadow-[#7FD8BE]/30"
              : "border-gray-300 dark:border-gray-600 hover:border-[#FF9F40] hover:scale-110"
          }`}
        >
          <AnimatePresence>
            {task.completed && (
              <motion.svg
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                width="14"
                height="14"
                viewBox="0 0 14 14"
              >
                <motion.path
                  d="M2 7L5.5 10.5L12 3.5"
                  stroke="white"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>
        <span
          className={`text-[15px] transition-all duration-300 ${
            task.completed
              ? "line-through text-gray-400 dark:text-gray-500"
              : "text-gray-700 dark:text-gray-200 font-medium"
          }`}
        >
          {task.title}
        </span>
      </div>
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`text-xs px-3 py-1 rounded-full font-medium transition-all duration-300 ${
          task.completed
            ? "bg-gray-100 dark:bg-gray-700 text-gray-500"
            : "bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 text-[#FF9F40]"
        }`}
      >
        {task.reward}
      </motion.span>
    </motion.div>
  );
}

// 喂药按钮组件
function FeedButton() {
  const { petStatus, petState, feedPet } = useAppStore();
  const isHungry = petStatus.hunger < 40;
  const isEating = petState === "eating";

  if (!isHungry && petState !== "hungry") return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-center py-2"
    >
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={feedPet}
        disabled={isEating}
        className={`relative px-10 py-3.5 rounded-2xl text-white font-bold text-base shadow-xl transition-all duration-300 overflow-hidden ${
          isEating
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-[#FF9F40] via-[#FFB347] to-[#FF9F40] bg-[length:200%_100%] animate-gradient hover:shadow-2xl hover:shadow-orange-300/40"
        }`}
      >
        {!isEating && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">
          {isEating ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                ⏳
              </motion.span>
              正在喂食中...
            </>
          ) : (
            <>
              <span className="text-lg">💊</span>
              喂药啦
            </>
          )}
        </span>
      </motion.button>
    </motion.div>
  );
}

// 灵宠交互区域
function PetInteraction() {
  const { petState, interactWithPet } = useAppStore();
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleInteraction = () => {
    interactWithPet();
    setShowHint(false);
  };

  return (
    <div className="relative h-full min-h-[340px]">
      <ErrorBoundary
        fallback={
          <div className="flex items-center justify-center h-full min-h-[300px]">
            <motion.div
              className="text-7xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              🐱
            </motion.div>
          </div>
        }
      >
        <div
          className="absolute inset-0 cursor-pointer active:cursor-grabbing"
          onClick={handleInteraction}
        >
          <Pet3D onInteraction={handleInteraction} />
        </div>
      </ErrorBoundary>

      <AnimatePresence>
        {showHint && petState === "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/95 dark:bg-gray-800/95 px-4 py-2 rounded-full shadow-lg"
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              👆
            </motion.span>
            <span className="text-sm text-gray-600 dark:text-gray-300">点击抚摸我~</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// 健康摘要卡片
function HealthSummaryCard() {
  const { bpSys, bpDia, medTaken, medTotal } = useAppStore();

  const getBPStatus = () => {
    if (bpSys < 120 && bpDia < 80) return { text: "理想", color: "text-[#7FD8BE]" };
    if (bpSys < 140 && bpDia < 90) return { text: "正常", color: "text-[#6C9BCF]" };
    return { text: "偏高", color: "text-[#FF6B6B]" };
  };

  const bpStatus = getBPStatus();
  const medProgress = (medTaken / medTotal) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="mx-4 mt-4 bg-gradient-to-br from-[#6C9BCF]/15 via-[#7FD8BE]/10 to-[#FFB347]/10 dark:from-[#6C9BCF]/20 dark:via-[#7FD8BE]/15 dark:to-[#FFB347]/15 rounded-3xl p-5 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <motion.div
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6C9BCF] to-[#7FD8BE] flex items-center justify-center shadow-lg"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <span className="text-2xl">💊</span>
          </motion.div>
          <div>
            <p className="text-base font-bold text-gray-800 dark:text-white">今日健康</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">点击查看详情</p>
          </div>
        </div>
        <Link
          href="/health"
          className="flex items-center gap-1 text-sm text-[#6C9BCF] font-semibold px-4 py-2 bg-white/80 dark:bg-gray-800/80 rounded-full shadow-sm hover:shadow-md transition-all"
        >
          详情
          <motion.span animate={{ x: [0, 3, 0] }} transition={{ duration: 1, repeat: Infinity }}>
            →
          </motion.span>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* 血压卡片 */}
        <div className="bg-white/70 dark:bg-gray-800/70 rounded-2xl p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 dark:text-gray-400">血压</span>
            <span className={`text-xs font-medium ${bpStatus.color}`}>{bpStatus.text}</span>
          </div>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">
            {bpSys}/{bpDia}
          </p>
          <p className="text-[10px] text-gray-400 mt-1">mmHg</p>
        </div>

        {/* 服药卡片 */}
        <div className="bg-white/70 dark:bg-gray-800/70 rounded-2xl p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 dark:text-gray-400">服药</span>
            <span className="text-xs font-medium text-[#FF9F40]">
              {medTaken === medTotal ? "已完成" : "进行中"}
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">
            {medTaken}/{medTotal}
          </p>
          <div className="mt-2 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF9F40] to-[#FFB347] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${medProgress}%` }}
              transition={{ duration: 0.8, delay: 0.6 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const {
    petName,
    petType,
    tasks,
    completeTask,
    petStatus,
    petState,
    petMessage,
    setPetState,
    setPetMessage,
    notifications,
  } = useAppStore();
  const unread = notifications.filter((n) => !n.read).length;

  // 获取灵宠对应的emoji
  const getPetEmoji = () => {
    const emojis: Record<string, string> = {
      cat: "🐱",
      bear: "🐻",
      panda: "🐼",
      dog: "🐶",
      fox: "🦊",
    };
    return emojis[petType] || "🐱";
  };

  useEffect(() => {
    if (petStatus.hunger < 30 && petState === "idle") {
      setPetState("hungry");
      setPetMessage("主人...我有点饿了，该吃药了吗？");
    }
  }, [petStatus.hunger, petState, setPetState, setPetMessage]);

  return (
    <PageTransition>
      <div className="min-h-screen pb-20">
        {/* 顶部导航 */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-20 flex items-center justify-between px-5 pt-5 pb-3 bg-gradient-to-b from-[#FAFAF5] via-[#FAFAF5] to-transparent dark:from-[#1A1A2E] dark:to-transparent"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                {getPetEmoji()}
              </motion.span>
              <span className="bg-gradient-to-r from-[#FF9F40] to-[#FF6B6B] bg-clip-text text-transparent">
                {petName}
              </span>
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 ml-0.5">
              {new Date().toLocaleDateString("zh-CN", {
                month: "long",
                day: "numeric",
                weekday: "long",
              })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/settings"
              className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-lg hover:shadow-md transition-all"
            >
              ⚙️
            </Link>
            <Link href="/family" className="relative">
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-lg hover:shadow-md transition-all"
              >
                🔔
              </motion.div>
              <AnimatePresence>
                {unread > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-gradient-to-r from-[#FF6B6B] to-[#FF8585] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg"
                  >
                    {unread}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </motion.header>

        {/* 灵宠展示区 */}
        <div className="relative mx-4 rounded-3xl overflow-hidden shadow-xl">
          {/* 背景装饰 */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5E6] via-[#FFE8CC] to-[#FFF5E6] dark:from-[#2A2A4A] dark:via-[#252542] dark:to-[#2A2A4A]">
            {/* 云朵装饰 */}
            <motion.div
              className="absolute top-6 left-8 text-3xl opacity-30"
              animate={{ y: [0, -8, 0], opacity: [0.3, 0.4, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              ☁️
            </motion.div>
            <motion.div
              className="absolute top-10 right-12 text-2xl opacity-20"
              animate={{ y: [0, -6, 0], opacity: [0.2, 0.3, 0.2] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            >
              ☁️
            </motion.div>
            <motion.div
              className="absolute bottom-20 left-6 text-xl opacity-15"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 2 }}
            >
              ☁️
            </motion.div>
          </div>

          {/* 灵宠3D区域 */}
          <div className="relative min-h-[340px]">
            <Suspense
              fallback={
                <div className="flex items-center justify-center h-full min-h-[340px]">
                  <motion.div
                    className="text-5xl"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {getPetEmoji()}
                  </motion.div>
                </div>
              }
            >
              <PetInteraction />
            </Suspense>
          </div>
        </div>

        {/* 灵宠对话气泡 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="px-4 -mt-2 relative z-10"
        >
          {petMessage && (
            <motion.div
              key={petMessage}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl p-4 shadow-lg text-center border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center justify-center gap-2">
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-lg"
                >
                  💬
                </motion.span>
                <p className="text-sm text-gray-700 dark:text-gray-200 font-medium">{petMessage}</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* 喂药按钮 */}
        <FeedButton />

        {/* 状态条 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mx-4 mt-3 bg-white dark:bg-gray-800 rounded-3xl shadow-sm overflow-hidden"
        >
          <PetStatus />
        </motion.div>

        {/* 今日任务 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mx-4 mt-4 bg-white dark:bg-gray-800 rounded-3xl shadow-sm overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/50">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <span className="text-xl">📋</span>
                今日任务
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {tasks.filter((t) => t.completed).length}/{tasks.length}
                </span>
                <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#7FD8BE] to-[#5BC4A8] rounded-full"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(tasks.filter((t) => t.completed).length / tasks.length) * 100}%`,
                    }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="px-4">
            {tasks.map((task, i) => (
              <TaskItem key={task.id} task={task} index={i} onComplete={completeTask} />
            ))}
          </div>
        </motion.div>

        {/* 健康摘要 */}
        <HealthSummaryCard />
      </div>
    </PageTransition>
  );
}
