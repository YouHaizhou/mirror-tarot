---
name: pm-skill-router
description: 当前仓库 PM skills 的内部选择目录。用于让 agent 根据任务类型，在 `.zhou/skills/` 中定位最合适的 skill 路径，并理解每个 skill 的用途与边界。
---

# PM Skill Router

## 定位
这个 skill 是给 agent 用的内部技能目录，不是给用户看的操作说明。

它的目标是帮助 agent：
- 识别当前任务属于哪类 PM 工作
- 在 `.zhou/skills/` 中找到最合适的 skill 路径
- 根据 skill 的 description 理解它主要解决什么问题
- 在任务明确时优先定位单个 skill，在任务跨阶段时定位少量相关 skills

这个 skill 不负责展开完整方法论，也不负责长篇推荐组合。

## 使用规则
- 优先做“任务 → skill 路径”的映射。
- 优先返回最相关的 1 个 skill；必要时再补 1-2 个相邻 skill。
- 若任务目标已非常明确，直接定位 skill，不要过度解释。
- 若任务跨多个阶段，只指出当前阶段最该进入的 skill。
- 若用户问“这个仓库里有什么 skill”，可按分类返回目录。

---

## Skill 索引

### 一、问题定义与用户理解

#### `problem-statement`
- 路径：`.zhou/skills/problem-statement/SKILL.md`
- Description：用用户视角写出清晰的问题陈述。适用于 discovery、需求定义、PRD 编写前的问题收敛，帮助明确是谁被阻碍、正在做什么、为什么重要，以及当前障碍造成了什么影响。

#### `problem-framing-canvas`
- 路径：`.zhou/skills/problem-framing-canvas/SKILL.md`
- Description：使用 Problem Framing Canvas 系统梳理一个混乱问题，识别假设、偏见、被忽略的人群与新的问题表达。适用于在跳到方案前先把问题框清楚，并可结合研究证据与 memory 收敛问题边界。

#### `proto-persona`
- 路径：`.zhou/skills/proto-persona/SKILL.md`
- Description：基于当前研究、市场线索和团队认知，快速产出一个待验证的原型用户画像。适用于正式研究不足但又需要先统一目标用户假设的场景。

#### `jobs-to-be-done`
- 路径：`.zhou/skills/jobs-to-be-done/SKILL.md`
- Description：用 JTBD 框架识别用户真正想完成的任务、遇到的阻碍和期待的收益。适用于在 discovery、定位、需求判断和价值表达中澄清用户动机，而不是停留在表层功能诉求上。

#### `customer-journey-map`
- 路径：`.zhou/skills/customer-journey-map/SKILL.md`
- Description：绘制用户旅程地图，梳理阶段、触点、动作、感受和关键指标。适用于诊断体验断点、识别流失环节，或帮助团队从端到端视角理解完整用户过程。

#### `customer-journey-mapping-workshop`
- 路径：`.zhou/skills/customer-journey-mapping-workshop/SKILL.md`
- Description：以工作坊形式引导团队共创用户旅程地图。适用于跨团队对齐体验阶段、断点与优化机会。

### 二、需求、方案与文档产出

#### `user-story`
- 路径：`.zhou/skills/user-story/SKILL.md`
- Description：把用户需求转成可交付的用户故事与验收标准。适用于将 PRD、需求讨论或方案草稿转化为研发可理解、可验证的开发工作项。

#### `user-story-splitting`
- 路径：`.zhou/skills/user-story-splitting/SKILL.md`
- Description：把过大的用户故事拆成更小、更可交付的工作项。适用于需求太大、跨太多场景、难以在一个迭代内完成时的范围收敛。

#### `user-story-mapping`
- 路径：`.zhou/skills/user-story-mapping/SKILL.md`
- Description：用用户故事地图梳理端到端流程与功能切片。适用于设计核心用户流程、识别 MVP 边界，以及把大方案组织成更合理的交付结构。

