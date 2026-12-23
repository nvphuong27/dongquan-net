/* =========================================================
   Dec-2026 · setlist 2 đêm nhạc (18h – 22h)
   songs = bài cho ca sĩ hát; GUITAR = các bài hòa tấu cùng guitar (cả 2 đêm).
   Mỗi bài: t = tên bài, k = tông (keynote), a = ca sĩ (tuỳ chọn),
            sheet = các trang sheet nhạc (tuỳ chọn), ví dụ ['/dec-2026/sheets/bai-1.png', '/dec-2026/sheets/bai-2.png'].
   Thêm sheet: bỏ file vào /dec-2026/sheets/ rồi điền đường dẫn vào sheet.
   ========================================================= */

/* Hòa tấu cùng guitar: cùng một danh sách cho cả 2 đêm */
const GUITAR = [
  { t: 'Winter Sonata',                  k: 'Em' },
  { t: 'Aloha',                          k: 'Am' },
  { t: 'Khi Giấc Mơ Về',                 k: 'Gm' },
  { t: 'Right Here Waiting for You',     k: 'C' },
  { t: 'The Moon Represents My Heart',   k: 'C' },
  { t: 'Người Tình Mùa Đông',            k: 'C' },
  { t: 'River Flows in You',             k: 'F#m' },
  { t: 'Secret Garden',                  k: 'Cm' }
];

