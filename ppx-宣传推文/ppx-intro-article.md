# PPX：一个工程师写给工程师的 PDF 解析引擎

## 为什么又造了一个轮子？

PDF 解析是个老问题，但市面上的方案要么太重（依赖云服务、数据出境）、要么太浅（只能提取纯文本、丢失结构）、要么太脆（遇到扫描件直接放弃）。

**PPX** 的出发点很简单：在本地 CPU 上，把一份真实世界的 PDF——混合排版、扫描图片、复杂表格、数学公式——解析成可以直接喂给下游系统的结构化数据，不依赖任何外部服务。

---

## Benchmark：数字说话

PPX 在 OmniDocBench V1.6 上测试，对比当前主流 PDF 解析方案：

| 方案 | 类型 | 模型大小 | Overall | TextEdit↓ | FormulaCDM | TableTEDS |
|------|------|:-------:|--------:|----------:|-----------:|----------:|
| MinerU2.5-Pro | 专用 VLM | 1.2B | 95.75 | 0.036 | 97.45 | 93.42 |
| GLM-OCR | 专用 VLM | 0.9B | 95.22 | 0.044 | 97.18 | 92.83 |
| PaddleOCR-VL-1.5 | 专用 VLM | 0.9B | 94.93 | 0.038 | 96.89 | 91.67 |
| **PPX** | **Hybrid** | **-** | **93.24** | **0.064** | **94.71** | **91.42** |
| Gemini 3 Pro | 通用 VLM | - | 92.91 | 0.064 | 95.99 | 89.15 |
| Gemini 3 Flash | 通用 VLM | - | 92.62 | 0.066 | 95.16 | 89.29 |
| DeepSeek-OCR 2 | 专用 VLM | 3B | 90.25 | 0.050 | 91.84 | 83.89 |
| Marker | Pipeline | - | 78.44 | 0.157 | 85.24 | 65.77 |

关键结论：

- PPX 整体准确度 **93.24**，表格识别 **91.42**，公式识别 **94.71**
- 优于 Gemini 3 Pro / Flash 等通用大模型，也优于 Marker 等传统 Pipeline 工具
- **类型是 Hybrid，无需下载任何模型权重**——专用 VLM 需要 0.9B–3B 的模型，PPX 本地模式开箱即用
- 如果接入 PPX 支持的 LLM 后端（DeepSeek/PaddleOCR-VL/GLM），精度可进一步逼近专用 VLM 榜首

