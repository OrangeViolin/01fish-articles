/* 7 种不同解密小游戏 */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined && html !== null) e.innerHTML = html;
    return e;
  }

  function setStatus(host, msg, cls) {
    var s = host.querySelector('.puzzle-status');
    if (!s) return;
    s.textContent = msg || '';
    s.className = 'puzzle-status' + (cls ? ' ' + cls : '');
  }

  /** ================ 第一章：寻找异常 ================ */
  function renderFindAnomaly(host, cfg, onSolved) {
    var anomalies = [
      { id: 1, label: '本不该存在的一扇门', x: 86, y: 38, w: 8, h: 14 },
      { id: 2, label: '时钟的指针反向转动', x: 46, y: 18, w: 9, h: 9 },
      { id: 3, label: '一本书脊的文字是镜像的', x: 14, y: 58, w: 10, h: 5 },
      { id: 4, label: '地毯的花纹断裂处', x: 36, y: 82, w: 16, h: 10 },
      { id: 5, label: '窗外的风景是颠倒的', x: 72, y: 20, w: 14, h: 16 }
    ];
    host.innerHTML = '';
    var wrap = el('div', 'pz-find-host');
    var found = [];
    var counterRow = el('div', 'pz-find-counter');
    for (var c = 0; c < anomalies.length; c++) counterRow.appendChild(el('div', 'slot'));

    /* SVG 背景：图书馆平面图 */
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 75');
    svg.setAttribute('preserveAspectRatio', 'none');

    /* 背景色 */
    var bg = document.createElementNS(svgNS, 'rect');
    bg.setAttribute('x', 0); bg.setAttribute('y', 0);
    bg.setAttribute('width', 100); bg.setAttribute('height', 75);
    bg.setAttribute('fill', '#0d0a0e');
    svg.appendChild(bg);

    /* 画房间轮廓 */
    var rooms = [
      { x: 5, y: 8, w: 28, h: 30, label: '藏书室 I' },
      { x: 35, y: 8, w: 28, h: 18, label: '阅览厅' },
      { x: 65, y: 8, w: 30, h: 30, label: '回廊' },
      { x: 5, y: 40, w: 38, h: 28, label: '主厅' },
      { x: 45, y: 28, w: 18, h: 22, label: '楼梯' },
      { x: 65, y: 40, w: 30, h: 28, label: '地窖入口' }
    ];
    rooms.forEach(function (r) {
      var rect = document.createElementNS(svgNS, 'rect');
      rect.setAttribute('x', r.x); rect.setAttribute('y', r.y);
      rect.setAttribute('width', r.w); rect.setAttribute('height', r.h);
      rect.setAttribute('fill', 'none');
      rect.setAttribute('stroke', 'rgba(168,143,106,0.35)');
      rect.setAttribute('stroke-width', '0.2');
      svg.appendChild(rect);
      var t = document.createElementNS(svgNS, 'text');
      t.setAttribute('x', r.x + r.w / 2);
      t.setAttribute('y', r.y + r.h / 2 + 1);
      t.setAttribute('fill', 'rgba(200,191,178,0.35)');
      t.setAttribute('font-family', 'Cormorant Garamond, serif');
      t.setAttribute('font-size', '2.4');
      t.setAttribute('text-anchor', 'middle');
      t.textContent = r.label;
      svg.appendChild(t);
    });

    /* 异常视觉提示（极微妙，仅画出那些"不对"的细节） */
    /* 1) 多一扇门：在右上角墙外画一扇门的符号 */
    var d = document.createElementNS(svgNS, 'rect');
    d.setAttribute('x', 87); d.setAttribute('y', 41); d.setAttribute('width', 6); d.setAttribute('height', 10);
    d.setAttribute('fill', 'rgba(168,143,106,0.2)'); d.setAttribute('stroke', 'rgba(168,143,106,0.45)'); d.setAttribute('stroke-width', '0.2');
    svg.appendChild(d);
    /* 2) 时钟（反向指针）：在阅览厅 */
    var cg1 = document.createElementNS(svgNS, 'circle');
    cg1.setAttribute('cx', 50); cg1.setAttribute('cy', 22); cg1.setAttribute('r', 3.2);
    cg1.setAttribute('fill', 'none'); cg1.setAttribute('stroke', 'rgba(200,191,178,0.55)'); cg1.setAttribute('stroke-width', '0.25');
    svg.appendChild(cg1);
    var h1 = document.createElementNS(svgNS, 'line');
    h1.setAttribute('x1', 50); h1.setAttribute('y1', 22); h1.setAttribute('x2', 48.5); h1.setAttribute('y2', 20.8);
    h1.setAttribute('stroke', '#a88f6a'); h1.setAttribute('stroke-width', '0.28');
    svg.appendChild(h1);
    var h2 = document.createElementNS(svgNS, 'line');
    h2.setAttribute('x1', 50); h2.setAttribute('y1', 22); h2.setAttribute('x2', 47); h2.setAttribute('y2', 22.6);
    h2.setAttribute('stroke', '#a88f6a'); h2.setAttribute('stroke-width', '0.22');
    svg.appendChild(h2);
    /* 3) 书脊文字镜像：藏书室左下 */
    var book = document.createElementNS(svgNS, 'rect');
    book.setAttribute('x', 15); book.setAttribute('y', 59); book.setAttribute('width', 8); book.setAttribute('height', 3);
    book.setAttribute('fill', 'rgba(122,30,30,0.4)');
    svg.appendChild(book);
    var bookT = document.createElementNS(svgNS, 'text');
    bookT.setAttribute('x', 19); bookT.setAttribute('y', 61.2);
    bookT.setAttribute('fill', 'rgba(240,224,194,0.8)');
    bookT.setAttribute('font-family', 'Cormorant Garamond, serif');
    bookT.setAttribute('font-size', '2');
    bookT.setAttribute('text-anchor', 'middle');
    bookT.setAttribute('transform', 'scale(-1 1) translate(-38 0)');
    bookT.textContent = 'STATO';
    svg.appendChild(bookT);
    /* 4) 地毯花纹断裂：主厅底 */
    var lineX = [38, 42, 46, 50, 55];
    lineX.forEach(function (lx, idx) {
      var ln = document.createElementNS(svgNS, 'line');
      ln.setAttribute('x1', lx); ln.setAttribute('y1', 85);
      ln.setAttribute('x2', lx + 2); ln.setAttribute('y2', 85);
      ln.setAttribute('stroke', idx === 2 ? 'transparent' : 'rgba(168,143,106,0.3)');
      ln.setAttribute('stroke-width', '0.3');
      svg.appendChild(ln);
    });
    /* 5) 窗外颠倒风景：回廊中央窗 */
    var winR = document.createElementNS(svgNS, 'rect');
    winR.setAttribute('x', 74); winR.setAttribute('y', 22); winR.setAttribute('width', 11); winR.setAttribute('height', 12);
    winR.setAttribute('fill', '#05070a'); winR.setAttribute('stroke', 'rgba(168,143,106,0.35)'); winR.setAttribute('stroke-width', '0.2');
    svg.appendChild(winR);
    var mtn = document.createElementNS(svgNS, 'path');
    mtn.setAttribute('d', 'M74 22 L77 28 L80 24 L83 29 L85 22 Z'); /* 翻转的山 */
    mtn.setAttribute('fill', 'rgba(85,107,72,0.6)');
    svg.appendChild(mtn);

    /* 热区 */
    anomalies.forEach(function (a) {
      var rect = document.createElementNS(svgNS, 'rect');
      rect.setAttribute('x', a.x); rect.setAttribute('y', a.y);
      rect.setAttribute('width', a.w); rect.setAttribute('height', a.h);
      rect.setAttribute('class', 'hot');
      rect.setAttribute('data-id', a.id);
      rect.addEventListener('click', function () {
        if (rect.classList.contains('found')) return;
        rect.classList.add('found');
        found.push(a.id);
        var slots = counterRow.querySelectorAll('.slot');
        slots[found.length - 1].classList.add('on');
        setStatus(host, '"' + a.label + '"——的确不对。' + found.length + '/5');
        if (found.length >= 5) {
          setStatus(host, '五处异常已找齐。图书馆从未是无辜的。', 'ok');
          setTimeout(onSolved, 1400);
        }
      });
      svg.appendChild(rect);
    });
    wrap.appendChild(svg);

    host.appendChild(wrap);
    host.appendChild(counterRow);
    host.appendChild(el('div', 'puzzle-status', '点击图中你认为"不该在那里"的地方。'));
  }

  /** ================ 第二章：密码锁 ================ */
  function renderPassword(host, cfg, onSolved) {
    host.innerHTML = '';
    var lock = el('div', 'pz-lock');
    var display = el('div', 'pz-lock-display');
    var dials = [];
    for (var i = 0; i < 3; i++) {
      var d = el('div', 'pz-lock-dial');
      d.textContent = '?';
      d.dataset.idx = i;
      display.appendChild(d);
      dials.push(d);
    }
    var active = 0;
    dials[0].classList.add('active');

    dials.forEach(function (d) {
      d.addEventListener('click', function () {
        dials.forEach(function (x) { x.classList.remove('active'); });
        d.classList.add('active');
        active = parseInt(d.dataset.idx, 10);
      });
    });

    var keypad = el('div', 'pz-lock-keypad');
    for (var n = 0; n < 10; n++) {
      (function (n) {
        var k = el('button', 'pz-lock-key'); k.textContent = String(n); k.type = 'button';
        k.addEventListener('click', function () {
          dials[active].textContent = String(n);
          if (active < 2) {
            dials[active].classList.remove('active');
            active++;
            dials[active].classList.add('active');
          }
        });
        keypad.appendChild(k);
      }(n));
    }
    var clr = el('button', 'pz-lock-key wide'); clr.textContent = '清除'; clr.type = 'button';
    clr.addEventListener('click', function () {
      dials.forEach(function (d) { d.textContent = '?'; d.classList.remove('active'); });
      active = 0; dials[0].classList.add('active');
    });
    keypad.appendChild(clr);
    var go = el('button', 'pz-lock-key wide'); go.textContent = '验证 ◆'; go.type = 'button';
    go.addEventListener('click', function () {
      var val = dials.map(function (d) { return d.textContent; }).join('');
      if (val === cfg.answer) {
        setStatus(host, '咔哒。匣子开了。里面什么都没有——只有你自己写过的一封信。', 'ok');
        setTimeout(onSolved, 1400);
      } else {
        setStatus(host, '不对。锁在里面发出一声叹息。', 'err');
      }
    });
    keypad.appendChild(go);

    lock.appendChild(display);
    lock.appendChild(keypad);
    host.appendChild(lock);
    if (cfg.hints && cfg.hints.length) {
      cfg.hints.forEach(function (h) { host.appendChild(el('div', 'puzzle-hint', esc(h))); });
    }
    host.appendChild(el('div', 'puzzle-status'));
  }

  /** ================ 第三章：拼图 ================ */
  function renderJigsaw(host, cfg, onSolved, imageUrl) {
    host.innerHTML = '';
    var rows = cfg.rows || 2, cols = cfg.cols || 3;
    var wrap = el('div', 'pz-jigsaw');
    var board = el('div', 'pz-jigsaw-board');
    var tray = el('div', 'pz-jig-tray');

    var slots = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var slot = el('div', 'pz-jig-slot');
        slot.style.left = (c / cols * 100) + '%';
        slot.style.top = (r / rows * 100) + '%';
        slot.style.width = (100 / cols) + '%';
        slot.style.height = (100 / rows) + '%';
        slot.dataset.r = r; slot.dataset.c = c;
        board.appendChild(slot);
        slots.push(slot);
      }
    }

    var pieces = [];
    for (var r2 = 0; r2 < rows; r2++) {
      for (var c2 = 0; c2 < cols; c2++) {
        var p = el('div', 'pz-jig-piece');
        p.dataset.r = r2; p.dataset.c = c2;
        p.style.backgroundImage = 'url("' + imageUrl + '")';
        p.style.backgroundSize = (cols * 100) + '% ' + (rows * 100) + '%';
        p.style.backgroundPosition = (c2 / (cols - 1) * 100) + '% ' + (r2 / (rows - 1) * 100) + '%';
        pieces.push(p);
      }
    }
    /* 打乱 */
    pieces.sort(function () { return Math.random() - 0.5; });
    pieces.forEach(function (p) { tray.appendChild(p); });

    var lockedCount = 0;

    function enableDrag(piece) {
      var dragging = false;
      var startX, startY, origX, origY;
      var ghost = null;
      function onDown(e) {
        if (piece.classList.contains('locked')) return;
        e.preventDefault();
        var t = e.touches ? e.touches[0] : e;
        startX = t.clientX; startY = t.clientY;
        var rect = piece.getBoundingClientRect();
        origX = rect.left; origY = rect.top;
        ghost = piece.cloneNode(true);
        ghost.classList.add('dragging');
        ghost.style.position = 'fixed';
        ghost.style.left = origX + 'px';
        ghost.style.top = origY + 'px';
        ghost.style.width = rect.width + 'px';
        ghost.style.height = rect.height + 'px';
        ghost.style.pointerEvents = 'none';
        document.body.appendChild(ghost);
        piece.style.visibility = 'hidden';
        dragging = true;
        document.addEventListener('mousemove', onMove);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('mouseup', onUp);
        document.addEventListener('touchend', onUp);
      }
      function onMove(e) {
        if (!dragging) return;
        e.preventDefault();
        var t = e.touches ? e.touches[0] : e;
        ghost.style.left = (origX + t.clientX - startX) + 'px';
        ghost.style.top = (origY + t.clientY - startY) + 'px';
      }
      function onUp(e) {
        if (!dragging) return;
        dragging = false;
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('mouseup', onUp);
        document.removeEventListener('touchend', onUp);
        var t = e.changedTouches ? e.changedTouches[0] : e;
        var dropX = t.clientX, dropY = t.clientY;
        var placed = false;
        for (var i = 0; i < slots.length; i++) {
          var s = slots[i];
          var sr = s.getBoundingClientRect();
          if (dropX >= sr.left && dropX <= sr.right && dropY >= sr.top && dropY <= sr.bottom) {
            if (parseInt(s.dataset.r, 10) === parseInt(piece.dataset.r, 10) &&
                parseInt(s.dataset.c, 10) === parseInt(piece.dataset.c, 10) &&
                !s.classList.contains('filled')) {
              s.classList.add('filled');
              piece.classList.add('locked');
              piece.style.position = 'absolute';
              piece.style.left = s.offsetLeft + 'px';
              piece.style.top = s.offsetTop + 'px';
              piece.style.width = s.offsetWidth + 'px';
              piece.style.height = s.offsetHeight + 'px';
              piece.style.visibility = 'visible';
              board.appendChild(piece);
              lockedCount++;
              placed = true;
              setStatus(host, '契合。' + lockedCount + '/' + (rows * cols));
              if (lockedCount === rows * cols) {
                setStatus(host, '雕像的全貌已经拼出。你看清了它的脸——它没有脸。', 'ok');
                setTimeout(onSolved, 1600);
              }
            }
            break;
          }
        }
        ghost.remove();
        if (!placed) {
          piece.style.visibility = 'visible';
        }
      }
      piece.addEventListener('mousedown', onDown);
      piece.addEventListener('touchstart', onDown, { passive: false });
    }

    pieces.forEach(enableDrag);

    wrap.appendChild(board);
    wrap.appendChild(tray);
    host.appendChild(wrap);
    host.appendChild(el('div', 'puzzle-status', '把每块碎片拖到它属于的位置。'));
  }

  /** ================ 第四章：连线 ================ */
  function renderWire(host, cfg, onSolved) {
    host.innerHTML = '';
    var wrap = el('div', 'pz-wire');
    var canvas = el('canvas', 'pz-wire-canvas');
    var left = el('div', 'pz-wire-col');
    var mid = el('div', 'pz-wire-col'); mid.style.minWidth = '0';
    var right = el('div', 'pz-wire-col');

    var leftNames = cfg.pairs.map(function (p) { return p[0]; });
    var rightNames = cfg.pairs.map(function (p) { return p[1]; });
    var rightOrder = rightNames.slice().sort(function () { return Math.random() - 0.5; });

    var leftNodes = {};
    var rightNodes = {};
    leftNames.forEach(function (n) {
      var node = el('div', 'pz-wire-node', esc(n));
      node.dataset.v = n;
      leftNodes[n] = node;
      left.appendChild(node);
    });
    rightOrder.forEach(function (n) {
      var node = el('div', 'pz-wire-node', esc(n));
      node.dataset.v = n;
      rightNodes[n] = node;
      right.appendChild(node);
    });

    var selLeft = null;
    var connections = [];

    function resizeCanvas() {
      var rect = wrap.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      redraw();
    }
    function redraw() {
      var ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var wrapRect = wrap.getBoundingClientRect();
      connections.forEach(function (c) {
        var lr = c.lEl.getBoundingClientRect();
        var rr = c.rEl.getBoundingClientRect();
        var x1 = lr.right - wrapRect.left;
        var y1 = lr.top + lr.height / 2 - wrapRect.top;
        var x2 = rr.left - wrapRect.left;
        var y2 = rr.top + rr.height / 2 - wrapRect.top;
        ctx.strokeStyle = c.correct ? '#a32626' : 'rgba(168,143,106,0.5)';
        ctx.lineWidth = c.correct ? 2 : 1.4;
        ctx.shadowColor = c.correct ? 'rgba(163,38,38,0.5)' : 'transparent';
        ctx.shadowBlur = c.correct ? 10 : 0;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        var cx = (x1 + x2) / 2;
        ctx.bezierCurveTo(cx, y1, cx, y2, x2, y2);
        ctx.stroke();
      });
      ctx.shadowBlur = 0;
    }

    function pairCorrect(l, r) {
      for (var i = 0; i < cfg.pairs.length; i++) {
        if (cfg.pairs[i][0] === l && cfg.pairs[i][1] === r) return true;
      }
      return false;
    }

    function clickLeft(name) {
      if (leftNodes[name].classList.contains('done')) return;
      Object.values(leftNodes).forEach(function (n) { n.classList.remove('sel'); });
      leftNodes[name].classList.add('sel');
      selLeft = name;
    }
    function clickRight(name) {
      if (rightNodes[name].classList.contains('done')) return;
      if (!selLeft) return;
      if (pairCorrect(selLeft, name)) {
        connections.push({ lEl: leftNodes[selLeft], rEl: rightNodes[name], correct: true });
        leftNodes[selLeft].classList.add('done'); leftNodes[selLeft].classList.remove('sel');
        rightNodes[name].classList.add('done');
        var doneCount = Object.values(leftNodes).filter(function (n) { return n.classList.contains('done'); }).length;
        setStatus(host, '暗红色的线亮起。' + doneCount + '/' + cfg.pairs.length);
        selLeft = null;
        redraw();
        if (doneCount === cfg.pairs.length) {
          setStatus(host, '整座图书馆在你脑中合拢为一台机器。', 'ok');
          setTimeout(onSolved, 1400);
        }
      } else {
        setStatus(host, '不对。线没有亮起。', 'err');
        leftNodes[selLeft].classList.remove('sel');
        selLeft = null;
      }
    }

    Object.keys(leftNodes).forEach(function (n) {
      leftNodes[n].addEventListener('click', function () { clickLeft(n); });
    });
    Object.keys(rightNodes).forEach(function (n) {
      rightNodes[n].addEventListener('click', function () { clickRight(n); });
    });

    wrap.appendChild(canvas);
    wrap.appendChild(left);
    wrap.appendChild(el('div'));
    wrap.appendChild(right);
    host.appendChild(wrap);
    host.appendChild(el('div', 'puzzle-status', '先点击左侧房间，再点击它在"机器"中的部件。'));

    setTimeout(resizeCanvas, 60);
    window.addEventListener('resize', resizeCanvas);
  }

  /** ================ 第五章：序列还原 ================ */
  function renderSequence(host, cfg, onSolved) {
    host.innerHTML = '';
    var correctOrder = cfg.cards.slice();
    var shuffled = correctOrder.slice().sort(function () { return Math.random() - 0.5; });
    var wrap = el('div', 'pz-seq');

    shuffled.forEach(function (text, i) {
      var c = el('div', 'pz-seq-card', esc(text));
      c.dataset.idx = i + 1;
      c.dataset.text = text;
      c.draggable = true;
      wrap.appendChild(c);
    });

    function relabel() {
      Array.from(wrap.children).forEach(function (c, i) {
        c.dataset.idx = i + 1;
        c.setAttribute('data-idx', i + 1);
      });
    }

    var dragEl = null;
    wrap.addEventListener('dragstart', function (e) {
      if (!e.target.classList.contains('pz-seq-card')) return;
      if (e.target.classList.contains('locked')) return;
      dragEl = e.target;
      dragEl.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      try { e.dataTransfer.setData('text/plain', ''); } catch (_e) {}
    });
    wrap.addEventListener('dragend', function () {
      if (dragEl) dragEl.classList.remove('dragging');
      Array.from(wrap.querySelectorAll('.over')).forEach(function (n) { n.classList.remove('over'); });
      dragEl = null;
    });
    wrap.addEventListener('dragover', function (e) {
      e.preventDefault();
      if (!dragEl) return;
      var over = e.target.closest('.pz-seq-card');
      if (!over || over === dragEl) return;
      var rect = over.getBoundingClientRect();
      var before = (e.clientY - rect.top) < rect.height / 2;
      wrap.insertBefore(dragEl, before ? over : over.nextSibling);
      relabel();
    });

    /* 触屏支持：长按拖动 */
    var touchDrag = null;
    wrap.addEventListener('touchstart', function (e) {
      var card = e.target.closest('.pz-seq-card');
      if (!card || card.classList.contains('locked')) return;
      touchDrag = card;
      card.classList.add('dragging');
    }, { passive: true });
    wrap.addEventListener('touchmove', function (e) {
      if (!touchDrag) return;
      var t = e.touches[0];
      var overEl = document.elementFromPoint(t.clientX, t.clientY);
      var over = overEl && overEl.closest('.pz-seq-card');
      if (!over || over === touchDrag) return;
      var rect = over.getBoundingClientRect();
      var before = (t.clientY - rect.top) < rect.height / 2;
      wrap.insertBefore(touchDrag, before ? over : over.nextSibling);
      relabel();
    }, { passive: true });
    wrap.addEventListener('touchend', function () {
      if (touchDrag) touchDrag.classList.remove('dragging');
      touchDrag = null;
    });

    host.appendChild(wrap);

    var btn = el('button', 'btn-occult muted', '验证时序');
    btn.type = 'button';
    btn.style.margin = '20px auto 0';
    btn.style.display = 'block';
    btn.addEventListener('click', function () {
      var current = Array.from(wrap.children).map(function (c) { return c.dataset.text; });
      var ok = true;
      for (var i = 0; i < correctOrder.length; i++) {
        if (current[i] !== correctOrder[i]) { ok = false; break; }
      }
      if (ok) {
        Array.from(wrap.children).forEach(function (c) { c.classList.add('locked'); });
        setStatus(host, '五张卡片按侵蚀次序亮起。链条完整。', 'ok');
        setTimeout(onSolved, 1400);
      } else {
        setStatus(host, '时序不对。这不是你心里真正记得的顺序。', 'err');
      }
    });
    host.appendChild(btn);
    host.appendChild(el('div', 'puzzle-status'));
  }

  /** ================ 第六章：三根滑块 ================ */
  function renderSliders(host, cfg, onSolved) {
    host.innerHTML = '';
    var wrap = el('div', 'pz-sliders');
    var fields = cfg.fields;
    var inputs = {};
    fields.forEach(function (f) {
      var row = el('div', 'pz-slider-row');
      var label = el('label');
      label.innerHTML = '<span>' + esc(f.label) + '</span><span class="val" data-k="' + esc(f.key) + '">0</span>';
      var input = document.createElement('input');
      input.type = 'range'; input.min = 0; input.max = 100;
      input.value = Math.floor(Math.random() * 101);
      row.appendChild(label);
      row.appendChild(input);
      var hint = el('div'); hint.style.fontFamily = 'var(--serif)'; hint.style.fontSize = '12px';
      hint.style.color = 'var(--ink-dim)'; hint.style.marginTop = '6px';
      hint.style.fontStyle = 'italic'; hint.textContent = f.hint;
      row.appendChild(hint);
      wrap.appendChild(row);
      inputs[f.key] = input;
      function updateLabel() { row.querySelector('.val').textContent = input.value; }
      input.addEventListener('input', updateLabel);
      updateLabel();
    });
    host.appendChild(wrap);

    var btn = el('button', 'btn-occult muted', '校准完成');
    btn.type = 'button';
    btn.style.margin = '20px auto 0';
    btn.style.display = 'block';
    btn.addEventListener('click', function () {
      var tol = cfg.tolerance || 3;
      var ok = true;
      fields.forEach(function (f) {
        var v = parseInt(inputs[f.key].value, 10);
        if (Math.abs(v - f.target) > tol) ok = false;
      });
      if (ok) {
        setStatus(host, '心智就位。仪式闭合。', 'ok');
        setTimeout(onSolved, 1400);
      } else {
        setStatus(host, '未对齐。频率仍在漂移。', 'err');
      }
    });
    host.appendChild(btn);
    host.appendChild(el('div', 'puzzle-status'));
  }

  /** ================ 第七章：迷宫 ================ */
  function renderMaze(host, cfg, onSolved) {
    host.innerHTML = '';
    var N = cfg.size || 9;
    var wrap = el('div', 'pz-maze-host');
    var canvas = document.createElement('canvas');
    canvas.width = 600; canvas.height = 600;
    wrap.appendChild(canvas);
    host.appendChild(wrap);
    host.appendChild(el('div', 'pz-maze-keys', '← ↑ → ↓  或点击邻近单元移动'));
    host.appendChild(el('div', 'puzzle-status'));

    /* 生成迷宫：DFS */
    var cells = [];
    for (var r = 0; r < N; r++) {
      cells[r] = [];
      for (var c = 0; c < N; c++) {
        cells[r][c] = { r: r, c: c, walls: { t: true, r: true, b: true, l: true }, visited: false };
      }
    }
    function neighbors(cell) {
      var list = [];
      if (cell.r > 0 && !cells[cell.r - 1][cell.c].visited) list.push(cells[cell.r - 1][cell.c]);
      if (cell.c < N - 1 && !cells[cell.r][cell.c + 1].visited) list.push(cells[cell.r][cell.c + 1]);
      if (cell.r < N - 1 && !cells[cell.r + 1][cell.c].visited) list.push(cells[cell.r + 1][cell.c]);
      if (cell.c > 0 && !cells[cell.r][cell.c - 1].visited) list.push(cells[cell.r][cell.c - 1]);
      return list;
    }
    function carve(a, b) {
      if (a.r === b.r && a.c === b.c - 1) { a.walls.r = false; b.walls.l = false; }
      else if (a.r === b.r && a.c === b.c + 1) { a.walls.l = false; b.walls.r = false; }
      else if (a.c === b.c && a.r === b.r - 1) { a.walls.b = false; b.walls.t = false; }
      else if (a.c === b.c && a.r === b.r + 1) { a.walls.t = false; b.walls.b = false; }
    }
    var stack = [cells[0][0]];
    cells[0][0].visited = true;
    while (stack.length) {
      var cur = stack[stack.length - 1];
      var nb = neighbors(cur);
      if (!nb.length) { stack.pop(); continue; }
      var next = nb[Math.floor(Math.random() * nb.length)];
      carve(cur, next);
      next.visited = true;
      stack.push(next);
    }

    var player = { r: 0, c: 0 };
    var goal = { r: N - 1, c: N - 1 };

    function draw() {
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#05070a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      var cell = canvas.width / N;
      ctx.strokeStyle = '#a32626';
      ctx.lineWidth = 1.6;
      ctx.shadowColor = 'rgba(163,38,38,0.35)';
      ctx.shadowBlur = 6;
      for (var r = 0; r < N; r++) {
        for (var c = 0; c < N; c++) {
          var cl = cells[r][c];
          var x = c * cell, y = r * cell;
          if (cl.walls.t) line(ctx, x, y, x + cell, y);
          if (cl.walls.r) line(ctx, x + cell, y, x + cell, y + cell);
          if (cl.walls.b) line(ctx, x, y + cell, x + cell, y + cell);
          if (cl.walls.l) line(ctx, x, y, x, y + cell);
        }
      }
      ctx.shadowBlur = 0;
      /* 终点 */
      ctx.fillStyle = 'rgba(168,143,106,0.35)';
      ctx.fillRect(goal.c * cell + cell * 0.3, goal.r * cell + cell * 0.3, cell * 0.4, cell * 0.4);
      /* 玩家光点 */
      ctx.fillStyle = '#f0e0c2';
      ctx.shadowColor = '#f0e0c2'; ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(player.c * cell + cell / 2, player.r * cell + cell / 2, cell * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    function line(ctx, x1, y1, x2, y2) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    function tryMove(dr, dc) {
      var c = cells[player.r][player.c];
      if (dr === -1 && !c.walls.t) player.r--;
      else if (dr === 1 && !c.walls.b) player.r++;
      else if (dc === -1 && !c.walls.l) player.c--;
      else if (dc === 1 && !c.walls.r) player.c++;
      else return;
      draw();
      if (player.r === goal.r && player.c === goal.c) {
        setStatus(host, '你走到了尽头。这就是"完成"。', 'ok');
        window.removeEventListener('keydown', onKey);
        setTimeout(onSolved, 1400);
      }
    }
    function onKey(e) {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); tryMove(-1, 0); }
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); tryMove(1, 0); }
      else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); tryMove(0, -1); }
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); tryMove(0, 1); }
    }
    window.addEventListener('keydown', onKey);
    canvas.addEventListener('click', function (e) {
      var rect = canvas.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width * canvas.width;
      var y = (e.clientY - rect.top) / rect.height * canvas.height;
      var cell = canvas.width / N;
      var tc = Math.floor(x / cell), tr = Math.floor(y / cell);
      var dr = tr - player.r, dc = tc - player.c;
      if (Math.abs(dr) + Math.abs(dc) === 1) {
        tryMove(dr, dc);
      }
    });
    draw();
  }

  global.GamePuzzles = {
    render: function (kind, host, cfg, onSolved, extras) {
      extras = extras || {};
      if (kind === 'find-anomaly') return renderFindAnomaly(host, cfg, onSolved);
      if (kind === 'password') return renderPassword(host, cfg, onSolved);
      if (kind === 'jigsaw') return renderJigsaw(host, cfg, onSolved, extras.imageUrl);
      if (kind === 'wire') return renderWire(host, cfg, onSolved);
      if (kind === 'sequence') return renderSequence(host, cfg, onSolved);
      if (kind === 'sliders') return renderSliders(host, cfg, onSolved);
      if (kind === 'maze') return renderMaze(host, cfg, onSolved);
      throw new Error('Unknown puzzle kind: ' + kind);
    }
  };
}(window));
