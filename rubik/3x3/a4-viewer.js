/* Bấm vào trang A4 trong bài Rubik -> mở toàn màn hình để đọc.
   Các trang cùng data-group (ví dụ 8 trang CFOP) lật qua lại được bằng nút ‹ ›
   hoặc phím mũi tên. Dùng Fullscreen API khi trình duyệt cho phép; iPhone không
   hỗ trợ thì lớp phủ vẫn chiếm trọn màn hình. Đóng bằng nút ✕ hoặc phím Esc. */
(function () {
  const buttons = Array.from(document.querySelectorAll('.a4-zoom'));
  let viewer = null, list = [], idx = 0;

  function close() {
    if (!viewer) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    viewer.remove();
    viewer = null;
    document.documentElement.classList.remove('a4-open');
  }

  function show(i) {
    idx = Math.max(0, Math.min(list.length - 1, i));
    const b = list[idx];
    const frame = viewer.querySelector('.a4-big');
    frame.src = b.dataset.src;
    frame.title = b.dataset.title;
    viewer.setAttribute('aria-label', b.dataset.title);
    if (list.length > 1) {
      viewer.querySelector('.a4-count').textContent = (idx + 1) + ' / ' + list.length;
      viewer.querySelector('.a4-prev').disabled = idx === 0;
      viewer.querySelector('.a4-next').disabled = idx === list.length - 1;
    }
  }

  function open(btn) {
    close();
    const g = btn.dataset.group;
    list = g ? buttons.filter((b) => b.dataset.group === g) : [btn];
    viewer = document.createElement('div');
    viewer.className = 'a4-viewer';
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-modal', 'true');
    viewer.innerHTML =
      '<iframe class="a4-big"></iframe>' +
      '<button type="button" class="a4-close" aria-label="Đóng">✕</button>' +
      (list.length > 1
        ? '<div class="a4-nav">' +
          '<button type="button" class="a4-prev" aria-label="Trang trước">‹</button>' +
          '<span class="a4-count" aria-live="polite"></span>' +
          '<button type="button" class="a4-next" aria-label="Trang sau">›</button></div>'
        : '');
    viewer.querySelector('.a4-close').onclick = close;
    if (list.length > 1) {
      viewer.querySelector('.a4-prev').onclick = () => show(idx - 1);
      viewer.querySelector('.a4-next').onclick = () => show(idx + 1);
    }
    document.body.appendChild(viewer);
    document.documentElement.classList.add('a4-open');
    show(list.indexOf(btn));
    viewer.querySelector('.a4-close').focus();

    const req = viewer.requestFullscreen || viewer.webkitRequestFullscreen;
    if (req) { const r = req.call(viewer); if (r && r.catch) r.catch(() => {}); }
  }

  // Thoát toàn màn hình (Esc) thì đóng luôn lớp phủ.
  const onFs = () => { if (viewer && !(document.fullscreenElement || document.webkitFullscreenElement)) close(); };
  document.addEventListener('fullscreenchange', onFs);
  document.addEventListener('webkitfullscreenchange', onFs);
  addEventListener('keydown', (e) => {
    if (!viewer) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight' && list.length > 1) show(idx + 1);
    else if (e.key === 'ArrowLeft' && list.length > 1) show(idx - 1);
  });

  buttons.forEach((btn) => btn.addEventListener('click', () => open(btn)));
})();
