/* === Орбита · Reveal on scroll === */
window.Reveal = (function () {
  let observer = null;

  function ensureObserver() {
    if (observer) return observer;
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    return observer;
  }

  function scan() {
    const obs = ensureObserver();
    document.querySelectorAll('.reveal:not(.reveal--visible)').forEach((el, i) => {
      // staggered delay по data-stagger или по индексу
      const delay = el.dataset.stagger != null
        ? parseInt(el.dataset.stagger, 10)
        : Math.min(i * 60, 300);
      el.style.transitionDelay = `${delay}ms`;
      obs.observe(el);
    });
  }

  function refresh() {
    // Если в новой секции есть .reveal — пересканировать
    setTimeout(scan, 50);
  }

  return { scan, refresh };
})();
