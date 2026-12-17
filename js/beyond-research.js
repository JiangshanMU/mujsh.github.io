(() => {
  const viewer = document.querySelector('.br-viewer');
  if (!viewer || !viewer.showModal) return;

  const links = document.querySelectorAll('.beyond .br-photo');
  let photos = [];
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('[aria-live]');
  let index = 0;

  function show(n) {
    index = (n + photos.length) % photos.length;
    const link = photos[index];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption +
      (photos.length > 1 ? '  ·  ' + (index + 1) + ' / ' + photos.length : '');
  }

  links.forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      photos = [...link.closest('.br-row').querySelectorAll('.br-photo')];
      viewer.querySelectorAll('.br-controls button').forEach(button => {
        button.disabled = photos.length < 2;
      });
      show(photos.indexOf(link));
      viewer.showModal();
    });
  });
  viewer.querySelector('.br-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.br-prev').addEventListener('click', () => show(index - 1));
  viewer.querySelector('.br-next').addEventListener('click', () => show(index + 1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  let touchStart;
  image.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  image.addEventListener('touchend', event => {
    if (!touchStart || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) show(index + (dx < 0 ? 1 : -1));
    touchStart = null;
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
