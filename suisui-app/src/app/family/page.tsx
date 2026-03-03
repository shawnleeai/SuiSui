"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { mockActivities } from "@/lib/mock-data";
import { getFamilyInfo, joinFamilyCircle, type FamilyMember } from "@/lib/api-client";
import PageTransition from "@/components/layout/PageTransition";
import { speak } from "@/lib/voice";

interface MemberData {
  id: string;
  name: string;
  avatar: string;
  role: string;
  healthSummary: {
    bp: string;
    bpStatus: string;
    medTaken: number;
    medTotal: number;
    steps: number;
  };
  lastActivity: string;
}

function MemberCard({
  member,
  index,
  onCare,
}: {
  member: MemberData;
  index: number;
  onCare: (memberName: string) => void;
}) {
  const borderColor =
    member.healthSummary.bpStatus === "normal" ? "#7FD8BE" : "#FF6B6B";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm border-l-4"
      style={{
        borderLeftColor: borderColor,
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center text-2xl">
            {member.avatar}
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#2D3436] dark:text-white">{member.name}</h3>
            <span className="text-xs text-[#636E72] dark:text-gray-400 bg-gray-50 dark:bg-[#1A1A2E] px-2 py-0.5 rounded-full">
              {member.role}
            </span>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onCare(member.name)}
          className="px-3 py-1.5 bg-[#FF9F40]/10 text-[#FF9F40] text-xs font-bold rounded-full"
        >
          ❤️ 关爱
        </motion.button>
      </div>

      {/* Health Summary */}
      {member.healthSummary.bp !== "-" && (
        <div className="mt-3 flex gap-3">
          <div className="flex-1 bg-gray-50 dark:bg-[#1A1A2E] rounded-lg px-2.5 py-1.5">
            <div className="text-[10px] text-[#636E72] dark:text-gray-400">血压</div>
            <div className="text-xs font-bold text-[#2D3436] dark:text-white">{member.healthSummary.bp}</div>
          </div>
          {member.healthSummary.medTotal > 0 && (
            <div className="flex-1 bg-gray-50 dark:bg-[#1A1A2E] rounded-lg px-2.5 py-1.5">
              <div className="text-[10px] text-[#636E72] dark:text-gray-400">服药</div>
              <div className="text-xs font-bold text-[#2D3436] dark:text-white">
                {member.healthSummary.medTaken}/{member.healthSummary.medTotal}
              </div>
            </div>
          )}
          <div className="flex-1 bg-gray-50 dark:bg-[#1A1A2E] rounded-lg px-2.5 py-1.5">
            <div className="text-[10px] text-[#636E72] dark:text-gray-400">步数</div>
            <div className="text-xs font-bold text-[#2D3436] dark:text-white">
              {member.healthSummary.steps.toLocaleString()}
            </div>
          </div>
        </div>
      )}

      <p className="mt-2 text-xs text-[#636E72] dark:text-gray-400">📍 {member.lastActivity}</p>
    </motion.div>
  );
}

