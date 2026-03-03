"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { storage } from "./storage";
import {
  getUser,
  updateUser,
  getHealthData,
  createHealthRecord,
  getNotifications,
  createNotification,
  markNotificationRead,
  type UserData,
  type HealthRecord,
  type NotificationData,
} from "./api-client";

export type PetState = "idle" | "hungry" | "eating" | "happy" | "sleeping" | "shy" | "angry";
export type PetEmotion = "happy" | "worried" | "sleepy" | "hungry" | "excited" | "neutral" | "shy" | "angry";
export type PetType = "cat" | "bear" | "panda" | "dog" | "fox" | "sprout";

export interface PetStatus {
  hunger: number;
  energy: number;
  mood: number;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  reward: string;
  rewardType: "hunger" | "energy" | "mood";
  rewardAmount: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  content: string;
  type: "info" | "warning" | "success";
  read: boolean;
  createdAt: string;
}

interface AppStore {
  currentUserId: string;
  userName: string;
  userRole: string;
  setUser: (id: string, name: string, role: string) => void;

  // 认证状态
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: UserData) => void;
  logout: () => void;

  // 数据加载状态
  isLoading: boolean;
  dataLoaded: boolean;
  loadError: string | null;

  bpSys: number;
  bpDia: number;
  medTaken: number;
  medTotal: number;
  steps: number;
  heartRate: number;
  updateBP: (sys: number, dia: number) => void;
  recordMedication: () => void;
  updateSteps: (steps: number) => void;

  petName: string;
  petType: PetType;
  petState: PetState;
  petStatus: PetStatus;
  petMessage: string;
  setPetName: (name: string) => void;
  setPetType: (type: PetType) => void;
  setPetState: (state: PetState) => void;
  setPetStatus: (status: Partial<PetStatus>) => void;
  setPetMessage: (message: string) => void;
  feedPet: () => void;
  interactWithPet: () => void;

  tasks: Task[];
  completeTask: (taskId: string) => void;
  resetTasks: () => void;

  notifications: NotificationItem[];
  addNotification: (notification: Omit<NotificationItem, "id" | "createdAt" | "read">) => void;
  markNotificationRead: (id: string) => void;
  unreadCount: () => number;

  familyCircleId: string | null;
  familyCircleName: string;
  inviteCode: string;
  setFamilyCircle: (id: string, name: string, code: string) => void;

  darkMode: boolean;
  showConfetti: boolean;
  setShowConfetti: (show: boolean) => void;
  toggleDarkMode: () => void;

  lastActiveDate: string;
  checkAndResetDaily: () => void;

  // API 数据同步方法
  loadAllData: (userId?: string) => Promise<void>;
  syncUserData: () => Promise<void>;
  syncHealthData: () => Promise<void>;
  syncNotifications: () => Promise<void>;
  savePetStatus: () => Promise<void>;
}

const defaultTasks: Task[] = [
  { id: "1", title: "早上吃降压药", completed: false, reward: "+10 饥饿", rewardType: "hunger", rewardAmount: 10 },
  { id: "2", title: "散步30分钟", completed: false, reward: "+15 体力", rewardType: "energy", rewardAmount: 15 },
  { id: "3", title: "测量血压", completed: false, reward: "+5 心情", rewardType: "mood", rewardAmount: 5 },
];

