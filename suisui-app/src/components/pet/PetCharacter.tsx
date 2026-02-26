"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAppStore, PetState } from "@/lib/store";

const stateAnimations: Record<PetState, { bodyAnim: string; expression: string }> = {
  idle: { bodyAnim: "animate-breathe", expression: "happy" },
  hungry: { bodyAnim: "animate-wiggle", expression: "sad" },
  eating: { bodyAnim: "", expression: "eating" },
  happy: { bodyAnim: "animate-bounce-pet", expression: "excited" },
  sleeping: { bodyAnim: "animate-breathe", expression: "sleeping" },
  shy: { bodyAnim: "animate-shake", expression: "shy" },
  angry: { bodyAnim: "animate-shake", expression: "angry" },
};

function PetFace({ expression }: { expression: string }) {
  switch (expression) {
    case "sad":
      return (
        <>
          {/* 泪汪汪的眼睛 */}
          <ellipse cx="38" cy="42" rx="6" ry="7" fill="#2D3436" />
          <ellipse cx="62" cy="42" rx="6" ry="7" fill="#2D3436" />
          <ellipse cx="40" cy="40" rx="2.5" ry="2.5" fill="white" />
          <ellipse cx="64" cy="40" rx="2.5" ry="2.5" fill="white" />
          {/* 泪滴 */}
          <motion.ellipse
            cx="32" cy="50" rx="2" ry="3" fill="#6C9BCF" opacity={0.6}
            animate={{ cy: [50, 58], opacity: [0.6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          {/* 嘴巴 - 扁嘴 */}
          <path d="M43 56 Q50 52 57 56" stroke="#2D3436" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      );
    case "eating":
      return (
        <>
          {/* 开心眯眯眼 */}
          <path d="M33 42 Q38 37 43 42" stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M57 42 Q62 37 67 42" stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* 张嘴吃东西 */}
          <motion.ellipse
            cx="50" cy="56" rx="6" ry="5" fill="#FF6B6B"
            animate={{ ry: [5, 3, 5] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        </>
      );
    case "excited":
      return (
        <>
          {/* 星星眼 */}
          <text x="33" y="47" fontSize="14" textAnchor="middle">⭐</text>
          <text x="67" y="47" fontSize="14" textAnchor="middle">⭐</text>
          {/* 大笑 */}
          <path d="M40 54 Q50 62 60 54" stroke="#2D3436" strokeWidth="2" fill="#FF6B6B" strokeLinecap="round" />
        </>
      );
    case "sleeping":
      return (
        <>
          {/* 闭眼 */}
          <path d="M33 43 Q38 46 43 43" stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M57 43 Q62 46 67 43" stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* 小嘴 */}
          <circle cx="50" cy="56" r="2" fill="#FF9F40" />
          {/* ZZZ */}
          <motion.text
            x="72" y="30" fontSize="12" fill="#6C9BCF" fontWeight="bold"
            animate={{ y: [30, 22], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Z
          </motion.text>
          <motion.text
            x="78" y="22" fontSize="10" fill="#6C9BCF" fontWeight="bold"
            animate={{ y: [22, 14], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            z
          </motion.text>
        </>
      );
    case "shy":
      return (
        <>
          {/* 害羞眨眼 */}
          <motion.path
            d="M33 42 Q38 46 43 42"
            stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round"
            animate={{ pathLength: [0, 1] }}
            transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 2 }}
          />
          <motion.path
            d="M57 42 Q62 46 67 42"
            stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round"
            animate={{ pathLength: [0, 1] }}
            transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 2 }}
          />
          {/* 腮红更深 */}
          <ellipse cx="28" cy="50" rx="7" ry="4" fill="#FFB6C1" opacity={0.7} />
          <ellipse cx="72" cy="50" rx="7" ry="4" fill="#FFB6C1" opacity={0.7} />
          {/* 害羞小嘴 */}
          <ellipse cx="50" cy="56" rx="3" ry="2" fill="#FF9F40" opacity={0.6} />
          {/* 汗滴 */}
          <motion.ellipse
            cx="72" cy="35" rx="2" ry="3" fill="#6C9BCF" opacity={0.5}
            animate={{ cy: [35, 42], opacity: [0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
          />
        </>
      );
    case "angry":
      return (
        <>
          {/* 生气眼神 */}
          <ellipse cx="38" cy="43" rx="5" ry="6" fill="#2D3436" />
          <ellipse cx="62" cy="43" rx="5" ry="6" fill="#2D3436" />
          {/* 生气眉毛 */}
          <path d="M32 35 L44 39" stroke="#2D3436" strokeWidth="2" strokeLinecap="round" />
          <path d="M56 39 L68 35" stroke="#2D3436" strokeWidth="2" strokeLinecap="round" />
          {/* 生气小嘴 */}
          <path d="M46 58 Q50 54 54 58" stroke="#2D3436" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* 青筋跳动 */}
          <motion.path
            d="M78 38 Q82 36 82 40"
            stroke="#FF6B6B" strokeWidth="2" fill="none" strokeLinecap="round"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </>
      );
    default: // happy
      return (
        <>
          {/* 圆圆的眼睛 */}
          <ellipse cx="38" cy="42" rx="5.5" ry="6" fill="#2D3436" />
          <ellipse cx="62" cy="42" rx="5.5" ry="6" fill="#2D3436" />
          <ellipse cx="40" cy="40" rx="2" ry="2" fill="white" />
          <ellipse cx="64" cy="40" rx="2" ry="2" fill="white" />
          {/* 腮红 */}
          <ellipse cx="28" cy="50" rx="5" ry="3" fill="#FFB6C1" opacity={0.5} />
          <ellipse cx="72" cy="50" rx="5" ry="3" fill="#FFB6C1" opacity={0.5} />
          {/* 微笑 */}
          <path d="M42 55 Q50 61 58 55" stroke="#2D3436" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      );
  }
}

export default function PetCharacter() {
  const { petState, petMessage, interactWithPet } = useAppStore();
  const { bodyAnim, expression } = stateAnimations[petState];

  return (
    <div className="flex flex-col items-center justify-center relative">
      {/* 灵宠主体 */}
      <motion.div
        className={`cursor-pointer select-none ${bodyAnim}`}
        whileTap={{ scale: 0.92 }}
        onClick={interactWithPet}
        style={{ filter: "drop-shadow(0 8px 16px rgba(255, 159, 64, 0.2))" }}
      >
        <svg width="200" height="220" viewBox="0 0 100 110">
          {/* 兔子耳朵 */}
          <motion.ellipse
            cx="35" cy="12" rx="10" ry="20" fill="#FFD4A3"
            stroke="#FFB347" strokeWidth="1"
            animate={petState === "hungry" ? { rotate: [-5, 5, -5] } : { rotate: [0, 2, 0] }}
            transition={{ duration: petState === "hungry" ? 0.3 : 2, repeat: Infinity }}
            style={{ transformOrigin: "35px 30px" }}
          />
          <ellipse cx="35" cy="12" rx="5" ry="14" fill="#FFB6C1" opacity={0.4} />

          <motion.ellipse
            cx="65" cy="12" rx="10" ry="20" fill="#FFD4A3"
            stroke="#FFB347" strokeWidth="1"
            animate={petState === "hungry" ? { rotate: [5, -5, 5] } : { rotate: [0, -2, 0] }}
            transition={{ duration: petState === "hungry" ? 0.3 : 2, repeat: Infinity, delay: 0.1 }}
            style={{ transformOrigin: "65px 30px" }}
          />
          <ellipse cx="65" cy="12" rx="5" ry="14" fill="#FFB6C1" opacity={0.4} />

          {/* 身体 */}
          <ellipse cx="50" cy="62" rx="30" ry="28" fill="#FFE4C4" stroke="#FFD4A3" strokeWidth="1" />

          {/* 肚子 */}
          <ellipse cx="50" cy="68" rx="20" ry="18" fill="#FFF5E6" />

          {/* 头 */}
          <circle cx="50" cy="44" r="24" fill="#FFE4C4" stroke="#FFD4A3" strokeWidth="1" />

          {/* 表情 */}
          <PetFace expression={expression} />

          {/* 小手 */}
          <motion.ellipse
            cx="24" cy="60" rx="7" ry="5" fill="#FFE4C4" stroke="#FFD4A3" strokeWidth="1"
            animate={petState === "happy" ? { rotate: [-20, 20, -20] } : {}}
            transition={{ duration: 0.4, repeat: petState === "happy" ? Infinity : 0 }}
            style={{ transformOrigin: "30px 60px" }}
          />
          <motion.ellipse
            cx="76" cy="60" rx="7" ry="5" fill="#FFE4C4" stroke="#FFD4A3" strokeWidth="1"
            animate={petState === "happy" ? { rotate: [20, -20, 20] } : {}}
            transition={{ duration: 0.4, repeat: petState === "happy" ? Infinity : 0 }}
            style={{ transformOrigin: "70px 60px" }}
          />

          {/* 小脚 */}
          <ellipse cx="38" cy="88" rx="8" ry="5" fill="#FFD4A3" />
          <ellipse cx="62" cy="88" rx="8" ry="5" fill="#FFD4A3" />
        </svg>
      </motion.div>

      {/* 对话气泡 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={petMessage}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          className="mt-2 bg-white rounded-2xl px-5 py-3 shadow-md max-w-[280px] text-center relative"
          style={{ boxShadow: "0 4px 20px rgba(255, 159, 64, 0.12)" }}
        >
          {/* 气泡尖角 */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 rounded-sm" />
          <p className="text-sm text-[#2D3436] relative z-10 leading-relaxed">{petMessage}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
