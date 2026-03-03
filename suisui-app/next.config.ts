import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 图片优化配置
  images: {
    unoptimized: true,
  },
  // 禁用严格模式以避免某些开发环境问题
  reactStrictMode: false,
  // 输出配置
  distDir: '.next',
  // 缓存配置
  onDemandEntries: {
    maxInactiveAge: 60 * 60 * 1000,
    pagesBufferLength: 5,
  },
  // 开发指示器配置
  devIndicators: {
    position: 'bottom-right',
  },
};

export default nextConfig;
