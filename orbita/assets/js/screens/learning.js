/* === Орбита · Learning === */
(function () {
  let activeTab = 'all';
  let activeFilter = null;

  function tabFilter(c) {
    if (activeTab === 'active') return c.progress > 0 && c.progress < 100;
    if (activeTab === 'recommended') return c.status === 'recommended';
    if (activeTab === 'catalog') return c.status === 'catalog' || c.status === 'recommended';
    if (activeTab === 'assigned') return c.status === 'active'; // demo
    return true;
  }

  function render() {
    return `
      <div class="page-head">
        <div class="page-head__title">Обучение</div>
        <div class="page-head__sub">Активные курсы, рекомендации Орбиты и весь каталог</div>
      </div>

      <div class="tabs" id="learnTabs">
        <button class="tab ${activeTab === 'all' ? 'tab--active' : ''}" data-tab="all">Все курсы</button>
        <button class="tab ${activeTab === 'active' ? 'tab--active' : ''}" data-tab="active">Мои активные</button>
        <button class="tab ${activeTab === 'recommended' ? 'tab--active' : ''}" data-tab="recommended">Рекомендации Орбиты</button>
        <button class="tab ${activeTab === 'catalog' ? 'tab--active' : ''}" data-tab="catalog">Каталог</button>
        <button class="tab ${activeTab === 'assigned' ? 'tab--active' : ''}" data-tab="assigned">Назначено</button>
      </div>

      <div class="learn">
        <aside class="learn-filters">
          <div class="learn-filter-group">
            <div class="learn-filter-group__title">Направление</div>
            <div class="learn-chips">
              <button class="chip ${activeFilter === null ? 'chip--active' : ''}" data-filter="">Все направления</button>
              <button class="chip ${activeFilter === 'backend' ? 'chip--active' : ''}" data-filter="backend">Backend</button>
              <button class="chip ${activeFilter === 'infra' ? 'chip--active' : ''}" data-filter="infra">Инфраструктура</button>
              <button class="chip ${activeFilter === 'security' ? 'chip--active' : ''}" data-filter="security">Безопасность</button>
              <button class="chip ${activeFilter === 'soft' ? 'chip--active' : ''}" data-filter="soft">Soft skills</button>
              <button class="chip ${activeFilter === 'data' ? 'chip--active' : ''}" data-filter="data">Данные</button>
              <button class="chip ${activeFilter === 'product' ? 'chip--active' : ''}" data-filter="product">Продукт</button>
            </div>
          </div>
          <div class="learn-filter-group">
            <div class="learn-filter-group__title">Длительность</div>
            <div class="learn-chips">
              <button class="chip">Меньше 2 недель</button>
              <button class="chip">2–4 недели</button>
              <button class="chip">Больше 4 недель</button>
            </div>
          </div>
          <div class="learn-filter-group">
            <div class="learn-filter-group__title">Уровень</div>
            <div class="learn-chips">
              <button class="chip">Junior</button>
              <button class="chip">Middle</button>
              <button class="chip">Senior</button>
            </div>
          </div>
        </aside>

        <div>
          <div class="learn-grid" id="learnGrid"></div>
          <div class="section-head" style="margin-top: var(--gz-s-32);">
            <div>
              <div class="section-head__title">Микрокурсы 5 мин</div>
              <div class="section-head__sub">Знание в момент задачи — Орбита подбирает под окно дня</div>
            </div>
          </div>
          <div class="micro-strip">
            ${window.MOCK.microCourses.map(mc => `
              <div class="micro-card" onclick="Toast.info('Запустить','${mc.name}')">
                <div class="micro-card__icon"><i class="ti ti-bolt"></i></div>
                <div class="micro-card__name">${mc.name}</div>
                <div class="micro-card__meta"><i class="ti ti-clock"></i> ${mc.duration} · ${mc.tag}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderGrid() {
    const grid = document.getElementById('learnGrid');
    if (!grid) return;
    let arr = window.MOCK.courses.filter(tabFilter);
    if (activeFilter) arr = arr.filter(c => c.category === activeFilter);

    if (!arr.length) {
      grid.innerHTML = `<div class="empty" style="grid-column: 1/-1;"><i class="ti ti-mood-empty"></i> Нет курсов под этот фильтр</div>`;
      return;
    }

    grid.innerHTML = arr.map(c => `
      <div class="course-card" onclick="LearningScreen.openEnroll('${c.id}','${c.name}')">
        <div class="course-card__cover" style="background: ${c.cover};">
          <i class="ti ti-book-2"></i>
          ${c.progress === 100
            ? '<span class="badge badge--good"><i class="ti ti-circle-check"></i> Пройден</span>'
            : c.progress > 0
              ? `<span class="badge badge--info">${c.progress}%</span>`
              : c.status === 'recommended'
                ? '<span class="badge badge--cyan">✨ AI</span>'
                : ''}
        </div>
        <div class="course-card__body">
          <div class="course-card__name">${c.name}</div>
          <div class="course-card__tags">
            ${c.tags.map(t => `<span class="chip" style="font-size:11px;padding:3px 8px;">${t}</span>`).join('')}
          </div>
          ${c.progress > 0 && c.progress < 100 ? `<div class="course-card__bar"><div style="width:${c.progress}%;"></div></div>` : ''}
          <div class="course-card__meta">
            <span><i class="ti ti-clock"></i> ${c.duration}</span>
            <span><i class="ti ti-stairs-up"></i> ${c.level}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  function bind() {
    document.getElementById('learnTabs')?.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]');
      if (!t) return;
      activeTab = t.dataset.tab;
      document.querySelectorAll('[data-tab]').forEach(x => x.classList.remove('tab--active'));
      t.classList.add('tab--active');
      renderGrid();
    });
    document.querySelector('.learn-filters')?.addEventListener('click', (e) => {
      const c = e.target.closest('[data-filter]');
      if (!c) return;
      activeFilter = c.dataset.filter || null;
      document.querySelectorAll('[data-filter]').forEach(x => x.classList.remove('chip--active'));
      c.classList.add('chip--active');
      renderGrid();
    });
  }

  function openEnroll(id, name) {
    const html = `
      <div class="modal__backdrop" onclick="if(event.target===this)LearningScreen.close()">
        <div class="modal" onclick="event.stopPropagation()">
          <div class="modal__header">
            <div class="modal__title">Заявка на курс</div>
            <button class="btn--icon" onclick="LearningScreen.close()"><i class="ti ti-x"></i></button>
          </div>
          <div class="modal__body">
            <div class="u-text-bold u-text-large">${name}</div>

            <div class="esc-summary" style="margin-top: var(--gz-s-12);">
              <div class="esc-summary__head">
                <i class="ti ti-sparkles" style="color: var(--gz-cyan);"></i>
                Авто-обоснование от Орбиты для руководителя
              </div>
              <div class="u-text-small" style="line-height:1.6;">
                Курс закрывает приоритетный gap по Architecture (текущий 2/5 → цель 4/5) для роли «Тех-лид».
                Связан с активной задачей <b>GZP-2042</b> (рефакторинг billing). Орбита прогнозирует
                рост closure rate команды на 6–8% через 60 дней после прохождения.
                Стоимость: 0 ₽ (внутренний курс).
              </div>
            </div>

            <div class="u-text-bold u-text-small u-mt-16 u-mb-8">Дополнительные заметки (опционально)</div>
            <textarea class="input" rows="3" placeholder="Например: хочу пройти параллельно с задачей GZP-2042"></textarea>
          </div>
          <div class="modal__footer">
            <button class="btn btn--ghost" onclick="LearningScreen.close()">Отмена</button>
            <button class="btn btn--primary" onclick="LearningScreen.send()">
              <i class="ti ti-send"></i>
              Отправить на апрув руководителю
            </button>
          </div>
        </div>
      </div>
    `;
    const w = document.createElement('div');
    w.id = 'enrollModal';
    w.innerHTML = html;
    document.body.appendChild(w);
  }

  function close() {
    const w = document.getElementById('enrollModal');
    if (w) w.remove();
  }

  function send() {
    close();
    Toast.success('Заявка отправлена', 'Руководитель получит уведомление с AI-обоснованием');
  }

  function init() {
    const root = document.querySelector('.route[data-route="learning"]');
    if (!root) return;
    root.innerHTML = render();
    renderGrid();
    bind();
  }

  window.LearningScreen = { init, openEnroll, close, send };
  if (window.Router) window.Router.register('learning', init);
})();
