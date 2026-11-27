(() => {
  const root = document.querySelector('.pl-home');
  if (!root) return;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('pl-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    root.querySelectorAll('.pl-product-card,.pl-standard article,.pl-step-grid article').forEach(node => {
      node.classList.add('pl-reveal');
      observer.observe(node);
    });
  }
  root.querySelectorAll('.pl-faq-list details').forEach(item => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      root.querySelectorAll('.pl-faq-list details').forEach(other => {
        if (other !== item) other.open = false;
      });
    });
  });
})();