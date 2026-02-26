"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  position?: "center" | "bottom";
  size?: "sm" | "md" | "lg" | "full";
}

const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  full: "max-w-[430px]",
};

/**
 * 通用模态框组件
 */
export default function Modal({ isOpen, onClose, children, position = "center", size = "md" }: ModalProps) {
  // 处理 ESC 键关闭
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
      return () => window.removeEventListener("keydown", handleEsc);
    }
  }, [isOpen, onClose]);

  // 阻止背景滚动
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 bg-black/30 z-50 ${
              position === "bottom" ? "flex items-end justify-center" : "flex items-center justify-center"
            } p-6`}
            onClick={onClose}
          />

          {/* 模态框内容 */}
          <motion.div
            initial={position === "bottom" ? { y: "100%" } : { scale: 0.85, opacity: 0 }}
            animate={position === "bottom" ? { y: 0 } : { scale: 1, opacity: 1 }}
            exit={position === "bottom" ? { y: "100%" } : { scale: 0.85, opacity: 0 }}
            transition={{ type: "spring", damping: position === "bottom" ? 25 : 20 }}
            onClick={(e) => e.stopPropagation()}
            className={`fixed z-50 ${
              position === "bottom"
                ? "bottom-0 left-0 right-0 mx-auto w-full"
                : "mx-auto"
            } ${sizeClasses[size]}`}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className={`bg-white ${
                position === "bottom"
                  ? "rounded-t-3xl p-6"
                  : "rounded-3xl p-6 shadow-lg"
              }`}
            >
              {children}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * 模态框头部
 */
interface ModalHeaderProps {
  title: string;
  onClose: () => void;
  icon?: string;
}

export function ModalHeader({ title, onClose, icon }: ModalHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-bold text-[#2D3436] flex items-center gap-2">
        {icon && <span>{icon}</span>}
        {title}
      </h3>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onClose}
        className="text-gray-400 hover:text-gray-600 transition-colors"
      >
        ✕
      </motion.button>
    </div>
  );
}

/**
 * 模态框底部抽屉装饰条
 */
export function DrawerHandle() {
  return (
    <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
  );
}

/**
 * 确认对话框
 */
interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "primary";
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "确认",
  cancelText = "取消",
  variant = "primary",
}: ConfirmDialogProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="text-center">
        <div className="text-4xl mb-3">
          {variant === "danger" ? "⚠️" : "❓"}
        </div>
        <h3 className="text-lg font-bold text-[#2D3436] mb-2">{title}</h3>
        <p className="text-sm text-[#636E72] mb-6">{message}</p>
        <div className="flex gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="flex-1 py-3 bg-gray-100 text-gray-600 font-bold text-sm rounded-2xl"
          >
            {cancelText}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleConfirm}
            className={`flex-1 py-3 font-bold text-sm rounded-2xl ${
              variant === "danger"
                ? "bg-[#FF6B6B] text-white"
                : "bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white shadow-md"
            }`}
          >
            {confirmText}
          </motion.button>
        </div>
      </div>
    </Modal>
  );
}

/**
 * 加载对话框
 */
interface LoadingDialogProps {
  isOpen: boolean;
  message?: string;
}

export function LoadingDialog({ isOpen, message = "加载中..." }: LoadingDialogProps) {
  return (
    <Modal isOpen={isOpen} onClose={() => {}} size="sm">
      <div className="text-center py-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#FF9F40]/20 border-t-[#FF9F40] rounded-full mx-auto mb-4"
        />
        <p className="text-[#636E72]">{message}</p>
      </div>
    </Modal>
  );
}

/**
 * 成功对话框
 */
interface SuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  icon?: string;
}

export function SuccessDialog({ isOpen, onClose, message, icon = "✅" }: SuccessDialogProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center py-8"
      >
        <div className="text-4xl mb-2">{icon}</div>
        <p className="font-bold text-[#7FD8BE]">{message}</p>
      </motion.div>
    </Modal>
  );
}

/**
 * 输入对话框
 */
interface InputDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (value: string) => void;
  title: string;
  placeholder?: string;
  maxLength?: number;
}

export function InputDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  placeholder = "请输入...",
  maxLength = 100,
}: InputDialogProps) {
  const [value, setValue] = useState("");

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" position="bottom">
      <DrawerHandle />
      <h3 className="text-lg font-bold text-[#2D3436] mb-4">{title}</h3>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full bg-gray-50 rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 mb-4"
      />
      <div className="flex gap-3">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="flex-1 py-3 bg-gray-100 text-gray-600 font-bold text-sm rounded-2xl"
        >
          取消
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onConfirm(value)}
          disabled={!value.trim()}
          className={`flex-1 py-3 font-bold text-sm rounded-2xl ${
            value.trim()
              ? "bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white shadow-md"
              : "bg-gray-100 text-gray-400"
          }`}
        >
          确认
        </motion.button>
      </div>
    </Modal>
  );
}
