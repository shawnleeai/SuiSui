# 岁岁 (SuiSui)

<div align="center">

**数字灵宠家庭关怀系统**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[功能介绍](#功能介绍) | [快速开始](#快速开始) | [部署指南](./DEPLOYMENT.md) | [API文档](#api接口)

</div>

---

## 📖 项目简介

**岁岁 (SuiSui)** 是一款面向全年龄段用户的数字灵宠家庭关怀系统。通过可爱的3D虚拟灵宠、语音对话、智能化的健康管理功能和多层次的家庭关系网络，将生硬的健康管理转化为有温度的情感陪伴。

### 核心特点

- 🐱 **3D可爱萌宠** - 5种可选形象，丰富动画交互
- 🗣️ **语音对话** - 支持语音输入输出，老人友好
- 📊 **健康管理** - 血压记录、用药提醒、健康评分
- 👨‍👩‍👧 **家庭圈** - 家庭成员健康状态共享
- 📱 **PWA支持** - 可安装为手机应用
- 🌙 **暗色模式** - 保护眼睛，夜间友好

---

## ✨ 功能介绍

### 3D灵宠系统

| 形象 | 名称 | 特点 |
|------|------|------|
| 🐱 | 奶牛猫 | 活泼调皮，圆脸大眼 |
| 🐻 | 蜜糖熊 | 温暖憨厚，圆滚滚 |
| 🐼 | 团子 | 憨态可掬，黑白配色 |
| 🐶 | 柴柴 | 忠诚热情，卷尾巴 |
| 🦊 | 狐狸 | 聪明伶俐，蓬松大尾巴 |

### 状态系统

- **idle** - 日常状态，呼吸动画、眨眼、尾巴摇摆
- **happy** - 开心跳跃、星星眼、粒子特效
- **hungry** - 饿了摇晃、泪汪汪
- **eating** - 吃东西、咀嚼动画
- **sleeping** - 睡觉、闭眼、呼吸平稳
- **shy** - 害羞、捂脸、脸红

### 健康管理

- 📈 7天血压趋势图
- 💊 用药日历和提醒
- ❤️ 心率监测
- 🚶 步数统计
- 🏥 健康评分系统

### 语音功能

- 🎤 语音识别（Web Speech API）
- 🔊 语音合成（TTS）
- ⚡ 快捷指令（"测血压"、"吃药了"等）

---

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm / yarn / pnpm

### 安装步骤

```bash
# 1. 克隆项目
git clone https://github.com/your-username/SuiSui.git
cd SuiSui/suisui-app

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env
# 编辑 .env 文件（可选配置 OpenAI API 以启用智能对话）

# 4. 初始化数据库
npm run db:setup

# 5. 启动开发服务器
npm run dev
```

访问 http://localhost:3000 查看应用

### 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run start` | 启动生产服务器 |
| `npm run test` | 运行测试 |
| `npm run lint` | 代码检查 |
| `npm run db:setup` | 初始化数据库和种子数据 |

---

## 📁 项目结构

```
suisui-app/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── page.tsx         # 首页
│   │   ├── chat/            # 对话页
│   │   ├── health/          # 健康页
│   │   ├── family/          # 家庭页
│   │   ├── settings/        # 设置页
│   │   └── api/             # API路由
│   ├── components/          # React组件
│   │   ├── pet/             # 3D灵宠组件
│   │   ├── voice/           # 语音组件
│   │   └── layout/          # 布局组件
│   └── lib/                 # 工具库
│       ├── store.ts         # Zustand状态管理
│       ├── voice.ts         # TTS引擎
│       ├── prisma.ts        # 数据库客户端
│       └── validation.ts    # 输入验证
├── prisma/
│   ├── schema.prisma        # 数据库模型
│   └── seed.ts              # 种子数据
├── public/
│   └── manifest.json        # PWA配置
└── package.json
```

---

## 🔧 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Next.js 16 |
| UI库 | React 19 |
| 语言 | TypeScript 5 |
| 样式 | Tailwind CSS 4 |
| 3D渲染 | React Three Fiber + Three.js |
| 动画 | Framer Motion |
| 状态管理 | Zustand |
| 图表 | Recharts |
| 数据库 | SQLite + Prisma |
| 语音 | Web Speech API |
| 测试 | Vitest |

---

## 🔌 API接口

### 健康数据 `/api/health`

| 方法 | 功能 |
|------|------|
| GET | 获取健康数据列表 |
| POST | 创建健康记录 |
| PUT | 更新健康记录 |
| DELETE | 删除健康记录 |

### 家庭圈 `/api/family`

| 方法 | 功能 |
|------|------|
| GET | 获取家庭圈信息 |
| POST | 创建家庭圈 |
| PUT | 加入家庭圈 |
| DELETE | 退出家庭圈 |

### 通知 `/api/notifications`

| 方法 | 功能 |
|------|------|
| GET | 获取通知列表 |
| POST | 创建通知 |
| PUT | 标记已读 |
| DELETE | 删除通知 |

### 用户 `/api/user`

| 方法 | 功能 |
|------|------|
| GET | 获取用户信息 |
| POST | 创建用户 |
| PUT | 更新用户信息 |

### 聊天 `/api/chat`

| 方法 | 功能 |
|------|------|
| POST | 发送消息（支持 OpenAI API） |

---

## 🔒 安全特性

- ✅ 环境变量管理（.env 文件已排除）
- ✅ 输入验证和 XSS 防护
- ✅ SQL 注入防护（Prisma ORM）
- ✅ API Key 安全检查
- ✅ 敏感文件排除配置

详见 [SECURITY.md](./suisui-app/SECURITY.md)

---

## 📚 文档

- [产品需求文档 (PRD)](./SuiSui_PRD_v8.0_OPTIMIZED.md)
- [项目状态报告](./PROJECT_STATUS.md)
- [部署指南](./DEPLOYMENT.md)
- [开发任务清单](./TODO.md)

---

## 🗺️ 开发路线

### 已完成 ✅

- [x] 3D灵宠系统和动画
- [x] 语音输入输出
- [x] AI对话（OpenAI集成 + 智能回退）
- [x] 健康数据管理 API
- [x] 家庭圈功能 API
- [x] 通知系统 API
- [x] 数据库设计和 Prisma 集成
- [x] 输入验证和安全防护

### 进行中 🚧

- [ ] 前端与真实 API 集成
- [ ] PWA 离线支持

### 计划中 📋

- [ ] Web Push 推送通知
- [ ] 性能优化
- [ ] 更多灵宠形象

---

## 🤝 贡献指南

欢迎贡献代码、报告问题或提出建议！

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

---

## 🙏 致谢

- [Next.js](https://nextjs.org/) - React框架
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - 3D渲染
- [Framer Motion](https://www.framer.com/motion/) - 动画库
- [Recharts](https://recharts.org/) - 图表库
- [Prisma](https://www.prisma.io/) - 数据库ORM

---

<div align="center">

**Made with ❤️ by SuiSui Team**

</div>