function ActivityFeed() {
  const typeIcons: Record<string, string> = {
    medication: "💊",
    view: "👀",
    task: "✅",
    health: "📊",
    message: "💌",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm"
      style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
    >
      <h3 className="text-sm font-bold text-[#2D3436] dark:text-white mb-3 flex items-center gap-1.5">
        📢 最近动态
      </h3>
      <div className="space-y-3">
        {mockActivities.map((activity, i) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.08 }}
            className="flex items-start gap-2.5"
          >
            <span className="text-sm mt-0.5">{typeIcons[activity.type] || "📌"}</span>
            <div className="flex-1">
              <p className="text-xs text-[#2D3436] dark:text-white">
                <span className="font-bold">{activity.user}</span>{" "}
                {activity.action}
              </p>
              <p className="text-[10px] text-[#636E72] dark:text-gray-400 mt-0.5">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function InviteModal({ isOpen, onClose, inviteCode }: { isOpen: boolean; onClose: () => void; inviteCode: string }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: "spring", damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#252542] rounded-3xl p-6 w-full max-w-sm text-center"
      >
        <div className="text-4xl mb-3">🏠</div>
        <h3 className="text-lg font-bold text-[#2D3436] dark:text-white mb-2">邀请家人加入</h3>
        <p className="text-xs text-[#636E72] dark:text-gray-400 mb-4">将邀请码分享给家人，即可加入家庭圈</p>

        <div className="bg-orange-50 dark:bg-orange-900/30 rounded-2xl py-4 px-6 mb-4">
          <div className="text-3xl font-mono font-bold text-[#FF9F40] tracking-[0.3em]">
            {inviteCode}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleCopy}
          className={`w-full py-3 rounded-2xl font-bold text-sm transition-all ${
            copied
              ? "bg-[#7FD8BE] text-white"
              : "bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white shadow-md"
          }`}
        >
          {copied ? "✅ 已复制" : "📋 复制邀请码"}
        </motion.button>

        <button
          onClick={onClose}
          className="mt-3 text-xs text-[#636E72] dark:text-gray-400 hover:text-[#2D3436] dark:hover:text-white"
        >
          关闭
        </button>
      </motion.div>
    </motion.div>
  );
}

