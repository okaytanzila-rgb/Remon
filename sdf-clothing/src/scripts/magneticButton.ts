export function initMagneticButtons() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = 'ontouchstart' in window;

  if (prefersReducedMotion || isTouchDevice) {
    return;
  }

  const buttons = document.querySelectorAll('[data-magnetic="true"]');

  buttons.forEach((button) => {
    button.addEventListener('pointermove', (e) => {
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const distance = Math.sqrt(x * x + y * y);
      const maxDistance = 40;

      if (distance < maxDistance) {
        const strength = 1 - distance / maxDistance;
        const moveX = x * strength * 0.15;
        const moveY = y * strength * 0.15;
        
        target.style.transform = `translate(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px)`;
      }
    });

    button.addEventListener('pointerleave', () => {
      const target = button as HTMLElement;
      target.style.transform = '';
    });
  });
}
