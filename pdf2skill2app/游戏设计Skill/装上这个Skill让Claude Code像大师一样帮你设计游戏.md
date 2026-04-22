# 一本书、一个 Skill、一个 Agent Team，一小时交付完整游戏

---

## 先看结果

一个人、一台电脑、一个小时。

我用 Claude Code 做了一款叫《枢纽：天下之道》的策略游戏——基于施展老师《枢纽：3000年的中国》的核心论点，玩家在"中原、草原、西域、高原、海洋"五大空间中做决策，经历三千年兴衰轮转，回答一个永恒之问：**何谓中国？**

![游戏开始画面](images/game-start.png)

单文件 HTML，浏览器打开即玩。828 行代码，水墨风界面，七大区域各有兴/武/文/商四维属性，每个历史事件都有三个选项影响全局走向。

![游戏界面](images/game-play.png)

这不是我一个人写的。**是 Claude Code 带着 Agent Team 帮我设计、帮我写的。**

而让它具备"游戏设计大师"能力的秘密，就是一个 Skill 文件。

> 想直接玩？游戏在这里：[https://orangeviolin.github.io/pivot-game/](https://orangeviolin.github.io/pivot-game/)
>
> 目前还是初版，欢迎大家多提建议，我会继续让 Claude Code 来优化迭代。

---

## 一、Skill 长什么样？从一本书到一套可执行知识

### 什么是 Claude Code Skill？

Skill 是 Claude Code 的"技能插件"——一个 Markdown 文件，放在 `~/.claude/skills/` 目录下。当你和 Claude Code 对话时，它会根据触发词自动加载对应的 Skill，让 AI 拥有某个领域的专业知识和工作流程。

### PDF → Skill：把一本书变成 AI 的专业技能

[pdf2skills.memect.cn](https://pdf2skills.memect.cn/) 可以把 PDF/EPUB 书籍解析为结构化的 Skill 文件。上传一本书，它会：

1. **理解书的知识结构** — 不是简单摘抄，而是提炼可执行的方法论
2. **生成技能目录** — 每个知识点变成一个独立的 Skill，有明确的"何时用"和"怎么用"
3. **输出标准格式** — 直接兼容 Claude Code 的 Skill 系统

![pdf2skills 网站](images/pdf2skills-site.png)

我上传了 Wendy Despain 的《游戏设计的100个原理》，它生成了 **22 个 Skill**：

| 类别 | 生成的 Skill | 覆盖内容 |
|------|-------------|---------|
| 核心设计 | game-design-methodology, game-development-planning | 核心循环、项目规划 |
| 机制平衡 | dynamic-difficulty-adjustment, doubling-halving-balance, flow-state-design-framework | 难度曲线、心流、快速调参 |
| 角色系统 | character-optimization-design, reinforcement-feedback-systems | 属性系统、奖惩机制 |
| 关卡体验 | game-competency-puzzle-design, experience-pacing-structure, environmental-storytelling | 谜题、节奏、环境叙事 |
| 交互设计 | fitts-law-ui-aiming, hicks-law-decision-optimization, golden-ratio-design, visual-player-guidance | Fitts/Hick定律、黄金比例、视觉引导 |
| 玩家心理 | player-psychology-decisions, player-error-handling, fundamental-attribution-error | 认知偏差、容错、归因分析 |
| 测试管理 | game-prototyping-testing, game-team-management | 原型测试、团队协作 |
| 主题一致 | synergy-thematic-design, user-centered-design | 主题协同、以用户为中心 |

每个 Skill 都是一个独立的 Markdown 文件，有 frontmatter 元数据：

![Skill 文件示例](images/skill-example.png)

```yaml
---
name: user-centered-design
description: Apply ISO 9241-210 User-Centered Design principles when designing
  interfaces, systems, or games.
---
```

里面是**可执行的设计框架**，不是书的摘要，而是"当你遇到这个问题时，按这些步骤操作"的专业手册。

---

## 二、如何投喂给 Claude Code？

### 第一步：从 pdf2skills 下载 Skill 包

在 pdf2skills 页面点击 Download，拿到完整的技能目录。22 个独立 Skill，每个有自己的 `SKILL.md` 和 `references/` 参考文档。

### 第二步：合并为一个主 Skill + 参考文档

22 个零散 Skill 直接用不太方便。我让 Claude Code 帮我做了一件事：

> "把这 22 个 Skill 整合为一个完整的游戏设计助手，主文件覆盖完整流程，细节保留为 reference。"

Claude Code 生成了这样的目录结构：

![Skill 目录结构](images/skill-tree.png)

```
~/.claude/skills/game-design/
├── skill.md                    # 主技能文件（完整设计流程 + 速查表）
└── references/                 # 22 个深度参考文档
    ├── character-optimization-design.md
    ├── doubling-halving-balance.md
    ├── dynamic-difficulty-adjustment.md
    ├── ...（共 22 个参考文档）
    └── visual-player-guidance.md
```

**主文件 `skill.md`** 是一个完整的游戏设计操作手册，把书中 100 个原理提炼为 **8 个阶段的工作流**：

1. **概念定义** — 支柱、问题陈述、80/20、约束三角
2. **核心循环** — 用动词定义、验证 8 项要求
3. **机制与平衡** — 心流框架、动态难度、加倍减半法、奖惩系统、属性系统
4. **关卡与体验** — 挑战分类、谜题设计、节奏控制、环境叙事
5. **视觉与交互** — 视觉引导、Fitts/Hick 定律、黄金比例
6. **玩家心理** — 认知偏差、决策设计、错误处理、归因偏差
7. **原型与测试** — 4 种测试方法、迭代循环
8. **团队管理** — 共享愿景、多样性悖论、沟通原则

**4 种工作模式**自动切换：

| 模式 | 触发场景 | 做什么 |
|------|---------|--------|
| 从零开始 | "我想做一个游戏" | 走完整设计流程 |
| 专项咨询 | "怎么设计难度曲线" | 调用对应专项知识 |
| 诊断修复 | "玩家反馈太难了" | 定位问题 → 给方案 |
| 评审优化 | "帮我看看这个设计" | 用原理体系做 review |

需要深入某个专项时，22 个 reference 随时可加载。

### 第三步：安装完成

把文件夹放到 `~/.claude/skills/game-design/` 目录下，就完成了。

下次你说"帮我设计一个游戏"或者"这个难度曲线怎么调"，这个 Skill 就会被触发。Claude Code 瞬间变成一个读过《游戏设计的100个原理》的专业游戏设计师。

---

## 三、Agent Team 实战：设计《枢纽：天下之道》

有了游戏设计的 Skill，接下来是实战。我选了施展老师的《枢纽：3000年的中国》作为游戏素材——这本书用"多元互构"的视角重新解读中国历史，本身就是一个绝佳的策略游戏素材。

同样，《枢纽》也通过 pdf2skills 解析为了 Skill，生成了 **9 个分析框架**：

| Skill | 内容 |
|-------|------|
| cognitive-blueprint-framework | 认知蓝图如何塑造感知 |
| geographic-constraint-analysis | 地理因素作为约束而非决定论 |
| geopolitics-empire-analysis | 大国行为的双层国际秩序模型 |
| historical-evaluation-framework | 历史人物/事件的双重评价框架 |
| development-constraints-analysis | 制造业主导发展的约束分析 |
| legal-economic-systems-analysis | 普通法与大陆法的经济影响比较 |
| paradigm-shift-mechanism | 范式转换的机制分析 |
| carbon-capability-analysis | 碳排放谈判的杠杆分析 |
| document-header-identification | 文档元数据提取 |

### 阶段一：并行情报收集

我提出需求后，Claude Code 立刻启动了 **3 个 Agent 并行工作**：

| Agent | 任务 | 产出 |
|-------|------|------|
| EPUB 解析 | 提取《枢纽》书籍内容 | 七大子区域、四轮大循环、核心论点 |
| Game Design Skill | 分析游戏设计框架 | 8 阶段设计流程、22 个专项模块 |
| 原理参考 | 整理 100 个游戏设计原理 | Hick 定律、心流框架、Fitts 定律等 |

三个 Agent 各干各的，互不等待，几分钟内素材全部到位。

### 阶段二：完整设计文档

三个 Agent 交卷后，Claude Code 综合所有素材走完 **8 阶段设计流程**：

![设计全过程](images/design-process.png)

1. **概念定义** — 三根支柱：经略/博弈/演化
2. **核心循环** — 观察→权衡→决策→连锁反应（3 分钟历史决策循环）
3. **机制平衡** — 五大空间互为条件、四轮历史大循环、过渡走廊
4. **关卡体验** — 沙盒+转型点混合结构、7-10 分钟节奏
5. **视觉交互** — 水墨风、Hick 定律（每次最多 3 选项）、Fitts 定律（底部大按钮）
6. **玩家心理** — 打破"中原=中国"的确认偏差，通过玩传达"多元共生>单一统治"
7. **结局系统** — 5 种结局，最佳结局"天下枢纽"直接呼应书的核心论点
8. **技术方案** — 单文件 HTML，浏览器即玩

### 阶段三：拍板

设计文档出来后，我看了一遍——觉得方向很好，游戏的核心机制完美契合了书的论点。

> "我觉得你设计得很好啊！就按照你设计的，指挥的 agent team 干吧！进仓刺激好玩儿，又有知识趣味，靠你了啊。"

### 阶段四：并行实现

Claude Code 再次启动 **3 个内容 Agent**，同时自己写核心引擎：

| 并行任务 | 负责人 | 产出 |
|---------|--------|------|
| Era 1 事件（商周~秦汉） | Agent (Sonnet) | 8+1 个历史事件 |
| Era 2 事件（汉~唐） | Agent (Sonnet) | 8+1 个历史事件 |
| Era 3-4 事件（宋~今） | Agent (Sonnet) | 16+2 个历史事件 |
| 游戏引擎 + UI + 全部集成 | Claude Code 自己 | 828 行完整游戏 |

最终产出：一个完整的单文件 HTML 游戏。

### 游戏亮点

- **七大空间面板**：中原、草原、西域、过渡地带、高原、西南、海洋，各有兴/武/文/商四维属性
- **SVG 动态地图**：区域节点和连接线实时反映状态变化
- **历史事件卡片**：每个事件配有历史引文和三个决策选项
- **水墨风 UI**：金色主题 + 楷体字 + 渐变背景，完整的东方美学
- **多结局系统**：你的每一个决策都在塑造"何谓中国"的答案

---

## 四、拿走即用：游戏设计 Skill 下载

我把整合好的游戏设计 Skill 主文件发布到了 GitHub Gist，方便大家直接使用：

**Skill 在线地址：**
[https://gist.github.com/OrangeViolin/53ad898cdbc8734d8bb5c6a6ddf5cec4](https://gist.github.com/OrangeViolin/53ad898cdbc8734d8bb5c6a6ddf5cec4)

### 快速安装

```bash
# 1. 创建目录
mkdir -p ~/.claude/skills/game-design

# 2. 下载 skill.md
curl -L https://gist.githubusercontent.com/OrangeViolin/53ad898cdbc8734d8bb5c6a6ddf5cec4/raw/skill.md -o ~/.claude/skills/game-design/skill.md

# 3. 完成！对 Claude Code 说"帮我设计一个游戏"即可
```

### 使用方式

装好后，你可以这样和 Claude Code 对话：

- "帮我设计一个 roguelike 游戏"→ 触发完整设计流程
- "这个关卡难度曲线怎么调？" → 触发心流框架 + 动态难度专项知识
- "玩家反馈界面太复杂了" → 触发 Hick 定律 + 视觉引导诊断
- "帮我 review 这个游戏设计文档" → 触发评审模式，用 100 个原理做检查

---

## 写在最后

这个实验最让我兴奋的不是游戏本身，而是整个工作流：

**一本书 → 一套 Skill → 一个大师级助手 → 一个完整作品**

[pdf2skills.memect.cn](https://pdf2skills.memect.cn/) 把"读书"这件事变成了"装备升级"。每上传一本书，你的 Claude Code 就多一项专业技能。

而 Claude Code 的 Agent Team 机制，让你可以像项目经理一样指挥多个 Agent 并行工作——一个去解析书、一个去做设计、一个去写代码、一个去填内容。**不是你帮 AI 干活，是 AI 帮你组建了一个团队。**

试试看？把你书架上那本落灰的专业书扔进 pdf2skills，给你的 Claude Code 装上新技能，然后说一句：

> "帮我设计一个游戏。"

**《枢纽：天下之道》在线试玩：** [https://orangeviolin.github.io/pivot-game/](https://orangeviolin.github.io/pivot-game/)

游戏目前还是初版，欢迎大家体验后提建议，我会持续用 Claude Code 迭代优化。

感兴趣的朋友，可以加我微信，备注 **pdf2app**，拉你进产品群一起交流玩耍。

---

本文涉及的游戏仅为个人学习与娱乐目的，无任何商业用途。《游戏设计的100个原理》(Wendy Despain) 和《枢纽：3000年的中国》(施展) 两本书均已购买纸质版。
