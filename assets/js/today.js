/* Ô "Today's classes" ở trang chủ (nhãn tiếng Anh, tên môn giữ tiếng Việt như thời khoá biểu).
   Đọc dữ liệu TIMETABLE từ /timetable/timetable.js (cùng nguồn với trang Thời khoá biểu).
   Sau 17h hoặc cuối tuần thì hiện ngày học kế tiếp. */
(function () {
  const box = document.getElementById('today');
  if (!box || typeof TIMETABLE === 'undefined') return;

  const now = new Date();
  const days = TIMETABLE.days;
  let target = new Date(now), label = 'Today’s classes';
  const isSchool = (d) => days.some((x) => x.jsDay === d.getDay());
  if (!isSchool(target) || now.getHours() >= 17) {
    do { target.setDate(target.getDate() + 1); } while (!isSchool(target));
    const diff = Math.round((new Date(target.toDateString()) - new Date(now.toDateString())) / 864e5);
    label = diff === 1 ? 'Tomorrow’s classes' : 'Next school day';
  }
  const di = days.findIndex((x) => x.jsDay === target.getDay());
  const day = days[di];

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  box.innerHTML = '';
  box.appendChild(el('h2', null, label));
  const EN_DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const EN_MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  box.appendChild(el('p', 'today-date', EN_DAY[target.getDay()] + ', ' + EN_MONTH[target.getMonth()] + ' ' + target.getDate() + ' · Class 2/10'));

  TIMETABLE.sessions.forEach((session) => {
    const lessons = session.rows.map((row, ri) => ({ c: row[di], n: ri + 1 })).filter((x) => x.c);
    if (!lessons.length) return;
    const h = el('h3', null, session.key === 'morning' ? 'Morning' : session.key === 'afternoon' ? 'Afternoon' : session.label);
    const time = (session.timeByDay && session.timeByDay[day.key]) || session.time;
    if (time) h.appendChild(el('small', null, time));
    box.appendChild(h);
    const ol = el('ol');
    lessons.forEach(({ c, n }) => {
      const li = el('li', c.x ? 'x' : null);
      li.appendChild(el('span', 'n', 'P' + n));
      const s = el('span', 's', c.s);
      if (c.x) s.appendChild(el('span', 't', c.t + (c.r ? ' · ' + c.r : '')));
      li.appendChild(s);
      ol.appendChild(li);
    });
    box.appendChild(ol);
  });
  box.appendChild(el('p', 'today-note', 'Yellow: lessons with a specialist teacher.'));
  const a = el('a', 'today-link', 'See the whole week');
  a.href = '/timetable/';
  box.appendChild(a);
})();
