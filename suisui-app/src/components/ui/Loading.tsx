"use client";

import { motion } from "framer-motion";

interface LoadingProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  fullScreen?: boolean;
}

export function Loading({ size = "md", text, fullScreen = false }: LoadingProps) {
  const sizeMap = {
    sm: { container: "w-8 h-8", text: "text-xs" },
    md: { container: "w-12 h-12", text: "text-sm" },
    lg: { container: "w-16 h-16", text: "text-base" },
  };

  const emojiSize = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const content = (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className={`${sizeMap[size].container} flex items-center justify-center`}
      >
        <motion.span
          className={emojiSize[size]}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          🐱
        </motion.span>
      </motion.div>
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`${sizeMap[size].text} text-gray-500 dark:text-gray-400`}
        >
          {text}
        </motion.p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAFAF5] dark:bg-[#1A1A2E]">
        {content}
      </div>
    );
  }

  return content;
}

// 骨架屏组件
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`bg-gray-200 dark:bg-gray-700 rounded-lg ${className}`}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
  );
}

// 卡片骨架屏
export function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <Skeleton className="h-4 w-24 mb-2" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
      <Skeleton className="h-20 w-full rounded-xl" />
    </div>
  );
}

// 任务列表骨架屏
export function TaskListSkeleton() {
  return (
    <div className="bg-white dark:bg-[#252542] rounded-3xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-4 w-16" />
      </div>
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
          <Skeleton className="w-6 h-6 rounded-full" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}

// 健康数据骨架屏
export function HealthDataSkeleton() {
  return (
    <div className="space-y-3">
      {/* 健康评分骨架 */}
      <div className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm">
        <div className="flex justify-center py-4">
          <Skeleton className="w-36 h-36 rounded-full" />
        </div>
      </div>

      {/* 图表骨架 */}
      <div className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm">
        <Skeleton className="h-4 w-32 mb-3" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>

      {/* 摘要骨架 */}
      <div className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm">
        <Skeleton className="h-4 w-24 mb-3" />
        <div className="grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

// 家庭圈骨架屏
export function FamilySkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2].map((i) => (
        <div key={i} className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <Skeleton className="w-12 h-12 rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-4 w-20 mb-2" />
              <Skeleton className="h-3 w-14 rounded-full" />
            </div>
            <Skeleton className="h-8 w-16 rounded-full" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 flex-1 rounded-lg" />
            <Skeleton className="h-10 flex-1 rounded-lg" />
            <Skeleton className="h-10 flex-1 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Loading;
