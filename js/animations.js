/* 
   AAREFA RIZWAN - GSAP & SCROLL ANIMATION CONTROLLER
*/

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initCounterAnimations();
});

function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-card, .reveal-text');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show immediately
    revealElements.forEach(el => el.classList.add('reveal-visible'));
  }
}

// Counter animation for statistics
function initCounterAnimations() {
  const counters = document.querySelectorAll('.counter-val');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const finalVal = parseInt(target.getAttribute('data-target') || '0', 10);
        let startVal = 0;
        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease Out Quad
          const easeProgress = progress * (2 - progress);
          const currentVal = Math.floor(easeProgress * finalVal);
          
          target.innerText = currentVal + (target.getAttribute('data-suffix') || '');

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            target.innerText = finalVal + (target.getAttribute('data-suffix') || '');
          }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}
