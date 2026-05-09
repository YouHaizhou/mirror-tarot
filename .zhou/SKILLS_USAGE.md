# PM Skills 使用说明

本文档说明当前项目如何把 `Product-Manager-Skills` 迁移为本地 PM-agent 可用的 skills，以及在会话级 skill 启用模型下应如何使用这些能力。

## 一、当前运行模型

本地 Agent 的 PM skills 使用方式如下：

- skills 存放在 `.zhou/skills/`
- skill 文件入口为 `SKILL.md`
- skills 由 CLI 手动启用
- skill 启用后在当前会话持续有效
- tools 来自全局 MCP 配置，而不是 skill 私有自带

因此，使用这些 PM skills 时，应始终记住：

1. **skill 是方法论，不是工具插件**
2. **skill 需要显式启用，不会自动生效**
3. **skill 适合按任务组合使用，不适合长期全量启用**

---

## 二、PM-agent 的三层结构

### 1. 默认 PM Agent
由 `Agent.md` 定义。

职责：
- 在未启用任何 skill 时，仍以产品经理视角理解任务
- 帮助用户识别问题、做取舍、输出结构化结论
- 在复杂任务中建议启用相应 PM skills

### 2. 专业 PM Skills
由 `.zhou/skills/<skill-name>/SKILL.md` 定义。

职责：
- 提供具体方法论
- 提供步骤、模板、检查点和输出格式
- 在会话中增强某类产品任务的质量和稳定性

### 3. 总控 Skill
由 `.zhou/skills/pm-skill-router/SKILL.md` 定义。

职责：
- 判断当前任务应该启用哪些 skills
- 推荐单 skill、双 skill、workflow skill 的组合
- 帮助 Agent 在复杂任务中组织会话顺序

---

## 三、Skill 的推荐使用方式

### 1. 单 skill
适合目标明确、输出单一的任务。

示例：
- 写用户故事 → `user-story`
- 写问题陈述 → `problem-statement`
- 竞品公司研究 → `company-research`

### 2. 组合 skill
适合需要分析与产出结合的任务。

示例：
- `problem-statement` + `user-story`
- `proto-persona` + `customer-journey-map`
- `company-research` + `positioning-statement`

### 3. Workflow skill
适合完整项目阶段任务。

示例：
- `prd-development`
- `discovery-process`
- `roadmap-planning`
- `product-strategy-session`

---

## 四、围绕 1.md 的推荐使用路径

### 阶段 1：选题与方向判断
建议启用：
- `company-research`
- `problem-framing-canvas`
- `positioning-statement`

目标：
- 选择更值得深入的题目
- 形成一个有差异化的切入口

### 阶段 2：用户画像与痛点定义
建议启用：
- `proto-persona`
- `jobs-to-be-done`
- `problem-statement`
- `customer-journey-map`

目标：
- 收缩目标用户
- 明确关键使用瞬间
- 提炼 3-5 个核心痛点

### 阶段 3：方案结构与范围收敛
建议启用：
- `epic-hypothesis`
- `user-story-mapping`
- `prioritization-advisor`
- `feature-investment-advisor`

目标：
- 明确 1.0 核心模块
- 画出核心流程
- 列出主动不做项

### 阶段 4：正文产出与 PRD 化
建议启用：
- `prd-development`
- `user-story`
- `storyboard`

目标：
- 输出结构化产品方案
- 保持问题、用户、方案、成功标准一致

### 阶段 5：商业化与增长
建议启用：
- `tam-sam-som-calculator`
- `positioning-workshop`
- `acquisition-channel-advisor`
- `finance-based-pricing-advisor`

目标：
- 给出定价和商业模式
- 说明增长路径与具体打法

### 阶段 6：验证与 AI 协作日志
建议启用：
- `discovery-process`
- `discovery-interview-prep`
- `opportunity-solution-tree`
- `pol-probe-advisor`

目标：
- 设计轻量验证动作
- 整理证据与假设变化
- 为 AI 协作日志保留过程材料

---

## 五、迁移原则

当前项目中的 PM skills 来自 `Product-Manager-Skills`，但迁移到本地 Agent 时遵循以下原则：

1. 全部翻译为中文
2. 全部按本地 Agent 机制改写
3. 保留原始 skill 名称，方便与上游项目对照
4. 去除平台专属表述
5. 增强“何时启用、和谁搭配、如何输出”的说明

---

## 六、工具能力与 skill 的关系

### 1. Skill 负责方法
例如：
- 问题定义框架
- PRD 结构
- 用户故事模板
- discovery 流程

### 2. MCP tools 负责执行
例如：
- 搜索竞品
- 读取文件
- 写入文档
- 打开网页
- 整理资料

### 3. 正确理解
- skill 决定“怎么想、怎么做”
- tool 决定“怎么查、怎么拿、怎么落地”

---

## 七、推荐的使用习惯

### 推荐
- 按任务启用 skill
- 优先启用 1-3 个强相关 skill
- 先做问题定义，再做方案细化
- 用 workflow skill 管理复杂任务

### 不推荐
- 一次启用很多相似 skill
- 没有证据时直接下结论
- 把所有任务都强行套进完整 workflow

---

## 八、建议优先迁移的 skill

第一批建议优先可用：

- `problem-statement`
- `user-story`
- `epic-hypothesis`
- `prioritization-advisor`
- `prd-development`
- `discovery-process`
- `customer-journey-map`
- `jobs-to-be-done`
- `positioning-statement`
- `roadmap-planning`
- `company-research`
- `opportunity-solution-tree`

---

## 九、后续扩展方向

建议后续再逐步补充：

- 财务与定价类 skills
- 增长与获客类 skills
- 更完整的 research / validation skills
- 面向 UI / demo / 原型产出的协作能力

---

## 十、结论

当前项目的 PM-agent 体系应按以下方式理解：

- `Agent.md`：默认 PM 身份
- `.zhou/skills/`：专业 PM 能力
- `pm-skill-router`：技能路由与使用说明
- MCP tools：执行底座

最终目标不是“把技能库搬进来”，而是把本地 Agent 变成一个真正可工作的 PM-agent。