# GitHub 上传前检查清单

## 项目信息
- **项目名称**: 岁岁 (SuiSui)
- **版本**: V1.0.0
- **检查日期**: 2026-03-04

---

## ✅ 安全检查

### 敏感信息检查
| 检查项 | 状态 | 说明 |
|--------|------|------|
| API Keys (sk-...) | ✅ 通过 | 未发现硬编码 API Key |
| JWT 密钥 | ✅ 通过 | 已移除默认回退值，必须从环境变量读取 |
| VAPID 密钥 | ✅ 通过 | 已移除硬编码密钥，必须从环境变量读取 |
| 数据库密码 | ✅ 通过 | 使用 SQLite 本地文件，无密码 |
| 个人信息 | ✅ 通过 | 使用测试数据，无真实个人信息 |

### 文件忽略检查
| 检查项 | 状态 | 说明 |
|--------|------|------|
| `.env` 文件 | ✅ 已忽略 | 在 `.gitignore` 中配置 |
| `*.db` 数据库文件 | ✅ 已忽略 | 在 `.gitignore` 中配置 |
| `node_modules` | ✅ 已忽略 | 在 `.gitignore` 中配置 |
| `.next` 构建目录 | ✅ 已忽略 | 在 `.gitignore` 中配置 |

### 环境变量模板
| 检查项 | 状态 | 说明 |
|--------|------|------|
| `.env.example` | ✅ 已更新 | 包含所有必要的环境变量说明 |
| JWT_SECRET 说明 | ✅ 已添加 | 包含生成方法 |
| VAPID 密钥说明 | ✅ 已添加 | 包含生成方法 |
| OpenAI API Key 说明 | ✅ 已添加 | 包含获取链接 |

---

## ✅ 代码质量检查

### 安全修复
- [x] `src/lib/auth.ts` - 移除 JWT_SECRET 默认回退值
- [x] `src/lib/push.ts` - 移除 VAPID 硬编码密钥
- [x] `src/app/api/push/subscribe/route.ts` - 更新导入名称
- [x] `.env.example` - 添加完整的环境变量说明
- [x] `SECURITY.md` - 更新安全文档

### 依赖检查
| 检查项 | 状态 |
|--------|------|
| 无漏洞依赖 | ⚠️ 需定期运行 `npm audit` |
| 无未使用依赖 | ✅ 通过 |

---

## 📋 上传前待办

### 必须完成
- [x] 修复所有硬编码密钥问题
- [x] 确保 .gitignore 配置正确
- [x] 更新环境变量模板
- [x] 更新安全文档
- [ ] 创建 GitHub 仓库（如未创建）
- [ ] 初始化本地仓库（如未初始化）

### 建议完成
- [ ] 添加 LICENSE 文件（如未添加）
- [ ] 添加 CONTRIBUTING.md
- [ ] 添加 CHANGELOG.md
- [ ] 截图添加到 README

---

## 🚀 上传步骤

### 1. 初始化 Git 仓库（如需要）
```bash
cd suisui-app
git init
git add .
git commit -m "Initial commit: SuiSui V1.0.0"
```

### 2. 连接 GitHub 仓库
```bash
# 在 GitHub 创建新仓库（不要初始化 README）
# 然后连接本地仓库
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 3. 验证上传成功
```bash
# 检查远程仓库
git remote -v

# 检查分支
git branch -a

# 检查日志
git log --oneline
```

---

## ⚠️ 重要提醒

### 首次部署注意事项
1. **必须设置环境变量**
   ```bash
   # 生成 JWT_SECRET
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

2. **初始化数据库**
   ```bash
   npm run db:setup
   ```

3. **如需 AI 对话功能**
   - 在 https://platform.openai.com/api-keys 获取 API Key
   - 设置 `OPENAI_API_KEY` 环境变量

4. **如需推送通知功能**
   ```bash
   # 生成 VAPID 密钥
   npx web-push generate-vapid-keys
   ```

### 安全警告
- ⚠️ **永远不要**在代码中提交真实的 API Key
- ⚠️ **永远不要**提交 `.env` 文件
- ⚠️ **永远不要**提交数据库文件 (`.db`)
- ⚠️ 定期更新依赖：`npm update`
- ⚠️ 定期检查漏洞：`npm audit`

---

## 📞 联系方式

如有问题，请通过以下方式联系：
- 创建 GitHub Issue
- 发送邮件至项目维护者

---

**检查完成，项目已准备好上传到 GitHub！** 🎉
