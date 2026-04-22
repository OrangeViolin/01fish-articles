/* Game narrative data for 《经络异闻》 */
(function (global) {
  'use strict';

  var CG_STYLE_BASE = 'dark atmospheric horror illustration, dark ink wash painting style combined with realistic details, muted sickly colors pale yellow dull red ashen grey deep blue, visible brush strokes and ink bleeds, high contrast shadows, unsettling composition, inspired by traditional Chinese ghost paintings and ancient medical meridian diagrams, hyper-detailed textures of skin paper and organic matter, dim unnatural lighting';

  var BACKGROUND_PROMPT = 'dark ancient Chinese medical library interior, shelves of rotting bamboo scrolls and leather-bound books about acupuncture meridians, dim single candle casting long shadows, cobwebs, dust motes, an old opened Huangdi Neijing canon on a wooden desk, faint red ink seeping from pages, ' + CG_STYLE_BASE + ', vertical composition, 16:9 aspect, wallpaper';

  var CHAPTERS = [
    {
      id: 1,
      title: '古籍入梦',
      mood: '正常',
      moodColor: 'rgba(8, 5, 5, 0.72)',
      cgPrompt: CG_STYLE_BASE + ', a young intern doctor hand reaching toward a leather-bound ancient Chinese medical book on a dusty shelf, candlelight, the book cover has faint dark red veins like meridians crawling across it, subtle shadow of something unseen watching, close-up, intimate perspective',
      cgCaption: '你伸手时，指尖感到一阵微弱的麻。',
      segments: [
        { type: 'text', text: '你是爷爷留下的那间老药铺的继承人。他去世那年留下一个条件：你必须在中医学院读完硕士，才能打开他后院那间常年上锁的古籍库。你答应了。三年后的此刻，你站在那扇漆色斑驳的木门前，钥匙在掌心里捂得温热。' },
        { type: 'text', text: '门开了。霉味扑面。屋里只有一盏煤油灯，灯芯是爷爷生前亲手修的那种。你点燃它，昏黄的光线在墙壁上晃动，像是有许多细小的指节在轻轻叩击。书架上摆满了线装书，大多是药典和手抄方剂。' },
        { type: 'text', text: '在最深处的一格里，你发现了一本你从未见过的《黄帝内经》。封面是深褐色羊皮，没有书名，只有几道从书脊蔓延到封面的深红色纹路，像枯干了的血管。你翻开扉页——墨迹极新，仿佛是昨夜刚写下的。' },
        { type: 'cg' },
        {
          type: 'choice',
          prompt: '你该如何处置这本书？',
          options: [
            { text: '把它带回卧房慢慢研读。', nextSegments: [
              { type: 'text', text: '你把书抱在怀里，穿过长长的院子。书页在你臂弯里有微弱的温度，像一个刚断气不久的小动物。回到卧房，你把它摆在床头。那夜你做了个梦：梦里你在给自己把脉，而你的脉象异常得连你自己都看不懂。' }
            ] },
            { text: '先就地翻读，记下要紧处再说。', nextSegments: [
              { type: 'text', text: '你在古籍库的旧木桌前坐下，翻到第一篇——《上古天真论》。你默读着那些熟悉的句子："上古之人，其知道者，法于阴阳，和于术数……"可今天读起来，这些字像是在看着你。你合上书时，煤油灯无风自熄了一瞬。' }
            ] }
          ]
        },
        { type: 'text', text: '你开始认真研读。这本《黄帝内经》与流通本几乎相同，但夹杂着许多你从未见过的注脚——笔迹瘦硬，像用针尖写成。注脚里讲到"阳气"、"六淫外感"、"五味偏嗜"如何在人身上显形，说人的身体本就是天地的一个微缩，外界的气可以直接"入"进来。' },
        { type: 'text', text: '你看着注脚，不自觉地挠了挠小臂。皮肤底下好像有一丝痒，很轻很轻，像有细小的虫子在皮下游走。你把袖子卷起来看——什么都没有。可那种痒没有立刻消散，而是顺着你的小臂，缓慢地向上走了一寸。' },
        {
          type: 'choice',
          prompt: '你该如何对待这点微小的异常？',
          options: [
            { text: '当作读得太入神的错觉，继续读下去。', nextSegments: [
              { type: 'text', text: '你强迫自己把注意力拉回书本。瘙痒渐渐消退。你读了一个通宵，天亮时你站起身，发现腰有些酸，但精神反而前所未有地清醒——像是被注入了某种新的东西。你并没有意识到，这种"清醒"和正常的熬夜有什么不同。' }
            ] },
            { text: '起身照照镜子，仔细检查皮肤。', nextSegments: [
              { type: 'text', text: '你走到盥洗池前。镜子里那个人有点陌生——眼睛比平时更亮，瞳孔里有一种你从未见过的深度。你的皮肤光洁如常，只是手臂内侧——在灯光某个角度下——似乎有一条极淡的浅青色线条，一闪即逝。你告诉自己是错觉。' }
            ] }
          ]
        },
        { type: 'text', text: '你合上那本书，准备入睡。临睡前，你在书的扉页写下了日期——2026年4月17日。你不知道为什么会本能地做这件事；只是觉得，从今天起，时间会需要被记录下来。' }
      ],
      puzzleText: '你在书的一页夹层中，发现了一张被撕成六块的经络图残页。你把碎片摊在桌上。',
      puzzle: { type: 'jigsaw' }
    },
    {
      id: 2,
      title: '皮肉之痒',
      mood: '微妙不安',
      moodColor: 'rgba(14, 6, 6, 0.76)',
      cgPrompt: CG_STYLE_BASE + ', close-up of a young man forearm under dim candlelight, thin pale blue-green line barely visible beneath the skin as if something is moving under the surface, subtle bulge, horror, skin texture hyper-detailed, sweat drops, one single faint dark red dot at the wrist, viewer perspective looking down at their own arm',
      cgCaption: '你的皮肤下有什么东西，正在慢慢地挪动。',
      segments: [
        { type: 'text', text: '第二天你在上课。大三实习，你跟一位老中医出诊。你在旁记录医案，指尖却在小动作里反复摩挲自己的左手腕——那里从昨夜起就有一点隐约的痒。不是虫咬那种一阵一阵的痒，而是持续的、缓慢的、像被什么东西从皮下拨弄着的痒。' },
        { type: 'text', text: '第一个患者走后，老师起身去里间取药，顺口问你："最近气色有点不对，熬夜了？"你笑着说没事。你没说的是：你睡了，睡得很沉，甚至梦见自己在一条血红色的河流里游泳，河道看起来像是人体的血管。' },
        { type: 'text', text: '诊所里没人时，你卷起袖子。光线从窗户斜射进来。在那道光的某个角度里，你看见自己前臂内侧，有一条极淡的浅青色线条——它并不是血管，它走的路径像是你曾在书上看过的某条经络，但又不完全是。它在你的目光下慢慢淡去，像一缕烟被吹散。' },
        { type: 'cg' },
        {
          type: 'choice',
          prompt: '你决定：',
          options: [
            { text: '告诉老师，让他帮忙看看。', nextSegments: [
              { type: 'text', text: '你正要开口，老师已经从里间回来，手里拿着一包药。他把药递给下一个病人，转头看你时眼神一僵，又立刻若无其事地问："还好吗？"你摇了摇头，把袖子放下。你不知道他到底看到了什么，但那一瞬间，你清晰地读出了他的恐惧。' }
            ] },
            { text: '装作无事，回家后对照古籍自己研究。', nextSegments: [
              { type: 'text', text: '你放下袖子。下班后你直奔古籍库，翻到《灵枢·经脉》。那条出现在你皮肤上的线条，路径更接近"手厥阴心包经"，但颜色不对——经脉应无色，你看见的是浅青。注脚里有一行极小的字："青者，肝气乘心。乘者，取代也。"你看得背后一凉。' }
            ] }
          ]
        },
        { type: 'text', text: '接下来的几天，痒开始转移。从左腕移到左肘，再从左肘移到左肩。你尝试按那条经络图上的顺序按压穴位——曲泽、郄门、内关——每按一处，痒就短暂地消失，又在下一个穴位重新浮现。它像是在你的身体里逐点走动。' },
        { type: 'text', text: '你开始失眠。半夜醒来，你总听见自己左胸里传来一种极轻的声音，像是有人在你胸腔里数着什么——一、二、三，一、二、三——像脉象，但比你熟悉的任何脉都慢。' },
        {
          type: 'choice',
          prompt: '面对这种异常，你选择：',
          options: [
            { text: '去大医院做一次全套体检。', nextSegments: [
              { type: 'text', text: '血象正常。心电图正常。B超正常。医生笑着说你是学中医读入魔了。你从医院出来那天下了雨，你在雨里站了很久。雨落在你左臂上，那条青线竟然像被激活一样，清晰了半秒，又隐去。没有任何现代仪器能看见它。' }
            ] },
            { text: '更深地钻进古籍，从里面找答案。', nextSegments: [
              { type: 'text', text: '你每天除了上课就是读书。那本无名《黄帝内经》的注脚越读越让你害怕——它写的不像是治病的方法，更像是在说：病本来就是天意的一部分。你读到一句："凡病，非身之所自生，乃气之所至也。"你合上书，觉得自己从未真正懂过这本书。' }
            ] }
          ]
        },
        { type: 'text', text: '你开始对照古籍给自己开方。金银花、连翘、丹皮——清热。你煎了三副，喝下去当晚，痒消了。第二天早上你醒来，痒不仅没消，反而变重了，而且开始有了"形状"——你能感觉到它是条状的，有走向的，在你体内游动。你在盥洗池前吐了。吐出的东西是淡青色的。' }
      ],
      puzzleText: '你在爷爷留下的一个上锁的檀木药箱上看到一个三位转轮密码锁。你想起《黄帝内经》里提到过的一个数字。',
      puzzle: { type: 'combolock', answer: '369', hint: '提示：古籍扉页写过"三阴三阳，六气为常，九州咸应"。取其三个数字，顺序即为密码。' }
    },
    {
      id: 3,
      title: '经络显影',
      mood: '明显异常',
      moodColor: 'rgba(20, 6, 6, 0.80)',
      cgPrompt: CG_STYLE_BASE + ', a young man shirtless standing in front of a cracked mirror in a dim bathroom, faint glowing meridian lines of sickly yellow-green and dull red crawling across his bare torso like a map that does not match anatomy, his face showing horror, background dark with dripping water, steam, candle on sink, reflection shows the lines more vividly than the real body',
      cgCaption: '镜子里的身体比你的身体更亮，也更不像你。',
      segments: [
        { type: 'text', text: '一周过去。你发现：在特定光线下，你的皮肤会显影。' },
        { type: 'text', text: '最早是在洗澡时。浴室的灯闪了一下，你在镜中看见自己胸前有一条浅黄色的线，贴着胸骨向下，在你的目光中缓缓消退。你愣在原地，手里的毛巾滑落。热水还开着，水汽缭绕，你感到全身发烫——不是水的温度，是从体内往外烤的那种烫。' },
        { type: 'text', text: '你擦干身子走进房间，熄灭了灯，只留一支蜡烛。在烛光里，你的身体上浮现出了更多的线——浅赤的、浅青的、浅黄的、浅白的、浅黑的。五种颜色。五条走向。你慢慢转身，看见镜中的自己几乎完全变成了一本《经络图》——但这本图不对。' },
        { type: 'cg' },
        { type: 'text', text: '书上的经络图，手三阴经从胸走手，手三阳经从手走头。你身上的线——不是。它们的起止点混乱，有的甚至互相交叉。你突然想起古籍注脚里那句："乘者，取代也。"你不是在显现经络，你身上的经络，正在被别的东西"替换"。' },
        {
          type: 'choice',
          prompt: '这种可怕的显影，你选择如何记录？',
          options: [
            { text: '用手机拍下每天的变化。', nextSegments: [
              { type: 'text', text: '你打开手机相机。镜头对准自己胸口——屏幕里干干净净，什么线都没有。你抬头看镜子：线还在。你把手机贴着镜面拍——屏幕里的镜像也是干净的。你意识到这些线只对肉眼可见，只对你的眼可见。这意味着没有第二个人能替你作证。' }
            ] },
            { text: '用笔在身上描出它们的走向，尝试留下记录。', nextSegments: [
              { type: 'text', text: '你找来一支黑色马克笔，对着镜子，一笔一笔沿着那些线描下来。笔尖经过的地方，皮肤底下传来一阵极轻的刺痛，像针尖从内向外扎了一下。你描完了第一条。你低头看自己的胸口——马克笔的墨迹正在缓慢地、以肉眼可见的速度，渗入你的皮肤。几分钟后，墨迹不见了，线还在。' }
            ] }
          ]
        },
        { type: 'text', text: '你开始在古籍里寻找这五种颜色的意义。你找到了——在《素问·五脏生成篇》的注脚里：赤者心脉，青者肝脉，黄者脾脉，白者肺脉，黑者肾脉。一切五色显于皮部者，皆主脏腑大热。' },
        { type: 'text', text: '五脏大热。你五脏都有问题，同时。这在中医里叫"五脏俱损"，是绝症。可你却没有任何相应的症状——你不咳、不胀、不呕、不渴、不闭。你只是，身上有线。' },
        {
          type: 'choice',
          prompt: '对着镜子里的这个"自己"，你说了什么？',
          options: [
            { text: '"你是谁？"', nextSegments: [
              { type: 'text', text: '你对着镜子轻声问。没有任何回答。可你突然觉得，镜子里那个"你"的嘴角微微抽动了一下。不是笑——是准备回答。你立刻扭过头。一夜没睡。天亮时那些线还在，只是变得更淡，像是退回了皮肤深处，蛰伏起来。' }
            ] },
            { text: '"别过来。"', nextSegments: [
              { type: 'text', text: '你听见自己的声音在浴室里回荡。你不知道自己在对谁说。镜子里的你和你同时开口。你们的嘴型一致，但你感觉自己说话的时间比镜中的那个"你"慢了半秒。那一瞬间你清晰地意识到：有什么东西，已经先一步住进了你的镜像里。' }
            ] }
          ]
        },
        { type: 'text', text: '你决定不再看镜子。你把卧室的镜子、盥洗池上的镜子全都盖上了黑布。可你低头看自己的手掌时，在晨光最斜的那一刻，你依然看见了——手掌上隐约浮现出一张小小的地图，像是你身体的微缩版，上面的经络都在静静地、缓慢地流动。' }
      ],
      puzzleText: '你决定系统地记录——把镜中看到的五色经络线，一条一条对应到古籍里记载的病理名称。',
      puzzle: { type: 'matching' }
    },
    {
      id: 4,
      title: '气血逆流',
      mood: '明显异常',
      moodColor: 'rgba(28, 6, 6, 0.82)',
      cgPrompt: CG_STYLE_BASE + ', a young man kneeling on a wooden floor clutching his chest in agony, dark red steam or qi visibly swirling out of his mouth and ears, eyes rolled back showing only whites with faint red veins, traditional Chinese clinic in background with herb jars and a hanging meridian chart with glowing eyes painted on it, horror',
      cgCaption: '有什么东西，正在你体内自己运行。',
      segments: [
        { type: 'text', text: '从第四周起，"它"开始自己活动。' },
        { type: 'text', text: '第一次，是在一节解剖学讨论课上。你正在和同学争论"奇经八脉是否有解剖学对应"。你说到一半，突然一阵潮热从你脚底升起——像有一道热流沿着腿内侧直冲到胸口。你的脸红得像喝了酒，汗瞬间浸透了后背。你停住话头，同学们都看着你。五分钟后那股热退了，换上来的是彻骨的寒，你开始打摆子。' },
        { type: 'text', text: '这种潮热恶寒不是疟疾——你查过了。它没有周期，它来的时间完全随机，而且在某些时刻，它几乎是"在你想到某件事之后"才来的。比如，你在心里默念"现在我应该热起来"，一会儿你就真的热起来了。你开始怀疑：这些气机，是不是已经能听懂你脑子里的想法。' },
        { type: 'cg' },
        {
          type: 'choice',
          prompt: '你选择：',
          options: [
            { text: '尝试用呼吸法控制它——逆着它的方向呼吸。', nextSegments: [
              { type: 'text', text: '你盘腿坐下，按《黄帝内经》里讲的"调息"法，缓慢吸气，缓慢呼气，意念引导那股气往下走。最初几次有效——那股气真的乖乖降下去了。第五次，它没有降。它停在你膻中穴的位置，然后在那里打转，越转越快。你猛然睁眼，吐了一口浑浊的气，像一团烟。你看见它飘散在空气里，很慢。' }
            ] },
            { text: '顺着它——让它走到哪算哪，观察它的轨迹。', nextSegments: [
              { type: 'text', text: '你在纸上画一个人形。每次气机升降，你就在对应位置画一个箭头。三天下来，纸上密密麻麻。你退远了看——那些箭头组成了一个完整的循环：从脚开始，升到头，从头降回心，从心又降到腹，从腹再回到脚。你正在经历一次完整的"气的周天循环"，只是它走的是谁的身体？' }
            ] }
          ]
        },
        { type: 'text', text: '你开始情绪失控。毫无征兆地，你会突然想哭，或者突然发怒，或者在走路的时候被一阵强烈的恐惧击中——像一只手伸进你胸腔抓住你的心。你翻古籍，找到注脚："恐伤肾，怒伤肝，喜伤心，思伤脾，忧伤肺。情志者，气之使也。气乱，情亦乱。"' },
        { type: 'text', text: '你不再是你自己的主人。你的身体里有一股气，它走到哪里，情绪就在哪里爆发。你像一个乐器，被一只看不见的手胡乱弹奏。' },
        {
          type: 'choice',
          prompt: '一个同学问你最近怎么了，你回答：',
          options: [
            { text: '"我可能生了一种古书里记载的病。"', nextSegments: [
              { type: 'text', text: '同学笑了："你读书读魔怔了吧。"你也跟着笑。笑着笑着你眼泪流下来，完全控制不住。你捂住脸跑回宿舍，关上门，对着空气说："对不起。"你不知道你在和谁道歉——是在和同学，还是在和那个住在你体内的东西。' }
            ] },
            { text: '"没事，最近熬夜多了。"', nextSegments: [
              { type: 'text', text: '你装作一切正常。你甚至开始用笑容掩盖那些突然袭来的情绪波动。可你发现，越是压抑，那股气就越凶——它像被堵住的河水，在你体内漫过堤坝。那晚你在梦里听见一个声音对你说："别藏了。你藏不住的。"你醒来时枕头湿了半边。' }
            ] }
          ]
        },
        { type: 'text', text: '你开始意识到一件事：无名注脚提到的"寒热传变"——寒邪会从肾传到心，热邪会从肺传到肝，像一场接力赛——你身上正在逐一发生。每次传变之间，只隔一夜。你数着日子，计算下一次会传到哪个脏，以及什么时候。' }
      ],
      puzzleText: '你打开《黄帝内经》，按注脚所言试图"调气"——调整体内四种气机（升、降、出、入）的滑块，把它们调到"平衡点"。',
      puzzle: { type: 'slider' }
    },
    {
      id: 5,
      title: '五运缠身',
      mood: '恐怖高潮',
      moodColor: 'rgba(40, 4, 4, 0.86)',
      cgPrompt: CG_STYLE_BASE + ', a young man standing in the center of a dark room, his body outlined with five overlapping concentric rings of different colors (red green yellow white dark blue) like celestial orbits radiating outward, a giant star map painted on the ceiling above him with five planets aligned, his face is blank and peaceful, horror, cosmic scale, meridian chart on floor',
      cgCaption: '你不是生病，你是一张日历。',
      segments: [
        { type: 'text', text: '你终于想明白了一件事——今年是什么年。' },
        { type: 'text', text: '你本科时选修过一门课：《五运六气概论》。老师讲得枯燥，你差点挂科。但你现在突然记起了那门课的一个公式：每一年由天干地支决定"岁运"，运有太过、不及、平气；又由司天、在泉、主客气共同决定气候与病候。你翻出今年的干支——丙午。丙属水运太过，午属少阴君火司天。' },
        { type: 'text', text: '水运太过之年，寒气大行；君火司天，则上半年天气偏热。寒热同时出现。就像你身上这几个月以来的一切。' },
        { type: 'cg' },
        { type: 'text', text: '你几乎站不稳地把古籍翻开到"五运行大论"。注脚上写："凡人之病，非一身之病也，乃天地之病也。天地病于气，人病于气。气同，则同病。"' },
        { type: 'text', text: '气同，则同病。你的身体，正在同步今年全年的气候。你不是得了病——你是今年这个"年份"在用你作为它的载体来演示。' },
        {
          type: 'choice',
          prompt: '你试图验证这个可怕的想法：',
          options: [
            { text: '查一下今年全国的异常气候新闻。', nextSegments: [
              { type: 'text', text: '你打开手机。三月北方暴雪，人死百余；四月东南大旱，山火连天；五月江南暴雨成灾。每一条新闻旁边你都能写下一行对应的自身症状：三月你恶寒骨痛，四月你潮热干涸，五月你头汗如雨。一一对应。没有一次错过。你关掉手机，手是抖的。' }
            ] },
            { text: '预测下一阶段该出现什么症状。', nextSegments: [
              { type: 'text', text: '你按运气推算——下一步应该是"燥金胜，肺受邪"。秋天还没来，你就开始咳。干咳，咳到胸口发疼，咳出的痰里有极细的丝，像蛛网。你打开窗，外面的城市正常地运转——阳光，车流，人群。可你知道，秋天已经在你体内提前到来了。' }
            ] }
          ]
        },
        { type: 'text', text: '你决定去找唯一一个可能帮助你的人——当年教你五运六气的那位老先生。你坐长途汽车去他住的小城。十二个小时，你在车上症状发作了三次：发热一次、出汗一次、胸闷一次。下车时你在站台上站了五分钟，缓过气来。' },
        { type: 'text', text: '老先生开门看见你的脸，手一哆嗦，茶盏碎在地上。他什么都没问，拉你进屋，关上所有的窗帘，把一块布盖在你头上。他对着你念了一段你听不懂的口诀。念到一半，他停下来，一字一顿地说："孩子，这不是病。这是运气附身。你读的那本书——不是医书。"' },
        {
          type: 'choice',
          prompt: '他接着说：',
          options: [
            { text: '"这本书，是先秦时候用来「养」气运载体的祭文。"', nextSegments: [
              { type: 'text', text: '"以前的人，"他说，"想要知天知地，就必须有人以身试气。这本书，是在选人。一个读了它的人，会被气认上。气顺着你的目光流进你的经脉，再也出不去。"你想反驳，可你知道他说的是对的。你问他怎么办。他沉默了很久，说："没有办法。你只能等这一年过完。"' }
            ] },
            { text: '"你爷爷当年，也读过这本书。"', nextSegments: [
              { type: 'text', text: '你愣住。你从没告诉他那本书是爷爷留下的。他说："你爷爷和我是师兄弟。他读完那本书的那一年，身上也出现了经络显影。他活下来了——但他变得不爱说话，眼睛一天比一天亮，到晚年他能看见别人看不见的东西。他临终前让我答应：如果有一天你来找我，就告诉你这句话——别和它对抗。"' }
            ] }
          ]
        },
        { type: 'text', text: '你从老先生家出来时天已经黑了。城市的灯火在眼前闪烁。你看着行色匆匆的人群，突然觉得他们每一个人都像被无数看不见的丝线牵着——气的丝线。你只是比他们先一步看见了。你甚至分不清，这是恐怖还是启示。' }
      ],
      puzzleText: '你摊开今年的月历，把每个月的运气特征卡片和你自己的症状记录打乱了。你必须按时间顺序把它们排回来。',
      puzzle: { type: 'sequence' }
    },
    {
      id: 6,
      title: '天人合一',
      mood: '结局',
      moodColor: 'rgba(60, 4, 4, 0.90)',
      cgPrompt: CG_STYLE_BASE + ', ethereal transcendent horror, a young man dissolving upward into a swirl of faint red and blue cosmic qi, his body becoming translucent and merging with a giant glowing meridian chart that fills the sky, his face calm and smiling with empty eyes, the Huangdi Neijing book lying open on the ground below with blood-red ink flowing out, ancient pine tree, moon, unsettling beauty',
      cgCaption: '你终于成了你一直在读的那本书。',
      segments: [
        { type: 'text', text: '冬至前夜。你回到老药铺。你已经不需要开灯——你的身体本身在微微发光，像一盏内部亮着的灯笼。' },
        { type: 'text', text: '你翻开那本无名的《黄帝内经》，直接翻到最后一页。那里有一段注脚，你早就注意到，却一直没敢读。今夜你读了。' },
        { type: 'text', text: '"真人者，提挈天地，把握阴阳，呼吸精气，独立守神，肌肉若一。至人者，淳德全道，和于阴阳，调于四时，去世离俗。圣人者，处天地之和，从八风之理，适嗜欲于世俗之间。贤人者，法则天地，象似日月，辨列星辰，逆从阴阳，分别四时。"' },
        { type: 'text', text: '你读到这里，突然懂了。真人、至人、圣人、贤人——从古至今，所有读懂《黄帝内经》的人，最终都没有成为医生。他们成为了"气"本身的一部分。' },
        {
          type: 'choice',
          prompt: '你现在还能选择：',
          options: [
            { text: '把这本书烧掉。', nextSegments: [
              { type: 'text', text: '你把书抱到院子里，打火机打了三次才点着。火苗舔上书页时，你感到胸口一阵剧痛——书在烧，你也在烧。你在灰烬中站立，火光映在你身上。书没了。但你身上的经络显影更亮了。你明白了：烧书不能让你解脱，你已经是书的一部分，书是从你身上读取的。' }
            ] },
            { text: '把它放回原位，合上。', nextSegments: [
              { type: 'text', text: '你轻轻把书放回那格书架的最深处。它看起来和第一次见到它时一模一样——仿佛从未被打开过。你关上古籍库的门，锁好，钥匙握在手里。钥匙是凉的，你的手是热的。从这一刻起，书又回到了它等待下一个读者的位置。' }
            ] }
          ]
        },
        { type: 'text', text: '你走到院子中央，抬头看天。今夜无云，北斗七星在你头顶清晰无比。你第一次看见——星和星之间有线连着，那些线的走向和你身体上的线是一样的。' },
        { type: 'text', text: '你突然听见自己的心跳——它和天上的某颗星的闪烁是同步的。你听见自己的呼吸——它和风声是同步的。你听见远处一个陌生人的咳嗽——它和你上周某一次的咳嗽完全一致。' },
        { type: 'text', text: '你不再是你。你也不再只是某一年。你是天地人这个共振里的一个节点。这种理解没有让你害怕，反而让你感到一种深深的平静——一种你从未在活人身上感受过的平静。' },
        {
          type: 'choice',
          prompt: '你最后做了一件事：',
          options: [
            { text: '给一个未来的你自己，留下一张字条。', nextSegments: [
              { type: 'text', text: '你在桌上摊开一张纸。你握着笔，笔尖悬在纸上很久。最后你写下的不是中文，也不是你认识的任何一种文字——是一行像经络一样蜿蜒的符号。你知道，只有成为和你一样的人，才能读得懂。你把纸夹进那本书的扉页。' }
            ] },
            { text: '不留下任何东西，直接走进书库中央，闭上眼。', nextSegments: [
              { type: 'text', text: '你站在书架环绕的空间里。你闭上眼。你听见每一本书都在微弱地呼吸——像一排沉睡的胸腔。你的呼吸慢慢和它们同步。你成为了这个书库的一部分。你成为了墙上那张经络图的一笔。你成为了从前无数读过这本书的人的回声。' }
            ] }
          ]
        },
        { type: 'cg' },
        { type: 'text', text: '冬至的晨光降临那一刻，整个中国的医书市场上，忽然多出了几十本装订崭新却字迹陈旧的《黄帝内经》。每一本封面上，都有几道从书脊蔓延到封面的深红色纹路，像枯干了的血管。' },
        { type: 'text', text: '没有人知道它们从哪里来。但它们总会被人买走。' },
        { type: 'text', text: '也总会被人读懂。' },
        { type: 'text', text: '——全书完——' }
      ],
      puzzleText: '你闭上眼——最后一次睁开的，不会是你的眼。你必须在这个由经络与脏腑构成的意识迷宫中，从"心神"的起点，走到"命门"的终点。',
      puzzle: { type: 'maze' }
    }
  ];

  var ENDING = {
    cgPrompt: CG_STYLE_BASE + ', the final transformation, a hollowed silhouette of a human shape standing in the center of an ancient library, glowing meridian lines bursting outward to connect with stars in the night sky, the Huangdi Neijing book floating in front of the silhouette with pages turning by themselves, solemn and cosmic, ink wash horror, final scene',
    title: '《经络异闻》',
    subtitle: '天人合一',
    text: [
      '你已经不需要一个名字。',
      '春风来的时候，你是木气；夏日正烈的时候，你是火气；秋霜落下的时候，你是金气；冬雪封地的时候，你是水气；四季更替之间无形的那一刻，你是土气。',
      '你存在于每一个读过这本书的人的瞳孔里。',
      '你在等下一个。'
    ]
  };

  global.GAME_DATA = {
    CG_STYLE_BASE: CG_STYLE_BASE,
    BACKGROUND_PROMPT: BACKGROUND_PROMPT,
    CHAPTERS: CHAPTERS,
    ENDING: ENDING
  };
})(window);
