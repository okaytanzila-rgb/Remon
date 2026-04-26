interface CountUpOptions {
  duration?: number;
  start?: number;
  end: number;
}

export function countUp(element: HTMLElement, options: CountUpOptions) {
  const { duration = 1500, start = 0, end } = options;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    element.textContent = end.toLocaleString();
    return;
  }

  const startTime = performance.now();
  const range = end - start;

  function update(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + range * easeOut);
    
    element.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = end.toLocaleString();
    }
  }

  requestAnimationFrame(update);
}

export function initCountUp() {
  const statNumbers = document.querySelectorAll('.stat-card__number');
  
  statNumbers.forEach((element) => {
    const target = parseInt(element.getAttribute('data-target') || '0', 10);
    
    let current = 0;
    const increment = target / 50;
    const duration = 1500;
    const stepTime = duration / 50;
    
    const counter = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(counter);
      }
      element.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
  });
}
