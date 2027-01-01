(() => {
  const animationDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250;
  let overlay = null;

  function closeImageViewer() {
    if (!overlay) return;

    const closingOverlay = overlay;
    overlay = null;
    closingOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(() => closingOverlay.remove(), animationDuration);
  }

  function openImageViewer(image) {
    if (overlay) return;

    overlay = document.createElement('div');
    overlay.className = 'image-viewer-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', image.alt || 'Expanded project screenshot');
    overlay.tabIndex = -1;

    const preview = document.createElement('img');
    preview.src = image.currentSrc || image.src;
    preview.alt = image.alt;
    overlay.appendChild(preview);

    overlay.addEventListener('click', closeImageViewer);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => overlay && overlay.classList.add('is-open'));
  }

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;

    const image = event.target.closest([
      'img.zoom-img',
      'img.main-image',
      'img.screenshot-img',
      '.project-visuals img',
      '.screenshot-gallery img',
      '.screenshot-list img',
      '.artifact-box img'
    ].join(','));
    if (!image || image.closest('a, button, dialog')) return;

    if (image.closest('.screenshot-gallery') && document.getElementById('terraform-screenshot-viewer')) return;

    event.preventDefault();
    event.stopPropagation();
    openImageViewer(image);
  }, true);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeImageViewer();
  });
})();