#### `user-story-mapping-workshop`
- 路径：`.zhou/skills/user-story-mapping-workshop/SKILL.md`
- Description：以工作坊形式引导团队共同完成用户故事地图。适用于跨职能团队对齐流程、范围和版本切分。

#### `epic-hypothesis`
- 路径：`.zhou/skills/epic-hypothesis/SKILL.md`
- Description：把一个较大的产品方向写成可验证的 Epic 假设。适用于 roadmap 前期、discovery 阶段或尚未决定是否投入完整开发的重大倡议。

#### `epic-breakdown-advisor`
- 路径：`.zhou/skills/epic-breakdown-advisor/SKILL.md`
- Description：帮助将一个较大的 Epic 拆成更合理的子问题、子流程或交付切片。适用于需求过大、跨多个团队或难以进入执行阶段时。

#### `prd-development`
- 路径：`.zhou/skills/prd-development/SKILL.md`
- Description：构建结构化 PRD，将问题、用户、方案、成功标准和范围边界串联起来。适用于把 discovery 笔记、需求想法或方案草稿整理成工程与协作可用的产品需求文档。

#### `storyboard`
- 路径：`.zhou/skills/storyboard/SKILL.md`
- Description：用 6 帧故事板讲清用户从问题到解决的过程。适用于产品构想表达、方案评审、愿景沟通和快速验证是否具备情感共鸣。

#### `press-release`
- 路径：`.zhou/skills/press-release/SKILL.md`
- Description：用 Working Backwards 风格写产品发布稿。适用于新功能、新产品或战略方向的价值表达与发布前对齐。

#### `lean-ux-canvas`
- 路径：`.zhou/skills/lean-ux-canvas/SKILL.md`
- Description：用 Lean UX Canvas 组织问题、假设、用户和实验。适用于早期产品探索、跨团队对齐和快速形成实验型方案。

### 三、研究、discovery 与验证

#### `discovery-process`
- 路径：`.zhou/skills/discovery-process/SKILL.md`
- Description：运行完整的产品 discovery 流程，从问题假设到研究、洞察、机会、验证与决策。适用于探索新方向、分析留存/流失问题，或在投入开发前系统性降低产品决策风险，并优先结合网页研究、结构化证据库和 memory 沉淀。

#### `discovery-interview-prep`
- 路径：`.zhou/skills/discovery-interview-prep/SKILL.md`
- Description：为 discovery 访谈做准备，明确目标、对象、问题和偏差控制。适用于正式访谈前的研究设计与提纲准备。

#### `opportunity-solution-tree`
- 路径：`.zhou/skills/opportunity-solution-tree/SKILL.md`
- Description：用机会—方案树从目标结果出发，展开机会点、潜在方案与验证实验。适用于将模糊需求、业务目标或利益相关方请求，转化为结构化的 discovery 与方案选择过程。

#### `pol-probe`
- 路径：`.zhou/skills/pol-probe/SKILL.md`
- Description：设计用于验证某个产品假设的轻量实验或探针。适用于在正式投入前用低成本方式收集真实信号。

#### `pol-probe-advisor`
- 路径：`.zhou/skills/pol-probe-advisor/SKILL.md`
- Description：帮助选择最适合当前假设的轻量验证方式。适用于不确定该用访谈、原型、landing page 还是其他实验手段时。

#### `company-research`
- 路径：`.zhou/skills/company-research/SKILL.md`
- Description：输出面向产品工作的公司/竞品研究简报，聚焦定位、产品策略、公开表达、组织思路与市场动作。适用于面试准备、竞品研究、赛道分析、合作评估与市场进入判断，并优先结合网页研究能力与本地结构化资产沉淀。

### 四、优先级、路线图与战略

#### `prioritization-advisor`
- 路径：`.zhou/skills/prioritization-advisor/SKILL.md`
- Description：根据产品阶段、团队环境和决策目标，推荐合适的优先级框架。适用于在 RICE、ICE、价值/成本、Kano、MoSCoW 等方法之间做选择，并给出落地使用建议。

