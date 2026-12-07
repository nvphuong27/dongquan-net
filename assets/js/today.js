/* Ô "Hôm nay con học gì" ở trang chủ.
   Đọc dữ liệu TIMETABLE từ /timetable/timetable.js (cùng nguồn với trang Thời khoá biểu).
   Sau 17h hoặc cuối tuần thì hiện ngày học kế tiếp. */
(function () {
  const box = document.getElementById('today');
  if (!box || typeof TIMETABLE === 'undefined') return;

  const now = new Date();
  const days = TIMETABLE.days;
  let target = new Date(now), label = 'Hôm nay con học gì';
  const isSchool = (d) => days.some((x) => x.jsDay === d.getDay());
  if (!isSchool(target) || now.getHours() >= 17) {
    do { target.setDate(target.getDate() + 1); } while (!isSchool(target));
    const diff = Math.round((new Date(target.toDateString()) - new Date(now.toDateString())) / 864e5);
    label = diff === 1 ? 'Ngày mai con học gì' : 'Buổi học tới';
  }
  const di = days.findIndex((x) => x.jsDay === target.getDay());
  const day = days[di];
  const dd = String(target.getDate()).padStart(2, '0') + '/' + String(target.getMonth() + 1).padStart(2, '0');

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  box.innerHTML = '';
  box.appendChild(el('h2', null, label));
  box.appendChild(el('p', 'today-date', day.label + ', ' + dd + ' · ' + TIMETABLE.className));

  TIMETABLE.sessions.forEach((session) => {
    const lessons = session.rows.map((row, ri) => ({ c: row[di], n: ri + 1 })).filter((x) => x.c);
    if (!lessons.length) return;
    const h = el('h3', null, session.label);
    const time = (session.timeByDay && session.timeByDay[day.key]) || session.time;
    if (time) h.appendChild(el('small', null, time));
    box.appendChild(h);
    const ol = el('ol');
    lessons.forEach(({ c, n }) => {
      const li = el('li', c.x ? 'x' : null);
      li.appendChild(el('span', 'n', 'T' + n));
      const s = el('span', 's', c.s);
      if (c.x) s.appendChild(el('span', 't', c.t + (c.r ? ' · ' + c.r : '')));
      li.appendChild(s);
      ol.appendChild(li);
    });
    box.appendChild(ol);
  });
  box.appendChild(el('p', 'today-note', 'Nền vàng: tiết của giáo viên bộ môn.'));
  const a = el('a', 'today-link', 'Xem cả tuần');
  a.href = '/timetable/';
  box.appendChild(a);
})();
