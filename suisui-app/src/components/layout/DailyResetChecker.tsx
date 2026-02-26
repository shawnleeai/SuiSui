"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";

export default function DailyResetChecker() {
  const checkAndResetDaily = useAppStore((s) => s.checkAndResetDaily);

  useEffect(() => {
    checkAndResetDaily();
  }, [checkAndResetDaily]);

  return null;
}
