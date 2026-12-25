(() => {
  const dialog = document.querySelector('#photo-lightbox');
  const largeImage = document.querySelector('#photo-lightbox-image');
  const closeButton = document.querySelector('.photo-lightbox-close');

  if (!dialog || !largeImage || typeof dialog.showModal !== 'function') return;

  document.querySelectorAll('[data-photo]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const image = link.querySelector('img');
      largeImage.src = link.href;
      largeImage.alt = image?.alt || '';
      dialog.showModal();
    });
  });

  closeButton?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    largeImage.removeAttribute('src');
    largeImage.alt = '';
  });
})();
