"use client";

import { Component, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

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

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5] dark:bg-[#1A1A2E] p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full text-center"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-4"
            >
              🐱💔
            </motion.div>
            <h1 className="text-2xl font-bold text-[#2D3436] dark:text-white mb-2">
              哎呀，岁岁遇到了点小问题
            </h1>
            <p className="text-sm text-[#636E72] dark:text-gray-400 mb-6">
              {this.state.error?.message || '页面出错了，请稍后再试~'}
            </p>

            <div className="flex gap-3 justify-center">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={this.handleRetry}
                className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-[#636E72] dark:text-gray-300 font-bold rounded-2xl"
              >
                重试
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white font-bold rounded-2xl shadow-md"
              >
                重新加载
              </motion.button>
            </div>

            <p className="text-xs text-[#B2BEC3] dark:text-gray-500 mt-6">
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
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5] dark:bg-[#1A1A2E]">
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
export function NetworkError({ onRetry, message }: { onRetry: () => void; message?: string }) {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    setIsRetrying(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    onRetry();
    setIsRetrying(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5] dark:bg-[#1A1A2E] p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center bg-white dark:bg-[#252542] rounded-2xl p-6 shadow-lg"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl mb-4"
        >
          📡
        </motion.div>
        <h1 className="text-xl font-bold text-[#2D3436] dark:text-white mb-2">
          网络连接失败
        </h1>
        <p className="text-sm text-[#636E72] dark:text-gray-400 mb-6">
          {message || '请检查网络连接后重试'}
        </p>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleRetry}
          disabled={isRetrying}
          className="px-8 py-3 bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white font-bold rounded-2xl shadow-md disabled:opacity-50"
        >
          {isRetrying ? '重试中...' : '重试'}
        </motion.button>
      </motion.div>
    </div>
  );
}

/**
 * 全局错误提示 Toast
 */
export function GlobalErrorToast() {
  const [errors, setErrors] = useState<Array<{ id: number; message: string }>>([]);

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      console.error('Global error:', event.error);
      // 只显示用户友好的错误，过滤掉技术细节
      const message = event.message || '发生未知错误';
      if (shouldShowError(message)) {
        addError(message);
      }
      event.preventDefault();
    };

    const handleRejection = (event: PromiseRejectionEvent) => {
      console.error('Unhandled rejection:', event.reason);
      const message = event.reason?.message || '请求失败，请稍后重试';
      if (shouldShowError(message)) {
        addError(message);
      }
      event.preventDefault();
    };

    // 判断是否应该显示错误（过滤掉不重要的错误）
    const shouldShowError = (message: string) => {
      // 过滤掉 service worker、网络请求等非关键错误
      const ignoredPatterns = [
        'serviceWorker',
        'fetch',
        'network',
        'abort',
        'chunk',
        'loading',
        'timeout'
      ];
      return !ignoredPatterns.some(p => message.toLowerCase().includes(p.toLowerCase()));
    };

    const addError = (message: string) => {
      const id = Date.now();
      setErrors(prev => {
        // 限制最多显示 3 个错误
        const newErrors = [...prev.slice(-2), { id, message }];
        return newErrors;
      });
      // 5秒后自动移除
      setTimeout(() => {
        setErrors(prev => prev.filter(e => e.id !== id));
      }, 5000);
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);

  const removeError = (id: number) => {
    setErrors(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {errors.map((error) => (
          <motion.div
            key={error.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-[#FF6B6B] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 pointer-events-auto min-w-[280px]"
          >
            <span>⚠️</span>
            <span className="text-sm flex-1">{error.message}</span>
            <button
              onClick={() => removeError(error.id)}
              className="ml-2 text-white/80 hover:text-white"
            >
              ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * 离线状态检测 Hook
 */
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setIsOnline(navigator.onLine);
    }

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

/**
 * 离线状态提示组件
 */
export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-0 left-0 right-0 z-[100] bg-[#FF9F40] text-white text-center py-2 text-sm font-medium"
        >
          📡 当前处于离线状态，部分功能可能不可用
        </motion.div>
      )}
    </AnimatePresence>
  );
}
