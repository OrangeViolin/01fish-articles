# PPX 推文生图提示词（GPT / DALL·E 3 用）

> 一次性给 GPT 6 张图：1 张头图 + 5 张文内配图。
> 风格统一：01fish 墨绿体系 + 工程硬核气质 + 克制中国风。
> 生图完毕后我会帮你插回文章对应位置。

---

## 通用视觉 DNA（先给 GPT 看一次，后面每张图都复用）

```
STYLE GUIDE (applies to all images in this series):

- Color palette (STRICT):
  - Primary: deep ink green #1A3328 (85% of the frame)
  - Paper cream base: #F2EDE3 (background, whitespace)
  - Accent fish-red: #C44536 (used for ONLY ONE focal point per image, max 5% area)
  - Secondary: moss gray #7A8C80, deep ink #0F1F18, pale jade #D4DDD7
- Mood: engineering-precision meets quiet oriental restraint. Think:
  MIT Technology Review × Muji × Chinese ink painting, but digital.
- Composition: flat vector illustration, generous whitespace,
  geometric precision, subtle paper-texture grain on cream background.
- Typography inside image: minimal. If any text appears, use monospace
  or sans-serif Chinese (思源黑体 style), tiny scale, dark ink color.
- What to AVOID:
  - No gradients other than subtle paper grain
  - No neon, no cyberpunk, no 3D glossy render
  - No stock-photo people, no clip-art
  - No emoji, no cartoon faces
  - No pure white background (always cream #F2EDE3)
  - No red/green color-blindness-hostile combinations
- Aspect ratio: specified per image below.
- Output: high-fidelity flat illustration, print-quality.
```

---

## 1. 头图（公众号封面）

**用途**：公众号头图 + 小红书首图
**比例**：`2.35:1`（如 GPT 不支持精确，就选 `16:9`）
**插入位置**：文章开头之前

### Prompt

```
[Apply the STYLE GUIDE above.]

Aspect ratio: 2.35:1 (wide banner, wechat article cover).

Subject: a stylized mantis shrimp (皮皮虾 / peacock mantis shrimp),
rendered as a precise geometric flat vector illustration. The shrimp
faces right, its body built from modular rectangular segments that
suggest structured data blocks (tables, paragraphs, text lines).
Its two front claws are positioned like scanner heads — one claw
emits fine ink-green parallel lines suggesting a document being
parsed into clean rows; near the tip of ONE claw a single
fish-red (#C44536) dot glows, the only warm accent in the frame.

Background: cream paper (#F2EDE3) with very subtle rice-paper grain.
Behind the shrimp, ghosted faint ink-green wireframes of PDF pages
drift horizontally at low opacity (≤15%), some showing table grids
with merged cells, some showing scanned-document noise — all
extremely subtle, like a watermark.

Mood: precise, calm, slightly playful. The shrimp should feel like
an engineering diagram, not a cartoon mascot.

Left side: leave ~30% negative space for Chinese title overlay
(the title will be added later — do NOT draw any text in the image).

No text, no watermark, no logo.
```

---

## 2. 文内配图 1：为什么要做 PPX

**比例**：`16:9`
**插入位置**：`## 为什么要做 PPX` 章节末尾（"缺一层稳定的文档解析..."后面）

### Prompt

```
[Apply the STYLE GUIDE above.]

Aspect ratio: 16:9.

Subject: a flat vector diagram showing the "document parsing gap."
On the left: a messy stack of document types drawn as abstract
ink-green geometric shapes — a PDF icon with torn edges, a scanned
page with grainy dot-pattern, a complex table with merged cells,
a formula rendered as partial broken glyphs, a bilingual page with
rotated text. All drawn in ink-green #1A3328 on cream #F2EDE3,
with moss-gray shading.

Middle: a vertical thin fish-red (#C44536) line labeled nothing
(just a visual gate) — this is THE accent, the only warm color.

Right: a perfectly structured rectangular grid representing
Markdown/JSON output — clean rows, clean columns, small ticks
indicating structure, all in ink-green. One tiny lock-and-coordinate
symbol at the corner.

Style: like a minimalist infographic in a white-paper. Generous
whitespace. No photorealism. No characters.

No text, no Chinese characters, no English words visible.
```

---

## 3. 文内配图 2：分层架构流水线

**比例**：`4:3`
**插入位置**：`## 架构：分层流水线` 章节开头（替代或辅助现有 ASCII 图）

### Prompt

```
[Apply the STYLE GUIDE above.]

Aspect ratio: 4:3.

Subject: a vertical flow diagram drawn as a minimalist Chinese-
architecture-inspired layered pavilion, rendered in flat vector.
Each "floor" of the pavilion represents one processing stage:

- Top floor: a PDF/image glyph entering
- Second floor: PyMuPDF native text extraction (drawn as a page
  with fine ink-green lines representing characters with coordinates)
- Third floor: a decision diamond — splits left to "structured"
  and right to "OCR path"
- Fourth floor: RapidOCR + RapidLayout shown as a grid-scanner motif
- Fifth floor: three small doors labeled-icon-only: table glyph,
  formula glyph, image glyph
- Sixth floor (optional wing): LLM backend, shown slightly detached,
  drawn in pale jade #D4DDD7 to indicate "optional"
- Bottom floor: output as clean Markdown + JSON rectangles, with
  ONE fish-red (#C44536) dot marking the bbox coordinate — the
  only warm accent

Everything connected by thin ink-green flow lines.

Style: geometric, precise, like an architectural blueprint from a
Muji design studio. Feels "engineering, but calm." Slight paper
grain on cream #F2EDE3 background.

No text, no labels visible. The image speaks through iconography.
```

---

## 4. 文内配图 3：对象级数据模型（KObject 树）

