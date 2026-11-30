(() => {
  const gallery = document.querySelector('.harvest-gallery');
  const dialog = document.querySelector('#harvest-viewer');
  if (!gallery || !dialog || typeof dialog.showModal !== 'function') return;
  const links = [...gallery.querySelectorAll('.harvest-photo')];
  const stage = dialog.querySelector('.harvest-viewer-stage');
  const counter = dialog.querySelector('[data-harvest-counter]');
  const caption = dialog.querySelector('.harvest-viewer-caption');
  const download = dialog.querySelector('[data-harvest-file]');
  let current = 0;
  let opener;
  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const frame = document.createElement('div');
    frame.className = 'harvest-frame';
    frame.style.setProperty('--photo-ratio', link.querySelector('.harvest-crop').style.getPropertyValue('--photo-ratio'));
    const crop = link.querySelector('.harvest-crop').cloneNode(true);
    crop.querySelector('img').removeAttribute('loading');
    frame.append(crop);
    stage.replaceChildren(frame);
    counter.textContent = `Photo ${current + 1} of ${links.length}`;
    caption.textContent = link.querySelector('img').alt;
    download.href = link.href;
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    show(index);
    dialog.showModal();
  }));
  dialog.querySelector('[data-harvest-close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-harvest-prev]').addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-harvest-next]').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { stage.replaceChildren(); opener?.focus(); });
})();