const SETLISTS = {
  '24': {
    title: 'Đêm 24/12 · Giáng sinh',
    tab: '24/12 · Giáng sinh',
    href: '/dec-2026/',
    date: 'Thứ 5, 24/12/2026',
    iso: '2026-12-24',
    time: '18h00 – 22h00',
    note: 'Danh sách có thể chưa đủ cho 3 set; sẽ thêm những bài quen thuộc.',
    songs: [
      { t: 'All I Want for Christmas Is You',            k: 'G', sheet: ['/dec-2026/sheets/all-i-want-for-christmas-is-you-1.png?v=2', '/dec-2026/sheets/all-i-want-for-christmas-is-you-2.png?v=2'] },
      { t: 'Last Christmas',                              k: 'D' },
      { t: 'Snowman',                                     k: 'Db', sheet: '/dec-2026/sheets/snowman-1.png' },
      { t: "It's Beginning to Look a Lot Like Christmas", k: 'Eb / D#' },
      { t: 'Have Yourself a Merry Little Christmas',      k: 'F# / Gb' },
      { t: 'O Holy Night',                                k: 'C', sheet: '/dec-2026/sheets/o-holy-night-1.png?v=2' },
      { t: 'Silent Night',                                k: 'G' },
      { t: 'Jingle Bells',                                k: 'C' },
      { t: 'Jingle Bell Rock',                            k: 'C', sheet: '/dec-2026/sheets/jingle-bell-rock-1.png?v=2' },
      { t: 'Feliz Navidad',                               k: 'E' },
      { t: 'Santa Claus Is Coming to Town',               k: 'A' },
      { t: 'We Wish You a Merry Christmas',               k: 'D' },
      { t: "Rockin' Around the Christmas Tree",           k: 'F', sheet: '/dec-2026/sheets/rockin-around-the-christmas-tree-1.png' },
      { t: 'Joy to the World',                            k: 'B' },
      { t: 'White Christmas',                             k: 'F#', sheet: '/dec-2026/sheets/white-christmas-1.png' },
      { t: 'You Are the Reason',                          k: 'Bb', sheet: '/dec-2026/sheets/you-are-the-reason-1.png' },
      { t: 'Perfect',                                     k: 'C' },
      { t: 'Mistletoe',                                   k: 'B', sheet: '/dec-2026/sheets/mistletoe-1.png' },
      { t: 'Santa Baby',                                  k: 'C', sheet: '/dec-2026/sheets/santa-baby-1.png' }
    ]
  },
  '31': {
    title: 'Đêm 31/12 · Giao thừa',
    tab: '31/12 · Giao thừa',
    href: '/dec-2026/31/',
    date: 'Thứ 5, 31/12/2026',
    iso: '2026-12-31',
    time: '18h00 – 22h00',
    songs: [
      { t: 'Cheri Cheri Lady',                 k: 'C#m' },
      { t: 'Careless Whisper',                 k: 'Em' },
      { t: 'Happy',                            k: 'Em' },
      { t: 'Un-Break My Heart',                k: 'B', sheet: ['/dec-2026/sheets/unbreak-my-heart-1.png', '/dec-2026/sheets/unbreak-my-heart-2.png'] },
      { t: 'Happy New Year',                   k: 'F', sheet: '/dec-2026/sheets/happy-new-year-1.png' },
      { t: 'We Are the Champions',             k: 'Cm' },
      { t: 'A Sky Full of Stars',              k: 'D#m', sheet: '/dec-2026/sheets/a-sky-full-of-stars-1.png' },
      { t: 'Jolene',                           k: 'Am' },
      { t: 'Close to You',                     k: 'G' },
      { t: 'Sway',                             k: 'Bb / Am' },
      { t: 'Viva La Vida',                     k: 'Bb' },
      { t: 'Vienna',                           k: 'Bb',  a: 'Billy Joel', sheet: '/dec-2026/sheets/vienna-1.png' },
      { t: "Can't Help Falling in Love",       k: 'C' },
      { t: '...Baby One More Time',            k: 'Cm', sheet: '/dec-2026/sheets/baby-one-more-time-1.png' },
      { t: 'Quando, Quando, Quando',           k: 'Eb', sheet: '/dec-2026/sheets/quando-quando-quando-1.png' },
      { t: 'Paroles, Paroles, Paroles',        k: 'Em', sheet: '/dec-2026/sheets/paroles-paroles.png' },
      { t: 'Let It Be',                        k: 'D' },
      { t: 'Imagine',                          k: 'E', sheet: '/dec-2026/sheets/imagine-1.png' },
      { t: 'Yesterday',                        k: 'G' },
      { t: 'Mamma Mia',                        k: 'D' },
      { t: 'Set Fire to the Rain',             k: 'Cm', sheet: '/dec-2026/sheets/set-fire-to-the-rain-1.png' },
      { t: 'Gimme! Gimme! Gimme!',             k: 'A / Dm', sheet: '/dec-2026/sheets/gimme-gimme-gimme-1.png' },
      { t: 'Valerie',                          k: 'D' },
      { t: 'Back to Black',                    k: 'D / Dm', sheet: '/dec-2026/sheets/back-to-black-1.png' },
      { t: "Don't Look Back in Anger",         k: 'C', sheet: '/dec-2026/sheets/dont-look-back-in-anger-1.png' },
      { t: 'I Will Survive',                   k: 'Gm' },
      { t: 'Just the Two of Us',               k: 'Am' },
      { t: 'Flowers',                          k: 'Bm / Am' },
      { t: 'Watermelon Sugar',                 k: 'F#m / A' },
      { t: 'Until I Found You',                k: 'C', sheet: '/dec-2026/sheets/until-i-found-you-1.png' },
      { t: "Can't Take My Eyes Off You",       k: 'G' },
      { t: 'Cheap Thrills',                    k: 'F#m' },
      { t: 'Fly Me to the Moon',               k: 'Em' },
      { t: 'Have You Ever Seen the Rain',      k: 'D' },
      { t: 'I Hate Myself for Loving You',     k: 'Em' },
      { t: 'La Vie en Rose',                   k: 'F' },
      { t: 'My Love',                          k: 'E / Fm?' },
      { t: 'Summertime Sadness',               k: 'Em', sheet: '/dec-2026/sheets/summertime-sadness-1.png' },
      { t: 'Take Me Home, Country Roads',      k: 'C', sheet: '/dec-2026/sheets/take-me-home-country-roads-1.png' },
      { t: 'Que Sera, Sera',                   k: 'C', sheet: '/dec-2026/sheets/que-sera-sera-1.png' },
      { t: "You're Still the One",             k: 'C', sheet: ['/dec-2026/sheets/youre-still-the-one-1.png', '/dec-2026/sheets/youre-still-the-one-2.png'] }
    ]
  }
};

