# 2026 年最强知识管理系统：本地 Markdown + Git + AI

> 本地文件夹 + Git 版本控制 + GitHub 协作 + AI Agent 操作 = 当前上限最高的知识管理架构。

---

## 架构一览

```
本地文件夹（全是 .md 文件）
    ↓ Git 管理
GitHub（备份 + 协作 + 版本历史）
    ↓ AI 直接读写
Claude Code / Cursor / 本地 LLM
```

**核心理念**：知识以纯文本存储，用软件工程的方式管理，让 AI 直接操作。

---

## 为什么是这套组合

### 1. 数据完全属于你

- `.md` 是纯文本，任何编辑器都能打开
- 不依赖任何平台，永远可迁移
- 本地存储 + GitHub 备份，双重保障

### 2. Git 提供的能力

| 能力 | 说明 |
|------|------|
| **版本历史** | 每次 commit 是快照，无限回溯 |
| **分支管理** | 可以有多个版本并行演进 |
| **协作机制** | 多人通过 PR 协作，冲突可控 |
| **变更追踪** | 谁改了什么，清晰可查 |

### 3. AI 时代的独特优势

**多 Agent 并发**：Claude Code 可同时启动多个子 Agent 操作同一文件夹
- Agent 1 整理某类笔记
- Agent 2 生成摘要
- Agent 3 检查链接
- 同时执行，Git 自动协调

**AI 长期记忆**：在文件夹放 `CLAUDE.md`，写入偏好和历史决策，AI 每次启动自动加载

**RAG 天然适配**：本地 Markdown 是向量化的完美数据源，Ollama + AnythingLLM 可快速搭建私有知识库问答

---

## 推荐文件结构

```
my-brain/
├── 0-Inbox/        # 快速捕捉，待整理
├── 1-Projects/     # 进行中的项目
├── 2-Areas/        # 持续关注的领域
├── 3-Resources/    # 参考资料库
├── 4-Archive/      # 已完成归档
└── .claude/        # AI 配置
    └── CLAUDE.md   # AI 记忆文件
```

---

## 工具链

| 层级 | 工具 | 作用 |
|------|------|------|
| 编辑 | Obsidian / VS Code | 日常编写 |
| 版本控制 | Git | 本地管理 |
| 远程协作 | GitHub Private Repo | 备份 + 多人协作 |
| AI 操作 | Claude Code | 直接读写文件夹 |
| 本地 LLM | Ollama + AnythingLLM | 私有 RAG |

**简化方案**：Obsidian + Obsidian Git 插件，点击按钮即可 commit/push，无需命令行。

---

## 日常只需 4 个 Git 命令

```bash
git add . && git commit -m "更新"  # 保存
git push                            # 同步到云
git pull                            # 从云拉取
git log --oneline                   # 查看历史
```

---

## 对比其他方案

| 维度 | 本方案 | 云笔记 |
|------|--------|--------|
| 数据所有权 | 100% 本地 | 存在平台 |
| AI 接入 | 直接操作 | 需 API/导出 |
| 多 Agent | 原生支持 | 不支持 |
| 版本控制 | 完整 Git | 平台提供 |
| 迁移成本 | 0 | 高 |
| 离线使用 | 完整 | 受限 |

---

## 适合谁

- 需要 AI 深度参与知识整理的人
- 重视数据所有权和长期可用性的人
- 有多设备、多人协作需求的团队
- 愿意花 1 小时学习换取长期收益的人

---

## 快速开始

1. 下载 [Obsidian](https://obsidian.md)
2. 创建 Vault 文件夹
3. 安装 Obsidian Git 插件
4. GitHub 创建 Private Repo 并连接
5. 开始写作，定期点击同步

---

*本文用这套系统写成：Obsidian 编辑，Git 管理，Claude Code 协作。*