> Benchmark 基于 [OmniDocBench](https://arxiv.org/abs/2412.07626)，数据集仅限研究用途。

---

## 架构：分层流水线

PPX 的核心是一条可插拔的解析流水线：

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

每一层都可以独立替换。`--backend` 参数决定识别层用本地模型还是 vLLM 托管的视觉大模型。

---

## 数据模型：对象级结构

解析结果不是一段字符串，而是一棵对象树：

```
KDocument
  └── KPage[]
        ├── pdf_chars: KChar[]     # PDF 原始字符，含逐字符坐标
        ├── vobjects: VObject[]    # 版面识别结果
        └── objects: KObject[]     # 最终解析对象
```

`KObject` 的子类覆盖了所有文档元素：

| 类型 | 说明 |
|------|------|
| `KTextbox` | 文本块，段落容器 |
| `KTable` | 表格，含 `row_num`、`col_num`、`cells[]`、`grid[][]` |
| `KFormula` | 公式，含 `latex` 字段和 `inline` 标记 |
| `KFigure` | 图片区域，含提取文件名 |
| `KPageHeader/Footer/Footnote` | 页眉页脚脚注 |
| `KChar` | 单字符，含 `bold`、`italic`、`source`(PDF/OCR)、`quad` 坐标 |

版面识别类型枚举（`VObjectType`）：

```python
TEXT / TITLE / TOC / CODE / FIGURE / CHART / TABLE / SEAL / FORMULA / INLINE_FORMULA / HEADER / FOOTER / FOOTNOTE
```

---

## 技术选型的几个关键决策

### 1. 为什么不把 opencv 和 onnxruntime 写进依赖？

这是一个刻意的工程决策，不是疏漏。

`onnxruntime` 有 `cpu`、`gpu`、`directml` 多个变体，`opencv` 有 `headless`、`contrib`、`contrib-headless` 之分。如果 PPX 在 `pyproject.toml` 里写死任意一个，就会在用户环境里制造冲突——尤其是已经装了 GPU 版本的用户。

解法：把选择权还给用户，文档里写清楚每种场景装哪个：

```bash
# CPU 环境
uv pip install onnxruntime --no-config
uv pip install opencv-contrib-python --no-config

# GPU 环境
uv pip install onnxruntime-gpu --no-config
uv pip install opencv-contrib-python --no-config

# Linux 无显示服务器（headless）
uv pip install opencv-python-headless
```

### 2. cv2 的懒加载

`images.py` 里 cv2 的导入经历了一次有意思的迭代：

```python
# 最终方案：TYPE_CHECKING 下懒加载
from __future__ import annotations
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from cv2.typing import MatLike
```

运行时不 import cv2，只在真正调用 cv2 相关函数时才触发。这让 PPX 在纯 PIL 场景下启动更快，也避免了 cv2 未安装时的 ImportError 在模块加载阶段就爆出来。

### 3. 表格解析的三档策略

表格是 PDF 解析里最难的部分。PPX 用 `--table` 参数暴露了三档：

| 模式 | 适用场景 |
|------|---------|
| `ybk` | 有边框表格，传统线检测 |
| `wbk` | 无边框表格，基于空白区域分割 |
| `llm` | 复杂跨行跨列，交给视觉大模型，保留 `colspan`/`rowspan` |
| `auto` | 自动判断，优先本地，降级到 LLM |

无边框表格支持是最近一个版本新加的，这类表格在政府文件、学术论文里极其常见，传统线检测完全失效。

### 4. Wingdings 字符的特殊处理

PDF 里用 Wingdings 字体编码的符号（常见于旧版 Word 导出）会在提取时变成乱码。PPX 内置了 Wingdings → Unicode 的映射转换（`src/memect/pdf/wingdings.py`），并内嵌了 Source Han Sans / Noto Symbols 等开源字体，确保符号渲染正确。

---

## 输出格式：坐标是一等公民

PPX 的 JSON 输出里，每个对象都带 bbox 坐标：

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

这不是锦上添花——对于 RAG 系统、文档审计、合规检查等下游场景，知道"这段文字在第几页的哪个位置"和知道"这段文字说了什么"同样重要。

实际测试文件的输出规模：

| 输入文件 | 场景 | 输出 Markdown 行数 |
|---------|------|------------------:|
| 5000页.pdf | 超大规模文档 | 130,610 行 |
| 11-有字符返回0000.pdf | 字符编码异常 | 8,511 行 |
| 6-双页-地图.pdf | 含地图/图形 | 7,793 行 |
| 14-虚线.pdf | 含虚线图形 | 4,050 行 |
| 8-局部文字为图片.pdf | 图文混排 | 3,078 行 |

---

## LLM 后端：OpenAI 兼容接口，本地 vLLM 托管

PPX 不绑定任何云服务。LLM 后端通过标准 OpenAI 兼容接口接入，用 vLLM 在本地托管：

```bash
# DeepSeek-OCR-2，约需 20GB 显存
vllm serve ./hub/deepseek-ai/DeepSeek-OCR-2 \
  --served-model-name deepseek-ocr-2 \
  --logits-processors vllm.model_executor.models.deepseek_ocr:NGramPerReqLogitsProcessor \
  --no-enable-prefix-caching \
  --gpu-memory-utilization 0.8 \
  --port 4000

ppx parse report.pdf --backend deepseek \
  --deepseek '{"base_url":"http://127.0.0.1:4000/v1","model":"deepseek-ocr-2","api_key":""}'
```

三个后端各有侧重：

| 后端 | 显存需求 | 特点 |
|------|:-------:|------|
| DeepSeek-OCR-2 | ~20GB | 精度最高，复杂版面首选 |
| PaddleOCR-VL-1.5 | ~10GB | 精度与资源的平衡点 |
| GLM-OCR | ~10GB | 支持 MTP 投机解码，推理速度更快 |

持久化配置，不用每次都敲 JSON：

```python
# conf/settings.py
settings = {
    "pdf_parser.deepseek.model.base_url": "http://127.0.0.1:4000/v1",
    "pdf_parser.paddle.model.base_url":   "http://127.0.0.1:4001/v1",
    "pdf_parser.glm.model.base_url":      "http://127.0.0.1:4002/v1",
}
```

---

## SDK 用法：Context Manager 管理模型生命周期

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

`Parser` 作为 context manager，确保模型资源在退出时自动释放——批量处理时避免显存泄漏。

---

## 能力矩阵

| 能力 | 本地默认 | DeepSeek | PaddleOCR-VL | GLM-OCR |
|------|:-------:|:--------:|:------------:|:-------:|
| 文本提取 | ✅ | ✅ | ✅ | ✅ |
| 逐字符坐标 | ✅ | ❌ | ❌ | ❌ |
| 表格 colspan/rowspan | ✅ | ✅ | ✅ | ✅ |
| 公式 → LaTeX | ✅ | ✅ | ✅ | ✅ |
| 图片区域提取 | ✅ | ✅ | ✅ | ✅ |
| 无需外部服务 | ✅ | ❌ | ❌ | ❌ |
| CUDA 加速 | ✅ | ✅ | ✅ | ✅ |

本地模式的独特优势是**逐字符坐标**——LLM 后端只能给出块级 bbox，本地 OCR 可以精确到每个字符的位置。

---

## 平台支持

| 平台 | CPU | CUDA | 备注 |
|------|:---:|:----:|------|
| Linux | ✅ | ✅ | 推荐生产环境 |
| macOS Apple Silicon | ✅ | ❌ | |
| macOS Intel | ✅ | ❌ | Python 上限 3.13，受 OpenVINO 锁定 |
| Windows | ✅ | ✅ | 社区测试 |

---

## 快速上手

```bash
uv venv -p 3.12 && source .venv/bin/activate
uv pip install memect-ppx
uv pip install onnxruntime --no-config
uv pip install opencv-contrib-python --no-config

# 解析单文件
ppx parse document.pdf -o output/

# 批量处理整个目录
ppx parse docs/ -o output/

# 指定页码范围
ppx parse report.pdf --pages "1-5,10,15-20"

# 强制使用 OCR
ppx parse scan.pdf --ocr yes
```

输出结构：

```
document.pdf.out/
├── doc.md       # 完整 Markdown
├── doc.json     # 结构化 JSON，含对象级 bbox
├── pages/       # 逐页拆分（每页独立 md + json）
└── images/      # 提取的图片区域
```

---

## 项目信息

- PyPI：`pip install memect-ppx`
- 许可：Apache-2.0，可商用，含专利授权条款
- Python：>= 3.12
- 在线体验：[pdf2x.cn](https://pdf2x.cn/)