const defaultNotifications: NotificationItem[] = [
  {
    id: "n1",
    title: "家庭圈动态",
    content: "小王查看了您的健康报告",
    type: "info",
    read: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "n2",
    title: "健康提醒",
    content: "今天还有1次降压药未服用",
    type: "warning",
    read: false,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
];

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      currentUserId: "",
      userName: "",
      userRole: "",
      setUser: (id, name, role) => set({ currentUserId: id, userName: name, userRole: role }),

      // 认证状态
      token: null,
      isAuthenticated: false,
      login: (token, user) => set({
        token,
        isAuthenticated: true,
        currentUserId: user.id,
        userName: user.name,
        userRole: user.role,
        petName: user.petName,
        petType: user.petType as PetType,
        petStatus: {
          hunger: user.petHunger,
          energy: user.petEnergy,
          mood: user.petMood,
        },
      }),
      logout: () => set({
        token: null,
        isAuthenticated: false,
        currentUserId: "",
        userName: "",
        userRole: "",
        petName: "岁岁",
        petType: "sprout",
        petStatus: { hunger: 50, energy: 50, mood: 70 },
        notifications: [],
      }),

      // 数据加载状态
      isLoading: false,
      dataLoaded: false,
      loadError: null,

      bpSys: 128,
      bpDia: 82,
      medTaken: 2,
      medTotal: 3,
      steps: 4500,
      heartRate: 75,
      updateBP: (sys, dia) => set({ bpSys: sys, bpDia: dia }),
      recordMedication: () => set((s) => ({ medTaken: Math.min(s.medTotal, s.medTaken + 1) })),
      updateSteps: (steps) => set({ steps }),

      petName: "芽芽",
      petType: "sprout",
      petState: "idle",
      petStatus: { hunger: 45, energy: 60, mood: 70 },
      petMessage: "爷爷早上好呀~今天感觉怎么样？",
      setPetName: (name) => set({ petName: name }),
      setPetType: (type) => set({ petType: type }),
      setPetState: (state) => set({ petState: state }),
      setPetStatus: (status) =>
        set((s) => ({
          petStatus: {
            hunger: Math.max(0, Math.min(100, status.hunger ?? s.petStatus.hunger)),
            energy: Math.max(0, Math.min(100, status.energy ?? s.petStatus.energy)),
            mood: Math.max(0, Math.min(100, status.mood ?? s.petStatus.mood)),
          },
        })),
      setPetMessage: (message) => set({ petMessage: message }),
      feedPet: () => {
        const store = get();
        set({
          petState: "eating",
          petMessage: "啊呜~好好吃！谢谢爷爷！",
        });
        setTimeout(() => {
          set({
            petState: "happy",
            petStatus: {
              hunger: Math.min(100, store.petStatus.hunger + 35),
              energy: store.petStatus.energy,
              mood: Math.min(100, store.petStatus.mood + 10),
            },
            petMessage: "吃饱饱了~好开心呀！",
            showConfetti: true,
          });
          get().addNotification({
            title: "服药提醒",
            content: `${store.userName}已按时服用降压药`,
            type: "success",
          });
          setTimeout(() => {
            set({ petState: "idle", showConfetti: false, petMessage: "今天也要加油哦~" });
          }, 3000);
        }, 1500);
      },
      interactWithPet: () => {
        const store = get();
        const messages = [
          "嘿嘿~被摸头好开心呀！",
          "爷爷的手好温暖~",
          "再摸摸嘛~岁岁好喜欢！",
          "嘻嘻~被发现了！",
          "爷爷最好了~爱你哦！",
          "呀~痒痒的~好舒服！",
          "岁岁永远陪着爷爷哦~",
        ];
        set({
          petState: "happy",
          petStatus: {
            ...store.petStatus,
            mood: Math.min(100, store.petStatus.mood + 5),
          },
          petMessage: messages[Math.floor(Math.random() * messages.length)],
        });
        setTimeout(() => set({ petState: "idle" }), 2000);
      },

      tasks: defaultTasks,
      completeTask: (taskId) => {
        const store = get();
        const task = store.tasks.find((t) => t.id === taskId);
        if (!task || task.completed) return;
        set({
          tasks: store.tasks.map((t) => (t.id === taskId ? { ...t, completed: true } : t)),
          petStatus: {
            ...store.petStatus,
            [task.rewardType]: Math.min(100, store.petStatus[task.rewardType] + task.rewardAmount),
          },
          petState: "happy",
          petMessage: `太棒了！完成了「${task.title}」！`,
          showConfetti: true,
        });
        setTimeout(() => set({ petState: "idle", showConfetti: false }), 2500);
      },
      resetTasks: () => set({ tasks: defaultTasks }),

      notifications: defaultNotifications,
      addNotification: (notification) =>
        set((s) => ({
          notifications: [
            {
              ...notification,
              id: `n${Date.now()}`,
              read: false,
              createdAt: new Date().toISOString(),
            },
            ...s.notifications,
          ],
        })),
      markNotificationRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),
      unreadCount: () => get().notifications.filter((n) => !n.read).length,

      familyCircleId: "demo-family-1",
      familyCircleName: "温馨的家",
      inviteCode: "AB12CD",
      setFamilyCircle: (id, name, code) => set({ familyCircleId: id, familyCircleName: name, inviteCode: code }),

      darkMode: false,
      showConfetti: false,
      setShowConfetti: (show) => set({ showConfetti: show }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

      lastActiveDate: new Date().toDateString(),
      checkAndResetDaily: () => {
        const today = new Date().toDateString();
        const lastDate = get().lastActiveDate;
        if (lastDate !== today) {
          set({
            lastActiveDate: today,
            tasks: defaultTasks,
            petStatus: {
              hunger: Math.max(0, get().petStatus.hunger - 10),
              energy: Math.max(0, get().petStatus.energy - 15),
              mood: get().petStatus.mood,
            },
          });
        }
      },

      // API 数据同步方法
      loadAllData: async (userId?: string) => {
        const id = userId || get().currentUserId;
        set({ isLoading: true, loadError: null });

        try {
          // 并行加载所有数据
          const [userResult, healthResult, notificationsResult] = await Promise.all([
            getUser(id),
            getHealthData({ userId: id, days: 7 }),
            getNotifications({ userId: id, limit: 20 }),
          ]);

          // 处理用户数据
          if (userResult.data?.success && userResult.data.user) {
            const user = userResult.data.user;
            set({
              userName: user.name,
              userRole: user.role,
              petName: user.petName,
              petType: user.petType as PetType,
              petStatus: {
                hunger: user.petHunger,
                energy: user.petEnergy,
                mood: user.petMood,
              },
              familyCircleId: user.familyCircleId,
              familyCircleName: user.familyCircle?.name || "温馨的家",
              inviteCode: user.familyCircle?.inviteCode || "AB12CD",
            });
          }

          // 处理健康数据
          if (healthResult.data?.success && healthResult.data.records) {
            const records = healthResult.data.records;
            const latestBP = records.find(r => r.type === 'bp');
            const latestSteps = records.find(r => r.type === 'steps');
            const latestHeartRate = records.find(r => r.type === 'heart_rate');

            if (latestBP?.value) {
              try {
                const bpValue = JSON.parse(latestBP.value);
                if (typeof bpValue.sys === 'number' && typeof bpValue.dia === 'number') {
                  set({ bpSys: bpValue.sys, bpDia: bpValue.dia });
                }
              } catch (e) {
                console.warn('血压数据解析失败:', latestBP.value);
              }
            }
            if (latestSteps?.value) {
              const stepsValue = parseInt(latestSteps.value);
              if (!isNaN(stepsValue)) {
                set({ steps: stepsValue });
              }
            }
            if (latestHeartRate?.value) {
              const hrValue = parseInt(latestHeartRate.value);
              if (!isNaN(hrValue)) {
                set({ heartRate: hrValue });
              }
            }
          }

          // 处理通知数据
          if (notificationsResult.data?.success && notificationsResult.data.notifications) {
            set({
              notifications: notificationsResult.data.notifications.map(n => ({
                id: n.id,
                title: n.title,
                content: n.content,
                type: n.type as 'info' | 'warning' | 'success',
                read: n.read,
                createdAt: n.createdAt,
              })),
            });
          }

          set({ dataLoaded: true, isLoading: false });
        } catch (error) {
          console.error('加载数据失败:', error);
          set({ loadError: '加载数据失败，请稍后重试', isLoading: false });
        }
      },

      syncUserData: async () => {
        const userId = get().currentUserId;
        const result = await getUser(userId);
        if (result.data?.success && result.data.user) {
          const user = result.data.user;
          set({
            userName: user.name,
            userRole: user.role,
            petName: user.petName,
            petType: user.petType as PetType,
            petStatus: {
              hunger: user.petHunger,
              energy: user.petEnergy,
              mood: user.petMood,
            },
          });
        }
      },

      syncHealthData: async () => {
        const userId = get().currentUserId;
        const result = await getHealthData({ userId, days: 7 });
        if (result.data?.success && result.data.records) {
          const records = result.data.records;
          const latestBP = records.find(r => r.type === 'bp');
          const latestSteps = records.find(r => r.type === 'steps');
          const latestHeartRate = records.find(r => r.type === 'heart_rate');

          if (latestBP?.value) {
            try {
              const bpValue = JSON.parse(latestBP.value);
              if (typeof bpValue.sys === 'number' && typeof bpValue.dia === 'number') {
                set({ bpSys: bpValue.sys, bpDia: bpValue.dia });
              }
            } catch (e) {
              console.warn('血压数据解析失败:', latestBP.value);
            }
          }
          if (latestSteps?.value) {
            const stepsValue = parseInt(latestSteps.value);
            if (!isNaN(stepsValue)) {
              set({ steps: stepsValue });
            }
          }
          if (latestHeartRate?.value) {
            const hrValue = parseInt(latestHeartRate.value);
            if (!isNaN(hrValue)) {
              set({ heartRate: hrValue });
            }
          }
        }
      },

      syncNotifications: async () => {
        const userId = get().currentUserId;
        const result = await getNotifications({ userId, limit: 20 });
        if (result.data?.success && result.data.notifications) {
          set({
            notifications: result.data.notifications.map(n => ({
              id: n.id,
              title: n.title,
              content: n.content,
              type: n.type as 'info' | 'warning' | 'success',
              read: n.read,
              createdAt: n.createdAt,
            })),
          });
        }
      },

      savePetStatus: async () => {
        const userId = get().currentUserId;
        const { petName, petType, petStatus } = get();
        await updateUser({
          userId,
          petName,
          petType,
          petHunger: petStatus.hunger,
          petEnergy: petStatus.energy,
          petMood: petStatus.mood,
        });
      },
    }),
    {
      name: "suisui-storage",
      storage: createJSONStorage(() => storage),
      partialize: (state) => ({
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        currentUserId: state.currentUserId,
        userName: state.userName,
        userRole: state.userRole,
        bpSys: state.bpSys,
        bpDia: state.bpDia,
        medTaken: state.medTaken,
        medTotal: state.medTotal,
        steps: state.steps,
        heartRate: state.heartRate,
        petName: state.petName,
        petType: state.petType,
        petStatus: state.petStatus,
        petMessage: state.petMessage,
        tasks: state.tasks,
        notifications: state.notifications,
        familyCircleName: state.familyCircleName,
        darkMode: state.darkMode,
        lastActiveDate: state.lastActiveDate,
      }),
    }
  )
);
