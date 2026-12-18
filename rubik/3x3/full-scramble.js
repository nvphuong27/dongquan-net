/* Scramble toàn khối 3x3: 20 bước xoay ngẫu nhiên (không xoay cùng một mặt hai lần liền,
   không kiểu R L R), kèm hình 6 mặt sau khi xáo để tự kiểm tra.
   Cầm khối: vàng trên, xanh lá trước (nên đỏ bên trái, cam bên phải, trắng dưới). */
(function () {
  const root = document.getElementById('full-scramble');
  if (!root) return;

  const LEN = 20;
  // mặt: trục (0=x phải, 1=y trên, 2=z trước) và chiều
  const FACES = { R: [0, 1], L: [0, -1], U: [1, 1], D: [1, -1], F: [2, 1], B: [2, -1] };
  const COLOR = { U: '#FFD23F', D: '#FFFFFF', F: '#2FA84F', B: '#2F6FD6', L: '#E5484D', R: '#FF8A3D' };
  const SUFFIX = ['', '′', '2'];

  function makeScramble(){
    const out = [];
    let last = null, prev = null;   // hai mặt vừa xoay
    while (out.length < LEN){
      const f = 'RLUDFB'[Math.floor(Math.random() * 6)];
      if (f === last) continue;
      // R L R: mặt thứ ba cùng trục với hai mặt trước là thừa
      if (prev && f === prev && FACES[f][0] === FACES[last][0]) continue;
      out.push(f + SUFFIX[Math.floor(Math.random() * 3)]);
      prev = last; last = f;
    }
    return out;
  }

  /* --- mô phỏng khối: mỗi ô màu có vị trí khối con p và hướng n --- */
  function solved(){
    const st = [];
    Object.keys(FACES).forEach(f => {
      const [a, s] = FACES[f];
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++){
        const p = [0, 0, 0], n = [0, 0, 0];
        p[a] = s; n[a] = s;
        const [b, c] = [0, 1, 2].filter(k => k !== a);
        p[b] = i; p[c] = j;
        st.push({ p, n, c: f });
      }
    });
    return st;
  }
  // xoay 90° theo chiều kim đồng hồ khi nhìn từ phía mặt đó: quay -90° quanh vector s·trục
  const rot = (v, a, s) => {
    const u = [0, 0, 0]; u[a] = s;
    const cross = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    return [0, 1, 2].map(k => -cross[k] + u[k] * dot);
  };
  function apply(st, move){
    const [a, s] = FACES[move[0]];
    const turns = move[1] === '2' ? 2 : move[1] === '′' ? 3 : 1;
    st.forEach(x => {
      if (x.p[a] !== s) return;
      for (let t = 0; t < turns; t++){ x.p = rot(x.p, a, s); x.n = rot(x.n, a, s); }
    });
  }

  /* --- vẽ hình trải 6 mặt --- */
  const NET = { U: [1, 0], L: [0, 1], F: [1, 1], R: [2, 1], B: [3, 1], D: [1, 2] };
  const cell = (face, p) => {          // [cột, hàng] trong mặt 3x3 khi nhìn từ ngoài vào
    const [x, y, z] = p;
    switch (face){
      case 'F': return [x + 1, 1 - y];
      case 'B': return [1 - x, 1 - y];
      case 'R': return [1 - z, 1 - y];
      case 'L': return [z + 1, 1 - y];
      case 'U': return [x + 1, z + 1];
      case 'D': return [x + 1, 1 - z];
    }
  };
  const faceOf = n => Object.keys(FACES).find(f => n[FACES[f][0]] === FACES[f][1]);

  function svg(st){
    const S = 22, G = 6, rects = [];
    st.forEach(x => {
      const f = faceOf(x.n);
      const [col, row] = cell(f, x.p);
      const X = NET[f][0] * (3 * S + G) + col * S + 2, Y = NET[f][1] * (3 * S + G) + row * S + 2;
      rects.push(`<rect x="${X}" y="${Y}" width="${S - 3}" height="${S - 3}" rx="3" fill="${COLOR[x.c]}" stroke="#1C1B4D" stroke-width="1.5"/>`);
    });
    const W = 4 * (3 * S + G) + 2, H = 3 * (3 * S + G) + 2;
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W * 1.5}px" role="img" aria-label="Hình 6 mặt sau khi làm scramble">${rects.join('')}</svg>`;
  }

  const h = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const card = h('div', 'tr-card');
  const lab = h('p', 'tr-lab');
  const scr = h('p', 'tr-scr');
  const btns = h('div', 'tr-btns');
  const bNew = h('button', 'btn accent', '🔀 Scramble mới');
  const bShow = h('button', 'btn', '👀 Xem hình sau khi xáo');
  bNew.type = bShow.type = 'button';
  btns.append(bNew, bShow);
  const pic = h('div', 'fs-pic');
  pic.hidden = true;
  card.append(lab, scr, btns, pic);
  root.appendChild(card);

  let count = 0, moves = [];
  function next(){
    moves = makeScramble();
    count++;
    lab.textContent = 'Scramble ' + count + ' · ' + LEN + ' bước · cầm vàng trên, xanh lá trước';
    scr.textContent = moves.join(' ');
    pic.hidden = true;
    bShow.disabled = false;
  }
  function reveal(){
    const st = solved();
    moves.forEach(m => apply(st, m));
    pic.innerHTML = svg(st);
    pic.appendChild(h('span', 'tr-cap', 'Giữa: mặt trước (xanh lá) · trên: vàng · trái: đỏ · phải: cam · ngoài cùng bên phải: mặt sau · dưới: trắng'));
    pic.hidden = false;
    bShow.disabled = true;
  }
  bNew.addEventListener('click', next);
  bShow.addEventListener('click', reveal);
  next();
})();
