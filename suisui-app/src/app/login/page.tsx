"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { apiClient } from "@/lib/api-client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAppStore();
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 发送验证码
  const handleSendCode = async () => {
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      setError("请输入正确的手机号");
      return;
    }

    try {
      setLoading(true);
      const res = await apiClient.post("/api/auth/send-code", {
        phone,
        type: isLogin ? "login" : "register",
      });

      const data = res.data as { success?: boolean; error?: string; code?: string };
      if (data?.success) {
        setCountdown(60);
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

        // 开发环境显示验证码
        if (data?.code) {
          console.log("验证码:", data.code);
          setCode(data.code);
        }
      } else {
        setError(data?.error || "发送失败");
      }
    } catch {
      setError("网络错误，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  // 登录/注册
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      setError("请输入正确的手机号");
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      setError("请输入6位验证码");
      return;
    }
    if (!isLogin && !name.trim()) {
      setError("请输入昵称");
      return;
    }

    try {
      setLoading(true);
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const body = isLogin
        ? { phone, code }
        : { phone, code, name: name.trim() };

      const res = await apiClient.post(endpoint, body);
      const resData = res.data as { success?: boolean; error?: string; data?: { token: string; user: { id: string; name: string; phone: string; role: string; petName: string; petType: string; petHunger: number; petEnergy: number; petMood: number } } };

      if (resData?.success && resData?.data) {
        const user = resData.data.user;
        login(resData.data.token, {
          ...user,
          avatar: null,
          familyCircleId: null,
        });
        router.push("/");
      } else {
        setError(resData?.error || (isLogin ? "登录失败" : "注册失败"));
      }
    } catch {
      setError("网络错误，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] via-[#FFF8E1] to-[#E3F2FD] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo 区域 */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#A8E6CF] to-[#FFD93D] flex items-center justify-center text-5xl shadow-lg"
          >
            🌱
          </motion.div>
          <h1 className="text-2xl font-bold text-gray-800">岁岁</h1>
          <p className="text-gray-500 mt-1">数字灵宠家庭关怀系统</p>
        </div>

        {/* 登录/注册卡片 */}
        <div className="bg-white rounded-3xl shadow-xl p-6">
          {/* 切换标签 */}
          <div className="flex mb-6 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isLogin
                  ? "bg-white text-[#FF9F40] shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              登录
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                !isLogin
                  ? "bg-white text-[#FF9F40] shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              注册
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* 手机号输入 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  手机号
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="请输入手机号"
                  maxLength={11}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF9F40] focus:ring-2 focus:ring-[#FF9F40]/20 outline-none transition-all text-gray-800"
                />
              </div>

              {/* 昵称输入（仅注册） */}
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    昵称
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="请输入昵称"
                    maxLength={20}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF9F40] focus:ring-2 focus:ring-[#FF9F40]/20 outline-none transition-all text-gray-800"
                  />
                </motion.div>
              )}

              {/* 验证码输入 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  验证码
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="请输入6位验证码"
                    maxLength={6}
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF9F40] focus:ring-2 focus:ring-[#FF9F40]/20 outline-none transition-all text-gray-800"
                  />
                  <button
                    type="button"
                    onClick={handleSendCode}
                    disabled={countdown > 0 || loading}
                    className="px-4 py-3 rounded-xl bg-[#FF9F40]/10 text-[#FF9F40] font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#FF9F40]/20 transition-colors whitespace-nowrap min-w-[100px]"
                  >
                    {countdown > 0 ? `${countdown}s` : "获取验证码"}
                  </button>
                </div>
              </div>

              {/* 错误提示 */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg bg-red-50 text-red-600 text-sm"
                >
                  {error}
                </motion.div>
              )}

              {/* 提交按钮 */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white font-bold shadow-lg shadow-orange-200 disabled:opacity-70 disabled:cursor-not-allowed hover:shadow-xl transition-all active:scale-[0.98]"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    {isLogin ? "登录中..." : "注册中..."}
                  </span>
                ) : (
                  isLogin ? "登录" : "注册"
                )}
              </button>
            </motion.form>
          </AnimatePresence>

          {/* 演示账号提示 */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">
              演示环境验证码会自动填入，点击获取即可
            </p>
          </div>
        </div>

        {/* 底部版权 */}
        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 岁岁 SuiSui · 守护家人健康
        </p>
      </motion.div>
    </div>
  );
}
