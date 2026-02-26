# 产品需求文档 (PRD) - 岁岁 (SuiSui) V2.0

## 文档概述

**产品名称：** 岁岁 (SuiSui) - 数字灵宠家庭关怀系统  
**文档版本：** v6.0 (增强版)  
**创建日期：** 2026年2月14日  
**负责人：** 产品团队  
**文档状态：** 完整增强版

---

## 文档修订历史

| 版本 | 日期 | 修订人 | 修订说明 |
|------|------|--------|----------|
| v6.0 | 2026-02-14 | 产品团队 | 增强版：3D灵宠、语音对话、全面升级 |
| v5.0 | 2026-02-09 | 产品团队 | 黑客松MVP实施版 |
| v4.2 | 2026-02-08 | 产品团队 | 整合v3.0和v4.1版本 |

---

## 目录

1. [产品概述](#1-产品概述)
2. [核心功能增强](#2-核心功能增强)
3. [3D灵宠系统](#3-3d灵宠系统)
4. [语音对话系统](#4-语音对话系统)
5. [技术架构](#5-技术架构)
6. [功能模块](#6-功能模块)
7. [数据模型](#7-数据模型)
8. [API接口设计](#8-api接口设计)
9. [实施路线图](#9-实施路线图)
10. [待实现功能清单](#10-待实现功能清单)

---

## 1. 产品概述

### 1.1 产品愿景

将生硬的健康管理转化为有温度的情感陪伴，通过数字灵宠建立家庭关怀网络，让每位家庭成员都能在平等的情感连接中实现健康管理与亲情互动。

### 1.2 产品定位

**SuiSui V2.0** 是一款面向全年龄段用户的数字灵宠家庭关怀系统，通过**3D虚拟灵宠**、**语音对话**、智能化的健康管理功能和多层次的家庭关系网络，构建从个人健康到家庭关怀的完整生态系统。

### 1.3 核心价值主张

- **反向关怀**：老人不是被监控者，而是灵宠的"照顾者"——喂药即喂宠
- **情感驱动**：通过3D灵宠撒娇、状态变化等情感化设计驱动健康行为
- **自然交互**：语音对话+3D动画，实现零学习成本的自然交互
- **家庭连接**：子女远程可见父母健康状态，降低缺位焦虑
- **沉浸体验**：3D形象带来更真实的情感陪伴体验

### 1.4 目标用户

| 用户角色 | 典型画像 | 核心痛点 |
|---------|---------|---------|
| 老年用户 | 张奶奶，68岁，独居，高血压 | 忘记吃药、孤独感、不想麻烦孩子、视力下降 |
| 子女用户 | 王女士，42岁，父母在老家 | 焦虑但无力、信息不对称、缺乏关怀渠道 |
| 儿童用户 | 小明，10岁，爷爷奶奶照顾 | 想和长辈互动但缺乏渠道 |

---

## 2. 核心功能增强

### 2.1 3D灵宠系统（新增）

采用 React Three Fiber 实现可交互的3D灵宠，带来更真实的情感体验：

| 功能 | 描述 | 优先级 |
|------|------|--------|
| 3D兔子形象 | 可爱3D兔子模型，支持多角度观察 | P0 |
| 实时表情 | 根据情绪状态实时变化面部表情 | P0 |
| 身体动画 | idle/跳跃/摇摆/进食/睡觉等全身动画 | P0 |
| 触摸交互 | 点击/抚摸灵宠产生互动反馈 | P0 |
| 物理模拟 | 灵宠有轻微的物理重量感 | P1 |
| 粒子特效 | 喂药/完成任务时的3D粒子效果 | P1 |

### 2.2 语音对话系统（新增）

实现真正的语音交互，更适合老年用户：

| 功能 | 描述 | 优先级 |
|------|------|--------|
| 语音识别 | Web Speech API，支持中文 | P0 |
| 语音合成(TTS) | 灵宠语音朗读回复，支持多种音色 | P0 |
| 对话气泡 | 显示文字+语音同步播放 | P0 |
| 快捷指令 | 语音触发快速操作（吃药/测量等） | P1 |
| 方言支持 | 后续版本支持方言（四川话/粤语等） | P2 |

### 2.3 健康管理系统

| 功能 | 描述 | 状态 |
|------|------|------|
| 用药提醒 | 定时提醒+灵宠撒娇 | ✅ 已实现 |
| 健康仪表盘 | 评分圆环+图表+日历 | ✅ 已实现 |
| 血压记录 | 手动录入+趋势分析 | ✅ 已实现 |
| 智能建议 | 基于健康数据给出建议 | 🔧 待实现 |
| AI健康报告 | 每周自动生成健康周报 | 🔧 待实现 |

### 2.4 家庭圈系统

| 功能 | 描述 | 状态 |
|------|------|------|
| 成员管理 | 邀请码+加入 | ✅ 已实现 |
| 健康共享 | 家人可见彼此健康状态 | ✅ 已实现 |
| 远程关怀 | 子女端发送关怀消息 | 🔧 待实现 |
| 紧急通知 | 异常健康数据自动通知家人 | 🔧 待实现 |

---

## 3. 3D灵宠系统

### 3.1 技术选型

```
React Three Fiber (R3F)
├── @react-three/fiber      # 核心3D渲染
├── @react-three/drei       # 辅助组件（OrbitControls, useGLTF等）
├── @react-three/postprocessing  # 后处理效果
└── three                   # Three.js基础库
```

### 3.2 3D模型规范

**灵宠基础形象**：
- 风格：卡通渲染（Toon Shading），温暖可爱
- 颜色：杏色系身体(#FFE4C4)，粉色耳朵内壁
- 尺寸：约15cm高度，等比例适配屏幕
- 面部：大眼睛+腮红+小鼻子

**LOD分级**：
- 高：精细模型（桌面端）
- 中：简化模型（移动端）
- 低：极简模型（低性能设备）

### 3.3 状态与动画

| 状态 | 动画 | 表情 | 音效 |
|------|------|------|------|
| idle | 轻微呼吸+眨眼 | 微笑 | 无 |
| happy | 跳跃+摇摆 | 大笑+星星眼 | "嘿嘿~" |
| hungry | 摇晃+泪眼 | 泪汪汪 | "我好饿..." |
| eating | 咀嚼动画 | 眯眯眼 | "啊呜啊呜" |
| sleeping | 打哈欠 | 闭眼 | 轻微鼾声 |
| shy | 低头+脸红 | 脸红 | "哎呀..." |
| angry | 转身+叉腰 | 鼓起 | "哼！" |
| excited | 欢跳 | 兴奋 | "太棒了！" |

### 3.4 交互设计

**触摸反馈**：
- 轻拍：灵宠转向用户+眨眼
- 长按：灵宠做出疑惑表情+触发对话
- 滑动：灵宠跟随手指方向转头

**视角控制**：
- 默认：正面45度角
- 用户可拖动旋转查看灵宠全身
- 双击还原默认视角

---

## 4. 语音对话系统

### 4.1 技术选型

```
语音输入：
├── Web Speech API (浏览器原生) - 主要方案
├── Whisper API (云端) - 备用方案，准确度更高
└── 讯飞语音识别 - 移动端降级方案

语音输出：
├── Web Speech API (speechSynthesis) - 主要方案
├── Azure TTS - 高质量音色方案
└── MiniMax TTS - 中文音色优化
```

### 4.2 对话流程

```
用户说话 → 语音识别 → AI处理 → 生成回复 + 情绪/动作
                                    ↓
                              语音合成(TTS) → 播放语音
                                    ↓
                              更新3D灵宠表情动作
```

### 4.3 语音配置

**语音参数**：
```javascript
const voiceConfig = {
  lang: 'zh-CN',
  rate: 0.9,      // 语速稍慢，适合老人
  pitch: 1.1,     // 音调稍高，更可爱
  volume: 1.0,    // 最大音量
};
```

**可用音色**：
| 音色ID | 描述 | 适用场景 |
|--------|------|---------|
| xiaoxiao | 温柔女声 | 默认 |
| xiaoyi | 活泼女声 | 灵宠回复 |
| yunyang | 成熟男声 | 子女端 |

### 4.4 对话功能

**快捷语音指令**：
| 指令 | 操作 |
|------|------|
| "岁岁/小爱" | 唤醒对话 |
| "吃药了" | 记录用药+灵宠开心 |
| "量血压" | 打开血压记录 |
| "今天怎么样" | 生成健康摘要 |
| "给XX打电话" | 触发家庭通话（需硬件） |

---

## 5. 技术架构

### 5.1 架构图

```
┌─────────────────────────────────────────────────────────┐
│                      用户端 (Mobile/Web)                 │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │  3D渲染层   │  │  语音层     │  │  UI层       │    │
│  │  R3F       │  │  TTS/STT   │  │  Next.js   │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
│  ┌─────────────────────────────────────────────────┐   │
│  │              状态管理层 (Zustand)                 │   │
│  └─────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                      API 层 (Next.js)                   │
├─────────────────────────────────────────────────────────┤
│  /api/chat      - AI对话 + 情绪分析                     │
│  /api/voice     - 语音处理（STT/TTS）                  │
│  /api/health    - 健康数据 CRUD                        │
│  /api/family    - 家庭圈管理                           │
│  /api/pet       - 灵宠状态管理                         │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                      数据层                              │
├─────────────────────────────────────────────────────────┤
│  SQLite (Prisma)  │  Redis (缓存)  │  文件存储         │
└─────────────────────────────────────────────────────────┘
```

### 5.2 技术栈

| 层级 | 技术选型 | 用途 |
|------|---------|------|
| 框架 | Next.js 15 (App Router) | 前后端一体 |
| 3D | React Three Fiber | 3D灵宠渲染 |
| 动画 | Framer Motion + R3F | 页面/3D动画 |
| 状态 | Zustand | 全局状态管理 |
| 语音 | Web Speech API + Azure TTS | 语音识别/合成 |
| AI | MiniMax API / OpenAI | 对话生成 |
| 图表 | Recharts / ECharts | 健康可视化 |
| 样式 | Tailwind CSS | UI样式 |
| ORM | Prisma 7 | 数据库操作 |
| 数据库 | SQLite / PostgreSQL | 数据持久化 |
| 部署 | Vercel | 一键部署 |

### 5.3 项目文件结构（V2.0）

```
suisui-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # 根布局+3D画布
│   │   ├── page.tsx                # 首页
│   │   ├── chat/page.tsx           # 语音对话
│   │   ├── health/page.tsx         # 健康仪表盘
│   │   ├── family/page.tsx         # 家庭圈
│   │   ├── settings/page.tsx       # 设置
│   │   └── api/
│   │       ├── chat/route.ts      # AI对话API
│   │       ├── voice/route.ts      # 语音处理API
│   │       └── health/route.ts     # 健康数据API
│   ├── components/
│   │   ├── pet/
│   │   │   ├── Pet3D.tsx          # 3D灵宠主组件
│   │   │   ├── PetModel.tsx       # 3D模型
│   │   │   ├── PetExpressions.tsx # 表情系统
│   │   │   ├── PetAnimations.tsx  # 动画控制器
│   │   │   └── PetStatus.tsx      # 状态条
│   │   ├── voice/
│   │   │   ├── VoiceInput.tsx     # 语音输入
│   │   │   ├── VoiceOutput.tsx    # 语音输出
│   │   │   └── SpeechButton.tsx   # 语音按钮
│   │   ├── health/
│   │   │   ├── HealthDashboard.tsx
│   │   │   ├── BpChart.tsx
│   │   │   └── MedCalendar.tsx
│   │   └── layout/
│   │       ├── BottomNav.tsx
│   │       ├── Confetti3D.tsx
│   │       └── Canvas3D.tsx
│   ├── lib/
│   │   ├── store.ts                # Zustand状态
│   │   ├── voice.ts               # 语音工具
│   │   ├── ai.ts                  # AI调用
│   │   └── prisma.ts
│   ├── hooks/
│   │   ├── useVoice.ts
│   │   ├── usePet.ts
│   │   └── useHealth.ts
│   └── types/
│       └── index.ts
├── public/
│   ├── models/                    # 3D模型文件
│   │   └── rabbit.glb
│   └── sounds/                    # 音效文件
│       ├── eat.mp3
│       └── happy.mp3
├── prisma/
│   └── schema.prisma
└── package.json
```

---

## 6. 功能模块

### 6.1 首页（灵宠互动）

**核心流程**：
```
打开APP → 3D灵宠亮相 → 状态检测
    ↓
    ├─ 饥饿值低 → 灵宠撒娇 → 喂药按钮 → 喂药动画 → Confetti
    ├─ 心情值低 → 灵宠低落 → 抚摸互动 → 心情恢复
    └─ 正常状态 → idle动画 → 等待交互
```

**UI布局**：
```
┌────────────────────────────┐
│  🔔 通知    岁岁    ⚙️ 设置  │  Header
├────────────────────────────┤
│                            │
│      [3D灵宠区域]          │  ~50% 屏幕
│      (可触摸交互)          │
│                            │
├────────────────────────────┤
│     [对话气泡显示区域]      │  动态
├────────────────────────────┤
│    💊 喂药 (条件显示)      │  动态
├────────────────────────────┤
│  ┌────┐ ┌────┐ ┌────┐    │
│  │🍎饥饿│ │⚡体力│ │💖心情│  │  状态条
│  └────┘ └────┘ └────┘    │
├────────────────────────────┤
│  📋 今日任务               │
│  ☐ 早上吃药              │
│  ☐ 散步30分钟            │
│  ☐ 测量血压              │
└────────────────────────────┘
```

### 6.2 语音对话页

**功能特性**：
- 语音输入+文字输入双模式
- AI自动生成回复
- TTS语音朗读+文字同步
- 3D灵宠表情动作联动
- 快捷操作按钮

**对话流程**：
```
┌────────────────────────────┐
│  ← 与岁岁对话        🐰在线 │
├────────────────────────────┤
│                            │
│    🐰 你好呀~爷爷！         │  灵宠消息
│    "爷爷今天怎么样呀~"      │  文字+语音
│                            │
│    今天血压有点高...        │  用户消息
│                            │
│    🐰 呀...爷爷要           │  灵宠消息
│    好好休息哦~               │
│    *跳跃动画*               │  3D联动
│                            │
├────────────────────────────┤
│ [测血压] [吃药] [步数]     │  快捷按钮
├────────────────────────────┤
│ 🎤 ┌─────────────┐   ➤     │
│    │ 输入消息...  │         │
└────────────────────────────┘
```

### 6.3 健康仪表盘

**展示内容**：
- 健康评分圆环（0-100分）
- 7天血压趋势图
- 用药日历（热力图）
- 今日健康摘要
- AI健康建议

### 6.4 家庭圈

**功能**：
- 创建/加入家庭圈
- 邀请码分享
- 家庭成员健康状态
- 动态消息流
- 远程关怀消息

---

## 7. 数据模型

### Prisma Schema (V2.0)

```prisma
model User {
  id            String    @id @default(cuid())
  phone         String    @unique
  name          String
  role          String    @default("parent")  // parent/child
  petName       String    @default("岁岁")
  
  // 灵宠状态
  petHunger    Int       @default(50)
  petEnergy    Int       @default(60)
  petMood      Int       @default(70)
  
  familyCircleId String?
  familyCircle   FamilyCircle? @relation(fields: [familyCircleId], references: [id])
  
  healthRecords  HealthRecord[]
  chatMessages   ChatMessage[]
  medications    Medication[]
  notifications  Notification[]
  
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model FamilyCircle {
  id          String   @id @default(cuid())
  name        String
  inviteCode  String   @unique
  members     User[]
  activities  Activity[]
  
  createdAt   DateTime @default(now())
}

model Activity {
  id            String        @id @default(cuid())
  familyCircleId String
  familyCircle  FamilyCircle  @relation(fields: [familyCircleId], references: [id])
  type          String        // medication/exercise/bp_check
  userId       String
  description  String
  createdAt    DateTime      @default(now())
}

model HealthRecord {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  type        String   // bp/heartrate/steps/medication
  value       String   // JSON: {sys: 120, dia: 80}
  note        String?
  recordedAt  DateTime @default(now())
}

model ChatMessage {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  role        String   // user/assistant
  content     String
  emotion     String?  // happy/worried/sleepy/hungry/excited/neutral
  action      String?  // jump/shake/yawn/eat/wave/idle
  createdAt   DateTime @default(now())
}

model Medication {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  name      String
  time      String   // "07:30"
  dosage    String   // "1片"
  enabled   Boolean  @default(true)
  createdAt DateTime @default(now())
}

model Notification {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  title       String
  content     String
  type        String   // info/warning/success
  read        Boolean  @default(false)
  createdAt   DateTime @default(now())
}
```

---

## 8. API接口设计

### 已实现

| 端点 | 方法 | 描述 | 状态 |
|------|------|------|------|
| /api/chat | POST | AI对话 | ✅ |

### V2.0 新增接口

| 端点 | 方法 | 描述 |
|------|------|------|
| /api/voice/stt | POST | 语音转文字 |
| /api/voice/tts | POST | 文字转语音 |
| /api/health | GET/POST | 健康数据CRUD |
| /api/health/summary | GET | 健康摘要 |
| /api/health/report | GET | AI健康报告 |
| /api/family/create | POST | 创建家庭圈 |
| /api/family/join | POST | 加入家庭圈 |
| /api/family/members | GET | 家庭成员列表 |
| /api/family/activities | GET | 家庭动态 |
| /api/family/message | POST | 发送关怀消息 |
| /api/pet/status | GET/POST | 灵宠状态 |
| /api/medication/take | POST | 记录服药 |

---

## 9. 实施路线图

### Phase 1: MVP增强（1-2周）

| 任务 | 时间 | 状态 |
|------|------|------|
| 3D灵宠基础形象 | 3天 | 🔧 待实现 |
| 3D灵宠状态动画 | 2天 | 🔧 待实现 |
| 触摸交互 | 1天 | 🔧 待实现 |
| TTS语音输出 | 2天 | 🔧 待实现 |
| 语音输入优化 | 1天 | 🔧 待实现 |
| 整合测试 | 1天 | 🔧 待实现 |

### Phase 2: 功能完善（2-4周）

| 任务 | 时间 | 优先级 |
|------|------|--------|
| 语音快捷指令 | 1周 | P1 |
| 健康数据持久化 | 1周 | P1 |
| 家庭圈功能增强 | 1周 | P1 |
| AI健康报告 | 1周 | P2 |
| 性能优化 | 1周 | P1 |

### Phase 3: 高级功能（1-2月）

| 任务 | 时间 | 优先级 |
|------|------|--------|
| 方言TTS | 2周 | P2 |
| 硬件集成(NFC/蓝牙) | 2周 | P2 |
| 紧急通知系统 | 1周 | P2 |
| 子女端App | 2周 | P2 |

---

## 10. 待实现功能清单

### P0 - 必须实现

- [ ] 3D灵宠形象（React Three Fiber）
- [ ] 3D灵宠状态动画（idle/happy/hungry/eating/sleeping）
- [ ] 3D灵宠触摸交互
- [ ] TTS语音输出（灵宠朗读）
- [ ] 语音输入（Web Speech API）
- [ ] 对话页灵宠联动
- [ ] 项目编译通过

### P1 - 应该实现

- [ ] 语音快捷指令
- [ ] 3D粒子特效（Confetti 3D版）
- [ ] 语音音色选择
- [ ] 健康数据持久化（Prisma）
- [ ] 家庭圈API完善
- [ ] 性能优化（3D渲染）
- [ ] 暗色模式

### P2 - 可以增强

- [ ] 方言支持（四川话/粤语）
- [ ] 高级3D特效（光影/后处理）
- [ ] AI健康报告生成
- [ ] 物理模拟增强
- [ ] PWA支持
- [ ] 子女端应用

---

## 技术风险与缓冲方案

| 风险 | 概率 | 缓冲方案 |
|------|------|---------|
| 3D性能问题 | 中 | LOD分级+降级方案 |
| 语音识别不准 | 中 | 文字输入备用 |
| TTS延迟高 | 低 | 本地缓存+预加载 |
| 3D模型加载慢 | 中 | 模型压缩+CDN |
| 浏览器兼容性 | 中 | 检测+优雅降级 |

---

## 附录：安装与运行

### 前置要求

```bash
Node.js 18+
npm 9+
```

### 安装步骤

```bash
# 克隆项目
git clone <repo-url>
cd suisui-app

# 安装依赖
npm install

# 安装3D相关依赖
npm install three @react-three/fiber @react-three/drei

# 配置环境变量
cp .env.example .env
# 编辑 .env 填入 API Key

# 运行开发服务器
npm run dev
```

### 环境变量

```env
# 数据库
DATABASE_URL="file:./dev.db"

# AI API (至少需要一个)
OPENAI_API_KEY="sk-..."
MINIMAX_API_KEY="..."

# 语音API (可选)
AZURE_SPEECH_KEY=""
AZURE_SPEECH_REGION=""
```

---

**文档审核：** 产品团队  
**审核日期：** 2026年2月14日
