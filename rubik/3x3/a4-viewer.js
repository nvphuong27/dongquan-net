/* Bấm vào trang A4 trong bài Rubik -> mở toàn màn hình để đọc.
   Dùng Fullscreen API khi trình duyệt cho phép; iPhone không hỗ trợ thì
   lớp phủ vẫn chiếm trọn màn hình. Đóng bằng nút ✕, phím Esc hoặc nút Back. */
(function () {
  let viewer = null;

  function close() {
    if (!viewer) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    viewer.remove();
    viewer = null;
    document.documentElement.classList.remove('a4-open');
  }

  function open(src, title) {
    close();
    viewer = document.createElement('div');
    viewer.className = 'a4-viewer';
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-modal', 'true');
    viewer.setAttribute('aria-label', title);
    viewer.innerHTML =
      '<button type="button" class="a4-close" aria-label="Đóng">✕</button>' +
      '<iframe class="a4-big" title=""></iframe>';
    const frame = viewer.querySelector('iframe');
    frame.src = src;
    frame.title = title;
    viewer.querySelector('.a4-close').onclick = close;
    document.body.appendChild(viewer);
    document.documentElement.classList.add('a4-open');
    viewer.querySelector('.a4-close').focus();

    const req = viewer.requestFullscreen || viewer.webkitRequestFullscreen;
    if (req) { const r = req.call(viewer); if (r && r.catch) r.catch(() => {}); }
  }

  // Thoát toàn màn hình (Esc) thì đóng luôn lớp phủ.
  const onFs = () => { if (viewer && !(document.fullscreenElement || document.webkitFullscreenElement)) close(); };
  document.addEventListener('fullscreenchange', onFs);
  document.addEventListener('webkitfullscreenchange', onFs);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  document.querySelectorAll('.a4-zoom').forEach((btn) => {
    btn.addEventListener('click', () => open(btn.dataset.src, btn.dataset.title));
  });
})();
