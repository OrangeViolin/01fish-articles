/* 场景渲染与状态流转 */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function root() {
    return document.getElementById('stage-root');
  }

  function clear() {
    var r = root();
    if (r) r.innerHTML = '';
  }

  function toast(msg, kind) {
    var t = document.createElement('div');
    t.className = 'app-toast' + (kind ? ' ' + kind : '');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }

  function chapterKey(id) { return 'ch' + id; }

  function cgKeyFor(id) { return 'cg_ch' + id; }
  var BG_KEY = 'bg_title';
  var ENDING_CG_KEY = 'cg_ending';

  /* ============== 标题页 ============== */
  function renderTitle() {
    clear();
    var bgData = global.GameImages.getImage(BG_KEY);
    var save = global.GameState.get();
    var hasSave = save.currentChapter > 1 || save.currentSegment > 0 || save.completedChapters.length > 0;
    var html = '' +
      '<div class="title-screen">' +
        '<div class="title-bg" style="' + (bgData ? 'background-image:url(\'' + bgData + '\');' : 'background:linear-gradient(180deg,#0a0810,#1a0a0a);') + '"></div>' +
        '<div class="title-main">' +
          '<div class="title-overmark">— MACHINA STATVS —</div>' +
          '<h1 data-title="国家机器">国家机器</h1>' +
          '<div class="title-sub">一部阅读本身即是侵蚀的抄本。<br/>你被选中，来整理它。</div>' +
        '</div>' +
        '<div class="title-actions">' +
          (hasSave
            ? '<button class="btn-occult" id="btn-continue">继续阅读</button>' +
              '<button class="btn-occult muted" id="btn-restart">从头开始</button>'
            : '<button class="btn-occult" id="btn-begin">接受邀约</button>') +
        '</div>' +
        '<div class="title-foot">FLORENTIA MDXXVII · CODEX OCCVLTVS</div>' +
      '</div>';
    root().innerHTML = html;
    var begin = document.getElementById('btn-begin');
    if (begin) begin.addEventListener('click', function () {
      track('button_click', { buttonName: 'begin', page: '/title' });
      showWarning();
    });
    var cont = document.getElementById('btn-continue');
    if (cont) cont.addEventListener('click', function () {
      track('button_click', { buttonName: 'continue', page: '/title' });
      renderChapters();
    });
    var restart = document.getElementById('btn-restart');
    if (restart) restart.addEventListener('click', function () {
      if (!confirm('你确定要把记忆清除，回到第一夜吗？已完成章节都会消失。')) return;
      global.GameState.resetProgress();
      track('button_click', { buttonName: 'restart', page: '/title' });
      renderTitle();
    });
  }

  /* ============== 恐怖警告弹窗 ============== */
  function showWarning() {
    var existing = document.querySelector('.app-warning-veil');
    if (existing) existing.remove();
    var veil = document.createElement('div');
    veil.className = 'app-warning-veil';
    veil.innerHTML = '' +
      '<div class="app-warning-box">' +
        '<div class="app-warning-mark">— CAVEAT LECTOR —</div>' +
        '<h3 class="app-warning-title">致读者的警示</h3>' +
        '<div class="app-warning-body">' +
          '你即将接触的文本具有某种<em>活性</em>。<br/>' +
          '阅读，即是接纳。<br/>' +
          '你的心智可能会被缓慢地、但完整地——<em>重新书写</em>。' +
        '</div>' +
        '<div class="app-warning-actions">' +
          '<button class="btn-occult muted" id="btn-warn-leave">离开</button>' +
          '<button class="btn-occult danger" id="btn-warn-continue">继续</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(veil);
    document.getElementById('btn-warn-leave').addEventListener('click', function () {
      veil.remove();
      track('button_click', { buttonName: 'warn_leave', page: '/title' });
    });
    document.getElementById('btn-warn-continue').addEventListener('click', function () {
      track('button_click', { buttonName: 'warn_continue', page: '/title' });
      veil.remove();
      global.GameState.setWarned(true);
      renderChapters();
    });
  }

  /* ============== 章节主页 ============== */
  function renderChapters() {
    clear();
    var save = global.GameState.get();
    var chapters = global.GameData.CHAPTERS;
    var completed = save.completedChapters.length;
    var progress = completed + ' / ' + chapters.length;

    var list = chapters.map(function (ch) {
      var isCompleted = save.completedChapters.indexOf(ch.id) !== -1;
      var isCurrent = !isCompleted && ch.id === save.currentChapter;
      var prevCompleted = ch.id === 1 || save.completedChapters.indexOf(ch.id - 1) !== -1;
      var locked = !isCompleted && !isCurrent && !prevCompleted;
      var tag = locked ? '<span class="ch-tag locked">尘封</span>'
              : isCompleted ? '<span class="ch-tag completed">已阅</span>'
              : '<span class="ch-tag current">当下</span>';
      var classes = 'chapter-card'
        + (locked ? ' locked' : '')
        + (isCompleted ? ' completed' : '')
        + (isCurrent ? ' current' : '');
      return '<div class="' + classes + '" data-id="' + ch.id + '">' +
             '<div class="ch-num">' + String(ch.id).padStart(2, '0') + '</div>' +
             '<div class="ch-body">' +
               '<div class="ch-title">' + esc(ch.title) + '</div>' +
               '<div class="ch-sub">' + esc(ch.subtitle) + '</div>' +
             '</div>' +
             tag +
             '</div>';
    }).join('');

    root().innerHTML = '' +
      '<div class="scene scene-narrow">' +
        '<div class="chapters-header">' +
          '<div class="eyebrow">Index Codicis · 抄本目次</div>' +
          '<h2>图书馆</h2>' +
          '<div class="progress">已读 ' + progress + '</div>' +
        '</div>' +
        '<div class="chapters-list">' + list + '</div>' +
        '<div class="menu-bar">' +
          '<button class="btn-occult muted" id="btn-back-title">回到标题页</button>' +
          (save.finished ? '<button class="btn-occult danger" id="btn-view-ending">回看结局</button>' : '') +
          '<button class="btn-occult muted" id="btn-clear-save">清除存档</button>' +
        '</div>' +
      '</div>';

    Array.from(document.querySelectorAll('.chapter-card')).forEach(function (card) {
      card.addEventListener('click', function () {
        if (card.classList.contains('locked')) {
          toast('这一章尚未解锁。', 'err');
          return;
        }
        var id = parseInt(card.dataset.id, 10);
        startChapter(id);
      });
    });
    document.getElementById('btn-back-title').addEventListener('click', renderTitle);
    document.getElementById('btn-clear-save').addEventListener('click', function () {
      if (!confirm('清除存档将删除所有进度（但不会删除已生成的插图）。继续？')) return;
      global.GameState.resetProgress();
      track('button_click', { buttonName: 'clear_save', page: '/chapters' });
      renderChapters();
    });
    if (save.finished) {
      document.getElementById('btn-view-ending').addEventListener('click', renderEnding);
    }
  }

  /* ============== 章节过渡 ============== */
  function showChapterTransition(chapterId, cb) {
    var ch = global.GameData.CHAPTERS[chapterId - 1];
    var overlay = document.createElement('div');
    overlay.className = 'chapter-transition';
    overlay.innerHTML = '' +
      '<div>' +
        '<div class="ct-num">CAPVT · ' + String(chapterId).padStart(2, '0') + '</div>' +
        '<div class="ct-title">' + esc(ch.title) + '</div>' +
        '<div class="ct-mood">' + esc(ch.mood) + '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    setTimeout(function () {
      overlay.style.transition = 'opacity 1.2s';
      overlay.style.opacity = '0';
      setTimeout(function () { overlay.remove(); cb && cb(); }, 1200);
    }, 2800);
  }

  var rereadContext = null;

  function startChapter(chapterId) {
    var save = global.GameState.get();
    var fromCompleted = save.completedChapters.indexOf(chapterId) !== -1;
    if (fromCompleted) {
      rereadContext = {
        prevChapter: save.currentChapter,
        prevSegment: save.currentSegment
      };
    } else {
      rereadContext = null;
    }
    global.GameState.setCurrent(chapterId, 0);
    track('chapter_start', { chapter: chapterId, reread: fromCompleted });
    showChapterTransition(chapterId, function () {
      renderSegmentScene();
    });
  }

  /* ============== 叙事段落 ============== */
  function renderSegmentScene() {
    var save = global.GameState.get();
    var ch = global.GameData.CHAPTERS[save.currentChapter - 1];
    if (!ch) { renderChapters(); return; }
    if (save.currentSegment >= ch.segments.length) {
      renderPuzzleScene();
      return;
    }
    var seg = ch.segments[save.currentSegment];
    if (seg.type === 'cg') {
      renderCG(ch, save.currentSegment);
      return;
    }
    renderReading(ch, save.currentSegment);
  }

  function gatherNarrativeBlock(ch, startIdx) {
    /* 收集一组连续的 narrate/emph/quote/whisper/scream 段，直到遇到 cg / choice */
    var segs = [];
    for (var i = startIdx; i < ch.segments.length; i++) {
      var s = ch.segments[i];
      if (s.type === 'cg' || s.type === 'choice') break;
      segs.push({ seg: s, idx: i });
      /* 每次渲染最多 3 段，避免信息一次性过多 */
      if (segs.length >= 3) break;
    }
    return segs;
  }

  function findNextChoice(ch, fromIdx) {
    for (var i = fromIdx; i < ch.segments.length; i++) {
      if (ch.segments[i].type === 'choice') return i;
    }
    return -1;
  }

  function resolveText(seg, chapterId) {
    if (seg.text !== undefined) return seg.text;
    if (seg.textByRoute) {
      var save = global.GameState.get();
      var choices = save.chapterChoices[chapterId] || {};
      var ch = global.GameData.CHAPTERS[chapterId - 1];
      var segIndex = ch.segments.indexOf(seg);
      var lastKey = null;
      for (var j = 0; j < segIndex; j++) {
        if (ch.segments[j].type === 'choice') lastKey = ch.segments[j].key;
      }
      var route = lastKey ? choices[lastKey] : null;
      return seg.textByRoute[route] || seg.textByRoute[Object.keys(seg.textByRoute)[0]];
    }
    return '';
  }

  function renderReading(ch, startIdx) {
    clear();
    var block = gatherNarrativeBlock(ch, startIdx);
    var lastIdx, nextIdx, attachChoice = null;
    if (!block.length) {
      /* 当前段直接是 choice —— 仍然渲染，但没有铺垫段 */
      if (startIdx < ch.segments.length && ch.segments[startIdx].type === 'choice') {
        attachChoice = { seg: ch.segments[startIdx], idx: startIdx };
        lastIdx = startIdx - 1;
        nextIdx = startIdx;
      } else {
        renderSegmentScene();
        return;
      }
    } else {
      lastIdx = block[block.length - 1].idx;
      nextIdx = lastIdx + 1;
      if (nextIdx < ch.segments.length && ch.segments[nextIdx].type === 'choice') {
        attachChoice = { seg: ch.segments[nextIdx], idx: nextIdx };
      }
    }

    var paraHtml = block.map(function (b) {
      var s = b.seg;
      var cls = 'plain';
      if (s.type === 'emph') cls = 'emph';
      else if (s.type === 'quote') cls = 'quote';
      else if (s.type === 'whisper') cls = 'whisper';
      else if (s.type === 'scream') cls = 'scream';
      var txt = resolveText(s, ch.id);
      return '<p class="' + cls + '">' + esc(txt) + '</p>';
    }).join('');

    var head = '' +
      '<div class="reading-head">' +
        '<div class="rh-left" id="rh-back">⟵ 章节目录</div>' +
        '<div>Capvt ' + String(ch.id).padStart(2, '0') + ' · ' + esc(ch.title) + '</div>' +
      '</div>';

    var body = '<div class="reading-body"><div class="paragraphs">' + paraHtml + '</div>';
    if (attachChoice) {
      body += buildChoiceMarkup(attachChoice.seg);
    }
    body += '</div>';

    var foot = '';
    if (!attachChoice) {
      foot = '<div class="reading-foot"><button class="continue-hint" id="rh-continue">继续 ⟶</button></div>';
    }
    root().innerHTML = '<div class="reading-wrap">' + head + body + foot + '</div>';

    document.getElementById('rh-back').addEventListener('click', function () {
      if (rereadContext) {
        global.GameState.setCurrent(rereadContext.prevChapter, rereadContext.prevSegment);
        rereadContext = null;
      } else {
        global.GameState.saveNow();
      }
      renderChapters();
    });
    if (!attachChoice) {
      var btn = document.getElementById('rh-continue');
      btn.addEventListener('click', function () {
        advanceSegment(lastIdx + 1);
      });
      /* 也允许点击页面空白处推进 */
      setTimeout(function () {
        document.addEventListener('keydown', onReadingKey);
      }, 200);
    } else {
      wireChoice(attachChoice.seg, ch.id, function (route) {
        /* 选择完成后 —— 当前段跳到 choice 之后 */
        global.GameState.recordChoice(ch.id, attachChoice.seg.key, route);
        advanceSegment(nextIdx + 1);
      });
    }

    function onReadingKey(e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        document.removeEventListener('keydown', onReadingKey);
        advanceSegment(lastIdx + 1);
      }
    }
  }

  function buildChoiceMarkup(choiceSeg) {
    var lead = choiceSeg.lead ? '<div class="choice-lead">— ' + esc(choiceSeg.lead) + ' —</div>' : '';
    var btns = choiceSeg.options.map(function (opt, i) {
      return '<button class="choice-btn" type="button" data-route="' + esc(opt.route) + '" data-i="' + i + '">' +
               esc(opt.text) +
             '</button>';
    }).join('');
    return '<div class="choice-wrap">' + lead + btns + '</div>';
  }

  function wireChoice(choiceSeg, chapterId, cb) {
    var nodes = document.querySelectorAll('.choice-btn');
    Array.from(nodes).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var route = btn.dataset.route;
        Array.from(nodes).forEach(function (n) { n.disabled = true; });
        btn.classList.add('chosen');
        track('choice_pick', { chapter: chapterId, key: choiceSeg.key, route: route });
        setTimeout(function () { cb(route); }, 800);
      });
    });
  }

  function advanceSegment(nextIdx) {
    var save = global.GameState.get();
    global.GameState.setCurrent(save.currentChapter, nextIdx);
    renderSegmentScene();
  }

  /* ============== CG 展示 ============== */
  function renderCG(ch, segIdx) {
    var cgKey = cgKeyFor(ch.id);
    var url = global.GameImages.getImage(cgKey);
    if (!url) {
      /* 罕见情况：图像不在缓存 —— 占位并继续 */
      advanceSegment(segIdx + 1);
      return;
    }
    clear();
    var cg = document.createElement('div');
    cg.className = 'cg-scene';
    cg.innerHTML = '' +
      '<div class="cg-frame"><img src="' + url + '" alt="CG"/></div>' +
      '<div class="cg-caption">' + esc(ch.cgCaption || '') + '</div>' +
      '<div class="cg-hint">CLICK · 继续</div>';
    root().appendChild(cg);
    cg.addEventListener('click', function () {
      cg.style.transition = 'opacity 1s';
      cg.style.opacity = '0';
      setTimeout(function () {
        advanceSegment(segIdx + 1);
      }, 1000);
    });
  }

  /* ============== 解密小游戏 ============== */
  function renderPuzzleScene() {
    var save = global.GameState.get();
    var ch = global.GameData.CHAPTERS[save.currentChapter - 1];
    if (!ch || !ch.puzzle) { completeCurrentChapter(); return; }
    clear();
    var host = document.createElement('div');
    host.className = 'puzzle-scene';
    host.innerHTML = '' +
      '<div class="puzzle-header">' +
        '<div class="pz-ch">Capvt ' + String(ch.id).padStart(2, '0') + ' · Aenigma</div>' +
        '<h3>' + esc(ch.puzzle.title) + '</h3>' +
        '<div class="pz-brief">' + esc(ch.puzzle.brief) + '</div>' +
      '</div>' +
      (ch.puzzle.prompt ? '<div class="puzzle-hint">' + esc(ch.puzzle.prompt) + '</div>' : '') +
      '<div class="puzzle-host" id="puzzle-host"></div>' +
      '<div class="menu-bar">' +
        '<button class="btn-occult muted" id="pz-back">放弃，回到章节目录</button>' +
      '</div>';
    root().appendChild(host);

    var mount = document.getElementById('puzzle-host');
    var extras = {};
    if (ch.puzzle.kind === 'jigsaw') {
      extras.imageUrl = global.GameImages.getImage(cgKeyFor(ch.id));
    }
    global.GamePuzzles.render(ch.puzzle.kind, mount, ch.puzzle, function () {
      track('puzzle_solved', { chapter: ch.id, kind: ch.puzzle.kind });
      completeCurrentChapter();
    }, extras);

    document.getElementById('pz-back').addEventListener('click', function () {
      if (rereadContext) {
        global.GameState.setCurrent(rereadContext.prevChapter, rereadContext.prevSegment);
        rereadContext = null;
      }
      renderChapters();
    });
  }

  function completeCurrentChapter() {
    var save = global.GameState.get();
    var ch = global.GameData.CHAPTERS[save.currentChapter - 1];
    if (rereadContext) {
      /* 回看已完成章节：不改变进度，恢复原本状态 */
      global.GameState.setCurrent(rereadContext.prevChapter, rereadContext.prevSegment);
      rereadContext = null;
      if (save.finished) {
        renderEnding();
      } else {
        renderChapters();
      }
      return;
    }
    global.GameState.completeChapter(ch.id);
    if (ch.id === global.GameData.CHAPTERS.length) {
      global.GameState.markFinished();
      renderEnding();
    } else {
      global.GameState.nextChapter(ch.id);
      renderChapters();
    }
  }

  /* ============== 结局 ============== */
  function renderEnding() {
    clear();
    var url = global.GameImages.getImage(ENDING_CG_KEY) || global.GameImages.getImage(cgKeyFor(7));
    var end = global.GameData.ENDING;
    var lines = end.lines.map(function (ln) { return '<p>' + esc(ln) + '</p>'; }).join('');
    root().innerHTML = '' +
      '<div class="ending-scene">' +
        '<div class="ending-cg">' + (url ? '<img src="' + url + '"/>' : '') + '</div>' +
        '<div class="ending-text">' +
          lines +
          '<p class="mark">' + esc(end.mark) + '</p>' +
        '</div>' +
        '<div class="ending-actions">' +
          '<button class="btn-occult" id="btn-end-restart">重新开始</button>' +
          '<button class="btn-occult muted" id="btn-end-chapters">章节目录</button>' +
        '</div>' +
      '</div>';
    document.getElementById('btn-end-restart').addEventListener('click', function () {
      if (!confirm('重新开始将清除全部进度。继续？')) return;
      global.GameState.resetProgress();
      renderTitle();
    });
    document.getElementById('btn-end-chapters').addEventListener('click', renderChapters);
    track('ending_shown', {});
  }

  /* ============== 召唤中（图片生成） ============== */
  function renderSummoning(opts) {
    clear();
    opts = opts || {};
    var host = document.createElement('div');
    host.className = 'summon-scene';
    host.innerHTML = '' +
      '<div class="summon-mark">— INVOCATIO IMAGINVM —</div>' +
      '<div class="summon-title">正在从抄本深处召唤画面</div>' +
      '<div class="summon-bar"><div class="summon-bar-fill" id="sb-fill"></div></div>' +
      '<div class="summon-ticker" id="sb-ticker">' + esc(opts.initial || '在墨水与羊皮之间寻找它的形状……') + '</div>' +
      '<div class="summon-note">只在第一次开始时执行。此后画面将静默地存在于你的设备里。</div>' +
      '<div class="summon-fallback" id="sb-fallback"></div>';
    root().appendChild(host);
  }

  function updateSummoning(progress) {
    var fill = document.getElementById('sb-fill');
    var ticker = document.getElementById('sb-ticker');
    if (fill) fill.style.width = Math.max(0, Math.min(100, progress.pct)) + '%';
    if (ticker && progress.text) ticker.textContent = progress.text;
  }

  function summoningShowError(message, onRetry) {
    var fb = document.getElementById('sb-fallback');
    if (!fb) return;
    fb.innerHTML = '' +
      '<p style="color:#d5a9a9;font-family:var(--serif);max-width:520px;margin:18px auto;line-height:1.8;">' +
        esc(message) +
      '</p>' +
      '<button class="btn-occult danger" id="sb-retry">重试召唤</button>' +
      ' <button class="btn-occult muted" id="sb-skip">暂时跳过，尝试开始</button>';
    document.getElementById('sb-retry').addEventListener('click', onRetry);
    document.getElementById('sb-skip').addEventListener('click', function () {
      renderTitle();
    });
  }

  function track(name, payload) {
    try { if (global.AppInsight) global.AppInsight.trackEvent(name, payload || {}); } catch (_e) {}
  }

  global.GameUI = {
    renderTitle: renderTitle,
    renderChapters: renderChapters,
    renderEnding: renderEnding,
    renderSummoning: renderSummoning,
    updateSummoning: updateSummoning,
    summoningShowError: summoningShowError,
    toast: toast,
    BG_KEY: BG_KEY,
    cgKeyFor: cgKeyFor,
    ENDING_CG_KEY: ENDING_CG_KEY
  };
}(window));
