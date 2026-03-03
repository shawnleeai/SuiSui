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
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-24 h-24 rounded-full flex items-center justify-center text-4xl"
        style={{
          background: 'linear-gradient(135deg, #A8E6CF, #DCEDC1)',
          boxShadow: '0 8px 32px rgba(168, 230, 207, 0.4)',
        }}
      >
        🌱
      </motion.div>
    </div>
  ),
});

// iOS风格任务项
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
      transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
      className={`flex items-center justify-between py-3 px-4 ${
        index > 0 ? "border-t border-[var(--ios-gray5)]" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => !task.completed && onComplete(task.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            task.completed
              ? "bg-[var(--sprout-primary)] border-[var(--sprout-primary)]"
              : "border-[var(--ios-gray3)]"
          }`}
        >
          <AnimatePresence>
            {task.completed && (
              <motion.svg
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                width="12"
                height="12"
                viewBox="0 0 12 12"
              >
                <path
                  d="M2 6L5 9L10 3"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>
        <span
          className={`text-[15px] ${
            task.completed
              ? "text-[var(--ios-label-tertiary)] line-through"
              : "text-[var(--ios-label)]"
          }`}
        >
          {task.title}
        </span>
      </div>
      <span
        className={`text-xs px-2 py-1 rounded-full ${
          task.completed
            ? "bg-[var(--ios-gray6)] text-[var(--ios-gray)]"
            : "bg-[var(--sprout-primary-soft)] text-[var(--sprout-primary)]"
        }`}
      >
        {task.reward}
      </span>
    </motion.div>
  );
}

// iOS风格喂药按钮
function FeedButton() {
  const { petStatus, petState, feedPet } = useAppStore();
  const isHungry = petStatus.hunger < 40;
  const isEating = petState === "eating";

  if (!isHungry && petState !== "hungry") return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-center py-3"
    >
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={feedPet}
        disabled={isEating}
        className={`ios-button ${
          isEating
            ? "bg-[var(--ios-gray4)] text-[var(--ios-gray)]"
            : "ios-button-primary"
        } shadow-lg`}
        style={{
          boxShadow: isEating ? 'none' : '0 4px 20px rgba(52, 199, 89, 0.4)',
        }}
      >
        <span className="flex items-center gap-2">
          {isEating ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                ⏳
              </motion.span>
              喂食中...
            </>
          ) : (
            <>
              <span>💊</span>
              喂药啦
            </>
          )}
        </span>
      </motion.button>
    </motion.div>
  );
}

