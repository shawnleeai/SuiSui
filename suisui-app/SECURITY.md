# 安全指南

本文档说明 SuiSui 项目的安全配置和最佳实践。

## ⚠️ 重要安全提醒

### 上传 GitHub 前必读

1. **永远不要提交 `.env` 文件**
   - `.env` 已在 `.gitignore` 中配置
   - 使用 `.env.example` 作为模板

2. **永远不要提交数据库文件**
   - `*.db` 已在 `.gitignore` 中配置
   - 包含真实用户数据的数据库文件不应上传

3. **确保所有密钥都已从代码中移除**
   - JWT_SECRET 必须从环境变量读取
   - VAPID 密钥必须从环境变量读取
   - OpenAI API Key 必须从环境变量读取

## 环境变量配置

### 必需配置

| 变量名 | 说明 | 如何生成 |
|--------|------|----------|
| `DATABASE_URL` | 数据库连接字符串 | `file:./dev.db` |
| `JWT_SECRET` | JWT 签名密钥 | `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` |

### 可选配置

| 变量名 | 说明 | 如何获取 |
|--------|------|----------|
| `OPENAI_API_KEY` | OpenAI API 密钥 | https://platform.openai.com/api-keys |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Web Push 公钥 | `npx web-push generate-vapid-keys` |
| `VAPID_PRIVATE_KEY` | Web Push 私钥 | `npx web-push generate-vapid-keys` |
| `CRON_SECRET` | 定时任务密钥 | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |

### 快速开始

```bash
# 1. 复制环境变量模板
cp .env.example .env

# 2. 生成 JWT_SECRET
node -e "console.log('JWT_SECRET=' + require('crypto').randomBytes(64).toString('hex'))"

# 3. 将生成的密钥填入 .env 文件
# 4. 如需 AI 对话功能，填入 OPENAI_API_KEY
# 5. 如需推送功能，生成 VAPID 密钥对
```

## API 安全

### 输入验证

所有 API 路由都实现了输入验证：

- **聊天 API** (`/api/chat`)
  - 消息长度: 1-5000 字符
  - 历史消息最多 20 条
  - 防止 XSS 攻击

### 防护措施

1. **XSS 防护**
   - 自动检测和阻止脚本标签
   - 验证用户输入的格式

2. **SQL 注入防护**
   - 使用 Prisma ORM
   - 参数化查询

3. **CSRF 防护**
   - Next.js 内置 CSRF 令牌

4. **JWT 认证**
   - 所有敏感 API 需要 Bearer Token
   - Token 有效期 7 天

## 数据库安全

### 外键关系

Prisma Schema 已配置外键关系：

```prisma
model User {
  healthRecords HealthRecord[]
  chatMessages  ChatMessage[]
  medications   Medication[]
  notifications Notification[]
}
```

### 级联删除

- 用户删除时，相关记录自动删除（`onDelete: Cascade`）
- 家庭圈删除时，用户关联设为 null（`onDelete: SetNull`）

### 数据索引

已为常用查询字段添加索引：
- `userId`、`createdAt`、`inviteCode` 等

## 代码安全最佳实践

### 1. 不要硬编码敏感信息

❌ 错误:
```typescript
const apiKey = "sk-xxxxx";
const jwtSecret = "my-secret-key";
```

✅ 正确:
```typescript
const apiKey = process.env.OPENAI_API_KEY;
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error('JWT_SECRET is required');
}
```

### 2. 验证所有用户输入

✅ 已实现:
```typescript
import { validateChatMessage } from "@/lib/validation";
const validation = validateChatMessage(body);
if (!validation.valid) {
  return NextResponse.json({ error: validation.error }, { status: 400 });
}
```

### 3. 错误处理

使用 ErrorBoundary 捕获组件错误：

```typescript
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";

<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### 4. 类型安全

使用 TypeScript 严格模式：
```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

## 部署安全

### 生产环境检查清单

- [ ] 设置强随机 JWT_SECRET（至少 64 字节）
- [ ] 设置 OpenAI API Key（如需 AI 功能）
- [ ] 生成并设置 VAPID 密钥对（如需推送功能）
- [ ] 设置 CRON_SECRET（如需定时任务）
- [ ] 启用 HTTPS
- [ ] 配置 CSP (Content Security Policy)
- [ ] 设置适当的 CORS 策略
- [ ] 启用 rate limiting（速率限制）
- [ ] 配置日志监控
- [ ] 定期更新依赖包

### 环境变量管理

**开发环境**: 使用 `.env.local`

**生产环境**: 通过部署平台的环境变量配置（如 Vercel、Docker）

```bash
# Vercel 示例
vercel env add JWT_SECRET
vercel env add OPENAI_API_KEY
vercel env add VAPID_PRIVATE_KEY
```

## 安全检查脚本

在提交代码前运行以下检查：

```bash
# 检查是否包含敏感信息
grep -r "sk-[a-zA-Z0-9]\{20,\}" --include="*.ts" --include="*.tsx" src/ || true
grep -r "JWT_SECRET.*=" --include="*.ts" src/lib/auth.ts || true

# 确保 .env 被忽略
git check-ignore .env

# 确保数据库文件被忽略
git check-ignore prisma/dev.db
```

## 报告安全问题

发现安全漏洞？请通过以下方式报告：

1. 私信项目负责人
2. 创建 private issue

请勿在公开渠道披露安全漏洞。

## 参考资源

- [Next.js 安全最佳实践](https://nextjs.org/docs/security)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Prisma 安全](https://www.prisma.io/docs/guides/performance-and-optimization#use-indexes)
- [Web Push VAPID 密钥生成](https://www.npmjs.com/package/web-push)