**比例**：`16:9`
**插入位置**：`## 数据模型：对象级结构` 章节开头

### Prompt

```
[Apply the STYLE GUIDE above.]

Aspect ratio: 16:9.

Subject: a hierarchical tree diagram rendered as a traditional
Chinese ink-painted bonsai tree, but with geometric precision.

- The root (trunk base): a single rectangle labeled implicitly as
  "KDocument" — but show NO text, just a distinctive glyph
- Primary branches: fanning out as thin ink-green lines to "pages"
  (stacked page-like rectangles)
- Secondary branches: splitting into object-type leaves, each leaf
  being a distinct geometric glyph:
  - textbox (stacked horizontal bars)
  - table (small grid with one merged cell)
  - formula (two parallel lines with a curve)
  - figure (empty rectangle with diagonal line)
  - header/footer (thin rectangles at different scale)
  - char (tiny dot with a bounding box)
- ONE leaf (the "char with bbox" leaf) is highlighted in fish-red
  #C44536 — the only warm accent, indicating coordinates-as-first-
  class-citizen

Background: cream #F2EDE3 with faint paper texture. A subtle
ink-wash gradient suggesting depth but NO 3D rendering.

Style: oriental ink painting meets data visualization. Calm,
precise, a little poetic.

No text, no labels.
```

---

## 5. 文内配图 4：坐标是一等公民（bbox）

**比例**：`16:9`
**插入位置**：`## 坐标是一等公民` 章节开头

### Prompt

```
[Apply the STYLE GUIDE above.]

Aspect ratio: 16:9.

Subject: a stylized cross-section of a single document page.

- Left 60% of the frame: a single PDF page drawn in ink-green on
  cream, with faint text-line placeholders and ONE table visible
  (showing merged cells)
- Overlay: a fine ink-green bounding box drawn around the table,
  with corner coordinate markers (tiny cross-hair ticks). Numbers
  are NOT shown — just the geometric marker glyphs.
- Right 40% of the frame: the SAME table "lifted" from the page,
  floating slightly to the right, redrawn as a clean JSON-style
  rectangle tree — preserving the exact same shape and merged-cell
  structure, connected to the original by four very thin ink-green
  guide lines from each corner.
- ONE fish-red #C44536 dot pinned exactly on one cell's top-left
  corner on BOTH the original page and the lifted version — showing
  that the coordinate is preserved across transformations.

Mood: like a scientific diagram in a technical journal. Precise,
quiet, confident.

No text, no English labels, no Chinese characters.
```

---

## 6. 文内配图 5：双路径设计（本地 + LLM 后端）

**比例**：`16:9`
**插入位置**：`## 设计思路` 章节开头，或 `## LLM 后端` 章节开头

### Prompt

```
[Apply the STYLE GUIDE above.]

Aspect ratio: 16:9.

Subject: a fork-in-the-road diagram rendered in oriental
ink-painting minimalism.

- Center: a single PDF page glyph sitting on a small platform,
  drawn in deep ink-green #1A3328
- The path forks into two thin ink-green roads:
  - LEFT PATH: winds through a small cottage icon (representing
    "local default backend" — CPU, no GPU, no external service),
    labeled only by a tiny home-glyph. The path is solid and grounded.
  - RIGHT PATH: ascends slightly into a floating cluster of three
    stacked cloud-like rectangles labeled only by tiny model-chip
    glyphs (representing DeepSeek-OCR / PaddleOCR-VL / GLM-OCR),
    rendered in pale jade #D4DDD7 to indicate "optional"
- Both paths terminate at a single converging output rectangle on
  the far right — one clean structured output.
- ONE fish-red #C44536 dot placed exactly at the fork junction —
  the "decision point" — as the only warm accent.

Style: like a Song-dynasty landscape painting abstracted into a
data diagram. Plenty of cream whitespace. Grain texture subtle.

No text, no labels, no brand logos.
```

---

## 使用建议

### GPT 怎么喂

1. **每次单独开一个对话**——把上方「通用视觉 DNA」整块贴进去，再贴当张图的 Prompt
2. 生图后**截图给我**，我帮你判断是否符合 01fish 视觉语言
3. 如果某张不对，常见问题：
   - **色彩偏了**：在 Prompt 末尾加 "Strictly follow the color hex values; do not substitute."
   - **出现英文字**：加 "Absolutely no text, no glyphs that resemble letters."
   - **画得太卡通**：加 "Not a mascot. Not cartoon. Think engineering illustration."
   - **红色用太多**：加 "Fish-red accent must be ONE single small element, ≤5% of the image area."

### 尺寸对照

| 图 | 比例 | 用途 |
|---|---|---|
| 头图 | 2.35:1（或 16:9） | 公众号封面 + 小红书首图 |
| 配图 1（gap）| 16:9 | 为什么要做 PPX 末尾 |
| 配图 2（架构） | 4:3 | 分层架构 |
| 配图 3（对象树） | 16:9 | 数据模型 |
| 配图 4（bbox）| 16:9 | 坐标一等公民 |
| 配图 5（双路径）| 16:9 | 设计思路 / LLM 后端 |

### 如果 GPT 对中文主体识别困难

把每张图 Prompt 里涉及"皮皮虾 / mantis shrimp / 中国风 / oriental"的措辞，替换成纯几何描述即可（比如把头图的虾换成一个由数据块拼成的几何生物）。主视觉不一定非要是虾——只要视觉 DNA 统一就行。

---

**生图完后**，把 6 张 PNG 放到 `文章/ppx-宣传推文/release/assets/生图/` 目录，命名：

```
01-头图.png
02-为什么做.png
03-架构.png
04-对象树.png
05-bbox.png
06-双路径.png
```

我帮你把路径插回文章对应位置，再重排版一版最终稿。
