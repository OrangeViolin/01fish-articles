# 我们开源了一只 PPX（皮皮虾），一个面向真实生产环境的 PDF/图片解析引擎，内附评测

文档是知识系统和大语言模型系统的核心输入，但PDF/图片解析一直是一个头疼的问题，真实业务里经常遇到：

- 知识库需要把文档切成可检索、可引用的数据结构
- RAG 需要高质量预处理，不是简单的文本拼接
- Agent 消费 PDF、报告、合同、财报、论文时，需要稳定的上下文和结构
- 扫描件、图文混排、乱码 PDF、复杂表格、公式密集型文档，纯文本提取都解决不了

缺一层稳定的文档解析，下游的大模型能力、知识系统、自动化流程就很难真正落地。PPX 解决的就是这件事。

我们做文档解析这件事已经十年。十年里一直在 AI+金融方向深耕，服务上交所、北交所、深交所等监管机构，也服务多家头部银行和券商。PPX 是这些年在真实业务里沉淀下来的一套系统——在效果、可调动资源、成本之间反复权衡之后，得出的工程实践。

PPX 是一个面向真实生产环境的 PDF / 图片解析引擎，把输入文档转换为结构化 Markdown 和 JSON，保留文本、表格、图形、公式、页面坐标和版面层次。既能作为命令行工具使用，也能作为 Python 库集成到更大的文档理解系统中。

中文叫"皮皮虾"，希望这只虾，在复杂信息环境里高速感知、精准捕捉，把混乱内容拆成大模型好消化调用的结构化数据。

今天我们把它开源。欢迎大家使用。

<div class="stats">
<div>10 年|AI+金融文档深耕</div>
<div>0|专用模型权重，CPU 可跑</div>
</div>

<div class="pullquote" data-author="PPX 工程团队">
PPX 是这些年在真实业务里沉淀下来的一套系统——在效果、可调动资源、成本之间反复权衡之后，得出的工程实践。
</div>


## 如何安装使用

支持 `uv` 和 `pip`：

```bash
uv pip install memect-ppx onnxruntime opencv-contrib-python
# 或
pip install memect-ppx onnxruntime opencv-contrib-python
```

基础用法：

```bash
# 解析单文件
ppx parse document.pdf -o output/

# 批量处理目录
ppx parse docs/ -o output/

# 指定页码范围
ppx parse report.pdf --pages "1-5,10,15-20"

# 强制 OCR
ppx parse scan.pdf --ocr yes
```

输出结构：

```
document.pdf.out/
├── doc.md       # 完整 Markdown
├── doc.json     # 结构化 JSON，含对象级 bbox
├── pages/       # 逐页拆分
└── images/      # 提取的图片区域
```

## 核心能力

- 文本提取与 OCR 自动切换
- 图文混排文档解析
- 表格结构识别，保留 `colspan` / `rowspan`
- 公式提取并转为 LaTeX
- 页面对象级坐标输出
- 本地默认后端与多种大模型后端切换

## 一个直观的例子

真实业务里常见、也比较难处理的一类混合场景：表格主体是可编辑文字，但表头大部分区域是图片。只做纯文本提取会丢表头；只当图片处理又会损失主体里的可用文字。PPX 要做的是同时保留结构和可用内容。

### 输入文档局部

![输入文档局部](../release/assets/局部图片/ori_image.png)

### Markdown 输出

![Markdown 输出](../release/assets/局部图片/pdf2md.png)

### JSON 输出

![JSON 输出](../release/assets/局部图片/pdf2json.png)

## 再看一个扫描件表格

扫描件表格也是常见输入。难点不在于"有没有文字"，而在扫描质量、版面结构、表格边界和内容重建能不能稳定。

### Markdown 输出

![英文扫描件 Markdown 输出](../release/assets/英文扫描件表格解析/pdf2md.png)

### JSON 输出

![英文扫描件 JSON 输出](../release/assets/英文扫描件表格解析/pdf2json.png)

