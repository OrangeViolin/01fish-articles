/* Puzzle implementations for 《星蚀之书》.
   Each builder is called as: build(container, puzzleDef, onSuccess, onStatus)
   where puzzleDef = { type, title, sub, config, success, hint } */

(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ============================================================
     Connect (Chapter 1) — match left items with right items
     ============================================================ */
  function buildConnect(container, def, onSuccess, onStatus) {
    const { left, right, pairs } = def.config;
    const pairMap = new Map(pairs.map(([l, r]) => [l, r]));

    container.innerHTML = `
      <div class="connect-wrap">
        <div class="connect-col-title">— 客户提供 · 零散数据 —</div>
        <div class="connect-col" data-side="L"></div>
        <div class="connect-col" data-side="R"></div>
      </div>
      <div class="connect-col-title" style="grid-column:1/-1;margin-top:6px;">— 星盘基础要素 —</div>
    `;
    // Fix header: move second title row out; rebuild with proper grid
    container.innerHTML = `
      <div class="connect-wrap">
        <div class="connect-col-title">— 客户零散数据 —</div>
        <div style="grid-column:2"></div>
        <div class="connect-col-title">— 星盘基础要素 —</div>
        <div class="connect-col" data-side="L"></div>
        <div style="grid-column:2;display:flex;align-items:center;justify-content:center;color:var(--ink-dim);font-family:var(--serif);font-style:italic;letter-spacing:.3em;font-size:11px;writing-mode:vertical-rl;">连线</div>
        <div class="connect-col" data-side="R"></div>
      </div>
    `;
    const colL = container.querySelector('[data-side="L"]');
    const colR = container.querySelector('[data-side="R"]');
    left.forEach((it) => {
      const el = document.createElement('div');
      el.className = 'connect-item';
      el.dataset.id = it.id;
      el.textContent = it.text;
      colL.appendChild(el);
    });
    const rightShuffled = right.slice().sort(() => Math.random() - 0.5);
    rightShuffled.forEach((it) => {
      const el = document.createElement('div');
      el.className = 'connect-item';
      el.dataset.id = it.id;
      el.textContent = it.text;
      colR.appendChild(el);
    });

    let selL = null;
    let selR = null;
    const paired = new Set();

    function clear() {
      if (selL) selL.classList.remove('active');
      if (selR) selR.classList.remove('active');
      selL = null;
      selR = null;
    }

    function tryPair() {
      if (!selL || !selR) return;
      const l = selL.dataset.id;
      const r = selR.dataset.id;
      if (pairMap.get(l) === r) {
        selL.classList.remove('active');
        selR.classList.remove('active');
        selL.classList.add('paired');
        selR.classList.add('paired');
        paired.add(l);
        onStatus(`已完成 ${paired.size} / ${pairs.length}`, 'ok');
        clear();
        if (paired.size === pairs.length) {
          setTimeout(() => onSuccess(), 420);
        }
      } else {
        onStatus('这两条不属于彼此。再看看。', 'err');
        const a = selL;
        const b = selR;
        setTimeout(() => {
          a.classList.remove('active');
          b.classList.remove('active');
        }, 450);
        clear();
      }
    }

    colL.addEventListener('click', (e) => {
      const t = e.target.closest('.connect-item');
      if (!t || t.classList.contains('paired')) return;
      if (selL) selL.classList.remove('active');
      selL = t;
      t.classList.add('active');
      tryPair();
    });
    colR.addEventListener('click', (e) => {
      const t = e.target.closest('.connect-item');
      if (!t || t.classList.contains('paired')) return;
      if (selR) selR.classList.remove('active');
      selR = t;
      t.classList.add('active');
      tryPair();
    });

    onStatus(def.hint || '', '');
  }

  /* ============================================================
     Anomaly (Chapter 2) — find 3 anomalies on a chart
     ============================================================ */
  function buildAnomaly(container, def, onSuccess, onStatus) {
    const { count, hits, decoys } = def.config;
    container.innerHTML = `
      <div class="anomaly-wrap" id="anomaly-wrap">
        ${buildChartSvg()}
        <div class="anomaly-count">已发现 <span id="anomaly-n">0</span> / ${count}</div>
      </div>
    `;
    const wrap = container.querySelector('#anomaly-wrap');
    const counter = container.querySelector('#anomaly-n');
    let found = 0;

    hits.forEach((h) => {
      const hit = document.createElement('div');
      hit.className = 'anomaly-hit';
      hit.dataset.id = h.id;
      hit.dataset.label = h.label;
      hit.style.left = h.x + '%';
      hit.style.top = h.y + '%';
      hit.style.width = (h.w || 14) + '%';
      hit.style.height = (h.h || 14) + '%';
      hit.addEventListener('click', () => {
        if (hit.classList.contains('found')) return;
        hit.classList.add('found');
        found += 1;
        counter.textContent = found;
        onStatus(`已发现：${h.label}`, 'ok');
        if (found === count) setTimeout(() => onSuccess(), 500);
      });
      wrap.appendChild(hit);
    });

    (decoys || []).forEach((d) => {
      const hit = document.createElement('div');
      hit.className = 'anomaly-hit';
      hit.style.left = d.x + '%';
      hit.style.top = d.y + '%';
      hit.style.width = '10%';
      hit.style.height = '10%';
      hit.addEventListener('click', () => {
        onStatus('这是标准结构。异常不在这里。', 'err');
      });
      wrap.appendChild(hit);
    });

    onStatus(def.hint || '', '');
  }

  function buildChartSvg() {
    const glyphs = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
    const planets = ['☉', '☽', '☿', '♀', '♂', '♃', '♄', '♅', '♆', '♇'];
    let signs = '';
    for (let i = 0; i < 12; i += 1) {
      const a = (i * 30 - 90) * Math.PI / 180;
      const x = 50 + 42 * Math.cos(a);
      const y = 50 + 42 * Math.sin(a);
      signs += `<text x="${x}" y="${y}" fill="#9a8c6e" font-family="serif" font-size="3.2" text-anchor="middle" dominant-baseline="central">${glyphs[i]}</text>`;
    }
    // Planets inside
    let placed = '';
    const positions = [
      { x: 62, y: 40, g: '☉' },
      { x: 68, y: 50, g: '☽' },
      { x: 38, y: 62, g: '♀' },
      { x: 32, y: 48, g: '♂' },
      { x: 56, y: 66, g: '♃' },
      { x: 44, y: 34, g: '♄' },
      // two plutos — first one 1 is the "dual" anomaly
      { x: 50, y: 38, g: '♇' },
      { x: 50, y: 62, g: '♇' },
      // a fifth extra body near right
      { x: 74, y: 54, g: '✴' }
    ];
    positions.forEach((p) => {
      placed += `<text x="${p.x}" y="${p.y}" fill="#cbb58a" font-family="serif" font-size="3.4" text-anchor="middle" dominant-baseline="central">${p.g}</text>`;
    });
    // Aspect lines
    const lines = `
      <line x1="62" y1="40" x2="38" y2="62" stroke="#7a5a58" stroke-width="0.25"/>
      <line x1="68" y1="50" x2="32" y2="48" stroke="#7a5a58" stroke-width="0.25"/>
      <line x1="56" y1="66" x2="44" y2="34" stroke="#7a5a58" stroke-width="0.25"/>
      <!-- grand cross -->
      <line x1="38" y1="30" x2="62" y2="72" stroke="#7a5a58" stroke-width="0.3"/>
      <line x1="72" y1="40" x2="28" y2="62" stroke="#7a5a58" stroke-width="0.3"/>
      <!-- yod, pointing OUTSIDE the circle (anomaly) -->
      <line x1="28" y1="66" x2="20" y2="88" stroke="#9a2a2a" stroke-width="0.4" stroke-dasharray="0.6,0.4"/>
      <line x1="28" y1="66" x2="40" y2="64" stroke="#9a2a2a" stroke-width="0.4"/>
    `;
    return `
      <svg class="anomaly-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <radialGradient id="parch" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stop-color="#1b151a"/>
            <stop offset="100%" stop-color="#060406"/>
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#parch)"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#6a5a48" stroke-width="0.25"/>
        <circle cx="50" cy="50" r="40" fill="none" stroke="#6a5a48" stroke-width="0.25"/>
        <circle cx="50" cy="50" r="28" fill="none" stroke="#6a5a48" stroke-width="0.2"/>
        <circle cx="50" cy="50" r="16" fill="none" stroke="#6a5a48" stroke-width="0.2"/>
        ${Array.from({ length: 12 })
          .map((_, i) => {
            const a = (i * 30 - 90) * Math.PI / 180;
            const x1 = 50 + 16 * Math.cos(a);
            const y1 = 50 + 16 * Math.sin(a);
            const x2 = 50 + 44 * Math.cos(a);
            const y2 = 50 + 44 * Math.sin(a);
            return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#6a5a48" stroke-width="0.2"/>`;
          })
          .join('')}
        ${signs}
        ${lines}
        ${placed}
      </svg>
    `;
  }

  /* ============================================================
     Password (Chapter 3) — 4-digit lock
     ============================================================ */
  function buildPassword(container, def, onSuccess, onStatus) {
    const cfg = def.config;
    const clues = cfg.clues.map((c, i) => `<li>${esc(c)}</li>`).join('');
    container.innerHTML = `
      <div class="password-wrap">
        <div class="password-hint">
          <div style="margin-bottom:12px;color:var(--ink-parchment);font-family:var(--serif);letter-spacing:.18em;font-size:13px;">—— 古籍批注 ——</div>
          <ol style="margin:0;padding-left:18px;text-align:left;">${clues}</ol>
        </div>
        <div class="password-digits" id="pw-digits">
          ${Array.from({ length: cfg.digits })
            .map((_, i) => `<input class="password-digit" data-i="${i}" maxlength="1" inputmode="numeric" pattern="[0-9]" aria-label="第 ${i + 1} 位" />`)
            .join('')}
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
          <button class="h-btn" id="pw-submit">验证</button>
          <button class="h-btn ghost" id="pw-clear">清除</button>
        </div>
      </div>
    `;
    const inputs = Array.from(container.querySelectorAll('.password-digit'));
    const submit = container.querySelector('#pw-submit');
    const clear = container.querySelector('#pw-clear');

    inputs.forEach((inp, i) => {
      inp.addEventListener('input', () => {
        inp.value = inp.value.replace(/[^0-9]/g, '').slice(0, 1);
        if (inp.value && i < inputs.length - 1) inputs[i + 1].focus();
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !inp.value && i > 0) inputs[i - 1].focus();
        if (e.key === 'Enter') submit.click();
      });
    });

    submit.addEventListener('click', () => {
      const code = inputs.map((i) => i.value).join('');
      if (code.length < cfg.digits) {
        onStatus('还有格子空着。', 'err');
        return;
      }
      if (code === cfg.answer) {
        onStatus('咔哒——锁扣弹开。', 'ok');
        inputs.forEach((i) => (i.disabled = true));
        setTimeout(() => onSuccess(), 600);
      } else {
        onStatus('锁纹丝不动。它在等别的数字。', 'err');
      }
    });
    clear.addEventListener('click', () => {
      inputs.forEach((i) => (i.value = ''));
      inputs[0].focus();
      onStatus('', '');
    });

    onStatus(def.hint || '', '');
    setTimeout(() => inputs[0] && inputs[0].focus(), 200);
  }

  /* ============================================================
     Sequence (Chapter 4) — reorder cards using arrow buttons
     ============================================================ */
  function buildSequence(container, def, onSuccess, onStatus) {
    const correct = def.config.correctOrder;
    const correctIds = correct.map((c) => c.id);
    const byId = Object.fromEntries(correct.map((c) => [c.id, c.text]));

    // Shuffle starting order but not fully correct
    let order = correctIds.slice();
    do {
      order.sort(() => Math.random() - 0.5);
    } while (order.every((v, i) => v === correctIds[i]));

    container.innerHTML = `
      <div class="sequence-wrap" id="seq-wrap"></div>
    `;
    const wrap = container.querySelector('#seq-wrap');

    function render() {
      wrap.innerHTML = order
        .map(
          (id, idx) => `
          <div class="seq-card" data-id="${esc(id)}">
            <div class="idx">${String(idx + 1).padStart(2, '0')}</div>
            <div class="txt">${esc(byId[id])}</div>
            <div class="nudge">
              <button data-act="up" data-idx="${idx}" aria-label="上移">▲</button>
              <button data-act="down" data-idx="${idx}" aria-label="下移">▼</button>
            </div>
          </div>
        `
        )
        .join('');
    }

    function check() {
      const ok = order.every((v, i) => v === correctIds[i]);
      if (ok) {
        onStatus('时间线对齐。', 'ok');
        wrap.querySelectorAll('.seq-card').forEach((c) => {
          c.style.borderColor = 'rgba(110,140,100,0.5)';
        });
        setTimeout(() => onSuccess(), 600);
      } else {
        const wrongCount = order.filter((v, i) => v !== correctIds[i]).length;
        onStatus(`顺序里还有 ${wrongCount} 处错位。`, '');
      }
    }

    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      const act = btn.dataset.act;
      if (act === 'up' && idx > 0) {
        [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
      } else if (act === 'down' && idx < order.length - 1) {
        [order[idx + 1], order[idx]] = [order[idx], order[idx + 1]];
      } else {
        return;
      }
      render();
      check();
    });

    render();
    onStatus(def.hint || '', '');
  }

  /* ============================================================
     Jigsaw (Chapter 5) — 3x3 tile placement. Each tile painted
     with SVG so the image is still "puzzle-like" but visible.
     ============================================================ */
  function buildJigsaw(container, def, onSuccess, onStatus) {
    const { rows, cols, legend } = def.config;
    const total = rows * cols;
    const slots = Array.from({ length: total }, () => null); // slotIdx -> pieceIdx
    const trayOrder = shuffle(Array.from({ length: total }, (_, i) => i));

    container.innerHTML = `
      <div class="jigsaw-wrap">
        <div>
          <div style="font-family:var(--serif);font-style:italic;color:var(--ink-dim);letter-spacing:.24em;font-size:11px;margin-bottom:10px;text-align:center;">— 空位 —</div>
          <div class="jigsaw-board" id="jig-board"></div>
        </div>
        <div>
          <div style="font-family:var(--serif);font-style:italic;color:var(--ink-dim);letter-spacing:.24em;font-size:11px;margin-bottom:10px;text-align:center;">— 碎片 —</div>
          <div class="jigsaw-tray" id="jig-tray"></div>
        </div>
      </div>
    `;
    const board = container.querySelector('#jig-board');
    const tray = container.querySelector('#jig-tray');

    // Build slot cells
    for (let i = 0; i < total; i += 1) {
      const slot = document.createElement('div');
      slot.className = 'jigsaw-slot';
      slot.dataset.idx = i;
      board.appendChild(slot);
    }

    let selectedPiece = null;

    function pieceHtml(pieceIdx) {
      return renderPieceSvg(pieceIdx, legend[pieceIdx]);
    }

    function renderTray() {
      tray.innerHTML = '';
      trayOrder.forEach((pieceIdx) => {
        if (pieceIdx == null) return;
        const p = document.createElement('div');
        p.className = 'jig-piece';
        p.dataset.piece = pieceIdx;
        p.innerHTML = pieceHtml(pieceIdx);
        p.addEventListener('click', () => {
          if (selectedPiece === p) {
            p.classList.remove('selected');
            selectedPiece = null;
            return;
          }
          tray.querySelectorAll('.jig-piece').forEach((el) => el.classList.remove('selected'));
          p.classList.add('selected');
          selectedPiece = p;
          onStatus('选中一块。再点击空位放置。', '');
        });
        tray.appendChild(p);
      });
    }

    function renderBoard() {
      Array.from(board.children).forEach((slot, idx) => {
        const pieceIdx = slots[idx];
        if (pieceIdx == null) {
          slot.classList.remove('filled');
          slot.innerHTML = '';
        } else {
          slot.classList.add('filled');
          slot.innerHTML = pieceHtml(pieceIdx);
        }
      });
    }

    function placePiece(slotIdx) {
      if (!selectedPiece) {
        // if slot has a piece, let user pick it back up
        const existing = slots[slotIdx];
        if (existing != null) {
          slots[slotIdx] = null;
          trayOrder[trayOrder.indexOf(null)] = existing;
          // If there's no null slot yet, push
          if (!trayOrder.includes(existing)) trayOrder.push(existing);
          renderTray();
          renderBoard();
          check();
        }
        return;
      }
      const pieceIdx = Number(selectedPiece.dataset.piece);
      // swap out whatever is at slot
      const displaced = slots[slotIdx];
      slots[slotIdx] = pieceIdx;
      // remove pieceIdx from tray order
      const tIdx = trayOrder.indexOf(pieceIdx);
      if (tIdx >= 0) trayOrder[tIdx] = displaced; // displaced or null
      else if (displaced != null) trayOrder.push(displaced);

      selectedPiece = null;
      renderTray();
      renderBoard();
      check();
    }

    board.addEventListener('click', (e) => {
      const slot = e.target.closest('.jigsaw-slot');
      if (!slot) return;
      placePiece(Number(slot.dataset.idx));
    });

    function check() {
      const ok = slots.every((v, i) => v === i);
      const placedCount = slots.filter((v) => v != null).length;
      if (ok) {
        onStatus('拼图合拢。', 'ok');
        setTimeout(() => onSuccess(), 600);
      } else {
        onStatus(`已放置 ${placedCount} / ${total}`, '');
      }
    }

    renderTray();
    renderBoard();
    onStatus(def.hint || '', '');
  }

  function renderPieceSvg(idx, label) {
    // A simple painterly gradient + glyph per piece, suggesting season segments.
    const palettes = [
      ['#3c5a35', '#213018'], // 00 spring
      ['#a68443', '#4d351b'], // 01 summer
      ['#9a5b2e', '#3a1f10'], // 02 late
      ['#7a3320', '#2a0d08'], // 03 autumn
      ['#0a0a14', '#20020c'], // 04 underworld
      ['#2f3a4a', '#0b0f18'], // 05 winter
      ['#5c6b3a', '#24301a'], // 06 early spring
      ['#6a0f14', '#1e0306'], // 07 pomegranate
      ['#a38656', '#35280f']  // 08 return
    ];
    const [a, b] = palettes[idx] || ['#222', '#000'];
    const glyph = ['❀', '☀', '◐', '🍂', '☗', '❄', '✿', '⬣', '↺'][idx] || '·';
    return `
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block;">
        <defs>
          <linearGradient id="jg${idx}" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="${a}"/>
            <stop offset="1" stop-color="${b}"/>
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#jg${idx})"/>
        <text x="50" y="54" text-anchor="middle" dominant-baseline="central" font-size="34" fill="rgba(240,220,190,0.78)" font-family="serif">${glyph}</text>
        <text x="50" y="86" text-anchor="middle" font-size="6" fill="rgba(240,220,190,0.55)" font-family="serif" font-style="italic">${esc(label)}</text>
      </svg>
    `;
  }

  /* ============================================================
     Slider (Chapter 6) — three sliders to exact positions
     ============================================================ */
  function buildSlider(container, def, onSuccess, onStatus) {
    const { sliders } = def.config;
    const rowsHtml = sliders
      .map(
        (s) => `
      <div class="slider-row" data-id="${esc(s.id)}">
        <div class="label">
          <span>${esc(s.label)}</span>
          <span class="readout" data-r="${esc(s.id)}">—</span>
        </div>
        <input type="range" min="0" max="${s.max}" step="1" value="${Math.floor(s.max / 2)}" aria-label="${esc(s.label)}">
        <div class="slider-ticks">
          ${(s.marks || []).map((m) => `<span>${esc(m)}</span>`).join('')}
        </div>
        <div style="font-family:var(--serif);font-style:italic;color:var(--ink-dim);letter-spacing:.1em;font-size:12px;margin-top:-4px;">提示：${esc(s.hint)}</div>
      </div>`
      )
      .join('');

    container.innerHTML = `
      <div class="slider-wrap">
        ${rowsHtml}
        <div class="slider-readout" id="slider-readout">三个旋钮——让它们停在各自的正确位置。</div>
      </div>
    `;

    const state = {};
    sliders.forEach((s) => {
      state[s.id] = Math.floor(s.max / 2);
    });

    function readout(s) {
      const node = container.querySelector(`[data-r="${s.id}"]`);
      if (node) node.textContent = `${state[s.id]}`;
    }
    function check() {
      sliders.forEach(readout);
      const ok = sliders.every((s) => state[s.id] === s.answer);
      if (ok) {
        onStatus('共鸣。', 'ok');
        setTimeout(() => onSuccess(), 700);
      } else {
        const offs = sliders.filter((s) => state[s.id] !== s.answer).length;
        onStatus(`还有 ${offs} 个旋钮未对齐`, '');
      }
    }

    sliders.forEach((s) => {
      const row = container.querySelector(`[data-id="${s.id}"]`);
      const inp = row.querySelector('input');
      inp.addEventListener('input', () => {
        state[s.id] = Number(inp.value);
        check();
      });
      readout(s);
    });

    onStatus(def.hint || '', '');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ============================================================
     Dispatcher
     ============================================================ */
  window.STARCLIPSE_PUZZLES = {
    connect: buildConnect,
    anomaly: buildAnomaly,
    password: buildPassword,
    sequence: buildSequence,
    jigsaw: buildJigsaw,
    slider: buildSlider
  };
})();
