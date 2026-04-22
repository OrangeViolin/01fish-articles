/* 九章蚀算 · 六种解密小游戏 */
(function (global) {
  'use strict';

  var Puzzles = {};

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function trackEv(name, payload) {
    try {
      if (global.AppInsight && typeof global.AppInsight.trackEvent === 'function') {
        global.AppInsight.trackEvent(name, payload || {});
      }
    } catch (_) { /* no-op */ }
  }

  // ---------- 1. 密码锁 ----------
  Puzzles.lock = function (cfg, onSolved) {
    var root = document.createElement('div');
    root.className = 'puzzle-area';
    root.innerHTML =
      '<input type="text" class="lock-input" maxlength="3" inputmode="numeric" placeholder="_ _ _" aria-label="密码">' +
      '<div class="lock-hint">' + escapeHtml(cfg.hint || '') + '</div>' +
      '<div class="puzzle-status" role="status"></div>' +
      '<div class="puzzle-actions">' +
      '<button class="btn-horror" data-act="submit">尝试开启</button>' +
      '</div>';

    var input = root.querySelector('.lock-input');
    var status = root.querySelector('.puzzle-status');
    var btn = root.querySelector('[data-act="submit"]');

    input.addEventListener('input', function () {
      input.value = input.value.replace(/\D/g, '').slice(0, 3);
      status.className = 'puzzle-status';
      status.textContent = '';
    });

    function attempt() {
      var val = (input.value || '').trim();
      if (val === String(cfg.answer)) {
        status.className = 'puzzle-status success';
        status.textContent = '齿轮落位……';
        btn.disabled = true;
        trackEv('puzzle_success', { type: 'lock', chapter: cfg.__chapter });
        setTimeout(function () { onSolved(); }, 900);
      } else {
        status.className = 'puzzle-status fail';
        status.textContent = '齿轮卡住。密码不对。';
        trackEv('puzzle_fail', { type: 'lock', chapter: cfg.__chapter });
      }
    }

    btn.addEventListener('click', attempt);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') attempt();
    });

    setTimeout(function () { input.focus(); }, 150);
    return root;
  };

  // ---------- 2. 连线匹配 ----------
  Puzzles.match = function (cfg, onSolved) {
    var root = document.createElement('div');
    root.className = 'puzzle-area';

    var leftHtml = cfg.leftItems.map(function (it) {
      return '<button type="button" class="match-item" data-side="L" data-id="' +
        escapeHtml(it.id) + '">' + escapeHtml(it.label) + '</button>';
    }).join('');
    var rightHtml = cfg.rightItems.map(function (it) {
      return '<button type="button" class="match-item" data-side="R" data-id="' +
        escapeHtml(it.id) + '">' + escapeHtml(it.label) + '</button>';
    }).join('');

    root.innerHTML =
      '<div class="match-game">' +
      '<div class="match-col" data-col="L">' + leftHtml + '</div>' +
      '<div class="match-col" data-col="M"></div>' +
      '<div class="match-col" data-col="R">' + rightHtml + '</div>' +
      '<svg class="match-svg"></svg>' +
      '</div>' +
      '<div class="puzzle-status" role="status"></div>' +
      '<div class="puzzle-actions">' +
      '<button class="btn-horror" data-act="check">核对连线</button>' +
      '<button class="btn-horror btn-ghost" data-act="reset">重连</button>' +
      '</div>';

    var svg = root.querySelector('.match-svg');
    var status = root.querySelector('.puzzle-status');
    var selected = null;
    var links = []; // {left, right, lineEl}

    function rectCenter(el, rel) {
      var r = el.getBoundingClientRect();
      var p = rel.getBoundingClientRect();
      return { x: r.left - p.left + r.width / 2, y: r.top - p.top + r.height / 2 };
    }

    function redraw() {
      svg.innerHTML = '';
      var game = root.querySelector('.match-game');
      var w = game.clientWidth, h = game.clientHeight;
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      links.forEach(function (lnk) {
        var le = root.querySelector('[data-side="L"][data-id="' + lnk.left + '"]');
        var re = root.querySelector('[data-side="R"][data-id="' + lnk.right + '"]');
        if (!le || !re) return;
        var p1 = rectCenter(le, game);
        var p2 = rectCenter(re, game);
        var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', p1.x);
        line.setAttribute('y1', p1.y);
        line.setAttribute('x2', p2.x);
        line.setAttribute('y2', p2.y);
        line.setAttribute('stroke', '#8b0000');
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-dasharray', '6 3');
        svg.appendChild(line);
      });
    }

    function pickItem(side, id) {
      var btn = root.querySelector('[data-side="' + side + '"][data-id="' + id + '"]');
      if (!btn) return;
      if (selected && selected.side === side) {
        root.querySelectorAll('.match-item.selected').forEach(function (el) { el.classList.remove('selected'); });
        selected = { side: side, id: id, el: btn };
        btn.classList.add('selected');
        return;
      }
      if (!selected) {
        selected = { side: side, id: id, el: btn };
        btn.classList.add('selected');
        return;
      }
      var L = selected.side === 'L' ? selected.id : id;
      var R = selected.side === 'R' ? selected.id : id;
      links = links.filter(function (l) { return l.left !== L && l.right !== R; });
      links.push({ left: L, right: R });
      updateConnected();
      selected.el.classList.remove('selected');
      btn.classList.remove('selected');
      selected = null;
      redraw();
      status.className = 'puzzle-status';
      status.textContent = '';
    }

    function updateConnected() {
      root.querySelectorAll('.match-item').forEach(function (el) { el.classList.remove('connected'); });
      links.forEach(function (lnk) {
        var le = root.querySelector('[data-side="L"][data-id="' + lnk.left + '"]');
        var re = root.querySelector('[data-side="R"][data-id="' + lnk.right + '"]');
        if (le) le.classList.add('connected');
        if (re) re.classList.add('connected');
      });
    }

    root.addEventListener('click', function (e) {
      var item = e.target.closest('.match-item');
      if (item) {
        pickItem(item.dataset.side, item.dataset.id);
        return;
      }
      var act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'reset') {
        links = [];
        selected = null;
        root.querySelectorAll('.match-item').forEach(function (el) {
          el.classList.remove('selected');
          el.classList.remove('connected');
        });
        redraw();
        status.textContent = '';
        status.className = 'puzzle-status';
      }
      if (act.dataset.act === 'check') {
        var need = cfg.pairs;
        var ok = need.length === links.length &&
          need.every(function (pr) {
            return links.some(function (lnk) { return lnk.left === pr[0] && lnk.right === pr[1]; });
          });
        if (ok) {
          status.className = 'puzzle-status success';
          status.textContent = '连线吻合。多余者不被连入。';
          trackEv('puzzle_success', { type: 'match', chapter: cfg.__chapter });
          setTimeout(onSolved, 900);
        } else {
          status.className = 'puzzle-status fail';
          status.textContent = '不对。多余者正悄悄被连入。重来。';
          trackEv('puzzle_fail', { type: 'match', chapter: cfg.__chapter });
        }
      }
    });

    window.addEventListener('resize', redraw);
    setTimeout(redraw, 200);
    return root;
  };

  // ---------- 3. 序列还原 ----------
  Puzzles.sequence = function (cfg, onSolved) {
    var root = document.createElement('div');
    root.className = 'puzzle-area';

    // shuffle
    var order = cfg.cards.slice();
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = order[i]; order[i] = order[j]; order[j] = t;
    }
    // ensure not already correct
    if (order.map(function (c) { return c.id; }).join() === cfg.correctOrder.join()) {
      order.reverse();
    }

    function render() {
      var listHtml = '<div class="seq-list">' + order.map(function (c, i) {
        return '<div class="seq-card" data-id="' + escapeHtml(c.id) + '">' +
          '<span class="seq-num">' + (i + 1) + '</span>' +
          '<span>' + escapeHtml(c.text) + '</span>' +
          '<span class="seq-ctl">' +
          '<button data-act="up" ' + (i === 0 ? 'disabled' : '') + ' aria-label="上移">↑</button>' +
          '<button data-act="down" ' + (i === order.length - 1 ? 'disabled' : '') + ' aria-label="下移">↓</button>' +
          '</span></div>';
      }).join('') + '</div>';

      root.innerHTML = listHtml +
        '<div class="puzzle-status" role="status"></div>' +
        '<div class="puzzle-actions">' +
        '<button class="btn-horror" data-act="check">核对顺序</button>' +
        '</div>';
    }

    function move(i, dir) {
      var j = i + dir;
      if (j < 0 || j >= order.length) return;
      var t = order[i]; order[i] = order[j]; order[j] = t;
      render();
    }

    render();

    root.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-act]');
      if (!btn) return;
      var act = btn.dataset.act;
      if (act === 'up' || act === 'down') {
        var card = btn.closest('.seq-card');
        var idx = Array.prototype.indexOf.call(root.querySelectorAll('.seq-card'), card);
        move(idx, act === 'up' ? -1 : 1);
      } else if (act === 'check') {
        var status = root.querySelector('.puzzle-status');
        var now = order.map(function (c) { return c.id; }).join();
        var want = cfg.correctOrder.join();
        if (now === want) {
          status.className = 'puzzle-status success';
          status.textContent = '次序归位。方程点头。';
          trackEv('puzzle_success', { type: 'sequence', chapter: cfg.__chapter });
          setTimeout(onSolved, 900);
        } else {
          status.className = 'puzzle-status fail';
          status.textContent = '次序紊乱。数字不认这条路。';
          trackEv('puzzle_fail', { type: 'sequence', chapter: cfg.__chapter });
        }
      }
    });
    return root;
  };

  // ---------- 4. 寻找异常 ----------
  Puzzles.anomaly = function (cfg, onSolved) {
    var root = document.createElement('div');
    root.className = 'puzzle-area';

    var cellsHtml = cfg.cells.map(function (c, i) {
      return '<button type="button" class="anomaly-cell' + (c.anomaly ? ' anomaly' : '') + '" data-idx="' + i + '">' +
        escapeHtml(c.text) + '</button>';
    }).join('');

    root.innerHTML =
      '<div class="anomaly-grid">' + cellsHtml + '</div>' +
      '<div class="puzzle-status" role="status"></div>';

    var status = root.querySelector('.puzzle-status');
    root.addEventListener('click', function (e) {
      var cell = e.target.closest('.anomaly-cell');
      if (!cell) return;
      var idx = parseInt(cell.dataset.idx, 10);
      var c = cfg.cells[idx];
      if (c.anomaly) {
        cell.classList.add('correct');
        status.className = 'puzzle-status success';
        status.textContent = '你点中了它。它褪色了。';
        trackEv('puzzle_success', { type: 'anomaly', chapter: cfg.__chapter });
        root.querySelectorAll('.anomaly-cell').forEach(function (el) { el.disabled = true; });
        setTimeout(onSolved, 1100);
      } else {
        cell.classList.add('wrong');
        status.className = 'puzzle-status fail';
        status.textContent = '这个可以化简。不是它。';
        trackEv('puzzle_fail', { type: 'anomaly', chapter: cfg.__chapter });
        setTimeout(function () { cell.classList.remove('wrong'); }, 700);
      }
    });
    return root;
  };

  // ---------- 5. 滑块 ----------
  Puzzles.sliders = function (cfg, onSolved) {
    var root = document.createElement('div');
    root.className = 'puzzle-area';

    var rows = cfg.sliders.map(function (s) {
      return '<div class="slider-row" data-id="' + escapeHtml(s.id) + '">' +
        '<span class="label">' + escapeHtml(s.label) + '</span>' +
        '<input type="range" min="' + s.min + '" max="' + s.max + '" value="' + s.value + '" step="1" aria-label="' + escapeHtml(s.label) + ' 权重">' +
        '<span class="val">' + s.value + '</span>' +
        '</div>';
    }).join('');

    root.innerHTML =
      '<div class="sliders">' + rows + '</div>' +
      '<div class="slider-target">目标: 各县权重达到下述值，且戊县须为负。</div>' +
      '<div class="puzzle-status" role="status"></div>' +
      '<div class="puzzle-actions">' +
      '<button class="btn-horror" data-act="check">提交均输方案</button>' +
      '</div>';

    // Show targets
    var tgt = root.querySelector('.slider-target');
    tgt.innerHTML += '<br>' + cfg.sliders.map(function (s) {
      return escapeHtml(s.label) + '→' + s.target;
    }).join('　　');

    function readValues() {
      var out = {};
      root.querySelectorAll('.slider-row').forEach(function (row) {
        var id = row.dataset.id;
        var inp = row.querySelector('input');
        out[id] = parseInt(inp.value, 10);
      });
      return out;
    }

    root.addEventListener('input', function (e) {
      if (e.target.tagName !== 'INPUT') return;
      var row = e.target.closest('.slider-row');
      row.querySelector('.val').textContent = e.target.value;
    });

    root.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act="check"]');
      if (!btn) return;
      var status = root.querySelector('.puzzle-status');
      var v = readValues();
      var ok = cfg.sliders.every(function (s) {
        return Math.abs(v[s.id] - s.target) <= (cfg.tolerance || 0);
      });
      if (ok) {
        status.className = 'puzzle-status success';
        status.textContent = '权重落位。戊县寒气上来了。';
        trackEv('puzzle_success', { type: 'sliders', chapter: cfg.__chapter });
        setTimeout(onSolved, 1000);
      } else {
        status.className = 'puzzle-status fail';
        status.textContent = '不均。再试。';
        trackEv('puzzle_fail', { type: 'sliders', chapter: cfg.__chapter });
      }
    });

    return root;
  };

  // ---------- 6. 迷宫 ----------
  Puzzles.maze = function (cfg, onSolved) {
    var root = document.createElement('div');
    root.className = 'puzzle-area';

    var ROWS = 11, COLS = 11, CELL = 28;
    // 0 = path, 1 = wall
    var maze = [
      [1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,1,0,0,0,0,0,1],
      [1,0,1,0,1,0,1,1,1,0,1],
      [1,0,1,0,0,0,1,0,0,0,1],
      [1,0,1,1,1,1,1,0,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,0,1,0,1],
      [1,0,0,0,1,0,0,0,1,0,1],
      [1,0,1,0,1,0,1,1,1,0,1],
      [1,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1,1]
    ];
    // Start at center (5,5), exit at (9,9) — actually (9,9)=0, but we want edge-ish
    var pos = { r: 5, c: 5 };
    var exit = { r: 9, c: 9 };

    root.innerHTML =
      '<div class="maze-wrap">' +
      '<canvas class="maze-canvas" width="' + (COLS * CELL) + '" height="' + (ROWS * CELL) + '"></canvas>' +
      '<div class="maze-ctrls">' +
      '<span></span><button data-dir="up">↑</button><span></span>' +
      '<button data-dir="left">←</button><button data-dir="down">↓</button><button data-dir="right">→</button>' +
      '</div>' +
      '</div>' +
      '<div class="puzzle-status" role="status">⊙ 起点 — ✕ 出口</div>';

    var canvas = root.querySelector('.maze-canvas');
    var ctx = canvas.getContext('2d');

    function draw() {
      ctx.fillStyle = '#050305';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
          if (maze[r][c] === 1) {
            ctx.fillStyle = '#2a0a0a';
            ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
            ctx.strokeStyle = 'rgba(139,0,0,0.35)';
            ctx.strokeRect(c * CELL + 0.5, r * CELL + 0.5, CELL - 1, CELL - 1);
          } else {
            ctx.fillStyle = '#0a0608';
            ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
          }
        }
      }
      // Exit
      ctx.fillStyle = '#4a6741';
      ctx.font = 'bold 18px Courier New, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✕', exit.c * CELL + CELL / 2, exit.r * CELL + CELL / 2);
      // Player
      ctx.fillStyle = '#a02020';
      ctx.beginPath();
      ctx.arc(pos.c * CELL + CELL / 2, pos.r * CELL + CELL / 2, CELL / 2 - 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d4a574';
      ctx.font = 'bold 14px Courier New';
      ctx.fillText('⊙', pos.c * CELL + CELL / 2, pos.r * CELL + CELL / 2 + 1);
    }

    function move(dr, dc) {
      var nr = pos.r + dr, nc = pos.c + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return;
      if (maze[nr][nc] === 1) return;
      pos.r = nr; pos.c = nc;
      draw();
      if (pos.r === exit.r && pos.c === exit.c) {
        var status = root.querySelector('.puzzle-status');
        status.className = 'puzzle-status success';
        status.textContent = '你走到了出口。';
        trackEv('puzzle_success', { type: 'maze', chapter: cfg.__chapter });
        setTimeout(onSolved, 1200);
      }
    }

    root.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-dir]');
      if (!b) return;
      var d = b.dataset.dir;
      if (d === 'up') move(-1, 0);
      else if (d === 'down') move(1, 0);
      else if (d === 'left') move(0, -1);
      else if (d === 'right') move(0, 1);
    });

    function onKey(e) {
      if (!root.isConnected) { document.removeEventListener('keydown', onKey); return; }
      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W': move(-1, 0); e.preventDefault(); break;
        case 'ArrowDown': case 's': case 'S': move(1, 0); e.preventDefault(); break;
        case 'ArrowLeft': case 'a': case 'A': move(0, -1); e.preventDefault(); break;
        case 'ArrowRight': case 'd': case 'D': move(0, 1); e.preventDefault(); break;
      }
    }
    document.addEventListener('keydown', onKey);

    draw();
    return root;
  };

  global.Puzzles = Puzzles;
})(window);
