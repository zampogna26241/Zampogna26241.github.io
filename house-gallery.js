const houseGallery = document.querySelector('.house-gallery');
const houseGalleryDialog = houseGallery.querySelector('dialog');

if (typeof houseGalleryDialog.showModal === 'function') {
  const featured = houseGallery.querySelector('.house-gallery-featured');
  const more = houseGallery.querySelector('.house-gallery-more');
  const openButton = houseGallery.querySelector('.house-gallery-open');
  const images = [...houseGallery.querySelectorAll('.house-gallery-grid img')];
  const viewerImage = houseGalleryDialog.querySelector('img');
  const description = houseGalleryDialog.querySelector('figcaption');
  let current = 0;

  function showPhoto(index) {
    current = (index + images.length) % images.length;
    const image = images[current];
    const caption = image.closest('figure').querySelector('figcaption').textContent;
    viewerImage.alt = image.alt;
    viewerImage.src = image.src;
    description.textContent = `${current + 1} of ${images.length} · ${caption}`;
  }

  function openGallery(index) {
    showPhoto(index);
    houseGalleryDialog.showModal();
  }

  featured.querySelectorAll('figure').forEach((figure, index) => {
    const thumbnail = document.createElement('button');
    thumbnail.type = 'button';
    thumbnail.className = 'house-gallery-thumbnail';
    thumbnail.setAttribute('aria-label', `View photo: ${figure.querySelector('figcaption').textContent}`);
    figure.prepend(thumbnail);
    thumbnail.append(images[index]);
    thumbnail.addEventListener('click', () => openGallery(index));
  });

  openButton.addEventListener('click', () => openGallery(0));
  houseGalleryDialog.querySelector('[data-gallery-previous]').addEventListener('click', () => showPhoto(current - 1));
  houseGalleryDialog.querySelector('[data-gallery-next]').addEventListener('click', () => showPhoto(current + 1));
  houseGalleryDialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  more.hidden = true;
  openButton.hidden = false;
}
