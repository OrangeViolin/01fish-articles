# 一个开源的A股公告AI结构化引擎，每天2000-4000份PDF公告自动提取为JSON，14类公告准确率95%以上，一句话就能生成投研报告

## 项目介绍

ClawShire：一个把A股上市公司PDF公告变成结构化数据的AI引擎。做了两件事：第一，对接巨潮资讯等数据源，每天自动下载、解析、提取2000-4000份PDF公告，输出结构化JSON——覆盖14类公告类型，准确率95%-100%；第二，提供开放API + Claude Agent Skill，让任何人用自然语言查询公告数据、生成投研分析报告。

A股市场全年发布超过100万份公告，全部是PDF格式。传统做法是研究员手动下载、人工阅读、整理到Excel——单篇公告人工处理5-30分钟，信息量远超人力极限。ClawShire要解决的问题是：**AI能否把"人工读公告"从小时级压缩到秒级？** 答案是肯定的。一个API调用，返回结构化JSON。

**在线地址**

https://clawshire.cn

**GitHub Skill**

https://github.com/lihanghang/clawshire-open-skill

---

## 核心数据

| 指标 | 数值 | 说明 |
|------|------|------|
| 日处理公告量 | 2,000-4,000 份 | A股全市场覆盖 |
| 年处理公告量 | 100万+ 份 | 全年持续运行 |
| 结构化公告类型 | 14 类 | 人事变动、董事会决议、业绩预告等 |
| 平均提取准确率 | 97.3% | 14类中8类达到100% |
| API调用延迟 | 秒级 | 公告发布后1-3分钟完成提取 |
| 覆盖Agent平台 | 30+ | Claude Code、Cursor、Cline、Codex、GitHub Copilot等 |
| 免费额度 | 100次/Key | 注册即用，零门槛 |

---

## 功能特性

### AI结构化提取：PDF公告秒变JSON

每一份PDF公告经过自动下载、文档解析、大语言模型提取三步，输出标准化的JSON结构。以"董事会决议公告"为例：

```json
{
  "决议事项": ["审议通过2025年年度报告", "审议通过利润分配预案"],
  "投票结果": "全票通过",
  "会议日期": "2026-03-10",
  "参会董事": 9,
  "实到董事": 9
}
```

不需要自己解析PDF、不需要写正则、不需要训练模型——调API就行。

### 14类公告类型：从人事变动到重大资产重组

| 公告类型 | 准确率 | 典型提取字段 |
|---------|--------|------------|
| 人事变动 | 97.7% | 人名、原职务、变动类型、变动原因 |
| 董事会决议 | — | 会议时间、方式、通过议案、重要提示 |
| 业绩预告 | 98.7% | 预告类型、利润区间、原因说明 |
| 股票交易异常波动 | 100% | 涨跌幅、核查结论 |
| 核心技术人员离职 | 100% | 人名、职务、离职原因 |
| 变更证券简称 | 100% | 原简称、新简称 |
| 变更会计师事务所 | 100% | 原事务所、新事务所 |
| 中标候选人公示 | 96.9% | 项目名、中标金额 |
| 业务资格获批 | 100% | 批准机构、资格类型 |
| 召开业绩说明会 | 97% | 时间、地点、参与方式 |
| 用募集资金置换自筹资金 | 95.3% | 金额、项目名称 |
| 取消重大资产重组并复牌 | 100% | 复牌时间 |
| 重大资产重组终止 | 95% | 终止原因 |
| 应当披露交易的提示 | 98% | 交易事项概述、对公司影响 |

14类中8类准确率达到100%，最低也在95%以上。不传类型参数时，返回所有类型公告。

### Claude Agent Skill：用自然语言做投研

这是ClawShire最有想象力的功能。安装Skill后，直接在Claude Code里用自然语言查询：

```
帮我查下最近有股票异常波动的公司
```

Claude自动调用API、获取22条异常波动公告、做跨板块分析、输出完整投研报告——包含总体特征、两波行情分析、板块信号解读、重点关注标的、操作建议。

继续追问：

```
纳百川 深挖一下
```

Claude自动拉取该股票近3个月全部公告，梳理事件时间线，判断催化因素（注册资本变更、新能源赛道共振、IPO资金充裕、董事会换届），给出风险等级和操作建议。

**从"帮我查一下"到"完整投研报告"，全程不写一行代码。**

### 三种查询方式：curl / Python / Agent Skill

| 方式 | 适合谁 | 特点 |
|------|--------|------|
| curl | 快速验证、Shell脚本 | 零环境要求，复制即跑 |
| Python | 数据分析、自动化系统 | 标准库即可，不需要pip |
| Claude Agent Skill | 不想写代码的人 | 自然语言查询，一行命令安装 |

三种方式查同一份数据，选顺手的用。

### 钉钉/飞书推送：公告实时到群