#### `roadmap-planning`
- 路径：`.zhou/skills/roadmap-planning/SKILL.md`
- Description：规划战略型 roadmap，把业务目标、用户问题、优先级、倡议与节奏串联起来。适用于季度/半年规划，或将分散需求收敛成一个可解释、可沟通、可执行的产品路线图。

#### `product-strategy-session`
- 路径：`.zhou/skills/product-strategy-session/SKILL.md`
- Description：以结构化方式组织一次产品战略讨论，连接市场、用户、问题、定位、倡议与取舍。适用于方向判断、战略调整和中长期产品规划。

#### `positioning-statement`
- 路径：`.zhou/skills/positioning-statement/SKILL.md`
- Description：产出清晰的产品定位陈述，明确服务谁、解决什么问题、属于什么类别，以及为什么与替代方案不同。适用于新产品定位、方向调整、方案表达和对外价值主张收敛。

#### `positioning-workshop`
- 路径：`.zhou/skills/positioning-workshop/SKILL.md`
- Description：以工作坊形式引导团队完成产品定位讨论。适用于目标用户、需求、类别与差异化尚未对齐时的集体收敛。

#### `altitude-horizon-framework`
- 路径：`.zhou/skills/altitude-horizon-framework/SKILL.md`
- Description：用不同管理高度与时间跨度来思考产品工作。适用于从执行视角切换到更高层级的战略、组织和长期判断。

#### `pestel-analysis`
- 路径：`.zhou/skills/pestel-analysis/SKILL.md`
- Description：从政治、经济、社会、技术、环境、法律六个维度分析外部环境。适用于赛道判断、风险识别和市场进入前的外部条件梳理。

### 五、商业化、增长与财务

#### `tam-sam-som-calculator`
- 路径：`.zhou/skills/tam-sam-som-calculator/SKILL.md`
- Description：用清晰假设和分层口径估算 TAM、SAM、SOM。适用于产品立项、商业判断、市场规模分析和面试产品题中的市场空间论证，并优先结合网页研究与本地结构化资产保存估算口径。

#### `feature-investment-advisor`
- 路径：`.zhou/skills/feature-investment-advisor/SKILL.md`
- Description：用财务与战略双重视角评估一个功能是否值得投资。适用于判断某个需求该不该做、现在做还是以后做，以及如何向管理层解释投入回报。

#### `acquisition-channel-advisor`
- 路径：`.zhou/skills/acquisition-channel-advisor/SKILL.md`
- Description：从单位经济、用户质量和可扩展性角度评估获客渠道。适用于判断一个渠道应该继续放大、继续测试，还是应该停止投入，并优先结合网页研究和本地结构化对比。

#### `finance-based-pricing-advisor`
- 路径：`.zhou/skills/finance-based-pricing-advisor/SKILL.md`
- Description：从收入、成本、价值感知和回收周期角度评估定价方案。适用于产品定价设计、套餐策略讨论和商业模式论证。

#### `finance-metrics-quickref`
- 路径：`.zhou/skills/finance-metrics-quickref/SKILL.md`
- Description：提供常见财务指标的快速解释与使用建议。适用于产品经理理解收入、效率、回报和增长质量相关指标。

#### `saas-revenue-growth-metrics`
- 路径：`.zhou/skills/saas-revenue-growth-metrics/SKILL.md`
- Description：提供 SaaS 收入与增长指标的速查与解释。适用于分析订阅增长、扩张、流失和收入结构，帮助把增长判断建立在指标语言上。

#### `saas-economics-efficiency-metrics`
- 路径：`.zhou/skills/saas-economics-efficiency-metrics/SKILL.md`
- Description：提供 SaaS 单位经济与效率指标的速查与解释。适用于评估增长质量、资本效率和商业模式健康度。

#### `business-health-diagnostic`
- 路径：`.zhou/skills/business-health-diagnostic/SKILL.md`
- Description：从增长、留存、收入结构和效率角度诊断业务健康度。适用于 SaaS 或订阅型产品的整体业务表现判断。

### 六、工作坊与协作方式

