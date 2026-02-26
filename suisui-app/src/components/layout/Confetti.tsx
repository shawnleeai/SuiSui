"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";

const CONFETTI_COLORS = ["#FF9F40", "#FFB347", "#7FD8BE", "#6C9BCF", "#FF6B6B", "#FFD700", "#FF69B4"];

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function ConfettiPiece({ index }: { index: number }) {
  const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
  
  const x = pseudoRandom(index) * 100;
  const delay = pseudoRandom(index + 1) * 0.5;
  const duration = 1.5 + pseudoRandom(index + 2) * 1;
  const rotation = pseudoRandom(index + 3) * 720;
  const size = 6 + pseudoRandom(index + 4) * 6;
  const isCircle = pseudoRandom(index + 5) > 0.5;

  return (
    <motion.div
      initial={{ x: `${x}vw`, y: -20, rotate: 0, opacity: 1 }}
      animate={{
        y: "100vh",
        rotate: rotation,
        opacity: [1, 1, 0],
      }}
      transition={{ duration, delay, ease: "easeIn" }}
      className="fixed z-[100] pointer-events-none"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: isCircle ? "50%" : "2px",
        left: 0,
        top: 0,
      }}
    />
  );
}

export default function Confetti() {
  const showConfetti = useAppStore((s) => s.showConfetti);

  return (
    <AnimatePresence>
      {showConfetti && (
        <>
          {Array.from({ length: 40 }).map((_, i) => (
            <ConfettiPiece key={i} index={i} />
          ))}
        </>
      )}
    </AnimatePresence>
  );
}
