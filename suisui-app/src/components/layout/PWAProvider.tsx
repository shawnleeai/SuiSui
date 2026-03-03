"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PWAProvider() {
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);

  useEffect(() => {
    // 注册 Service Worker
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("Service Worker registered:", registration.scope);

          // 检查更新
          registration.addEventListener("updatefound", () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener("statechange", () => {
                if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                  // 新版本可用，提示用户刷新
                  console.log("新版本可用，请刷新页面");
                }
              });
            }
          });
        })
        .catch((error) => {
          console.log("Service Worker registration failed:", error);
        });
    }

    // 监听安装提示事件
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    // 显示安装提示
    (deferredPrompt as BeforeInstallPromptEvent).prompt();

    // 等待用户响应
    const { outcome } = await (deferredPrompt as BeforeInstallPromptEvent).userChoice;

    if (outcome === "accepted") {
      console.log("用户接受安装");
    }

    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  const handleDismiss = () => {
    setShowInstallPrompt(false);
  };

  return (
    <AnimatePresence>
      {showInstallPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-24 left-4 right-4 z-50 bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF9F40] to-[#FFB347] flex items-center justify-center text-2xl flex-shrink-0">
              🐱
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-[#2D3436] dark:text-white">安装岁岁应用</h3>
              <p className="text-xs text-[#636E72] dark:text-gray-400 mt-1">
                安装到主屏幕，享受更好的体验
              </p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleDismiss}
              className="flex-1 py-2.5 rounded-xl text-xs font-medium text-[#636E72] dark:text-gray-400 bg-gray-100 dark:bg-gray-800"
            >
              稍后
            </button>
            <button
              onClick={handleInstall}
              className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#FF9F40] to-[#FFB347]"
            >
              立即安装
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// BeforeInstallPromptEvent 类型定义
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
