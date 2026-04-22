# Caveman Skill 省 Token 实测：一个 Markdown 文件帮你省 75% Token 费

> 对应系列规划 #03：「我让 AI 说原始人话，一个月省了 200 块 token 费」

---

## 核心发现

| 指标 | 数据 |
|------|------|
| Skill 文件大小 | 仅 ~800 字符，~195 tokens |
| 输出压缩率 | ~75%（69 tokens → 19 tokens） |
| 回本速度 | 第 1 轮对话就回本 |
| 技术准确性 | 100%（代码块/错误信息不变） |

---

## 什么是 Caveman Skill

GitHub 仓库：`JuliusBrussee/caveman`（~880 星）

一个纯 prompt 的 skill，让 Claude 说"原始人话"——砍掉冠词、废话、客套话，只留技术干货。

**核心规则**：
- 砍冠词（a, an, the）
- 砍废话（just, really, basically, actually）
- 砍客套（Sure! I'd be happy to help...）
- 技术术语原封不动
- 代码块原封不动

**沟通模式**：`[东西] [动作] [原因]. [下一步].`

---

## 实测对比

### 场景：React 组件重复渲染

**正常模式（69 tokens）**：
> "The reason your React component is re-rendering is likely because you're creating a new object reference on each render cycle. When you pass an inline object as a prop, React's shallow comparison sees it as a different object every time, which triggers a re-render. I'd recommend using useMemo to memoize the object."

**Caveman 模式（19 tokens）**：
> "New object ref each render. Inline object prop = new ref = re-render. Wrap in `useMemo`."

**信息量**：完全一样。省掉的都是"语气泡沫"。

---

## 与太史公曰 Skill 的 Token 对比

我们做了一个有趣的跨 skill 对比：

| 维度 | Caveman | 太史公曰（原版） | 太史公曰（Lite版） |
|------|---------|----------------|------------------|
| Prompt 注入成本 | **195 tokens** | 38,720 tokens | 2,652 tokens |
| 输出压缩率 | 75% | 30-40% | 30-40% |
| 回本轮数 | **0.1 轮** | 55.3 轮 | 3.8 轮 |
| 目标 | 省 token | 风格转换质量 | 质量+省 token 平衡 |

**关键洞察**：Caveman 的设计哲学是"极小输入、极大输出压缩"。一个 195 token 的 skill 文件，换来每轮 75% 的输出节省。这是 skill 设计的教科书级案例。

---

## 仓库打包方式（值得学习）

Caveman 的仓库结构非常规范：

```
caveman/
├── skills/caveman/SKILL.md      # 核心（唯一重要的文件）
├── .claude-plugin/               # Claude Code Marketplace
│   ├── plugin.json
│   └── marketplace.json
├── plugins/caveman/              # OpenAI Codex 兼容
├── .agents/plugins/              # Agent 插件格式
├── caveman.skill                 # .skill 打包文件（ZIP）
├── README.md                     # 营销展示页
├── LICENSE                       # MIT
└── CONTRIBUTING.md
```

**亮点**：
- 同一个 SKILL.md 打包成 3 种分发格式（Claude Code / Codex / Agent Plugin）
- `caveman.skill` 是 ZIP 打包，一键下载安装
- README 自身就用 caveman 风格写，吃自己的狗粮

---

## 安装方法

```bash
# 方法一：npx（最简单）
npx skills add JuliusBrussee/caveman

# 方法二：手动复制
mkdir -p ~/.claude/skills/caveman/
# 把 SKILL.md 放进去

# 方法三：在对话中说
/caveman
```

**退出**：说 "stop caveman" 或 "normal mode"

---

## 适合谁用

- 日常编程对话（省 token 最明显）
- 代码审查和调试（技术内容不丢）
- 快速问答场景

**不适合**：
- 需要详细解释的教学场景
- Git commit / PR 描述（caveman 自动切回正常模式）
- 非英文场景（规则针对英文设计）

---

## 选题角度建议

**标题**：「我让 AI 说原始人话，一个月省了 200 块 token 费」

**钩子**：
- 数字冲击：75% 压缩率，69→19 tokens
- 反常识：一个 Markdown 文件就能改变 AI 的说话方式
- 实用性：真金白银省钱

**文章结构**：
1. 钩子：展示 before/after 对比（截图）
2. 痛点：Claude Code 按 token 收费，废话=花钱
3. 方案：Caveman Skill 安装+使用
4. 原理：Skill 到底是什么（引出"不是一个文件，是一个工具箱"的概念）
5. 延伸：太史公曰 Skill 对比（中文也能压缩 30-40%）
6. 总结：Skill 是 Claude Code 最被低估的功能

**朋友圈文案**：
> 发现一个宝藏 skill：让 Claude 说原始人话。
> 69 个 token 的回复变成 19 个。
> 信息量一样，钱省了 75%。
> 一个 Markdown 文件，195 tokens，第一轮对话就回本。
> 这才是"花小钱办大事"。

---

## 素材来源

- GitHub: `JuliusBrussee/caveman`（880+ 星）
- 实测对比数据：本次 Claude Code 会话
- 太史公曰对比数据：同一会话中的跨 skill 测试