不想每次主动查？在控制台配置推送订阅：按公司、按类型、或精准匹配（公司+类型）。有新公告时，1-3分钟内推送到钉钉群或飞书群，附带AI提取的结构化字段和原文PDF链接。

---

## 怎么用

### 一、注册拿Key（1分钟，零门槛）

1. 打开 https://clawshire.cn ，用邮箱注册
2. 进控制台，点「激活 API Key」，复制Key
3. 设置环境变量：`export CLAWSHIRE_API_KEY="sk-你的key"`

每个Key免费100次调用，够跑完所有功能。

### 二、用curl快速体验（运维/脚本党）

```bash
# 查最近7天的人事变动公告
curl -G "https://api.clawshire.cn/api/v1/announcements" \
  --data-urlencode "infotype=人事变动" \
  -d "start_date=2026-03-05&end_date=2026-03-11&page_size=3" \
  -H "Authorization: Bearer $CLAWSHIRE_API_KEY"

# 按股票代码查
curl "https://api.clawshire.cn/api/v1/stock/601138/announcements?start_date=2026-02-01&end_date=2026-03-11" \
  -H "Authorization: Bearer $CLAWSHIRE_API_KEY"

# 已知公告链接，直接查提取结果
curl -G "https://api.clawshire.cn/api/v1/met_link" \
  --data-urlencode "met_link=http://static.cninfo.com.cn/finalpage/2026-03-05/1224996776.PDF" \
  -H "Authorization: Bearer $CLAWSHIRE_API_KEY"
```

3个端点覆盖所有场景：按日期范围查、按股票代码查、按公告原文链接查。

### 三、用Python接入系统（量化/数据团队）

```python
import urllib.request, urllib.parse, json

KEY = "sk-你的key"
BASE = "https://api.clawshire.cn/api/v1"

def query(path, params):
    url = f"{BASE}/{path}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {KEY}"})
    with urllib.request.urlopen(req) as r:
        return json.loads(r.read())["data"]

# 查今天的董事会决议
data = query("announcements", {
    "infotype": "董事会决议",
    "start_date": "2026-03-10",
    "end_date": "2026-03-11",
    "page_size": 5,
})
print(f"共 {data['total']} 条董事会决议")
```

标准库即可，不需要pip install任何东西。返回值直接是Python dict，接入下游系统零摩擦。

### 四、用Claude Agent Skill做投研（最推荐）

```bash
# 一行安装
npx skills add lihanghang/clawshire-open-skill
```

安装完成后，直接用自然语言：

| 你说 | AI做什么 |
|------|---------|
| "查一下最近7天的人事变动公告" | 调API查询，整理成表格 |
| "平安银行最近有哪些公告？" | 按股票代码查询全部公告 |
| "帮我查下最近有股票异常波动的公司" | 查异常波动 → 跨板块分析 → 输出投研报告 |
| "纳百川 深挖一下" | 拉取近3月公告 → 事件时间线 → 催化判断 → 风险评估 |
| "导出CSV" | 结构化数据导出为CSV文件 |

覆盖Claude Code、Cursor、Cline、Codex、GitHub Copilot等30+个Agent平台。

### 五、配置实时推送（运营/研究团队）

1. 登录控制台 → 新建订阅
2. 选择订阅类型：按公司（股票代码）/ 按类别（公告类型）/ 精准匹配
3. 通知方式选钉钉或飞书，粘贴Webhook URL
4. 完成。公告发布后1-3分钟自动推到群里

---

## 一句话查出的投研报告长什么样

在Claude Code中输入"帮我查下最近有股票异常波动的公司"，ClawShire返回的完整报告包含：

- **总体特征表**：22只触发异动的股票，21只上涨异常、1只下跌异常，15只连续3日异动
- **两波行情分析**：第一波（3/11-13）传统周期股集体扫货，第二波（3/13-16）向科技和新能源扩散
- **板块信号解读**：能源/化工5只联动（信号强度4星）、新能源纳百川+30%（极强信号）、半导体跟随AI主题
- **重点标的**：高弹性机会（纳百川、宏景科技）、事件驱动型（真爱美家、ST达华）、唯一下跌异常（*ST万方）
- **操作建议**：可跟踪、谨慎、规避三档分级

**传统做法需要一个研究员花半天完成的工作，现在一句话、几分钟。**

---

## 写在最后

ClawShire的核心价值不是"又一个股票数据API"——是把PDF公告这个最大的非结构化信息源，用AI变成了可查询、可推送、可分析的结构化数据流。

14类公告、95%+准确率、秒级响应、30+个Agent平台覆盖。不管你是量化团队接API、研究员用Python批量分析、还是个人投资者在Claude Code里用自然语言问一句——同一份数据，三种姿势。

免费100次调用，注册即用：https://clawshire.cn

GitHub Skill：https://github.com/lihanghang/clawshire-open-skill

API文档：https://api.clawshire.cn/scalar

---

**调研 & 撰写**：AI（Claude）
**主导 & 审校**：01fish
