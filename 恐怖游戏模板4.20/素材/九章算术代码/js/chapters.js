/* 九章蚀算 · 章节叙事数据
 * 每章: 若干 narrative 段 + 2 个 choice 节点 + 1-2 张 CG + 章末 puzzle
 * 段落类型: "narrative" | "choice" | "cg"
 * narrative.tone: "calm" | "eerie" | "climax"
 */

window.CHAPTERS = [
  // ================== CH 1 · 方田 ==================
  {
    id: 1,
    title: "方田",
    titleEn: "FANG TIAN",
    subtitle: "矩形之田，广从相乘",
    cgKey: "ch1",
    puzzleType: "lock",
    segments: [
      {
        type: "narrative",
        tone: "calm",
        text: "你在一间地下阅览室的长桌前坐下。桌上摊着那本残卷——《九章算术·方田》。雇主付了你半年的薪水，只要求一件事：把它完整地校算一遍。\n\n你戴上白手套，翻开第一页。纸张发出极轻的、像是某种昆虫关节折断的脆响。"
      },
      {
        type: "narrative",
        tone: "calm",
        text: "第一题: 「今有田广十五步，从十六步，问为田几何？」\n\n方田术曰: 广从步数相乘，得积步。你提笔，在草稿上写下\n\n15 × 16 = 240 步\n240 步 ÷ 240 = 1 亩\n\n答案工整。一亩，正合古制。"
      },
      {
        type: "choice",
        prompt: "准备处理下一题——一块不大不小的田。你注意到原纸上这道题的墨迹有些异样，像是被谁反复涂改过。你决定——",
        options: [
          { label: "用放大镜细看墨迹下方", next: "a" },
          { label: "不理会，按题目正常抄录", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "calm",
        branch: "a",
        text: "你俯身，玻璃抵近纸面。涂改的墨层下，隐约能看出更早的一行小字: 「此题不可解也」——但被重重压下，又写上正常的算式。\n\n你深吸一口气。古人也会犯错，修订原卷，没什么奇怪。"
      },
      {
        type: "narrative",
        tone: "calm",
        branch: "b",
        text: "你省了五分钟，直接誊抄题面。心里却有种奇怪的犹豫——仿佛那张纸不愿意你往下看。\n\n你摇摇头。睡眠不足的毛病又犯了。"
      },
      {
        type: "narrative",
        tone: "calm",
        text: "第二题: 「今有田广一里二百二十步，从三里一百五十步，问为田几何？」\n\n你按术: 1 里 = 300 步，于是\n广 = 520 步，从 = 1050 步\n广×从 = 546000 步\n\n除以 240 得 2275 亩。换算为顷，即 22 顷 75 亩。"
      },
      {
        type: "cg",
        key: "ch1",
        caption: "油灯在纸页上投下一圈浅黄的光。你伏案的影子，比你更先伸向桌子深处。"
      },
      {
        type: "narrative",
        tone: "calm",
        text: "夜已深。你抬起头揉了揉眼。最后一题，你选了一道中等的田亩题作为今天的收官——\n\n广 13 步，从 19 步。\n\n13 × 19 = 247。你把笔按在这个数字上，停了三秒。\n\n你记得自己刚才心算过，答案该是 247。你也确实写下了 247。可为什么纸上那个「7」，比你记忆中的要粗一点点？"
      },
      {
        type: "choice",
        prompt: "你盯着那个「7」。它回视着你。你——",
        options: [
          { label: "记下这个微小的异样", next: "a" },
          { label: "告诉自己是灯光问题", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "calm",
        branch: "a",
        text: "你在笔记本上工工整整写下: 「今日，第三题结果 247 步。纸上字迹与我记忆不符。」\n\n合上本子时，你听见旁边那本残卷发出一声非常轻的——\n\n翻页声。\n\n你没有碰它。"
      },
      {
        type: "narrative",
        tone: "calm",
        branch: "b",
        text: "你笑着骂了一句自己。灯芯确实有点歪，火苗抖得厉害。\n\n你没有写下这件事。但在你回家的路上、刷牙的时候、躺下的时候，那个粗粗的「7」一直悬在你眼睑后面。"
      },
      {
        type: "narrative",
        tone: "eerie",
        text: "雇主留了一个木匣，说如果今天完成得顺利，可以把当日的算稿放进去封存。木匣上有一组三位数字密码锁，雇主临走前只留下一句:\n\n「今日田亩。」\n\n你看着自己手中最后一题的结果，伸手去拨那三个齿轮。"
      },
      {
        type: "puzzleIntro",
        text: "——章末小游戏: 密码木匣——"
      }
    ],
    puzzleConfig: {
      type: "lock",
      title: "古匣密码",
      prompt: "雇主留下的木匣。三位数字密码。他说: 今日田亩——正是你今天算出的最后一块田的结果 (以步为单位)。",
      answer: "247",
      hint: "广 13 × 从 19 = ?",
      successText: "齿轮咔哒一声落位，木匣弹开一条缝。你没有往里看——今天已经够了。"
    }
  },

  // ================== CH 2 · 粟米 ==================
  {
    id: 2,
    title: "粟米",
    titleEn: "SU MI",
    subtitle: "以所有率，求所求率",
    cgKey: "ch2",
    puzzleType: "match",
    segments: [
      {
        type: "narrative",
        tone: "calm",
        text: "第二天。你回到阅览室，发现桌上那本残卷翻开在「粟米」章。你记得昨晚离开时，你是把它合上了的。\n\n阅览室没有其他人进出的记录。你把这个念头压下去。"
      },
      {
        type: "narrative",
        tone: "calm",
        text: "今日的题目是比例换算。所有率 50 (粟)，所求率 30 (粝米)。今有粟二斗一升——即 21 升——问为粝米几何？\n\n21 × 30 ÷ 50 = 12 升 6/10 升。\n\n你把结果工整写下: 「一斗二升六合。」"
      },
      {
        type: "choice",
        prompt: "下一题更复杂些: 要按比例把粟米分给三个县——甲、乙、丙。你想先——",
        options: [
          { label: "按粮仓总量列出总率", next: "a" },
          { label: "按三县各自人口写出所求率", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "calm",
        branch: "a",
        text: "你从总率入手。总率 = 100。你把 100 拆成三份: 甲 40、乙 35、丙 25。笔下的比例分得干净利落。"
      },
      {
        type: "narrative",
        tone: "calm",
        branch: "b",
        text: "你先列出三县所求率，从「各县人口」反推到「应得粟米」。每一行都严格遵循粟米术。"
      },
      {
        type: "narrative",
        tone: "calm",
        text: "你把三县的数字加起来，想核对总量。\n\n甲 + 乙 + 丙 = 99 石 9 斗 9 升 9 合 9 勺……\n\n你愣了一下。总量该是 100 石整。\n\n你重算了三遍。每一遍都得到同样的结果: 缺 0.0001 石——在古制下，这接近一粒粟的重量。"
      },
      {
        type: "cg",
        key: "ch2",
        caption: "一粒粟悬在你的算筹旁。它属于甲，也属于乙，也属于丙。它同时谁也不属于。"
      },
      {
        type: "narrative",
        tone: "eerie",
        text: "你不信。你把三县的所有粟米、所有分率、所有通分余数重新列过一遍。\n\n所有步骤都正确。\n\n多出的那 0.0001 石——它不属于任何一县，却又确实在那里。你把它画了一个圈，标了一个小小的 ⊗ 符号。\n\n半小时后，你回头看自己的草稿，那个 ⊗ 符号旁边，多了一笔。像是有人在你没看的时候，偷偷续写了一画。"
      },
      {
        type: "choice",
        prompt: "你——",
        options: [
          { label: "把那个多余的「单位」记录在正式稿里", next: "a" },
          { label: "圆整数字，假装它不存在", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "eerie",
        branch: "a",
        text: "你认真写下: 「分配后，存余一『孤单位』，不可归入任何县。」\n\n你写完之后，立即后悔了——因为你发现自己没法把这个句子读出声。舌头不愿意碰它。"
      },
      {
        type: "narrative",
        tone: "eerie",
        branch: "b",
        text: "你把 99.9999 写成 100。问题解决。\n\n但此后你每次闭眼，都能听见极轻极轻的计数声——某个数字在角落自己数着自己，一遍又一遍。"
      },
      {
        type: "narrative",
        tone: "eerie",
        text: "你整理今日的草稿，准备离开。雇主留了便条: \n\n「若今日三县分配无误，劳烦将县名与应得数目连好后封存。但请留心——」\n\n——「粮库先生登记时多写了一项，查出多的那一项，不要连它。」"
      },
      {
        type: "puzzleIntro",
        text: "——章末小游戏: 分配连线——"
      }
    ],
    puzzleConfig: {
      type: "match",
      title: "甲乙丙与多余之物",
      prompt: "三县与它们应得的粟米数。粮库先生多写了一项。按「甲 40、乙 35、丙 25」连线，不要连上多出来的那一项。",
      leftItems: [
        { id: "jia", label: "甲县" },
        { id: "yi",  label: "乙县" },
        { id: "bing",label: "丙县" }
      ],
      rightItems: [
        { id: "r40", label: "40 石" },
        { id: "r35", label: "35 石" },
        { id: "r25", label: "25 石" },
        { id: "rx",  label: "⊗ 孤单位" }
      ],
      pairs: [
        ["jia", "r40"],
        ["yi", "r35"],
        ["bing", "r25"]
      ],
      successText: "三根线拉紧。第四根「⊗」被你留在那里，像一条悬空的、没有对端的神经。"
    }
  },

  // ================== CH 3 · 衰分 ==================
  {
    id: 3,
    title: "衰分",
    titleEn: "SHUAI FEN",
    subtitle: "列衰而约，反衰而求",
    cgKey: "ch3",
    puzzleType: "sequence",
    segments: [
      {
        type: "narrative",
        tone: "eerie",
        text: "一周过去。方法已经熟练。你甚至可以边喝茶边解题。你觉得昨天那些事只是新工作带来的应激反应——理性回来了。\n\n今天是衰分章。要求用「方程术」联立求解几个未知量。你在稿纸上置方程:\n\n3x + 2y = 17\n5x + 3y = 28"
      },
      {
        type: "narrative",
        tone: "eerie",
        text: "你开始「损益」消元。写到一半，你揉了揉眼。\n\n抬头再看，第一行方程里的 2，变成了 3。\n\n你清楚记得刚才写的是 2。你的笔还在草稿边缘停着，墨点都没干。"
      },
      {
        type: "choice",
        prompt: "你——",
        options: [
          { label: "把所有系数用浓墨重新描一遍「锁住」", next: "a" },
          { label: "加快速度，不给它们变形的机会", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "eerie",
        branch: "a",
        text: "你一笔一画把每个数字描粗，像在给字打井字格的钉子。写完之后，你盯着纸面看了很久。\n\n没有再变。\n\n但你能感觉到，它们在等你眨眼。"
      },
      {
        type: "narrative",
        tone: "eerie",
        branch: "b",
        text: "你飞快地往下写。笔尖发烫。数字像一群你必须在它们逃走之前抓到的昆虫。\n\n你抓住了答案: x = 2, y = 4。你把它们按进纸里。"
      },
      {
        type: "cg",
        key: "ch3",
        caption: "数字在纸上爬。不是字，是在爬。它们有细小的、黑色的、分开又合拢的关节。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你好不容易写完答案: x = 2, y = 4。抬头几秒后，再看——\n\nx = 1, y = 3。\n\n答案在你眼前「化简」了。它自作主张，把自己变得更「简洁」。\n\n你代回原方程。验算无误。这组解……也对。\n\n但它不是你解出来的。是它自己选了新的身份。"
      },
      {
        type: "choice",
        prompt: "你——",
        options: [
          { label: "把自己的解擦掉，让书自己挑一个", next: "a" },
          { label: "硬压住，在答案旁画一个封印般的方框", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "a",
        text: "你把笔放下，退后一步。让那组数字安静地决定它自己是谁。\n\n十秒后，纸上只剩下: x = 0, y = 0。\n\n——这不是解，这是书在告诉你: 你的方程不需要未知数。"
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "b",
        text: "你用红墨画了个方框，把 x=2, y=4 圈起来。框角四点滴了四滴朱砂。\n\n朱砂干了以后变成了黑色。黑色的方框，像一口小小的井。井里的数字，你再也读不出是什么了。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你合上当天的稿纸。你意识到一件不能跟任何人说的事:\n\n这本书不是让你解题。它是通过题目，在教你——一点点——放弃对数字的控制权。\n\n它正在把「你」从式子里，消元。"
      },
      {
        type: "puzzleIntro",
        text: "——章末小游戏: 方程步骤复原——"
      }
    ],
    puzzleConfig: {
      type: "sequence",
      title: "方程之步",
      prompt: "雇主留下五张步骤卡片，被风吹乱了。请按方程术的正确顺序重排: 从「立式」到「得解」。",
      cards: [
        { id: "s1", text: "置方程: 将题中数量按广从之序排成方阵" },
        { id: "s2", text: "遍乘: 以首行为准，用首列系数遍乘他行" },
        { id: "s3", text: "直除: 用加减消去他行的首位系数" },
        { id: "s4", text: "反复损益，至方阵化为上三角" },
        { id: "s5", text: "反代求解: 自末行回溯，依次得出各未知数" }
      ],
      correctOrder: ["s1", "s2", "s3", "s4", "s5"],
      successText: "你排好最后一张卡，数字在暗处叹了一口气——像是不情愿地，承认你这次是对的。"
    }
  },

  // ================== CH 4 · 少广 ==================
  {
    id: 4,
    title: "少广",
    titleEn: "SHAO GUANG",
    subtitle: "分母互乘，求其通分",
    cgKey: "ch4",
    puzzleType: "anomaly",
    segments: [
      {
        type: "narrative",
        tone: "eerie",
        text: "少广章讲分数合约。规矩很简单: 分母不同时，通分；能约分时，约到最简。\n\n你一上午都在化简分数。72/96、128/256、45/60——每一个都能化到最简。\n\n直到你遇到那一个。"
      },
      {
        type: "narrative",
        tone: "eerie",
        text: "残卷右下方，有一道没编号的题，只写着一个分数:\n\n391 / 527\n\n你用更相减损术。527 - 391 = 136。391 - 136 = 255。255 - 136 = 119。136 - 119 = 17……\n\n你停不下来。每一步都合法，每一步都往更深的地方走。"
      },
      {
        type: "choice",
        prompt: "半小时过去了，你——",
        options: [
          { label: "查阅刘徽注，想找一个出口", next: "a" },
          { label: "咬牙再减一百步，一定要见到等数", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "eerie",
        branch: "a",
        text: "你翻开刘徽注。在「更相减损」这一条下方，刘徽用小字加了一句:\n\n「有数不可减者，不可列于算中。」\n\n不可减之数——你从未在汉代文献里见过这个说法。"
      },
      {
        type: "narrative",
        tone: "eerie",
        branch: "b",
        text: "你继续减。一百步、一百五十步、两百步……数字像一对一起跑向无穷的双胞胎。它们永远差着一点点，但也永远不同。\n\n你的手有点抖。你意识到自己在计算一个——不可约的整数比。\n\n这在汉代数学体系里，是不被允许的。"
      },
      {
        type: "cg",
        key: "ch4",
        caption: "纸上的分数线在湿润地蠕动。分子分母互相渗透。它们不想变回干净的数。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你明白了。\n\n这不是一个「需要化简的分数」。这是一个——穿着分数外皮的无理数。\n\n在古代数学体系里，它不应该存在。它是一个被偷偷塞进这本书的「异物」。\n\n你拿起稿纸，想把它撕掉。"
      },
      {
        type: "choice",
        prompt: "但你——",
        options: [
          { label: "把它标记为「非法」，继续往下做", next: "a" },
          { label: "还是把它抄到一张新纸上，备档", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "a",
        text: "你在它旁边写下「NON」，双手合上这一页。\n\n十分钟后你打开——「NON」不见了，只剩下那个分数。像是它吃掉了你给它的标签。"
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "b",
        text: "你仔细地抄了一遍，放进备档匣。\n\n你去喝了一口水。再回来翻备档——那一页空白。分数回到原卷上了。它不喜欢被复制。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你想起昨天的「孤单位」⊗。\n\n想起那组自己化简的方程。\n\n想起第一天晚上，那个粗了一点点的「7」。\n\n这些异物，不是同一本书里的不同错误。它们是——同一个东西，在不同的章节下穿的、越来越不合身的伪装。"
      },
      {
        type: "puzzleIntro",
        text: "——章末小游戏: 找出不该存在的分数——"
      }
    ],
    puzzleConfig: {
      type: "anomaly",
      title: "分数里的异物",
      prompt: "九个分数摊在古纸上。其中八个可以按更相减损化为最简。一个不能——那是一个披着分数外皮的无理比。找出它。",
      cells: [
        { text: "12/18", anomaly: false },
        { text: "15/25", anomaly: false },
        { text: "72/96", anomaly: false },
        { text: "391/527", anomaly: true },
        { text: "45/60", anomaly: false },
        { text: "21/28", anomaly: false },
        { text: "64/80", anomaly: false },
        { text: "50/75", anomaly: false },
        { text: "36/48", anomaly: false }
      ],
      successText: "你点中它的瞬间，九张格子同时褪色。只有那一格，像被人从纸后面，轻轻地抽走了。"
    }
  },

  // ================== CH 5 · 商功 · 均输 ==================
  {
    id: 5,
    title: "商功 · 均输",
    titleEn: "SHANG GONG · JUN SHU",
    subtitle: "按劳分配，以均其输",
    cgKey: "ch5",
    puzzleType: "sliders",
    segments: [
      {
        type: "narrative",
        tone: "climax",
        text: "第五章。你已经不再假装这是一份普通工作。\n\n商功章要求你计算各种几何体的体积: 刍甍、方亭、圆锥。\n\n你用古公式算方亭体积。图形在你笔下成形——可每次你完成一张图，它的某一条棱，就会自行弯曲成一个不存在于三维空间的角度。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你尝试闭一只眼。图形安静了一会儿。\n\n你闭上另一只。\n\n睁开时，整张纸上的方亭，变成了一个你不认识的、由内向外翻出来的形体。像是一只你之前只见过外壳、现在终于见到里侧的动物。"
      },
      {
        type: "choice",
        prompt: "你——",
        options: [
          { label: "把图形当作合理的非欧变体，认真计算", next: "a" },
          { label: "撕掉这一页，换一张新纸重画", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "a",
        text: "你承认它。你说好，你是合法的图形。你用古公式算它的体积。\n\n得到的体积数——是负数。"
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "b",
        text: "新纸上，你重新画方亭。一笔没画完，新纸上就浮出了昨天那个翻出来的形体的残影。\n\n残卷记得。哪怕换了纸，残卷记得。"
      },
      {
        type: "cg",
        key: "ch5",
        caption: "一个用负空间构成的人。你只能在他不在的地方，辨认出他的形状。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "均输章更过分。题目要求你按「户数 × 行程日数」把总赋额分给五个县。你把五县权重列好——\n\n甲 48、乙 36、丙 24、丁 18、戊 -12。\n\n戊县，权重是负的。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "没有人解释为什么戊县的权重是负的。也没有人解释: 这意味着——你要把赋米，分给一个需要「负 12」单位人口的县。\n\n一个由「不在场的人」构成的县。\n\n你忽然不想继续解这道题了。"
      },
      {
        type: "choice",
        prompt: "你——",
        options: [
          { label: "拒绝承认戊县，把它从算表里划去", next: "a" },
          { label: "按正负术，如实把负米分给不在场的人", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "a",
        text: "你把戊县整列划掉。\n\n半小时后，你发现甲乙丙丁总和，正好比应分总赋额，多出 12。\n\n那些米，没有甲乙丙丁的份。它们只属于那个你划掉的县。"
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "b",
        text: "你按规则操作。米数是 -12 米。你机械地写下「-12 米输往戊县」。\n\n——『输往』，这个词让你手腕发冷。负米，怎么输？\n\n回答自然浮起: 当然是「反向输」。不是你送出，是戊县——从你这里——抽走。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你终于理解「甲方」是谁了。\n\n你以为你在为某位古代官员校算。你错了。\n\n你在为这本书校算。你的每一个答案，都在被它回收、改写、使用。\n\n你不是在计算这个世界。你在帮这个世界算清——它究竟需要多少个「你」。"
      },
      {
        type: "puzzleIntro",
        text: "——章末小游戏: 均输权重调配——"
      }
    ],
    puzzleConfig: {
      type: "sliders",
      title: "五县权重之均",
      prompt: "按「户数 × 行程日数」调整五县权重，使总和恰为目标值 108。戊县权重必须保持为负——这不是建议，这是规则。",
      sliders: [
        { id: "jia",  label: "甲", min: 0,   max: 80, value: 20, target: 48 },
        { id: "yi",   label: "乙", min: 0,   max: 80, value: 20, target: 36 },
        { id: "bing", label: "丙", min: 0,   max: 80, value: 20, target: 24 },
        { id: "ding", label: "丁", min: 0,   max: 80, value: 20, target: 18 },
        { id: "wu",   label: "戊", min: -40, max: 0,  value: 0,  target: -18 }
      ],
      tolerance: 1,
      successText: "权重落位的瞬间，戊县的那一格在滑轨上留下一道冷痕，像有什么东西刚刚从那里——离开。"
    }
  },

  // ================== CH 6 · 盈不足 · 方程 ==================
  {
    id: 6,
    title: "盈不足 · 方程",
    titleEn: "YING BU ZU · FANG CHENG",
    subtitle: "两假设以求实，终无解之所归",
    cgKey: "ch6",
    puzzleType: "maze",
    segments: [
      {
        type: "narrative",
        tone: "climax",
        text: "最终章。\n\n残卷到最后，只剩一道题。没有题面——只有一个空白的位置，等着你把数字填进去。\n\n你试着用盈不足术两次假设:\n第一次假设，盈 r；\n第二次假设，不足 s。\n\n按公式: 人数 = (a·s + b·r) / (r + s)。你代入所有量——分母是零。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你换了假设。又一次分母为零。\n\n又一次。\n\n又一次。\n\n无论你怎么设，r + s 总是恰好等于 0。"
      },
      {
        type: "choice",
        prompt: "你——",
        options: [
          { label: "继续试下去。数学总有答案。", next: "a" },
          { label: "停笔。也许「无解」才是它要的回答。", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "a",
        text: "你又试了二十分钟。你在草稿上写满了假设。\n\n你忽然意识到——自己所有的假设，最后都指向同一个未知数:\n\n「你」"
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "b",
        text: "你放下笔。「无解」两个字，你写得很慢很慢。\n\n纸上自动浮现出一行小字:\n\n「无解不是没有解。无解是: 解不在方程里，在列方程的那个人身上。」"
      },
      {
        type: "cg",
        key: "ch6",
        caption: "你低头看自己的手。指尖正在变成墨。一个笔画一个笔画地，把你自己写进这张纸。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你终于理解了整本书的结构。\n\n第一章多出的粗「7」，那是它在试笔。\n第二章多出的 ⊗ 孤单位，那是它预留的座位。\n第三章自动化简的方程，那是它把你消元。\n第四章不可约分数，那是它留下的、它的本体签名——一个不能被汉代数学承认的、真正的无理存在。\n第五章负权重的戊县，那是它告诉你: 你不需要「在」，才能被分配。\n\n而最终章的无解方程——\n\n那是你自己。"
      },
      {
        type: "choice",
        prompt: "你现在有两个选择:",
        options: [
          { label: "在空白处，写下自己的名字，设为 0", next: "a" },
          { label: "合上残卷，把它推回原来的位置", next: "b" }
        ]
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "a",
        text: "你写下了自己的名字。\n\n纸吸进去一点墨。\n\n你感到身后的灯轻轻一暗。又亮起来。\n\n你抬头——灯下多了一个影子。"
      },
      {
        type: "narrative",
        tone: "climax",
        branch: "b",
        text: "你合上残卷。推回去。\n\n可书页没有真的合拢。你能感觉到——它依然摊开在某一处，在你看不见的地方，继续写着。\n\n它写的是「你离开阅览室后的每一秒」。"
      },
      {
        type: "narrative",
        tone: "climax",
        text: "你终于读懂了第二章那个多出来的「孤单位」。\n\n它不是分配的残数。\n\n它是这本书留给下一个校算者的——座位编号。\n\n你，就是第 ⊗ 个。"
      },
      {
        type: "puzzleIntro",
        text: "——章末小游戏: 从书的中心走出去——"
      }
    ],
    puzzleConfig: {
      type: "maze",
      title: "最后一条路",
      prompt: "地下阅览室的结构在你眼前变成了一张算图。从 ⊙ 走向 ✕。你以为你在找出口——其实是书在找你的落脚点。",
      successText: "你走到了出口。门开了。门后——是同一间阅览室，同一张桌子，同一本摊开的残卷。坐着的，是你。"
    }
  }
];

window.ENDING = {
  title: "——校 · 算 · 毕——",
  cgKey: "ending",
  paragraphs: [
    "你在桌前坐下。你面前摊着一本残卷。",
    "你戴上白手套，翻开第一页。纸张发出一声极轻的——像是昆虫关节折断的——脆响。",
    "「今有田广十五步，从十六步，问为田几何？」",
    "你提笔。你不记得自己为什么要提笔。你只是——开始写。",
    "隔壁的座位上，⊗ 号静静地等着下一个人。",
    "",
    "《九章算术》共九章。你只校算了六章。",
    "剩下的三章，由下一个你来完成。"
  ]
};
