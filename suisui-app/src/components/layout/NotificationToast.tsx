"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";

export default function NotificationToast() {
  const { notifications, markNotificationRead } = useAppStore();
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  const unreadNotifications = notifications.filter(n => !n.read && !dismissedIds.has(n.id));
  const currentNotification = unreadNotifications[0];

  const typeStyles = {
    info: { bg: "bg-[#6C9BCF]", icon: "ℹ️" },
    warning: { bg: "bg-[#FF9F40]", icon: "⚠️" },
    success: { bg: "bg-[#7FD8BE]", icon: "✅" },
  };

  const style = currentNotification ? typeStyles[currentNotification.type as keyof typeof typeStyles] : typeStyles.info;

  const handleDismiss = () => {
    if (currentNotification) {
      markNotificationRead(currentNotification.id);
      setDismissedIds(prev => new Set([...prev, currentNotification.id]));
    }
  };

  return (
    <AnimatePresence>
      {currentNotification && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed top-16 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-32px)] max-w-[430px]"
        >
          <div className={`${style.bg} text-white rounded-2xl shadow-lg p-4 flex items-start gap-3`}>
            <span className="text-xl flex-shrink-0">{style.icon}</span>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold mb-0.5">{currentNotification.title}</h4>
              <p className="text-xs opacity-90 line-clamp-2">{currentNotification.content}</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleDismiss}
              className="text-white/70 hover:text-white flex-shrink-0 text-lg"
            >
              ✕
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
