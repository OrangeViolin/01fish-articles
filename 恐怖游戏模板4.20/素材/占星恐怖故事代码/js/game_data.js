/* 《星蚀之书》 — Narrative, choice, CG, puzzle data.
   Each chapter is a flat array of segments, each segment has a "type":
     - text: narrative (styles: normal | dim | whisper | bleeding | broken)
     - choice: present 2 options; selecting shows that option's follow_text then continues
     - cg: triggers CG overlay with caption, then continues */

window.STARCLIPSE_META = {
  title: '星蚀之书',
  eyebrow: 'L I B E R · E C L I P S I S',
  subtitle: '当你读懂星盘，星盘也在读懂你。',
  warning: {
    headline: '告诫',
    body: '你将要读到的，是本不该由人类理解的规律。一旦理解，便无法再以原先的方式注视天空。本游戏包含<em>宇宙恐怖</em>与<em>日常侵蚀</em>主题，可能引起不适。确定继续？',
    cta: '我仍愿翻开',
    cancel: '退回'
  },
  closer: '星辰低语，并非祝福。你已窥见帷幕之后。',
  cgStyleBase:
    'dark realistic illustration, cosmic horror, eerie and unsettling atmosphere, muted ochre and deep shadow palette, intricate fine details, professional editorial illustration, high contrast chiaroscuro, sense of vast emptiness and psychological tension, no jump scare imagery, subtle dread, 1:1 composition, painterly brushwork, grainy texture, aged manuscript feel'
};

window.STARCLIPSE_BG_PROMPT =
  'A dim astrologer’s study at midnight viewed from the doorway: a single brass desk lamp casting amber light on an open natal chart covered in handwritten notes, a dusty antique brass astrolabe, leather-bound arcane tomes stacked precariously, quill and inkwell, faint curl of incense smoke, a tall arched window showing an impossible sky where the stars form spirals that should not exist, wallpaper peeling at the corners suggesting slow decay, long shadows that reach toward the viewer, mood of unease and cosmic wrongness, cinematic, painterly, muted brown and midnight indigo palette, occult, subtle horror. ' + window.STARCLIPSE_META.cgStyleBase;

/* ============================================================
   Chapter data
   ============================================================ */
