/* Trình phát nhỏ cho 2 video ký hiệu Rubik.
   Mã cảnh (scene-*.js, shared.js, base.css) lấy nguyên từ bản gốc trên Claude;
   file này chỉ thay cho thư viện "kit" của trình phát gốc: hàm easing, dựng cảnh,
   dòng thời gian và nút điều khiển. Video không có nhạc nền. */
(function () {
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const scenes = {};
  const kit = {
    clamp01,
    seg: (t, a, b) => clamp01((t - a) / (b - a)),
    lerp: (a, b, p) => a + (b - a) * p,
    eo: (p) => 1 - Math.pow(1 - clamp01(p), 3),
    ei: (p) => Math.pow(clamp01(p), 3),
    eio: (p) => { p = clamp01(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
    eob: (p, s) => { s = s == null ? 1.70158 : s; const q = clamp01(p) - 1; return 1 + (s + 1) * q * q * q + s * q * q; },
    breathe: (t, amp, period) => 1 + amp * Math.sin((2 * Math.PI * t) / (period || 3)),
    h(html) { const tpl = document.createElement('template'); tpl.innerHTML = html; return tpl.content; },
    scene(id, def) { scenes[id] = def; },
    score() {},
    stage: null,
  };
  window.kit = kit;

  window.startFilm = function (cfg) {
    const root = document.getElementById('stage');
    const list = cfg.scenes.map((s) => {
      const layer = document.createElement('div');
      layer.className = 'layer';
      root.appendChild(layer);
      const def = Object.create(scenes[s.id]);
      kit.stage = layer;
      def.init(kit);
      return { id: s.id, name: s.name, dur: s.dur, layer, def };
    });
    let acc = 0;
    list.forEach((s) => { s.start = acc; acc += s.dur; });
    const total = acc;

    const fit = () => {
      const k = Math.min(innerWidth / 1920, innerHeight / 1080);
      root.style.transform = 'translate(' + (innerWidth - 1920 * k) / 2 + 'px,' + (innerHeight - 1080 * k) / 2 + 'px) scale(' + k + ')';
    };
    addEventListener('resize', fit); fit();

    const ui = document.getElementById('ui'), btn = document.getElementById('play'), bar = document.getElementById('bar'),
      time = document.getElementById('time'), chap = document.getElementById('chap'), big = document.getElementById('big');
    bar.max = total; bar.step = 0.01;
    const ticks = document.getElementById('ticks');
    list.slice(1).forEach((s) => { const i = document.createElement('i'); i.style.left = (100 * s.start / total) + '%'; ticks.appendChild(i); });
    const fmt = (x) => Math.floor(x / 60) + ':' + String(Math.floor(x % 60)).padStart(2, '0');

    let T = 0, playing = false, last = 0;
    function draw() {
      let cur = list[list.length - 1];
      for (const s of list) if (T < s.start + s.dur) { cur = s; break; }
      list.forEach((s) => { s.layer.style.display = s === cur ? '' : 'none'; });
      cur.def.render(Math.min(T - cur.start, cur.dur - 1e-3));
      bar.value = T;
      time.textContent = fmt(T) + ' / ' + fmt(total);
      chap.textContent = cur.name;
    }
    function setPlaying(p) {
      playing = p;
      btn.textContent = p ? '❚❚' : '▶';
      btn.setAttribute('aria-label', p ? 'Tạm dừng' : 'Phát');
      big.hidden = p;
      ui.classList.toggle('paused', !p);
      if (p) { if (T >= total - 0.01) T = 0; last = performance.now(); requestAnimationFrame(tick); }
    }
    function tick(now) {
      if (!playing) return;
      T += (now - last) / 1000; last = now;
      if (T >= total) { T = total; draw(); setPlaying(false); return; }
      draw(); requestAnimationFrame(tick);
    }
    // Toàn màn hình: dùng Fullscreen API (cả bản webkit cho iPad/Safari cũ);
    // trình duyệt không hỗ trợ (iPhone) thì mở video sang tab riêng.
    const fsBtn = document.getElementById('fs'), de = document.documentElement;
    const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
    const fsOn = de.requestFullscreen || de.webkitRequestFullscreen;
    const fsOff = document.exitFullscreen || document.webkitExitFullscreen;
    fsBtn.onclick = () => {
      if (fsEl()) { fsOff.call(document); return; }
      const canFs = fsOn && (document.fullscreenEnabled || document.webkitFullscreenEnabled);
      if (canFs) { const r = fsOn.call(de); if (r && r.catch) r.catch(() => {}); }
      else if (window.top !== window) window.open(location.href, '_blank');
    };
    const fsSync = () => {
      const on = !!fsEl();
      fsBtn.textContent = on ? '✕' : '⛶';
      fsBtn.setAttribute('aria-label', on ? 'Thoát toàn màn hình' : 'Toàn màn hình');
      fsBtn.title = fsBtn.getAttribute('aria-label');
      fit();
    };
    document.addEventListener('fullscreenchange', fsSync);
    document.addEventListener('webkitfullscreenchange', fsSync);
    addEventListener('keydown', (e) => { if (e.key === 'f' || e.key === 'F') fsBtn.click(); });
    btn.onclick = () => setPlaying(!playing);
    big.onclick = () => setPlaying(true);
    root.onclick = () => setPlaying(!playing);
    bar.oninput = () => { T = +bar.value; draw(); };
    addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); setPlaying(!playing); } });
    const q = +new URLSearchParams(location.search).get('t');
    if (q > 0) { T = Math.min(q, total); draw(); return; } // ?t=giây: mở sẵn ở khung hình đó
    T = Math.min(2, list[0].dur * 0.8); draw(); T = 0; bar.value = 0; time.textContent = fmt(0) + ' / ' + fmt(total);
  };
})();
