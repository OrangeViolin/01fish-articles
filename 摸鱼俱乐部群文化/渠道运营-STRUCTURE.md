# 项目结构说明

> 01fish AI自媒体助手 - 目录结构一览

---

## 核心应用

```
├── app.py                    # Streamlit 主应用入口
├── api_server.py             # API 服务器
├── config.py                 # 配置管理
├── start.sh                  # 启动脚本
├── requirements.txt          # Python 依赖
├── .env                      # 环境变量配置（不提交）
└── .env.example              # 配置模板
```

## 核心模块

```
modules/
├── ai_engine.py              # AI 多模型引擎（Claude/GPT/DeepSeek/智谱）
├── hot_topics.py             # RSS 订阅 + 热点采集
├── feishu_integration.py     # 飞书知识库 API 集成
├── review_tool.py            # 内容审核工具
└── utils.py                  # 通用工具函数
```

## 提示词库

```
prompts/
├── topic_analysis.txt        # 选题分析
├── article_outline.txt       # 大纲生成
├── article_draft.txt         # 文章起草
├── video_script.txt          # 短视频脚本
└── xiaohongshu.txt           # 小红书图文
```

---

## 自媒体矩阵

### 01fish（主账号 - AI 观察者）

```
01fish内容/
├── 人间AI/                   # AI 改变普通人的故事
├── 天才旅馆/                 # AI 大佬人物故事
├── 工具小铺/                 # AI 工具推荐
├── 深夜电波/                 # AI 哲学思考
├── 温暖小报/                 # AI 正能量
├── 生活实验/                 # AI 生活实验
└── 选题库-01fish.md          # 选题管理
```

### 狐狸的独白时间（情感账号）

```
huli-project/
├── 深夜独白/                 # 情感共鸣
├── 职场狐狸/                 # 搞钱成长
├── 周末碎碎念/               # 轻松话题
├── 大女主养成/               # 成长记录
└── 选题库-狐狸的独白时间.md   # 选题管理
```

### 来财姐在江西（县城账号）

```
laicaijie/
├── 来财姐聊搞钱/             # 县城搞钱路子
├── 县城家长里短/             # 八卦趣事
├── 来财姐碎碎念/             # 生活感悟
├── 银行嫂子的小道消息/       # 理财知识
└── 选题库-来财姐在江西.md     # 选题管理
```

### 好东西传送门（工具账号）

```
haodongxi/
├── 工具传送门/               # 工具推荐测评
├── OPC案例库/                # 一人公司案例
├── 效率方法论/               # 时间管理
├── 避坑指南/                 # 踩坑经验
├── 资源传送门/               # 免费资源
└── 选题库-好东西传送门.md     # 选题管理
```

---

## 工具和资源

```
公众号工具流/                  # 公众号运营工具集
├── baoyu-skills/             # 插件生成工具
├── md-formatter/             # Markdown 排版工具
├── 爆火文章/                 # 热门文章示例
└── 数字生命卡兹克文章合集/   # 学习素材

feishu2wechat/                 # 飞书-微信集成项目
├── packages/                 # monorepo 包管理
├── apps/                     # 应用代码
└── docs/                     # 开发文档
```

## 配图资源

```
cover-image/                   # 文章封面配图
infographic/                   # 信息图
illustrations/                 # 插图素材
comic/                         # 漫画资源
```

---

## 文档说明

| 文件 | 用途 |
|------|------|
| README.md | 项目介绍和使用指南 |
| SOP-内容生产流程.md | 内容生产标准流程 |
| STRUCTURE.md | 本文件 - 目录结构说明 |

---

*最后更新：2026-01-29*
