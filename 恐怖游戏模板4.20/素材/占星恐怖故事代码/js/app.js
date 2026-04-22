/* 《星蚀之书》 — Main game engine
   Implements: title page, warning modal, chapter hub, narrative flow,
   CG generation/display, 6 puzzle types, ending screen,
   localStorage save/load, AppInsight analytics, share. */

(function (global) {
  'use strict';

  /* ============================================================
     Analytics helpers
     ============================================================ */
  function track(event, data) {
    try { global.AppInsight && global.AppInsight.trackEvent(event, data || {}); } catch (_) {}
  }
  function initAnalytics() {
    try {
      if (global.AppInsight) {
        global.AppInsight.init({ autoTrackPageView: true });
        global.AppInsight.enableErrorTracking();
      }
    } catch (_) {}
  }

  /* ============================================================
     XSS-safe escape
     ============================================================ */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ============================================================
     State & persistence
     ============================================================ */
  var SAVE_KEY = 'starclipse_save_v2';
  var IMG_KEY_PREFIX = 'starclipse_img_';

  var state = {
    page: 'title',           // title | hub | narrative | puzzle | ending
    chapterIdx: 0,           // 0-based index into STARCLIPSE_CHAPTERS
    segIdx: 0,               // current segment index within chapter
    completed: [],           // array of completed chapter indices (0-based)
    choicePaths: {},         // { "chIdx_segIdx": optionId }
    warningDone: false,
    generatingImgs: {}       // { imgKey: true } — in-flight to avoid double gen
  };

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        chapterIdx: state.chapterIdx,
        segIdx: state.segIdx,
        completed: state.completed,
        choicePaths: state.choicePaths,
        warningDone: state.warningDone,
        page: state.page === 'ending' ? 'ending' : 'hub'
      }));
    } catch (_) {}
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      state.chapterIdx = s.chapterIdx || 0;
      state.segIdx = s.segIdx || 0;
      state.completed = s.completed || [];
      state.choicePaths = s.choicePaths || {};
      state.warningDone = s.warningDone || false;
      state.page = s.page || 'hub';
    } catch (_) {}
  }

  function hasSave() {
    try { return !!localStorage.getItem(SAVE_KEY); } catch (_) { return false; }
  }

  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
    // Don't clear image cache — keep generated images
  }

  function getCachedImg(key) {
    try { return localStorage.getItem(IMG_KEY_PREFIX + key); } catch (_) { return null; }
  }

  function setCachedImg(key, dataUrl) {
    try { localStorage.setItem(IMG_KEY_PREFIX + key, dataUrl); } catch (_) {}
  }

  /* ============================================================
     Image generation
     ============================================================ */
  var api = null; // set after SDK ready

  function generateImage(key, prompt, onDone) {
    var cached = getCachedImg(key);
    if (cached) { onDone(cached); return; }
    if (state.generatingImgs[key]) return;
    state.generatingImgs[key] = true;
    (api || global.runtimeApiClient).imageGenerate(prompt, { size: '1024x1024' })
      .then(function (res) {
        var url = res && res.images && res.images[0] && res.images[0].url;
        if (url) {
          setCachedImg(key, url);
          onDone(url);
          track('image_generate_success', { key: key });
        } else {
          onDone(null);
        }
        state.generatingImgs[key] = false;
      })
      .catch(function (err) {
        console.error('imageGenerate error', key, err);
        state.generatingImgs[key] = false;
        onDone(null);
        track('image_generate_failure', { key: key, reason: String(err && err.message) });
      });
  }

  /* Kick off background generation for next chapter's CG */
  function prefetchChapterCg(chIdx) {
    var chapters = global.STARCLIPSE_CHAPTERS;
    if (!chapters || chIdx >= chapters.length) return;
    var ch = chapters[chIdx];
    var key = 'cg_ch' + chIdx;
    if (!getCachedImg(key)) {
      generateImage(key, ch.cgPrompt, function () {});
    }
  }

  /* ============================================================
     DOM helpers
     ============================================================ */
  var appEl = document.getElementById('app');

  function setHtml(html) {
    appEl.innerHTML = html;
  }

  function el(id) { return document.getElementById(id); }

  function toast(msg, dur) {
    var t = document.getElementById('sc-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'sc-toast';
      t.className = 'app-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(t._tid);
    t._tid = setTimeout(function () { t.classList.remove('on'); }, dur || 2600);
  }

  /* ============================================================
     Background image layer (title page)
     ============================================================ */
  function ensureBgLayer() {
    if (document.getElementById('sc-bg-layer')) return;
    var bg = document.createElement('div');
    bg.id = 'sc-bg-layer';
    bg.className = 'bg-layer';
    var mask = document.createElement('div');
    mask.className = 'bg-mask';
    var grain = document.createElement('div');
    grain.className = 'bg-grain';
    var vign = document.createElement('div');
    vign.className = 'bg-vignette';
    var tint = document.createElement('div');
    tint.id = 'sc-tint';
    tint.className = 'chapter-tint c0';
    document.body.insertBefore(tint, document.body.firstChild);
    document.body.insertBefore(vign, document.body.firstChild);
    document.body.insertBefore(grain, document.body.firstChild);
    document.body.insertBefore(mask, document.body.firstChild);
    document.body.insertBefore(bg, document.body.firstChild);
  }

  function setBgImage(url) {
    ensureBgLayer();
    var layer = document.getElementById('sc-bg-layer');
    if (!layer) return;
    layer.style.backgroundImage = 'url(' + url + ')';
    layer.classList.add('visible');
  }

  function hideBgImage() {
    var layer = document.getElementById('sc-bg-layer');
    if (layer) layer.classList.remove('visible');
  }

  function setChapterTint(chIdx) {
    var tint = document.getElementById('sc-tint');
    if (!tint) return;
    tint.className = 'chapter-tint c' + Math.min(chIdx + 1, 6);
  }

  /* ============================================================
     Page: TITLE
     ============================================================ */
  function renderTitle() {
    state.page = 'title';
    track('page_view', { page: 'title' });
    var meta = global.STARCLIPSE_META;
    ensureBgLayer();
    hideBgImage();
    var hasSaveData = hasSave();
    setHtml(
      '<div class="title-screen">' +
        '<div class="title-stack">' +
          '<div class="title-eyebrow">' + esc(meta.eyebrow) + '</div>' +
          '<h1 class="title-main" data-text="' + esc(meta.title) + '">' + esc(meta.title) + '</h1>' +
          '<p class="title-sub">' + esc(meta.subtitle) + '</p>' +
          '<div class="title-actions">' +
            '<button class="h-btn danger" id="btn-start">开始新游戏</button>' +
            (hasSaveData ? '<button class="h-btn" id="btn-continue">继续上次进度</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );

    document.getElementById('btn-start').addEventListener('click', function () {
      track('button_click', { buttonName: 'start_new', page: 'title' });
      showWarningModal();
    });
    if (hasSaveData) {
      document.getElementById('btn-continue').addEventListener('click', function () {
        track('button_click', { buttonName: 'continue', page: 'title' });
        loadState();
        if (state.page === 'ending') {
          renderEnding();
        } else {
          renderHub();
        }
      });
    }

    // Load or generate background image
    var bgKey = 'bg_title';
    var cached = getCachedImg(bgKey);
    if (cached) {
      setBgImage(cached);
    } else {
      generateImage(bgKey, global.STARCLIPSE_BG_PROMPT, function (url) {
        if (url) setBgImage(url);
      });
    }
  }

  /* ============================================================
     Warning modal
     ============================================================ */
  function showWarningModal() {
    var w = global.STARCLIPSE_META.warning;
    var overlay = document.createElement('div');
    overlay.className = 'app-modal-backdrop';
    overlay.id = 'sc-warning';
    overlay.innerHTML =
      '<div class="app-modal-panel">' +
        '<div class="app-modal-title">' + esc(w.headline) + '</div>' +
        '<div class="app-modal-body">' + w.body + '</div>' +
        '<div class="app-modal-actions">' +
          '<button class="h-btn danger" id="modal-ok">' + esc(w.cta) + '</button>' +
          '<button class="h-btn ghost" id="modal-cancel">' + esc(w.cancel) + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    document.getElementById('modal-ok').addEventListener('click', function () {
      track('button_click', { buttonName: 'warning_confirm', page: 'title' });
      overlay.remove();
      // Reset progress for new game
      clearSave();
      state.chapterIdx = 0;
      state.segIdx = 0;
      state.completed = [];
      state.choicePaths = {};
      state.warningDone = true;
      saveState();
      renderHub();
    });
    document.getElementById('modal-cancel').addEventListener('click', function () {
      track('button_click', { buttonName: 'warning_cancel', page: 'title' });
      overlay.remove();
    });
  }

  /* ============================================================
     Page: HUB
     ============================================================ */
  function renderHub() {
    state.page = 'hub';
    hideBgImage();
    setChapterTint(state.chapterIdx);
    saveState();
    track('page_view', { page: 'hub', chapterIdx: state.chapterIdx });

    var chapters = global.STARCLIPSE_CHAPTERS;
    var completedSet = new Set(state.completed);
    // Highest unlocked = max completed + 1, or 0 if none
    var unlockedIdx = state.completed.length > 0 ? Math.max.apply(null, state.completed) + 1 : 0;

    var cardsHtml = chapters.map(function (ch, i) {
      var isDone = completedSet.has(i);
      var isCurrent = i === unlockedIdx;
      var isLocked = i > unlockedIdx;
      var cls = isDone ? 'done' : isCurrent ? 'current' : isLocked ? 'locked' : 'done';
      var statusLabel = isDone ? '<span class="status-done">已完成</span>' : isCurrent ? '<span class="status-current">▶ 进入</span>' : '<span class="status-locked">锁定</span>';
      return (
        '<div class="chapter-card ' + cls + '" data-idx="' + i + '">' +
          '<div class="chapter-num">第 ' + ch.index + ' 章 · ' + esc(ch.atmosphere) + '</div>' +
          '<div class="chapter-name">' + esc(ch.title) + '</div>' +
          '<div class="chapter-hint">' + esc(ch.hint) + '</div>' +
          '<div class="chapter-meta"><span>解密：' + esc(ch.puzzle.title.split('·')[0].trim()) + '</span>' + statusLabel + '</div>' +
        '</div>'
      );
    }).join('');

    var allDone = state.completed.length >= chapters.length;
    var endingCard = allDone
      ? '<div class="chapter-card done" data-action="ending" style="grid-column:1/-1;border-color:rgba(200,60,60,0.5);background:rgba(30,6,8,0.78)">' +
          '<div class="chapter-num">结局</div>' +
          '<div class="chapter-name">星蚀之时</div>' +
          '<div class="chapter-hint">所有章节已完成。真相已向你开放。</div>' +
          '<div class="chapter-meta"><span class="status-done">重看结局</span></div>' +
        '</div>'
      : '';

    setHtml(
      '<div class="hub-screen" data-share-root>' +
        '<div class="hub-header" data-share-fragment="hero">' +
          '<div>' +
            '<h2 class="hub-title" style="font-family:var(--serif)">星蚀之书</h2>' +
            '<div style="font-family:var(--serif);font-style:italic;color:var(--ink-soft);font-size:13px;letter-spacing:.22em;margin-top:4px">L I B E R · E C L I P S I S</div>' +
          '</div>' +
          '<div class="hub-progress">进度 <strong>' + state.completed.length + ' / ' + chapters.length + '</strong> 章</div>' +
        '</div>' +
        '<div class="chapter-grid" id="hub-grid">' + cardsHtml + endingCard + '</div>' +
        '<div class="hub-actions">' +
          '<button class="h-btn ghost" id="btn-hub-reset" style="font-size:12px">重置存档</button>' +
          '<button class="h-btn" id="btn-hub-share" data-share-trigger="true" data-runtime-share-ignore="true" style="font-size:12px">◈ 分享进度</button>' +
        '</div>' +
      '</div>'
    );

    document.getElementById('hub-grid').addEventListener('click', function (e) {
      var card = e.target.closest('.chapter-card');
      if (!card) return;
      if (card.dataset.action === 'ending') { renderEnding(); return; }
      var idx = Number(card.dataset.idx);
      if (isNaN(idx)) return;
      var isDone = completedSet.has(idx);
      var isUnlocked = idx <= unlockedIdx;
      if (!isUnlocked) {
        toast('这一章尚未开启。'); return;
      }
      track('button_click', { buttonName: 'enter_chapter', chapterIdx: idx, page: 'hub' });
      // If replaying a done chapter, just show narrative (no re-puzzle)
      state.chapterIdx = idx;
      state.segIdx = 0;
      showChapterTransition(idx, function () { renderNarrative(); });
    });

    document.getElementById('btn-hub-reset').addEventListener('click', function () {
      if (!confirm('确定要清除全部进度重新开始吗？')) return;
      clearSave();
      state.chapterIdx = 0; state.segIdx = 0;
      state.completed = []; state.choicePaths = {};
      track('button_click', { buttonName: 'reset_save', page: 'hub' });
      renderTitle();
    });

    document.getElementById('btn-hub-share').addEventListener('click', function () {
      track('button_click', { buttonName: 'share_open', page: 'hub' });
      openShare();
    });

    // Prefetch next chapter CG in background
    prefetchChapterCg(unlockedIdx);
    if (completedSet.has(unlockedIdx - 1)) prefetchChapterCg(unlockedIdx + 1);
  }

  /* ============================================================
     Chapter transition overlay
     ============================================================ */
  function showChapterTransition(chIdx, cb) {
    var ch = global.STARCLIPSE_CHAPTERS[chIdx];
    var ov = document.createElement('div');
    ov.className = 'transition-overlay';
    ov.id = 'sc-transition';
    ov.innerHTML =
      '<div class="transition-num">第 ' + ch.index + ' 章 · ' + esc(ch.atmosphere) + '</div>' +
      '<div class="transition-title">' + esc(ch.title) + '</div>';
    document.body.appendChild(ov);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        ov.classList.add('on');
        setTimeout(function () {
          if (typeof cb === 'function') cb();
          setTimeout(function () {
            ov.classList.remove('on');
            setTimeout(function () { ov.remove(); }, 950);
          }, 800);
        }, 2200);
      });
    });
  }

  /* ============================================================
     Page: NARRATIVE
     ============================================================ */
  function renderNarrative() {
    state.page = 'narrative';
    setChapterTint(state.chapterIdx);
    hideBgImage();
    var ch = global.STARCLIPSE_CHAPTERS[state.chapterIdx];
    if (!ch) { renderHub(); return; }
    track('page_view', { page: 'narrative', chapterIdx: state.chapterIdx });
    saveState();

    setHtml(
      '<div class="narrative-screen">' +
        '<div class="narrative-header">' +
          '<button class="narrative-back" id="btn-nar-back">◂ 返回目录</button>' +
          '<span style="font-family:var(--serif);font-style:italic;letter-spacing:.28em;color:var(--ink-dim);font-size:11px">第 ' + ch.index + ' 章 · ' + esc(ch.title) + '</span>' +
        '</div>' +
        '<div class="narrative-body" id="nar-body"></div>' +
      '</div>'
    );

    document.getElementById('btn-nar-back').addEventListener('click', function () {
      track('button_click', { buttonName: 'narrative_back', page: 'narrative' });
      renderHub();
    });

    advanceNarrative();
  }

  /* Render segments one at a time, advancing on click */
  var narClickLocked = false;

  function advanceNarrative() {
    var ch = global.STARCLIPSE_CHAPTERS[state.chapterIdx];
    var body = el('nar-body');
    if (!body) return;

    // Collect all segments up to current position
    var segs = getEffectiveSegments(ch, state.chapterIdx);
    var seg = segs[state.segIdx];

    if (!seg) {
      // All narrative segments done — go to puzzle
      renderPuzzle();
      return;
    }

    narClickLocked = true;

    if (seg.type === 'cg') {
      // Show CG overlay
      showCg(state.chapterIdx, function () {
        state.segIdx += 1;
        saveState();
        advanceNarrative();
      });
      return;
    }

    if (seg.type === 'choice') {
      renderChoice(body, seg, ch);
      return;
    }

    // Narrative text segment
    var div = document.createElement('div');
    var cls = 'seg';
    if (seg.bleeding) cls += ' bleeding';
    else if (seg.dim) cls += ' dim';
    else if (seg.broken) cls += ' broken';
    else if (seg.whisper) cls += ' whisper';
    div.className = cls;
    div.textContent = seg.text;
    div.style.animationDelay = '0ms';
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;

    // Remove old continue prompt
    var old = body.querySelector('.seg-continue');
    if (old) old.remove();

    // Add continue prompt
    var cont = document.createElement('div');
    cont.className = 'seg-continue';
    cont.textContent = '——点击继续——';
    body.appendChild(cont);

    setTimeout(function () {
      narClickLocked = false;
      body.addEventListener('click', onNarClick);
      cont.addEventListener('click', onNarClick);
    }, 300);
  }

  function onNarClick() {
    if (narClickLocked) return;
    var body = el('nar-body');
    if (!body) return;
    body.removeEventListener('click', onNarClick);
    var cont = body.querySelector('.seg-continue');
    if (cont) cont.remove();
    state.segIdx += 1;
    saveState();
    advanceNarrative();
  }

  /* Build flat segment list, inserting choice follow_texts as needed */
  function getEffectiveSegments(ch, chIdx) {
    var result = [];
    ch.segments.forEach(function (seg, i) {
      if (seg.type === 'choice') {
        // Add the choice prompt
        result.push({ _origIdx: i, type: 'choice', text: seg.text, options: seg.options, _key: chIdx + '_' + i });
        // If user already chose, add follow_text as narrative
        var chosen = state.choicePaths[chIdx + '_' + i];
        if (chosen) {
          var opt = seg.options.find(function (o) { return o.id === chosen; });
          if (opt) {
            result.push({
              type: 'text',
              text: opt.follow,
              dim: opt.dim,
              bleeding: opt.bleeding,
              broken: opt.broken,
              _follow: true
            });
          }
        }
      } else {
        result.push(seg);
      }
    });
    return result;
  }

  function renderChoice(body, seg, ch) {
    // Remove continue prompt
    var cont = body.querySelector('.seg-continue');
    if (cont) cont.remove();

    var promptDiv = document.createElement('div');
    promptDiv.className = 'seg';
    promptDiv.textContent = seg.text;
    body.appendChild(promptDiv);

    var choiceWrap = document.createElement('div');
    choiceWrap.className = 'choice-wrap';
    seg.options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = opt.text;
      btn.addEventListener('click', function () {
        track('button_click', { buttonName: 'choice_select', optionId: opt.id, chapterIdx: state.chapterIdx, page: 'narrative' });
        // Record choice
        state.choicePaths[seg._key] = opt.id;
        saveState();
        // Disable all buttons
        choiceWrap.querySelectorAll('.choice-btn').forEach(function (b) {
          b.disabled = true;
          if (b !== btn) b.style.opacity = '0.25';
        });
        btn.classList.add('chosen');
        // Show follow text after short delay
        setTimeout(function () {
          var follow = document.createElement('div');
          var cls = 'seg';
          if (opt.dim) cls += ' dim';
          if (opt.bleeding) cls += ' bleeding';
          if (opt.broken) cls += ' broken';
          follow.className = cls;
          follow.textContent = opt.follow;
          body.appendChild(follow);
          body.scrollTop = body.scrollHeight;

          // Continue prompt
          var cont2 = document.createElement('div');
          cont2.className = 'seg-continue';
          cont2.textContent = '——点击继续——';
          body.appendChild(cont2);

          state.segIdx += 1;
          saveState();
          narClickLocked = false;
          body.addEventListener('click', onNarClick);
        }, 700);
      });
      choiceWrap.appendChild(btn);
    });
    body.appendChild(choiceWrap);
    body.scrollTop = body.scrollHeight;
    narClickLocked = false;
  }

  /* ============================================================
     CG overlay
     ============================================================ */
  function showCg(chIdx, onClose) {
    var ch = global.STARCLIPSE_CHAPTERS[chIdx];
    var overlay = document.createElement('div');
    overlay.className = 'cg-overlay';
    overlay.id = 'sc-cg-overlay';
    overlay.innerHTML =
      '<div class="cg-wrap">' +
        '<div class="cg-img-frame loading" id="cg-frame">' +
          '<img id="cg-img" alt="Chapter illustration" />' +
        '</div>' +
        '<div class="cg-caption">' + esc(ch.cgCaption) + '</div>' +
        '<div class="cg-continue" id="cg-cont">——点击继续——</div>' +
      '</div>';
    document.body.appendChild(overlay);

    requestAnimationFrame(function () {
      requestAnimationFrame(function () { overlay.classList.add('on'); });
    });

    track('cg_display', { chapterIdx: chIdx });

    var frame = document.getElementById('cg-frame');
    var img = document.getElementById('cg-img');
    var cont = document.getElementById('cg-cont');
    var closed = false;

    function closeCg() {
      if (closed) return;
      closed = true;
      overlay.classList.remove('on');
      setTimeout(function () { overlay.remove(); if (onClose) onClose(); }, 700);
    }

    cont.addEventListener('click', closeCg);

    var cgKey = 'cg_ch' + chIdx;
    var cached = getCachedImg(cgKey);
    if (cached) {
      frame.classList.remove('loading');
      img.src = cached;
      setTimeout(function () { img.classList.add('revealed'); }, 200);
    } else {
      generateImage(cgKey, ch.cgPrompt, function (url) {
        if (url && frame.isConnected) {
          frame.classList.remove('loading');
          img.src = url;
          setTimeout(function () { img.classList.add('revealed'); }, 200);
        }
      });
    }
  }

  /* ============================================================
     Page: PUZZLE
     ============================================================ */
  function renderPuzzle() {
    state.page = 'puzzle';
    var ch = global.STARCLIPSE_CHAPTERS[state.chapterIdx];
    if (!ch) { renderHub(); return; }
    var puz = ch.puzzle;
    track('page_view', { page: 'puzzle', chapterIdx: state.chapterIdx, puzzleType: puz.type });
    setChapterTint(state.chapterIdx);

    setHtml(
      '<div class="puzzle-screen">' +
        '<div class="puzzle-header">' +
          '<h2 class="puzzle-title">' + esc(puz.title) + '</h2>' +
          '<p class="puzzle-sub">' + esc(puz.sub) + '</p>' +
        '</div>' +
        '<div class="puzzle-body" id="puz-body"></div>' +
        '<div class="puzzle-status" id="puz-status"></div>' +
        '<div class="puzzle-actions">' +
          '<button class="h-btn ghost" id="btn-puz-back">◂ 返回目录</button>' +
        '</div>' +
      '</div>'
    );

    document.getElementById('btn-puz-back').addEventListener('click', function () {
      track('button_click', { buttonName: 'puzzle_back', page: 'puzzle' });
      renderHub();
    });

    var builder = global.STARCLIPSE_PUZZLES && global.STARCLIPSE_PUZZLES[puz.type];
    if (!builder) { el('puz-status').textContent = '解密模块未加载'; return; }

    builder(
      el('puz-body'),
      puz,
      function onPuzzleSuccess() {
        track('puzzle_complete', { chapterIdx: state.chapterIdx, puzzleType: puz.type });
        el('puz-status').textContent = puz.success;
        el('puz-status').className = 'puzzle-status ok';
        // Mark chapter complete
        var idx = state.chapterIdx;
        if (state.completed.indexOf(idx) < 0) state.completed.push(idx);
        saveState();
        // Last chapter → ending
        setTimeout(function () {
          if (idx >= global.STARCLIPSE_CHAPTERS.length - 1) {
            renderEnding();
          } else {
            renderHub();
          }
        }, 1800);
      },
      function onStatus(msg, type) {
        var st = el('puz-status');
        if (!st) return;
        st.textContent = msg;
        st.className = 'puzzle-status' + (type ? ' ' + type : '');
        if (type === 'err') {
          track('puzzle_attempt_fail', { chapterIdx: state.chapterIdx, puzzleType: puz.type });
        }
      }
    );
  }

  /* ============================================================
     Page: ENDING
     ============================================================ */
  function renderEnding() {
    state.page = 'ending';
    hideBgImage();
    var tint = document.getElementById('sc-tint');
    if (tint) tint.className = 'chapter-tint c6';
    track('page_view', { page: 'ending' });
    saveState();

    var end = global.STARCLIPSE_ENDING;
    var bodyHtml = end.body.map(function (p) {
      return '<p class="seg" style="margin-bottom:22px">' + esc(p) + '</p>';
    }).join('');

    setHtml(
      '<div class="ending-screen">' +
        '<div class="ending-stack">' +
          '<div class="ending-cg" id="ending-cg-frame">' +
            '<img id="ending-cg-img" alt="Ending illustration" />' +
          '</div>' +
          '<h2 class="ending-title">— ' + esc(end.title) + ' —</h2>' +
          '<div class="ending-body">' + bodyHtml + '</div>' +
          '<div class="ending-closer">' + esc(end.closer) + '</div>' +
          '<div class="ending-actions">' +
            '<button class="h-btn" id="btn-end-hub">返回目录</button>' +
            '<button class="h-btn ghost" id="btn-end-share" data-share-trigger="true" data-runtime-share-ignore="true">◈ 分享</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    document.getElementById('btn-end-hub').addEventListener('click', function () {
      track('button_click', { buttonName: 'ending_to_hub', page: 'ending' });
      renderHub();
    });
    document.getElementById('btn-end-share').addEventListener('click', function () {
      track('button_click', { buttonName: 'share_open', page: 'ending' });
      openShare();
    });

    var frame = el('ending-cg-frame');
    var img = el('ending-cg-img');
    var cgKey = 'cg_ending';
    var cached = getCachedImg(cgKey);
    function revealEndingCg(url) {
      if (!url || !frame || !frame.isConnected) return;
      img.src = url;
      setTimeout(function () { img.classList.add('revealed'); }, 400);
    }
    if (cached) {
      revealEndingCg(cached);
    } else {
      generateImage(cgKey, end.cgPrompt, function (url) {
        if (url) revealEndingCg(url);
      });
    }
  }

  /* ============================================================
     Share
     ============================================================ */
  var shareInstance = null;

  function buildShareCard(context, _unused, helpers) {
    var theme = context.meta.theme;
    var root = helpers.createPosterRoot(context, {
      width: 780,
      padding: 32,
      radius: 20,
      styles: {
        background: theme.background,
        color: theme.textColor,
        border: '1px solid ' + theme.borderColor,
        display: 'grid',
        gap: '18px'
      }
    });

    var hero = helpers.cloneNodeForShare('[data-share-fragment="hero"]', {
      keepSize: false,
      styles: { width: '100%', maxWidth: '100%', margin: '0' }
    });
    if (hero) root.appendChild(hero);

    var sumWrap = helpers.createElement('div');
    helpers.setStyles(sumWrap, {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: '10px'
    });
    (context.summaryItems || []).forEach(function (item) {
      var cell = helpers.createElement('div');
      helpers.setStyles(cell, {
        background: theme.surfaceColor,
        border: '1px solid ' + theme.borderColor,
        borderRadius: '6px',
        padding: '12px',
        textAlign: 'center'
      });
      var val = helpers.createElement('div', '', item.value);
      helpers.setStyles(val, {
        fontSize: '22px',
        fontWeight: '700',
        color: item.emphasis ? theme.accentColor : theme.textColor,
        fontFamily: 'serif',
        letterSpacing: '.14em'
      });
      var lbl = helpers.createElement('div', '', item.label);
      helpers.setStyles(lbl, {
        fontSize: '11px',
        color: theme.mutedTextColor,
        marginTop: '4px',
        letterSpacing: '.22em'
      });
      cell.appendChild(val);
      cell.appendChild(lbl);
      sumWrap.appendChild(cell);
    });
    root.appendChild(sumWrap);

    return helpers.createQRCodeImage(context).then(function (qrUrl) {
      if (qrUrl) {
        var qrPanel = helpers.createElement('div');
        helpers.setStyles(qrPanel, {
          padding: '16px', borderRadius: '12px',
          background: theme.surfaceColor,
          border: '1px solid ' + theme.borderColor,
          display: 'grid', gap: '10px', justifyItems: 'center'
        });
        qrPanel.appendChild(helpers.createElement('div', '', context.meta.qrTitle));
        var qrImg = helpers.createElement('img');
        qrImg.src = qrUrl;
        helpers.setStyles(qrImg, { width: '160px', height: '160px', display: 'block' });
        qrPanel.appendChild(qrImg);
        qrPanel.appendChild(helpers.createElement('div', '', context.meta.qrCaption));
        root.appendChild(qrPanel);
      }
      return root;
    });
  }

  function initShare() {
    if (!global.RuntimeShare) return;
    shareInstance = new global.RuntimeShare({
      modal: {
        panelMaxWidth: '900px',
        previewMaxWidth: '620px',
        previewMaxHeight: '72vh',
        portraitPreviewMaxWidth: '380px',
        portraitPreviewMaxHeight: '78vh'
      },
      card: {
        background: 'linear-gradient(180deg, #0d0810 0%, #060408 100%)',
        accentColor: '#c99a5b',
        borderColor: 'rgba(180, 100, 50, 0.22)',
        textColor: '#c8c0b0',
        mutedTextColor: 'rgba(180,170,150,0.72)',
        surfaceColor: 'rgba(12,8,14,0.82)',
        portraitWidth: 780,
        portraitPadding: 32,
        portraitRadius: 20,
        showLink: false
      },
      qr: {
        enabled: true,
        size: 180,
        background: '#e8d8b4',
        colorDark: '#0a0608',
        colorLight: '#e8d8b4'
      },
      renderers: { card: buildShareCard }
    });
  }

  function openShare() {
    if (!shareInstance) { initShare(); }
    if (!shareInstance) { toast('分享功能暂时不可用'); return; }
    var chapters = global.STARCLIPSE_CHAPTERS;
    var progress = state.completed.length;
    var total = chapters.length;
    var chName = state.chapterIdx < chapters.length
      ? chapters[state.chapterIdx].title : '结局';

    shareInstance.open({
      pageTitle: '星蚀之书',
      pageUrl: global.location.href,
      layout: 'portrait',
      qrPath: '/',
      shareTitle: '星蚀之书',
      shareSubtitle: '宇宙恐怖叙事游戏 · 第一人称占星师视角',
      shareDescription: '我已读至"' + esc(chName) + '"，理解了一些本不该理解的事。',
      shareBadge: progress + ' / ' + total + ' 章',
      copyText: '《星蚀之书》——当你读懂星盘，星盘也在读懂你。扫码进入宇宙恐怖叙事游戏。当前进度：' + progress + '/' + total + ' 章。',
      summaryItems: [
        { label: '已完成章节', value: String(progress) + '/' + String(total), emphasis: true },
        { label: '当前章节', value: chName, emphasis: false },
        { label: '类型', value: '宇宙恐怖', emphasis: false }
      ],
      fileName: 'starclipse-share',
      imageType: 'image/jpeg',
      meta: {
        qrTitle: '扫码体验《星蚀之书》',
        qrCaption: '宇宙恐怖叙事 · 6 章节 · 占星学解谜',
        theme: {
          background: 'linear-gradient(180deg, #0d0810 0%, #060408 100%)',
          textColor: '#c8c0b0',
          mutedTextColor: 'rgba(180,170,150,0.72)',
          accentColor: '#c99a5b',
          surfaceColor: 'rgba(12,8,14,0.82)',
          borderColor: 'rgba(180,100,50,0.22)'
        }
      }
    }).catch(function (err) {
      console.error('share error', err);
      toast('分享遇到问题，请稍后重试');
    });
    track('share_open', { progress: progress, page: state.page });
  }

  /* ============================================================
     Init
     ============================================================ */
  function init() {
    initAnalytics();
    api = global.runtimeApiClient;
    ensureBgLayer();
    initShare();

    // Kick off bootstrap immediately
    try {
      if (api) api.bootstrap().catch(function () {});
    } catch (_) {}

    renderTitle();
  }

  // Wait for DOM + SDK
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 0);
  }

})(window);