// iOS风格灵宠交互区
function PetInteraction() {
  const { petState, interactWithPet } = useAppStore();
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleInteraction = () => {
    interactWithPet();
    setShowHint(false);
  };

  return (
    <div className="relative h-full min-h-[300px]">
      {/* 背景光晕 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-64 h-64 rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(168, 230, 207, 0.5) 0%, transparent 70%)',
          }}
        />
      </div>

      <ErrorBoundary
        fallback={
          <div className="flex items-center justify-center h-full min-h-[300px]">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-8xl"
            >
              🌱
            </motion.div>
          </div>
        }
      >
        <div
          className="absolute inset-0 cursor-pointer"
          onClick={handleInteraction}
        >
          <Pet3D onInteraction={handleInteraction} />
        </div>
      </ErrorBoundary>

      <AnimatePresence>
        {showHint && petState === "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 ios-glass px-4 py-2 rounded-full"
          >
            <span className="text-sm text-[var(--ios-label-secondary)]">
              点击抚摸芽芽 ✨
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// iOS风格健康摘要
function HealthSummaryCard() {
  const { bpSys, bpDia, medTaken, medTotal } = useAppStore();
  const medProgress = (medTaken / medTotal) * 100;

  const getBPStatus = () => {
    if (bpSys < 120 && bpDia < 80) return { text: "理想", color: "#34C759" };
    if (bpSys < 140 && bpDia < 90) return { text: "正常", color: "#007AFF" };
    return { text: "偏高", color: "#FF3B30" };
  };

  const bpStatus = getBPStatus();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mx-4 mt-4 ios-card p-4"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'linear-gradient(135deg, #A8E6CF, #81C784)' }}
          >
            💊
          </div>
          <div>
            <p className="ios-headline">今日健康</p>
            <p className="ios-footnote text-[var(--ios-label-tertiary)]">查看详情 →</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[var(--ios-gray6)] rounded-xl p-3">
          <p className="ios-footnote text-[var(--ios-label-tertiary)] mb-1">血压</p>
          <p className="ios-title-3" style={{ color: bpStatus.color }}>
            {bpSys}/{bpDia}
          </p>
          <p className="ios-caption text-[var(--ios-gray)]">mmHg · {bpStatus.text}</p>
        </div>

        <div className="bg-[var(--ios-gray6)] rounded-xl p-3">
          <p className="ios-footnote text-[var(--ios-label-tertiary)] mb-1">服药</p>
          <p className="ios-title-3 text-[var(--sprout-primary)]">
            {medTaken}/{medTotal}
          </p>
          <div className="mt-1 h-1.5 bg-[var(--ios-gray4)] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'var(--sprout-primary)' }}
              initial={{ width: 0 }}
              animate={{ width: `${medProgress}%` }}
              transition={{ duration: 0.5 }}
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
    tasks,
    completeTask,
    petStatus,
    petState,
    petMessage,
    setPetState,
    setPetMessage,
    notifications,
    dataLoaded,
    loadAllData,
    checkAndResetDaily,
  } = useAppStore();

  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    checkAndResetDaily();
    if (!dataLoaded) {
      loadAllData();
    }
  }, [dataLoaded, loadAllData, checkAndResetDaily]);

  useEffect(() => {
    if (petStatus.hunger < 30 && petState === "idle") {
      setPetState("hungry");
      setPetMessage("主人，我有点饿了，该吃药了吗？");
    }
  }, [petStatus.hunger, petState, setPetState, setPetMessage]);

  return (
    <PageTransition>
      <div className="min-h-screen pb-24" style={{ background: 'var(--ios-bg)' }}>
        {/* iOS风格导航栏 */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-20 px-4 pt-4 pb-2 ios-glass"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="ios-title-2 flex items-center gap-2">
                <span className="text-2xl">🌱</span>
                <span className="text-[var(--sprout-primary)]">{petName}</span>
              </h1>
              <p className="ios-footnote text-[var(--ios-label-tertiary)] mt-0.5">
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
                className="w-9 h-9 rounded-full bg-[var(--ios-gray6)] flex items-center justify-center text-lg"
              >
                ⚙️
              </Link>
              <Link href="/family" className="relative">
                <div className="w-9 h-9 rounded-full bg-[var(--ios-gray6)] flex items-center justify-center text-lg">
                  🔔
                </div>
                <AnimatePresence>
                  {unread > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[var(--ios-red)] text-white text-[10px] font-semibold rounded-full flex items-center justify-center"
                    >
                      {unread}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </div>
          </div>
        </motion.header>

        {/* iOS风格灵宠展示区 */}
        <div className="mx-4 mt-3 ios-card overflow-hidden">
          <div
            className="relative min-h-[300px]"
            style={{
              background: 'linear-gradient(180deg, rgba(168, 230, 207, 0.3) 0%, rgba(220, 237, 193, 0.2) 100%)',
            }}
          >
            <Suspense
              fallback={
                <div className="flex items-center justify-center h-full min-h-[300px]">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-20 h-20 rounded-full flex items-center justify-center text-3xl"
                    style={{
                      background: 'linear-gradient(135deg, #A8E6CF, #DCEDC1)',
                    }}
                  >
                    🌱
                  </motion.div>
                </div>
              }
            >
              <PetInteraction />
            </Suspense>
          </div>
        </div>

        {/* iOS风格对话气泡 */}
        <AnimatePresence mode="wait">
          {petMessage && (
            <motion.div
              key={petMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-4 mt-3 ios-glass rounded-2xl p-3 text-center"
            >
              <p className="ios-body text-[var(--ios-label)]">{petMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 喂药按钮 */}
        <FeedButton />

        {/* iOS风格状态条 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-4 mt-3 ios-card"
        >
          <PetStatus />
        </motion.div>

        {/* iOS风格任务列表 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mx-4 mt-3 ios-card overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-[var(--ios-gray5)]">
            <div className="flex items-center justify-between">
              <h2 className="ios-headline">今日任务</h2>
              <div className="flex items-center gap-2">
                <span className="ios-footnote text-[var(--ios-label-tertiary)]">
                  {tasks.filter((t) => t.completed).length}/{tasks.length}
                </span>
                <div className="w-12 h-1 bg-[var(--ios-gray4)] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'var(--sprout-primary)' }}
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
          <div>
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
