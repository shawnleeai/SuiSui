# 产品需求文档 (PRD) - 岁岁 (SuiSui) V8.0

## 数字灵宠家庭关怀系统 - 优化版

---

## 文档概述

**产品名称：** 岁岁 (SuiSui) - 数字灵宠家庭关怀系统
**文档版本：** v8.0 (优化版)
**创建日期：** 2026年2月26日
**文档状态：** 正式版

---

## 1. 产品概述

### 1.1 产品愿景

将生硬的健康管理转化为有温度的情感陪伴，通过可爱的3D虚拟灵宠建立家庭关怀网络，让每位家庭成员都能在平等的情感连接中实现健康管理与亲情互动。

### 1.2 产品定位

**SuiSui V8.0** 是一款面向全年龄段用户的数字灵宠家庭关怀系统，通过**3D可爱萌宠**、**语音对话**、智能化的健康管理功能和多层次的家庭关系网络，构建从个人健康到家庭关怀的完整生态系统。

### 1.3 核心价值主张

| 价值 | 描述 |
|------|------|
| **反向关怀** | 老人不是被监控者，而是灵宠的"照顾者"——喂药即喂宠 |
| **情感驱动** | 通过3D萌宠撒娇、状态变化等情感化设计驱动健康行为 |
| **自然交互** | 语音对话+3D动画，实现零学习成本的自然交互 |
| **家庭连接** | 子女远程可见父母健康状态，降低缺位焦虑 |
| **沉浸体验** | 可爱的3D形象带来更真实的情感陪伴体验 |

### 1.4 目标用户

| 用户角色 | 典型画像 | 核心痛点 |
|---------|---------|---------|
| 老年用户 | 张奶奶，68岁，独居，高血压 | 忘记吃药、孤独感、不想麻烦孩子、视力下降 |
| 子女用户 | 王女士，42岁，父母在老家 | 焦虑但无力，信息不对称、缺乏关怀渠道 |
| 儿童用户 | 小明，10岁，爷爷奶奶照顾 | 想和长辈互动但缺乏渠道 |

---

## 2. 功能架构

### 2.1 核心功能模块

