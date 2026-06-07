/* === Орбита · Роутер === */
window.Router = (function () {
  const inits = {};      // { route: initFn }
  const routes = new Set();
  let currentRoute = null;

  function register(route, initFn) {
    inits[route] = initFn;
    routes.add(route);
  }

  function setActive(route) {
    document.querySelectorAll('.route').forEach(s => {
      if (s.dataset.route === route) {
        s.classList.add('route--active');
      } else {
        s.classList.remove('route--active');
      }
    });
    document.querySelectorAll('.sidebar__item').forEach(item => {
      if (item.dataset.route === route) {
        item.classList.add('sidebar__item--active');
      } else {
        item.classList.remove('sidebar__item--active');
      }
    });

    const pageTitle = {
      dashboard:    'Главная',
      learning:     'Обучение',
      career:       'Карьерный симулятор',
      planner:      'Планер дня',
      knowledge:    'База знаний',
      chat:         'Чат с Орбитой',
      mentors:      'Менторы',
      achievements: 'Достижения',
      manager:      'Дашборд руководителя',
      onboarding:   'Онбординг "Дип:код"',
      mobile:       'Мобильное приложение',
      settings:     'Настройки',
    }[route] || 'Орбита';

    const titleEl = document.getElementById('topbarTitle');
    if (titleEl) titleEl.textContent = pageTitle;

    if (inits[route] && !inits[route].__inited) {
      try { inits[route](); inits[route].__inited = true; }
      catch (e) { console.warn(`init ${route} failed`, e); }
    }

    // Анимация route
    const section = document.querySelector(`.route[data-route="${route}"]`);
    if (section) {
      section.style.animation = 'none';
      requestAnimationFrame(() => {
        section.style.animation = '';
      });
    }

    // Reveal observer запустить для новых элементов
    if (window.Reveal && window.Reveal.refresh) {
      window.Reveal.refresh();
    }

    // Counters запустить
    if (window.Counters && window.Counters.scan) {
      window.Counters.scan();
    }

    currentRoute = route;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function go(route) {
    if (!routes.has(route)) {
      console.warn('Unknown route', route);
      route = 'dashboard';
    }
    location.hash = route;
  }

  function fromHash() {
    let h = (location.hash || '#dashboard').slice(1);
    h = h.split('?')[0];
    if (!routes.has(h)) h = 'dashboard';
    setActive(h);
  }

  function init() {
    document.querySelectorAll('[data-route]').forEach(el => {
      if (el.classList.contains('sidebar__item') || el.classList.contains('route-link')) {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          go(el.dataset.route);
        });
      }
      if (el.classList.contains('route')) {
        routes.add(el.dataset.route);
      }
    });
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  return {
    init, register, go,
    current: () => currentRoute,
  };
})();
