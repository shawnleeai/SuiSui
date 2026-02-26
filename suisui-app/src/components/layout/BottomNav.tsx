"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

const navItems = [
  { href: "/", icon: "🏠", label: "首页" },
  { href: "/chat", icon: "💬", label: "对话" },
  { href: "/health", icon: "📊", label: "健康" },
  { href: "/family", icon: "👨‍👩‍👧", label: "家庭" },
  { href: "/settings", icon: "⚙️", label: "设置" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const unreadCount = useAppStore((s) => s.unreadCount());

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/90 dark:bg-[#252542]/90 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 z-50">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className="relative flex flex-col items-center gap-0.5 px-3 py-1">
              <motion.div
                whileTap={{ scale: 0.85 }}
                className="relative"
              >
                <span className={`text-xl ${isActive ? "" : "grayscale opacity-50"}`}>
                  {item.icon}
                </span>
                {item.href === "/family" && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-[#FF6B6B] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </motion.div>
              <span
                className={`text-[10px] font-medium ${
                  isActive ? "text-[#FF9F40]" : "text-[#636E72] dark:text-gray-400"
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#FF9F40] rounded-full"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