```
┌─────────────────────────────────────────────────────────────┐
│                      SuiSui V8.0                          │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │  3D萌宠     │  │  语音对话   │  │  健康管理   │    │
│  │   系统      │  │    系统    │  │    系统    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   家庭圈    │  │  用药提醒   │  │   设置中心  │    │
│  │    系统    │  │    系统    │  │             │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. 3D灵宠系统

### 3.1 灵宠类型（全新设计）

| 类型 | 名称 | 颜色 | 特点 | 形象描述 |
|------|------|------|------|---------|
| 🐱 | 奶牛猫 | 白底黑斑 | 活泼调皮 | 圆脸大眼，耳朵尖尖，尾巴蓬松 |
| 🐻 | 蜜糖熊 | 奶油色 | 温暖憨厚 | 圆滚滚身体，小短手，爱心鼻子 |
| 🐶 | 柴柴 | 橙黄色 | 忠诚热情 | 三角耳，卷尾巴，笑眯眯 |
| 🦊 | 狐狸 | 珊瑚橙 | 聪明伶俐 | 尖耳朵，蓬松大尾巴，白胸脯 |
| 🐼 | 团子 | 黑白配色 | 憨态可掬 | 圆滚滚，黑眼圈，抱竹子 |

**注意：** 已移除兔子形象，替换为更受欢迎的团子（熊猫）形象

### 3.2 状态系统

| 状态 | 触发条件 | 动画表现 | 表情 |
|------|---------|---------|------|
| idle | 默认状态 | 轻微呼吸、眨眼、尾巴摇摆 | 微笑 |
| happy | 喂药/完成任务 | 跳跃、旋转、发光 | 大笑+星星眼 |
| hungry | 饥饿值<30 | 肚子咕咕叫、摇尾巴 | 泪汪汪 |
| eating | 喂药过程中 | 咀嚼动画、满足表情 | 眯眯眼 |
| sleeping | 晚间模式 | 打哈欠、闭眼、呼吸平稳 | 睡脸 |
| shy | 被抚摸 | 低头、捂脸、脸红 | 害羞 |
| excited | 收到消息 | 蹦跳、转圈 | 开心 |

### 3.3 交互功能

- **触摸交互**：点击灵宠产生互动反馈，心情+5
- **视角控制**：拖动旋转查看，支持自动回正
- **状态联动**：对话、喂药等操作实时影响灵宠状态
- **粒子特效**：开心时周围闪烁星星和爱心

### 3.4 3D模型技术规范

```typescript
// 灵宠配置接口
interface PetConfig {
  name: string;           // 名称
  bodyColor: string;      // 主体颜色
  accentColor: string;    // 点缀颜色
  eyeColor: string;       // 眼睛颜色
  sparkColor: string;     // 特效颜色
  bodyScale: number;      // 身体比例
  earType: 'pointed' | 'round' | 'floppy';  // 耳朵类型
  tailType: 'bushy' | 'long' | 'short';     // 尾巴类型
}
```

---

## 4. 语音对话系统

### 4.1 语音输入

- **技术**：Web Speech API
- **语言**：中文（普通话）
- **功能**：实时语音识别，长按录音
- **超时**：最长10秒录音

### 4.2 语音输出 (TTS)

- **技术**：Web Speech API (speechSynthesis)
- **语速**：0.9（适合老人）
- **音调**：1.1（更可爱）
- **音量**：0.8

### 4.3 对话功能

- 实时文字显示
- 语音同步播报
- 快捷操作按钮
- AI智能回复（支持OpenAI/MiniMax）

### 4.4 快捷指令

| 指令 | 操作 | 响应 |
|------|------|------|
| "测血压" | 打开血压记录页面 | 导航到健康页 |
| "吃药了" | 记录用药+灵宠开心 | 灵宠跳跃动画 |
| "今天怎么样" | 生成健康摘要 | 语音播报摘要 |
| "散步" | 记录运动步数 | 弹出步数输入 |
| "晚安" | 灵宠睡觉 | 播放晚安动画 |
| "你好" | 问候互动 | 灵宠挥手 |

---

## 5. 健康管理系统

### 5.1 功能模块

| 功能 | 描述 | 数据类型 |
|------|------|---------|
| 健康评分 | 0-100分智能评分 | 综合评估 |
| 血压记录 | 手动录入+趋势图表 | 收缩压/舒张压 |
| 用药提醒 | 定时提醒+灵宠催促 | 药品名/时间 |
| 用药日历 | 历史记录可视化 | 日期/状态 |
| 健康报告 | AI生成的周报 | 文本报告 |

### 5.2 数据展示

- 7天血压趋势图（Recharts折线图）
- 用药完成率环形图
- 步数统计柱状图
- 心率监测实时显示

### 5.3 健康评分算法

```typescript
function calculateHealthScore(data: HealthData): number {
  let score = 100;

  // 血压评分（权重30%）
  if (data.bpSys > 140 || data.bpDia > 90) score -= 15;
  else if (data.bpSys > 130 || data.bpDia > 85) score -= 5;

  // 用药评分（权重30%）
  const medRate = data.medTaken / data.medTotal;
  score -= (1 - medRate) * 30;

  // 运动评分（权重20%）
  if (data.steps < 3000) score -= 15;
  else if (data.steps < 5000) score -= 5;

  // 心率评分（权重20%）
  if (data.heartRate > 100 || data.heartRate < 60) score -= 10;

  return Math.max(0, Math.min(100, score));
}
```

---

## 6. 家庭圈系统

### 6.1 功能

- 创建/加入家庭圈
- 6位邀请码（字母数字混合）
- 家庭成员健康状态共享
- 动态消息流
- 关怀提醒推送

### 6.2 成员角色

| 角色 | 权限 | 描述 |
|------|------|------|
| 创建者 | 全部权限 | 管理家庭圈设置 |
| 长辈 | 数据共享 | 健康数据被查看 |
| 子女 | 查看数据 | 可查看长辈健康状态 |

### 6.3 通知类型

| 类型 | 触发条件 | 推送方式 |
|------|---------|---------|
| 用药提醒 | 定时触发 | 灵宠催促+推送 |
| 健康异常 | 数据超阈值 | 紧急通知 |
| 家庭动态 | 成员操作 | 消息流 |
| 任务完成 | 完成任务 | 庆祝动画 |

---

## 7. 技术架构

### 7.1 技术栈

| 层级 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 前端框架 | Next.js | 16.x | React全栈框架 |
| 3D渲染 | React Three Fiber | 9.x | Three.js React封装 |
| 3D工具 | @react-three/drei | 10.x | 3D辅助组件 |
| 动画 | Framer Motion | 12.x | 物理动画库 |
| 状态管理 | Zustand | 5.x | 轻量状态管理 |
| 样式 | Tailwind CSS | 4.x | 原子化CSS |
| 图表 | Recharts | 3.x | 数据可视化 |
| 语音 | Web Speech API | - | 浏览器原生 |
| AI对话 | OpenAI API | - | GPT模型 |
| 数据库 | SQLite + Prisma | 7.x | ORM数据库 |

### 7.2 项目结构

```
suisui-app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # 首页
│   │   ├── chat/page.tsx       # 对话页
│   │   ├── health/page.tsx     # 健康页
│   │   ├── family/page.tsx     # 家庭页
│   │   ├── settings/page.tsx   # 设置页
│   │   ├── layout.tsx          # 根布局
│   │   ├── globals.css         # 全局样式
│   │   └── api/                # API路由
│   │       ├── chat/route.ts   # AI对话
│   │       ├── health/route.ts # 健康数据
│   │       └── family/route.ts # 家庭圈
│   ├── components/
│   │   ├── pet/
│   │   │   ├── Pet3D.tsx       # 3D灵宠渲染
│   │   │   ├── PetCharacter.tsx # 灵宠角色
│   │   │   └── PetStatus.tsx   # 状态条
│   │   ├── voice/
│   │   │   ├── VoiceInput.tsx  # 语音输入
│   │   │   └── VoiceOutput.tsx # 语音输出
│   │   ├── layout/
│   │   │   ├── BottomNav.tsx   # 底部导航
│   │   │   ├── PageTransition.tsx
│   │   │   └── SplashScreen.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── Modal.tsx
│   └── lib/
│       ├── store.ts            # Zustand状态
│       ├── voice.ts            # TTS引擎
│       ├── types.ts            # 类型定义
│       ├── api-client.ts       # API客户端
│       ├── validation.ts       # 输入验证
│       └── prisma.ts           # 数据库客户端
├── prisma/
│   └── schema.prisma           # 数据库模型
├── public/
│   ├── manifest.json           # PWA配置
│   ├── sw.js                   # Service Worker
│   └── icons/                  # PWA图标
├── .env.example                # 环境变量模板
├── package.json
├── tsconfig.json
└── next.config.ts
```

### 7.3 数据流架构

```
用户交互 → Zustand Store → React组件更新
    ↓
