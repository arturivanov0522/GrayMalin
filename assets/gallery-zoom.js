const zoomImage = (event) => {
  const target = event.target;
  const zoomContainer = document.createElement('div');
  const zoomWrapper = document.createElement('div');

  zoomContainer.classList.add('zoom-container');
  zoomWrapper.classList.add('zoom-wrapper');

  // Clone the clicked image and append it to the zoom wrapper
  zoomWrapper.appendChild(target.cloneNode(true));

  // Set initial dimensions based on the clicked image
  const { width, height } = target.getBoundingClientRect();
  zoomWrapper.style.width = `${width}px`;
  zoomWrapper.style.height = `${height}px`;

  zoomContainer.appendChild(zoomWrapper);
  document.body.appendChild(zoomContainer);

  setTimeout(() => {
    zoomWrapper.style.transform = 'scale(1.5)';
  });

  const cancelZoom = (event) => {
    zoomWrapper.style.transform = 'scale(1)';
    setTimeout(() => {
      zoomContainer.remove();
    }, 150);
    zoomContainer.removeEventListener('click', cancelZoom);
    document.removeEventListener('mousedown', cancelZoom);
    document.removeEventListener('mouseup', cancelZoom);
    document.removeEventListener('wheel', handleWheel);
    document.removeEventListener('keydown', cancelZoom);
  };

  const handleWheel = (event) => {
    if (event.ctrlKey || event.deltaMode !== 0) {
      return;
    }
    cancelZoom();
  };

  zoomContainer.addEventListener('click', cancelZoom);
  document.addEventListener('mousedown', cancelZoom);
  document.addEventListener('mouseup', cancelZoom);
  document.addEventListener('wheel', handleWheel);
  document.addEventListener('keydown', cancelZoom);
};

if (window.matchMedia('(min-width: 769px)').matches) {
  document.querySelectorAll('.main-product-gallery img').forEach(image => {
    image.addEventListener('click', zoomImage);
  });
}
