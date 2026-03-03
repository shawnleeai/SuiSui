"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 500),
      setTimeout(() => setPhase(3), 1000),
      setTimeout(() => setShowSplash(false), 3000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-[200] overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #E8F5E9 0%, #F1F8E9 40%, #DCEDC8 100%)',
            }}
          >
            {/* 背景装饰 */}
            <div className="absolute inset-0 overflow-hidden">
              {/* 大圆装饰 - 柔和的绿色渐变 */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.4 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute -top-32 -right-32 w-96 h-96 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(168, 230, 207, 0.5) 0%, transparent 70%)',
                }}
              />
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.35 }}
                transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(220, 237, 193, 0.5) 0%, transparent 70%)',
                }}
              />

              {/* 漂浮的小叶子 */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: [0, 0.6, 0.4],
                    y: [0, -30, -20],
                    rotate: [0, 15, -10],
                  }}
                  transition={{ 
                    duration: 4,
                    delay: 0.5 + i * 0.2,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="absolute text-2xl"
                  style={{
                    top: `${15 + i * 15}%`,
                    left: `${10 + i * 18}%`,
                  }}
                >
                  {['🌱', '🍃', '✨', '🌿', '💚'][i]}
                </motion.div>
              ))}
            </div>

            {/* 主要内容 */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center">
              
              {/* 萌芽精灵动画 */}
              <div className="relative">
                {/* 光晕效果 */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={phase >= 1 ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-56 h-56 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, rgba(168, 230, 207, 0.4) 0%, transparent 70%)',
                    }}
                  />
                </motion.div>

                {/* 主形象 - SVG萌芽精灵 */}
                <motion.div
                  initial={{ scale: 0, y: 30 }}
                  animate={phase >= 1 ? { scale: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                  className="relative w-40 h-44"
                >
                  <svg viewBox="0 0 100 110" className="w-full h-full">
                    <defs>
                      <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#A8E6CF" />
                        <stop offset="50%" stopColor="#C8E6C9" />
                        <stop offset="100%" stopColor="#DCEDC1" />
                      </linearGradient>
                      <linearGradient id="bellyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FFFDE7" />
                        <stop offset="100%" stopColor="#FFF9E6" />
                      </linearGradient>
                      <radialGradient id="eyeGrad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#8D6E63" />
                        <stop offset="70%" stopColor="#5D4037" />
                        <stop offset="100%" stopColor="#3E2723" />
                      </radialGradient>
                      <linearGradient id="leafGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#A5D6A7" />
                        <stop offset="100%" stopColor="#81C784" />
                      </linearGradient>
                      <linearGradient id="heartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FFE082" />
                        <stop offset="100%" stopColor="#FFD54F" />
                      </linearGradient>
                    </defs>

                    {/* 身体 */}
                    <motion.ellipse
                      cx="50" cy="65" rx="38" ry="35"
                      fill="url(#bodyGrad)"
                      initial={{ scale: 0 }}
                      animate={phase >= 1 ? { scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    />
                    
                    {/* 肚子 */}
                    <motion.ellipse
                      cx="50" cy="72" rx="22" ry="18"
                      fill="url(#bellyGrad)"
                      initial={{ scale: 0 }}
                      animate={phase >= 1 ? { scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 }}
                    />

                    {/* 叶子 - 左 */}
                    <motion.path
                      d="M35 18 Q25 8 30 2 Q40 8 42 20 Q38 22 35 18"
                      fill="url(#leafGrad)"
                      initial={{ scale: 0, rotate: -20 }}
                      animate={phase >= 2 ? { scale: 1, rotate: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 }}
                      style={{ transformOrigin: '35px 20px' }}
                    />
                    {/* 叶子 - 右 */}
                    <motion.path
                      d="M65 18 Q75 8 70 2 Q60 8 58 20 Q62 22 65 18"
                      fill="url(#leafGrad)"
                      initial={{ scale: 0, rotate: 20 }}
                      animate={phase >= 2 ? { scale: 1, rotate: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 }}
                      style={{ transformOrigin: '65px 20px' }}
                    />

                    {/* 眼睛 - 左 */}
                    <motion.g
                      initial={{ scale: 0 }}
                      animate={phase >= 2 ? { scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.6 }}
                    >
                      <ellipse cx="32" cy="50" rx="10" ry="11" fill="white" />
                      <ellipse cx="33" cy="50" rx="6" ry="7" fill="url(#eyeGrad)" />
                      <circle cx="35" cy="47" r="3" fill="#FFD700" />
                      <circle cx="30" cy="52" r="1.5" fill="white" opacity="0.8" />
                    </motion.g>

                    {/* 眼睛 - 右 */}
                    <motion.g
                      initial={{ scale: 0 }}
                      animate={phase >= 2 ? { scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.7 }}
                    >
                      <ellipse cx="68" cy="50" rx="10" ry="11" fill="white" />
                      <ellipse cx="67" cy="50" rx="6" ry="7" fill="url(#eyeGrad)" />
                      <circle cx="69" cy="47" r="3" fill="#FFD700" />
                      <circle cx="64" cy="52" r="1.5" fill="white" opacity="0.8" />
                    </motion.g>

                    {/* 腮红 - 左 */}
                    <motion.ellipse
                      cx="22" cy="58" rx="5" ry="3"
                      fill="#FFAB91"
                      opacity="0.5"
                      initial={{ scale: 0 }}
                      animate={phase >= 2 ? { scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.8 }}
                    />
                    {/* 腮红 - 右 */}
                    <motion.ellipse
                      cx="78" cy="58" rx="5" ry="3"
                      fill="#FFAB91"
                      opacity="0.5"
                      initial={{ scale: 0 }}
                      animate={phase >= 2 ? { scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.85 }}
                    />

                    {/* 嘴巴 */}
                    <motion.path
                      d="M45 64 Q50 68 55 64"
                      stroke="#BCAAA4"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={phase >= 2 ? { pathLength: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.9 }}
                    />

                    {/* 小手 - 左 */}
                    <motion.ellipse
                      cx="15" cy="70" rx="7" ry="9"
                      fill="url(#bodyGrad)"
                      transform="rotate(-20 15 70)"
                      initial={{ scale: 0 }}
                      animate={phase >= 2 ? { scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.95 }}
                    />
                    {/* 小手 - 右 */}
                    <motion.ellipse
                      cx="85" cy="70" rx="7" ry="9"
                      fill="url(#bodyGrad)"
                      transform="rotate(20 85 70)"
                      initial={{ scale: 0 }}
                      animate={phase >= 2 ? { scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 1.0 }}
                    />

                    {/* 爱心苹果 */}
                    <motion.g
                      initial={{ scale: 0 }}
                      animate={phase >= 2 ? { scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 1.1 }}
                    >
                      <ellipse cx="50" cy="80" rx="10" ry="9" fill="url(#heartGrad)" />
                      <path
                        d="M50 73 Q52 70 54 73 Q52 76 50 78 Q48 76 46 73 Q48 70 50 73"
                        fill="white"
                        opacity="0.9"
                      />
                      <ellipse cx="52" cy="72" rx="2" ry="3" fill="#81C784" />
                    </motion.g>

                    {/* 闪光效果 */}
                    <motion.circle
                      cx="25" cy="35" r="2"
                      fill="white"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                    />
                    <motion.circle
                      cx="80" cy="40" r="1.5"
                      fill="white"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 2 }}
                    />
                  </svg>
                </motion.div>

                {/* 闪光装饰 */}
                <motion.div
                  initial={{ scale: 0, rotate: 0 }}
                  animate={phase >= 2 ? { scale: 1, rotate: 360 } : {}}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="absolute -top-2 -right-2 text-2xl"
                >
                  ✨
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={phase >= 2 ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1.2 }}
                  className="absolute -bottom-1 -left-3 text-xl"
                >
                  💫
                </motion.div>
              </div>

              {/* 品牌名称 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={phase >= 2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-6 text-center"
              >
                <h1 
                  className="text-5xl font-bold tracking-tight"
                  style={{
                    fontFamily: '"ZCOOL KuaiLe", "PingFang SC", cursive',
                    background: 'linear-gradient(135deg, #66BB6A 0%, #81C784 50%, #A5D6A7 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 2px 4px rgba(102, 187, 106, 0.3))',
                  }}
                >
                  芽 芽
                </h1>
              </motion.div>

              {/* 副标题 */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="mt-2 text-sm tracking-[0.15em] text-gray-500 font-medium"
              >
                数字萌宠 · 温暖陪伴
              </motion.p>

              {/* 加载指示器 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={phase >= 3 ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 1.2 }}
                className="absolute bottom-28 flex flex-col items-center gap-3"
              >
                <div className="flex items-center gap-2">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{ background: '#81C784' }}
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.4, 1, 0.4],
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
                <motion.p
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-xs text-gray-400 tracking-wider"
                >
                  正在唤醒芽芽...
                </motion.p>
              </motion.div>

              {/* 版本号 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={phase >= 3 ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 1.4 }}
                className="absolute bottom-8 text-xs text-gray-300"
              >
                v2.0.0
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
