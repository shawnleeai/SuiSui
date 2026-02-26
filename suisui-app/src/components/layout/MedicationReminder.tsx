"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store";
import { speak } from "@/lib/voice";

export default function MedicationReminder() {
  const { petName, userName, medTotal, medTaken, setPetState, setPetMessage, petState } = useAppStore();
  const remindersRef = useRef([
    { id: "1", name: "降压药", time: "07:30", enabled: true },
    { id: "2", name: "降糖药", time: "12:00", enabled: true },
    { id: "3", name: "钙片", time: "20:00", enabled: false },
  ]);
  const lastReminderTimeRef = useRef<string>("");
  const isMountedRef = useRef(false);

  const checkReminders = () => {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

    if (lastReminderTimeRef.current === currentTime) return;
    
    for (const reminder of remindersRef.current) {
      if (!reminder.enabled) continue;
      
      if (reminder.time === currentTime) {
        if (medTaken >= medTotal) continue;

        lastReminderTimeRef.current = currentTime;
        
        const message = `${userName}~该吃${reminder.name}啦！岁岁好担心你的身体呀~`;
        
        if (petState === "idle") {
          setPetState("hungry");
          setPetMessage(message);
        }

        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("岁岁提醒", {
            body: message,
            icon: "/favicon.ico",
          });
        }

        speak(message);
        break;
      }
    }
  };

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      checkReminders();
    }

    const interval = setInterval(checkReminders, 60000);
    return () => clearInterval(interval);
  }, [medTaken, medTotal, petState]);

  return null;
}

export function requestNotificationPermission() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
}

export function showNotification(title: string, body: string) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: "/favicon.ico",
    });
  }
}
