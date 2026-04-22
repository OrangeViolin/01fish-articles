/* Puzzle implementations for 《经络异闻》 */
(function (global) {
  'use strict';

  function esc(s){
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function showStatus(container, text, kind) {
    var s = container.querySelector('.puzzle-status');
    if (!s) return;
    s.textContent = text;
    s.className = 'puzzle-status' + (kind ? ' ' + kind : '');
  }
  function commonScaffold(title, hint) {
    return [
      '<div class="puzzle-stage">',
      '  <div class="puzzle-title">' + esc(title) + '</div>',
      '  <div id="p-body"></div>',
      '  <div class="puzzle-status"></div>',
      (hint ? '  <div class="puzzle-hint">' + esc(hint) + '</div>' : ''),
      '</div>'
    ].join('');
  }

  // ---------------- Puzzle 1: Jigsaw ----------------
  // 6 pieces in a 3x2 grid, shuffled initial positions, drag to correct slot.
  function renderJigsaw(target, ctx) {
    target.innerHTML = commonScaffold('残  页', '拖拽碎片到正确的位置，拼出那张残破的经络图。');
    var body = target.querySelector('#p-body');
    var board = document.createElement('div');
    board.className = 'jig-board';
    body.appendChild(board);

    var COLS = 3, ROWS = 2;
    var labels = ['心  脉','肺  脉','肝  脉','脾  脉','肾  脉','督  脉'];
    var layoutReady = false;

    function layoutBoard() {
      var bw = board.clientWidth;
      var bh = board.clientHeight;
      if (bh < 100) { bh = bw * 2 / 3; board.style.height = bh + 'px'; }
      var pw = bw / COLS;
      var ph = bh / ROWS;
      // Remove existing
      board.innerHTML = '';
      // slots
      var slots = [];
      for (var i = 0; i < 6; i++) {
        var slot = document.createElement('div');
        slot.className = 'jig-slot';
        slot.dataset.idx = i;
        var col = i % COLS, row = Math.floor(i / COLS);
        slot.style.left = (col * pw) + 'px';
        slot.style.top = (row * ph) + 'px';
        slot.style.width = pw + 'px';
        slot.style.height = ph + 'px';
        board.appendChild(slot);
        slots.push(slot);
      }
      // pieces in shuffled initial positions (from bottom - scatter around)
      var order = [0,1,2,3,4,5].sort(function(){return Math.random()-0.5;});
      order.forEach(function(correctIdx, shuffledIdx){
        var piece = document.createElement('div');
        piece.className = 'jig-piece';
        piece.dataset.correct = correctIdx;
        // shuffled initial slot
        var col = shuffledIdx % COLS, row = Math.floor(shuffledIdx / COLS);
        piece.style.left = (col * pw + 2) + 'px';
        piece.style.top = (row * ph + 2) + 'px';
        piece.style.width = (pw - 4) + 'px';
        piece.style.height = (ph - 4) + 'px';
        // render label
        var label = document.createElement('div');
        label.className = 'p-label';
        label.textContent = labels[correctIdx];
        // add subtle decorative stroke
        var rotDeg = ((correctIdx * 37) % 14) - 7;
        piece.style.transform = 'rotate(' + rotDeg + 'deg)';
        piece.appendChild(label);
        board.appendChild(piece);
        makeDraggable(piece, board, pw, ph);
      });
      layoutReady = true;
    }

    function makeDraggable(piece, container, pw, ph) {
      var dragging = false, startX, startY, offX, offY;
      function onStart(e) {
        if (piece.classList.contains('locked')) return;
        e.preventDefault();
        var pt = e.touches ? e.touches[0] : e;
        var rect = piece.getBoundingClientRect();
        var crect = container.getBoundingClientRect();
        offX = pt.clientX - rect.left;
        offY = pt.clientY - rect.top;
        dragging = true;
        piece.style.transition = 'none';
        piece.style.zIndex = '10';
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onEnd);
        document.addEventListener('touchmove', onMove, { passive:false });
        document.addEventListener('touchend', onEnd);
      }
      function onMove(e) {
        if (!dragging) return;
        e.preventDefault();
        var pt = e.touches ? e.touches[0] : e;
        var crect = container.getBoundingClientRect();
        var nx = pt.clientX - crect.left - offX;
        var ny = pt.clientY - crect.top - offY;
        nx = Math.max(0, Math.min(crect.width - pw, nx));
        ny = Math.max(0, Math.min(crect.height - ph, ny));
        piece.style.left = nx + 'px';
        piece.style.top = ny + 'px';
      }
      function onEnd() {
        if (!dragging) return;
        dragging = false;
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onEnd);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend', onEnd);
        // snap to nearest slot
        var cx = parseFloat(piece.style.left) + pw/2;
        var cy = parseFloat(piece.style.top) + ph/2;
        var col = Math.round((cx - pw/2) / pw);
        var row = Math.round((cy - ph/2) / ph);
        col = Math.max(0, Math.min(COLS-1, col));
        row = Math.max(0, Math.min(ROWS-1, row));
        var slotIdx = row * COLS + col;
        piece.style.left = (col * pw + 2) + 'px';
        piece.style.top = (row * ph + 2) + 'px';
        piece.dataset.slot = slotIdx;
        checkPieceLock(piece, slotIdx);
        checkComplete();
      }
      piece.addEventListener('mousedown', onStart);
      piece.addEventListener('touchstart', onStart, { passive:false });
    }

    function checkPieceLock(piece, slotIdx) {
      if (parseInt(piece.dataset.correct,10) === slotIdx) {
        piece.classList.add('locked');
        piece.style.transform = 'rotate(0deg)';
      } else {
        piece.classList.remove('locked');
      }
    }
    function checkComplete() {
      var pieces = board.querySelectorAll('.jig-piece');
      var allLocked = true;
      pieces.forEach(function(p){ if (!p.classList.contains('locked')) allLocked = false; });
      if (allLocked) {
        showStatus(target, '碎  片  归  位。图  已  成  形 — 那  不  是  健  康  的  经  络  图。', 'success');
        setTimeout(function(){ if (ctx && ctx.onComplete) ctx.onComplete(); }, 1400);
      } else {
        var correctCount = 0;
        pieces.forEach(function(p){ if (p.classList.contains('locked')) correctCount++; });
        showStatus(target, correctCount + ' / 6  已  归  位');
      }
    }

    // delay layout so container has size
    setTimeout(function(){
      if (!board.clientWidth) board.style.width = '100%';
      layoutBoard();
    }, 50);
    // also on resize
    var resizeTimer;
    window.addEventListener('resize', function(){
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function(){
        if (!target.isConnected) return;
        layoutBoard();
      }, 220);
    });
  }

  // ---------------- Puzzle 2: Combination Lock ----------------
  function renderComboLock(target, ctx, cfg) {
    var answer = cfg.answer || '369';
    var hint = cfg.hint || '';
    target.innerHTML = commonScaffold('檀  木  药  箱', hint);
    var body = target.querySelector('#p-body');
    var wrap = document.createElement('div');
    wrap.className = 'lock-wrap';
    body.appendChild(wrap);

    var digits = answer.length;
    var values = [];
    for (var k = 0; k < digits; k++) values.push(0);

    for (var i = 0; i < digits; i++) {
      (function(idx){
        var col = document.createElement('div');
        col.className = 'lock-wheel';
        var up = document.createElement('button');
        up.className = 'lock-btn'; up.textContent = '▲';
        var dig = document.createElement('div');
        dig.className = 'lock-digit';
        dig.textContent = '0';
        var dn = document.createElement('button');
        dn.className = 'lock-btn'; dn.textContent = '▼';
        col.appendChild(up); col.appendChild(dig); col.appendChild(dn);
        wrap.appendChild(col);
        up.addEventListener('click', function(){
          values[idx] = (values[idx] + 1) % 10;
          dig.textContent = String(values[idx]);
          check();
        });
        dn.addEventListener('click', function(){
          values[idx] = (values[idx] + 9) % 10;
          dig.textContent = String(values[idx]);
          check();
        });
      })(i);
    }

    var tryBtn = document.createElement('button');
    tryBtn.className = 'btn-horror btn-small';
    tryBtn.textContent = '试  锁';
    tryBtn.style.marginTop = '18px';
    body.appendChild(document.createElement('br'));
    body.appendChild(tryBtn);
    tryBtn.addEventListener('click', check);

    function check() {
      var entered = values.join('');
      if (entered === answer) {
        showStatus(target, '锁  开  了。箱  中  是  一  包  干  枯  的  药 — 气  味  甘  甜  得  不  对  劲。', 'success');
        setTimeout(function(){ if (ctx && ctx.onComplete) ctx.onComplete(); }, 1400);
      }
    }
  }

  // ---------------- Puzzle 3: Matching (meridians → pathologies) ----------------
  function renderMatching(target, ctx) {
    target.innerHTML = commonScaffold('经  络  辨  名', '点击左侧的一条显影，再点击右侧相应的病名，将它们对应起来。');
    var body = target.querySelector('#p-body');

    var pairs = [
      { left: '赤  脉  如  缕（胸前）', right: '心  火  炽  盛' },
      { left: '青  脉  蜿  蜒（臂内）', right: '肝  郁  化  热' },
      { left: '黄  脉  晕  散（腹中）', right: '脾  湿  内  蕴' },
      { left: '白  脉  细  冷（肩上）', right: '肺  阴  耗  伤' },
      { left: '黑  脉  深  沉（腰背）', right: '肾  水  衰  败' }
    ];

    // shuffle right column
    var rightShuffled = pairs.map(function(p,i){return {txt:p.right, correctIdx:i};});
    rightShuffled.sort(function(){ return Math.random() - 0.5; });

    var html = '<div class="match-wrap">';
    html += '<div class="match-col" id="m-left">';
    pairs.forEach(function(p, i){
      html += '<div class="match-item" data-side="L" data-idx="' + i + '">' + esc(p.left) + '</div>';
    });
    html += '</div>';
    html += '<div class="match-col-mid">— 对 应 —</div>';
    html += '<div class="match-col" id="m-right">';
    rightShuffled.forEach(function(p, j){
      html += '<div class="match-item" data-side="R" data-idx="' + p.correctIdx + '" data-pos="' + j + '">' + esc(p.txt) + '</div>';
    });
    html += '</div>';
    html += '<svg class="match-svg" id="m-svg"></svg>';
    html += '</div>';
    body.innerHTML = html;

    var activeLeft = null;
    var matchedPairs = 0;
    var svg = body.querySelector('#m-svg');
    var matches = []; // { l, r }

    function itemCenterRel(el, wrap) {
      var r = el.getBoundingClientRect();
      var wr = wrap.getBoundingClientRect();
      return { x: r.left - wr.left + r.width, y: r.top - wr.top + r.height/2, w: r.width };
    }
    function drawLines() {
      var wrap = body.querySelector('.match-wrap');
      svg.innerHTML = '';
      matches.forEach(function(m){
        var lR = m.l.getBoundingClientRect();
        var rR = m.r.getBoundingClientRect();
        var wrR = wrap.getBoundingClientRect();
        var x1 = lR.right - wrR.left;
        var y1 = lR.top + lR.height/2 - wrR.top;
        var x2 = rR.left - wrR.left;
        var y2 = rR.top + rR.height/2 - wrR.top;
        var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1); line.setAttribute('y1', y1);
        line.setAttribute('x2', x2); line.setAttribute('y2', y2);
        line.setAttribute('stroke', '#8b0000');
        line.setAttribute('stroke-width', '2');
        line.setAttribute('opacity', '0.8');
        svg.appendChild(line);
      });
    }

    body.addEventListener('click', function(e){
      var t = e.target.closest('.match-item');
      if (!t || t.classList.contains('matched')) return;
      var side = t.dataset.side;
      if (side === 'L') {
        if (activeLeft) activeLeft.classList.remove('active');
        activeLeft = t;
        t.classList.add('active');
      } else if (side === 'R' && activeLeft) {
        var leftIdx = parseInt(activeLeft.dataset.idx, 10);
        var rightIdx = parseInt(t.dataset.idx, 10);
        if (leftIdx === rightIdx) {
          activeLeft.classList.remove('active');
          activeLeft.classList.add('matched');
          t.classList.add('matched');
          matches.push({ l: activeLeft, r: t });
          activeLeft = null;
          matchedPairs++;
          drawLines();
          showStatus(target, '对 ' + matchedPairs + ' / 5');
          if (matchedPairs === pairs.length) {
            showStatus(target, '五  种  显  影，皆  主  五  脏  大  热。你  的  五  脏，同  时  烧  着。', 'success');
            setTimeout(function(){ if (ctx && ctx.onComplete) ctx.onComplete(); }, 1500);
          }
        } else {
          t.style.borderColor = '#a91414';
          showStatus(target, '这  两  条  对  不  上。', 'fail');
          setTimeout(function(){
            t.style.borderColor = '';
            if (activeLeft) activeLeft.classList.remove('active');
            activeLeft = null;
          }, 500);
        }
      }
    });

    window.addEventListener('resize', function(){ drawLines(); });
  }

  // ---------------- Puzzle 4: Slider ----------------
  function renderSlider(target, ctx) {
    target.innerHTML = commonScaffold('调  气  四  机', '调整四个气机滑块到古籍提示的平衡点（黄色刻度）。');
    var body = target.querySelector('#p-body');

    var rows = [
      { label: '升  气', target: 50, tolerance: 3 },
      { label: '降  气', target: 50, tolerance: 3 },
      { label: '出  气', target: 70, tolerance: 3 },
      { label: '入  气', target: 30, tolerance: 3 }
    ];

    var inputs = [];
    rows.forEach(function(r, i){
      var row = document.createElement('div');
      row.className = 'slider-row';
      row.innerHTML = [
        '<span>' + esc(r.label) + '</span>',
        '<input type="range" min="0" max="100" value="0" data-i="' + i + '">',
        '<span class="slider-target">→ ' + r.target + '</span>',
        '<span class="slider-value">0</span>'
      ].join('');
      body.appendChild(row);
      var input = row.querySelector('input');
      var valEl = row.querySelector('.slider-value');
      inputs.push({ row: row, input: input, valEl: valEl, cfg: r });
      input.addEventListener('input', function(){
        valEl.textContent = input.value;
        var diff = Math.abs(parseInt(input.value,10) - r.target);
        if (diff <= r.tolerance) row.classList.add('matched');
        else row.classList.remove('matched');
        check();
      });
    });

    function check() {
      var allOk = inputs.every(function(it){
        var diff = Math.abs(parseInt(it.input.value,10) - it.cfg.target);
        return diff <= it.cfg.tolerance;
      });
      if (allOk) {
        showStatus(target, '气  机  暂  平。只  是  一  瞬 — 不  久  它  又  要  走。', 'success');
        setTimeout(function(){ if (ctx && ctx.onComplete) ctx.onComplete(); }, 1400);
      } else {
        var matched = inputs.filter(function(it){
          var diff = Math.abs(parseInt(it.input.value,10) - it.cfg.target);
          return diff <= it.cfg.tolerance;
        }).length;
        showStatus(target, matched + ' / 4  已  平');
      }
    }
  }

  // ---------------- Puzzle 5: Sequence (sort months) ----------------
  function renderSequence(target, ctx) {
    target.innerHTML = commonScaffold('时  序  还  原', '将 12 个月份按时间顺序排列（1 月 → 12 月），拖动卡片调整位置。');
    var body = target.querySelector('#p-body');

    var months = [
      { m:1, climate:'大  寒', sym:'骨  节  酸  冷' },
      { m:2, climate:'立  春  风  起', sym:'眩  晕  一  阵' },
      { m:3, climate:'北  方  暴  雪', sym:'彻  骨  恶  寒' },
      { m:4, climate:'东  南  大  旱', sym:'潮  热  盗  汗' },
      { m:5, climate:'江  南  暴  雨', sym:'头  汗  如  雨' },
      { m:6, climate:'暑  湿  闷  蒸', sym:'情  绪  暴  躁' },
      { m:7, climate:'大  暑  炎  炎', sym:'幻  觉  初  现' },
      { m:8, climate:'处  暑  秋  风', sym:'干  咳  吐  丝' },
      { m:9, climate:'白  露  燥  肃', sym:'皮  肤  皴  裂' },
      { m:10, climate:'寒  露  霜  降', sym:'经  络  显  影' },
      { m:11, climate:'立  冬  闭  藏', sym:'气  随  念  起' },
      { m:12, climate:'大  雪  冬  至', sym:'身  光  自  发' }
    ];

    var shuffled = months.slice().sort(function(){ return Math.random() - 0.5; });
    var seq = document.createElement('div');
    seq.className = 'seq-wrap';
    body.appendChild(seq);
    shuffled.forEach(function(it, i){
      var card = document.createElement('div');
      card.className = 'seq-card';
      card.draggable = true;
      card.dataset.m = it.m;
      card.innerHTML = [
        '<div class="seq-idx"></div>',
        '<div class="seq-month">' + it.m + '  月</div>',
        '<div>' + esc(it.climate) + '</div>',
        '<div class="small-muted" style="margin-top:6px;">症：' + esc(it.sym) + '</div>'
      ].join('');
      seq.appendChild(card);
    });

    var draggingEl = null;
    seq.addEventListener('dragstart', function(e){
      var c = e.target.closest('.seq-card');
      if (!c) return;
      draggingEl = c;
      c.classList.add('dragging');
      try { e.dataTransfer.setData('text/plain', c.dataset.m); } catch(_) {}
      e.dataTransfer.effectAllowed = 'move';
    });
    seq.addEventListener('dragover', function(e){
      e.preventDefault();
      var c = e.target.closest('.seq-card');
      if (!c || c === draggingEl) return;
      document.querySelectorAll('.seq-card.drop-before').forEach(function(x){ x.classList.remove('drop-before'); });
      c.classList.add('drop-before');
    });
    seq.addEventListener('dragleave', function(e){
      var c = e.target.closest('.seq-card');
      if (c) c.classList.remove('drop-before');
    });
    seq.addEventListener('drop', function(e){
      e.preventDefault();
      var over = e.target.closest('.seq-card');
      document.querySelectorAll('.seq-card.drop-before').forEach(function(x){ x.classList.remove('drop-before'); });
      if (over && draggingEl && over !== draggingEl) {
        seq.insertBefore(draggingEl, over);
      }
      if (draggingEl) draggingEl.classList.remove('dragging');
      draggingEl = null;
      renumber();
      check();
    });
    seq.addEventListener('dragend', function(){
      if (draggingEl) draggingEl.classList.remove('dragging');
      document.querySelectorAll('.seq-card.drop-before').forEach(function(x){ x.classList.remove('drop-before'); });
      draggingEl = null;
    });

    // also support tap-swap on mobile
    var tapSel = null;
    seq.addEventListener('click', function(e){
      var c = e.target.closest('.seq-card');
      if (!c) return;
      if (!tapSel) {
        tapSel = c;
        c.style.borderColor = 'var(--accent-blood-bright)';
      } else if (tapSel === c) {
        c.style.borderColor = '';
        tapSel = null;
      } else {
        seq.insertBefore(tapSel, c);
        tapSel.style.borderColor = '';
        tapSel = null;
        renumber();
        check();
      }
    });

    function renumber() {
      var cards = seq.querySelectorAll('.seq-card');
      cards.forEach(function(c, i){
        c.querySelector('.seq-idx').textContent = '#' + (i+1);
      });
    }
    function check() {
      var cards = Array.prototype.slice.call(seq.querySelectorAll('.seq-card'));
      var allOk = cards.every(function(c, i){ return parseInt(c.dataset.m,10) === (i+1); });
      var correct = cards.reduce(function(acc, c, i){ return acc + (parseInt(c.dataset.m,10)===(i+1)?1:0); }, 0);
      cards.forEach(function(c,i){ c.classList.toggle('correct', parseInt(c.dataset.m,10)===(i+1)); });
      if (allOk) {
        showStatus(target, '十  二  月  归  位。症  候  与  气  候，分  毫  不  差。', 'success');
        setTimeout(function(){ if (ctx && ctx.onComplete) ctx.onComplete(); }, 1500);
      } else {
        showStatus(target, '正 确：' + correct + ' / 12');
      }
    }
    renumber();
  }

  // ---------------- Puzzle 6: Maze ----------------
  function renderMaze(target, ctx) {
    target.innerHTML = commonScaffold('意  识  迷  宫', '按  方  向  键  /  WASD  或  屏  幕  按  钮，从「心 神」走  到「命 门」。触  壁  会  被  弹  回。');
    var body = target.querySelector('#p-body');

    var wrap = document.createElement('div');
    wrap.className = 'maze-wrap';
    body.appendChild(wrap);

    var COLS = 17, ROWS = 13;
    // Generate a maze with DFS
    var grid = generateMaze(COLS, ROWS);
    var CELL = Math.min(Math.floor((Math.min(window.innerWidth - 60, 720)) / COLS), 32);
    var canvas = document.createElement('canvas');
    canvas.className = 'maze-canvas';
    canvas.width = COLS * CELL;
    canvas.height = ROWS * CELL;
    wrap.appendChild(canvas);
    var ctx2 = canvas.getContext('2d');

    var player = { x: 0, y: 0 };
    var goal = { x: COLS - 1, y: ROWS - 1 };
    var win = false;

    function draw() {
      ctx2.fillStyle = '#000';
      ctx2.fillRect(0, 0, canvas.width, canvas.height);
      // walls
      ctx2.strokeStyle = '#6b0808';
      ctx2.lineWidth = 1.5;
      ctx2.beginPath();
      for (var y = 0; y < ROWS; y++) {
        for (var x = 0; x < COLS; x++) {
          var cell = grid[y][x];
          var px = x * CELL, py = y * CELL;
          if (cell.walls.top) { ctx2.moveTo(px, py); ctx2.lineTo(px + CELL, py); }
          if (cell.walls.left) { ctx2.moveTo(px, py); ctx2.lineTo(px, py + CELL); }
          if (cell.walls.right && x === COLS - 1) { ctx2.moveTo(px + CELL, py); ctx2.lineTo(px + CELL, py + CELL); }
          if (cell.walls.bottom && y === ROWS - 1) { ctx2.moveTo(px, py + CELL); ctx2.lineTo(px + CELL, py + CELL); }
        }
      }
      ctx2.stroke();
      // goal
      ctx2.fillStyle = '#8b0000';
      ctx2.beginPath();
      ctx2.arc(goal.x * CELL + CELL/2, goal.y * CELL + CELL/2, CELL * 0.28, 0, Math.PI*2);
      ctx2.fill();
      ctx2.fillStyle = '#d4a574';
      ctx2.font = (CELL * 0.4) + 'px "Noto Serif SC"';
      ctx2.textAlign = 'center';
      ctx2.textBaseline = 'middle';
      ctx2.fillText('门', goal.x * CELL + CELL/2, goal.y * CELL + CELL/2 + 1);
      // player
      ctx2.fillStyle = '#c8c0b8';
      ctx2.shadowColor = '#a91414';
      ctx2.shadowBlur = 12;
      ctx2.beginPath();
      ctx2.arc(player.x * CELL + CELL/2, player.y * CELL + CELL/2, CELL * 0.3, 0, Math.PI*2);
      ctx2.fill();
      ctx2.shadowBlur = 0;
      ctx2.fillStyle = '#0f0a0a';
      ctx2.fillText('神', player.x * CELL + CELL/2, player.y * CELL + CELL/2 + 1);
    }
    function tryMove(dx, dy) {
      if (win) return;
      var cell = grid[player.y][player.x];
      if (dx === 1 && !cell.walls.right) player.x++;
      else if (dx === -1 && !cell.walls.left) player.x--;
      else if (dy === 1 && !cell.walls.bottom) player.y++;
      else if (dy === -1 && !cell.walls.top) player.y--;
      else {
        // bump - subtle feedback
        canvas.classList.add('tremor');
        setTimeout(function(){ canvas.classList.remove('tremor'); }, 160);
        return;
      }
      draw();
      if (player.x === goal.x && player.y === goal.y) {
        win = true;
        showStatus(target, '你  从  心  神  走  到  命  门。门  开  了 — 里  面  是  另  一  个  你。', 'success');
        setTimeout(function(){ if (ctx && ctx.onComplete) ctx.onComplete(); }, 1600);
      }
    }

    function onKey(e) {
      var handled = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { tryMove(0,-1); handled = true; }
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { tryMove(0,1); handled = true; }
      else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { tryMove(-1,0); handled = true; }
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { tryMove(1,0); handled = true; }
      if (handled) e.preventDefault();
    }
    document.addEventListener('keydown', onKey);
    // cleanup when target is detached (observer-based)
    var mo = new MutationObserver(function(){
      if (!target.isConnected) {
        document.removeEventListener('keydown', onKey);
        mo.disconnect();
      }
    });
    if (target.parentNode) mo.observe(target.parentNode, { childList: true, subtree: true });

    // touch/tap pad
    var pad = document.createElement('div');
    pad.style.cssText = 'display:grid; grid-template-columns: 60px 60px 60px; grid-template-rows: 60px 60px 60px; gap:4px; margin-top:4px;';
    var btns = [
      { l:' ', act:null, r:1, c:1 },
      { l:'↑', act:[0,-1], r:0, c:1 },
      { l:'←', act:[-1,0], r:1, c:0 },
      { l:'→', act:[1,0], r:1, c:2 },
      { l:'↓', act:[0,1], r:2, c:1 }
    ];
    btns.forEach(function(b){
      var btn = document.createElement('button');
      btn.className = 'btn-horror btn-small';
      btn.textContent = b.l;
      btn.style.gridRow = (b.r + 1);
      btn.style.gridColumn = (b.c + 1);
      btn.style.minWidth = '0';
      btn.style.padding = '8px';
      btn.style.letterSpacing = '0';
      if (!b.act) btn.style.visibility = 'hidden';
      else {
        btn.addEventListener('click', function(){ tryMove(b.act[0], b.act[1]); });
      }
      pad.appendChild(btn);
    });
    wrap.appendChild(pad);

    var hint = document.createElement('div');
    hint.className = 'maze-hint';
    hint.innerHTML = '起 点：<span style="color:var(--ink-pale)">心 神</span> ·  终 点：<span style="color:var(--accent-blood-bright)">命 门</span>';
    wrap.appendChild(hint);

    draw();
  }

  function generateMaze(cols, rows) {
    var grid = [];
    for (var y = 0; y < rows; y++) {
      var row = [];
      for (var x = 0; x < cols; x++) {
        row.push({
          x:x, y:y, visited: false,
          walls: { top:true, right:true, bottom:true, left:true }
        });
      }
      grid.push(row);
    }
    function neighbors(c) {
      var n = [];
      if (c.y > 0) n.push({ cell: grid[c.y-1][c.x], dir: 'top' });
      if (c.x < cols-1) n.push({ cell: grid[c.y][c.x+1], dir: 'right' });
      if (c.y < rows-1) n.push({ cell: grid[c.y+1][c.x], dir: 'bottom' });
      if (c.x > 0) n.push({ cell: grid[c.y][c.x-1], dir: 'left' });
      return n.filter(function(o){ return !o.cell.visited; });
    }
    var stack = [];
    var cur = grid[0][0];
    cur.visited = true;
    stack.push(cur);
    while (stack.length) {
      var ns = neighbors(cur);
      if (ns.length) {
        var pick = ns[Math.floor(Math.random() * ns.length)];
        // knock down walls
        cur.walls[pick.dir] = false;
        var opp = { top:'bottom', right:'left', bottom:'top', left:'right' }[pick.dir];
        pick.cell.walls[opp] = false;
        pick.cell.visited = true;
        stack.push(pick.cell);
        cur = pick.cell;
      } else {
        cur = stack.pop();
        if (!cur) break;
      }
    }
    return grid;
  }

  // ---------------- dispatcher ----------------
  function render(cfg, target, ctx) {
    if (!cfg || !target) return;
    switch (cfg.type) {
      case 'jigsaw':    return renderJigsaw(target, ctx);
      case 'combolock': return renderComboLock(target, ctx, cfg);
      case 'matching':  return renderMatching(target, ctx);
      case 'slider':    return renderSlider(target, ctx);
      case 'sequence':  return renderSequence(target, ctx);
      case 'maze':      return renderMaze(target, ctx);
      default:
        target.innerHTML = '<div class="puzzle-stage">未 知 解 密 类 型: ' + esc(cfg.type) + '</div>';
    }
  }

  global.Puzzles = { render: render };
})(window);