/* ------------------------- render ------------------------- */
(function () {
  const night = document.body.dataset.night;
  const show = SETLISTS[night];
  const otherKey = night === '24' ? '31' : '24';
  const other = SETLISTS[otherKey];
  if (!show) return;

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  // bỏ dấu + chữ thường + bỏ ký tự đặc biệt để "cant help" vẫn ra "Can't Help"
  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9#]+/g, ' ').trim();
  const keyTokens = k => k.split('/').map(x => x.replace('?', '').trim().toLowerCase()).filter(Boolean);

  function matches(song, q){
    if (!q) return true;
    const raw = q.trim().toLowerCase();
    if (keyTokens(song.k).includes(raw)) return true;            // tìm theo tông: "Cm", "F#"
    const n = norm(q);
    return n !== '' && norm(song.t + ' ' + (song.a || '')).includes(n);
  }

  // xem sheet: các trang xếp dọc, cuộn để đọc; đóng bằng ✕ hoặc Esc
  let viewer = null;
  function closeSheet(){
    if (!viewer) return;
    viewer.remove(); viewer = null;
    document.documentElement.classList.remove('sl-open');
  }
  function openSheet(song, pages){
    closeSheet();
    viewer = el('div', 'sl-viewer');
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-label', 'Sheet ' + song.t);
    const bar = el('div', 'sl-viewer-bar');
    bar.appendChild(el('span', 'sl-viewer-title', song.t + (song.k ? ' · ' + song.k : '')));
    const x = el('button', 'sl-viewer-close', '✕');
    x.type = 'button'; x.setAttribute('aria-label', 'Đóng');
    x.addEventListener('click', closeSheet);
    bar.appendChild(x);
    viewer.appendChild(bar);
    const pagesBox = el('div', 'sl-viewer-pages');
    pages.forEach((src, i) => {
      const img = el('img');
      img.src = src; img.alt = song.t + ' — trang ' + (i + 1) + '/' + pages.length;
      pagesBox.appendChild(img);
    });
    viewer.appendChild(pagesBox);
    document.body.appendChild(viewer);
    document.documentElement.classList.add('sl-open');
    x.focus();
  }

  function row(song, i, tag){
    const li = el('li', 'sl-row');
    li.appendChild(el('span', 'sl-no', String(i + 1)));
    const body = el('div', 'sl-body');
    body.appendChild(el('span', 'sl-title', song.t));
    if (song.a) body.appendChild(el('span', 'sl-artist', song.a));
    if (tag) body.appendChild(el('span', 'sl-tag', tag));
    li.appendChild(body);
    li.appendChild(el('span', 'sl-key' + (song.k ? '' : ' is-empty'), song.k || 'chưa có tông'));
    if (song.sheet){
      const pages = [].concat(song.sheet);
      const b = el('button', 'sl-sheet', '📄 Sheet' + (pages.length > 1 ? ' · ' + pages.length + ' trang' : ''));
      b.type = 'button';
      b.addEventListener('click', () => openSheet(song, pages));
      li.appendChild(b);
    } else {
      li.appendChild(el('span', 'sl-sheet is-empty', 'Chưa có sheet'));
    }
    return li;
  }

  // thông tin đêm diễn
  const info = document.getElementById('sl-info');
  const [y, m, d] = show.iso.split('-').map(Number);
  const now = new Date();
  const days = Math.round((new Date(y, m - 1, d) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  const left = days > 1 ? 'Còn ' + days + ' ngày' : days === 1 ? 'Ngày mai' : days === 0 ? 'Hôm nay 🎤' : 'Đã diễn';
  const sessions = [
    { id: 'ca-si-hat', short: '🎤 Ca sĩ hát', label: '🎤 Ca sĩ hát', songs: show.songs },
    { id: 'hoa-tau-guitar', short: '🎸 Hòa tấu guitar', label: '🎸 Hòa tấu cùng guitar', songs: GUITAR }
  ];
  const total = sessions.reduce((a, x) => a + x.songs.length, 0);
  [['Ngày', show.date], ['Giờ', show.time], ['Số bài', show.songs.length + ' hát · ' + GUITAR.length + ' hòa tấu'], ['Đếm ngược', left]].forEach(([k, v]) => {
    const item = el('div', 'tt-meta-item');
    item.appendChild(el('span', 'tt-meta-key', k));
    item.appendChild(el('span', 'tt-meta-val', v));
    info.appendChild(item);
  });
  if (show.note) document.getElementById('sl-note').textContent = show.note;

  const host = document.getElementById('sl-sessions');
  // lối tắt tới từng phần, để phần hòa tấu không bị khuất dưới danh sách dài
  const jump = el('nav', 'sl-jump');
  jump.setAttribute('aria-label', 'Các phần');
  sessions.forEach(ses => {
    const a = el('a', null, ses.short + ' · ' + ses.songs.length);
    a.href = '#' + ses.id;
    jump.appendChild(a);
  });
  host.before(jump);
  const count = document.getElementById('sl-count');
  const otherBox = document.getElementById('sl-other');
  const input = document.getElementById('sl-search');

  // các nhóm để tìm chung cho cả 2 đêm: đêm đang xem trước, rồi đêm kia, rồi hòa tấu (chung 2 đêm)
  const searchGroups = [
    { tag: '🎤 Hát · ' + show.tab.split(' ')[0], songs: show.songs },
    { tag: '🎤 Hát · ' + other.tab.split(' ')[0], songs: other.songs },
    { tag: '🎸 Hòa tấu · cả 2 đêm', songs: GUITAR }
  ];
  const allTotal = searchGroups.reduce((a, g) => a + g.songs.length, 0);

  function render(){
    const q = input.value.trim();
    host.innerHTML = '';
    otherBox.innerHTML = '';
    jump.hidden = !!q;

    if (!q){
      sessions.forEach(ses => {
        const sec = el('section', 'sl-session');
        sec.id = ses.id;
        const h = el('h2', 'sl-session-title', ses.label);
        h.appendChild(el('span', 'sl-session-count', ses.songs.length + ' bài'));
        sec.appendChild(h);
        const ol = el('ol', 'sl-list');
        ses.songs.forEach((s, i) => ol.appendChild(row(s, i)));
        sec.appendChild(ol);
        host.appendChild(sec);
      });
      count.textContent = total + ' bài đêm này';
      return;
    }

    // đang tìm: gộp kết quả của cả 2 đêm vào một danh sách
    const sec = el('section', 'sl-session');
    const ol = el('ol', 'sl-list');
    let n = 0;
    searchGroups.forEach(g => g.songs.forEach((s, i) => {
      if (matches(s, q)){ ol.appendChild(row(s, i, g.tag)); n++; }
    }));
    const h = el('h2', 'sl-session-title', '🔍 Kết quả ở cả 2 đêm');
    h.appendChild(el('span', 'sl-session-count', n + ' bài'));
    sec.appendChild(h);
    if (n) sec.appendChild(ol);
    else sec.appendChild(el('p', 'sl-empty', 'Không có bài nào khớp ở cả 2 đêm.'));
    host.appendChild(sec);
    count.textContent = n + ' / ' + allTotal + ' bài khớp';
  }

  const q0 = new URLSearchParams(location.search).get('q');
  if (q0) input.value = q0;
  input.addEventListener('input', render);
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !viewer && document.activeElement !== input){ e.preventDefault(); input.focus(); }
    if (e.key === 'Escape' && viewer){ closeSheet(); return; }
    if (e.key === 'Escape' && document.activeElement === input){ input.value = ''; render(); }
  });
  input.addEventListener('search', render);
  render();
})();
