/* === Орбита · KPI-счётчики === */
window.Counters = (function () {
  function animate(el, to, duration = 800) {
    if (el.dataset.counted) return;
    const start = performance.now();
    const isFloat = !Number.isInteger(to);
    const from = 0;
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      // ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const value = from + (to - from) * eased;
      el.textContent = isFloat ? value.toFixed(1) : Math.round(value).toString();
      if (t < 1) requestAnimationFrame(tick);
      else {
        el.textContent = isFloat ? to.toFixed(1) : to.toString();
        el.dataset.counted = '1';
      }
    }
    requestAnimationFrame(tick);
  }

  function scan() {
    document.querySelectorAll('[data-counter]').forEach((el) => {
      if (el.dataset.counted) return;
      const value = parseFloat(el.dataset.counter);
      if (Number.isNaN(value)) return;
      // Запускаем только если элемент видим
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        animate(el, value);
      } else {
        // Observer для отложенного старта
        const obs = new IntersectionObserver((entries, o) => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              animate(el, value);
              o.unobserve(el);
            }
          });
        }, { threshold: 0.1 });
        obs.observe(el);
      }
    });
  }

  return { scan, animate };
})();
