"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";

// 不需要登录的页面
const publicPaths = ["/login"];

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated } = useAppStore();

  useEffect(() => {
    const isPublicPath = publicPaths.includes(pathname);

    // 未登录且访问需要登录的页面，跳转到登录页
    if (!isAuthenticated && !isPublicPath) {
      router.push("/login");
    }

    // 已登录且访问登录页，跳转到首页
    if (isAuthenticated && pathname === "/login") {
      router.push("/");
    }
  }, [isAuthenticated, pathname, router]);

  // 未登录且访问需要登录的页面，不渲染内容
  if (!isAuthenticated && !publicPaths.includes(pathname)) {
    return null;
  }

  return <>{children}</>;
}