API调用 → Prisma ORM → SQLite数据库
    ↓
响应处理 → 状态更新 → UI渲染
```

---

## 8. 页面设计规范

### 8.1 首页

```
┌────────────────────────────┐
│  🔔通知    {灵宠名}   ⚙️设置│
├────────────────────────────┤
│                            │
│      [3D灵宠展示区]        │  ~45%屏幕
│      (可触摸交互)          │
│      (粒子特效背景)        │
│                            │
├────────────────────────────┤
│     💬 "{灵宠对话气泡}"     │
├────────────────────────────┤
│      💊 喂药 (条件显示)    │
├────────────────────────────┤
│  ┌────┐ ┌────┐ ┌────┐   │
│  │🍎饥│ │⚡体│ │💖心│    │  状态条
│  └────┘ └────┘ └────┘    │
├────────────────────────────┤
│  📋 今日任务               │
│  ☐ 早上吃药              │
│  ☐ 散步30分钟            │
│  ☐ 测量血压              │
├────────────────────────────┤
│  💊 今日健康摘要           │
│  血压 128/82 · 已服药2次   │
└────────────────────────────┘
```

### 8.2 设计规范

| 元素 | 规范 |
|------|------|
| 主色调 | #FF9F40 (温暖橙) |
| 辅助色 | #7FD8BE (清新绿) |
| 强调色 | #6C9BCF (信任蓝) |
| 警告色 | #FF6B6B (关怀红) |
| 圆角 | 16px-24px |
| 字体 | Noto Sans SC, -apple-system |
| 最大宽度 | 430px (移动端优先) |
| 动画时长 | 200-400ms |

---

## 9. 数据模型

### 9.1 Prisma Schema

```prisma
model User {
  id             String   @id @default(cuid())
  phone          String   @unique
  name           String
  avatar         String?
  petName        String   @default("岁岁")
  petType        String   @default("cat")
  petHunger      Int      @default(50)
  petEnergy      Int      @default(50)
  petMood        Int      @default(70)
  familyCircleId String?
  familyCircle   FamilyCircle? @relation(fields: [familyCircleId], references: [id])
  role           String   @default("member")
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  healthRecords HealthRecord[]
  chatMessages  ChatMessage[]
  medications   Medication[]
  notifications Notification[]

  @@index([familyCircleId])
}

