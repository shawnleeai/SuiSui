# 安全指南

本文档说明 SuiSui 项目的安全配置和最佳实践。

## 环境变量配置

### 必需配置

项目使用 `.env` 文件存储敏感配置，请确保：

1. **不要提交 `.env` 文件到 Git**
   - `.env` 已在 `.gitignore` 中配置

2. **使用 `.env.example` 作为模板**
   - 复制 `.env.example` 为 `.env`
   - 填写实际的配置值

### 配置项说明

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `DATABASE_URL` | 数据库连接字符串 | `file:./dev.db` |
| `OPENAI_API_KEY` | OpenAI API 密钥 | `sk-xxxxx...` |
| `NEXT_PUBLIC_API_URL` | API 地址（可选） | `https://api.example.com` |

### 安全检查

应用会自动检查 OpenAI API Key 的有效性：
- 必须以 `sk-` 开头
- 长度至少 20 个字符
- 不能是默认占位符 `sk-your-openai-api-key-here`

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
```

✅ 正确:
```typescript
const apiKey = process.env.OPENAI_API_KEY;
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

- [ ] 确保所有 API Keys 已设置
- [ ] 启用 HTTPS
- [ ] 配置 CSP (Content Security Policy)
- [ ] 设置适当的 CORS 策略
- [ ] 启用 rate limiting（速率限制）
- [ ] 配置日志监控
- [ ] 定期更新依赖包

### 环境变量管理

**开发环境**: 使用 `.env.local`

**生产环境**: 通过部署平台的环境变量配置（如 Vercel、Docker）

## 报告安全问题

发现安全漏洞？请通过以下方式报告：

1. 私信项目负责人
2. 创建 private issue

请勿在公开渠道披露安全漏洞。

## 参考资源

- [Next.js 安全最佳实践](https://nextjs.org/docs/security)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Prisma 安全](https://www.prisma.io/docs/guides/performance-and-optimization#use-indexes)
