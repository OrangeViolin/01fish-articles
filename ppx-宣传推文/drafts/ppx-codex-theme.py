#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
PPX Codex Theme v3 — 花哨版

重点创新：
  ★ Pullquote 金句卡片（大号引号 + 斜体 + 署名带 —— 符号）
  ★ Stats 数据卡片（三栏鱼红大号数字 + 墨绿说明）
  ★ 章节小序号 § 01 / § 02 + 英文 kicker
  ★ 图注（从 alt 提取）
  ★ 外链徽章（↗ 小箭头）
  ★ 段首字母强调（首字墨绿粗体放大）
  ★ Strong 柔和高亮回归（鱼红 12% 透明）

用法：在 markdown 里用两种 div 做标记：
  <div class="pullquote" data-author="署名">金句文字</div>
  <div class="stats">
  <div>数字|说明</div>
  <div>数字|说明</div>
  <div>数字|说明</div>
  </div>
"""

import re
import sys
from pathlib import Path
import markdown
from bs4 import BeautifulSoup, NavigableString

# ============ 色板 ============
C_INK       = '#1A3328'
C_INK_DEEP  = '#14291F'
C_PAPER     = '#F2EDE3'
C_PAPER_2   = '#ECE5D5'
C_PAPER_3   = '#FBF8F0'
C_RED       = '#C44536'
C_RED_SOFT  = 'rgba(196,69,54,0.12)'
C_MOSS      = '#7A8C80'
C_JADE      = '#D4DDD7'

FONT_SANS  = "-apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif"
FONT_SERIF = "Georgia, 'Songti SC', 'STSong', serif"
FONT_MONO  = "'SF Mono', 'Menlo', 'Consolas', 'Monaco', monospace"


def S(d):
    return '; '.join(f'{k}:{v}' for k, v in d.items())


# ============ 样式 ============

CONTAINER = S({
    'max-width': '100%',
    'padding': '4px 4px 32px',
    'color': C_INK,
    'font-family': FONT_SANS,
    'font-size': '15.5px',
    'line-height': '1.9',
    'letter-spacing': '0.02em',
    'background': C_PAPER,
})

# H1：kicker 标签 + 大标题 + 底部一条鱼红细线（花哨）
H1_WRAP = S({
    'margin': '8px 0 32px',
    'padding': '0 0 20px',
})
H1_KICKER = S({
    'font-family': FONT_MONO,
    'font-size': '11px',
    'color': C_RED,
    'letter-spacing': '0.28em',
    'margin-bottom': '14px',
    'font-weight': '700',
})
H1_TITLE = S({
    'font-size': '25px',
    'font-weight': '800',
    'color': C_INK,
    'line-height': '1.55',
    'letter-spacing': '0.02em',
    'margin': '0 0 16px',
})
H1_UNDERLINE = S({
    'width': '60px',
    'height': '3px',
    'background': C_RED,
    'margin': '0',
})

# H2：大号鱼红衬线数字 + 短墨绿横线 + 粗体标题（v1 风格回归）
H2_WRAP = S({
    'margin': '48px 0 16px',
})
H2_BIG_NUM = S({
    'font-family': FONT_SERIF,
    'font-size': '44px',
    'font-weight': '800',
    'color': C_RED,
    'line-height': '1',
    'letter-spacing': '0',
    'margin-bottom': '6px',
    'display': 'block',
})
H2_INK_LINE = S({
    'width': '40px',
    'height': '2px',
    'background': C_INK,
    'margin': '0 0 12px',
})
H2_TITLE = S({
    'font-size': '22px',
    'font-weight': '800',
    'color': C_INK,
    'line-height': '1.4',
    'letter-spacing': '0.02em',
    'margin': '0',
})

H3 = S({
    'font-size': '16.5px',
    'font-weight': '700',
    'color': C_INK,
    'margin': '28px 0 10px',
    'padding-left': '12px',
    'border-left': f'3px solid {C_RED}',
    'line-height': '1.5',
})

H4 = S({
    'font-size': '14px',
    'font-weight': '700',
    'color': C_MOSS,
    'margin': '18px 0 6px',
    'letter-spacing': '0.1em',
    'text-transform': 'uppercase',
    'font-family': FONT_MONO,
})

P = S({
    'margin': '12px 0',
    'color': C_INK,
    'line-height': '1.9',
    'text-align': 'justify',
    'font-size': '15.5px',
})

P_LEAD = S({
    'margin': '0 0 16px',
    'color': C_INK,
    'line-height': '1.85',
    'text-align': 'justify',
    'font-size': '17px',
    'font-weight': '600',
    'letter-spacing': '0.03em',
    'border-left': f'2px solid {C_RED}',
    'padding-left': '14px',
})

BLOCKQUOTE = S({
    'margin': '20px 0',
    'padding': '14px 18px',
    'background': C_PAPER_2,
    'border-left': f'2px solid {C_MOSS}',
    'color': C_INK,
    'font-size': '14px',
    'line-height': '1.8',
})

CODE_INLINE = S({
    'background': 'rgba(26,51,40,0.08)',
    'color': C_INK,
    'padding': '1px 6px',
    'border-radius': '2px',
    'font-family': FONT_MONO,
    'font-size': '13.5px',
})

# 代码块：纯墨绿色块（用户要求不变）
PRE = S({
    'margin': '20px 0',
    'padding': '18px 20px',
    'background': C_INK_DEEP,
    'color': C_PAPER,
    'font-family': FONT_MONO,
    'font-size': '13px',
    'line-height': '1.7',
    'border-radius': '4px',
    'overflow-x': 'auto',
    'white-space': 'pre',
})

PRE_INNER = S({
    'color': C_PAPER,
    'font-family': FONT_MONO,
    'background': 'transparent',
})

TABLE = S({
    'width': '100%',
    'border-collapse': 'collapse',
    'margin': '22px 0',
    'font-size': '13.5px',
    'border-top': f'2px solid {C_INK}',
    'border-bottom': f'1px solid {C_INK}',
})

TH = S({
    'padding': '10px 8px',
    'text-align': 'left',
    'color': C_INK,
    'font-weight': '700',
    'font-size': '12.5px',
    'letter-spacing': '0.1em',
    'border-bottom': f'1px solid {C_INK}',
    'text-transform': 'uppercase',
})

TD = S({
    'padding': '10px 8px',
    'color': C_INK,
    'border-bottom': f'1px solid {C_JADE}',
    'line-height': '1.6',
    'vertical-align': 'top',
})

TD_ALT = S({
    'padding': '10px 8px',
    'color': C_INK,
    'border-bottom': f'1px solid {C_JADE}',
    'line-height': '1.6',
    'background': 'rgba(26,51,40,0.03)',
    'vertical-align': 'top',
})

UL = S({
    'margin': '12px 0',
    'padding-left': '4px',
    'list-style': 'none',
})

LI = S({
    'margin': '6px 0',
    'padding-left': '22px',
    'position': 'relative',
    'color': C_INK,
    'line-height': '1.8',
    'font-size': '15px',
})

OL = S({
    'margin': '12px 0',
    'padding-left': '22px',
    'color': C_INK,
})

OL_LI = S({
    'margin': '6px 0',
    'color': C_INK,
    'line-height': '1.8',
    'padding-left': '4px',
    'font-size': '15px',
})

IMG = S({
    'max-width': '100%',
    'display': 'block',
    'margin': '18px auto 4px',
    'border-radius': '2px',
})

FIGCAPTION = S({
    'text-align': 'center',
    'font-size': '12px',
    'color': C_MOSS,
    'letter-spacing': '0.05em',
    'margin': '0 0 18px',
    'font-family': FONT_MONO,
})

A_LINK = S({
    'color': C_RED,
    'text-decoration': 'none',
    'border-bottom': f'1px solid rgba(196,69,54,0.4)',
    'padding-bottom': '1px',
})

# ★ Strong 柔和高亮回归
STRONG = S({
    'color': C_INK,
    'font-weight': '800',
    'background': f'linear-gradient(transparent 62%, {C_RED_SOFT} 62%)',
    'padding': '0 2px',
})

EM = S({
    'color': C_INK,
    'font-style': 'italic',
    'font-weight': '500',
})

DEL = S({
    'color': C_MOSS,
    'text-decoration': 'line-through',
})


# ============ 渲染函数 ============

def apply_style(tag, style_str):
    tag['style'] = style_str


def build_h1_kicker(h1_tag):
    """H1 改造：kicker + 大标题 + 鱼红短横线。"""
    title_text = h1_tag.get_text()
    wrap = BeautifulSoup('', 'html.parser').new_tag('div')
    wrap['style'] = H1_WRAP

    kicker = BeautifulSoup('', 'html.parser').new_tag('div')
    kicker['style'] = H1_KICKER
    kicker.string = 'MEMECT · OPEN SOURCE RELEASE · 2026'

    title = BeautifulSoup('', 'html.parser').new_tag('h1')
    title['style'] = H1_TITLE
    title.string = title_text

    underline = BeautifulSoup('', 'html.parser').new_tag('div')
    underline['style'] = H1_UNDERLINE

    wrap.append(kicker)
    wrap.append(title)
    wrap.append(underline)
    h1_tag.replace_with(wrap)


def build_h2_with_section(h2_tag, num):
    """H2：大号鱼红衬线数字 + 短墨绿横线 + 粗体标题（微信稳定版）。
    保留 <h2> 标签本体，内部用 <span display:block> 分行，横线用 Unicode 字符，
    避免微信粘贴时剥掉空 div 装饰。"""
    title_text = h2_tag.get_text()
    h2_tag.clear()
    h2_tag['style'] = S({
        'margin': '48px 0 16px',
        'padding': '0',
        'font-weight': 'normal',  # 交给内部 span 控制
    })

    # 大号鱼红衬线数字
    num_span = BeautifulSoup('', 'html.parser').new_tag('span')
    num_span['style'] = S({
        'display': 'block',
        'font-family': FONT_SERIF,
        'font-size': '44px',
        'font-weight': '800',
        'color': C_RED,
        'line-height': '1',
        'letter-spacing': '0',
        'margin-bottom': '6px',
    })
    num_span.string = f'{num:02d}'
    h2_tag.append(num_span)

    # 短墨绿横线（Unicode 字符，不依赖空 div，微信必留）
    line_span = BeautifulSoup('', 'html.parser').new_tag('span')
    line_span['style'] = S({
        'display': 'block',
        'font-family': FONT_MONO,
        'font-size': '14px',
        'color': C_INK,
        'line-height': '1',
        'margin-bottom': '12px',
        'letter-spacing': '-1px',
        'font-weight': '900',
    })
    line_span.string = '━━━'  # 三个粗横线字符组成短横
    h2_tag.append(line_span)

    # 标题
    title_span = BeautifulSoup('', 'html.parser').new_tag('span')
    title_span['style'] = S({
        'display': 'block',
        'font-size': '22px',
        'font-weight': '800',
        'color': C_INK,
        'line-height': '1.4',
        'letter-spacing': '0.02em',
    })
    title_span.string = title_text
    h2_tag.append(title_span)


def build_pullquote(div_tag):
    """金句卡片渲染。"""
    content = div_tag.get_text().strip()
    author = div_tag.get('data-author', '')

    wrap = BeautifulSoup('', 'html.parser').new_tag('div')
    wrap['style'] = S({
        'margin': '32px 0',
        'padding': '28px 28px 24px',
        'background': C_PAPER_3,
        'border-top': f'2px solid {C_RED}',
        'border-bottom': f'2px solid {C_INK}',
        'position': 'relative',
    })

    # 大号鱼红引号
    quote_mark = BeautifulSoup('', 'html.parser').new_tag('div')
    quote_mark['style'] = S({
        'font-family': FONT_SERIF,
        'font-size': '48px',
        'color': C_RED,
        'line-height': '0.6',
        'font-weight': '700',
        'margin-bottom': '8px',
        'letter-spacing': '0',
    })
    quote_mark.string = '"'

    # 金句
    quote_text = BeautifulSoup('', 'html.parser').new_tag('div')
    quote_text['style'] = S({
        'font-size': '17px',
        'font-weight': '600',
        'color': C_INK,
        'line-height': '1.85',
        'letter-spacing': '0.02em',
        'font-style': 'italic',
        'text-align': 'justify',
        'margin': '0 0 14px',
    })
    quote_text.string = content

    wrap.append(quote_mark)
    wrap.append(quote_text)

    if author:
        sig = BeautifulSoup('', 'html.parser').new_tag('div')
        sig['style'] = S({
            'text-align': 'right',
            'font-size': '12px',
            'color': C_MOSS,
            'font-family': FONT_MONO,
            'letter-spacing': '0.1em',
            'margin-top': '8px',
        })
        sig.string = f'—— {author}'
        wrap.append(sig)

    div_tag.replace_with(wrap)


def build_stats(div_tag):
    """数据卡片组：三栏 table 实现。"""
    inner_divs = div_tag.find_all('div', recursive=False)
    items = []
    for d in inner_divs:
        text = d.get_text().strip()
        if '|' in text:
            num, label = text.split('|', 1)
            items.append((num.strip(), label.strip()))

    if not items:
        div_tag.extract()
        return

    # 用 table 兼容微信
    table = BeautifulSoup('', 'html.parser').new_tag('table')
    table['style'] = S({
        'width': '100%',
        'border-collapse': 'collapse',
        'margin': '28px 0',
        'background': C_INK_DEEP,
    })
    tr = BeautifulSoup('', 'html.parser').new_tag('tr')
    for num, label in items:
        td = BeautifulSoup('', 'html.parser').new_tag('td')
        td['style'] = S({
            'padding': '22px 14px 20px',
            'text-align': 'center',
            'vertical-align': 'top',
            'border-right': f'1px solid rgba(242,237,227,0.08)',
        })
        num_div = BeautifulSoup('', 'html.parser').new_tag('div')
        num_div['style'] = S({
            'font-family': FONT_SERIF,
            'font-size': '32px',
            'font-weight': '800',
            'color': C_RED,
            'line-height': '1.1',
            'letter-spacing': '0.01em',
            'margin-bottom': '6px',
        })
        num_div.string = num

        label_div = BeautifulSoup('', 'html.parser').new_tag('div')
        label_div['style'] = S({
            'font-size': '11.5px',
            'color': C_PAPER,
            'letter-spacing': '0.08em',
            'line-height': '1.5',
            'font-family': FONT_MONO,
        })
        label_div.string = label

        td.append(num_div)
        td.append(label_div)
        tr.append(td)

    table.append(tr)
    div_tag.replace_with(table)


def make_hr_ornament():
    div = BeautifulSoup('', 'html.parser').new_tag('div')
    div['style'] = S({
        'text-align': 'center',
        'margin': '36px 0',
        'font-size': '10px',
        'letter-spacing': '10px',
        'line-height': '1',
    })
    left = BeautifulSoup('', 'html.parser').new_tag('span')
    left['style'] = f'color:{C_JADE}'
    left.string = '─ ─ ─   '
    square = BeautifulSoup('', 'html.parser').new_tag('span')
    square['style'] = f'color:{C_RED}; font-size:13px'
    square.string = '■'
    right = BeautifulSoup('', 'html.parser').new_tag('span')
    right['style'] = f'color:{C_JADE}'
    right.string = '   ─ ─ ─'
    div.append(left)
    div.append(square)
    div.append(right)
    return div


def style_ul(ul_tag):
    ul_tag['style'] = UL
    for li in ul_tag.find_all('li', recursive=False):
        li['style'] = LI
        dot = BeautifulSoup('', 'html.parser').new_tag('span')
        dot['style'] = S({
            'position': 'absolute',
            'left': '4px',
            'top': '0.72em',
            'width': '6px',
            'height': '6px',
            'background': C_RED,
            'display': 'inline-block',
        })
        li.insert(0, dot)


def style_ol(ol_tag):
    ol_tag['style'] = OL
    for li in ol_tag.find_all('li', recursive=False):
        li['style'] = OL_LI


def style_table(table_tag):
    table_tag['style'] = TABLE
    for th in table_tag.find_all('th'):
        th['style'] = TH
    body_rows = [r for r in table_tag.find_all('tr') if r.find('td')]
    for i, tr in enumerate(body_rows):
        for td in tr.find_all('td'):
            td['style'] = TD_ALT if i % 2 == 1 else TD


def style_pre(pre_tag):
    code = pre_tag.find('code')
    text = code.get_text() if code else pre_tag.get_text()
    pre_tag.clear()
    pre_tag['style'] = PRE
    inner_code = BeautifulSoup('', 'html.parser').new_tag('code')
    inner_code['style'] = PRE_INNER
    inner_code.string = text
    pre_tag.append(inner_code)


def wrap_image_with_caption(img_tag):
    """如果 img 有 alt，就加一条图注。"""
    alt = img_tag.get('alt', '').strip()
    apply_style(img_tag, IMG)
    if alt and img_tag.parent and img_tag.parent.name == 'p':
        # 在图片所在的 p 后加一个 figcaption div
        caption = BeautifulSoup('', 'html.parser').new_tag('div')
        caption['style'] = FIGCAPTION
        caption.string = f'▴  {alt}'
        img_tag.insert_after(caption)


def decorate_external_link(a_tag):
    """外链加 ↗ 小箭头。"""
    href = a_tag.get('href', '')
    if href.startswith('http'):
        # 末尾加小箭头
        arrow = BeautifulSoup('', 'html.parser').new_tag('span')
        arrow['style'] = S({
            'font-size': '11px',
            'margin-left': '3px',
            'color': C_RED,
        })
        arrow.string = ' ↗'
        a_tag.append(arrow)


def paint_paper_background(soup):
    """给所有块级元素追加宣纸底色。
    微信公众号复制粘贴会剥掉外层 <section> 的 background，
    必须让每个块级元素自带 background 才能保留宣纸色。
    已有自定义背景的元素（pullquote/stats/pre/blockquote/td_alt 等）自动跳过。
    """
    block_tags = [
        'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'ul', 'ol', 'li', 'table', 'tr', 'th',
        'div', 'section', 'figure',
    ]
    for tag in soup.find_all(block_tags):
        existing = tag.get('style', '') or ''
        # 已有 background 声明就不覆盖（保留 pullquote/stats/pre 等自己的底色）
        if 'background' in existing:
            continue
        prefix = (existing.rstrip('; ') + '; ') if existing else ''
        tag['style'] = prefix + f'background:{C_PAPER}'


def process(md_path: Path, out_path: Path):
    md_text = md_path.read_text(encoding='utf-8')
    html_body = markdown.markdown(
        md_text,
        extensions=['extra', 'tables', 'fenced_code', 'nl2br', 'sane_lists', 'md_in_html'],
    )
    soup = BeautifulSoup(html_body, 'html.parser')

    # 1. H1
    h1_list = soup.find_all('h1')
    if h1_list:
        build_h1_kicker(h1_list[0])

    # 2. 处理 pullquote（要在其他处理之前做，避免 div 被误处理）
    for pq in soup.find_all('div', class_='pullquote'):
        build_pullquote(pq)

    # 3. 处理 stats 卡片
    for st in soup.find_all('div', class_='stats'):
        build_stats(st)

    # 4. H2 加章节序号
    h2_counter = 0
    for h2 in soup.find_all('h2'):
        h2_counter += 1
        build_h2_with_section(h2, h2_counter)

    # 5. H3 / H4
    for h3 in soup.find_all('h3'):
        apply_style(h3, H3)
    for h4 in soup.find_all('h4'):
        apply_style(h4, H4)

    # 6. 段落
    paragraphs = soup.find_all('p')
    first_real_p = None
    for p in paragraphs:
        if p.find('img') is None and p.get_text().strip():
            first_real_p = p
            break
    for p in paragraphs:
        if p is first_real_p:
            apply_style(p, P_LEAD)
        else:
            apply_style(p, P)

    # 7. blockquote
    for bq in soup.find_all('blockquote'):
        apply_style(bq, BLOCKQUOTE)
        for inner_p in bq.find_all('p'):
            inner_p['style'] = S({'margin': '4px 0', 'color': C_INK, 'font-size': '14px', 'line-height': '1.8'})

    # 8. 行内 code
    for code in soup.find_all('code'):
        if code.parent and code.parent.name == 'pre':
            continue
        apply_style(code, CODE_INLINE)

    # 9. 代码块
    for pre in soup.find_all('pre'):
        style_pre(pre)

    # 10. 表格（但排除 stats 渲染出来的 table，stats 的 table 已经 inline style，会被 style_table 覆盖——我们用 class 区分）
    for table in soup.find_all('table'):
        # stats 生成的 table 没有 th/tr 里的 td 带 padding 样式 → 简单判断：有 th 的才当普通表格
        if table.find('th'):
            style_table(table)

    # 11. 列表
    for ul in soup.find_all('ul'):
        style_ul(ul)
    for ol in soup.find_all('ol'):
        style_ol(ol)

    # 12. 图片 + 图注
    for img in soup.find_all('img'):
        wrap_image_with_caption(img)

    # 13. 链接 + 外链徽章
    for a in soup.find_all('a'):
        apply_style(a, A_LINK)
        decorate_external_link(a)

    # 14. strong / em / del
    for strong in soup.find_all('strong'):
        apply_style(strong, STRONG)
    for em in soup.find_all('em'):
        apply_style(em, EM)
    for d in soup.find_all('del'):
        apply_style(d, DEL)

    # 15. HR
    for hr in soup.find_all('hr'):
        hr.replace_with(make_hr_ornament())

    # 16. 外壳
    wrapper_html = f'<section style="{CONTAINER}">\n{str(soup)}\n</section>'

    full_html = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>PPX · Codex Theme v3</title>
<style>
  body {{ margin:0; padding:24px 0; background:#D9D2C2; font-family:{FONT_SANS}; }}
  .frame {{ max-width:680px; margin:0 auto; background:{C_PAPER}; box-shadow:0 2px 16px rgba(0,0,0,0.06); padding:32px 24px; }}
  table {{ border-collapse:collapse; }}
  img {{ max-width:100%; }}
</style>
</head>
<body>
<div class="frame">
{wrapper_html}
</div>
</body>
</html>
"""
    out_path.write_text(full_html, encoding='utf-8')
    size_kb = out_path.stat().st_size / 1024
    print(f'✅ Codex v3 排版完成：{out_path}  ({size_kb:.1f} KB)')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print('用法：python3 ppx-codex-theme.py <markdown-file>')
        sys.exit(1)
    md_path = Path(sys.argv[1])
    if not md_path.exists():
        print(f'文件不存在：{md_path}')
        sys.exit(1)
    out_path = md_path.parent / (md_path.stem + '_codex.html')
    process(md_path, out_path)
