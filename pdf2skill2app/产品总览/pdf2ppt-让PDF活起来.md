# GitHub 2k+ star 的 notebooklm-skill，现在能直接出 PPT 了

先说 [notebooklm-skill](https://github.com/PleasePrompto/notebooklm-skill) 是什么。

你有一堆乱七八糟的资料——研报、论文、产品文档、会议纪要、竞品分析... 散落在各个角落。

以前想从里面找点东西，要么靠记忆，要么挨个翻，要么喂给 AI 让它读（然后它开始幻觉）。

**notebooklm-skill 的玩法是这样的：**

1. 把资料全扔进 Google NotebookLM，变成你的私人知识库
2. 装上这个 skill，Claude Code 就能直接查你的知识库
3. 你在命令行里问，它去 NotebookLM 里找，答案直接返回

**爽在哪？**

- **不用复制粘贴**：以前要在浏览器和编辑器之间来回切，现在 Claude 直接帮你问
- **答案有出处**：基于你上传的文档回答，不是瞎编的，幻觉大幅减少
- **多文档关联**：50+ 份资料它能帮你串起来，找到你自己都忘了的关联

一堆死资料，突然就活了。

---

## 但有个问题

NotebookLM 的输出，**改不了**。

生成的总结是 PDF，导出的内容是 PDF。想加点自己的想法？想调整一下结构拿去汇报？

抱歉，PDF 是死的。

---

## 现在，PDF 也能活了

我们在 notebooklm-skill 的基础上往前走了一步：

```
资料 → NotebookLM → PDF → PPT（可编辑）
```

最后一环补上了。

用 [insightdoc.cn](https://insightdoc.cn) 把 PDF 转成 PPT，格式保留，字体颜色布局都在。打开就能改。

---

## 完整工作流长这样

**第一步**：把资料扔进 NotebookLM（研报、论文、会议纪要、产品文档...）

**第二步**：用 Claude Code + notebooklm-skill 直接查询，不用复制粘贴

**第三步**：让 NotebookLM 生成总结，导出 PDF

**第四步**：用 insightdoc.cn 转成 PPT

**第五步**：打开 PPT，加上你的判断和想法，搞定

以前做个汇报材料，光整理资料就要半天。现在？十几分钟，而且内容是 AI 帮你从源文档里提炼的，不是瞎编的。

---

## 为什么这个组合很香

| 环节 | 工具 | 解决的问题 |
|------|------|-----------|
| 知识库 | NotebookLM | 把乱七八糟的资料变成可查询的知识库 |
| 查询 | notebooklm-skill | 不用复制粘贴，Claude 直接问 |
| 输出 | insightdoc.cn | PDF 变成可编辑的 PPT |

三个工具串起来，从"一堆资料"到"可以拿去汇报的 PPT"，全程不用手动整理。

---

## 工具地址

- **notebooklm-skill**：[github.com/PleasePrompto/notebooklm-skill](https://github.com/PleasePrompto/notebooklm-skill)
- **PDF 转 PPT**：[insightdoc.cn](https://insightdoc.cn)（限时免费）

第一个是开源的，第二个目前免费，趁现在多用用。

---

*NotebookLM 解决了"问"的问题，我们解决了"改"的问题。*

*资料终于能流动起来了。*
