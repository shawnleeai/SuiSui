import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav";
import Confetti from "@/components/layout/Confetti";
import SplashScreen from "@/components/layout/SplashScreen";
import NotificationToast from "@/components/layout/NotificationToast";
import ThemeProvider from "@/components/layout/ThemeProvider";
import DailyResetChecker from "@/components/layout/DailyResetChecker";
import MedicationReminder from "@/components/layout/MedicationReminder";
import PWAProvider from "@/components/layout/PWAProvider";
import AuthGuard from "@/components/layout/AuthGuard";

export const metadata: Metadata = {
  title: "岁岁 SuiSui - 数字灵宠家庭关怀",
  description: "通过可爱的数字灵宠，连接家庭健康关怀",
  icons: { icon: "/favicon.ico" },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "岁岁",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FFF5E6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased bg-[#FAFAF5] dark:bg-[#1A1A2E] transition-colors">
        <PWAProvider />
        <ThemeProvider>
          <DailyResetChecker />
          <MedicationReminder />
          <SplashScreen>
            <AuthGuard>
              <main className="max-w-[430px] mx-auto min-h-screen pb-20 relative">
                <Confetti />
                {children}
              </main>
              <BottomNav />
              <NotificationToast />
            </AuthGuard>
          </SplashScreen>
        </ThemeProvider>
      </body>
    </html>
  );
}