model FamilyCircle {
  id         String   @id @default(cuid())
  name       String
  inviteCode String   @unique
  createdAt  DateTime @default(now())
  members    User[]

  @@index([inviteCode])
}

model HealthRecord {
  id         String   @id @default(cuid())
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  type       String   // bp, heart_rate, steps, weight
  value      String   // JSON格式
  recordedAt DateTime @default(now())

  @@index([userId])
  @@index([recordedAt])
}

model ChatMessage {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  role      String   // user, assistant
  content   String   @db.Text
  emotion   String?
  createdAt DateTime @default(now())

  @@index([userId])
}

model Medication {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  name      String
  time      String   // HH:MM
  dosage    String?
  enabled   Boolean  @default(true)
  createdAt DateTime @default(now())

  @@index([userId, time])
}

model Notification {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  title     String
  content   String   @db.Text
  type      String   // info, warning, success
  read      Boolean  @default(false)
  createdAt DateTime @default(now())

  @@index([userId, read])
}
```

---

## 10. API 接口规范

### 10.1 已实现接口

| 端点 | 方法 | 描述 | 请求体 | 响应 |
|------|------|------|--------|------|
| /api/chat | POST | AI对话 | `{message, history}` | `{text, emotion, action}` |

### 10.2 待实现接口

| 端点 | 方法 | 描述 | 请求体 | 响应 |
|------|------|------|--------|------|
| /api/health | GET | 获取健康数据 | - | `{records, summary}` |
| /api/health | POST | 记录健康数据 | `{type, value}` | `{success, record}` |
| /api/family | GET | 获取家庭圈信息 | - | `{circle, members}` |
| /api/family/create | POST | 创建家庭圈 | `{name}` | `{circle, inviteCode}` |
| /api/family/join | POST | 加入家庭圈 | `{inviteCode}` | `{success, circle}` |
| /api/notifications | GET | 获取通知列表 | - | `{notifications}` |
| /api/notifications/read | POST | 标记已读 | `{id}` | `{success}` |

### 10.3 请求/响应示例

```typescript
// POST /api/chat
// Request
{
  "message": "我今天血压有点高",
  "history": [
    { "role": "user", "content": "你好" },
    { "role": "assistant", "content": "你好呀~" }
  ]
}