function JoinModal({
  isOpen,
  onClose,
  onJoin,
}: {
  isOpen: boolean;
  onClose: () => void;
  onJoin: (code: string) => Promise<boolean>;
}) {
  const [code, setCode] = useState("");
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleJoin = async () => {
    if (code.length >= 4) {
      setError("");
      const success = await onJoin(code);
      if (success) {
        setJoined(true);
        setTimeout(() => {
          setJoined(false);
          setCode("");
          onClose();
        }, 1500);
      } else {
        setError("邀请码无效或已加入家庭圈");
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/30 z-50 flex items-end justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#252542] rounded-t-3xl p-6 w-full max-w-[430px]"
      >
        <div className="w-10 h-1 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4" />
        <h3 className="text-lg font-bold text-[#2D3436] dark:text-white mb-4">🏠 加入家庭圈</h3>

        {joined ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-8"
          >
            <div className="text-4xl mb-2">🎉</div>
            <p className="text-[#7FD8BE] font-bold">加入成功！</p>
          </motion.div>
        ) : (
          <>
            {error && (
              <p className="text-xs text-[#FF6B6B] mb-2 text-center">{error}</p>
            )}
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="输入6位邀请码"
              maxLength={6}
              className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-center text-xl tracking-[0.3em] font-mono outline-none focus:ring-2 focus:ring-[#FF9F40]/30 mb-4 dark:text-white"
            />
            <button
              onClick={handleJoin}
              disabled={code.length < 4}
              className={`w-full py-3 rounded-2xl font-bold text-sm transition-all ${
                code.length >= 4
                  ? "bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white shadow-md"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-400"
              }`}
            >
              加入家庭圈
            </button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function FamilyPage() {
  const {
    familyCircleName,
    inviteCode,
    addNotification,
    setFamilyCircle,
    currentUserId,
    dataLoaded,
    loadAllData,
  } = useAppStore();
  const [showInvite, setShowInvite] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [members, setMembers] = useState<MemberData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 初始化数据加载
  useEffect(() => {
    if (!dataLoaded) {
      loadAllData();
    }
    loadFamilyData();
  }, [dataLoaded, loadAllData]);

  // 加载家庭圈数据
  const loadFamilyData = async () => {
    setIsLoading(true);
    try {
      const result = await getFamilyInfo(currentUserId);
      if (result.data?.success && result.data.hasFamilyCircle && result.data.familyCircle) {
        setFamilyCircle(
          result.data.familyCircle.id,
          result.data.familyCircle.name,
          result.data.familyCircle.inviteCode
        );

        // 转换成员数据
        const memberData: MemberData[] = (result.data.members || []).map((m) => ({
          id: m.id,
          name: m.name,
          avatar: m.avatar || "👤",
          role: m.role === "elder" ? "长辈" : m.role === "family" ? "家人" : "成员",
          healthSummary: {
            bp: "128/82",
            bpStatus: "normal",
            medTaken: 2,
            medTotal: 3,
            steps: 4500,
          },
          lastActivity: "刚刚在线",
        }));

        // 如果没有成员数据，使用默认数据
        if (memberData.length === 0) {
          setMembers([
            {
              id: "1",
              name: "张爷爷",
              avatar: "👴",
              role: "长辈",
              healthSummary: { bp: "128/82", bpStatus: "normal", medTaken: 2, medTotal: 3, steps: 4500 },
              lastActivity: "刚刚在线",
            },
            {
              id: "2",
              name: "小王",
              avatar: "👩",
              role: "子女",
              healthSummary: { bp: "-", bpStatus: "normal", medTaken: 0, medTotal: 0, steps: 8000 },
              lastActivity: "2小时前查看",
            },
          ]);
        } else {
          setMembers(memberData);
        }
      }
    } catch (error) {
      console.error('加载家庭圈数据失败:', error);
      // 使用默认数据
      setMembers([
        {
          id: "1",
          name: "张爷爷",
          avatar: "👴",
          role: "长辈",
          healthSummary: { bp: "128/82", bpStatus: "normal", medTaken: 2, medTotal: 3, steps: 4500 },
          lastActivity: "刚刚在线",
        },
        {
          id: "2",
          name: "小王",
          avatar: "👩",
          role: "子女",
          healthSummary: { bp: "-", bpStatus: "normal", medTaken: 0, medTotal: 0, steps: 8000 },
          lastActivity: "2小时前查看",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCare = (memberName: string) => {
    const messages = [
      `给${memberName}发送了关爱❤️`,
      `${memberName}收到了你的关心！`,
      `关爱消息已发送给${memberName}`,
    ];
    const msg = messages[Math.floor(Math.random() * messages.length)];

    addNotification({
      title: "关爱提醒",
      content: msg,
      type: "success",
    });

    speak(msg);
  };

  // 加入家庭圈
  const handleJoinFamily = async (code: string): Promise<boolean> => {
    try {
      const result = await joinFamilyCircle(code, currentUserId);
      if (result.data?.success) {
        loadFamilyData();
        return true;
      }
      return false;
    } catch (error) {
      console.error('加入家庭圈失败:', error);
      return false;
    }
  };

  return (
    <PageTransition>
    <div className="min-h-screen pb-4">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between px-5 pt-4 pb-2"
      >
        <h1 className="text-xl font-bold text-[#2D3436] dark:text-white">
          👨‍👩‍👧 {familyCircleName}
        </h1>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowJoin(true)}
            className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-xs font-bold text-[#636E72] dark:text-gray-400 rounded-full"
          >
            加入
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowInvite(true)}
            className="px-3 py-1.5 bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white text-xs font-bold rounded-full shadow-sm"
          >
            + 邀请
          </motion.button>
        </div>
      </motion.header>

      {/* Invite Code Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mx-4 mb-3 bg-orange-50 dark:bg-orange-900/30 rounded-2xl px-4 py-2.5 flex items-center justify-between"
      >
        <span className="text-xs text-[#636E72] dark:text-gray-400">邀请码</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono font-bold text-[#FF9F40] tracking-wider">
            {inviteCode}
          </span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(inviteCode).catch(() => {});
            }}
            className="text-xs text-[#6C9BCF] hover:underline"
          >
            复制
          </button>
        </div>
      </motion.div>

      {/* Members */}
      <div className="px-4 space-y-3">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="text-2xl"
            >
              ⏳
            </motion.div>
          </div>
        ) : (
          members.map((member, i) => (
            <MemberCard key={member.id} member={member} index={i} onCare={handleCare} />
          ))
        )}
      </div>

      {/* Activity Feed */}
      <div className="px-4 mt-3">
        <ActivityFeed />
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showInvite && <InviteModal isOpen={showInvite} onClose={() => setShowInvite(false)} inviteCode={inviteCode} />}
        {showJoin && <JoinModal isOpen={showJoin} onClose={() => setShowJoin(false)} onJoin={handleJoinFamily} />}
      </AnimatePresence>

      <div className="h-4" />
    </div>
    </PageTransition>
  );
}
