"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { petConfigs } from "@/components/pet/Pet3D";
import type { PetType } from "@/lib/store";
import { updateUser, getMedications, createMedication, updateMedication, deleteMedication } from "@/lib/api-client";
import type { MedicationData } from "@/lib/api-client";
import { usePush } from "@/lib/usePush";
import PageTransition from "@/components/layout/PageTransition";

function SettingSection({
  title,
  icon,
  children,
  delay = 0,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className="bg-white dark:bg-[#252542] rounded-2xl p-4 shadow-sm"
      style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
    >
      <h3 className="text-sm font-bold text-[#2D3436] dark:text-white mb-3 flex items-center gap-1.5">
        {icon} {title}
      </h3>
      {children}
    </motion.div>
  );
}

function SettingRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit?: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-50 dark:border-gray-700 last:border-0">
      <span className="text-xs text-[#636E72] dark:text-gray-400">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm text-[#2D3436] dark:text-white">{value}</span>
        {onEdit && (
          <button
            onClick={onEdit}
            className="text-xs text-[#6C9BCF] hover:underline"
          >
            编辑
          </button>
        )}
      </div>
    </div>
  );
}

function MedicationItem({
  name,
  time,
  dosage,
  enabled,
  onToggle,
  onEdit,
  onDelete,
}: {
  name: string;
  time: string;
  dosage?: string | null;
  enabled: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#2D3436] font-medium truncate">{name}</span>
          {dosage && (
            <span className="text-xs text-[#636E72] bg-gray-100 px-1.5 py-0.5 rounded">{dosage}</span>
          )}
        </div>
        <span className="text-xs text-[#636E72]">{time}</span>
      </div>
      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onToggle}
          className={`w-11 h-6 rounded-full transition-colors relative ${
            enabled ? "bg-[#7FD8BE]" : "bg-gray-200"
          }`}
        >
          <motion.div
            animate={{ x: enabled ? 20 : 2 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
          />
        </motion.button>
        <button
          onClick={onEdit}
          className="p-1.5 text-gray-400 hover:text-[#6C9BCF] transition-colors"
        >
          ✏️
        </button>
        <button
          onClick={onDelete}
          className="p-1.5 text-gray-400 hover:text-[#FF6B6B] transition-colors"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const {
    userName,
    petName,
    petType,
    setPetType,
    setPetName,
    familyCircleName,
    userRole,
    setPetStatus,
    setPetState,
    setPetMessage,
    resetTasks,
    setShowConfetti,
    darkMode,
    toggleDarkMode,
    currentUserId,
    dataLoaded,
    loadAllData,
    savePetStatus,
    logout,
    isAuthenticated,
  } = useAppStore();
  const { isSupported, isSubscribed, isLoading: pushLoading, subscribe, unsubscribe, testPush } = usePush();
  const [medications, setMedications] = useState<MedicationData[]>([]);
  const [loadingMeds, setLoadingMeds] = useState(false);
  const [editingMed, setEditingMed] = useState<MedicationData | null>(null);
  const [showMedModal, setShowMedModal] = useState(false);
  const [medForm, setMedForm] = useState({ name: "", time: "", dosage: "", enabled: true });

  const [editingField, setEditingField] = useState<"name" | "petName" | null>(null);
  const [editValue, setEditValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // 初始化数据加载
  useEffect(() => {
    if (!dataLoaded) {
      loadAllData();
    }
    loadMedications();
  }, [dataLoaded, loadAllData]);

  // 加载药品列表
  const loadMedications = async () => {
    setLoadingMeds(true);
    try {
      const res = await getMedications();
      if (res.data?.success) {
        setMedications(res.data.medications);
      }
    } catch (error) {
      console.error('加载药品失败:', error);
    } finally {
      setLoadingMeds(false);
    }
  };

  // 切换药品启用状态
  const toggleMed = async (id: string) => {
    const med = medications.find(m => m.id === id);
    if (!med) return;

    try {
      const res = await updateMedication(id, { enabled: !med.enabled });
      if (res.data?.success) {
        setMedications((prev) =>
          prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m))
        );
      }
    } catch (error) {
      console.error('更新药品状态失败:', error);
    }
  };

  // 添加/编辑药品
  const saveMedication = async () => {
    if (!medForm.name.trim() || !medForm.time) return;

    try {
      if (editingMed) {
        // 编辑
        const res = await updateMedication(editingMed.id, medForm);
        if (res.data?.success) {
          setMedications(prev => prev.map(m => m.id === editingMed.id ? res.data!.medication : m));
        }
      } else {
        // 新增
        const res = await createMedication(medForm);
        if (res.data?.success) {
          setMedications(prev => [...prev, res.data!.medication]);
        }
      }
      closeMedModal();
    } catch (error) {
      console.error('保存药品失败:', error);
    }
  };

  // 删除药品
  const removeMedication = async (id: string) => {
    if (!confirm('确定要删除这个用药提醒吗？')) return;

    try {
      const res = await deleteMedication(id);
      if (res.data?.success) {
        setMedications(prev => prev.filter(m => m.id !== id));
      }
    } catch (error) {
      console.error('删除药品失败:', error);
    }
  };

  // 打开添加弹窗
  const openAddModal = () => {
    setEditingMed(null);
    setMedForm({ name: '', time: '', dosage: '', enabled: true });
    setShowMedModal(true);
  };

  // 打开编辑弹窗
  const openEditModal = (med: MedicationData) => {
    setEditingMed(med);
    setMedForm({
      name: med.name,
      time: med.time,
      dosage: med.dosage || '',
      enabled: med.enabled
    });
    setShowMedModal(true);
  };

  // 关闭弹窗
  const closeMedModal = () => {
    setShowMedModal(false);
    setEditingMed(null);
    setMedForm({ name: '', time: '', dosage: '', enabled: true });
  };

  const startEditing = (field: "name" | "petName", currentValue: string) => {
    setEditingField(field);
    setEditValue(currentValue);
  };

  const saveEdit = async () => {
    if (!editValue.trim()) return;
    setIsSaving(true);
    try {
      if (editingField === "name") {
        await updateUser({ userId: currentUserId, name: editValue.trim() });
      } else if (editingField === "petName") {
        setPetName(editValue.trim());
        await updateUser({ userId: currentUserId, petName: editValue.trim() });
      }
    } catch (error) {
      console.error('保存失败:', error);
    } finally {
      setIsSaving(false);
    }
    setEditingField(null);
    setEditValue("");
  };

  // 保存灵宠类型变更
  const handlePetTypeChange = async (type: PetType) => {
    setPetType(type);
    try {
      await updateUser({
        userId: currentUserId,
        petType: type,
      });
    } catch (error) {
      console.error('保存灵宠类型失败:', error);
    }
  };

  // Demo function: trigger hungry state for demo
  const triggerHungry = () => {
    setPetStatus({ hunger: 15 });
    setPetState("hungry");
    setPetMessage("爷爷...我好饿呀~该吃药了嘛~");
  };

  // Demo function: full reset
  const fullReset = () => {
    setPetStatus({ hunger: 80, energy: 70, mood: 90 });
    setPetState("idle");
    setPetMessage("爷爷早上好呀~今天感觉怎么样？");
    resetTasks();
  };

  // Demo function: celebrate
  const triggerCelebrate = () => {
    setPetState("happy");
    setPetMessage("太棒了！爷爷最棒了！🎉");
    setShowConfetti(true);
    setTimeout(() => {
      setPetState("idle");
      setShowConfetti(false);
    }, 3000);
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
        <h1 className="text-xl font-bold text-[#2D3436] dark:text-white">⚙️ 设置</h1>
      </motion.header>

      <div className="px-4 space-y-3">
        {/* Display Settings */}
        <SettingSection title="显示设置" icon="🖥️" delay={0.1}>
          <div className="flex items-center justify-between py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#636E72]">深色模式</span>
              <span className="text-[10px] text-gray-400">{darkMode ? "已开启" : "已关闭"}</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                darkMode ? "bg-[#7FD8BE]" : "bg-gray-200"
              }`}
            >
              <motion.div
                animate={{ x: darkMode ? 20 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
              />
            </motion.button>
          </div>
        </SettingSection>

        {/* Push Notification Settings */}
        <SettingSection title="推送通知" icon="🔔" delay={0.15}>
          {!isSupported ? (
            <div className="py-2 text-xs text-gray-400">
              您的浏览器不支持推送通知
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between py-2.5">
                <div>
                  <span className="text-xs text-[#636E72]">用药提醒推送</span>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {isSubscribed ? "已订阅推送通知" : "订阅后将在用药时间收到提醒"}
                  </p>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={isSubscribed ? unsubscribe : subscribe}
                  disabled={pushLoading}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isSubscribed
                      ? "bg-gray-100 text-gray-600"
                      : "bg-[#FF9F40]/10 text-[#FF9F40]"
                  }`}
                >
                  {pushLoading ? "处理中..." : isSubscribed ? "取消订阅" : "订阅"}
                </motion.button>
              </div>
              {isSubscribed && (
                <motion.button
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  onClick={testPush}
                  className="w-full mt-2 py-2 text-xs text-[#6C9BCF] hover:underline"
                >
                  发送测试推送
                </motion.button>
              )}
            </>
          )}
        </SettingSection>

        {/* Personal Info */}
        <SettingSection title="个人信息" icon="👤" delay={0.1}>
          <SettingRow label="姓名" value={userName} onEdit={() => startEditing("name", userName)} />
          <SettingRow label="手机" value="138****1234" />
          <SettingRow label="身份" value={userRole === "parent" ? "长辈" : "子女"} />
        </SettingSection>

        {/* Pet Settings */}
        <SettingSection title="灵宠设置" icon="🐱" delay={0.2}>
          <SettingRow label="灵宠名称" value={petName} onEdit={() => startEditing("petName", petName)} />
          <div className="mt-3">
            <p className="text-xs text-[#636E72] dark:text-gray-400 mb-2">选择灵宠形象</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {(Object.keys(petConfigs) as PetType[]).map((type) => (
                <motion.button
                  key={type}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handlePetTypeChange(type)}
                  className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center text-xl border-2 transition-all ${
                    petType === type
                      ? "border-[#FF9F40] bg-orange-50 dark:bg-orange-900/30"
                      : "border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800"
                  }`}
                >
                  {type === "cat" && "🐱"}
                  {type === "bear" && "🐻"}
                  {type === "panda" && "🐼"}
                  {type === "dog" && "🐶"}
                  {type === "fox" && "🦊"}
                </motion.button>
              ))}
            </div>
            <p className="text-xs text-[#636E72] dark:text-gray-400 mt-2">
              当前：{petConfigs[petType]?.name || "猫咪"}
            </p>
          </div>
        </SettingSection>

        {/* Medication Reminders */}
        <SettingSection title="用药提醒" icon="💊" delay={0.3}>
          {loadingMeds ? (
            <div className="py-4 text-center text-xs text-gray-400">加载中...</div>
          ) : medications.length === 0 ? (
            <div className="py-4 text-center text-xs text-gray-400">
              暂无用药提醒，点击下方按钮添加
            </div>
          ) : (
            medications.map((med) => (
              <MedicationItem
                key={med.id}
                name={med.name}
                time={med.time}
                dosage={med.dosage}
                enabled={med.enabled}
                onToggle={() => toggleMed(med.id)}
                onEdit={() => openEditModal(med)}
                onDelete={() => removeMedication(med.id)}
              />
            ))
          )}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={openAddModal}
            className="w-full mt-2 py-2.5 bg-orange-50 text-[#FF9F40] text-xs font-bold rounded-xl"
          >
            + 添加药物
          </motion.button>
        </SettingSection>

        {/* Family Circle */}
        <SettingSection title="家庭圈管理" icon="👨‍👩‍👧" delay={0.4}>
          <SettingRow label="当前家庭圈" value={familyCircleName} />
          <SettingRow label="我的角色" value={userRole === "parent" ? "长辈" : "子女"} />
        </SettingSection>

        {/* Demo Controls - 演示专用 */}
        <SettingSection title="演示控制" icon="🎮" delay={0.5}>
          <p className="text-xs text-[#636E72] mb-3">黑客松演示专用控制面板</p>
          <div className="space-y-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={triggerHungry}
              className="w-full py-2.5 bg-[#FF6B6B]/10 text-[#FF6B6B] text-xs font-bold rounded-xl"
            >
              🔔 触发用药提醒（灵宠变饥饿）
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={triggerCelebrate}
              className="w-full py-2.5 bg-[#FF9F40]/10 text-[#FF9F40] text-xs font-bold rounded-xl"
            >
              🎉 触发庆祝效果（Confetti + 开心）
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={fullReset}
              className="w-full py-2.5 bg-[#7FD8BE]/10 text-[#7FD8BE] text-xs font-bold rounded-xl"
            >
              ✅ 完全重置（满血 + 任务重置）
            </motion.button>
          </div>
          <div className="mt-3 p-3 bg-gray-50 rounded-xl">
            <p className="text-[10px] text-[#636E72] font-bold mb-1">📋 演示脚本</p>
            <ol className="text-[10px] text-[#636E72] space-y-1 list-decimal list-inside">
              <li>点击「触发用药提醒」→ 回首页看灵宠变饥饿</li>
              <li>点击首页「💊 喂药」按钮 → 看喂食动画+Confetti</li>
              <li>完成「今日任务」→ 看奖励动画</li>
              <li>进入「对话」→ 与AI灵宠聊天</li>
              <li>查看「健康」仪表盘 → 血压图+用药日历</li>
              <li>查看「家庭」→ 家庭圈动态</li>
            </ol>
          </div>
        </SettingSection>

        {/* About */}
        <SettingSection title="关于岁岁" icon="ℹ️" delay={0.6}>
          <SettingRow label="版本" value="v1.0 MVP" />
          <SettingRow label="团队" value="SuiSui Team" />
        </SettingSection>

        {/* Logout */}
        {isAuthenticated && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            onClick={() => {
              logout();
              window.location.href = '/login';
            }}
            className="w-full mt-4 py-3 bg-red-50 text-red-500 text-sm font-bold rounded-2xl"
          >
            退出登录
          </motion.button>
        )}
      </div>

      {/* Edit Modal */}
      {editingField && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-6"
          onClick={() => setEditingField(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-[#252542] rounded-3xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-[#2D3436] dark:text-white mb-4">
              {editingField === "name" ? "修改姓名" : "修改灵宠名称"}
            </h3>
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              placeholder={editingField === "name" ? "请输入姓名" : "请输入灵宠名称"}
              className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 dark:text-white mb-4"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={() => setEditingField(null)}
                className="flex-1 py-3 rounded-2xl font-bold text-sm bg-gray-100 dark:bg-gray-800 text-[#636E72]"
              >
                取消
              </button>
              <button
                onClick={saveEdit}
                className="flex-1 py-3 rounded-2xl font-bold text-sm bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white"
              >
                保存
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Medication Modal */}
      {showMedModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-6"
          onClick={closeMedModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-[#252542] rounded-3xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-[#2D3436] dark:text-white mb-4">
              {editingMed ? "编辑用药提醒" : "添加用药提醒"}
            </h3>
            <div className="space-y-3 mb-4">
              <div>
                <label className="text-xs text-[#636E72] mb-1 block">药品名称</label>
                <input
                  type="text"
                  value={medForm.name}
                  onChange={(e) => setMedForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="如：降压药"
                  className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 dark:text-white"
                  autoFocus
                />
              </div>
              <div>
                <label className="text-xs text-[#636E72] mb-1 block">服用时间</label>
                <input
                  type="time"
                  value={medForm.time}
                  onChange={(e) => setMedForm(prev => ({ ...prev, time: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 dark:text-white"
                />
              </div>
              <div>
                <label className="text-xs text-[#636E72] mb-1 block">剂量说明（可选）</label>
                <input
                  type="text"
                  value={medForm.dosage}
                  onChange={(e) => setMedForm(prev => ({ ...prev, dosage: e.target.value }))}
                  placeholder="如：1片、2粒"
                  className="w-full bg-gray-50 dark:bg-[#1A1A2E] rounded-xl px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#FF9F40]/30 dark:text-white"
                />
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-[#2D3436] dark:text-white">启用提醒</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMedForm(prev => ({ ...prev, enabled: !prev.enabled }))}
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    medForm.enabled ? "bg-[#7FD8BE]" : "bg-gray-200"
                  }`}
                >
                  <motion.div
                    animate={{ x: medForm.enabled ? 20 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                  />
                </motion.button>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={closeMedModal}
                className="flex-1 py-3 rounded-2xl font-bold text-sm bg-gray-100 dark:bg-gray-800 text-[#636E72]"
              >
                取消
              </button>
              <button
                onClick={saveMedication}
                disabled={!medForm.name.trim() || !medForm.time}
                className="flex-1 py-3 rounded-2xl font-bold text-sm bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white disabled:opacity-50"
              >
                保存
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      <div className="h-4" />
    </div>
    </PageTransition>
  );
}
