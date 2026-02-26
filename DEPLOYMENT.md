# 岁岁 (SuiSui) 部署指南

## 目录

1. [环境要求](#环境要求)
2. [本地开发](#本地开发)
3. [生产部署](#生产部署)
4. [环境变量配置](#环境变量配置)
5. [API接入指南](#api接入指南)
6. [常见问题](#常见问题)

---

## 环境要求

### 必需软件

| 软件 | 最低版本 | 推荐版本 |
|------|---------|---------|
| Node.js | 18.x | 20.x LTS |
| npm/yarn/pnpm | 8.x | 最新版 |
| Git | 2.x | 最新版 |

### 推荐开发环境

- **操作系统**: Windows 11 / macOS 12+ / Ubuntu 20.04+
- **编辑器**: VS Code + 推荐插件
- **浏览器**: Chrome 90+ (支持Web Speech API)

---

## 本地开发

### 1. 克隆项目

```bash
git clone https://github.com/your-username/suisui-app.git
cd suisui-app/suisui-app
```

### 2. 安装依赖

```bash
npm install
# 或使用 yarn
yarn install
# 或使用 pnpm
pnpm install
```

### 3. 配置环境变量

```bash
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件
# 填入必要的API密钥
```

### 4. 初始化数据库

```bash
# 生成 Prisma 客户端
npx prisma generate

# 推送数据库结构
npx prisma db push

# (可选) 打开数据库管理界面
npx prisma studio
```

### 5. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看应用

### 6. 运行测试

```bash
# 运行所有测试
npm test

# 监听模式
npm run test:watch

# UI模式
npm run test:ui
```

---

## 生产部署

### 方案一：Vercel 部署（推荐）

Vercel 是 Next.js 的官方部署平台，提供最佳的开发体验。

#### 步骤

1. **注册 Vercel 账号**
   - 访问 https://vercel.com
   - 使用 GitHub 账号登录

2. **导入项目**
   ```
   Vercel Dashboard → Import Project → Import Git Repository
   ```

3. **配置环境变量**
   ```
   Settings → Environment Variables
   ```
   添加以下变量：
   - `DATABASE_URL`
   - `OPENAI_API_KEY`（可选）
   - `OPENAI_BASE_URL`（可选）

4. **部署**
   - 点击 Deploy 按钮
   - 等待构建完成

5. **配置自定义域名**（可选）
   ```
   Settings → Domains → Add Domain
   ```

### 方案二：Docker 部署

#### Dockerfile

```dockerfile
FROM node:20-alpine AS base

# 安装依赖
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

# 构建应用
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

# 运行应用
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

#### 构建和运行

```bash
# 构建镜像
docker build -t suisui-app .

# 运行容器
docker run -p 3000:3000 \
  -e DATABASE_URL="file:/app/data/prod.db" \
  -v suisui-data:/app/data \
  suisui-app
```

### 方案三：传统服务器部署

#### 1. 准备服务器

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 安装 PM2
sudo npm install -g pm2
```

#### 2. 部署代码

```bash
# 克隆代码
git clone https://github.com/your-username/suisui-app.git
cd suisui-app/suisui-app

# 安装依赖
npm ci

# 配置环境变量
cp .env.example .env
nano .env

# 构建应用
npm run build

# 使用 PM2 启动
pm2 start npm --name "suisui" -- start
pm2 save
pm2 startup
```

#### 3. 配置 Nginx 反向代理

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 环境变量配置

### 必需变量

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `DATABASE_URL` | 数据库连接字符串 | `file:./dev.db` |

### 可选变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `OPENAI_API_KEY` | OpenAI API密钥 | - |
| `OPENAI_BASE_URL` | OpenAI API基础URL | `https://api.openai.com/v1` |
| `OPENAI_MODEL` | 使用的模型 | `gpt-3.5-turbo` |

### .env.example 模板

```env
# 数据库配置
DATABASE_URL="file:./dev.db"

# OpenAI 配置（可选，用于AI对话功能）
# 获取密钥: https://platform.openai.com/api-keys
OPENAI_API_KEY="sk-your-api-key-here"

# 自定义 OpenAI API 地址（可选）
# 用于使用代理或第三方兼容API
# OPENAI_BASE_URL="https://api.openai.com/v1"

# AI模型选择（可选）
# 可选值: gpt-3.5-turbo, gpt-4, gpt-4-turbo 等
# OPENAI_MODEL="gpt-3.5-turbo"
```

---

## API接入指南

### 基础信息

- **基础URL**: `http://your-domain/api`
- **认证方式**: 目前为演示模式，无需认证
- **响应格式**: JSON

### API端点列表

#### 1. AI对话

**POST** `/api/chat`

请求体：
```json
{
  "message": "你好",
  "history": [
    { "role": "user", "content": "你好" },
    { "role": "assistant", "content": "你好呀~" }
  ]
}
```

响应：
```json
{
  "text": "你好呀~我是岁岁！",
  "emotion": "happy",
  "action": "wave"
}
```

#### 2. 健康数据

**GET** `/api/health?userId=demo-user-1&type=bp&days=7`

响应：
```json
{
  "success": true,
  "records": [...],
  "summary": {
    "avgBP": { "sys": 128, "dia": 82 },
    "totalRecords": 10
  }
}
```

**POST** `/api/health`

请求体：
```json
{
  "userId": "demo-user-1",
  "type": "bp",
  "value": { "sys": 128, "dia": 82 }
}
```

#### 3. 家庭圈

**GET** `/api/family?userId=demo-user-1`

**POST** `/api/family` (创建)
```json
{
  "userId": "demo-user-1",
  "name": "温馨的家"
}
```

**PUT** `/api/family` (加入)
```json
{
  "userId": "demo-user-1",
  "inviteCode": "ABC123"
}
```

#### 4. 通知

**GET** `/api/notifications?userId=demo-user-1`

**POST** `/api/notifications`
```json
{
  "userId": "demo-user-1",
  "title": "用药提醒",
  "content": "该吃药了~",
  "type": "warning"
}
```

**PUT** `/api/notifications` (标记已读)
```json
{
  "notificationId": "xxx"
  // 或标记全部已读:
  "markAllRead": true,
  "userId": "demo-user-1"
}
```

### 错误响应

```json
{
  "success": false,
  "error": "错误描述"
}
```

---

## 常见问题

### Q1: 语音识别不工作？

**A**: 确保使用 Chrome 浏览器，并在 HTTPS 环境或 localhost 下运行。

### Q2: 数据库迁移失败？

**A**:
```bash
# 重置数据库
npx prisma migrate reset

# 重新推送
npx prisma db push
```

### Q3: 构建失败？

**A**:
```bash
# 清理缓存
rm -rf .next node_modules
npm install
npm run build
```

### Q4: OpenAI API 调用失败？

**A**:
1. 检查 API 密钥是否正确
2. 检查账户余额
3. 检查网络连接（可能需要代理）
4. 尝试设置 `OPENAI_BASE_URL`

### Q5: PWA 安装选项不显示？

**A**:
1. 确保使用 HTTPS
2. 检查 manifest.json 配置
3. 清除浏览器缓存

---

## 技术支持

- **GitHub Issues**: https://github.com/your-username/suisui-app/issues
- **文档**: https://github.com/your-username/suisui-app/wiki

---

**最后更新**: 2026年2月26日
