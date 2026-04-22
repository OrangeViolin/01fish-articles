/* 九章蚀算 · 主游戏逻辑
 * 状态机: title → warning → hub → chapter(narrative / cg / choice) → puzzle → hub / ending
 */
(function (global) {
  'use strict';

  var LS_SAVE = 'jiuzhang.save.v1';
  var CHAPTERS = global.CHAPTERS;
  var ENDING = global.ENDING;
  var Puzzles = global.Puzzles;
  var ImageStore = global.ImageStore;

  var state = {
    completed: [],
    currentCh: 1,
    chPos: 0,
    chBranch: null,
    choiceLog: {},
    finished: false
  };

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function loadState() {
    try {
      var s = localStorage.getItem(LS_SAVE);
      if (!s) return null;
      return JSON.parse(s);
    } catch (e) { return null; }
  }
  function saveState() {
    try { localStorage.setItem(LS_SAVE, JSON.stringify(state)); }
    catch (e) { console.warn('save failed', e); }
  }
  function resetState() {
    state = { completed: [], currentCh: 1, chPos: 0, chBranch: null, choiceLog: {}, finished: false };
    saveState();
  }

  function track(evt, data) {
    try {
      if (global.AppInsight && global.AppInsight.trackEvent) {
        global.AppInsight.trackEvent(evt, data || {});
      }
    } catch (_) { /* no-op */ }
  }

  function toast(msg) {
    var existing = document.querySelector('.app-toast');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.className = 'app-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () {
      el.style.transition = 'opacity 400ms';
      el.style.opacity = '0';
      setTimeout(function () { el.remove(); }, 420);
    }, 2200);
  }

  function showError(msg, err) {
    console.error(msg, err);
    toast(msg);
    track('app_error', { msg: msg, detail: err && (err.message || String(err)) });
  }

  var appRoot = document.getElementById('app');

  function mount(node) {
    appRoot.innerHTML = '';
    if (node) appRoot.appendChild(node);
  }

  function bodyChapter(n) {
    if (n) document.body.setAttribute('data-chapter', String(n));
    else document.body.removeAttribute('data-chapter');
  }

  function setBgImage(url) {
    var bg = document.getElementById('bg-layer');
    if (bg && url) bg.style.backgroundImage = 'url("' + url + '")';
  }

  // ========== TITLE SCREEN ==========
  function renderTitle() {
    bodyChapter(null);
    var saved = loadState();
    var hasProgress = saved && ((saved.completed && saved.completed.length > 0) || saved.chPos > 0 || saved.finished);

    var screen = document.createElement('div');
    screen.className = 'screen title-screen';
    screen.innerHTML =
      '<div class="panel">' +
      '<h1 class="title-name">九章蚀算</h1>' +
      '<div class="title-sub">JIUZHANG &middot; CORRODED ARITHMETIC</div>' +
      '<div style="display:flex;flex-direction:column;gap:14px;align-items:center;">' +
      '<button class="btn-horror btn-danger" data-act="start">开 始 校 算</button>' +
      (hasProgress ? '<button class="btn-horror" data-act="continue">继 续 前 章</button>' : '') +
      (hasProgress ? '<button class="btn-horror btn-ghost" data-act="reset">清 空 进 度</button>' : '') +
      '</div>' +
      '<div class="title-tag">&mdash; 第一人称 &middot; 恐怖叙事 &middot; 六章解密 &mdash;<br>点击开始，你将成为校算者。</div>' +
      '</div>';

    screen.addEventListener('click', function (e) {
      var act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'start') {
        track('button_click', { buttonName: 'title_start' });
        renderWarning();
      } else if (act.dataset.act === 'continue') {
        track('button_click', { buttonName: 'title_continue' });
        var s = loadState();
        if (s) state = Object.assign(state, s);
        renderHub();
      } else if (act.dataset.act === 'reset') {
        if (confirm('确认清空所有进度？')) {
          resetState();
          toast('进度已清空');
          renderTitle();
        }
      }
    });

    mount(screen);
    track('screen_view', { screen: 'title' });
  }

  // ========== WARNING MODAL ==========
  function renderWarning() {
    bodyChapter(null);
    var screen = document.createElement('div');
    screen.className = 'screen title-screen';
    screen.innerHTML =
      '<div class="panel" style="opacity:0.3;filter:blur(2px);">' +
      '<h1 class="title-name">九章蚀算</h1>' +
      '<div class="title-sub">JIUZHANG &middot; CORRODED ARITHMETIC</div>' +
      '</div>';
    mount(screen);

    var back = document.createElement('div');
    back.className = 'warning-modal-backdrop';
    back.innerHTML =
      '<div class="warning-modal" role="alertdialog" aria-labelledby="warnTitle">' +
      '<h2 class="warning-title" id="warnTitle">！ 警 告 ！</h2>' +
      '<div class="warning-text">' +
      '你即将翻开的，不是一本普通的古代算经。' +
      '<br><br>' +
      '本游戏涉及对<em>理性</em>、<em>确定性</em>与<em>自我同一</em>的深层解构。内容可能引发认知上的持续不适与不安。' +
      '恐怖感不来自惊吓，而来自——你在每一次求解中，越来越清楚地明白的那件事。' +
      '<br><br>' +
      '若你仍愿继续窥探，《九章算术》的残卷便向你敞开。' +
      '</div>' +
      '<div class="warning-actions">' +
      '<button class="btn-horror btn-danger" data-act="enter">继 续 &middot; 入 室</button>' +
      '<button class="btn-horror btn-ghost" data-act="leave">离 开</button>' +
      '</div>' +
      '</div>';
    document.body.appendChild(back);

    back.addEventListener('click', function (e) {
      var act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'enter') {
        track('button_click', { buttonName: 'warning_enter' });
        back.remove();
        if (state.currentCh <= 0) state.currentCh = 1;
        saveState();
        renderHub();
      } else if (act.dataset.act === 'leave') {
        track('button_click', { buttonName: 'warning_leave' });
        back.remove();
        renderTitle();
      }
    });
    track('screen_view', { screen: 'warning' });
  }

  // ========== CHAPTER HUB ==========
  function renderHub() {
    bodyChapter(null);
    var screen = document.createElement('div');
    screen.className = 'screen';

    var cardsHtml = CHAPTERS.map(function (ch) {
      var completed = state.completed.indexOf(ch.id) !== -1;
      var locked = ch.id > state.currentCh;
      var current = ch.id === state.currentCh && !completed;
      var klass = 'chapter-card' + (completed ? ' completed' : '') + (locked ? ' locked' : '') + (current ? ' current' : '');
      var status = locked ? '未 启 封' : (completed ? '已 校 毕' : '&mdash; 进行中 &mdash;');
      return '<button type="button" class="' + klass + '" data-id="' + ch.id + '" ' + (locked ? 'disabled' : '') + '>' +
        '<div class="ch-num">第 ' + ch.id + ' 章</div>' +
        '<div class="ch-title">' + escapeHtml(ch.title) + '</div>' +
        '<div class="ch-meta">' + escapeHtml(ch.subtitle || '') + '</div>' +
        '<div class="ch-status">' + status + '</div>' +
        '</button>';
    }).join('');

    var completedCount = state.completed.length;
    var progress = Math.round(completedCount / CHAPTERS.length * 100);

    screen.innerHTML =
      '<div class="panel">' +
      '<h1 class="hub-title">九 章 蚀 算</h1>' +
      '<div class="hub-sub">校 算 进 度 &middot; ' + completedCount + ' / ' + CHAPTERS.length + ' &middot; ' + progress + '%</div>' +
      '<div class="chapter-grid">' + cardsHtml + '</div>' +
      '<div class="hub-actions">' +
      (state.finished ? '<button class="btn-horror" data-act="ending">重 看 结 局</button>' : '') +
      '<button class="btn-horror btn-ghost" data-act="title">返 回 封 面</button>' +
      '</div>' +
      '</div>';

    screen.addEventListener('click', function (e) {
      var card = e.target.closest('.chapter-card');
      if (card && !card.classList.contains('locked')) {
        var id = parseInt(card.dataset.id, 10);
        track('chapter_enter', { chapter: id });
        enterChapter(id);
        return;
      }
      var act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'title') renderTitle();
      else if (act.dataset.act === 'ending') renderEnding();
    });

    mount(screen);
    track('screen_view', { screen: 'hub', completed: completedCount });
  }

  function enterChapter(id) {
    state.currentCh = id;
    state.chPos = 0;
    state.chBranch = null;
    saveState();
    showTransition(id, function () { renderChapter(); });
  }

  // ========== TRANSITION ==========
  function showTransition(chId, done) {
    var ch = CHAPTERS.find(function (c) { return c.id === chId; });
    if (!ch) { done(); return; }
    bodyChapter(ch.id);

    var overlay = document.createElement('div');
    overlay.className = 'transition-screen';
    overlay.innerHTML =
      '<div>' +
      '<div class="transition-title">第 ' + ch.id + ' 章 &middot; ' + escapeHtml(ch.title) + '</div>' +
      '<span class="transition-sub">' + escapeHtml(ch.subtitle || '') + '</span>' +
      '</div>';
    document.body.appendChild(overlay);

    if (ImageStore && ch.cgKey) ImageStore.preload(ch.cgKey);

    setTimeout(function () {
      overlay.style.transition = 'opacity 700ms ease-in';
      overlay.style.opacity = '0';
      setTimeout(function () { overlay.remove(); done(); }, 720);
    }, 2800);
  }

  // ========== NARRATIVE ENGINE ==========
  function renderChapter() {
    var ch = CHAPTERS.find(function (c) { return c.id === state.currentCh; });
    if (!ch) { renderHub(); return; }
    bodyChapter(ch.id);
    renderSegment(ch);
  }

  function resolveSegmentAtPos(ch, pos, branch) {
    while (pos < ch.segments.length) {
      var seg = ch.segments[pos];
      if (seg.branch && seg.branch !== branch) { pos++; continue; }
      return { seg: seg, pos: pos };
    }
    return null;
  }

  function renderSegment(ch) {
    var resolved = resolveSegmentAtPos(ch, state.chPos, state.chBranch);
    if (!resolved) {
      renderPuzzle(ch);
      return;
    }
    var seg = resolved.seg;
    state.chPos = resolved.pos;

    if (seg.type === 'narrative') renderNarrative(ch, seg);
    else if (seg.type === 'choice') renderChoice(ch, seg);
    else if (seg.type === 'cg') renderCG(ch, seg);
    else if (seg.type === 'puzzleIntro') renderPuzzleIntro(ch, seg);
    else {
      state.chPos++;
      renderSegment(ch);
    }
  }

  function advance() {
    var ch = CHAPTERS.find(function (c) { return c.id === state.currentCh; });
    state.chPos++;
    state.chBranch = null;
    saveState();
    renderSegment(ch);
  }

  function highlightMath(text) {
    var html = escapeHtml(text);
    html = html.replace(/(\d{1,4}(?:\s*[×÷+\-=]\s*[\-\d\/]+)+)/g, function (m) {
      return '<span class="math-formula">' + m + '</span>';
    });
    return html;
  }

  function renderNarrative(ch, seg) {
    var screen = document.createElement('div');
    screen.className = 'screen';
    var toneCls = seg.tone === 'eerie' ? ' eerie' : (seg.tone === 'climax' ? ' climax' : '');
    var html = highlightMath(seg.text);

    screen.innerHTML =
      '<div class="panel narrative-layout">' +
      '<div class="chapter-header">第 ' + ch.id + ' 章<span class="cn">' + escapeHtml(ch.title) + '</span></div>' +
      '<div class="narrative-text' + toneCls + '">' + html + '</div>' +
      '<div class="continue-hint">&middot; &middot; &middot; 点 击 继 续 &middot; &middot; &middot;</div>' +
      '</div>';

    var fired = false;
    var handler = function (e) {
      if (fired) return;
      if (e.target.closest('button, input, a')) return;
      fired = true;
      screen.removeEventListener('click', handler);
      advance();
    };
    screen.addEventListener('click', handler);
    mount(screen);
  }

  function renderChoice(ch, seg) {
    var screen = document.createElement('div');
    screen.className = 'screen';
    var btns = seg.options.map(function (opt, i) {
      return '<button class="choice-btn" data-idx="' + i + '" data-next="' + escapeHtml(opt.next) + '">' +
        escapeHtml(opt.label) + '</button>';
    }).join('');

    screen.innerHTML =
      '<div class="panel narrative-layout">' +
      '<div class="chapter-header">第 ' + ch.id + ' 章<span class="cn">' + escapeHtml(ch.title) + '</span></div>' +
      '<div class="narrative-text">' + escapeHtml(seg.prompt || '') + '</div>' +
      '<div class="choices">' + btns + '</div>' +
      '</div>';

    screen.addEventListener('click', function (e) {
      var b = e.target.closest('.choice-btn');
      if (!b) return;
      if (b.classList.contains('selected')) return;
      screen.querySelectorAll('.choice-btn').forEach(function (el) { el.disabled = true; });
      b.classList.add('selected');
      var next = b.dataset.next;
      state.choiceLog[ch.id + ':' + state.chPos] = b.dataset.idx;
      track('choice_made', { chapter: ch.id, pos: state.chPos, idx: b.dataset.idx });
      setTimeout(function () {
        state.chPos++;
        state.chBranch = next;
        saveState();
        renderChapter();
      }, 700);
    });

    mount(screen);
  }

  function renderCG(ch, seg) {
    var screen = document.createElement('div');
    screen.className = 'screen cg-screen';
    screen.innerHTML =
      '<div class="panel narrative-layout">' +
      '<div class="chapter-header">第 ' + ch.id + ' 章<span class="cn">' + escapeHtml(ch.title) + '</span></div>' +
      '<div class="cg-container" id="cgBox">' +
      '<div class="cg-loading"><span class="spinner"></span>残卷正在显形……</div>' +
      '</div>' +
      '<div class="continue-hint" id="cgAdv" style="visibility:hidden">&middot; &middot; &middot; 点 击 继 续 &middot; &middot; &middot;</div>' +
      '</div>';
    mount(screen);

    var box = screen.querySelector('#cgBox');
    var adv = screen.querySelector('#cgAdv');

    function showImage(dataUrl) {
      box.innerHTML =
        '<div class="cg-image-wrap">' +
        '<img src="' + dataUrl + '" alt="CG" class="cg-image">' +
        '</div>' +
        '<div class="cg-caption">' + escapeHtml(seg.caption || '') + '</div>';
      setTimeout(function () { adv.style.visibility = 'visible'; }, 2000);
    }
    function showFallback() {
      box.innerHTML =
        '<div style="padding:48px;border:1px dashed rgba(139,0,0,0.4);background:rgba(10,4,4,0.5);max-width:600px;margin:0 auto;">' +
        '<div style="color:#8b0000;font-family:Georgia,serif;letter-spacing:0.2em;font-size:14px;">' +
        '&mdash;&mdash; 残 卷 此 处 损 毁 &middot; 图 像 不 可 复 原 &mdash;&mdash;' +
        '</div></div>' +
        '<div class="cg-caption">' + escapeHtml(seg.caption || '') + '</div>';
      adv.style.visibility = 'visible';
    }

    var cached = ImageStore.get(seg.key);
    if (cached) showImage(cached);
    else ImageStore.generate(seg.key).then(showImage).catch(function (err) {
      showError('CG 生成失败，已占位。', err);
      showFallback();
    });

    var fired = false;
    var handler = function (e) {
      if (fired) return;
      if (adv.style.visibility !== 'visible') return;
      if (e.target.closest('button, input, a')) return;
      fired = true;
      screen.removeEventListener('click', handler);
      advance();
    };
    screen.addEventListener('click', handler);
  }

  function renderPuzzleIntro(ch, seg) {
    var screen = document.createElement('div');
    screen.className = 'screen';
    screen.innerHTML =
      '<div class="panel narrative-layout">' +
      '<div class="chapter-header">第 ' + ch.id + ' 章<span class="cn">' + escapeHtml(ch.title) + '</span></div>' +
      '<div class="puzzle-intro">' + escapeHtml(seg.text || '') + '</div>' +
      '<div style="text-align:center;margin-top:12px;">' +
      '<button class="btn-horror btn-danger" data-act="enter">进 入 解 密</button>' +
      '</div>' +
      '</div>';
    screen.addEventListener('click', function (e) {
      if (e.target.closest('[data-act="enter"]')) advance();
    });
    mount(screen);
  }

  // ========== PUZZLE ==========
  function renderPuzzle(ch) {
    var cfg = Object.assign({}, ch.puzzleConfig, { __chapter: ch.id });
    var handler = Puzzles[cfg.type];
    if (!handler) {
      showError('未知解密类型', cfg.type);
      completeChapter(ch);
      return;
    }
    var screen = document.createElement('div');
    screen.className = 'screen';
    var panel = document.createElement('div');
    panel.className = 'panel narrative-layout';
    panel.innerHTML =
      '<div class="chapter-header">第 ' + ch.id + ' 章 &middot; 章 末 解 密<span class="cn">' + escapeHtml(ch.title) + '</span></div>' +
      '<div class="puzzle-title">' + escapeHtml(cfg.title) + '</div>' +
      '<div class="puzzle-prompt">' + escapeHtml(cfg.prompt) + '</div>' +
      '<div id="puzzleSlot"></div>';
    screen.appendChild(panel);
    mount(screen);

    var slot = panel.querySelector('#puzzleSlot');
    var node = handler(cfg, function onSolved() {
      var successText = cfg.successText || '解密完成。';
      slot.innerHTML =
        '<div class="puzzle-status success" style="padding:24px 0;font-size:15px;line-height:1.9;">' +
        escapeHtml(successText) + '</div>' +
        '<div class="puzzle-actions">' +
        '<button class="btn-horror btn-danger" data-act="done">收 卷</button>' +
        '</div>';
      slot.querySelector('[data-act="done"]').addEventListener('click', function () {
        completeChapter(ch);
      });
      track('puzzle_cleared', { chapter: ch.id, type: cfg.type });
    });
    slot.appendChild(node);
    track('puzzle_start', { chapter: ch.id, type: cfg.type });
  }

  function completeChapter(ch) {
    if (state.completed.indexOf(ch.id) === -1) state.completed.push(ch.id);
    state.chPos = 0;
    state.chBranch = null;
    var nextId = ch.id + 1;
    if (nextId > CHAPTERS.length) {
      state.finished = true;
      state.currentCh = CHAPTERS.length;
      saveState();
      renderEnding();
    } else {
      state.currentCh = Math.max(state.currentCh, nextId);
      saveState();
      renderHub();
    }
  }

  // ========== ENDING ==========
  function renderEnding() {
    bodyChapter(6);
    state.finished = true;
    saveState();

    var screen = document.createElement('div');
    screen.className = 'screen ending-screen';
    screen.innerHTML =
      '<div class="panel">' +
      '<div class="ending-cg-wrap" id="endCgBox">' +
      '<div class="cg-loading"><span class="spinner"></span>最终景象正在成形……</div>' +
      '</div>' +
      '<h2 class="ending-title">' + escapeHtml(ENDING.title) + '</h2>' +
      '<div class="ending-text" id="endText"></div>' +
      '<div class="hub-actions" style="margin-top:36px;">' +
      '<button class="btn-horror btn-danger" data-act="restart">再 &middot; 校 &middot; 一 &middot; 遍</button>' +
      '<button class="btn-horror btn-ghost" data-act="hub">返 回 章 节</button>' +
      '</div>' +
      '</div>';
    mount(screen);

    var box = screen.querySelector('#endCgBox');
    var cached = ImageStore.get(ENDING.cgKey);
    function showImg(u) {
      box.innerHTML = '<img src="' + u + '" class="ending-cg" alt="结局 CG">';
    }
    if (cached) showImg(cached);
    else ImageStore.generate(ENDING.cgKey).then(showImg).catch(function () {
      box.innerHTML = '<div style="padding:40px;color:#8b0000;font-family:Georgia,serif;letter-spacing:0.2em;">&mdash;&mdash; 结 局 无 可 成 像 &mdash;&mdash;</div>';
    });

    var text = screen.querySelector('#endText');
    var lines = ENDING.paragraphs;
    var li = 0;
    function typeLine() {
      if (li >= lines.length) return;
      var line = lines[li];
      var p = document.createElement('p');
      p.style.minHeight = '1.8em';
      text.appendChild(p);
      if (!line) { li++; setTimeout(typeLine, 400); return; }
      var ci = 0;
      (function typeChar() {
        if (ci > line.length) { li++; setTimeout(typeLine, 600); return; }
        p.textContent = line.slice(0, ci);
        ci++;
        setTimeout(typeChar, 70);
      })();
    }
    setTimeout(typeLine, 1400);

    screen.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]');
      if (!a) return;
      if (a.dataset.act === 'restart') {
        if (confirm('从头再校一遍？进度会重置。')) {
          resetState();
          renderTitle();
        }
      } else if (a.dataset.act === 'hub') {
        renderHub();
      }
    });
    track('screen_view', { screen: 'ending' });
  }

  // ========== SHARE ==========
  var shareInstance = null;
  function setupShare() {
    if (!global.RuntimeShare) return;
    shareInstance = new global.RuntimeShare({
      modal: {
        panelMaxWidth: '1080px',
        previewMaxWidth: '720px',
        previewMaxHeight: '72vh',
        portraitPreviewMaxWidth: '380px',
        portraitPreviewMaxHeight: '78vh'
      },
      card: {
        background: 'linear-gradient(180deg, #0a0306 0%, #1a0608 55%, #050305 100%)',
        accentColor: '#a02020',
        borderColor: 'rgba(139, 0, 0, 0.45)',
        textColor: '#d8d0c8',
        mutedTextColor: 'rgba(200, 184, 168, 0.7)',
        surfaceColor: 'rgba(18, 6, 8, 0.78)',
        portraitWidth: 820,
        portraitPadding: 38,
        portraitRadius: 22,
        showLink: false
      },
      qr: {
        enabled: true,
        size: 196,
        background: '#1a0608',
        colorDark: '#d4a574',
        colorLight: '#1a0608'
      },
      renderers: { card: buildShareCard }
    });
    var btn = document.getElementById('btn-share');
    if (btn) {
      btn.addEventListener('click', function () {
        track('button_click', { buttonName: 'share_open' });
        openSharePoster();
      });
    }
  }

  function openSharePoster() {
    if (!shareInstance) { toast('分享未准备好'); return; }
    var completedCount = state.completed.length;
    var total = CHAPTERS.length;
    var chapterNames = state.completed
      .map(function (id) { var c = CHAPTERS.find(function (x) { return x.id === id; }); return c ? c.title : ''; })
      .filter(Boolean).join(' &middot; ');
    if (!chapterNames) chapterNames = '&mdash; 尚 未 启 封 &mdash;';

    var status = state.finished
      ? '已抵达结局：你，就是第 ⊗ 个'
      : completedCount > 0 ? '已校毕 ' + completedCount + ' 章 · 仍在残卷中' : '刚刚翻开残卷';

    var title = state.finished ? '校算毕 · 第 ⊗ 号' : '校算者 · ' + completedCount + '/' + total;
    var subtitle = state.finished
      ? '你终于理解了：你不在方程里，你是方程本身。'
      : '残卷在桌上等你翻开下一页。';
    var latestCh = CHAPTERS[(state.currentCh || 1) - 1];

    var ctx = {
      pageTitle: '九章蚀算',
      pageUrl: window.location.href,
      layout: 'portrait',
      qrPath: '/',
      shareTitle: title,
      shareSubtitle: subtitle,
      shareDescription: '一部古代数学残卷。一间地下阅览室。你越想理解它，它越能理解你。',
      shareBadge: state.finished ? '⊗ 结局达成' : '进行中 · ' + completedCount + '/' + total,
      copyText: '《九章蚀算》— 我在这本书里校算了 ' + completedCount + '/' + total + ' 章。扫码，轮到你。 ' + window.location.href,
      summaryItems: [
        { label: '已校章节', value: completedCount + '/' + total, emphasis: true },
        { label: '当前状态', value: state.finished ? '已完结' : '校算中' },
        { label: '最近所在', value: (latestCh ? latestCh.title : '—') }
      ],
      fileName: 'jiuzhang-share-' + Date.now(),
      imageType: 'image/jpeg',
      meta: {
        qrTitle: '🕯 扫码踏入残卷',
        qrCaption: '· 共 ' + total + ' 章 · ' + (state.finished ? '结局已达' : '未 竟') + ' ·',
        theme: {
          background: 'linear-gradient(180deg, #0a0306 0%, #1a0608 55%, #050305 100%)',
          textColor: '#d8d0c8',
          mutedTextColor: 'rgba(200, 184, 168, 0.7)',
          accentColor: '#a02020',
          surfaceColor: 'rgba(18, 6, 8, 0.78)',
          borderColor: 'rgba(139, 0, 0, 0.45)'
        },
        completed: completedCount,
        total: total,
        chapterNames: chapterNames,
        status: status
      }
    };

    shareInstance.open(ctx).then(function () {
      track('share_poster_rendered', { completed: completedCount, finished: state.finished });
    }).catch(function (err) {
      showError('分享海报生成失败', err);
    });
  }

  async function buildShareCard(context, _screenshotUrl, helpers) {
    var theme = context.meta.theme;
    var meta = context.meta;
    var root = helpers.createPosterRoot(context, {
      width: 820,
      padding: 38,
      radius: 22,
      styles: {
        background: theme.background,
        color: theme.textColor,
        border: '1px solid ' + theme.borderColor,
        display: 'grid',
        gap: '22px',
        fontFamily: 'Georgia, serif'
      }
    });

    var hero = helpers.createElement('div');
    helpers.setStyles(hero, {
      padding: '30px 28px',
      borderRadius: '18px',
      background: 'linear-gradient(135deg, rgba(60,10,10,0.9), rgba(10,4,4,0.95))',
      border: '1px solid ' + theme.borderColor,
      textAlign: 'center',
      display: 'grid',
      gap: '10px'
    });
    var badge = helpers.createElement('div', '', context.shareBadge);
    helpers.setStyles(badge, {
      display: 'inline-block',
      justifySelf: 'center',
      padding: '4px 14px',
      border: '1px solid ' + theme.accentColor,
      color: theme.accentColor,
      fontSize: '12px',
      letterSpacing: '0.3em'
    });
    hero.appendChild(badge);

    var h2 = helpers.createElement('div', '', context.shareTitle);
    helpers.setStyles(h2, {
      fontSize: '32px',
      letterSpacing: '0.25em',
      color: '#e8d8c8',
      margin: '6px 0',
      textShadow: '2px 0 0 rgba(139,0,0,0.5), -2px 0 0 rgba(74,103,65,0.35)'
    });
    hero.appendChild(h2);

    var sub = helpers.createElement('div', '', context.shareSubtitle);
    helpers.setStyles(sub, { color: theme.mutedTextColor, fontSize: '15px', letterSpacing: '0.05em' });
    hero.appendChild(sub);
    root.appendChild(hero);

    var stats = helpers.createElement('div');
    helpers.setStyles(stats, {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '12px',
      padding: '18px',
      borderRadius: '14px',
      background: theme.surfaceColor,
      border: '1px solid ' + theme.borderColor
    });
    (context.summaryItems || []).forEach(function (it) {
      var col = helpers.createElement('div');
      helpers.setStyles(col, { textAlign: 'center', padding: '6px' });
      var v = helpers.createElement('div', '', it.value);
      helpers.setStyles(v, {
        fontSize: '22px',
        color: it.emphasis ? theme.accentColor : theme.textColor,
        letterSpacing: '0.08em',
        fontWeight: '700'
      });
      var l = helpers.createElement('div', '', it.label);
      helpers.setStyles(l, {
        fontSize: '11px',
        color: theme.mutedTextColor,
        letterSpacing: '0.25em',
        marginTop: '4px'
      });
      col.appendChild(v);
      col.appendChild(l);
      stats.appendChild(col);
    });
    root.appendChild(stats);

    var desc = helpers.createElement('div', '', '📖 ' + context.shareDescription);
    helpers.setStyles(desc, {
      padding: '18px 22px',
      borderRadius: '14px',
      background: theme.surfaceColor,
      border: '1px solid ' + theme.borderColor,
      color: theme.textColor,
      fontSize: '14px',
      lineHeight: '1.85',
      letterSpacing: '0.03em',
      textAlign: 'justify'
    });
    root.appendChild(desc);

    var chapterBox = helpers.createElement('div');
    helpers.setStyles(chapterBox, {
      padding: '16px 20px',
      borderRadius: '14px',
      background: theme.surfaceColor,
      border: '1px dashed ' + theme.borderColor,
      display: 'grid',
      gap: '8px'
    });
    var chLabel = helpers.createElement('div', '', '🕯 已 校 章 节');
    helpers.setStyles(chLabel, { fontSize: '11px', color: theme.mutedTextColor, letterSpacing: '0.35em' });
    chapterBox.appendChild(chLabel);
    var chVal = helpers.createElement('div');
    chVal.innerHTML = meta.chapterNames; // pre-escaped
    helpers.setStyles(chVal, { fontSize: '15px', color: theme.textColor, letterSpacing: '0.08em' });
    chapterBox.appendChild(chVal);
    var chStatus = helpers.createElement('div', '', '⊗ ' + meta.status);
    helpers.setStyles(chStatus, { fontSize: '13px', color: theme.accentColor, letterSpacing: '0.06em', marginTop: '4px' });
    chapterBox.appendChild(chStatus);
    root.appendChild(chapterBox);

    var qrUrl = await helpers.createQRCodeImage(context);
    var qrPanel = helpers.createElement('div');
    helpers.setStyles(qrPanel, {
      padding: '24px',
      borderRadius: '18px',
      background: theme.surfaceColor,
      border: '1px solid ' + theme.borderColor,
      display: 'grid',
      gap: '12px',
      justifyItems: 'center'
    });
    var qrTitle = helpers.createElement('div', '', meta.qrTitle);
    helpers.setStyles(qrTitle, { fontSize: '14px', color: theme.textColor, letterSpacing: '0.2em' });
    qrPanel.appendChild(qrTitle);
    if (qrUrl) {
      var qrImg = helpers.createElement('img');
      qrImg.src = qrUrl;
      helpers.setStyles(qrImg, { width: '196px', height: '196px', borderRadius: '8px', border: '3px solid ' + theme.accentColor });
      qrPanel.appendChild(qrImg);
    }
    var qrCap = helpers.createElement('div', '', meta.qrCaption);
    helpers.setStyles(qrCap, { fontSize: '12px', color: theme.mutedTextColor, letterSpacing: '0.15em' });
    qrPanel.appendChild(qrCap);
    root.appendChild(qrPanel);

    return root;
  }

  // ========== INIT ==========
  function init() {
    var s = loadState();
    if (s) state = Object.assign(state, s);

    // bg layers
    var bgLayer = document.createElement('div');
    bgLayer.id = 'bg-layer';
    document.body.appendChild(bgLayer);
    var bgOverlay = document.createElement('div');
    bgOverlay.id = 'bg-overlay';
    document.body.appendChild(bgOverlay);

    // share button
    var shareBtn = document.createElement('button');
    shareBtn.id = 'btn-share';
    shareBtn.type = 'button';
    shareBtn.className = 'share-trigger';
    shareBtn.setAttribute('data-share-trigger', 'true');
    shareBtn.setAttribute('data-runtime-share-ignore', 'true');
    shareBtn.textContent = '🕯 分 享';
    document.body.appendChild(shareBtn);

    renderTitle();

    // share setup (depends on RuntimeShare being loaded)
    var waitShare = function () {
      if (global.RuntimeShare) setupShare();
      else setTimeout(waitShare, 400);
    };
    setTimeout(waitShare, 400);

    // preload background
    var tryBg = function () {
      if (!global.runtimeApiClient || !ImageStore) {
        setTimeout(tryBg, 500);
        return;
      }
      if (ImageStore.has('background')) {
        setBgImage(ImageStore.get('background'));
      } else {
        ImageStore.preload('background').then(function (url) {
          if (url) setBgImage(url);
        });
      }
    };
    tryBg();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
