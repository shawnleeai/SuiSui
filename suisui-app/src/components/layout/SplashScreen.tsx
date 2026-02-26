"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #FFF5E6 0%, #FFE8CC 40%, #FFD4A3 70%, #FFECD2 100%)",
            }}
          >
            {/* 装饰粒子 */}
            <motion.div
              className="absolute top-20 left-10 text-2xl opacity-30"
              animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ☁️
            </motion.div>
            <motion.div
              className="absolute top-32 right-16 text-xl opacity-20"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            >
              🌸
            </motion.div>
            <motion.div
              className="absolute bottom-40 left-16 text-lg opacity-20"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
            >
              🌿
            </motion.div>
            <motion.div
              className="absolute bottom-32 right-12 text-xl opacity-25"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            >
              ☁️
            </motion.div>

            {/* 主角兔子动画 */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            >
              <svg width="160" height="180" viewBox="0 0 100 110">
                {/* 耳朵 */}
                <motion.ellipse
                  cx="35" cy="12" rx="10" ry="20" fill="#FFD4A3"
                  stroke="#FFB347" strokeWidth="1"
                  animate={{ rotate: [0, 3, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  style={{ transformOrigin: "35px 30px" }}
                />
                <ellipse cx="35" cy="12" rx="5" ry="14" fill="#FFB6C1" opacity={0.4} />
                <motion.ellipse
                  cx="65" cy="12" rx="10" ry="20" fill="#FFD4A3"
                  stroke="#FFB347" strokeWidth="1"
                  animate={{ rotate: [0, -3, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
                  style={{ transformOrigin: "65px 30px" }}
                />
                <ellipse cx="65" cy="12" rx="5" ry="14" fill="#FFB6C1" opacity={0.4} />
                {/* 身体 */}
                <ellipse cx="50" cy="62" rx="30" ry="28" fill="#FFE4C4" stroke="#FFD4A3" strokeWidth="1" />
                <ellipse cx="50" cy="68" rx="20" ry="18" fill="#FFF5E6" />
                {/* 头 */}
                <circle cx="50" cy="44" r="24" fill="#FFE4C4" stroke="#FFD4A3" strokeWidth="1" />
                {/* 眼睛 - 开心眯眯 */}
                <motion.path
                  d="M33 42 Q38 37 43 42" stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                />
                <motion.path
                  d="M57 42 Q62 37 67 42" stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                />
                {/* 腮红 */}
                <motion.ellipse
                  cx="28" cy="50" rx="5" ry="3" fill="#FFB6C1" opacity={0}
                  animate={{ opacity: [0, 0.5] }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                />
                <motion.ellipse
                  cx="72" cy="50" rx="5" ry="3" fill="#FFB6C1" opacity={0}
                  animate={{ opacity: [0, 0.5] }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                />
                {/* 微笑 */}
                <motion.path
                  d="M42 55 Q50 62 58 55" stroke="#2D3436" strokeWidth="2" fill="none" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                />
                {/* 小手招手 */}
                <motion.ellipse
                  cx="24" cy="60" rx="7" ry="5" fill="#FFE4C4" stroke="#FFD4A3" strokeWidth="1"
                  animate={{ rotate: [-15, 15, -15] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 1.3 }}
                  style={{ transformOrigin: "30px 60px" }}
                />
                <ellipse cx="76" cy="60" rx="7" ry="5" fill="#FFE4C4" stroke="#FFD4A3" strokeWidth="1" />
                {/* 小脚 */}
                <ellipse cx="38" cy="88" rx="8" ry="5" fill="#FFD4A3" />
                <ellipse cx="62" cy="88" rx="8" ry="5" fill="#FFD4A3" />
              </svg>
            </motion.div>

            {/* 名字 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="text-center mt-2"
            >
              <h1 className="text-4xl font-black tracking-wide" style={{ color: "#FF9F40" }}>
                岁 岁
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="text-sm mt-2 tracking-widest"
                style={{ color: "#B8860B" }}
              >
                数字灵宠家庭关怀
              </motion.p>
            </motion.div>

            {/* 加载提示 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.5, 1] }}
              transition={{ delay: 2, duration: 1.5, repeat: Infinity }}
              className="absolute bottom-24 text-xs tracking-wider"
              style={{ color: "#C8A060" }}
            >
              正在准备中...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