这类场景贴近知识库录入、历史资料数字化、报表归档和批量文档处理——扫描件中的表格能被恢复成结构化数据，下游检索、切分、问答链路才会稳定。

## 评测：OmniDocBench 上的数字

我们在 OmniDocBench（OpenDataLab 公开文档解析评测集，arXiv:2412.07626）上做了完整对比，截取 Overall 78 分以上的方案：

| Method | Model Type | Size | Overall | TextEdit ↓ | FormulaCDM | TableTEDS | TableTEDS-S | Read OrderEdit ↓ |
|---|---|:---:|---:|---:|---:|---:|---:|---:|
| MinerU2.5-Pro | Specialized VLMs | 1.2B | 95.75 | 0.036 | 97.45 | 93.42 | 95.92 | 0.12 |
| GLM-OCR | Specialized VLMs | 0.9B | 95.22 | 0.044 | 97.18 | 92.83 | 95.39 | 0.133 |
| PaddleOCR-VL-1.5 | Specialized VLMs | 0.9B | 94.93 | 0.038 | 96.89 | 91.67 | 94.37 | 0.13 |
| **PPX** | **Hybrid** | **-** | **94.51** | **0.048** | **96.12** | **91.85** | **94.35** | **0.128** |
| PaddleOCR-VL | Specialized VLMs | 0.9B | 94.18 | 0.040 | 95.91 | 90.65 | 93.74 | 0.135 |
| Youtu-Parsing | Specialized VLMs | 2.5B | 93.74 | 0.044 | 93.63 | 92.02 | 95.00 | 0.116 |
| Ovis2.6-30B-A3B | General VLMs | 30B | 93.70 | 0.035 | 95.17 | 89.44 | 92.40 | 0.135 |
| Logics-Parsing-v2 | Specialized VLMs | 4B | 93.33 | 0.041 | 95.65 | 88.42 | 91.98 | 0.137 |
| FireRed-OCR | Specialized VLMs | 2B | 93.26 | 0.037 | 95.44 | 88.04 | 91.06 | 0.131 |
| MinerU-2.5 | Specialized VLMs | 1.2B | 93.04 | 0.045 | 95.77 | 87.88 | 91.47 | 0.13 |
| Gemini 3 Pro | General VLMs | - | 92.91 | 0.064 | 95.99 | 89.15 | 92.96 | 0.165 |
| Gemini 3 Flash | General VLMs | - | 92.62 | 0.066 | 95.16 | 89.29 | 93.51 | 0.172 |
| dots.ocr | Specialized VLMs | 3B | 90.77 | 0.048 | 89.95 | 87.18 | 90.58 | 0.138 |
| DeepSeek-OCR 2 | Specialized VLMs | 3B | 90.25 | 0.050 | 91.84 | 83.89 | 87.75 | 0.144 |
| HunyuanOCR | Specialized VLMs | 1B | 89.95 | 0.088 | 87.68 | 91.01 | 93.23 | 0.171 |
| Qwen3-VL-235B | General VLMs | 235B | 89.78 | 0.063 | 92.55 | 83.07 | 86.75 | 0.166 |
| GPT-5.2 | General VLMs | - | 86.59 | 0.114 | 88.21 | 82.95 | 87.93 | 0.193 |
| Kimi K2.5 | General VLMs | 1T | 84.53 | 0.107 | 83.50 | 80.76 | 84.00 | 0.211 |
| InternVL3.5-241B | General VLMs | 241B | 83.76 | 0.130 | 89.95 | 74.35 | 79.78 | 0.215 |
| Marker | Pipeline Tools | - | 78.44 | 0.157 | 85.24 | 65.77 | 73.24 | 0.243 |

几个对着数字看的点：

