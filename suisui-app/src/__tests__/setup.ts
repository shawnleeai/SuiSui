/**
 * Vitest 测试环境设置文件
 */

// 设置测试环境变量
process.env.NODE_ENV = 'test';

// 模拟 Next.js 环境变量
process.env.NEXT_PUBLIC_APP_NAME = '岁岁';
process.env.NEXT_PUBLIC_APP_VERSION = '1.0.0';

// 模拟数据库 URL
process.env.DATABASE_URL = 'file:./test.db';

// 模拟 OpenAI API Key（空值，使用 fallback 响应）
process.env.OPENAI_API_KEY = '';

// 全局测试超时设置
vi.setConfig({
  testTimeout: 10000,
  hookTimeout: 10000,
});