window.STARCLIPSE_CHAPTERS = [
  /* ---------------------------------------------------------- Chapter 1 */
  {
    id: 'ch1',
    index: 1,
    title: '深夜的委托',
    atmosphere: '正常',
    hint: '十一点整。一封加密邮件，一份精确到秒的出生数据。你是一名职业占星师，这本不该是今晚最奇怪的一件事。',
    cgPrompt:
      'Over-the-shoulder view of an astrologer at a cluttered desk at 11pm, computer screen displaying a detailed natal chart with twelve houses and zodiac glyphs, reflection of a second chart faintly visible in the dark window behind, a coffee mug half-drained, warm desk lamp light, shadows creeping at the edges of the room, a subtle uneasy symmetry to the chart placements, mood: professional calm with first hint of wrongness. ' +
      window.STARCLIPSE_META.cgStyleBase,
    cgCaption: '屏幕上的星盘安静地旋转。你还没有意识到——有些东西，已经在和你对视。',
    segments: [
      { type: 'text', text: '深夜十一点。你的工作室只亮着桌上那盏黄铜台灯。电脑屏幕前摊着三份未回的邮件，一杯半凉的咖啡，和一本翻到折角的《现代占星学导论》。你的客户大多白天预约，深夜的委托不算罕见，但也不多见。' },
      { type: 'text', text: '新邮件的提示音把你从思绪里拉回来。发件人一栏是一串随机字符。主题：『紧急咨询：关于我的星盘，有些事不对劲』。正文只有两行——附件里是一份出生数据，精确到秒，精确到经纬度的小数点后四位。' },
      { type: 'text', text: '你皱了皱眉。这种精度通常来自专业同行，或者偏执狂。你把数据导入星盘软件。进度条走满的瞬间，轮盘开始生成——上升点天蝎，月亮第八宫，木星与冥王星成四分相。一个典型的、关于深度、危机与转化的配置。' },
      {
        type: 'choice',
        text: '你的视线落到邮件正文最后一句话：『最近，我总是梦见星辰在倒转。』你如何回应？',
        options: [
          {
            id: 'a',
            text: '把梦境归为心理投射，专注于纯技术分析。',
            follow: '你拉开新的文档，开始标注主要相位——那是你受过的训练告诉你的：第一步是结构，第二步才是叙述。星盘不理会人的梦，它只是一张图。你说服自己。'
          },
          {
            id: 'b',
            text: '把那句话单独复制到备注里，留作后续参考。',
            follow: '你小心地把这句话贴在文档顶部，独立成段，像对待一段证词。老师教过你，来访者的原话是图未展开的半边。你不知道这半边会怎么展开。'
          }
        ]
      },
      { type: 'text', text: '你先做标准功课：出生时刻校准、宫位系统选择、象限分布、阴阳元素比例。一切都在正常范围。客户的星盘像一个刚拆开包装、干净得有点过分的棋盘。' },
      { type: 'text', text: '准备咨询的流程你已经做过几百遍——把客户的盘"内化"为你自己意识的一部分，让行星和宫位像家具一样摆进你的脑海。你盯着屏幕，努力让这张盘在你心里生根。' },
      { type: 'text', text: '它没有生根。它像一块你放进水里的石头，咕嘟一声，就沉下去了。' },
      { type: 'cg' },
      { type: 'text', text: '你做了杯新的咖啡，告诉自己今晚太累。你打开日程表，决定给客户回一封简短的邮件，预约明早十点的正式咨询。附上标准问卷链接。你按下发送。' },
      {
        type: 'choice',
        text: '邮件发出的瞬间，屏幕一角跳出提示：『对方已读』。现在是凌晨一点十七分。你要：',
        options: [
          {
            id: 'a',
            text: '关掉软件，去睡觉。',
            follow: '你起身，走向卧室。走到门口又折回来——你把窗帘拉上。星星不应该让你感到被盯着。但今晚好像有点。',
            dim: true
          },
          {
            id: 'b',
            text: '再扫一眼星盘，看看有没有遗漏。',
            follow: '你再次点亮屏幕。星盘还在那里。你看了三十秒，没发现新东西。只是——你发誓，刚才木星的符号，角度和你记忆里不太一样。一点点。',
            dim: true
          }
        ]
      },
      { type: 'text', text: '不管你选哪个，第二天早上九点五十八分，客户准时在系统里排队，比约定早了两分钟。他的用户名显示为：——』（一个你看不见的破折号，像被删除的姓名。）' }
    ],
    puzzle: {
      type: 'connect',
      title: '第一章 · 基础连线',
      sub: '你把客户邮件里零散的出生数据，与星盘上的基础要素逐一对应。——这是你做过几百次的事。',
      config: {
        left: [
          { id: 'L1', text: '出生时刻 · 00:43' },
          { id: 'L2', text: '出生地 · 北纬 31.23°' },
          { id: 'L3', text: '主诉 · 反复的倒转之梦' },
          { id: 'L4', text: '家族史 · 每一代都有人"消失"' },
          { id: 'L5', text: '当前流年 · 29 岁' },
          { id: 'L6', text: '梦境方位 · 始终在西方' }
        ],
        right: [
          { id: 'R1', text: '上升点（ASC）' },
          { id: 'R2', text: '天顶（MC） / 本地经纬' },
          { id: 'R3', text: '第八宫（潜意识 · 转化）' },
          { id: 'R4', text: '南交点（代际业力）' },
          { id: 'R5', text: '土星回归周期' },
          { id: 'R6', text: '降落点（DSC · 关系之锚）' }
        ],
        pairs: [
          ['L1', 'R1'], ['L2', 'R2'], ['L3', 'R3'],
          ['L4', 'R4'], ['L5', 'R5'], ['L6', 'R6']
        ]
      },
      success: '你的连线全部正确。这本该让你放下心，但你忽然发现——在你连线的过程中，客户的星盘符号，有几个好像自己悄悄换了位置。你回头看，它们又是原来的样子。',
      hint: '点击左侧一项，再点击右侧相应的一项，即可完成一对连线。'
    }
  },

  /* ---------------------------------------------------------- Chapter 2 */
  {
    id: 'ch2',
    index: 2,
    title: '星盘中的裂痕',
    atmosphere: '微妙不安',
    hint: '客户坐在你对面。他的星盘并不只是复杂——它在用一种你学过的术语，说一些它不该说的事。',
    cgPrompt:
      'A natal chart diagram rendered as if drawn on aged parchment, zodiac glyphs and planetary symbols arranged in a wheel, but with subtle impossibilities: one planet appears simultaneously in two houses, aspect lines forming a geometric shape that crosses through itself, a grand cross overlaid with a yod pointing directly at the viewer, thin blood-red ink where certain aspects are drawn, faint shadow of a face beginning to emerge from the pattern, occult diagram aesthetics, candlelight illumination, unease rising. ' +
      window.STARCLIPSE_META.cgStyleBase,
    cgCaption: '四个天体，锁在一个完美的大十字里——但你数了三遍：那不是四个，是五个。',
    segments: [
      { type: 'text', text: '第二天上午十点零二分。视频开始。屏幕另一端的客户戴着口罩和帽子，只露出一双眼睛。声音经过滤波器处理，像隔着一层薄水。他说：『谢谢你愿意见我。我不知道还能找谁。』' },
      { type: 'text', text: '你把共享屏幕打开，让他看自己的盘。你说：『让我们从结构开始。你有一个相当强的八宫群——四个行星聚集在第八宫，这叫做星群。说明你的人生有一个主题，会反复在深度、危机、与他人的情感/资源纠缠里展开⋯⋯』' },
      { type: 'text', text: '他打断你：『那个大十字，是什么？』' },
      { type: 'text', text: '你切换到相位层。四颗行星，两对对冲，相互之间全部是九十度。标准的、几乎教科书式的大十字——它像一个被牢牢钉进客户人生里的铁框，四边都在拽他。' },
      {
        type: 'choice',
        text: '你解释大十字。你选择的用词是：',
        options: [
          {
            id: 'a',
            text: '"一种需要反复用力去平衡的张力配置，可以被整合的。"',
            follow: '他听完，沉默了几秒。然后说：『你确定它可以被整合吗？我家族里，所有的人，在 29 岁那年都⋯⋯都得把这口井挖到底。』你没有立即回话。'
          },
          {
            id: 'b',
            text: '"它被描述为一副土星式的枷锁——人被四个方向同时拉住。"',
            follow: '他笑了一下，那个笑没有到眼睛里。他说：『土星式的枷锁。你知道吗，我爷爷的星盘上也有这个，我爸也有。他们都在 29 岁那年去世了。』你感到自己脊背有点凉。'
          }
        ]
      },
      { type: 'text', text: '你把注意力移到更复杂的部分。两颗行星六合，同时分别与第三颗行星成 150 度——教科书称之为"上帝之指"（Yod）。一个指向性的配置，说明当事人有一件"注定要做的事"。' },
      { type: 'text', text: '你习惯性地用光标顺着线画一圈，想给他展示 Yod 的形状。就在光标画过的瞬间，你看见——在大十字的图形中央，多出了一条不该存在的相位线。' },
      { type: 'text', text: '它把四颗行星的几何中心，和一颗本该在第八宫的冥王星——但此刻正悄悄地，同时出现在第八宫和第十二宫——连成了一个失谐的五角。五角，不是四角。' },
      { type: 'cg' },
      { type: 'text', text: '你眨了眨眼。再看。它又变回了一个干净的大十字。你对自己说，是光标残影。你对客户说：『抱歉，软件卡顿了一下。我们继续。』' },
      {
        type: 'choice',
        text: '你决定怎么处理这件你刚才看到的事？',
        options: [
          {
            id: 'a',
            text: '截一张图保存。',
            follow: '你按了快捷键。电脑发出截屏的咔嗒声。可是当你打开图库，那张截屏里，大十字只有四颗行星，和一个所有人都见过的普通形状。第五颗不在。你的嘴里有点干。'
          },
          {
            id: 'b',
            text: '当作没看见，继续推进咨询。',
            follow: '你继续讲解。但在你说话的时候，光标的影子落在星盘上，每一次移动都让你觉得图案在你身后重新排列。像一群在你看不见时，窃窃私语的学生。'
          }
        ]
      },
      { type: 'text', text: '咨询结束。客户下线前说了最后一句话：『你看到那第五颗了，对吗？』然后画面变黑。你看着自己在黑色屏幕上的倒影——你的影子，似乎慢了你半拍才停下动作。' }
    ],
    puzzle: {
      type: 'anomaly',
      title: '第二章 · 寻找异常',
      sub: '你关掉视频会议，把那张盘放大到最大。你告诉自己——只是复盘一下刚才的违和感。你一定看错了。',
      config: {
        count: 3,
        hits: [
          { id: 'A1', x: 50, y: 36, w: 16, h: 14, label: '同时出现在两个宫位的冥王星' },
          { id: 'A2', x: 28, y: 66, w: 14, h: 14, label: '指向圆心之外的 Yod 指针' },
          { id: 'A3', x: 74, y: 54, w: 16, h: 16, label: '第五颗不属于这张盘的行星' }
        ],
        decoys: [
          { id: 'D1', x: 20, y: 30 },
          { id: 'D2', x: 80, y: 28 },
          { id: 'D3', x: 62, y: 78 }
        ]
      },
      success: '你在 11 点的太阳光下，把三处异常都圈出来了。你把文件另存为 v2——存盘的那一刻，屏幕显示："此文件已经存在，是否覆盖最新版本 v17？"v17。你只存过一次。',
      hint: '星盘上有 3 处违反占星基本规则的地方。悬停查看可疑区域，确认异常时点击它。'
    }
  },

  /* ---------------------------------------------------------- Chapter 3 */
  {
    id: 'ch3',
    index: 3,
    title: '交点的低语',
    atmosphere: '明显异常',
    hint: '月亮交点永远在逆行——这是所有占星师学的第一课。那么，它为什么会停下？',
    cgPrompt:
      'A leather-bound antique astrological manuscript opened on a table, its two-page spread showing detailed diagrams of the Moon’s nodes (Rahu and Ketu) but the nodes are drawn motionless while an annotation in Latin script reads "statio impossibile". A magnifying glass rests beside it. Through a grimy window, a crescent moon appears upside down, casting pale blue light. Dust motes suspended in the air. The diagrams seem to be watching back. Renaissance-era occult tome aesthetics. ' +
      window.STARCLIPSE_META.cgStyleBase,
    cgCaption: '古籍上用拉丁文写着 "Statio Impossibile"——不可能的静止。你把这一页翻了三次，每次它的批注都多一行。',
    segments: [
      { type: 'text', text: '咨询结束后你没睡。你回到客户星盘前，把月亮的南北交点单独调出来——北交点代表灵魂这一世要走的方向，南交点代表上一世的业力残余。它们每月向西移动 1 度 40 分，18.6 年走完完整一圈。它们永远在逆行。' },
      { type: 'text', text: '你为客户的北交点画一条推运曲线，从他出生到今天。普通人的交点轨迹是一条平稳的斜线。' },
      { type: 'text', text: '他的，不是。他的北交点在 2019 年 3 月 7 日——停下来了。从那天开始，接下来的 1700 多天，它一动没动。平交点不会停，真交点偏差也不会超过 2 度。他的真交点是静止的。零度偏差。' },
      {
        type: 'choice',
        text: '你该怎样处理这个数据？',
        options: [
          {
            id: 'a',
            text: '校验软件——换一个计算引擎重新算一遍。',
            follow: '你装上了第二个 ephemeris 引擎。结果相同。你又试了第三个、第四个。全部一致。不是软件坏了。软件说的是实话。这件事发生了。'
          },
          {
            id: 'b',
            text: '查古籍——去找有没有前人记录过类似的现象。',
            follow: '你书架最底层那本你从未真正翻完的《中世纪占星术选注》，你把它抽出来。封面是脆的。你翻到索引，找到一个词："交点之静"（Statio Nodi）。'
          }
        ]
      },
      { type: 'text', text: '无论你先做哪件事，最后你都会做到另一件。然后你会在第二本书、第三本书里，看到同一段拉丁注释：』当月亮的节点在一张盘中停下时，此盘所属之人已不再属于他自己的命运。他的命运，已被另一位重写。』' },
      { type: 'text', text: '你合上书。客户邮件里那句话——"最近我总是梦见星辰在倒转"——像一颗石头落进你的胃里。' },
      { type: 'cg' },
      { type: 'text', text: '你继续往下查。文献里提到，真正可怕的并不是静止本身，而是当节点静止时，另一套数字会开始出现：被"接管"那位的经纬坐标，会从星盘上某个你原本从未注意的位置，浮现出来。像签名。' },
      { type: 'text', text: '你返回客户的盘。你用软件的取数器，悬停在第八宫冥王星的位置——弹出来的是一个经度数字和纬度数字。不是占星度数。是地球上真实的坐标。' },
      {
        type: 'choice',
        text: '你要把这个坐标输入地图看看它指向哪里吗？',
        options: [
          {
            id: 'a',
            text: '看。我得知道。',
            follow: '你把坐标粘进地图。页面加载。光标定位在——你住的城市，你的街区，你这栋楼。第十七层。你在十七楼。'
          },
          {
            id: 'b',
            text: '先不看。先把客户的邮件再读一遍。',
            follow: '你重新打开他的邮件。正文比你记忆里长了一段——"对了，你住的那栋楼，我小时候来过。我爷爷带我去过十七楼。"你不记得昨晚有这段。'
          }
        ]
      },
      { type: 'text', text: '你感到一种非常安静的恐惧——不是惊叫的那种，是地板在脚下开始以你察觉不到的速度倾斜的那种。你回到古籍那页。你发誓，刚才那页下方的批注，现在多了一行。那一行是用另一种笔迹写的：「进度：1 / 4」。' }
    ],
    puzzle: {
      type: 'password',
      title: '第三章 · 禁忌之书',
      sub: '文献最后一页被铁锁封住。旁边留了一段密注：「以节点静止之坐标，寻其根。四位整数，无分秒，北向逆时。」',
      config: {
        digits: 4,
        answer: '1907',
        clues: [
          '节点进入静止的那一天：2019 年 03 月 07 日。',
          '真交点零度偏差。静止的经度显示为：E121.47°。',
          '静止的纬度显示为：N31.23°。',
          '文献要求："纬度北向整数 + 日期月日末四位，连写，倒序取 4 位。"',
          '提示：3 月 7 日的日期数字 307，纬度整数 31——将它们拼为六位（031307），从末尾开始倒回去读四位。',
          '也可以这样想：把 7091（倒序）再按"北向逆时"镜射——得到一个你已经见过的、不该存在的年份。1907。'
        ]
      },
      success: '铁锁弹开的那一刻，古籍最后一页自己翻了过去。上面只写着一个词，用这一行笔迹，用你的笔迹：「早该停下」。',
      hint: '答案是 4 位数字。仔细读提示——这本书在用日期、坐标和"倒序"的规则引你去一个特定的年份。'
    }
  },

  /* ---------------------------------------------------------- Chapter 4 */
  {
    id: 'ch4',
    index: 4,
    title: '土星的凝视',
    atmosphere: '明显异常',
    hint: '土星 29.5 年一圈。它是时间本身的法则。你的客户，正在经历他的第一次土星回归——精确到天。',
    cgPrompt:
      'A tall grandfather clock with the face replaced by the glyph of Saturn, hands frozen pointing at unusual angles. Behind the clock, a cracked mirror reflects an older version of the viewer with hollow eyes. In the foreground, sepia-toned photographs spread across a desk showing three generations of men each at age 29, each photo darker than the last, the most recent nearly unreadable. A ring of dust on the desk where a picture should be. Cold light through shutters. Time feels wrong. ' +
      window.STARCLIPSE_META.cgStyleBase,
    cgCaption: '三代人，同一天，同一个年龄。照片的边缘发黑——像每一次时间的潮水，都在那张脸上留下刻痕。',
    segments: [
      { type: 'text', text: '你不睡了。你把客户所有亲属的出生数据都要了过来——他在邮件附件里给你发了一份族谱。每一条都精确到秒。这种偏执，在这种时候，反而是礼物。' },
      { type: 'text', text: '你开始计算。他的爷爷，出生于某年——土星回归发生在他的 29 岁零 7 个月零 3 天。那一天他过世了。他的父亲——29 岁零 7 个月零 3 天，同样。' },
      { type: 'text', text: '你的客户出生时间，你按下计算器：他的第一次土星回归精确落在 29 岁零 7 个月零 3 天。那天是——三周后的周四。' },
      {
        type: 'choice',
        text: '这个精确度超过了统计概率。你的第一反应是：',
        options: [
          {
            id: 'a',
            text: '"种瓜得瓜。这是业力的确切兑现。"',
            follow: '你想起课程里的话——土星是教师，是收割者。赫尔墨斯哲学说，凡事皆有因，凡事必有果，不存在巧合。你第一次觉得这句话本身是冷的。'
          },
          {
            id: 'b',
            text: '"土星不只是时间，它在‘主’某种疾病——我要查一下他的健康档案。"',
            follow: '你查资料：土星主皮肤、骨骼、牙齿，和"缺乏状态"的疾病。它还"主"抑郁——精神科的普通感冒。你打开客户附来的体检报告。他的钙化指标在过去两年逐月上升，齿龈线在退。'
          }
        ]
      },
      { type: 'text', text: '你又做了一件让你脊背发凉的事。你把你自己的出生数据输入了同一个计算器。' },
      { type: 'text', text: '你的第一次土星回归，三周后的周四。同一天。' },
      { type: 'cg' },
      { type: 'text', text: '你靠回椅背。你想起过去这一年，你越来越难入睡；你的手腕每天早晨像生了锈，要绕五分钟才松开；你的镜子里那个人，眼底的阴影一个月比一个月深。你以为那叫"过劳"。现在你知道，它有更古老的名字。' },
      { type: 'text', text: '你翻到古籍第二册，关于土星周期的章节。它用一种非常平静的口气说：『土星不伤人。它只是把你原本就欠的账，在合账日一次性清算。』' },
      {
        type: 'choice',
        text: '你做了一个决定：',
        options: [
          {
            id: 'a',
            text: '把你自己的星盘，和你客户的，并排放在屏幕上对比。',
            follow: '并排之后，你发现——你们的八宫几乎完全重合。你的冥王星落在他北交点本该停下的那个点。你是他命运里"另一位重写者"的候选之一吗？',
            bleeding: true
          },
          {
            id: 'b',
            text: '拨打客户的电话。',
            follow: '电话那头响了两声。接起来的是你自己的声音。你愣住。那个"你"温柔地说：『不用急。我已经在替你继续了。』电话挂断。你的手机屏幕时间显示：三周后的周四，00:00。',
            bleeding: true
          }
        ]
      },
      { type: 'text', text: '你站起来，到窗边——外面天色是你一整天里从未注意过的那种。既不像白天，也不像傍晚。像一个你从未见过的"中间"。像一个不属于地球时钟的时段。' }
    ],
    puzzle: {
      type: 'sequence',
      title: '第四章 · 时间的账本',
      sub: '你把家族三代人的创伤节点，和土星周期的天文坐标，写在卡片上，试图把它们按时间线重新排回去。',
      config: {
        correctOrder: [
          { id: 'S1', text: '1907 · 曾祖父出生 · 土星在第八宫起点' },
          { id: 'S2', text: '1936 · 曾祖父 29 岁 · 土星首次回归 · "消失"于矿井' },
          { id: 'S3', text: '1965 · 祖父 29 岁 · 土星首次回归 · "消失"于海上' },
          { id: 'S4', text: '1994 · 父亲 29 岁 · 土星首次回归 · "消失"于自家书房' },
          { id: 'S5', text: '2019.03.07 · 客户节点静止 · 命运被外部接管' },
          { id: 'S6', text: '2023 · 客户 29 岁进入前置期 · 土星已在第八宫度过三分之一圈' },
          { id: 'S7', text: '本月 · 你第一次察觉自己的土星周期与客户重合' },
          { id: 'S8', text: '三周后周四 · 土星精确回归 · 合账日' }
        ]
      },
      success: '你把八张卡片按时间顺序排完。排完之后，你发誓，第八张卡片上的"合账日"下方——多了一行极小的字："此位已有人认领"。',
      hint: '用卡片上的"↑ / ↓"按钮调整顺序，让它们按时间从早到晚排列。'
    }
  },

  /* ---------------------------------------------------------- Chapter 5 */
  {
    id: 'ch5',
    index: 5,
    title: '冥府的邀请',
    atmosphere: '恐怖高潮',
    hint: '珀耳塞福涅每年三分之二在地上，三分之一在地下。那——如果你发现此刻的季节对不上了呢？',
    cgPrompt:
      'A hand-drawn mythological diagram depicting Persephone holding a pomegranate, half her body above ground among autumn leaves, half below among roots and bones, but the diagram has been torn and reassembled incorrectly so that the seasonal directions point where they should not. A shadowy figure wearing the Helm of Hades (invisible crown) stands at the threshold. Outside a window, the visible season contradicts the calendar: snow on one side, summer flowers on the other. Chiaroscuro lighting, ancient fresco aesthetics with cracked paint. ' +
      window.STARCLIPSE_META.cgStyleBase,
    cgCaption: '插图被撕碎过，又被拼错。左边的季节是冬，右边是夏。而外面，你的窗外——正在同时发生两者。',
    segments: [
      { type: 'text', text: '你不再回避窗外。你走到窗边，把窗帘拉开。' },
      { type: 'text', text: '街对面的老槐树，一半还带着夏末的绿叶，一半落满了霜。人行道的这边有人穿着短袖，对面有人裹着大衣。没有人觉得不对。只有你觉得不对。' },
      { type: 'text', text: '你回到桌前，古籍自己翻到了冥王星的章节。哈迪斯（Hades）、普鲁托（Pluto）、狄斯（Dis）——同一个神的三个名字。"Dis"的字源是"离开"、"驱逐"、"开除"。这位神的本质，就是"移除"本身。' },
      { type: 'text', text: '他戴着独眼巨人所造的"隐身盔"，永远留在冥界不现身，极少来到地面。他的力量不在于你能看见，而在于你不能。' },
      {
        type: 'choice',
        text: '你翻到珀耳塞福涅的故事。石榴籽那段。你注意到书上附了一条你从没注意过的旁注：',
        options: [
          {
            id: 'a',
            text: '"每吃一粒，多留一月。她吃了六粒。"',
            follow: '六粒，六个月。不是神话里的四个月。你记得你从小学到的比例是 2/3 上 / 1/3 下。这里说的是 1/2 对 1/2。书在用它的版本，强行改写你记得的版本。'
          },
          {
            id: 'b',
            text: '"宙斯与冥王共谋——明面上的秩序与暗处的掌控，从未真正分离。"',
            follow: '你突然理解——占星学里的"宙斯位面"（木星、扩张、显性秩序）与"冥王位面"（隐匿、转化、重写），不是两种力量。它们是一个东西，从两个方向向你走来。'
          }
        ]
      },
      { type: 'text', text: '你的手指在书页上停住。书页的纸变得温的。你抬头——窗外刚才那棵一半夏一半冬的槐树，此刻整棵都在落叶。所有的叶子。一秒之内。这一秒里没有风。' },
      { type: 'cg' },
      { type: 'text', text: '你听到身后——不，应该说，你"感觉"到身后——站了一个人。你不敢回头。你听见他呼吸。他呼吸的节拍，和你呼吸的节拍完全一样。' },
      { type: 'text', text: '你屏住一口气。身后的呼吸也停了，停了正好你屏住的那么久。然后你们同时呼出。你听见他笑了一声，非常轻。笑完之后他说——用你的声音——："我们一直在重新排季节。你的，迟到了二十九年半。"', bleeding: true },
      {
        type: 'choice',
        text: '你：',
        options: [
          {
            id: 'a',
            text: '什么也没说，盯着书页。',
            follow: '书页开始自动翻。翻到某一页停下。那页是你的星盘。不是客户的——是你的。第八宫上被人用红笔画了一个"到达"。',
            bleeding: true
          },
          {
            id: 'b',
            text: '小声问：你是谁？',
            follow: '他回答：『你知道我是谁。我是你二十九岁半时，会去成为的那个你——但你永远到不了那里，因为我已经在那里了。』',
            bleeding: true
          }
        ]
      },
      { type: 'text', text: '他说完，你感到肩膀被轻轻拍了一下。你闭着眼睛伸手去碰——肩上什么都没有。只有一只手的温度，留了一秒。' }
    ],
    puzzle: {
      type: 'jigsaw',
      title: '第五章 · 季节的拼图',
      sub: '古籍里那张被撕开的季节循环图，你现在要把它拼回去。你能感觉到——当它拼完，外面的季节也会被"校准"。',
      config: {
        rows: 3,
        cols: 3,
        legend: [
          '00 · 春 · 始', '01 · 夏 · 显', '02 · 夏末 · 止',
          '03 · 秋 · 落', '04 · 冥界 · 门', '05 · 冬 · 蛰',
          '06 · 初春 · 返', '07 · 石榴 · 6', '08 · 归 · 末'
        ]
      },
      success: '最后一块拼上。外面槐树上的叶子，从地上飞回到枝头——倒着飞。你还没来得及记住这一幕，枝头已经结满了你从没见过的黑色果实。',
      hint: '把右侧的 9 块碎片按左上到右下的顺序（00-08）填进左侧的格子。点击一块碎片，再点击目标格子即可放置。'
    }
  },

  /* ---------------------------------------------------------- Chapter 6 */
  {
    id: 'ch6',
    index: 6,
    title: '星蚀之时',
    atmosphere: '结局',
    hint: '你终于理解了星盘要告诉你的事。你需要做的，只剩最后一件——把"你"调谐到正确的频率上。',
    cgPrompt:
      'A lone astrologer sitting upright at a desk, lit only by a cold pale light from above, eyes open but pupils replaced with spiraling zodiac wheels, a faint second shadow standing directly behind the figure overlapping perfectly, above them the ceiling has dissolved into the actual cosmos with impossible spiral galaxies watching downward like giant eyes, the natal chart on the desk has been replaced by a mirror, stillness, no terror expressed on the face only acceptance, cosmic horror, vast silence. ' +
      window.STARCLIPSE_META.cgStyleBase,
    cgCaption: '你现在理解了——整张星盘，从来不是客户的。它是你的。客户只是你走过来的那条路上的一步。',
    segments: [
      { type: 'text', text: '三周。三周后的周四。你没再出门。你把客户所有的邮件、资料、族谱、档案，全部打印了一份纸质版，贴满了工作室的一整面墙。你站在墙前，后退，像在读一张比墙还大的星盘。' },
      { type: 'text', text: '你开始"内化"这张盘。这是你训练的最后一步——让盘变成你的一部分，让每一颗行星像家具一样摆进你脑海。但这一次，是反过来。' },
      { type: 'text', text: '这张盘在"内化"你。' },
      {
        type: 'choice',
        text: '墙上所有的数据开始缓慢旋转——不是幻觉，是它们在物理地旋转。你做出：',
        options: [
          {
            id: 'a',
            text: '坐下。闭眼。让它进来。',
            follow: '你感到你的意识像水从一个罐子倒进另一个更深的罐子。更深的那个，装不满。你开始知道你此前不知道的事——比如，这不是你第一次做这件事。',
            broken: true
          },
          {
            id: 'b',
            text: '拼命想抓住一个属于"你"的东西——你的名字。',
            follow: '你想你的名字。想不起来。你想你母亲的脸。想不起来。你想你为什么成为占星师——这件事你记得，因为它就是这一切的开始。你是"为了理解"才学的。你终于理解了。',
            broken: true
          }
        ]
      },
      { type: 'text', text: '你现在明白"进度 1/4"是什么意思了。不是四代人。是四个"你"。曾祖父是第一个。祖父是第二个。父亲是第三个。客户是第四个——是第四个"你"提前到达的尸体。' },
      { type: 'text', text: '而真正的第四个，你，还在这里。还清醒。你是最后一颗。' },
      { type: 'cg' },
      { type: 'text', text: '赫尔墨斯哲学的第一条：「如其在上，如其在下。」 第二条：「凡事皆有因，凡事必有果，不存在巧合。」 第三条：「思想先于行动。」 你想的每一个念头都是命令，只是发给你的不是此刻的你——是更早的某一代你。' },
      { type: 'text', text: '你回头看一眼墙上的盘。整张盘都在微微发亮。墙后的那个房间（你没有墙后的那个房间，你的工作室只有三面墙）的门，缓缓打开。' },
      {
        type: 'choice',
        text: '你做出最后的调整——把"认知"、"现实"、"自我"三个维度，各自对齐到盘所要求的频率。你：',
        options: [
          {
            id: 'a',
            text: '让出空位。',
            follow: '你往后退了一步。那一步你没用脚，你用的是"不再是你"。你感到身后的冷空气里多了一个温度——和你完全一样的温度。你们现在重合。',
            broken: true
          },
          {
            id: 'b',
            text: '最后一次用你自己的声音，念出一个句子。',
            follow: '你念："我，知道这件事。" 你话没说完，就听见有人替你说完了最后两个字。你没有说完是因为，你已经不需要说了。',
            broken: true
          }
        ]
      },
      { type: 'text', text: '你伸手去校准最后那三个旋钮——它们从墙上浮现，像从水里浮上来的鱼。你的手稳得让你自己害怕。', broken: true }
    ],
    puzzle: {
      type: 'slider',
      title: '第六章 · 频率的调谐',
      sub: '三个旋钮。一个唯一的共振点。文献的最后一行只有这一句：「以第八宫之度为认知，以土星回归之日为现实，以节点静止之数为自我。」',
      config: {
        sliders: [
          {
            id: 'cog',
            label: '认知 · 第八宫之度',
            max: 10,
            answer: 8,
            hint: '第八宫。',
            marks: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
          },
          {
            id: 'reality',
            label: '现实 · 土星回归之日',
            max: 10,
            answer: 4,
            hint: '三周后周四：把"周四"在一周七天里的序数减去"三周"得到的差的绝对值（周四=4）。',
            marks: ['日', '一', '二', '三', '四', '五', '六', '七', '八', '九', '末']
          },
          {
            id: 'self',
            label: '自我 · 节点静止之数',
            max: 10,
            answer: 0,
            hint: '节点静止——零度偏差。',
            marks: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
          }
        ]
      },
      success: '三个旋钮同时发出极低的一声共鸣，像是大提琴最低的那根弦。整面墙上的星盘突然安静下来——然后塌陷成一幅插画，而那幅插画，就是你。',
      hint: '根据三条提示，把三个旋钮各自调到正确的刻度。'
    }
  }
];

