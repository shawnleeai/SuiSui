# 产品需求文档 (PRD) - 岁岁 (SuiSui)

## 文档概述

**产品名称：** 岁岁 (SuiSui) - 数字灵宠家庭关怀系统  
**文档版本：** v5.0 (黑客松MVP实施版)  
**创建日期：** 2026年2月9日  
**负责人：** 产品团队  
**文档状态：** 黑客松执行版

---

## 文档修订历史

| 版本 | 日期 | 修订人 | 修订说明 |
|------|------|--------|----------|
| v5.0 | 2026-02-09 | 产品团队 | 黑客松MVP实施版，精简为24小时可执行方案，采用SVG动画灵宠+Next.js全栈架构 |
| v4.2 | 2026-02-08 | 产品团队 | 整合v3.0和v4.1版本，完善功能需求与非功能需求 |

---

## 目录

1. [产品概述](#1-产品概述)
2. [黑客松MVP规格](#2-黑客松mvp规格)
3. [核心演示脚本](#3-核心演示脚本)
4. [MVP功能需求](#4-mvp功能需求)
5. [技术架构（MVP版）](#5-技术架构mvp版)
6. [页面设计方案](#6-页面设计方案)
7. [交互动效规范](#7-交互动效规范)
8. [数据模型](#8-数据模型)
9. [API接口设计](#9-api接口设计)
10. [AI对话系统设计](#10-ai对话系统设计)
11. [24小时实施时间线](#11-24小时实施时间线)
12. [当前实现状态](#12-当前实现状态)
13. [待完成工作](#13-待完成工作)
14. [技术风险与缓冲方案](#14-技术风险与缓冲方案)
15. [后续迭代路线图](#15-后续迭代路线图)
16. [市场与商业模式](#16-市场与商业模式)

---

## 1. 产品概述

### 1.1 产品愿景

将生硬的健康管理转化为有温度的情感陪伴，通过数字灵宠建立家庭关怀网络，让每位家庭成员都能在平等的情感连接中实现健康管理与亲情互动。

### 1.2 产品定位

岁岁是一款面向全年龄段用户的数字灵宠家庭关怀系统，通过可爱的虚拟灵宠形象、智能化的健康管理功能和多层次的家庭关系网络，构建从个人健康到家庭关怀的完整生态系统。

### 1.3 核心价值主张

- **反向关怀**：老人不是被监控者，而是灵宠的"照顾者"——喂药即喂宠
- **情感驱动**：通过灵宠撒娇、状态变化等情感化设计驱动健康行为
- **家庭连接**：子女远程可见父母健康状态，降低缺位焦虑
- **零学习成本**：语音优先交互，核心功能一屏呈现

### 1.4 目标用户

| 用户角色 | 典型画像 | 核心痛点 |
|---------|---------|---------|
| 老年用户 | 张奶奶，68岁，独居，高血压 | 忘记吃药、孤独感、不想麻烦孩子 |
| 子女用户 | 王女士，42岁，父母在老家 | 焦虑但无力、信息不对称 |
| 儿童用户 | 小明，10岁，爷爷奶奶照顾 | 想和长辈互动但缺乏渠道 |

---

## 2. 黑客松MVP规格

### 2.1 MVP核心策略：一条主线，两个亮点

**核心演示主线**：
```
打开应用 -> SVG灵宠问好 -> 灵宠撒娇要吃药 -> 用户喂药 -> 灵宠满足+Confetti庆祝
    -> 数据记录 -> 子女端收到通知 -> 查看健康仪表盘 -> AI语音对话
```

**两个视觉亮点**：
1. **SVG动画灵宠**：5种表情状态（开心/饥饿/进食/兴奋/睡觉），触摸反馈，Framer Motion驱动的流畅动画
2. **健康数据可视化仪表盘**：Recharts图表 + 动画评分圆环 + 用药日历热力图

### 2.2 MVP功能边界

#### 已完成功能 (Done)

| 功能 | 实现方式 | 文件位置 |
|------|---------|---------|
| SVG动画灵宠 | SVG + Framer Motion，5种表情，触摸反馈 | `components/pet/PetCharacter.tsx` |
| 灵宠状态系统 | Zustand全局状态，饥饿/体力/心情三维 | `lib/store.ts` |
| 状态条组件 | 渐变进度条，动画过渡 | `components/pet/PetStatus.tsx` |
| 今日任务系统 | 三个任务，完成奖励灵宠状态 | `app/page.tsx` |
| 喂药流程 | 饥饿触发 -> 喂药按钮 -> 进食动画 -> 满足 | `app/page.tsx` + `lib/store.ts` |
| AI对话页 | 气泡式UI，OpenAI API + 智能fallback | `app/chat/page.tsx` + `app/api/chat/route.ts` |
| 语音输入 | Web Speech API，中文识别 | `app/chat/page.tsx` |
| 健康仪表盘 | 评分圆环 + 血压折线图 + 用药日历 + 摘要 | `app/health/page.tsx` |
| 家庭圈 | 成员卡片 + 邀请码 + 动态流 + 邀请/加入弹窗 | `app/family/page.tsx` |
| 设置页 | 个人信息 + 灵宠设置 + 用药提醒 + 演示控制 | `app/settings/page.tsx` |
| 底部导航 | 5标签导航，高亮指示，未读徽标 | `components/layout/BottomNav.tsx` |
| Confetti特效 | 任务完成/喂药成功时的撒花动画 | `components/layout/Confetti.tsx` |
| 通知系统 | 端内通知，Zustand管理 | `lib/store.ts` |
| 数据库Schema | Prisma + SQLite，6张核心表 | `prisma/schema.prisma` |

#### 明确不做（24h内）

- 硬件集成（NFC药盒、蓝牙设备、智能玩具）
- 3D Unity/Unreal渲染（已改用SVG动画方案）
- 表情识别、语音特征分析、疾病风险模型
- 方言语音识别（仅用标准普通话Web Speech API）
- 微服务架构、多数据库
- 真实支付、真实推送通知
- 社交排行榜、灵宠社区
- 内容娱乐（新闻、天气、音乐）
- 多灵宠形象选择

---

## 3. 核心演示脚本（5分钟）

### 第1分钟：产品介绍 + 灵宠亮相
- 展示问题场景："中国1.18亿空巢老人，75%慢病患者用药依从性不足50%"
- 打开应用，灵宠"岁岁"在屏幕上摇晃着打招呼
- 点击灵宠头部，展示触摸反馈动画

### 第2分钟：核心链路演示 - 用药提醒
- 在设置页点击"触发用药提醒"按钮
- 回到首页，灵宠变成泪汪汪的饥饿状态，状态条脉冲闪烁
- 灵宠说："爷爷，我好饿呀~该吃药了嘛~"
- 点击"喂药"按钮 -> 进食动画 -> 灵宠跳跃 -> Confetti撒花庆祝
- 状态条平滑上升

### 第3分钟：AI对话 + 健康关怀
- 进入对话页，点击语音按钮，说："岁岁，我今天血压多少？"
- 灵宠用撒娇语气回复
- 切换到健康仪表盘，展示精美的评分圆环和图表

### 第4分钟：家庭圈联动
- 切换到家庭圈页面
- 展示成员卡片列表，不同健康状态的边框颜色
- 展示"张爷爷已服药"的动态记录
- 点击邀请按钮，展示邀请码弹窗

### 第5分钟：愿景展望
- 展示产品路线图（硬件化、社交化、医疗化）
- 商业模式概述
- 团队介绍

---

## 4. MVP功能需求

### 4.1 数字灵宠系统（已实现）

**灵宠形象**：SVG手绘风格兔子，颜色为温暖的杏色系(#FFE4C4)，有长耳朵、腮红、大眼睛。

**灵宠状态系统**：
| 状态维度 | 触发条件 | 灵宠表现 | 恢复方式 |
|---------|---------|---------|---------|
| 饥饿值(0-100) | 到达服药时间/演示触发降低 | <30%: 撒娇+泪眼+身体摇晃 | 点击"喂药"按钮 |
| 体力值(0-100) | 自然降低 | <30%: 打哈欠 | 完成运动任务 |
| 心情值(0-100) | 无交互时缓慢降低 | <30%: 低落蹲坐 | 触摸互动/对话 |

**动画状态**：
| 状态 | CSS动画类 | 表情 | 触发条件 |
|------|----------|------|---------|
| idle | animate-breathe | 微笑+腮红+圆眼 | 默认 |
| hungry | animate-wiggle | 泪眼+扁嘴+泪滴下落 | hunger < 30 |
| eating | - | 眯眯眼+张嘴咀嚼 | 喂药后1.5s |
| happy | animate-bounce-pet | 星星眼+大笑+挥手 | 喂药后/任务完成 |
| sleeping | animate-breathe | 闭眼+ZZZ浮动 | 晚间模式 |

**触摸反馈**：点击灵宠 -> 心情+5 -> happy状态2秒 -> 说"嘿嘿~被摸头好开心呀！"

### 4.2 AI对话系统（已实现）

- **对话UI**：iMessage风格气泡，灵宠头像🐰在左侧
- **AI后端**：OpenAI GPT-4o-mini API，带角色化System Prompt
- **Fallback**：无API Key时，基于关键词匹配的智能回复（吃药/血压/步数/问好/晚安等场景）
- **语音输入**：Web Speech API，中文识别，长按录音
- **快捷操作**：底部三个按钮——测血压、吃药了、今日步数
- **回复格式**：JSON `{text, emotion, action}` 联动灵宠动画

### 4.3 用药提醒系统（已实现）

**演示流程**：
1. 设置页点击"触发用药提醒" -> hunger降至15
2. 首页自动检测hunger<30 -> 切换hungry状态 + 对话气泡
3. 显示脉冲发光的"喂药"按钮
4. 点击喂药 -> eating状态1.5s -> happy状态+Confetti -> hunger+35/mood+10
5. 自动添加通知："张爷爷已按时服用降压药"
6. 3秒后回到idle

### 4.4 健康仪表盘（已实现）

- **评分圆环**：SVG动画从0填充到目标值，数字滚动，颜色根据分数变化
- **血压折线图**：Recharts，7天数据，收缩压(橙)+舒张压(蓝)，红色警戒线140
- **用药日历**：网格布局，✅已服药(绿)/❌未服药(红)，今日高亮环
- **今日摘要**：4格卡片（血压/服药/心率/步数），带状态标识
- **数据录入**：底部弹出Modal，输入收缩压/舒张压

### 4.5 家庭圈（已实现）

- **成员卡片**：头像+名字+角色+灵宠名+健康摘要，左边框颜色标识健康状态
- **邀请码**：顶部横幅展示6位码"AB12CD"，可复制
- **邀请弹窗**：居中Modal，大号邀请码，一键复制
- **加入弹窗**：底部Sheet，输入框+加入按钮
- **动态流**：时间线式展示最近家庭成员活动

### 4.6 设置页（已实现）

- **个人信息**：姓名/手机/身份
- **灵宠设置**：灵宠名称
- **用药提醒**：药物列表+开关Toggle
- **演示控制**：触发饥饿 / 重置状态（黑客松专用）
- **关于**：版本信息

---

## 5. 技术架构（MVP版）

### 5.1 架构概述

**核心原则**：单体全栈，零运维，开发即部署。

```
用户浏览器 (移动端适配，max-width: 430px)
    │
    ├── Next.js 前端
    │   ├── SVG动画灵宠 (Framer Motion驱动)
    │   ├── AI对话界面 (气泡式)
    │   ├── 健康仪表盘 (Recharts图表)
    │   ├── 家庭圈管理
    │   └── Zustand全局状态管理
    │
    └── Next.js API Routes (后端)
        ├── /api/chat → OpenAI GPT-4o-mini / 智能Fallback
        └── Prisma ORM → SQLite数据库
```

### 5.2 技术栈

| 层级 | 技术选型 | 用途 |
|------|---------|------|
| 框架 | Next.js 14 (App Router) | 前后端一体 |
| UI样式 | Tailwind CSS | 原子化CSS |
| 动效 | Framer Motion | 页面动画+灵宠动画 |
| 灵宠 | SVG + CSS Keyframes + Framer Motion | 5种状态动画 |
| 图表 | Recharts | 健康数据可视化 |
| 状态管理 | Zustand | 灵宠状态/任务/通知 |
| 语音 | Web Speech API | 浏览器原生语音识别 |
| AI | OpenAI GPT-4o-mini API | 角色化对话 |
| ORM | Prisma 7 | TypeScript类型安全 |
| 数据库 | SQLite | 嵌入式零配置 |
| 部署 | Vercel / 本地 | 一键部署 |

### 5.3 项目文件结构（当前实际）

```
suisui-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # 根布局：底部导航+Confetti
│   │   ├── page.tsx                # 首页：灵宠+状态条+任务+喂药
│   │   ├── globals.css             # 全局样式+CSS动画关键帧
│   │   ├── chat/page.tsx           # AI对话：气泡UI+语音+快捷按钮
│   │   ├── health/page.tsx         # 健康仪表盘：评分+图表+日历
│   │   ├── family/page.tsx         # 家庭圈：成员卡片+邀请+动态
│   │   ├── settings/page.tsx       # 设置：用药提醒+演示控制
│   │   └── api/chat/route.ts       # AI聊天API：OpenAI+Fallback
│   ├── components/
│   │   ├── pet/
│   │   │   ├── PetCharacter.tsx    # SVG灵宠：5种表情+触摸反馈
│   │   │   └── PetStatus.tsx       # 三栏渐变状态条
│   │   └── layout/
│   │       ├── BottomNav.tsx       # 5标签底部导航+未读徽标
│   │       └── Confetti.tsx        # 40粒子彩色Confetti特效
│   ├── lib/
│   │   ├── store.ts                # Zustand：灵宠/任务/通知/家庭状态
│   │   ├── mock-data.ts            # Mock健康数据+家庭成员+评分计算
│   │   └── prisma.ts               # Prisma单例客户端
│   └── generated/prisma/           # Prisma生成的客户端代码
├── prisma/
│   └── schema.prisma               # 6表：User/FamilyCircle/HealthRecord/ChatMessage/Medication/Notification
├── prisma.config.ts                # Prisma 7配置
├── dev.db                          # SQLite数据库文件
├── .env                            # DATABASE_URL + OPENAI_API_KEY
├── package.json                    # 依赖：next, framer-motion, recharts, zustand, prisma
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## 6. 页面设计方案

### 6.1 设计规范

**颜色系统**：
| 用途 | 色值 | 说明 |
|------|------|------|
| 主色 | #FF9F40 → #FFB347 | 温暖橙渐变 |
| 辅助色 | #7FD8BE | 柔和绿（健康/正常/成功） |
| 强调色 | #6C9BCF | 柔和蓝（信息/用户消息） |
| 警告色 | #FF6B6B | 柔和红（异常/未服药） |
| 背景色 | #FAFAF5 | 微暖白 |
| 卡片色 | #FFFFFF | 纯白 |
| 文字主色 | #2D3436 | 深灰 |
| 文字次色 | #636E72 | 中灰 |

**通用样式**：
- 圆角：卡片 16px，按钮 12px
- 阴影：`0 2px 16px rgba(0,0,0,0.04)`（柔和）/ `0 4px 20px rgba(0,0,0,0.1)`（弹窗）
- 字体：`-apple-system, "Noto Sans SC", sans-serif`
- 整体宽度：max-width 430px，居中显示
- 底部导航高度：64px，页面底部padding 80px

### 6.2 页面布局总览

**首页**：Header(灵宠名+通知铃) → 灵宠区(渐变背景+装饰元素+SVG角色+对话气泡) → 喂药按钮(条件显示) → 状态条卡片 → 任务列表卡片

**对话页**：Header(返回+灵宠名+在线状态) → 消息列表(气泡) → 快捷操作栏 → 输入栏(文字+语音+发送)

**健康页**：Header(标题+记录按钮) → 评分圆环卡片 → 血压折线图 → 用药日历 → 今日摘要4格

**家庭页**：Header(圈名+加入/邀请按钮) → 邀请码横幅 → 成员卡片列表 → 动态流

**设置页**：Header(标题) → 个人信息Section → 灵宠设置Section → 用药提醒Section → 家庭圈管理Section → 演示控制Section → 关于Section

---

## 7. 交互动效规范

### 7.1 全局动效（已实现）

| 交互类型 | 动效 | 实现方式 |
|---------|------|---------|
| 页面元素入场 | 淡入+微上移 | Framer Motion initial/animate |
| 卡片列表 | 依次渐入 stagger | delay: index * 0.08 |
| 按钮点击 | 缩放反弹 | whileTap={{ scale: 0.85~0.95 }} |
| 状态条变化 | 平滑宽度过渡 | animate width, duration 0.8s |
| 对话气泡 | 弹入缩放 | scale 0.95→1 + 淡入 |
| Modal弹出 | 底部滑入/居中缩放 | y: "100%"→0 或 scale: 0.85→1 |
| 导航指示器 | 布局动画 | layoutId="activeTab" |

### 7.2 灵宠专属动效（已实现）

| 动画名 | CSS类 | 效果 |
|-------|-------|------|
| float | animate-float | 上下浮动 3s |
| breathe | animate-breathe | 微缩放呼吸 3s |
| bounce-pet | animate-bounce-pet | 弹跳 0.8s |
| wiggle | animate-wiggle | 左右摇晃 0.5s |
| shake | animate-shake | 颤抖 0.5s |
| pulse-glow | animate-pulse-glow | 脉冲发光(喂药按钮) |
| blink | animate-blink | 眨眼 3s |

### 7.3 Confetti系统（已实现）
- 触发条件：喂药成功 / 任务完成
- 40个粒子，7种颜色
- 从屏幕顶部随机位置下落，随机旋转
- 持续约2.5s，自动消失

---

## 8. 数据模型

### Prisma Schema（6张表，已生成）

| 表名 | 核心字段 | 用途 |
|------|---------|------|
| User | phone, name, petName, petHunger/Energy/Mood, familyCircleId, role | 用户+灵宠状态 |
| FamilyCircle | name, inviteCode | 家庭圈 |
| HealthRecord | userId, type, value, recordedAt | 血压/用药等记录 |
| ChatMessage | userId, role, content, emotion, action | AI对话历史 |
| Medication | userId, name, time, dosage, enabled | 用药提醒配置 |
| Notification | userId, title, content, type, read | 端内通知 |

---

## 9. API接口设计

### 已实现

| 端点 | 方法 | 描述 | 状态 |
|------|------|------|------|
| /api/chat | POST | AI对话，OpenAI+Fallback | ✅ 已实现 |

### 待实现（后续需要时）

| 端点 | 方法 | 描述 |
|------|------|------|
| /api/health | POST | 记录健康数据到DB |
| /api/health/summary | GET | 从DB获取健康摘要 |
| /api/family/create | POST | 创建家庭圈 |
| /api/family/join | POST | 通过邀请码加入 |
| /api/family/members | GET | 获取家庭成员列表 |
| /api/pet/status | GET | 获取灵宠状态 |
| /api/medication/take | POST | 记录服药 |

> 注：当前MVP阶段数据全部通过Zustand前端状态+Mock数据驱动，无需真实API。上述API预留给后续阶段。

---

## 10. AI对话系统设计

### System Prompt（已实现）

```
你是"岁岁"，一只可爱、温暖、会撒娇的数字灵宠兔子。
性格：撒娇可爱、关心健康、回复简洁(≤80字)、使用"~""呀""哦""嘛"语气词
回复格式JSON：{"text": "...", "emotion": "happy|worried|sleepy|hungry|excited|neutral", "action": "jump|shake|yawn|eat|wave|idle"}
```

### 智能Fallback关键词映射（无API Key时自动启用）

| 关键词 | 回复情感 | 动作 |
|-------|---------|------|
| 吃药/服药 | excited | eat |
| 血压/测量 | happy | jump |
| 头疼/不舒服 | worried | shake |
| 步/走/运动 | excited | jump |
| 你好/早上好 | happy | wave |
| 晚安/睡 | sleepy | yawn |

---

## 11. 24小时实施时间线

### 团队配置：2-3人小团队

| 阶段 | 时间 | 任务 | 状态 |
|------|------|------|------|
| 项目搭建 | 0-1h | Next.js + Tailwind + Prisma + SQLite | ✅ 完成 |
| 灵宠系统 | 1-4h | SVG角色 + 5种动画 + 触摸反馈 | ✅ 完成 |
| 核心首页 | 4-6h | 状态条 + 任务系统 + 喂药流程 | ✅ 完成 |
| AI对话 | 6-9h | 对话UI + OpenAI集成 + 语音输入 | ✅ 完成 |
| 健康仪表盘 | 9-12h | 评分圆环 + 图表 + 日历 + 摘要 | ✅ 完成 |
| 家庭圈 | 12-15h | 成员卡片 + 邀请 + 动态流 | ✅ 完成 |
| 设置页 | 15-16h | 用药提醒 + 演示控制 | ✅ 完成 |
| 核心流程串联 | 16-18h | 饥饿触发→喂药→通知 全链路 | 🔧 待打磨 |
| 交互打磨 | 18-22h | 动效优化 + Bug修复 + 样式统一 | 🔧 待完成 |
| 演示准备 | 22-24h | 数据准备 + 演示彩排 | ⏳ 待开始 |

---

## 12. 当前实现状态

### 已完成的文件清单

```
src/app/layout.tsx              ✅ 根布局+底部导航+Confetti
src/app/page.tsx                ✅ 首页+灵宠+状态条+任务+喂药
src/app/globals.css             ✅ 设计系统+CSS动画关键帧
src/app/chat/page.tsx           ✅ AI对话+语音+快捷操作
src/app/health/page.tsx         ✅ 健康仪表盘+图表+日历
src/app/family/page.tsx         ✅ 家庭圈+成员+邀请+动态
src/app/settings/page.tsx       ✅ 设置+用药提醒+演示控制
src/app/api/chat/route.ts       ✅ AI聊天API
src/components/pet/PetCharacter.tsx  ✅ SVG灵宠角色
src/components/pet/PetStatus.tsx     ✅ 状态条
src/components/layout/BottomNav.tsx  ✅ 底部导航
src/components/layout/Confetti.tsx   ✅ Confetti特效
src/lib/store.ts                ✅ Zustand全局状态
src/lib/mock-data.ts            ✅ Mock数据
src/lib/prisma.ts               ✅ Prisma客户端
prisma/schema.prisma            ✅ 数据库Schema
```

---

## 13. 待完成工作

### P0 - 必须完成

1. **编译验证 & Bug修复**：运行 `npm run dev`，修复所有TypeScript/ESLint错误
2. **核心演示流程串联**：确保"饥饿触发→喂药→Confetti→通知→家庭圈可见"全链路顺畅
3. **页面转场动画**：确认所有页面之间切换流畅

### P1 - 应该完成

4. **对话页灵宠联动**：AI回复的emotion/action同步到首页灵宠状态
5. **通知横幅**：首页顶部弹出式通知提示（新消息时）
6. **健康数据录入→仪表盘联动**：录入血压后更新图表
7. **响应式适配**：确保在不同手机分辨率下显示正确

### P2 - 可以增强

8. **TTS语音播报**：灵宠说话时浏览器朗读
9. **更多灵宠表情**：补充"害羞""生气"等表情
10. **暗色模式**：夜间使用体验
11. **PWA支持**：可安装到桌面

---

## 14. 技术风险与缓冲方案

| 风险 | 概率 | 缓冲方案 |
|------|------|---------|
| OpenAI API不可用 | 中 | 已实现智能Fallback，基于关键词回复 |
| 语音识别兼容性 | 中 | 已有文字输入作为降级方案 |
| Recharts SSR问题 | 低 | 使用"use client"，纯客户端渲染 |
| SQLite并发 | 低 | MVP单用户演示，不存在并发 |

---

## 15. 后续迭代路线图

| 阶段 | 时间 | 目标 |
|------|------|------|
| V1.1 | 2周 | 真实数据持久化、用户认证、多端同步 |
| V1.5 | 1月 | 3D灵宠(React Three Fiber)、方言TTS |
| V2.0 | 3月 | 硬件NFC药盒、蓝牙血压计接入 |
| V3.0 | 6月 | 灵宠社区、医疗服务、保险合作 |

---

## 16. 市场与商业模式

### 市场规模
- 中国65岁以上老年人口约2.1亿
- 独居/空巢老人约1.18亿
- 慢性病患者用药依从性不足50%
- 智能养老市场年增长率22%

### 收入模式
1. **硬件销售**：智能灵宠终端 300-500元
2. **服务订阅**：高级健康报告+方言包 30-50元/月
3. **数据服务**：匿名化健康数据（保险/医疗合作）
4. **企业定制**：养老机构/社区医疗解决方案

### 核心差异化
- **反向关怀**：老人是灵宠的"照顾者"，不是"被监控者"
- **情感驱动**：灵宠撒娇驱动健康行为，而非冷冰冰的闹钟提醒
- **家庭网络**：不只是个人健康工具，而是连接全家的关怀平台

---

**文档审核：** 产品团队  
**审核日期：** 2026年2月9日
