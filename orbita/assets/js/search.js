/* === Орбита · Cmd+K палитра === */
window.Search = (function () {
  let modal = null;
  let activeIdx = 0;

  const COMMANDS = [
    { icon: 'ti-home',          title: 'Перейти: Главная',           action: () => Router.go('dashboard') },
    { icon: 'ti-message-chatbot', title: 'Открыть чат с Орбитой',     action: () => Router.go('chat') },
    { icon: 'ti-calendar-time', title: 'Открыть планер дня',          action: () => Router.go('planner') },
    { icon: 'ti-book-2',        title: 'Открыть каталог обучения',    action: () => Router.go('learning') },
    { icon: 'ti-route',         title: 'Карьерный симулятор',         action: () => Router.go('career') },
    { icon: 'ti-library',       title: 'Открыть базу знаний',         action: () => Router.go('knowledge') },
    { icon: 'ti-users-group',   title: 'Найти ментора',               action: () => Router.go('mentors') },
    { icon: 'ti-trophy',        title: 'Открыть карту орбиты',        action: () => Router.go('achievements') },
    { icon: 'ti-layout-dashboard', title: 'Дашборд руководителя',     action: () => Router.go('manager') },
    { icon: 'ti-rocket',        title: 'Онбординг стажёра',           action: () => Router.go('onboarding') },
    { icon: 'ti-device-mobile', title: 'Мобильное приложение',        action: () => Router.go('mobile') },

    { icon: 'ti-sparkles', title: 'Спросить Орбиту: правила оформления PR', isAsk: true,
      action: () => askOrbit('pr') },
    { icon: 'ti-sparkles', title: 'Спросить Орбиту: путь к тех-лиду', isAsk: true,
      action: () => askOrbit('techlead') },
    { icon: 'ti-sparkles', title: 'Спросить Орбиту: спланировать день', isAsk: true,
      action: () => askOrbit('plan') },
    { icon: 'ti-sparkles', title: 'Спросить Орбиту: конфликт с коллегой', isAsk: true,
      action: () => askOrbit('conflict') },
    { icon: 'ti-sparkles', title: 'Спросить Орбиту: 152-ФЗ', isAsk: true,
      action: () => askOrbit('security') },
  ];

  function askOrbit(key) {
    Router.go('chat');
    setTimeout(() => {
      const c = document.getElementById('chatMessages');
      if (c) ChatEngine.sendByKey(c, key);
    }, 200);
  }

  function build() {
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'cmdk-backdrop';
    modal.innerHTML = `
      <div class="cmdk">
        <div class="cmdk__input-wrap">
          <i class="ti ti-search"></i>
          <input class="cmdk__input" id="cmdkInput" placeholder="Поиск команд или вопрос Орбите…" autocomplete="off">
          <span class="cmdk__esc">esc</span>
        </div>
        <div class="cmdk__list" id="cmdkList"></div>
        <div class="cmdk__footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> навигация</span>
          <span><kbd>↵</kbd> выбор</span>
          <span><kbd>esc</kbd> закрыть</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    const input = modal.querySelector('#cmdkInput');
    input.addEventListener('input', () => renderList(input.value));
    input.addEventListener('keydown', (e) => {
      const items = modal.querySelectorAll('.cmdk-item');
      if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = Math.min(items.length - 1, activeIdx + 1); updateActive(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = Math.max(0, activeIdx - 1); updateActive(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const item = items[activeIdx];
        if (item) item.click();
      }
      else if (e.key === 'Escape') { close(); }
    });
  }

  function renderList(query) {
    activeIdx = 0;
    const q = (query || '').trim().toLowerCase();
    const list = document.getElementById('cmdkList');
    const arr = !q ? COMMANDS : COMMANDS.filter(c => c.title.toLowerCase().includes(q));

    if (q && arr.length === 0) {
      list.innerHTML = `
        <div class="cmdk-item cmdk-item--ask cmdk-item--active" onclick="Search.askFreeform('${q.replace(/'/g,"\\'")}')">
          <i class="ti ti-sparkles" style="color: var(--gz-cyan);"></i>
          <div style="flex:1;">
            <div style="font-weight:600;">Спросить Орбиту: "${query}"</div>
            <div class="u-text-tiny u-text-muted">Свободный запрос</div>
          </div>
          <span class="badge badge--cyan">AI</span>
        </div>
      `;
      return;
    }

    list.innerHTML = arr.map((c, i) => `
      <div class="cmdk-item ${i === 0 ? 'cmdk-item--active' : ''}" data-idx="${i}">
        <i class="ti ${c.icon}" style="color: ${c.isAsk ? 'var(--gz-cyan)' : 'var(--gz-blue)'};"></i>
        <div style="flex:1;">${c.title}</div>
        ${c.isAsk ? '<span class="badge badge--cyan">AI</span>' : ''}
      </div>
    `).join('');

    list.querySelectorAll('.cmdk-item').forEach((el, i) => {
      el.addEventListener('click', () => {
        close();
        setTimeout(() => arr[i].action(), 100);
      });
    });
  }

  function askFreeform(q) {
    close();
    Router.go('chat');
    setTimeout(() => {
      const c = document.getElementById('chatMessages');
      if (c) ChatEngine.send(c, q);
    }, 200);
  }

  function updateActive() {
    const items = modal.querySelectorAll('.cmdk-item');
    items.forEach((el, i) => el.classList.toggle('cmdk-item--active', i === activeIdx));
    items[activeIdx]?.scrollIntoView({ block: 'nearest' });
  }

  function open() {
    build();
    modal.classList.add('cmdk-backdrop--visible');
    renderList('');
    setTimeout(() => modal.querySelector('#cmdkInput')?.focus(), 50);
  }
  function close() {
    if (!modal) return;
    modal.classList.remove('cmdk-backdrop--visible');
    const input = modal.querySelector('#cmdkInput');
    if (input) input.value = '';
  }

  function init() {
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        open();
      }
    });
    document.getElementById('topSearch')?.addEventListener('click', open);
    document.getElementById('topSearch')?.addEventListener('focus', open);
  }

  return { init, open, close, askFreeform };
})();
