(() => {
  const viewer = document.querySelector('.br-viewer');
  if (!viewer || !viewer.showModal) return;

  const photos = [...document.querySelectorAll('.beyond .br-photo')];
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('[aria-live]');
  let index = 0;

  function show(n) {
    index = (n + photos.length) % photos.length;
    const link = photos[index];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption;
  }

  photos.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      show(i);
      viewer.showModal();
    });
  });
  viewer.querySelector('.br-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.br-prev').addEventListener('click', () => show(index - 1));
  viewer.querySelector('.br-next').addEventListener('click', () => show(index + 1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
