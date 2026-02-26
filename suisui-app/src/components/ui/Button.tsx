"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { buttonStyles } from "@/lib/design-system";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

/**
 * 通用按钮组件
 * 统一按钮样式，减少重复代码
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const baseClasses = "font-bold transition-all rounded-2xl";

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variantClasses = {
    primary: buttonStyles.primary + " shadow-md",
    secondary: buttonStyles.secondary,
    danger: buttonStyles.danger,
    outline: buttonStyles.outline,
    ghost: buttonStyles.ghost,
  };

  const disabledClasses = disabled || loading
    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
    : "";

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <motion.button
      whileTap={!disabled && !loading ? { scale: 0.95 } : undefined}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${disabledClasses} ${widthClass} ${className}`}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
          />
          加载中...
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
}

/**
 * 图标按钮（圆形）
 */
interface IconButtonProps {
  icon: string;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  badge?: number;
}

export function IconButton({ icon, onClick, size = "md", className = "", badge }: IconButtonProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onClick}
        className={`rounded-full flex items-center justify-center transition-colors ${sizeClasses[size]} ${className}`}
      >
        {icon}
      </motion.button>
      {badge !== undefined && badge > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 bg-[#FF6B6B] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
        >
          {badge > 9 ? "9+" : badge}
        </motion.span>
      )}
    </div>
  );
}

/**
 * 链接按钮样式
 */
interface LinkButtonProps {
  children: ReactNode;
  href: string;
  className?: string;
}

export function LinkButton({ children, href, className = "" }: LinkButtonProps) {
  return (
    <a
      href={href}
      className={`text-xs text-[#6C9BCF] font-medium hover:underline ${className}`}
    >
      {children}
    </a>
  );
}
