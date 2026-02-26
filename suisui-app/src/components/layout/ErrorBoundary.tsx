"use client";

import { Component, ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * 错误边界组件
 * 捕获子组件中的错误并显示友好的错误提示
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // 记录错误到控制台（生产环境应该发送到错误追踪服务）
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5] p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full text-center"
          >
            <div className="text-6xl mb-4">🐰💔</div>
            <h1 className="text-2xl font-bold text-[#2D3436] mb-2">
              哎呀，岁岁遇到了点小问题
            </h1>
            <p className="text-sm text-[#636E72] mb-6">
              页面出错了，请稍后再试~
            </p>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white font-bold rounded-2xl shadow-md"
            >
              重新加载
            </motion.button>

            <p className="text-xs text-[#B2BEC3] mt-6">
              如果问题持续存在，请联系技术支持
            </p>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * 简单的加载状态组件
 */
export function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-4 border-[#FF9F40]/20 border-t-[#FF9F40] rounded-full"
      />
    </div>
  );
}

/**
 * 网络错误提示组件
 */
export function NetworkError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5] p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center bg-white rounded-2xl p-6 shadow-lg"
      >
        <div className="text-5xl mb-4">📡</div>
        <h1 className="text-xl font-bold text-[#2D3436] mb-2">
          网络连接失败
        </h1>
        <p className="text-sm text-[#636E72] mb-6">
          请检查网络连接后重试
        </p>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onRetry}
          className="px-8 py-3 bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white font-bold rounded-2xl shadow-md"
        >
          重试
        </motion.button>
      </motion.div>
    </div>
  );
}