window.STARCLIPSE_ENDING = {
  title: '星蚀',
  cgPrompt:
    'A single silhouetted figure standing perfectly still at a window, viewed from behind, facing outward at a night sky where a total eclipse is occurring — the sun’s corona forming a vast unblinking eye staring down at the earth. The figure’s own shadow on the wall has detached and is standing upright beside them as an equal. Scattered on the floor: the pages of a natal chart torn and arranged into a spiral that matches the eclipse above. Mood of quiet surrender, beautiful and terrible, enormous silence, cosmic indifference. ' +
    window.STARCLIPSE_META.cgStyleBase,
  body: [
    '三周后的周四，00:00。你的工作室安静得像一口井。墙上所有的纸都停止旋转。你的倒影在黑屏里——站着，但不再和你的动作同步。',
    '你的客户从未存在过。他是你走向自己的那条长路上，你提前派出去的"先锋"。他做完了他该做的事——他让你自己找到这里。三代以前，有人派你去当"客户"。这一次是你。',
    '你现在是第四颗。你会继续派出下一颗。',
    '窗外的天空上，太阳的位置被一个深不见底的黑圆覆盖，只剩一圈颤抖的光晕。它一直都在那里，你只是今晚才终于敢看它。它也在看你。它一直在看。'
  ],
  closer: '星辰低语，并非祝福。你已窥见帷幕之后。'
};
