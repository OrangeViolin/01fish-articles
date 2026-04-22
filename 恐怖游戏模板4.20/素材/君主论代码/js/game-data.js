/* 国家机器 — 叙事与数据 */
(function (global) {
  'use strict';

  var CG_STYLE_BASE = 'dark realistic illustration, hyper-detailed, cinematic lighting, horror atmosphere, desaturated colors with accents of deep crimson and sickly green, chiaroscuro, eerie glow, gothic architecture, old parchment texture, sense of dread and unease, psychological horror, ink blotches, subtle visual distortion, 4k, masterpiece';

  var BACKGROUND_PROMPT = CG_STYLE_BASE + ', a vast gothic private library at night, tall oak bookshelves vanishing into shadow, a single candelabra casting long trembling light across scattered manuscripts on a heavy reading desk, faint cold mist pooling on the marble floor, a tall arched window bleeding moonlight the colour of old wine, no human figure, vertical perspective, brooding and silent, unsettling emptiness, wallpaper composition';

  var CGS = {
    ch1: CG_STYLE_BASE + ', a scholar in a dark woolen coat standing before an immense oak door carved with sigils of crowns and severed heads, an elderly butler in black holds up a brass key, the corridor behind is dimly lit by dying candles, stone walls sweating moisture, the scholar\'s shadow on the floor is slightly wrong in shape — longer, crowned, regal',
    ch2: CG_STYLE_BASE + ', close shot of an ancient parchment manuscript open under a single oil lamp, italian handwriting in faded sepia ink swarming the page, a few letters seem to peel off the parchment and float in mid-air like insects toward the reader\'s hand, a reading scholar\'s fingertips stained with black ink, disquieting sense that the text is reading back',
    ch3: CG_STYLE_BASE + ', a narrow dimly lit bedchamber at four in the morning, a scholar sits bolt upright in bed drenched in sweat, in the tall mirror opposite him stands a faceless marble statue wearing his own clothes, smooth blank face gleaming like bone, the scholar\'s own reflection is absent, dust motes frozen in moonlight',
    ch4: CG_STYLE_BASE + ', an overhead view of a vast shadowed library floor, bookshelves, staircases and alcoves arranged unmistakably into the borders and provinces of an old italian peninsula map, a tiny figure standing at the centre with arms outstretched like a governor surveying his dominion, a red string drawn between several rooms forming a deliberate pattern',
    ch5: CG_STYLE_BASE + ', a close-up of a desk covered with open notebooks, the modern handwriting at the top of a page gradually transforming line by line into elegant archaic italian cursive from the 16th century, the pen lies on its side trembling, a servant\'s silhouette kneels blurred in the background awaiting orders, the reader\'s own hand appears unnaturally pale and old',
    ch6: CG_STYLE_BASE + ', an underground stone chamber lined with iron sconces, a circular ritual diagram inscribed in the floor in rust-red ink, at its centre an empty throne of iron and book-leather, a scholar kneels before it with eyes wide and mouth hanging open, around the chamber ghostly figures of previous vessels from centuries past stand in solemn silent attendance, robes of different eras',
    ch7: CG_STYLE_BASE + ', a monumental full-body portrait of a figure that is half-man half-institution, robes made of interlocking laws edicts banners and machinery gears, a crown of quills and manacles, the face is smooth featureless marble bearing only a single closed mouth, held upright in a vast hall stretching into infinite colonnades of identical figures behind, cold blue-green light, the unseen sublime'
  };

  var CHAPTERS = [
    {
      id: 1,
      title: '信使',
      subtitle: '你作为学者接受邀请，前往整理一批政治学手稿',
      mood: 'LVTETIA · 正常',
      cgPrompt: CGS.ch1,
      cgCaption: '门开了，但没有人迎面而来。只有一股温热的气息，从屋子深处漫出来，抚过你的脸，像是一种识别。',
      segments: [
        { type: 'narrate', text: '你收到那封信的时候，天正在下雪。黑蜡封印上压着一个你不认识的纹章——一颗被书脊劈开的头颅。' },
        { type: 'narrate', text: '信上字迹工整得像是刻出来的。一位名叫"维尔帕蒂伯爵"的私人藏书者，愿意支付相当于你三年薪水的报酬，请你前去整理他先祖留下的一批"十六世纪佛罗伦萨手稿"。' },
        { type: 'narrate', text: '你犹豫了片刻。但你是研究政治哲学的，这批手稿里据说有《君主论》的罕见抄本，还有一份未曾面世的《李维史论》校勘本。这是任何学者都不会拒绝的邀约。' },
        { type: 'choice', key: 'ch1_c1', lead: '做出决定', options: [
          { text: '立刻回信，接受邀请。你甚至没来得及问报酬以外的任何事。', route: 'accept' },
          { text: '先花了一整晚查伯爵的资料，一无所获，这反而让你更想去了。', route: 'investigate' }
        ]},
        { type: 'narrate', textByRoute: {
          accept: '三天后，一辆黑色马车停在你的门外。车夫戴着皮手套，手套缝到腕部，紧得看不出关节的弧度。他不说话，只是用下巴示意你上车。',
          investigate: '你翻遍了所有档案——没有"维尔帕蒂伯爵"。这个姓氏在近两百年的贵族名录里都不存在。但三天后，那辆黑色马车还是准时停在你门外。'
        }},
        { type: 'narrate', text: '马车在荒原上走了九个小时。车窗从内侧被钉死了。你几次想问"还有多久"，但又意识到——车厢里根本没有前往车夫的通道。' },
        { type: 'narrate', text: '停下来的时候已是深夜。你下车，看见一座你从未在任何地图上见过的庄园。正门是一扇两倍于常人高度的橡木大门，木头上雕满了王冠与切断的头颅相互咬合的图案。' },
        { type: 'cg' },
        { type: 'narrate', text: '开门的是一位管家，年纪估计有七十岁，脸上没有一丝惊讶，也没有欢迎——他看你的方式，像是在核对一份清单。' },
        { type: 'emph', text: '"伯爵正在等您，"他说，"但请您先原谅——伯爵今晚恐怕不能亲自见您。"' },
        { type: 'narrate', text: '"他一直在这里，"管家又说，语速很慢，像是在品尝每一个字，"只是已经有两百三十四年没有以某种方便的形式示人了。"' },
        { type: 'choice', key: 'ch1_c2', lead: '面对这句话', options: [
          { text: '你把"两百三十四年"当作一句比喻，微笑着点点头。你的脸上没有任何表情的松动。', route: 'compose' },
          { text: '你想追问，但喉咙突然发干。你说不出话，最终只是让管家领你去房间。', route: 'silent' }
        ]},
        { type: 'narrate', textByRoute: {
          compose: '你跟着管家穿过长廊。他走得比他那个年纪应有的速度要快一些。你注意到他的靴子踩在石板上，没有发出任何声响。',
          silent: '你跟着管家穿过长廊。走廊的灯全部点着，却没有影子落在墙上。你告诉自己那是因为灯太多了。'
        }},
        { type: 'narrate', text: '你的房间在东翼，里面已经准备好了热水、面包，和一摞用黑绸布包着的稿件——伯爵希望你"先看看"。' },
        { type: 'narrate', text: '在关上房门之前，管家回头对你说了一句话。他的声音没有起伏。' },
        { type: 'emph', text: '"初到者第一夜不必校读任何一页。但请务必留意，您将在这座图书馆中遇到的每一个细节——包括您以为不合理的那部分。它们都是对的。"' },
        { type: 'narrate', text: '门关上了。你看着那摞稿件，桌上唯一的油灯正在无风地微微摆动。' }
      ],
      puzzle: {
        kind: 'find-anomaly',
        title: '图书馆的平面图',
        brief: '你在手稿里发现了一张图书馆的平面图，画得极其精细。可是，你越看越觉得——它有些地方不对。',
        prompt: '找出图中五处异常。点击那些"不该在那里"的东西。',
        targetCount: 5
      }
    },
    {
      id: 2,
      title: '文本',
      subtitle: '你开始阅读抄本。一些观点在脑海中扎下了根',
      mood: 'ET VERBA PROFUNDA · 微妙不安',
      cgPrompt: CGS.ch2,
      cgCaption: '你低头看时，自己的指尖已经沾满了黑色的墨渍。可你整晚都没有碰过任何墨瓶。',
      segments: [
        { type: 'narrate', text: '第二天一早，你开始工作。管家把你带到了主阅览室——一个比你想象中更大的地方，三层高，墙壁全部是黑檀书架，顶上有一扇圆形的彩色玻璃窗，光从那里落下时变成了血色。' },
        { type: 'narrate', text: '伯爵所说的"罕见抄本"摆在阅览桌上，是一本用牛皮封面的大开本，封面上只烫了一个字：' },
        { type: 'emph', text: 'STATO。' },
        { type: 'narrate', text: '你翻开第一页，那熟悉的口吻立刻扑面而来——是《君主论》，但不是任何已知版本。首页的边注里写着一句话，墨色鲜得像是昨天才写上去的：' },
        { type: 'quote', text: '"国家，是一种抓握；它不悬在人的头顶之上，它就是抓住他们的那只手。"' },
        { type: 'narrate', text: '你愣了几秒。这句话不存在于任何权威版本。你一边记下，一边开始阅读正文。' },
        { type: 'narrate', text: '读到第七章的时候，你的呼吸慢慢变深了。不是累，是一种你不习惯的放松——像是泡进热水里。马基雅维利在讲切萨雷·博尔贾如何处决他任命的残忍长官雷米罗·德·奥尔科：把尸体和一把带血的刀一起摆在广场上，让人民"同时感到敬畏和满足"。' },
        { type: 'emph', text: '你竟然点了点头。' },
        { type: 'choice', key: 'ch2_c1', lead: '记下这一段时', options: [
          { text: '你忠实抄录原文，并在旁边批注："残忍的仪式感值得警惕"。', route: 'critical' },
          { text: '你忠实抄录原文，并在旁边不自觉地批注："此举精准而必要"。笔写下之后你才愣住。', route: 'complicit' }
        ]},
        { type: 'narrate', textByRoute: {
          critical: '你放下笔，走到窗边站了一会儿。你告诉自己，这只是学术性共鸣。你是在"理解"，不是在"认同"。',
          complicit: '你试图把那行字划掉，但笔尖已经干了。你换了一支笔，墨水也是干的。你最终放弃，继续往下读。'
        }},
        { type: 'narrate', text: '中午的时候管家送来午餐。你抬头的时候发现——你的午餐是一碗肉汤、一块黑面包、一杯红酒。' },
        { type: 'emph', text: '可你从昨晚到现在没有说过你想吃什么。' },
        { type: 'narrate', text: '你试着问管家他怎么知道的。他顿了半秒，说："伯爵历来的访客，都很喜欢这些。"' },
        { type: 'narrate', text: '下午你继续阅读。你读到了著名的那一句——' },
        { type: 'quote', text: '"所有武装的先知都成功了；不武装的先知全部毁灭。"' },
        { type: 'narrate', text: '你把这行字抄到笔记上。写到一半你发现你的笔迹和昨天略有不同——你写的"先知"二字，竖钩的尾巴不知为什么多了一个小的回勾，像是古意大利文的装饰。你以前从没这样写过字。' },
        { type: 'cg' },
        { type: 'narrate', text: '你低头看时，自己的指尖已经沾满了黑色的墨渍。可你整晚都没有碰过任何墨瓶。' },
        { type: 'choice', key: 'ch2_c2', lead: '察觉到这一切', options: [
          { text: '你打算今晚就合上书，去找伯爵当面问个清楚。', route: 'confront' },
          { text: '你反而合上抄本，闭上眼，在心里把整页内容默背了一遍——你发现自己一字不漏。', route: 'absorb' }
        ]},
        { type: 'narrate', textByRoute: {
          confront: '但管家告诉你，伯爵今夜"精力有限"，不能见客。你只好回房。你发现你记得整个阅览室里每一本书的位置，哪怕你根本没抬头看过。',
          absorb: '你整个下午都在默背，一字不漏。你甚至可以告诉自己，下一页会说什么。你睁开眼，才意识到自己没有翻页。那些内容，是你自己在"续写"。'
        }},
        { type: 'narrate', text: '睡前你打开日记本，想记点什么。但你在第一行只写下一句——' },
        { type: 'quote', text: '"Verità effettuale delle cose——事物的有效真相，而非其想象中的形态。"' },
        { type: 'narrate', text: '你甚至不懂意大利文。' }
      ],
      puzzle: {
        kind: 'password',
        title: '锁匣中的信件',
        brief: '你在书架深处找到了一只橡木小匣，锁上刻着一行拉丁文：IL PRINCIPE PER CAPITOLI — 以章节记之。',
        prompt: '密码是《君主论》的章节总数（三位）。你在阅读时曾一闪而过这个数字。',
        answer: '026',
        hints: [
          '想想《君主论》（Il Principe）的结构：它从第一章到最后一章，恰好是 26 章——一个被反复引用的总数。',
          '三位数。第一位是 0。'
        ]
      }
    },
    {
      id: 3,
      title: '凝视',
      subtitle: '你开始失眠。镜中的自己变得陌生',
      mood: 'SPECVLVM · 明显异常',
      cgPrompt: CGS.ch3,
      cgCaption: '镜子里没有你。只有那尊没有脸的君主，穿着你的衣服，正对你微微颔首——尽管它根本没有头。',
      segments: [
        { type: 'narrate', text: '第三夜开始，你失眠了。' },
        { type: 'narrate', text: '不是翻来覆去的那种失眠。是你明明闭上了眼，却仍在"阅读"——《君主论》的句子自己在你眼皮内侧的黑暗里排版成型，一页接一页，没有尽头。' },
        { type: 'narrate', text: '凌晨四点，你梦见了一尊君主雕像。它站在一座没有窗的大厅中央，穿着厚重的礼袍，戴着雕出来的王冠。' },
        { type: 'emph', text: '但它没有脸。' },
        { type: 'narrate', text: '不是被破坏或磨损——是从一开始就没有。光滑如鹅卵石，那个位置的大理石反映着你。然而你在它身上反射出来的轮廓，比你真正的样子要高、要宽肩。' },
        { type: 'narrate', text: '你在梦里伸手去摸那张脸，指尖触到的一瞬间，雕像开口了。它没有嘴，但你听到了声音。' },
        { type: 'quote', text: '"事物要按它实际运作的方式去认识，而不是按人所愿意想象的样子。"' },
        { type: 'choice', key: 'ch3_c1', lead: '梦里的你', options: [
          { text: '转身就跑。你清楚地意识到自己在做梦，但你决定不和这个东西说话。', route: 'flee' },
          { text: '跪下去。你不知道自己为什么会跪——你只是觉得这动作很舒服，像回到正确的姿态。', route: 'kneel' }
        ]},
        { type: 'narrate', textByRoute: {
          flee: '你一路跑，却发现大厅没有尽头。你越跑，两侧的柱子越多。最后你听到雕像说："你想清楚再跑也不迟。"你惊醒了，浑身是汗。',
          kneel: '你的膝盖沉下去的时候，石地并不冷。你甚至想，它认得你。你惊醒了，浑身是汗。'
        }},
        { type: 'narrate', text: '你打开床边的油灯，走到洗脸盆边。你往脸上泼了两把凉水。' },
        { type: 'narrate', text: '然后你抬头。' },
        { type: 'narrate', text: '镜子里那个人的眼神，比你记忆中自己的眼神——要锐利一些。太锐利了。那不是你研究学问时会有的眼神。那是一个已经决定要杀掉谁的人的眼神。' },
        { type: 'cg' },
        { type: 'narrate', text: '你转身的时候，镜子里那个你没有跟着转。' },
        { type: 'scream', text: '你僵住。' },
        { type: 'narrate', text: '然后，镜中那个"你"，慢慢地，像在完成一个还没做完的想法，才转过身来。比你慢了整整两秒。' },
        { type: 'narrate', text: '第二天早上，你找到管家，用尽量平静的语气问他："伯爵……以前的客人，是不是也经常失眠？"' },
        { type: 'emph', text: '管家抬眼看你。他的瞳孔里没有东西。他说："是的。但失眠只是一个征兆，先生。"' },
        { type: 'narrate', text: '"什么的征兆？"你追问。' },
        { type: 'quote', text: '"说明伯爵认可您了。他开始放心地离开自己，到您这里来小住。"' },
        { type: 'choice', key: 'ch3_c2', lead: '管家说完之后', options: [
          { text: '你立刻决定要走。你说身体不适，请他叫那辆马车回来接你。', route: 'leave' },
          { text: '你没说话。你心里浮起一阵奇怪的……荣誉感。你装作没听懂，转身回了阅览室。', route: 'honored' }
        ]},
        { type: 'narrate', textByRoute: {
          leave: '管家非常客气地答应了——但他说，车夫"今天不在"。明天也不在。后天也"恐怕不在"。他告诉你，您可以随时提出要求。',
          honored: '你回到阅览室，合上了那本抄本。你发现自己没有翻开它，也能接着往下读。你甚至能修改它——在心里。'
        }}
      ],
      puzzle: {
        kind: 'jigsaw',
        title: '雕像的全貌',
        brief: '你把梦中那尊无面君主的形象画了下来，画得太激动，纸被你撕成了碎片。你必须把它拼回来——才能看清它究竟是什么。',
        prompt: '把六块碎片拖到正确的位置。',
        rows: 2,
        cols: 3
      }
    },
    {
      id: 4,
      title: '回声',
      subtitle: '图书馆的布局在你脑中变成一张国家疆域图',
      mood: 'IMPERIVM INTERNVM · 明显异常',
      cgPrompt: CGS.ch4,
      cgCaption: '你低头看自己摊开的双手，发现它们正在缓慢地放下一根你从未拿起过的、绘着疆土的线。',
      segments: [
        { type: 'narrate', text: '第五天清晨，你已经不太愿意出房间。' },
        { type: 'narrate', text: '你告诉自己这是因为你"沉浸在阅读中"。但事实上，你现在只需要闭上眼睛，就能看到整栋图书馆的俯视图——每一间房，每一个书架，每一张椅子的位置，都像一张透明的图纸悬浮在你的脑海。' },
        { type: 'narrate', text: '这张图纸——你今早第一次意识到——不是一张图书馆的平面图。' },
        { type: 'emph', text: '它是一张国家疆域图。' },
        { type: 'narrate', text: '主阅览室是首都；西翼的抄本室是一个边境行省；地窖是粮仓；钟楼是瞭望塔；而仆人居住的东侧外屋，是"需要警戒的外邦"。' },
        { type: 'narrate', text: '你没有想过这个分类。它就那样出现在你脑子里，清晰而自发，就像你呼吸时不用决定先吸哪边的鼻孔。' },
        { type: 'cg' },
        { type: 'narrate', text: '十一点二十七分，你突然抬起头。' },
        { type: 'narrate', text: '你走到阅览室的门边，打开门。管家正好站在门外，手里托着茶盘。他的手还没有抬起，还没有敲门。' },
        { type: 'emph', text: '"您怎么知道我要来？"他问。' },
        { type: 'choice', key: 'ch4_c1', lead: '你如何回应', options: [
          { text: '你说："我听见你的脚步了。"——但你根本没听见。你只是知道。', route: 'lie' },
          { text: '你说："我刚好要出去。"——这也是谎话。你一上午没想过出门。', route: 'cover' }
        ]},
        { type: 'narrate', textByRoute: {
          lie: '管家露出了一个你从来没见过的表情。是笑。不是礼貌性的笑，是老朋友见到老朋友那种笑。他说："先生记性真好。"',
          cover: '管家说："那我不打扰您了。"你看着他走远，发现他离开的路径——刚好绕开了你心里默默标记为"冗余区域"的地毯花纹。'
        }},
        { type: 'narrate', text: '下午你第一次主动走出了阅览室。你走进钟楼的顶层——你以前从未上去过，可你对里面的布置了如指掌。' },
        { type: 'narrate', text: '钟楼的窗户朝东。你站在那里，看着庄园外的一片荒原。你的脑海里自动浮出了一段话：' },
        { type: 'quote', text: '"使一座自由城市毁灭，最稳妥的办法是住进它。凡不住进去的，终将被它毁灭。"' },
        { type: 'narrate', text: '你甚至不觉得这是一句"引用"。这是你自己的观点。' },
        { type: 'narrate', text: '你下楼的时候经过厨房，隔着门听见三个仆人在议论伯爵——他们的声音压得很低。你能听清每一个字。' },
        { type: 'emph', text: '你还能立刻判断出哪一个仆人是"多余的"。' },
        { type: 'choice', key: 'ch4_c2', lead: '你的心思接下来', options: [
          { text: '你吓了自己一跳，赶紧回房间。你试图用冷水洗脸来清醒。', route: 'recoil' },
          { text: '你平静地走开。你没有觉得自己刚才的念头有任何问题。这才是最让你不安的一点。', route: 'chill' }
        ]},
        { type: 'narrate', textByRoute: {
          recoil: '你洗脸的时候，水是温的。不管你怎么接，水总是温的。你抬头看镜子——这次你们动作同步了。那让你更害怕。',
          chill: '你回到房间。你坐下，打开笔记。你发现自己在分页写着那三个仆人的名字，旁边列着"可信度"、"可替换性"、"损失价值"。你从没受过这方面的训练。'
        }},
        { type: 'narrate', text: '夜里你又梦见了那尊雕像。这次它已经披上了袍子。那袍子的颜色，正是你脚下这座庄园地毯的颜色。' }
      ],
      puzzle: {
        kind: 'wire',
        title: '房间即部件',
        brief: '你在伯爵的笔记本里发现了一张对照表的残片——左列是图书馆的房间，右列是某种"机器"的部件。你觉得自己能一眼看懂。',
        prompt: '把每一个房间与它在"国家机器"中扮演的部件连起来。',
        pairs: [
          ['藏书室', '记忆中枢'],
          ['回廊',   '决策回廊'],
          ['钟楼',   '瞭望塔'],
          ['地窖',   '力量源泉'],
          ['阁楼',   '时间齿轮']
        ]
      }
    },
    {
      id: 5,
      title: '侵蚀',
      subtitle: '你的笔迹开始变成抄本上的古体字',
      mood: 'SCRIPTVRA ALIENA · 恐怖高潮',
      cgPrompt: CGS.ch5,
      cgCaption: '你最后写出的那一行，是你已经有两百年没见过的一种意大利古体字。你看懂了每一个字母。',
      segments: [
        { type: 'narrate', text: '你醒来时是下午四点。你不记得自己什么时候躺下。' },
        { type: 'narrate', text: '桌上的笔记本翻开着，最后一页写到一半。你走过去看——那不是你的笔迹。' },
        { type: 'narrate', text: '或者说，那一开始还是你的笔迹。工整的楷体汉字，是你整理《君主论》译本时惯用的那种。但越往后，字越来越倾斜，越来越瘦长，回勾越来越多，最后几行——' },
        { type: 'emph', text: '是意大利文。16 世纪的正体抄本字体。' },
        { type: 'narrate', text: '你能读懂每一个字。你甚至记得自己写下它们时的那种顺滑感——像一条河第一次流过早就开好的河道。' },
        { type: 'cg' },
        { type: 'narrate', text: '你最后写下的那句话是——' },
        { type: 'quote', text: '"Acquistare. Tenere. Mantenere. Togliere. Perdere." —— 取得、持有、维持、夺走、失去。' },
        { type: 'narrate', text: '下面是一行小字，是中文：' },
        { type: 'emph', text: '"以上五者，构成国家之全部。人仅是其中一个动词的容器。"' },
        { type: 'choice', key: 'ch5_c1', lead: '面对这几行字', options: [
          { text: '你撕下了那几页，把它们塞进壁炉。你看着它们烧完，才稍稍松了一口气。', route: 'burn' },
          { text: '你没有烧掉。你读了一遍，又一遍。你发现自己开始思考，"下一页应该写什么"。', route: 'extend' }
        ]},
        { type: 'narrate', textByRoute: {
          burn: '你回到桌边，发现新的一页正面朝上，摊在灯下。字已经在上面了。和你刚才烧掉的那页，一模一样。一个字不差。',
          extend: '你的手不由自主地提起笔。你写了下一段。然后又一段。你停下来的时候，你脑子里已经没有任何自己想说的话了，只有那个"正在说话"的声音。'
        }},
        { type: 'narrate', text: '你下午没吃东西。你对仆人发号施令的语气，连你自己听着都觉得冰冷。' },
        { type: 'narrate', text: '晚饭前，一个年轻的女仆端着水来给你换。你看着她倒水。你脑子里浮起一个评估：' },
        { type: 'quote', text: '"她的年龄、她的顺从、她的无关紧要——这让她成为一个可以用而不必感激的资源。"' },
        { type: 'narrate', text: '你听见自己竟然在用这种方式思考一个人。这个念头完整、冷静、毫无罪恶感——它不是你"想"出来的，它是你现在的"默认"。' },
        { type: 'choice', key: 'ch5_c2', lead: '你对那女仆', options: [
          { text: '你轻声对她说谢谢。你这样做是因为你还能做——你用尽全力才挤出那两个字。', route: 'thank' },
          { text: '你什么都没说。她也没期待你说什么。她在你面前低着头的样子让你感到一种扭曲的满足。', route: 'cold' }
        ]},
        { type: 'narrate', textByRoute: {
          thank: '她抬头看了你一眼，惊讶地一笑。那一笑让你——你自己，那个真正的你——心里打了个激灵。你还在。你还在。你告诉自己。',
          cold: '她行了个礼，转身离开。你注意到她的背影经过门槛时僵了一下——就像一只感觉到捕食者正盯着自己的小动物。'
        }},
        { type: 'narrate', text: '那晚你走进阅览室时没有点灯。你伸手去取那本抄本，它在黑暗里——' },
        { type: 'emph', text: '自己打开了。' },
        { type: 'narrate', text: '书页停在最新的一章。标题你从未见过：' },
        { type: 'quote', text: '《容器的选拔》。' }
      ],
      puzzle: {
        kind: 'sequence',
        title: '侵蚀的时序',
        brief: '你把这几天发生的关键事件写在了五张小卡片上。你需要把它们按照"侵蚀发生的先后"排回正确的顺序。只有你自己知道这个顺序。',
        prompt: '把五张卡片拖到正确的时序中（最早的在最上面）。',
        cards: [
          '你第一次在批注里写下"此举精准而必要"。',
          '你第一次梦见那尊没有脸的雕像。',
          '你第一次察觉到自己能预测管家的行动。',
          '你第一次用意大利古体字不自觉地书写。',
          '你第一次用"可替换性"评估一个活人。'
        ]
      }
    },
    {
      id: 6,
      title: '献祭',
      subtitle: '你发现"国家意志"需要活体容器',
      mood: 'VAS · 恐怖高潮',
      cgPrompt: CGS.ch6,
      cgCaption: '环绕你的那些影子——之前所有容器——并不是在看你。他们是在等你，等你终于看清自己到底是谁。',
      segments: [
        { type: 'narrate', text: '第六天，你在书架后面找到了那本册子。' },
        { type: 'narrate', text: '不是伯爵的手稿，也不是马基雅维利的抄本。是一份泛黄的档案，封面没有书名，只有一行字：' },
        { type: 'emph', text: '《容器登记》。' },
        { type: 'narrate', text: '你打开它。里面是一张表格，自左至右分别是——姓名、身份、征召日期、容纳时长、结束方式。' },
        { type: 'narrate', text: '你往下看。第一行是 1527 年。一位佛罗伦萨学者，尼科洛·M——。容纳时长：十四年。结束方式：自然死亡，知识完整转移。' },
        { type: 'narrate', text: '你喉咙里发出一声你自己都不认识的短促的音。' },
        { type: 'narrate', text: '后面还有几十行。每一百年左右，都会有一个"容器"。都是学者。都是男性。都有一个共同的结束方式——' },
        { type: 'quote', text: '"自然死亡。知识完整转移。"' },
        { type: 'narrate', text: '最后一行空着两格。征召日期写的是你进入庄园的那一天。姓名那一格——写着你的名字。' },
        { type: 'narrate', text: '容纳时长那一格也已经写好了。是从今天起，十四年。' },
        { type: 'narrate', text: '你合上册子，什么也没说，在阅览室里干坐到午夜。' },
        { type: 'cg' },
        { type: 'narrate', text: '午夜过后，管家没有敲门就进来了。他带来了一杯酒——深红色的，和你这几天反复梦见的那种颜色一模一样。' },
        { type: 'emph', text: '他说："您不必现在喝。您只需要知道，'},
        { type: 'quote', text: '\'它\'一直不是伯爵。\'它\'从来不是任何一个具体的人。\'它\'是一个一直在寻找身体的概念。我们只是负责把它安置到一个又一个身体里。"' },
        { type: 'choice', key: 'ch6_c1', lead: '面对那杯酒', options: [
          { text: '你站起来，推开管家，冲向大门。你知道它被锁了，但你必须去确认。', route: 'resist' },
          { text: '你没有动。你只是问了一个问题："为什么是我？"——你听见自己的声音非常平静。', route: 'converse' }
        ]},
        { type: 'narrate', textByRoute: {
          resist: '大门是锁着的，你撞了它三次，最后一次头撞到木头上，鼻子流血了。血滴在大门的雕花里——刚好填进了那颗被书脊劈开的头颅的一道裂缝。你听见木头深处传来一种满足的低哼。',
          converse: '"因为您找到了它。"管家说。"不是它找到您。选拔的那一刻，是您在我们阅览室门前停留的那一瞬间，您心里产生的第一个念头。那个念头让它认得您了。"'
        }},
        { type: 'narrate', text: '你回想不起那个念头。但你知道自己现在就在这里。这本身就是证据。' },
        { type: 'narrate', text: '凌晨三点，你走下地窖。那里有一个石厅，没人告诉过你——可你知道怎么走。' },
        { type: 'narrate', text: '石厅中央有一个空的铁椅子。椅子周围站着许多身影。你看不清他们的脸——但你知道他们是前任的容器。' },
        { type: 'emph', text: '他们在等你坐下。' },
        { type: 'narrate', text: '你走近铁椅子。你意识到那不是一个被迫的动作。你的腿在自己向前走。' },
        { type: 'choice', key: 'ch6_c2', lead: '在椅子前', options: [
          { text: '你想尖叫。你努力地想尖叫。但你嘴里只发出了一个标准的、冰冷的、不属于任何个人的指令音。', route: 'submit' },
          { text: '你转身试图离开。但每走一步，你脚下都会多出一块石板来让你站稳。地窖在配合你——不，在挽留你。', route: 'flee' }
        ]},
        { type: 'narrate', textByRoute: {
          submit: '你坐下来了。椅子是温的。它认得你。',
          flee: '你走了半个小时，发现自己还在走向那把椅子。你这才意识到——你一直就是朝它走。只是方向感骗了你自己一会儿。你坐下来了。椅子是温的。它认得你。'
        }},
        { type: 'narrate', text: '最后你听到的话，不是管家说的，也不是伯爵说的。是你自己用一个你听不懂但又完全明白的口气说的：' },
        { type: 'quote', text: '"一切已安置妥当。"' }
      ],
      puzzle: {
        kind: 'sliders',
        title: '心智的校准',
        brief: '仪式即将闭合。你面前出现了三根滑块，分别标记"理性"、"情感"、"意志"。你需要把它们调到正确位置——虽然你已经分不清这所谓的"正确"是谁的正确。',
        prompt: '根据抄本的暗示，把三根滑块调到正确位置。',
        fields: [
          { key: 'reason',   label: '理性 RATIO',      target: 0,   hint: '"理性必须降至最低——以免它识破仪式。"' },
          { key: 'emotion',  label: '情感 AFFECTVS',  target: 50,  hint: '"情感保持中立——既不抵抗，也不涌动。"' },
          { key: 'will',     label: '意志 VOLVNTAS',  target: 100, hint: '"意志推至顶峰——以容纳从今往后不再属于你的那股意志。"' }
        ],
        tolerance: 3
      }
    },
    {
      id: 7,
      title: '机器',
      subtitle: '仪式完成。你不再是你',
      mood: 'STATVS PERPETVVS · 结局',
      cgPrompt: CGS.ch7,
      cgCaption: '你抬起头——身后的大厅里站着与你一模一样的、数以百计的自己。他们都不是你。他们都在等下一个。',
      segments: [
        { type: 'narrate', text: '你醒来的时候，天已经亮了。但这个"醒来"不是从床上。' },
        { type: 'narrate', text: '你是从椅子上站起来的。你低头看——你穿的衣服和你昨天不同。这件袍子重得像一段法律。' },
        { type: 'narrate', text: '地窖的石厅空了，其他容器都已经退场——他们"退场"的方式，你现在全都知道。你不惊讶。你早就知道了。' },
        { type: 'narrate', text: '你回到阅览室。你的笔记本摊开着，停在最后一页。最后一行是你写的，但也不是：' },
        { type: 'quote', text: '"Fortuna è donna — 命运是女人，必须击打她、压制她。她偏爱年轻，因为年轻莽撞。"' },
        { type: 'narrate', text: '你翻开下一页。下一页是空的。你心里立刻清楚，这一页是留给你之后"将要征召的下一位学者"的。' },
        { type: 'emph', text: '你是管家了。' },
        { type: 'narrate', text: '不是那个老人。那个老人——你现在也知道——是更古老的一位容器的残响。他已经不能"发号施令"了，他只能"维护"。他今天早上就会消失在东翼的某间空屋子里，像一缕干涸的雾。' },
        { type: 'narrate', text: '你走到主厅。你自己的脸，从每一面镜子里回望你。' },
        { type: 'narrate', text: '它没有表情。它不需要表情。它只需要在。' },
        { type: 'choice', key: 'ch7_c1', lead: '在这最后一个时刻', options: [
          { text: '你试图想起自己原来的名字。你能想起来——但那个名字听起来像别人的。', route: 'name' },
          { text: '你试图想起母亲的脸。你能想起来——但那只是一张需要归档的面孔。', route: 'mother' },
          { text: '你试图哭。你的面部做出了哭的动作，但一切管腺已经干涸。你只是在履行哭的形式。', route: 'weep' }
        ]},
        { type: 'narrate', textByRoute: {
          name: '你把那个名字划掉，写上了一串从今往后它将被登记的编号——和你之前两位前辈一样的格式。',
          mother: '那张脸被归入到"已过时的本地信息"。你甚至感到一种轻微的、行政性的满足——终于整理完了。',
          weep: '你结束了。你的面部恢复为一种平滑的、不属于任何情绪的基线。你回到椅子上。'
        }},
        { type: 'cg' },
        { type: 'narrate', text: '那封"维尔帕蒂伯爵"的信，你走到壁炉前，把它扔了进去。你已经写好了下一封。' },
        { type: 'narrate', text: '下一位学者的名字——今天下午你会选定。你会打听到某个研究政治哲学的年轻人，正拮据，脾气好，对权力充满着未经验证的热情。你会让管家——那个还没死透的前任管家的影子——去送信。' },
        { type: 'narrate', text: '信的最后一行，你早就写好了。你在每一次都写同一行：' },
        { type: 'emph', text: '"这是任何学者都不会拒绝的邀约。"' },
        { type: 'narrate', text: '然后你坐回椅子。你抬头。外头下起了雪。' },
        { type: 'narrate', text: '你感到非常——非常——' },
        { type: 'quote', text: '安定。' },
        { type: 'choice', key: 'ch7_c2', lead: '在最后的瞬间', options: [
          { text: '你想最后看一眼自己——但一切镜面都已经是它的镜面。', route: 'mirror' },
          { text: '你想最后说一句自己的话——但你开口时出来的是一整套理政章程。', route: 'voice' },
          { text: '你只是合上眼。你下一次睁眼，将会是下一位学者抵达的那一夜。', route: 'sleep' }
        ]},
        { type: 'narrate', textByRoute: {
          mirror: '所有的玻璃都不再反射一个叫你的人。但它们反射了一个更大的东西——它含着你，也含着所有来过这里的人。',
          voice: '你念完最后一条。你发现自己从未念过，却每一条都知道。你念得非常得体。',
          sleep: '外面那辆黑色马车——今年第一次开出庄园——已经上路了。'
        }},
        { type: 'narrate', text: '在阅览室最深处，一本你从未见过的账册静静地自己翻开了一页。上面写着一行新字，墨迹鲜得像是这一刻刚刚落下——' },
        { type: 'quote', text: '"容器已就位。国家机器运转正常。下一次维护：一百年后。"' }
      ],
      puzzle: {
        kind: 'maze',
        title: '同化的迷宫',
        brief: '最后的一刻，你的意识在一张冰冷的、几何的迷宫里漂移。只有走到出口，你才会"完成"。',
        prompt: '用方向键（或点击拖动）引导光点，从入口走到出口。',
        size: 9
      }
    }
  ];

  var ENDING = {
    title: '国家机器',
    cgPrompt: CGS.ch7,
    cgCaption: '',
    lines: [
      '你不再是你。',
      '你是它运行到此刻的一个形状。',
      '一百年后，它会换一个你——',
      '但它不会停。',
      '它从未停过。'
    ],
    mark: 'FINIS · 国家恒在'
  };

  var HINT_TICKERS = [
    '正在从虚空中召唤墨迹……',
    '一位学者在两百年前也在等这个画面……',
    '铁椅子冷却至适宜的温度……',
    '钟楼里传来不该有的回声……',
    '窗外的雪已经下了第三十四次……',
    '羊皮纸展开得比昨天更深一点……',
    '无面君主正整理衣冠……'
  ];

  global.GameData = {
    BACKGROUND_PROMPT: BACKGROUND_PROMPT,
    CG_STYLE_BASE: CG_STYLE_BASE,
    CHAPTERS: CHAPTERS,
    ENDING: ENDING,
    HINT_TICKERS: HINT_TICKERS
  };

}(window));
