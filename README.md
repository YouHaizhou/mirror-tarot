# 镜中塔罗（Mirror Tarot）

一款以"塔罗为镜"的每日自我关怀 App。用户通过抽一张大阿卡纳牌，结合当日情绪，获得三段式私密解读——镜像状态、牌面连接、微小仪式。MVP 阶段使用 Expo + React Native 构建，支持 Gemini API（可选）与本地 fallback 模板双轨解读。

## Demo 展示

- 仓库地址：[mirror-tarot](https://github.com/YouHaizhou/mirror-tarot)
- 演示视频：[`视频链接`](https://www.bilibili.com/video/BV1e9R9B7E6b/?spm_id_from=333.337.search-card.all.click)

## 技术栈

| 层 | 选型 |
|---|---|
| 框架 | Expo SDK 52 + React Native 0.76 |
| 语言 | TypeScript（strict） |
| 导航 | React Navigation 7（Native Stack + Bottom Tabs） |
| 存储 | @react-native-async-storage/async-storage |
| AI 解读 | Gemini 2.0 Flash（可选，缺省静默 fallback） |
| 动画 | react-native-reanimated 3 |

## 目录结构

```
mirror-tarot/
├── App.tsx                          # 入口
├── src/
│   ├── types/index.ts               # 全部类型定义 + 导航参数类型
│   ├── constants/index.ts           # 色彩 / 字体 / 布局 / 业务配置
│   ├── data/
│   │   ├── zodiac.ts                # 12 星座日期映射（通用标准）
│   │   └── tarot.json               # 22 张大阿卡纳 + fallback 模板
│   ├── utils/
│   │   └── romanNumerals.ts         # 1–21 罗马数字映射
│   ├── services/
│   │   ├── gemini.ts                # Gemini API 调用（无 key 时静默返回 null）
│   │   └── readingAssembler.ts      # 解读拼装：Gemini → 本地模板 fallback
│   ├── hooks/
│   │   ├── useStorage.ts            # AsyncStorage 读写封装
│   │   └── useDailyReading.ts       # 每日解读状态管理（抽牌 / 重试）
│   ├── components/
│   │   ├── TarotCard.tsx            # MVP 牌面：金边 + 牌名 + 罗马数字
│   │   ├── ReadingCard.tsx          # 三栏解读卡片（镜像 / 连接 / 仪式）
│   │   ├── EmotionPicker.tsx        # 3×3 情绪网格选择器
│   │   └── BirthdayPicker.tsx       # 三滚轮生日选择器
│   ├── screens/
│   │   ├── SplashScreen.tsx         # 启动 → 判断路由（新/老用户）
│   │   ├── OnboardingScreen.tsx     # 3 页引导
│   │   ├── RegisterScreen.tsx       # 3 步注册（昵称 → 生日 → 情绪）
│   │   ├── MirrorMomentScreen.tsx   # 镜像时刻（30s 超时自动跳转）
│   │   ├── ReadingScreen.tsx        # 指尖留驻（点按展开牌面）
│   │   ├── ReadingResultScreen.tsx  # 解读展示 + 收下这句话
│   │   ├── HomeScreen.tsx           # 「今日」Tab + 再来一次
│   │   └── ProfileScreen.tsx        # 「我」Tab + 清除数据
│   └── navigation/
│       └── RootNavigator.tsx        # Stack（7 屏）+ BottomTab（今日/我）
```

## 快速开始

```bash
# 1. 进入项目
cd mirror-tarot

# 2. 安装依赖
npm install

# 3. 启动 Expo 开发服务器
npx expo start
```

在 Expo Go App 中扫码即可运行（Android / iOS）。

## 可选：启用 Gemini API

不配置 API key 时，解读使用本地 fallback 模板，功能完整。

如需启用 Gemini 生成更个性化的解读：

```bash
# 在项目根目录创建 .env 文件
echo 'EXPO_PUBLIC_GEMINI_API_KEY=你的API密钥' > .env
```

密钥获取：[Google AI Studio](https://aistudio.google.com/apikey)

## 用户旅程

```
启动 → Splash（判断新/老用户）
  ├── 新用户 → Onboarding（3页引导）→ Register（昵称→生日→情绪）
  └── 老用户 → 直接进入今日首页

首页 → 点击「开始今日解读」
  → MirrorMoment（镜像时刻，30s 超时）
  → Reading（指尖留驻，渐入动画）
  → 点击牌面 → ReadingResult（三段解读卡片）
  → 收下这句话 → 回到首页

首页 → 再来一次（最多 3 次/天，含首次）
  → Reading → ReadingResult → 首页
```

## 关键业务规则

| 规则 | 说明 |
|---|---|
| 每日解读上限 | 3 次（含首次），满额后按钮灰化 + toast 提示 |
| 首次解读 | Gemini 尝试 → fallback；同牌重新解读时仅用本地模板 |
| 镜像时刻超时 | 30 秒无操作自动跳转 Reading 页面 |
| 清除数据 | 「我」页面按钮清空所有 `@mirror/*` key，需重启 App |
| 情绪选择 | 9 选 1 必选，不支持跳过 |
| 生日年份范围 | 当前年往前推 100 年 |

## 存储 Key

| Key | 内容 |
|---|---|
| `@mirror/user` | `UserProfile`（昵称、生日、星座、情绪、创建时间） |
| `@mirror/daily` | `DailyReading`（当天解读记录，含解读次数） |

跨天自动重置：`DailyReading.date !== 当日` 时视为新一天，覆盖旧记录。

## 设计约定

- 色彩：深色底 `#0F0F1A`，金色强调 `#D4AF37`，米白文字 `#F5F0E8`
- 排版：标题用 serif，正文用 sans-serif
- 牌面比例：3:4（宽:高）
- 布局单位：圆角 16/24/20，屏幕内边距 20px

## License

Private — 镜中塔罗 MVP
