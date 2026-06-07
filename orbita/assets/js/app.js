/* === Орбита · Entry point === */
(function () {
  // Глобальное состояние
  window.AppState = {
    role: 'employee', // 'employee' | 'manager'
  };

  // Ripple на кнопках
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn || btn.dataset.noRipple) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });

  // SVG-градиент для donut (общий)
  function ensureDonutGradient() {
    if (document.getElementById('donut-gradient-svg')) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('id', 'donut-gradient-svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.innerHTML = `
      <defs>
        <linearGradient id="donut-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0055A4"/>
          <stop offset="100%" stop-color="#00B8D9"/>
        </linearGradient>
      </defs>
    `;
    document.body.appendChild(svg);
  }

  // Donut helper
  window.makeDonut = function (percent, size = 96) {
    const stroke = 8;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - percent / 100);
    return `
      <div class="progress--donut" style="width:${size}px;height:${size}px;">
        <svg viewBox="0 0 ${size} ${size}">
          <circle class="donut-bg" cx="${size/2}" cy="${size/2}" r="${r}"></circle>
          <circle class="donut-fg" cx="${size/2}" cy="${size/2}" r="${r}"
                  stroke-dasharray="${c}" stroke-dashoffset="${offset}"></circle>
        </svg>
        <div class="donut-label">${percent}<span style="font-size:14px;color:var(--gz-muted);">%</span></div>
      </div>
    `;
  };

  // Главная инициализация
  document.addEventListener('DOMContentLoaded', () => {
    ensureDonutGradient();

    // Топбар — переключатель роли
    document.querySelectorAll('.topbar__role-btn').forEach(b => {
      b.addEventListener('click', () => {
        document.querySelectorAll('.topbar__role-btn').forEach(x => x.classList.remove('topbar__role-btn--active'));
        b.classList.add('topbar__role-btn--active');
        window.AppState.role = b.dataset.role;
        if (b.dataset.role === 'manager') {
          window.Router.go('manager');
        } else {
          window.Router.go('dashboard');
        }
      });
    });

    // FAB → открыть чат
    const fab = document.getElementById('chatFab');
    if (fab) {
      fab.addEventListener('click', () => {
        if (window.ChatDrawer && window.ChatDrawer.toggle) {
          window.ChatDrawer.toggle();
        } else {
          window.Router.go('chat');
        }
      });
    }

    // Bell-кнопка — демо-тост
    const bell = document.getElementById('bellBtn');
    if (bell) {
      bell.addEventListener('click', () => {
        Toast.info('У вас 3 новых уведомления', 'Перейти в центр уведомлений');
      });
    }

    // Запуск систем
    if (window.Router) window.Router.init();
    if (window.Reveal) window.Reveal.scan();
    if (window.Counters) window.Counters.scan();
    if (window.Search && window.Search.init) window.Search.init();
    if (window.ChatDrawer && window.ChatDrawer.init) window.ChatDrawer.init();

    // Демо-приветствие
    setTimeout(() => {
      Toast.info('Добро пожаловать в Орбиту', 'Нажмите ⌘+K для быстрого поиска', { duration: 5000 });
    }, 800);
  });
})();
