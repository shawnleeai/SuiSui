"use client";

import { Storage } from "@/lib/types";

const STORAGE_KEY = "suisui-app-storage";

export const createStorage = (): Storage => {
  return {
    getItem: (name: string): string | null => {
      if (typeof window === "undefined") return null;
      try {
        const item = localStorage.getItem(`${STORAGE_KEY}_${name}`);
        return item;
      } catch {
        return null;
      }
    },
    setItem: (name: string, value: string): void => {
      if (typeof window === "undefined") return;
      try {
        localStorage.setItem(`${STORAGE_KEY}_${name}`, value);
      } catch {
        console.warn("Failed to save to localStorage");
      }
    },
    removeItem: (name: string): void => {
      if (typeof window === "undefined") return;
      try {
        localStorage.removeItem(`${STORAGE_KEY}_${name}`);
      } catch {
        console.warn("Failed to remove from localStorage");
      }
    },
  };
};

export const storage = createStorage();
