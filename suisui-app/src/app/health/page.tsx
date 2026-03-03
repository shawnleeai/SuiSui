"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { useAppStore } from "@/lib/store";
import { calculateHealthScore, getHealthLevel } from "@/lib/mock-data";
import { getHealthData, createHealthRecord, type HealthRecord } from "@/lib/api-client";
import PageTransition from "@/components/layout/PageTransition";

function HealthScoreRing({ score }: { score: number }) {
  const { label, color } = getHealthLevel(score);
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center py-4"
    >
      <div className="relative w-36 h-36">
        <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
          {/* 背景环 */}
          <circle cx="60" cy="60" r="54" fill="none" stroke="#F0F0EB" strokeWidth="8" />
          {/* 进度环 */}
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-4xl font-bold"
            style={{ color }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {score}
          </motion.span>
          <span className="text-xs text-[#636E72] dark:text-gray-400 mt-0.5">综合评分</span>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-2 px-4 py-1 rounded-full text-sm font-medium"
        style={{ backgroundColor: `${color}20`, color }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}

interface BPDataPoint {
  day: string;
  sys: number;
  dia: number;
}

function BPChart({ data }: { data: BPDataPoint[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm"
      style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
    >
      <h3 className="text-sm font-bold text-[#2D3436] dark:text-white mb-3 flex items-center gap-1.5">
        📈 血压趋势（近7天）
      </h3>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F0F0EB" />
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#636E72" }} />
          <YAxis domain={[60, 160]} tick={{ fontSize: 11, fill: "#636E72" }} />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "none",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              fontSize: "12px",
            }}
            formatter={(value: number | undefined, name: string | undefined) => [
              `${value ?? 0} mmHg`,
              name === "sys" ? "收缩压" : "舒张压",
            ]}
          />
          <ReferenceLine y={140} stroke="#FF6B6B" strokeDasharray="5 5" label={{ value: "警戒线", position: "right", fontSize: 10, fill: "#FF6B6B" }} />
          <Line
            type="monotone"
            dataKey="sys"
            stroke="#FF9F40"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#FF9F40", strokeWidth: 2, stroke: "white" }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="dia"
            stroke="#6C9BCF"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#6C9BCF", strokeWidth: 2, stroke: "white" }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-4 mt-2">
        <span className="text-xs text-[#636E72] dark:text-gray-400 flex items-center gap-1">
          <span className="w-3 h-0.5 bg-[#FF9F40] rounded-full inline-block" /> 收缩压
        </span>
        <span className="text-xs text-[#636E72] dark:text-gray-400 flex items-center gap-1">
          <span className="w-3 h-0.5 bg-[#6C9BCF] rounded-full inline-block" /> 舒张压
        </span>
      </div>
    </motion.div>
  );
}

interface CalendarDay {
  date: number;
  taken: boolean;
}

function MedCalendar({ calendarData }: { calendarData: CalendarDay[] }) {
  const today = new Date().getDate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm"
      style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
    >
      <h3 className="text-sm font-bold text-[#2D3436] dark:text-white mb-3 flex items-center gap-1.5">
        💊 用药记录（本月）
      </h3>
      <div className="grid grid-cols-7 gap-1.5">
        {["日", "一", "二", "三", "四", "五", "六"].map((d) => (
          <div key={d} className="text-center text-[10px] text-[#636E72] dark:text-gray-400 font-medium py-1">
            {d}
          </div>
        ))}
        {/* 填充2月1日之前的空白 (假设2月1日是周六) */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {calendarData.map((day, i) => (
          <motion.div
            key={day.date}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + i * 0.04 }}
            className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${
              day.date === today
                ? "ring-2 ring-[#FF9F40] ring-offset-1"
                : ""
            } ${
              day.taken
                ? "bg-[#7FD8BE]/20 text-[#2D3436] dark:text-white"
                : "bg-[#FF6B6B]/10 text-[#FF6B6B]"
            }`}
          >
            {day.taken ? "✅" : day.date <= today ? "❌" : day.date}
          </motion.div>
        ))}
      </div>
      <div className="flex justify-center gap-4 mt-3">
        <span className="text-xs text-[#636E72] dark:text-gray-400 flex items-center gap-1">
          ✅ 已服药
        </span>
        <span className="text-xs text-[#636E72] dark:text-gray-400 flex items-center gap-1">
          ❌ 未服药
        </span>
      </div>
    </motion.div>
  );
}

function HealthSummary({
  bpSys,
  bpDia,
  medTaken,
  medTotal,
  steps,
  heartRate,
}: {
  bpSys: number;
  bpDia: number;
  medTaken: number;
  medTotal: number;
  steps: number;
  heartRate: number;
}) {
  // Determine blood pressure status
  const getBPStatus = () => {
    if (bpSys > 140 || bpDia > 90) return { status: "偏高", color: "#FF6B6B" };
    if (bpSys > 130 || bpDia > 85) return { status: "略高", color: "#FF9F40" };
    return { status: "✅ 正常", color: "#7FD8BE" };
  };

  // Determine medication status
  const getMedStatus = () => {
    if (medTaken >= medTotal) return { status: "已完成", color: "#7FD8BE" };
    const remaining = medTotal - medTaken;
    return { status: `还差${remaining}次`, color: "#FF9F40" };
  };

  // Determine heart rate status
  const getHRStatus = () => {
    if (heartRate < 60 || heartRate > 100) return { status: "注意", color: "#FF9F40" };
    return { status: "✅ 正常", color: "#7FD8BE" };
  };

  // Determine steps status
  const getStepsStatus = () => {
    if (steps >= 8000) return { status: "很棒", color: "#7FD8BE" };
    if (steps >= 5000) return { status: "继续加油", color: "#6C9BCF" };
    return { status: "多运动哦", color: "#FF9F40" };
  };

  const bpStatus = getBPStatus();
  const medStatus = getMedStatus();
  const hrStatus = getHRStatus();
  const stepsStatus = getStepsStatus();

  const items = [
    { label: "血压", value: `${bpSys}/${bpDia}`, unit: "mmHg", status: bpStatus.status, color: bpStatus.color },
    { label: "服药", value: `${medTaken}/${medTotal}`, unit: "💊", status: medStatus.status, color: medStatus.color },
    { label: "心率", value: heartRate.toString(), unit: "bpm", status: hrStatus.status, color: hrStatus.color },
    { label: "步数", value: steps.toLocaleString(), unit: "步", status: stepsStatus.status, color: stepsStatus.color },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm"
      style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
    >
      <h3 className="text-sm font-bold text-[#2D3436] dark:text-white mb-3 flex items-center gap-1.5">
        📊 今日摘要
      </h3>
      <div className="grid grid-cols-2 gap-2.5">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.08 }}
            className="bg-gray-50 dark:bg-[#1A1A2E] rounded-xl p-3"
          >
            <div className="text-xs text-[#636E72] dark:text-gray-400 mb-1">{item.label}</div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-[#2D3436] dark:text-white">{item.value}</span>
              <span className="text-xs text-[#636E72] dark:text-gray-400">{item.unit}</span>
            </div>
            <div className="text-xs mt-1" style={{ color: item.color }}>
              {item.status}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function RecordModal({
  isOpen,
  onClose,
  updateBP,
  recordMedication,
  updateSteps,
  updateHeartRate,
}: {
  isOpen: boolean;
  onClose: () => void;
  updateBP: (sys: number, dia: number) => void;
  recordMedication: () => void;
  updateSteps: (steps: number) => void;
  updateHeartRate: (hr: number) => void;
}) {
  const [bpSys, setBpSys] = useState("");
  const [bpDia, setBpDia] = useState("");
  const [steps, setSteps] = useState("");
  const [heartRate, setHeartRate] = useState("");
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<"bp" | "med" | "steps" | "hr">("bp");

  if (!isOpen) return null;

  const handleSaveBP = () => {
    const sys = parseInt(bpSys);
    const dia = parseInt(bpDia);
    if (!isNaN(sys) && !isNaN(dia) && sys > 0 && dia > 0) {
      updateBP(sys, dia);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setBpSys("");
        setBpDia("");
        onClose();
      }, 1500);
    }
  };

  const handleRecordMed = () => {
    recordMedication();
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1500);
  };

  const handleSaveSteps = () => {
    const stepCount = parseInt(steps);
    if (!isNaN(stepCount) && stepCount > 0) {
      updateSteps(stepCount);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setSteps("");
        onClose();
      }, 1500);
    }
  };

  const handleSaveHR = () => {
    const hr = parseInt(heartRate);
    if (!isNaN(hr) && hr > 0 && hr < 250) {
      updateHeartRate(hr);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setHeartRate("");
        onClose();
      }, 1500);
    }
  };

  const handleSave = () => {
    if (activeTab === "bp") handleSaveBP();
    else if (activeTab === "med") handleRecordMed();
    else if (activeTab === "steps") handleSaveSteps();
    else if (activeTab === "hr") handleSaveHR();
  };

  const getSaveButtonText = () => {
    if (activeTab === "bp") return "保存血压";
    if (activeTab === "med") return "确认服药";
    if (activeTab === "steps") return "保存步数";
    return "保存心率";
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
        
        <div className="flex gap-2 mb-4">
          {(["bp", "med", "steps", "hr"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-[#FF9F40] text-white"
                  : "bg-gray-100 dark:bg-[#1A1A2E] text-[#636E72] dark:text-gray-400"
              }`}
            >
              {tab === "bp" && "💉 血压"}
              {tab === "med" && "💊 服药"}
              {tab === "steps" && "🚶 步数"}
              {tab === "hr" && "❤️ 心率"}
            </button>
          ))}
        </div>

        {saved ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-8"
          >
            <div className="text-4xl mb-2">✅</div>
            <p className="text-[#7FD8BE] font-bold">记录成功！</p>
          </motion.div>
        ) : (
          <>
            {activeTab === "bp" && (
              <div className="flex gap-3 mb-4">
                <div className="flex-1">
                  <label className="text-xs text-[#636E72] dark:text-gray-400 mb-1 block">收缩压 (mmHg)</label>
                  <input
                    type="number"
                    value={bpSys}
                    onChange={(e) => setBpSys(e.target.value)}
                    placeholder="120"
                    className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 dark:text-white"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-[#636E72] dark:text-gray-400 mb-1 block">舒张压 (mmHg)</label>
                  <input
                    type="number"
                    value={bpDia}
                    onChange={(e) => setBpDia(e.target.value)}
                    placeholder="80"
                    className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 dark:text-white"
                  />
                </div>
              </div>
            )}
            {activeTab === "med" && (
              <div className="text-center py-6">
                <div className="text-5xl mb-4">💊</div>
                <p className="text-[#2D3436] dark:text-white mb-2">确认已服用药物？</p>
                <p className="text-xs text-[#636E72] dark:text-gray-400">点击确认记录今日服药</p>
              </div>
            )}
            {activeTab === "steps" && (
              <div className="mb-4">
                <label className="text-xs text-[#636E72] dark:text-gray-400 mb-1 block">今日步数</label>
                <input
                  type="number"
                  value={steps}
                  onChange={(e) => setSteps(e.target.value)}
                  placeholder="5000"
                  className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 dark:text-white"
                />
              </div>
            )}
            {activeTab === "hr" && (
              <div className="mb-4">
                <label className="text-xs text-[#636E72] dark:text-gray-400 mb-1 block">心率 (bpm)</label>
                <input
                  type="number"
                  value={heartRate}
                  onChange={(e) => setHeartRate(e.target.value)}
                  placeholder="75"
                  className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 dark:text-white"
                />
              </div>
            )}
            <button
              onClick={handleSave}
              className="w-full bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white font-bold py-3 rounded-2xl shadow-md"
            >
              {getSaveButtonText()}
            </button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function HealthPage() {
  const [showRecord, setShowRecord] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [bpHistory, setBPHistory] = useState<Array<{ day: string; sys: number; dia: number }>>([]);
  const [medCalendar, setMedCalendar] = useState<Array<{ date: number; taken: boolean }>>([]);

  const {
    bpSys,
    bpDia,
    medTaken,
    medTotal,
    steps,
    heartRate,
    updateBP,
    recordMedication,
    updateSteps,
    currentUserId,
    dataLoaded,
    loadAllData,
  } = useAppStore();

  // 初始化数据加载
  useEffect(() => {
    if (!dataLoaded) {
      loadAllData();
    }
    loadHealthData();
  }, [dataLoaded, loadAllData]);

  // 加载健康数据
  const loadHealthData = async () => {
    setIsLoading(true);
    try {
      const result = await getHealthData({ userId: currentUserId, days: 7 });
      if (result.data?.success && result.data.records) {
        // 处理血压历史数据
        const bpRecords = result.data.records.filter(r => r.type === 'bp');
        const chartData = bpRecords.slice(0, 7).reverse().map((r, i) => {
          const value = JSON.parse(r.value);
          return {
            day: ['日', '一', '二', '三', '四', '五', '六'][new Date(r.recordedAt).getDay()],
            sys: value.sys,
            dia: value.dia,
          };
        });
        setBPHistory(chartData);

        // 处理用药日历数据
        const today = new Date();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        const calendarData = Array.from({ length: daysInMonth }, (_, i) => ({
          date: i + 1,
          taken: false,
        }));
        // 简化：只标记今天为已服药（如果已完成）
        const todayDate = today.getDate();
        if (medTaken >= medTotal) {
          calendarData[todayDate - 1].taken = true;
        }
        setMedCalendar(calendarData);
      }
    } catch (error) {
      console.error('加载健康数据失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 更新血压数据
  const handleUpdateBP = async (sys: number, dia: number) => {
    updateBP(sys, dia);
    try {
      await createHealthRecord({
        userId: currentUserId,
        type: 'bp',
        value: { sys, dia },
      });
    } catch (error) {
      console.error('保存血压数据失败:', error);
    }
    loadHealthData();
  };

  // 更新步数
  const handleUpdateSteps = async (stepCount: number) => {
    updateSteps(stepCount);
    try {
      await createHealthRecord({
        userId: currentUserId,
        type: 'steps',
        value: stepCount,
      });
    } catch (error) {
      console.error('保存步数失败:', error);
    }
  };

  // 更新心率
  const handleUpdateHeartRate = async (hr: number) => {
    try {
      await createHealthRecord({
        userId: currentUserId,
        type: 'heart_rate',
        value: hr,
      });
    } catch (error) {
      console.error('保存心率失败:', error);
    }
  };

  // 生成默认的血压数据（如果没有历史数据）
  const defaultBPData = useMemo(() => {
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    return Array.from({ length: 7 }, (_, i) => ({
      day: days[(new Date().getDay() - 6 + i + 7) % 7],
      sys: bpSys - 5 + Math.floor(Math.random() * 10),
      dia: bpDia - 3 + Math.floor(Math.random() * 6),
    }));
  }, [bpSys, bpDia]);

  const updatedBPData = bpHistory.length > 0 ? bpHistory : defaultBPData;

  // 更新用药日历数据
  const updatedMedCalendar = useMemo(() => {
    if (medCalendar.length === 0) {
      // 生成默认日历数据
      const today = new Date();
      const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
      return Array.from({ length: daysInMonth }, (_, i) => ({
        date: i + 1,
        taken: i + 1 < today.getDate() ? Math.random() > 0.3 : false,
      }));
    }
    return medCalendar;
  }, [medCalendar]);

  const medCompliance = medTotal > 0 ? medTaken / medTotal : 0;
  const healthScore = calculateHealthScore(bpSys, bpDia, medCompliance);

  return (
    <PageTransition>
    <div className="min-h-screen pb-4">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between px-5 pt-4 pb-2"
      >
        <h1 className="text-xl font-bold text-[#2D3436] dark:text-white">📊 健康概览</h1>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowRecord(true)}
          className="px-3 py-1.5 bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white text-xs font-bold rounded-full shadow-sm"
        >
          + 记录数据
        </motion.button>
      </motion.header>

      {/* Health Score Ring */}
      <div className="px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white dark:bg-[#252542] rounded-2xl shadow-sm"
          style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
        >
          <HealthScoreRing score={healthScore} />
        </motion.div>
      </div>

      {/* Charts */}
      <div className="px-4 mt-3 space-y-3">
        <BPChart data={updatedBPData} />
        <MedCalendar calendarData={updatedMedCalendar} />
        <HealthSummary bpSys={bpSys} bpDia={bpDia} medTaken={medTaken} medTotal={medTotal} steps={steps} heartRate={heartRate} />
        
        {/* Weekly Health Report */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="bg-gradient-to-r from-[#6C9BCF]/20 to-[#7FD8BE]/20 dark:from-[#6C9BCF]/30 dark:to-[#7FD8BE]/30 rounded-2xl p-4"
        >
          <h3 className="text-sm font-bold text-[#2D3436] dark:text-white mb-2 flex items-center gap-1.5">
            📋 本周健康摘要
          </h3>
          <div className="space-y-2 text-xs text-[#636E72] dark:text-gray-400">
            <p>• 血压平均: <span className="font-bold text-[#2D3436] dark:text-white">{bpSys-5}~{bpSys+3}/{bpDia-3}~{bpDia+2} mmHg</span></p>
            <p>• 用药完成率: <span className="font-bold text-[#7FD8BE]">{medTotal > 0 ? Math.round((medTaken / medTotal) * 100) : 0}%</span></p>
            <p>• 运动步数: <span className="font-bold text-[#2D3436] dark:text-white">{steps.toLocaleString()} 步</span></p>
            <p>• 健康评分: <span className="font-bold text-[#FF9F40]">{healthScore} 分</span></p>
          </div>
          <div className="mt-3 pt-3 border-t border-[#6C9BCF]/20 dark:border-gray-700">
            <p className="text-xs text-[#636E72] dark:text-gray-400">
              {healthScore >= 80 ? "✨ 爷爷本周表现很棒！继续保持哦~" : 
               healthScore >= 60 ? "💪 爷爷要继续加油，注意身体健康~" : 
               "⚠️ 爷爷要注意身体，记得按时吃药哦~"}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Record Modal */}
      <RecordModal
        isOpen={showRecord}
        onClose={() => setShowRecord(false)}
        updateBP={handleUpdateBP}
        recordMedication={recordMedication}
        updateSteps={handleUpdateSteps}
        updateHeartRate={handleUpdateHeartRate}
      />

      <div className="h-4" />
    </div>
    </PageTransition>
  );
}
