"use client";

import { useState, useEffect, useCallback } from "react";

export interface UsePushReturn {
  isSupported: boolean;
  isSubscribed: boolean;
  isLoading: boolean;
  error: string | null;
  subscribe: () => Promise<boolean>;
  unsubscribe: () => Promise<boolean>;
  testPush: () => Promise<boolean>;
}

/**
 * 推送通知 Hook
 */
export function usePush(): UsePushReturn {
  const [isSupported, setIsSupported] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);

  // 检查浏览器支持
  useEffect(() => {
    if (typeof window === "undefined") return;

    const supported =
      "serviceWorker" in navigator && "PushManager" in window;
    setIsSupported(supported);

    if (supported) {
      checkSubscription();
    }
  }, []);

  // 检查当前订阅状态
  const checkSubscription = async () => {
    try {
      const registration = await navigator.serviceWorker.ready;
      const existingSubscription = await registration.pushManager.getSubscription();

      if (existingSubscription) {
        setSubscription(existingSubscription);
        setIsSubscribed(true);
      } else {
        setIsSubscribed(false);
      }
    } catch (err) {
      console.error("检查订阅状态失败:", err);
      setIsSubscribed(false);
    }
  };

  // 订阅推送
  const subscribe = useCallback(async (): Promise<boolean> => {
    if (!isSupported) {
      setError("浏览器不支持推送通知");
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      // 获取 VAPID 公钥
      const res = await fetch("/api/push/subscribe");
      const data = await res.json();

      if (!data.success) {
        throw new Error("获取公钥失败");
      }

      const publicKey = data.publicKey;

      // 请求通知权限
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setError("需要通知权限才能订阅推送");
        return false;
      }

      // 获取或注册 Service Worker
      const registration = await navigator.serviceWorker.ready;

      // 订阅推送
      const pushSubscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey) as BufferSource,
      });

      // 发送订阅到服务器
      const token = localStorage.getItem("suisui-storage")
        ? JSON.parse(localStorage.getItem("suisui-storage") || "{}").state?.token
        : null;

      const saveRes = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify({ subscription: pushSubscription.toJSON() }),
      });

      const saveData = await saveRes.json();

      if (saveData.success) {
        setSubscription(pushSubscription);
        setIsSubscribed(true);
        return true;
      } else {
        throw new Error(saveData.error || "订阅保存失败");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "订阅失败";
      setError(message);
      console.error("推送订阅失败:", err);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [isSupported]);

  // 取消订阅
  const unsubscribe = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const registration = await navigator.serviceWorker.ready;
      const existingSubscription = await registration.pushManager.getSubscription();

      if (existingSubscription) {
        await existingSubscription.unsubscribe();
      }

      setSubscription(null);
      setIsSubscribed(false);
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : "取消订阅失败";
      setError(message);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 发送测试推送
  const testPush = useCallback(async (): Promise<boolean> => {
    try {
      const token = localStorage.getItem("suisui-storage")
        ? JSON.parse(localStorage.getItem("suisui-storage") || "{}").state?.token
        : null;

      const res = await fetch("/api/push/test", {
        method: "POST",
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      const data = await res.json();
      return data.success;
    } catch (err) {
      console.error("发送测试推送失败:", err);
      return false;
    }
  }, []);

  return {
    isSupported,
    isSubscribed,
    isLoading,
    error,
    subscribe,
    unsubscribe,
    testPush,
  };
}

/**
 * 将 Base64 URL 转换为 Uint8Array
 */
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }

  return outputArray;
}
