"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { storage } from "./storage";

export type PetState = "idle" | "hungry" | "eating" | "happy" | "sleeping" | "shy" | "angry";
export type PetEmotion = "happy" | "worried" | "sleepy" | "hungry" | "excited" | "neutral" | "shy" | "angry";
export type PetType = "cat" | "bear" | "panda" | "dog" | "fox";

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
      currentUserId: "demo-user-1",
      userName: "张爷爷",
      userRole: "parent",
      setUser: (id, name, role) => set({ currentUserId: id, userName: name, userRole: role }),

      bpSys: 128,
      bpDia: 82,
      medTaken: 2,
      medTotal: 3,
      steps: 4500,
      heartRate: 75,
      updateBP: (sys, dia) => set({ bpSys: sys, bpDia: dia }),
      recordMedication: () => set((s) => ({ medTaken: Math.min(s.medTotal, s.medTaken + 1) })),
      updateSteps: (steps) => set({ steps }),

      petName: "岁岁",
      petType: "cat",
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
    }),
    {
      name: "suisui-storage",
      storage: createJSONStorage(() => storage),
      partialize: (state) => ({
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
