"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cardStyle } from "@/lib/design-system";

interface CardProps {
  children: ReactNode;
  className?: string;
  noShadow?: boolean;
  delay?: number;
  onClick?: () => void;
}

/**
 * 通用卡片组件
 * 统一卡片样式，减少重复代码
 */
export default function Card({ children, className, noShadow, delay, onClick }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay ?? 0, duration: 0.35 }}
      className={`${cardStyle.className} ${onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''} ${className || ''}`}
      style={!noShadow ? cardStyle.style : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

/**
 * 带标题的卡片
 */
interface TitledCardProps {
  title: string;
  icon?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function TitledCard({ title, icon, children, className, delay }: TitledCardProps) {
  return (
    <Card className={className} delay={delay}>
      <h3 className="text-sm font-bold text-[#2D3436] mb-3 flex items-center gap-1.5">
        {icon && <span>{icon}</span>}
        {title}
      </h3>
      {children}
    </Card>
  );
}

/**
 * 卡片网格容器
 */
interface CardGridProps {
  children: ReactNode;
  cols?: 1 | 2 | 3;
  gap?: number;
}

export function CardGrid({ children, cols = 2, gap = 3 }: CardGridProps) {
  const gridCols = cols === 1 ? 'grid-cols-1' : cols === 2 ? 'grid-cols-2' : 'grid-cols-3';
  const gapClass = `gap-${gap}`;

  return (
    <div className={`grid ${gridCols} ${gapClass}`}>
      {children}
    </div>
  );
}
