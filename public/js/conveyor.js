
document.addEventListener('DOMContentLoaded', () => {
  const conveyorWrapper = document.querySelector('.conveyor-wrapper');
  const conveyorBelt = document.querySelector('.conveyor-belt');

  if (!conveyorWrapper || !conveyorBelt) {
    return;
  }

  if (!conveyorBelt.dataset.duplicated) {
    const cards = conveyorBelt.querySelectorAll('.card');
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      conveyorBelt.appendChild(clone);
    });
    conveyorBelt.dataset.duplicated = 'true';
  }

  let isDragging = false;
  let startX = 0;
  let startOffset = 0;
  let animationFrameId = 0;
  let currentX = 0;
  let halfWidth = 0;
  const scrollSpeed = 0.45; // pixels per frame (positive moves right)

  const updateHalfWidth = () => {
    halfWidth = conveyorBelt.scrollWidth / 2;
  };

  const normalizePosition = () => {
    if (!halfWidth) return;
    currentX = currentX % halfWidth;
    if (currentX > 0) {
      currentX -= halfWidth;
    }
  };

  const animateScroll = () => {
    currentX += scrollSpeed;
    if (currentX >= 0) {
      currentX -= halfWidth;
    }
    conveyorBelt.style.transform = `translate3d(${currentX}px, 0, 0)`;
    animationFrameId = requestAnimationFrame(animateScroll);
  };

  const startAnimation = () => {
    cancelAnimationFrame(animationFrameId);
    if (!halfWidth) {
      updateHalfWidth();
      normalizePosition();
    }
    animationFrameId = requestAnimationFrame(animateScroll);
  };

  const stopAnimation = () => {
    cancelAnimationFrame(animationFrameId);
  };

  const onPointerDown = (event) => {
    isDragging = true;
    conveyorWrapper.classList.add('grabbing');
    stopAnimation();
    startX = event.clientX;
    startOffset = currentX;
    conveyorWrapper.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!isDragging) return;
    const delta = event.clientX - startX;
    currentX = startOffset + delta * 1.6;
    conveyorBelt.style.transform = `translate3d(${currentX}px, 0, 0)`;
  };

  const onPointerUp = (event) => {
    if (!isDragging) return;
    isDragging = false;
    conveyorWrapper.classList.remove('grabbing');
    conveyorWrapper.releasePointerCapture(event.pointerId);
    normalizePosition();
    startAnimation();
  };

  conveyorWrapper.addEventListener('pointerdown', onPointerDown);
  conveyorWrapper.addEventListener('pointermove', onPointerMove);
  conveyorWrapper.addEventListener('pointerup', onPointerUp);
  conveyorWrapper.addEventListener('pointerleave', onPointerUp);
  conveyorWrapper.addEventListener('pointercancel', onPointerUp);

  window.addEventListener('resize', () => {
    updateHalfWidth();
    normalizePosition();
    conveyorBelt.style.transform = `translate3d(${currentX}px, 0, 0)`;
  });

  updateHalfWidth();
  startAnimation();
});
                                                                                                                                                                                              
