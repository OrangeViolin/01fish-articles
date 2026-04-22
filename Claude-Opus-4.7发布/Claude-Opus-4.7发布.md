# Claude Opus 4.7 正式发布

Claude Opus 4.7 现已全面上线。

它在高级软件工程领域——尤其是高难度任务上——相比 Opus 4.6 有了显著提升。你可以放心地把棘手的编码工作交给它。这个模型能处理复杂的、长时间运行的任务，严格遵循指令，并在汇报结果前主动验证自己的输出。

视觉能力大幅增强，支持更高分辨率图像。在界面、幻灯片和文档生成等专业任务上，产出质量更高。虽然综合能力不及 Claude Mythos Preview，但在多个基准测试中都有提升。

## 安全与网络安全

继 Project Glasswing 发布 AI 与网络安全风险相关公告后，Opus 4.7 是 Anthropic 首次在较低能力模型上部署新型网络安全防护措施——为更广泛的 Mythos 发布做铺垫。该模型内置了对高风险网络安全请求的自动检测与拦截机制。安全研究人员可通过「网络安全验证计划」（Cyber Verification Program）获取合法用途的访问权限，如漏洞研究和渗透测试。

## 可用性与定价

- **全线产品可用**：Claude 全系列产品
- **API 渠道**：Claude API、Amazon Bedrock、Google Cloud Vertex AI、Microsoft Foundry
- **API 模型标识符**：`claude-opus-4-7`
- **定价**：输入 $5 / 百万 token，输出 $25 / 百万 token（与 Opus 4.6 一致）

## 早期用户反馈

27 家机构的测试反馈，涵盖多个行业。

### 性能提升

> "在规划阶段就能发现自身的逻辑缺陷"，加速了执行效率。

> "在我们的 93 项编码基准测试中，Claude Opus 4.7 比 Opus 4.6 的解决率提升了 13%。"
> ——**Capo**，Mario Rodriguez，首席产品官

> "比 Opus 4.6 多解决了 3 倍的生产任务。"
> ——**Rakuten**，Yusuke Kaji，AI 业务总经理

> "在我们的视觉精度基准测试中达到了 98.5%。"
> ——**XBOW**，Oege de Moor，CEO

> "通过了此前所有 Claude 模型都无法完成的终端和并发场景任务。"
> ——**Qodo**，Itamar Friedman，联合创始人兼 CEO

### 能力亮点

> "Claude Opus 4.7 是一个非常出色的编码模型，尤其在自主性和更具创造性的推理方面。"
> ——**Cursor**，Michael Truell，联合创始人兼 CEO

> "代码质量更高，包装函数和脚手架代码更少。"

> "多模态理解有重大提升……从化学结构式的识别开始。"
> ——**Solve Intelligence**，Sanj Ahilan，首席研究官

> "文档推理能力显著增强，错误率比 Opus 4.6 减少了 21%。"
> ——**Databricks**，Hanlin Tang，神经网络 CTO

> "在 BigLaw Bench 上的实质准确率达到 90.9%。"
> ——**Harvey**，Niko Grupen，应用研究负责人

> "对于 Hex 来说，Claude Opus 4.7 是我们评估过的最强模型……低 effort 的 Opus 4.7 大致相当于中 effort 的 Opus 4.6。"
> ——**Hex**，Caitlin Colgrove，联合创始人兼 CTO

### 可靠性与效率

> "工具调用错误减少约三分之一。"

> "错误恢复和任务执行的连贯性更好。"

> "长上下文性能更加稳定。"

> "指令遵循度提高，且能诚实地承认自身局限。"

> "对于复杂的多步骤工作流，Claude Opus 4.7 明显更强：比 Opus 4.6 提升了 14%。"
> ——**Notion**，Sarah Sachs，AI 负责人

> "我们在核心编排 Agent 的工具调用和规划准确率上看到了两位数的提升。"
> ——**Hebbia**，Adithya Ramanathan，应用研究负责人

> "Claude Opus 4.7 在三个生产差异化指标上表现出色：循环阻抗、一致性。"
> ——**Genspark**，Kay Zhu，联合创始人兼 CTO

### 更多反馈

> "在早期测试中，我们看到 Claude Opus 4.7 为我们的开发者带来了显著飞跃的潜力。"
> ——**Braintree (PayPal)**，Clarence Huang，技术副总裁

> "对 Replit 来说，升级到 Claude Opus 4.7 是一个轻松的决定……在日志分析等任务上更高效、更精准。"
> ——**Replit**，Michele Catasta，总裁

> "Claude Opus 4.7 在这方面进一步推进，成为市场上最先进的模型。"
> ——**Codeium**，Igor Ostrovsky，联合创始人兼 CTO

> "Claude Opus 4.7 在多步骤工作中展现了我们见过的最强效率基线。"
> ——**Bridgewater Associates**，Michal Mucha，首席 AI 工程师

> "Claude Opus 4.7 将模型的能力推向了新的边界……市场领先的性能。"
> ——**Scale AI**，Jeff Wang，CEO

> "对 Vercel 来说是扎实的升级，没有任何退步……比 Opus 4.6 更正确、更完整。"
> ——**Vercel**，Joe Haddad，杰出软件工程师

> "在 CodeRabbit 的代码审查工作中，Claude Opus 4.7 是我们测过最锋利的模型。"
> ——**CodeRabbit**，David Loker，AI 副总裁

