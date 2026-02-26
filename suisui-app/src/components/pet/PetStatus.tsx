"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

function StatusBar({
  icon,
  label,
  value,
  gradientClass,
  delay = 0,
}: {
  icon: string;
  label: string;
  value: number;
  gradientClass: string;
  delay?: number;
}) {
  return (
    <motion.div
      className="flex items-center gap-2 flex-1"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <span className="text-lg">{icon}</span>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-[#636E72] dark:text-gray-400 font-medium">{label}</span>
          <span className="text-xs font-bold text-[#2D3436] dark:text-white">{value}%</span>
        </div>
        <div className="h-2.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${gradientClass}`}
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.8, delay: delay + 0.2, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function PetStatus() {
  const { petStatus } = useAppStore();

  return (
    <div className="flex gap-3 px-4 py-3">
      <StatusBar
        icon="💊"
        label="饥饿"
        value={petStatus.hunger}
        gradientClass="progress-hunger"
        delay={0}
      />
      <StatusBar
        icon="🏃"
        label="体力"
        value={petStatus.energy}
        gradientClass="progress-energy"
        delay={0.1}
      />
      <StatusBar
        icon="❤️"
        label="心情"
        value={petStatus.mood}
        gradientClass="progress-mood"
        delay={0.2}
      />
    </div>
  );
}