- PPX 的 Model Size 栏是「-」，零专用模型权重，CPU 可跑
- Overall 94.51，榜单第 4 位，高于多个 0.9B–4B 的专用 VLM
- 高于 Gemini 3 Pro / Flash，也高于 235B 的 Qwen3-VL、241B 的 InternVL3.5、1T 的 Kimi K2.5
- 传统 Pipeline 方案 Marker 的参照位置是 78.44

PPX 在零权重、CPU 可跑的前提下到 94.51，走的是工程路径，在效率，可调配资源（很多场景无法调配GPU）以及成本当中权衡迭代。

### 榜单之外想多说一句

公开评测集终究只是一个切片。OmniDocBench 覆盖的文档类型和真实业务里遇到的文档还是有差距——尤其是复杂金融文档：跨页的合并单元格报表、附注脚注穿插的风险提示、带印章水印的监管披露、几十页连着的明细科目表。这类材料既考验版面分析，也考验对噪声的容忍度，公开榜单里不太容易见到。

这些年我们处理的大多是这类文档，所以优化也一直是冲着"榜单看不到但真实业务里会爆的地方"去的——无边框表格的新策略、跨页表格的续接、页眉页脚脚注的剥离、Wingdings 和老 Word 的字符映射、扫描件里印章水印的规避、财务报表里空值单元格的语义识别。这些能力不一定在公开 benchmark 上体现得很明显，但一跑上市公司年报、募集说明书、监管披露，差距立刻就出来。

所以 94.51 这个数字只是一个参考。更靠谱的判断方式是：把你手头最难啃的那份文档扔进去跑一遍，看输出结果下游能不能直接用。

<div class="pullquote" data-author="十年金融文档实战">
公开评测集终究只是一个切片。把你手头最难啃的那份文档扔进去跑一遍，看输出结果下游能不能直接用——这才是更靠谱的判断方式。
</div>

| 场景 | 更适合 |
|---|---|
| 本地 CPU 可跑、零权重开箱、嵌入现有 Python 服务 | PPX 默认 Hybrid 模式 |
| 私有化部署、数据不出域、要专用 VLM 精度 | PPX + DeepSeek / PaddleOCR-VL / GLM 后端 |
| 复杂金融文档、跨页报表、监管披露、富文档解析 | PPX（业务场景原生优化） |

