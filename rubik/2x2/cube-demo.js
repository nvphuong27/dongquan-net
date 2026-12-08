/* Khối Rubik 2x2 xoay minh hoạ công thức (bài vỡ lòng 2x2).
   Mỗi <div class="cube-demo" data-alg="..."> là một ô minh hoạ: trạng thái bắt đầu là
   "khối đã giải rồi làm ngược công thức", nên chạy hết công thức thì đúng kết quả của bước đó.
   Thuộc tính:
     data-alg     công thức, ví dụ "R U R' U'"
     data-repeat  số lần lặp công thức (mặc định 1)
     data-views   "front" (mặc định) hoặc "front back" để vẽ thêm khối nhìn từ phía sau
     data-mask    "white" = chỉ tô màu 4 góc trắng (tầng dưới), các góc vàng tô xám
   Toạ độ: x phải (R), y trên (U), z trước (F); mỗi góc ở (±1, ±1, ±1). */
(function () {
  const COL = { R: '#F97316', L: '#DC2626', U: '#FACC15', D: '#FFFFFF', F: '#16A34A', B: '#2563EB' };
  const GRAY = '#D4D4D8', PLASTIC = '#1E1E24';
  const MOVES = { R: [0, 1, -1], L: [0, -1, 1], U: [1, 1, -1], D: [1, -1, 1], F: [2, 1, -1], B: [2, -1, 1] };

  const rot = (v, axis, deg) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), [x, y, z] = v;
    if (axis === 0) return [x, y * c - z * s, y * s + z * c];
    if (axis === 1) return [x * c + z * s, y, -x * s + z * c];
    return [x * c - y * s, x * s + y * c, z];
  };
  const split = (alg) => alg.trim().split(/\s+/).filter(Boolean);
  const mv = (n) => { const m = MOVES[n[0]]; let q = m[2]; if (/['′]/.test(n)) q = -q; if (n.includes('2')) q *= 2; return { axis: m[0], layer: m[1], q }; };
  const inv = (alg) => split(alg).reverse().map((n) => n.includes('2') ? n : (/['′]/.test(n) ? n[0] : n + "'"));
  const pretty = (n) => n.replace("'", '′');

  function solved() {
    const s = [];
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
      s.push({ p: [x, y, z], f: [
        { n: [x, 0, 0], c: x > 0 ? COL.R : COL.L },
        { n: [0, y, 0], c: y > 0 ? COL.U : COL.D },
        { n: [0, 0, z], c: z > 0 ? COL.F : COL.B },
      ], white: y < 0 });
    }
    return s;
  }
  const apply = (s, m) => s.map((cb) => Math.sign(cb.p[m.axis]) === m.layer
    ? { p: rot(cb.p, m.axis, m.q * 90).map(Math.round), f: cb.f.map((fc) => ({ n: rot(fc.n, m.axis, m.q * 90).map(Math.round), c: fc.c })), white: cb.white }
    : cb);

  // Vẽ 1 khối bằng SVG theo góc nhìn đẳng cự (thấy mặt trên, trước, phải; yaw 180 = nhìn từ sau)
  function draw(svg, state, turn, yaw, mask) {
    const size = 23, cx = 100, cy = 100, V = [1, 1, 1]; // khối 2x2 chiếm khoảng ±4 đơn vị, vừa khung 200×200
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const glob = (v) => yaw ? rot(v, 1, yaw) : v;
    const proj = (v) => [cx + size * 0.8660254 * (v[0] - v[2]), cy + size * (0.5 * (v[0] + v[2]) - v[1])];
    let sgn = 1;
    if (turn) { const ax = [0, 0, 0]; ax[turn.axis] = 1; sgn = dot(glob(ax), V) >= 0 ? 1 : -1; }
    const items = [];
    for (const cb of state) {
      const moving = turn && Math.sign(cb.p[turn.axis]) === turn.layer;
      const tf = (v) => glob(moving ? rot(v, turn.axis, turn.ang) : v);
      const faces = [];
      for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
        if (dot(tf(d), V) < 1e-4) continue;
        const k = d[0] ? 0 : d[1] ? 1 : 2, u = [0, 0, 0], w = [0, 0, 0];
        u[(k + 1) % 3] = 1; w[(k + 2) % 3] = 1;
        const c = [cb.p[0] + d[0], cb.p[1] + d[1], cb.p[2] + d[2]];
        const pts = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map((s) => proj(tf([c[0] + s[0] * u[0] + s[1] * w[0], c[1] + s[0] * u[1] + s[1] * w[1], c[2] + s[0] * u[2] + s[1] * w[2]])));
        const st = cb.f.find((fc) => fc.n[0] === d[0] && fc.n[1] === d[1] && fc.n[2] === d[2]);
        faces.push({ pts, col: st ? (mask === 'white' && !cb.white ? GRAY : st.c) : null });
      }
      const grp = turn ? Math.sign(cb.p[turn.axis]) * sgn : 0;
      items.push({ depth: dot(tf(cb.p), V), grp, faces });
    }
    items.sort((a, b) => (a.grp - b.grp) || (a.depth - b.depth));
    const P = (pts) => pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    let out = '';
    for (const it of items) for (const fc of it.faces) {
      out += '<polygon points="' + P(fc.pts) + '" fill="' + PLASTIC + '" stroke="' + PLASTIC + '" stroke-width="2" stroke-linejoin="round"/>';
      if (fc.col) {
        const m = [0, 1].map((j) => (fc.pts[0][j] + fc.pts[1][j] + fc.pts[2][j] + fc.pts[3][j]) / 4);
        out += '<polygon points="' + P(fc.pts.map((p) => [m[0] + (p[0] - m[0]) * 0.8, m[1] + (p[1] - m[1]) * 0.8])) + '" fill="' + fc.col + '" stroke="' + fc.col + '" stroke-width="3" stroke-linejoin="round"/>';
      }
    }
    svg.innerHTML = out;
  }

  const ease = (p) => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.cube-demo').forEach((box) => {
    const once = split(box.dataset.alg), rep = +(box.dataset.repeat || 1);
    const seq = []; for (let i = 0; i < rep; i++) seq.push(...once);
    const views = (box.dataset.views || 'front').split(/\s+/);
    const mask = box.dataset.mask || '';
    let start = solved(); for (const n of inv(seq.join(' '))) start = apply(start, mv(n));

    // dựng giao diện
    const stage = document.createElement('div'); stage.className = 'cube-stage';
    const svgs = views.map((v) => {
      const fig = document.createElement('figure');
      fig.innerHTML = '<svg viewBox="0 0 200 200" role="img" aria-label="Khối Rubik 2x2' + (v === 'back' ? ' nhìn từ phía sau' : '') + '"></svg>' +
        (views.length > 1 ? '<figcaption>' + (v === 'back' ? 'Nhìn từ sau' : 'Nhìn từ trước') + '</figcaption>' : '');
      stage.appendChild(fig);
      return { svg: fig.querySelector('svg'), yaw: v === 'back' ? 180 : 0 };
    });
    const moves = document.createElement('div'); moves.className = 'cube-moves';
    seq.forEach((n, i) => {
      const s = document.createElement('span'); s.textContent = pretty(n);
      if (rep > 1 && i > 0 && i % once.length === 0) s.classList.add('gap');
      moves.appendChild(s);
    });
    const ctl = document.createElement('div'); ctl.className = 'cube-ctl';
    ctl.innerHTML = '<button type="button" class="cube-play">▶ Xem khối xoay</button>' +
      '<button type="button" class="cube-step">Từng nước</button>' +
      '<button type="button" class="cube-reset">↺ Làm lại</button>';
    box.append(stage, moves, ctl);
    const tokens = Array.from(moves.children);
    const [playBtn, stepBtn, resetBtn] = ctl.querySelectorAll('button');

    let state = start, done = 0, anim = null, playing = false;
    const render = (turn) => svgs.forEach((v) => draw(v.svg, state, turn, v.yaw, mask));
    const mark = () => tokens.forEach((t, i) => { t.classList.toggle('done', i < done); t.classList.toggle('now', i === done && !!anim); });
    const label = () => { playBtn.textContent = playing ? '❚❚ Tạm dừng' : (done >= seq.length ? '▶ Xem lại' : '▶ Xem khối xoay'); };

    function turnOne(cb) {
      if (done >= seq.length) { playing = false; label(); return; }
      const m = mv(seq[done]), dur = (Math.abs(m.q) === 2 ? 900 : 600) * (reduce ? 0.01 : 1);
      const t0 = performance.now();
      anim = true; mark();
      const frame = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        render({ axis: m.axis, layer: m.layer, ang: m.q * 90 * ease(p) });
        if (p < 1) { requestAnimationFrame(frame); return; }
        state = apply(state, m); done++; anim = null; render(null); mark();
        cb && cb();
      };
      requestAnimationFrame(frame);
    }
    function loop() { if (!playing) { label(); return; } turnOne(() => setTimeout(loop, 250)); }

    playBtn.onclick = () => {
      if (anim) { playing = !playing; label(); return; }
      if (playing) { playing = false; label(); return; }
      if (done >= seq.length) { state = start; done = 0; render(null); mark(); }
      playing = true; label(); loop();
    };
    stepBtn.onclick = () => { if (anim) return; playing = false; if (done >= seq.length) { state = start; done = 0; render(null); } turnOne(label); label(); };
    resetBtn.onclick = () => { if (anim) return; playing = false; state = start; done = 0; render(null); mark(); label(); };
    render(null); mark();
  });
})();
