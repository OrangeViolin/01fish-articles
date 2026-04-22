/* 《经络异闻》main app logic */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'jingluoyiwen_v1';
  var IMAGE_KEY_PREFIX = 'jly_img_';

  // ---------- util ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function track(name, data) {
    try { if (global.AppInsight && global.AppInsight.trackEvent) global.AppInsight.trackEvent(name, data || {}); } catch(_) {}
  }
  function logError(ctx, err) {
    try { console.error('[' + ctx + ']', err); } catch(_) {}
  }
  function showToast(msg, isError) {
    var prev = document.querySelector('.app-toast');
    if (prev) prev.remove();
    var t = document.createElement('div');
    t.className = 'app-toast' + (isError ? ' error' : '');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function(){ if (t.parentNode) t.parentNode.removeChild(t); }, 3600);
  }

  // ---------- state ----------
  function defaultState() {
    return {
      highestUnlocked: 1,
      completed: [],
      lastChapterVisited: 1,
      finished: false,
      startedAt: Date.now()
    };
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      if (!parsed.completed) parsed.completed = [];
      if (!parsed.highestUnlocked) parsed.highestUnlocked = 1;
      return parsed;
    } catch(e) { logError('loadState', e); return null; }
  }
  function saveState(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch(e) { logError('saveState', e); }
  }
  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch(_) {}
  }

  // ---------- image cache (URL or dataURL; in-memory + localStorage best-effort) ----------
  var memImgCache = {};
  function getCachedImage(key) {
    if (memImgCache[key]) return memImgCache[key];
    try {
      var v = localStorage.getItem(IMAGE_KEY_PREFIX + key);
      if (v) memImgCache[key] = v;
      return v;
    } catch(_) { return null; }
  }
  function setCachedImage(key, url) {
    memImgCache[key] = url;
    try {
      localStorage.setItem(IMAGE_KEY_PREFIX + key, url);
    } catch(e) {
      // quota or dataURL too big — fall back to in-memory only
      logError('setCachedImage quota (mem-only)', e);
      try { localStorage.removeItem(IMAGE_KEY_PREFIX + key); } catch(_) {}
    }
  }
  // Generate (or reuse) image via runtime API
  function generateImage(key, prompt, size) {
    var cached = getCachedImage(key);
    if (cached) return Promise.resolve(cached);
    if (!global.runtimeApiClient) return Promise.reject(new Error('runtimeApi 未就绪'));
    track('image_generate_start', { key: key });
    return global.runtimeApiClient.imageGenerate(prompt, { size: size || '1024x1024' }, 300000)
      .then(function(result){
        var item = result && result.images && result.images[0];
        if (!item || !item.url) throw new Error('no image returned');
        return item.url; // URL or data URL; cache as-is
      })
      .then(function(url){
        setCachedImage(key, url);
        track('image_generate_success', { key: key });
        return url;
      })
      .catch(function(err){
        track('image_generate_failure', { key: key, reason: String(err && err.message || err) });
        throw err;
      });
  }

  // ---------- background ----------
  function applyBackground(url, moodColor) {
    var layer = document.getElementById('bg-layer');
    var overlay = document.getElementById('bg-overlay');
    if (layer) layer.style.backgroundImage = 'url("' + url + '")';
    if (overlay && moodColor) {
      overlay.style.background = 'radial-gradient(ellipse at center, ' + moodColor + ' 0%, rgba(5,3,3,0.95) 85%)';
    }
  }
  function ensureBackground(chapterMoodColor) {
    var key = 'bg_main';
    var cached = getCachedImage(key);
    if (cached) { applyBackground(cached, chapterMoodColor); return Promise.resolve(cached); }
    return generateImage(key, global.GAME_DATA.BACKGROUND_PROMPT, '1024x1024')
      .then(function(url){ applyBackground(url, chapterMoodColor); return url; })
      .catch(function(err){
        logError('ensureBackground', err);
        return null;
      });
  }

  // ---------- routing / rendering ----------
  var state = loadState() || defaultState();
  var appRoot;
  var currentChapterIdx = null;
  var currentSegmentIdx = 0;
  var dynamicSegments = null; // merged after a choice

  function render(html) {
    appRoot.innerHTML = html;
  }
  function bind(sel, ev, fn) {
    var el = $(sel);
    if (el) el.addEventListener(ev, fn);
  }

  // ---------- screens ----------
  function showTitle() {
    track('screen_view', { page: '/title' });
    applyBackground(getCachedImage('bg_main') || '', 'rgba(10, 5, 5, 0.75)');
    var hasSave = !!loadState();
    render([
      '<div class="h-screen-wrap title-screen fade-in">',
      '  <div class="title-sub">基 于《黄 帝 内 经》</div>',
      '  <h1 class="title-main flicker">经络异闻</h1>',
      '  <div class="title-source">— 第 一 人 称 恐 怖 叙 事 —</div>',
      '  <div class="title-buttons">',
      '    <button id="btn-start" class="btn-horror">开 始</button>',
      (hasSave ? '    <button id="btn-continue" class="btn-horror ghost">继 续</button>' : ''),
      '    <button id="btn-info" class="btn-horror ghost btn-small">关 于</button>',
      '  </div>',
      '</div>'
    ].join('\n'));

    // Start background generation lazily (non-blocking)
    ensureBackground('rgba(10, 5, 5, 0.75)');

    bind('#btn-start', 'click', function(){
      track('button_click', { buttonName: 'start', page: '/title' });
      showWarningModal();
    });
    if (hasSave) {
      bind('#btn-continue', 'click', function(){
        track('button_click', { buttonName: 'continue', page: '/title' });
        var s = loadState() || defaultState();
        state = s;
        showChapterHome();
      });
    }
    bind('#btn-info', 'click', function(){
      showAboutModal();
    });
  }

  function showAboutModal() {
    var html = [
      '<div class="app-modal-back" id="info-back">',
      '  <div class="app-modal-box">',
      '    <h2 class="app-modal-title" style="animation:none;">关 于 本 作</h2>',
      '    <div class="app-modal-body" style="text-align:left;">',
      '      《经络异闻》是一部以《黄帝内经》为素材的第一人称恐怖叙事游戏。<br><br>',
      '      6 章 + 章末 6 种不同解密 + AI 生成 CG。共 1 个固定结局。<br><br>',
      '      <span class="warn-line">玩家即主角，请在夜晚关灯游玩获得最佳体验。</span>',
      '    </div>',
      '    <div class="app-modal-actions">',
      '      <button id="info-close" class="btn-horror btn-small">关 闭</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    document.body.appendChild(wrap.firstChild);
    document.getElementById('info-close').addEventListener('click', function(){
      var m = document.getElementById('info-back'); if (m) m.remove();
    });
  }

  function showWarningModal() {
    track('screen_view', { page: '/warning' });
    var html = [
      '<div class="app-modal-back" id="warn-back">',
      '  <div class="app-modal-box">',
      '    <h2 class="app-modal-title">⚠ 警 告</h2>',
      '    <div class="app-modal-body">',
      '      本 游 戏 包 含 第 一 人 称 身 体 恐 怖 与 宇 宙 恐 怖 内 容，<br>',
      '      描 写 包 括 皮 肤 异 变、经 络 显 影、意 识 同 化 等 情 节。<br>',
      '      可 能 引 起 不 适。<br>',
      '      <span class="warn-line">请 确 认 你 愿 意 承 担 阅 读 后 果。</span>',
      '    </div>',
      '    <div class="app-modal-actions">',
      '      <button id="warn-leave" class="btn-horror ghost btn-small">离 开</button>',
      '      <button id="warn-continue" class="btn-horror danger btn-small">继 续</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    document.body.appendChild(wrap.firstChild);

    document.getElementById('warn-leave').addEventListener('click', function(){
      document.getElementById('warn-back').remove();
      track('button_click', { buttonName: 'warn_leave' });
    });
    document.getElementById('warn-continue').addEventListener('click', function(){
      document.getElementById('warn-back').remove();
      track('button_click', { buttonName: 'warn_continue' });
      // Fresh start: don't reset progress, go to home
      if (!loadState()) {
        state = defaultState();
        saveState(state);
      }
      showChapterHome();
    });
  }

  function showChapterHome() {
    track('screen_view', { page: '/home' });
    var chapters = global.GAME_DATA.CHAPTERS;
    var done = state.completed.length;
    var total = chapters.length;

    var listHtml = chapters.map(function(ch){
      var isDone = state.completed.indexOf(ch.id) >= 0;
      var isCurrent = (!isDone) && ch.id === state.highestUnlocked;
      var isLocked = ch.id > state.highestUnlocked;
      var cls = 'chapter-card' + (isDone ? ' done' : '') + (isCurrent ? ' current' : '') + (isLocked ? ' locked' : '');
      var tag = isDone ? '已 完 成' : isCurrent ? '待 开 启' : '封 印 中';
      return [
        '<div class="' + cls + '" data-ch="' + ch.id + '">',
        '  <div class="chapter-tag">' + tag + '</div>',
        '  <div class="chapter-num">第 ' + ch.id + ' 章</div>',
        '  <div class="chapter-title">' + esc(ch.title) + '</div>',
        '  <div class="chapter-mood">' + esc(ch.mood) + '</div>',
        '</div>'
      ].join('');
    }).join('');

    render([
      '<div class="home-wrap fade-in">',
      '  <div class="home-header">',
      '    <h1>经 络 异 闻</h1>',
      '    <div class="sub">— 章 节 —</div>',
      '    <div class="home-progress">进 度  ' + done + ' / ' + total + '</div>',
      '  </div>',
      '  <div class="chapter-list">' + listHtml + '</div>',
      '  <div class="center" style="margin-top:40px;">',
      '    <button id="btn-reset" class="btn-horror ghost btn-small">重 新 开 始</button>',
      '    <button id="btn-home-title" class="btn-horror ghost btn-small" style="margin-left:10px;">返 回 标 题</button>',
      '  </div>',
      '</div>'
    ].join(''));

    ensureBackground('rgba(10, 5, 5, 0.75)');

    document.querySelectorAll('.chapter-card').forEach(function(card){
      var chId = parseInt(card.getAttribute('data-ch'), 10);
      if (card.classList.contains('locked')) return;
      card.addEventListener('click', function(){
        track('button_click', { buttonName: 'enter_chapter', meta: chId });
        startChapter(chId);
      });
    });
    bind('#btn-reset', 'click', function(){
      if (confirm('确定重新开始？所有进度将被清除，但已生成的图片会保留。')) {
        clearState();
        state = defaultState();
        saveState(state);
        track('button_click', { buttonName: 'reset_progress' });
        showChapterHome();
      }
    });
    bind('#btn-home-title', 'click', showTitle);
  }

  function playChapterTransition(chapter) {
    return new Promise(function(resolve){
      var el = document.createElement('div');
      el.className = 'chapter-transition';
      el.innerHTML = [
        '<div>',
        '  <div class="chapter-transition-num">第  ' + chapter.id + '  章</div>',
        '  <div class="chapter-transition-title">' + esc(chapter.title) + '</div>',
        '</div>'
      ].join('');
      document.body.appendChild(el);
      requestAnimationFrame(function(){ el.classList.add('show'); });
      setTimeout(function(){
        el.classList.remove('show');
        setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); resolve(); }, 900);
      }, 2600);
    });
  }

  function startChapter(chId) {
    var ch = global.GAME_DATA.CHAPTERS.find(function(c){ return c.id === chId; });
    if (!ch) return;
    currentChapterIdx = chId;
    currentSegmentIdx = 0;
    dynamicSegments = ch.segments.slice();
    state.lastChapterVisited = chId;
    saveState(state);
    applyBackground(getCachedImage('bg_main') || '', ch.moodColor);
    playChapterTransition(ch).then(function(){
      renderNarrative();
    });
  }

  function renderNarrative() {
    var ch = global.GAME_DATA.CHAPTERS.find(function(c){ return c.id === currentChapterIdx; });
    if (!ch) return;

    // Build HTML for all segments already "revealed" up to current
    var visibleHtml = '';
    for (var i = 0; i <= currentSegmentIdx && i < dynamicSegments.length; i++) {
      var seg = dynamicSegments[i];
      if (seg.type === 'text') {
        visibleHtml += '<div class="narr-seg fade-in">' + esc(seg.text).replace(/\n/g, '<br>') + '</div>';
      } else if (seg.type === 'cg') {
        visibleHtml += renderCgBlock(ch);
      } else if (seg.type === 'choice' && i === currentSegmentIdx) {
        visibleHtml += renderChoiceBlock(seg, i);
      }
    }

    // Continue prompt only if current segment is text or cg (not choice)
    var last = dynamicSegments[currentSegmentIdx];
    var showContinue = last && last.type !== 'choice';
    var isLast = currentSegmentIdx >= dynamicSegments.length - 1;

    render([
      '<div class="narr-wrap">',
      '  <div class="narr-topbar">',
      '    <span class="ch-hint">第 ' + ch.id + ' 章 · ' + esc(ch.title) + '</span>',
      '    <button id="btn-back-home" class="btn-horror btn-small ghost">章 节 目 录</button>',
      '  </div>',
      '  <div class="narr-body" id="narr-body">' + visibleHtml + '</div>',
      (showContinue ? '  <div id="narr-continue-btn" class="narr-continue">点 击 推 进 ↓</div>' : ''),
      '</div>'
    ].join(''));

    // Scroll to bottom
    var body = $('#narr-body');
    if (body) {
      setTimeout(function(){
        var ch = body.lastElementChild;
        if (ch && ch.scrollIntoView) ch.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }, 200);
    }

    // If current segment is a cg, ensure image loaded
    if (last && last.type === 'cg') {
      loadChapterCg(ch);
    }

    bind('#btn-back-home', 'click', function(){
      showChapterHome();
    });

    if (showContinue) {
      bind('#narr-continue-btn', 'click', function(){
        if (isLast) {
          // chapter narrative done, go to puzzle
          enterPuzzle(ch);
        } else {
          currentSegmentIdx++;
          renderNarrative();
        }
      });
      // Also allow click anywhere (but not on choice buttons)
      document.addEventListener('keydown', keyAdvance);
    }

    // Attach choice handlers
    if (last && last.type === 'choice') {
      var btns = document.querySelectorAll('.narr-choice-btn[data-seg="' + currentSegmentIdx + '"]');
      btns.forEach(function(b){
        b.addEventListener('click', function(){
          if (b.classList.contains('chosen')) return;
          btns.forEach(function(x){ x.disabled = true; });
          b.classList.add('chosen');
          var optIdx = parseInt(b.getAttribute('data-opt'), 10);
          var choice = dynamicSegments[currentSegmentIdx];
          var chosenOpt = choice.options[optIdx];
          // Splice chosen branch segments after this choice
          setTimeout(function(){
            var branchSegs = (chosenOpt.nextSegments || []).slice();
            // Remove current choice (it's done), insert branch, then continue with remaining
            var remaining = dynamicSegments.slice(currentSegmentIdx + 1);
            dynamicSegments = dynamicSegments.slice(0, currentSegmentIdx).concat(branchSegs).concat(remaining);
            // currentSegmentIdx already points to first new branch segment after splice
            track('choice_made', { chapter: ch.id, choiceIdx: currentSegmentIdx, optionIdx: optIdx });
            renderNarrative();
          }, 750);
        });
      });
    }
  }

  function keyAdvance(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      var btn = $('#narr-continue-btn');
      if (btn) {
        e.preventDefault();
        btn.click();
      }
    }
  }

  function renderChoiceBlock(seg, segIdx) {
    var html = '<div class="narr-choice-prompt fade-in">' + esc(seg.prompt) + '</div>';
    html += '<div class="narr-choices">';
    seg.options.forEach(function(opt, i){
      html += '<button class="narr-choice-btn fade-in" data-seg="' + segIdx + '" data-opt="' + i + '">' +
              esc(opt.text) + '</button>';
    });
    html += '</div>';
    return html;
  }

  function renderCgBlock(chapter) {
    var cached = getCachedImage('cg_' + chapter.id);
    if (cached) {
      return [
        '<div class="cg-wrap fade-in">',
        '  <img class="cg-img" src="' + cached + '" alt="章节CG">',
        '  <div class="cg-caption">' + esc(chapter.cgCaption || '') + '</div>',
        '</div>'
      ].join('');
    }
    return [
      '<div class="cg-wrap" id="cg-wrap-' + chapter.id + '">',
      '  <div class="cg-loading" id="cg-loading-' + chapter.id + '">AI 正 在 绘 制 恐 惧 …</div>',
      '</div>'
    ].join('');
  }

  function loadChapterCg(chapter) {
    if (getCachedImage('cg_' + chapter.id)) return;
    var container = document.getElementById('cg-wrap-' + chapter.id);
    if (!container) return;
    generateImage('cg_' + chapter.id, chapter.cgPrompt, '1024x1024')
      .then(function(url){
        container.innerHTML = [
          '<img class="cg-img slow-fade" src="' + url + '" alt="章节CG">',
          '<div class="cg-caption">' + esc(chapter.cgCaption || '') + '</div>'
        ].join('');
      })
      .catch(function(err){
        logError('loadChapterCg', err);
        container.innerHTML = [
          '<div class="cg-error">图 像 召 唤 失 败: ' + esc(err.message || '未知错误') + '<br>',
          '  <button class="btn-horror btn-small" id="cg-retry-' + chapter.id + '">重 试</button>',
          '</div>'
        ].join('');
        var btn = document.getElementById('cg-retry-' + chapter.id);
        if (btn) btn.addEventListener('click', function(){
          container.innerHTML = '<div class="cg-loading">重 试 中 …</div>';
          loadChapterCg(chapter);
        });
      });
  }

  function enterPuzzle(chapter) {
    document.removeEventListener('keydown', keyAdvance);
    if (!global.Puzzles || !global.Puzzles.render) {
      showToast('解 密 模 块 未 加 载', true);
      return;
    }
    render([
      '<div class="puzzle-wrap">',
      '  <div class="puzzle-title">第 ' + chapter.id + ' 章 · 解  密</div>',
      '  <div class="puzzle-intro">' + esc(chapter.puzzleText).replace(/\n/g,'<br>') + '</div>',
      '  <div id="puzzle-slot"></div>',
      '  <div class="puzzle-actions">',
      '    <button id="btn-puzzle-back" class="btn-horror ghost btn-small">返 回 上 章</button>',
      '  </div>',
      '</div>'
    ].join(''));

    bind('#btn-puzzle-back', 'click', function(){
      currentSegmentIdx = Math.max(0, currentSegmentIdx - 1);
      renderNarrative();
    });

    global.Puzzles.render(chapter.puzzle, document.getElementById('puzzle-slot'), {
      chapterId: chapter.id,
      onComplete: function(){
        track('puzzle_solved', { chapter: chapter.id, type: chapter.puzzle.type });
        if (state.completed.indexOf(chapter.id) < 0) state.completed.push(chapter.id);
        if (chapter.id === state.highestUnlocked && chapter.id < global.GAME_DATA.CHAPTERS.length) {
          state.highestUnlocked = chapter.id + 1;
        }
        saveState(state);
        setTimeout(function(){
          if (chapter.id === global.GAME_DATA.CHAPTERS.length) {
            state.finished = true;
            saveState(state);
            showEnding();
          } else {
            showChapterHome();
          }
        }, 1400);
      }
    });
  }

  function showEnding() {
    track('screen_view', { page: '/ending' });
    var ending = global.GAME_DATA.ENDING;
    var cached = getCachedImage('cg_ending');

    render([
      '<div class="ending-wrap">',
      '  <div class="ending-cg" id="ending-cg-slot">',
      (cached ?
        '<img class="cg-img" src="' + cached + '" alt="结局CG">' :
        '<div class="cg-loading">最 后 的 图 景 正 在 显 形 …</div>'
      ),
      '  </div>',
      '  <h1 class="ending-title">' + esc(ending.title) + '</h1>',
      '  <div class="ending-subtitle">' + esc(ending.subtitle) + '</div>',
      ending.text.map(function(p){ return '<p class="ending-para">' + esc(p) + '</p>'; }).join(''),
      '  <div class="ending-actions">',
      '    <button id="btn-share-ending" class="btn-horror">分 享 结 局</button>',
      '    <button id="btn-restart" class="btn-horror ghost">再 读 一 次</button>',
      '  </div>',
      '</div>'
    ].join(''));

    if (!cached) {
      generateImage('cg_ending', ending.cgPrompt, '1024x1024')
        .then(function(url){
          var slot = document.getElementById('ending-cg-slot');
          if (slot) slot.innerHTML = '<img class="cg-img slow-fade" src="' + url + '" alt="结局CG">';
        })
        .catch(function(err){
          var slot = document.getElementById('ending-cg-slot');
          if (slot) slot.innerHTML = '<div class="cg-error">图 像 召 唤 失 败</div>';
          logError('ending cg', err);
        });
    }

    bind('#btn-restart', 'click', function(){
      if (confirm('再读一次会清空当前进度（但保留生成的图片），是否继续？')) {
        clearState();
        state = defaultState();
        saveState(state);
        showChapterHome();
      }
    });
    bind('#btn-share-ending', 'click', function(){
      track('button_click', { buttonName: 'share_ending' });
      if (global.ShareController && global.ShareController.open) {
        global.ShareController.open();
      }
    });
  }

  // ---------- initial bootstrap ----------
  function initBgLayers() {
    var layer = document.createElement('div');
    layer.className = 'bg-layer';
    layer.id = 'bg-layer';
    var overlay = document.createElement('div');
    overlay.className = 'bg-overlay';
    overlay.id = 'bg-overlay';
    var pulse = document.createElement('div');
    pulse.className = 'bg-pulse';
    document.body.insertBefore(pulse, document.body.firstChild);
    document.body.insertBefore(overlay, document.body.firstChild);
    document.body.insertBefore(layer, document.body.firstChild);
  }

  function initShareFab() {
    var fab = document.createElement('button');
    fab.className = 'share-fab';
    fab.id = 'btn-share';
    fab.setAttribute('data-runtime-share-ignore', 'true');
    fab.textContent = '☰ 分 享';
    document.body.appendChild(fab);
    fab.addEventListener('click', function(){
      track('button_click', { buttonName: 'share_fab' });
      if (global.ShareController && global.ShareController.open) global.ShareController.open();
    });
  }

  function boot() {
    appRoot = document.getElementById('app');
    if (!appRoot) {
      appRoot = document.createElement('div');
      appRoot.id = 'app';
      document.body.appendChild(appRoot);
    }
    initBgLayers();
    initShareFab();

    // Bootstrap runtime
    if (global.runtimeApiClient && global.runtimeApiClient.bootstrap) {
      global.runtimeApiClient.bootstrap().catch(function(err){
        logError('bootstrap', err);
        showToast('会 话 建 立 失 败，部分 AI 能力 不 可 用。', true);
      });
    }

    // init share controller once
    if (global.ShareController && global.ShareController.init) {
      global.ShareController.init(function getShareContext(){
        return {
          state: state,
          stateGet: loadState,
          getChapter: function(id){ return global.GAME_DATA.CHAPTERS.find(function(c){return c.id===id;}); }
        };
      });
    }

    showTitle();
  }

  // expose a tiny helper for share to read progress
  global.JLYGame = {
    getState: function(){ return state; },
    getCompleted: function(){ return state.completed.length; },
    isFinished: function(){ return !!state.finished; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