Benchmark 基于 [OmniDocBench](https://arxiv.org/abs/2412.07626)，数据集仅限研究用途。

## 一个真实文档的实测：markitdown 对比

公开榜单之外，我们还用一份真实业务文档做了端到端对比。

测试文档：中化国际 2022 年度第五期超短期融资券募集说明书，190 页 PDF。这类募集说明书是知识库、合规检索、RAG 问答非常典型的输入——有目录、有大量跨页表格、有扫描件插页、有财务报表、有风险提示。

同一份文档分别喂给 microsoft/markitdown（40k star，定位是 utility for converting various files to Markdown）和 PPX：

![测试对比示意](../ppx/release/assets/markitdown/image.png)

markitdown：

- 190 页 1 秒内跑完，速度快
- 表格结构乱，没还原成可用的 markdown 表格
- 没有暴露指定页码解析的参数
- 版面格式不保证，不支持 bbox
- 默认不支持扫描件，全扫描 PDF 输出是空的，必须接入大模型走 OCR

PPX：

- 文本、表格、扫描件插页都进入结构化输出
- 表格保留 `colspan` / `rowspan`，RAG / 知识库可直接消费
- 每个对象带 bbox 坐标，支持回到原文定位
- 扫描件走本地 RapidOCR，不需要外部大模型
- 支持 `--pages` 指定页码范围

markitdown 的 README 写得很清楚：一个格式转换 utility，底下用 pdfminer、openpyxl，定位是"能跑、能看、够演示"。表格结构、扫描件 OCR、版面分析、坐标输出，不在它的设计范围里。

但下游要做 RAG、知识库、Agent 文档接入——需要可消费、可切分、可引用、可回溯原文的结构化输出——utility 层面就不够。这也是我们把 PPX 独立做出来、并开源的直接原因。

<div class="pullquote" data-author="关于定位">
utility 能把 PDF "转" 成文本，engine 要把 PDF "还原" 成可被下游系统消费、切分、引用、回溯的结构化对象。这是 PPX 与 markitdown 的根本差异。
</div>

## 为什么它适合当前的热点场景

今天很多团队做的事情本质上都依赖文档结构化：

- 大语言模型应用中的文档接入
- 企业知识库建设
- RAG 文档预处理
- Agent 的知识消费与外部文档访问
- 报告、论文、合同、财报等复杂 PDF 解析
- 文档服务化和批量处理流水线

共同点是结果要稳定、可消费、适合下游继续处理。PPX 的设计围绕这个目标展开。

## 设计思路

"默认本地 + 可选大模型增强"的双路径：

- 隐私敏感、离线部署、快速接入 → 默认本地后端
- 复杂版面、高精度 → 切到 DeepSeek-OCR / PaddleOCR-VL / GLM-OCR

不绑死单一推理栈，也让开发者先低门槛跑通，再按需升级。

## 架构：分层流水线

```
PDF / Image
    │
    ▼
[PyMuPDF]  ←── 原生文本提取 + 坐标
    │
    ├── 文本层完整？ ──Yes──▶ 直接结构化
    │
    └── No（扫描件 / 乱码）
         │
         ▼
    [RapidOCR + RapidLayout]  ←── 本地 CPU OCR + 版面分析
         │
         ├── 表格区域 ──▶ [table-cls 分类] ──▶ 有边框/无边框/LLM
         ├── 公式区域 ──▶ [rapid-latex-ocr]
         └── 图片区域 ──▶ 裁剪保存
              │
              ▼
         [可选 LLM 后端]
         DeepSeek-OCR / PaddleOCR-VL / GLM-OCR
              │
              ▼
         Markdown + JSON（含 bbox 坐标）
```

每一层都可独立替换。`--backend` 参数决定识别层走本地模型还是 vLLM 托管的视觉大模型。

## 数据模型：对象级结构

解析结果不是一段字符串，而是一棵对象树：

```
KDocument
  └── KPage[]
        ├── pdf_chars: KChar[]     # PDF 原始字符，含逐字符坐标
        ├── vobjects: VObject[]    # 版面识别结果
        └── objects: KObject[]     # 最终解析对象
```

`KObject` 子类：

| 类型 | 说明 |
|---|---|
| `KTextbox` | 文本块，段落容器 |
| `KTable` | 表格，含 `row_num`、`col_num`、`cells[]`、`grid[][]` |
| `KFormula` | 公式，含 `latex` 字段和 `inline` 标记 |
| `KFigure` | 图片区域，含提取文件名 |
| `KPageHeader / Footer / Footnote` | 页眉页脚脚注 |
| `KChar` | 单字符，含 `bold`、`italic`、`source`（PDF/OCR）、`quad` 坐标 |

版面识别枚举（`VObjectType`）：

```
TEXT / TITLE / TOC / CODE / FIGURE / CHART / TABLE / SEAL
FORMULA / INLINE_FORMULA / HEADER / FOOTER / FOOTNOTE
```

保留这些结构，下游可以直接按段落切分、按表格重建、按公式 LaTeX 渲染、按页眉页脚过滤，不需要再反推。

## 几个工程决策

### 1. opencv 和 onnxruntime 不写进依赖

刻意的工程决策，不是疏漏。`onnxruntime` 有 cpu / gpu / directml 多个变体，`opencv` 有 headless / contrib 之分。写死任意一个，都会在用户环境里制造冲突。做法是把选择权交给用户：

```bash
# CPU
uv pip install onnxruntime opencv-contrib-python

# GPU
uv pip install onnxruntime-gpu opencv-contrib-python

# Linux headless
uv pip install opencv-python-headless
```

### 2. cv2 的 TYPE_CHECKING 懒加载

```python
from __future__ import annotations
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from cv2.typing import MatLike
```

运行时不 import cv2，只在真正调用相关函数时才触发。纯 PIL 场景启动更快，cv2 未装时也不会在模块加载阶段报错。

### 3. 表格解析三档策略

| 模式 | 适用场景 |
|---|---|
| `ybk` | 有边框表格，传统线检测 |
| `wbk` | 无边框表格，基于空白区域分割 |
| `llm` | 复杂跨行跨列，交给视觉大模型 |
| `auto` | 自动判断，优先本地，降级到 LLM |

无边框表格是最近新增的支持——这类表格在政府文件、学术论文里极其常见，传统线检测完全失效。

### 4. Wingdings 字符处理

旧版 Word 导出的 PDF 里，Wingdings 编码的符号提取时会变乱码。PPX 在 `src/memect/pdf/wingdings.py` 内置了 Wingdings → Unicode 的完整映射，并内嵌 Source Han Sans、Noto Symbols 等开源字体。这类问题不在主流 benchmark 覆盖范围内，但在政府文件、律所合同、老版 Word 材料里极其常见。

## 坐标是一等公民

JSON 输出里每个对象都带 bbox：

```json
{
  "type": "table",
  "page": 1,
  "bbox": [72.0, 120.5, 540.0, 380.2],
  "content": "| 列1 | 列2 |\n|-----|-----|\n| A  | B   |",
  "cells": [
    {"row": 0, "col": 0, "rowspan": 1, "colspan": 2, "text": "标题行"}
  ]
}
```

对 RAG、文档审计、合规检查等场景，"这段文字在第几页哪个位置"和"这段文字说了什么"同样重要。

仓库实测文件的输出规模：

| 输入文件 | 场景 | 输出 Markdown 行数 |
|---|---|---:|
| 5000页.pdf | 超大规模文档 | 130,610 |
| 11-有字符返回0000.pdf | 字符编码异常 | 8,511 |
| 6-双页-地图.pdf | 含地图 / 图形 | 7,793 |
| 14-虚线.pdf | 含虚线图形 | 4,050 |
| 8-局部文字为图片.pdf | 图文混排 | 3,078 |

5000 页 PDF 一次跑完、输出 13 万行；字符编码异常的文件不崩溃、产出 8 千行可用结果。

## LLM 后端：OpenAI 兼容接口，本地 vLLM 托管

PPX 不绑定任何云服务。LLM 后端通过 OpenAI 兼容接口接入，vLLM 本地托管：

```bash
# DeepSeek-OCR-2，约需 20GB 显存
vllm serve ./hub/deepseek-ai/DeepSeek-OCR-2 \
  --served-model-name deepseek-ocr-2 \
  --port 4000

ppx parse report.pdf --backend deepseek \
  --deepseek '{"base_url":"http://127.0.0.1:4000/v1","model":"deepseek-ocr-2"}'
```

| 后端 | 显存需求 | 特点 |
|---|:---:|---|
| DeepSeek-OCR-2 | ~20GB | 精度最高，复杂版面首选 |
| PaddleOCR-VL-1.5 | ~10GB | 精度与资源的平衡点 |
| GLM-OCR | ~10GB | 支持 MTP 投机解码，速度更快 |

不接后端也行，本地 CPU 默认模式在 OmniDocBench 上跑到 94.51。本地模式还有一个 LLM 后端做不到的事：逐字符坐标——LLM 后端只能给块级 bbox，本地 OCR 精确到每个字符，对 PDF 审计、合规检查、签名定位等场景更友好。

## SDK 用法

`Parser` 作为 context manager 管理模型生命周期，批量处理时避免显存泄漏：

```python
from memect.pdf.parser import Parser
from memect.pdf.base import KDocument, KDocumentFactory

# 单文件
with Parser() as parser:
    doc = KDocument("/path/your.pdf")
    parser.parse(doc)

# 批量，多进程
docs = [KDocumentFactory(p, params=None) for p in pdf_paths]
Parser.batch(docs, max_workers=4)
```

## 能力矩阵与平台支持

| 能力 | 本地默认 | DeepSeek | PaddleOCR-VL | GLM-OCR |
|---|:---:|:---:|:---:|:---:|
| 文本提取 | ✅ | ✅ | ✅ | ✅ |
| 逐字符坐标 | ✅ | ❌ | ❌ | ❌ |
| 表格 colspan / rowspan | ✅ | ✅ | ✅ | ✅ |
| 公式 → LaTeX | ✅ | ✅ | ✅ | ✅ |
| 图片区域提取 | ✅ | ✅ | ✅ | ✅ |
| 无需外部服务 | ✅ | ❌ | ❌ | ❌ |
| CUDA 加速 | ✅ | ✅ | ✅ | ✅ |

| 平台 | CPU | CUDA | 备注 |
|---|:---:|:---:|---|
| Linux | ✅ | ✅ | 推荐生产环境 |
| macOS Apple Silicon | ✅ | ❌ |  |
| macOS Intel | ✅ | ❌ | Python 上限 3.13 |
| Windows | ✅ | ✅ | 社区测试 |

## 项目入口

- GitHub：<https://github.com/memect/memect-ppx>
- PyPI：`pip install memect-ppx`
- 产品站：<https://pdf2x.cn/>
- 小程序：`#小程序://PDF2x/fXZ4o2YV4BwU7Vg`
- 许可：PolyForm Noncommercial License 1.0.0（个人/研究/非商业免费，商用请联系我们）
- Python：>= 3.12

快速体验走产品站或小程序；本地部署、二次开发、集成到自有系统，走开源仓库或 PyPI。

### 关于许可

PPX 采用 **PolyForm Noncommercial License 1.0.0**。选这个许可是因为它措辞直接、意图清楚。

| 使用场景 | 是否免费 |
|---|:---:|
| 个人学习、研究、兴趣项目 | ✅ 免费 |
| 学术研究、教学、论文复现 | ✅ 免费 |
| 企业内部评估、POC、技术选型 | ✅ 免费 |
| 集成进对外收费的产品或服务 | ❌ 需商业许可 |
| 托管为 SaaS 对外提供 | ❌ 需商业许可 |
| 任何直接或间接产生商业收入的用途 | ❌ 需商业许可 |

商业授权咨询请联系我们：<licensing@memect.com>（或通过交流群联系）。

我们做这件事十年，一直在服务监管机构和金融头部客户，商业授权这条线会长期维护。把非商用场景完全放开、把商用做成可持续的服务——这是我们觉得更诚实的做法。

## 为什么选择现在开源

我们希望 PPX 不只是一个内部工具，而是能在更广文档场景中被验证、被改进、被复用的开源基础能力。

- 让更多开发者直接试用、部署、接入
- 让问题暴露得更充分，能力迭代更快
- 让文档解析这类底层能力更透明、更可复现
- 让项目逐步沉淀成可持续维护的基础设施

## 欢迎一起参与

如果你正在做这些方向，欢迎关注和参与：

- 大语言模型文档接入
- 知识库和 RAG 预处理
- Agent 的文档消费与知识访问
- OCR 和文档理解
- 复杂 PDF 解析
- 表格恢复与结构化输出

参与方式：

- 提交 Issue 反馈问题和需求
- 提交 Pull Request 改进能力或文档
- 补充公开可分发的测试样例
- 分享真实使用场景和效果反馈

## 交流群

扫码加入 PPX 开发者交流群，一起聊文档解析、RAG、知识库、AI+金融等话题。

![PPX 交流群二维码](../release/assets/交流群二维码.png)

> 二维码图片请替换：把你的群二维码 PNG 放到 `文章/ppx-宣传推文/release/assets/交流群二维码.png` 即可自动显示。

---

**调研 & 撰写**：AI（Claude）协作整理
**主导 & 审校**：01fish（memect）