"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

function StatusBar({
  icon,
  label,
  value,
  color,
  delay = 0,
}: {
  icon: string;
  label: string;
  value: number;
  color: string;
  delay?: number;
}) {
  // 根据数值决定状态
  const getStatus = (val: number) => {
    if (val >= 70) return { color: '#34C759', label: '良好' };
    if (val >= 40) return { color: '#FF9500', label: '一般' };
    return { color: '#FF3B30', label: '需注意' };
  };

  const status = getStatus(value);

  return (
    <motion.div
      className="flex items-center gap-3 flex-1"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
    >
      <span className="text-lg">{icon}</span>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <span className="ios-footnote text-[var(--ios-label-tertiary)]">{label}</span>
          <span 
            className="ios-caption font-medium"
            style={{ color: status.color }}
          >
            {value}%
          </span>
        </div>
        <div className="h-2 bg-[var(--ios-gray5)] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: color }}
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.6, delay: delay + 0.1, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function PetStatus() {
  const { petStatus } = useAppStore();

  return (
    <div className="flex gap-4 px-4 py-4">
      <StatusBar
        icon="🌿"
        label="饱食度"
        value={petStatus.hunger}
        color="#34C759"
        delay={0}
      />
      <StatusBar
        icon="⚡"
        label="活力"
        value={petStatus.energy}
        color="#007AFF"
        delay={0.08}
      />
      <StatusBar
        icon="💚"
        label="心情"
        value={petStatus.mood}
        color="#AF52DE"
        delay={0.16}
      />
    </div>
  );
}