// Response
{
  "text": "爷爷要注意休息哦~要不要记录一下血压数据呢？",
  "emotion": "worried",
  "action": "suggest_record_bp"
}
```

---

## 11. 部署方案

### 11.1 开发环境

```bash
# 1. 克隆项目
git clone https://github.com/your-username/suisui-app.git
cd suisui-app

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env
# 编辑 .env 文件，填入必要的API密钥

# 4. 初始化数据库
npx prisma generate
npx prisma db push

# 5. 启动开发服务器
npm run dev
```

### 11.2 生产环境

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

### 11.3 环境变量说明

| 变量名 | 必填 | 说明 |
|--------|------|------|
| DATABASE_URL | 是 | SQLite数据库路径 |
| OPENAI_API_KEY | 否 | OpenAI API密钥（AI对话） |
| OPENAI_BASE_URL | 否 | OpenAI API基础URL（可选） |
| OPENAI_MODEL | 否 | 使用的模型（默认gpt-3.5-turbo） |

### 11.4 部署平台推荐

| 平台 | 特点 | 推荐度 |
|------|------|--------|
| Vercel | Next.js原生支持，免费额度充足 | ⭐⭐⭐⭐⭐ |
| Railway | 支持持久化数据库，部署简单 | ⭐⭐⭐⭐ |
| 自托管 | 完全控制，需要服务器 | ⭐⭐⭐ |

---

## 12. 安全与隐私

### 12.1 数据安全

- 所有敏感数据仅存储在本地SQLite数据库
- API密钥通过环境变量配置，不提交到代码库
- 用户数据不传输到第三方服务器（除AI对话外）

### 12.2 隐私保护

- 不收集用户个人身份信息
- 健康数据仅存储在用户设备本地
- 家庭圈数据采用端到端加密（计划中）

### 12.3 代码安全

- 所有用户输入经过XSS过滤
- API接口实施请求频率限制
- 敏感操作需要二次确认

---

## 13. 实施计划

### Phase 1: 基础优化（本周）

- [x] 3D灵宠系统（5种形象）
- [x] 基础对话功能
- [x] 健康数据展示
- [ ] 优化3D模型细节
- [ ] 完善动画效果

### Phase 2: 功能增强（下周）

- [ ] 完善所有API接口
- [ ] 数据持久化优化
- [ ] PWA离线支持
- [ ] 性能优化

### Phase 3: 体验优化（两周后）

- [ ] 暗色模式完善
- [ ] 多语言支持
- [ ] 无障碍访问
- [ ] 用户测试反馈

---

## 14. 验收标准

### 14.1 功能验收

- [x] 3D灵宠正常渲染
- [x] 5种灵宠可切换
- [x] 灵宠状态动画流畅
- [x] 页面导航正常
- [x] 对话功能正常
- [ ] 所有API接口正常
- [ ] 数据持久化正常

### 14.2 视觉验收

- [x] 移动端适配 (max-width: 430px)
- [x] 动画流畅 (60fps)
- [x] 颜色系统统一
- [x] 响应式布局
- [x] 暗色模式支持

### 14.3 性能验收

- [ ] 首屏加载 < 3秒
- [ ] 3D渲染稳定 60fps
- [ ] 内存占用 < 200MB
- [ ] 无内存泄漏

---

## 15. 后续规划

| 版本 | 时间 | 功能 |
|------|------|------|
| V8.1 | 1周 | API完善、性能优化 |
| V8.2 | 2周 | PWA增强、离线支持 |
| V9.0 | 1月 | 硬件集成(蓝牙血压计) |
| V10.0 | 2月 | 多语言、国际化 |

---

**文档审核：** 产品团队
**审核日期：** 2026年2月26日