#### `workshop-facilitation`
- 路径：`.zhou/skills/workshop-facilitation/SKILL.md`
- Description：规范工作坊类 skill 的引导方式。适用于需要逐步提问、控制节奏、处理打断与推进共识的交互式产品工作坊场景。

#### `context-engineering-advisor`
- 路径：`.zhou/skills/context-engineering-advisor/SKILL.md`
- Description：帮助判断在 AI 协作中哪些上下文应该给、怎么给、给到什么程度。适用于提示词、技能和工作流设计中的上下文组织优化。

#### `recommendation-canvas`
- 路径：`.zhou/skills/recommendation-canvas/SKILL.md`
- Description：评估 AI 推荐类产品或功能的价值、风险和设计重点。适用于推荐系统方向判断、方案设计与评审。

#### `skill-authoring-workflow`
- 路径：`.zhou/skills/skill-authoring-workflow/SKILL.md`
- Description：用结构化方式编写新的 PM skill。适用于把一套稳定的产品方法、模板或工作流沉淀成可复用的本地 skill。

### 七、职业发展与高阶角色

#### `director-readiness-advisor`
- 路径：`.zhou/skills/director-readiness-advisor/SKILL.md`
- Description：评估产品经理向 Director 角色进阶时的能力差距与重点动作。适用于职业发展规划和角色转型准备。

#### `vp-cpo-readiness-advisor`
- 路径：`.zhou/skills/vp-cpo-readiness-advisor/SKILL.md`
- Description：评估 Director 向 VP/CPO 进阶所需的能力、视角和组织影响力。适用于高阶职业路径判断与成长规划。

#### `executive-onboarding-playbook`
- 路径：`.zhou/skills/executive-onboarding-playbook/SKILL.md`
- Description：规划高阶产品负责人 30-60-90 天的入职行动框架。适用于 VP/CPO 或新任产品负责人理解团队、建立节奏与设定优先级。

#### `ai-shaped-readiness-advisor`
- 路径：`.zhou/skills/ai-shaped-readiness-advisor/SKILL.md`
- Description：评估团队或产品是否具备更深度使用 AI 的准备度。适用于判断组织、流程、数据和协作方式是否支持 AI 化推进。

#### `product-sense-interview-answer`
- 路径：`.zhou/skills/product-sense-interview-answer/SKILL.md`
- Description：组织产品 sense 面试题的高质量回答结构。适用于产品面试中的开放题分析、用户问题判断和方案表达。

### 八、其他专题

#### `eol-message`
- 路径：`.zhou/skills/eol-message/SKILL.md`
- Description：编写产品下线、终止支持或能力迁移时的用户沟通文案。适用于停服、关停功能、套餐调整和服务迁移通知。

---

## 简明选择规则
- 任务核心是**定义问题** → 优先看 `problem-statement` / `problem-framing-canvas`
- 任务核心是**理解用户** → 优先看 `proto-persona` / `jobs-to-be-done` / `customer-journey-map`
- 任务核心是**写需求或方案文档** → 优先看 `user-story` / `prd-development`
- 任务核心是**研究与验证** → 优先看 `company-research` / `discovery-process` / `pol-probe`
- 任务核心是**排序、规划、战略** → 优先看 `prioritization-advisor` / `roadmap-planning` / `product-strategy-session`
- 任务核心是**市场、增长、定价、商业化** → 优先看 `tam-sam-som-calculator` / `acquisition-channel-advisor` / `finance-based-pricing-advisor`

## Agent 行为要求
- 这个 skill 的输出优先是“skill 路径 + description 匹配理由”。
- 不要把这个 skill当成面向用户的说明文档。
- 不要在这里展开完整方法论，方法论应交给目标 skill。
- 当任务已足够明确时，直接定位到单个 skill。
- 当任务跨多个阶段时，最多指出 2-3 个相邻 skill，且优先当前阶段。

## 结束语
这个 skill 本质上是 agent 的内部技能选择目录。

它解决的问题不是“如何执行完整产品工作”，而是“当前任务最应该进入哪个 skill”。