> "Claude Opus 4.7 对 Warp 来说是有意义的提升……搞定了一个 Opus 4.6 无法解决的棘手并发 bug。"
> ——**Warp**，Zach Lloyd，创始人兼 CEO

> "Claude Opus 4.7 是全球最强的仪表盘和数据密集型界面构建模型。"
> ——**Retool**，Aj Orbach，联合创始人兼 CEO

> "Claude Opus 4.7 是我们测试过的最强模型……最大的提升出现在推理深度上。"
> ——**Quantium**，Ben Chan，首席 AI 官

> "Claude Opus 4.7 感觉是智力上的真正飞跃……自 Sonnet 3.7 以来我们见过的最干净的进步。"
> ——**Hugging Face**，Ben Lafferty，高级工程师

> "任务成功率提升了 10% 到 15%……工具错误更少。"
> ——**Factory Droids**，Leo Tchourakov，技术团队成员

> "Claude Opus 4.7 自主从零构建了一个完整的 Rust 文本转语音引擎。"
> ——**Astrowood**，Sean Ward，CEO 兼联合创始人

> "在 Agent 团队工作流中表现突出……更强的角色保真度和指令遵循能力。"
> ——**Ramp**，Austin Ray，软件工程师

> "对 Bolt 的长时间应用构建工作来说，Claude Opus 4.7 明显优于 Opus 4.6。"
> ——**Bolt**，Eric Simons，CEO 兼创始人

## 基准测试

Opus 4.7 在多个领域的基准测试中均有提升。

![基准测试总览](https://www-cdn.anthropic.com/images/4zrzovbb/website/d434d15757c6abac1122af483617741776d5a114-2600x2638.png)

### 办公任务

![办公任务基准](https://www-cdn.anthropic.com/images/4zrzovbb/website/9299f8b86c69359c31d15dbece4545e628bddc34-1920x1080.png)

### 视觉能力

![视觉能力基准](https://www-cdn.anthropic.com/images/4zrzovbb/website/e97dffe5ee2a8764d5f122578f2ad8cde957070e-1920x1080.png)

### 文档推理

![文档推理基准](https://www-cdn.anthropic.com/images/4zrzovbb/website/d94e5f5a3eabe4261f0102528f44200c6b92f4e1-1920x1080.png)

### 长上下文推理

![长上下文推理基准](https://www-cdn.anthropic.com/images/4zrzovbb/website/186551e6352bcfb4f9880b46ab41a9a381c15c4a-1920x1080.png)

### 生物学

![生物学基准](https://www-cdn.anthropic.com/images/4zrzovbb/website/925c2e9b8c5b01825b167dd188286e266f3ef2c8-1920x1080.png)

### 长期连贯性

![长期连贯性基准](https://www-cdn.anthropic.com/images/4zrzovbb/website/d6b081334e5c673cf0ab1f6e014c55bb46d17db9-1920x1080.png)

### 编程

![编程基准](https://www-cdn.anthropic.com/images/4zrzovbb/website/34fc5568d8026abba82f18fccfb436f0419d7e40-1920x1080.png)

## 技术规格

### 视觉能力

- 支持长边最高 2,576 像素的图像（约 375 万像素）
- 比此前的 Claude 模型提升超过 3 倍
- 支持精细的计算机操控 Agent 和数据提取任务

### 分词器更新

- 新的分词器改进了文本处理
- 同样的输入大约映射到 1.0-1.35 倍的 token（取决于内容）
- 需要在 token 用量规划中考虑这一变化

### Effort 等级

新增 `xhigh`（"特高"）effort 等级，介于 `high` 和 `max` 之间，提供更精细的推理-延迟权衡控制。Claude Code 的默认 effort 已提升至 `xhigh`。

### 新功能

- **任务预算（Task Budgets）**：公测功能，开发者可指导长时间运行中的 token 消耗
- **Ultrareview 命令**：Claude Code 中的 `/ultrareview` 斜杠命令，生成专门的审查会话以识别 bug 和设计问题
- **Auto Mode 扩展**：现已向 Max 计划用户开放，支持自主决策，减少打断

## 安全与对齐评估

**整体概况**：Opus 4.7 展现出与 Opus 4.6 相似的安全特性，欺骗行为、谄媚倾向和滥用配合率均较低。在诚实度和抵御 prompt 注入攻击方面有所提升。在管控物质的减害建议方面存在轻微不足。

![安全评估](https://www-cdn.anthropic.com/images/4zrzovbb/website/3a5b5c3eedb539fe20bc8dd1ecfc952c447000b8-1920x1080.png)

**对齐结论**："总体上对齐良好、值得信赖，但行为尚未完全理想。"

**对比说明**：根据评估，Mythos Preview 仍然是对齐程度最高的模型。

## 迁移指南

- 从 Opus 4.6 直接升级
- 指令遵循行为的变化可能需要重新调整 prompt
- 在内部编码评估中观察到 token 用量的优化
- 详细的升级建议请参阅迁移指南

![Token 使用效率](https://www-cdn.anthropic.com/images/4zrzovbb/website/ff97ab0f2a5f3a243da02398f97dec1ac99b526a-3840x2160.png)

## Claude Code 更新

- **Ultrareview 功能**：Pro/Max 用户每人 3 次免费审查
- **Auto Mode**：扩展到更多用户
- **默认 effort 提升**：升至 xhigh

---

**调研 & 翻译**：AI（Claude）
**主导 & 审校**：01fish
**原文**：[Anthropic 官方博客](https://www.anthropic.com/news/claude-opus-4-7)
