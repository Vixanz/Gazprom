/* === Орбита · Planner screen === */
(function () {
  const HOUR_HEIGHT = 60;
  const START_HOUR = 8;
  const END_HOUR = 19;

  let planState = null;

  function init() {
    const root = document.querySelector('.route[data-route="planner"]');
    if (!root) return;
    if (!planState) planState = JSON.parse(JSON.stringify(window.MOCK.plan));
    root.innerHTML = render();
    bindEvents();
    renderSlots();
    updateCapsule();
  }

  function render() {
    return `
      <div class="page-head">
        <div class="page-head__title">Планер дня</div>
        <div class="page-head__sub">Орбита автоматически встраивает окна под обучение в свободное время</div>
      </div>

      <div class="planner">
        <!-- ASIDE -->
        <aside class="planner-aside">
          <div class="capsule-card">
            <div class="capsule-card__title">Заправка дня</div>
            <div class="capsule-card__visual" id="capsuleVisual"></div>
            <div class="capsule-card__big"><span data-counter="${window.MOCK.user.capsuleFill}">0</span><small>%</small></div>
            <div class="capsule-card__desc" id="capsuleDesc">Отмечайте задачи как выполненные, чтобы заправить капсулу</div>
            <div class="progress"><div class="progress__bar" id="capsuleBar" style="width:${window.MOCK.user.capsuleFill}%;"></div></div>
            <button class="btn btn--cyan btn--block" style="margin-top: var(--gz-s-16);" onclick="PlannerScreen.replan()">
              <i class="ti ti-refresh"></i> Перепланировать с Орбитой
            </button>
          </div>

          <div class="planner-summary">
            <div class="planner-summary__row">
              <span>Задач</span>
              <span><b id="cntTask">0</b></span>
            </div>
            <div class="planner-summary__row">
              <span>Встреч</span>
              <span><b id="cntMeeting">0</b></span>
            </div>
            <div class="planner-summary__row">
              <span>Окон обучения</span>
              <span><b id="cntLearn">0</b></span>
            </div>
            <div class="planner-summary__row">
              <span>Всего часов</span>
              <span><b id="cntHours">0</b></span>
            </div>
            <hr class="divider">
            <div style="display:flex; flex-direction:column; gap:6px;">
              <div class="planner-summary__legend"><span class="legend-dot" style="background:var(--gz-blue);"></span> Задачи</div>
              <div class="planner-summary__legend"><span class="legend-dot" style="background:var(--gz-purple);"></span> Встречи</div>
              <div class="planner-summary__legend"><span class="legend-dot" style="background:var(--gz-good);"></span> Обучение</div>
              <div class="planner-summary__legend"><span class="legend-dot" style="background:var(--gz-cyan);"></span> Предложения AI</div>
            </div>
          </div>
        </aside>

        <!-- TIMELINE -->
        <div class="timeline-card">
          <div class="timeline-head">
            <div>
              <div class="section-head__title">Сегодня</div>
              <div class="timeline-head__date">${new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
            </div>
            <button class="btn btn--ghost btn--sm">
              <i class="ti ti-arrow-right"></i> Завтра
            </button>
          </div>

          <div class="timeline-grid">
            <div class="timeline-hours">
              ${Array.from({ length: END_HOUR - START_HOUR }, (_, i) => {
                const h = START_HOUR + i;
                return `<div class="timeline-hour">${String(h).padStart(2,'0')}:00</div>`;
              }).join('')}
            </div>
            <div class="timeline-body" id="timelineBody"></div>
          </div>

          <div class="section-head" style="margin-top: var(--gz-s-32); margin-bottom: 0;">
            <div>
              <div class="section-head__title">Микрокурсы 5 минут</div>
              <div class="section-head__sub">Для свободных окон в течение дня</div>
            </div>
          </div>
          <div class="micro-strip">
            ${window.MOCK.microCourses.map(mc => `
              <div class="micro-card" onclick="Toast.info('Курс добавлен в план', '${mc.name}')">
                <div class="micro-card__icon"><i class="ti ti-bolt"></i></div>
                <div class="micro-card__name">${mc.name}</div>
                <div class="micro-card__meta"><i class="ti ti-clock" style="font-size:12px;"></i> ${mc.duration} · ${mc.tag}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function timeToY(time) {
    const [h, m] = time.split(':').map(Number);
    return (h - START_HOUR) * HOUR_HEIGHT + (m / 60) * HOUR_HEIGHT;
  }

  function renderSlots() {
    const body = document.getElementById('timelineBody');
    if (!body) return;
    body.innerHTML = planState.map((p, i) => {
      const top = timeToY(p.time);
      const height = (p.duration / 60) * HOUR_HEIGHT - 4;
      return `
        <div class="slot slot--${p.type} ${p.done ? 'slot--done' : ''} slot--entering"
             data-id="${p.id}"
             style="top: ${top}px; height: ${height}px; animation-delay: ${i * 40}ms;"
             onclick="PlannerScreen.toggleDone('${p.id}')">
          <div class="slot__done-toggle"><i class="ti ti-check"></i></div>
          <div class="slot__title">${p.title}</div>
          <div class="slot__meta">${p.time} · ${p.duration} мин ${p.desc ? '· ' + p.desc : ''}</div>
        </div>
      `;
    }).join('');
    updateSummary();
    renderCapsuleVisual();
  }

  function updateSummary() {
    const task = planState.filter(p => p.type === 'task').length;
    const meet = planState.filter(p => p.type === 'meeting').length;
    const learn = planState.filter(p => p.type === 'learn').length;
    const totalMin = planState.reduce((s, p) => s + p.duration, 0);
    const totalHr = (totalMin / 60).toFixed(1);
    const ids = ['cntTask','cntMeeting','cntLearn','cntHours'];
    const vals = [task, meet, learn, totalHr];
    ids.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el) el.textContent = vals[i];
    });
  }

  function updateCapsule() {
    const done = planState.filter(p => p.done && p.type !== 'break').length;
    const total = planState.filter(p => p.type !== 'break').length;
    const pct = Math.round(60 + (done / total) * 40);
    const bar = document.getElementById('capsuleBar');
    if (bar) bar.style.width = Math.min(100, pct) + '%';
    const big = document.querySelector('.capsule-card__big span');
    if (big) big.textContent = Math.min(100, pct);
    renderCapsuleVisual();
  }

  function renderCapsuleVisual() {
    const wrap = document.getElementById('capsuleVisual');
    if (!wrap) return;
    const big = document.querySelector('.capsule-card__big span');
    const pct = big ? parseInt(big.textContent, 10) || 60 : 60;
    const fillH = (pct / 100) * 110;
    wrap.innerHTML = `
      <svg viewBox="0 0 80 140">
        <defs>
          <linearGradient id="cap-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#0055A4"/>
            <stop offset="100%" stop-color="#00B8D9"/>
          </linearGradient>
          <clipPath id="cap-clip"><rect x="14" y="20" width="52" height="110" rx="14"/></clipPath>
        </defs>
        <rect x="14" y="20" width="52" height="110" rx="14" fill="none" stroke="#E3E8F1" stroke-width="2"/>
        <rect x="28" y="12" width="24" height="10" rx="3" fill="#E3E8F1"/>
        <g clip-path="url(#cap-clip)">
          <rect x="14" y="${130 - fillH}" width="52" height="${fillH}" fill="url(#cap-grad)">
            <animate attributeName="height" from="0" to="${fillH}" dur=".9s" fill="freeze"/>
            <animate attributeName="y" from="130" to="${130 - fillH}" dur=".9s" fill="freeze"/>
          </rect>
          <path d="M14 ${130 - fillH} Q 27 ${127 - fillH} 40 ${130 - fillH} T 66 ${130 - fillH} V ${130 - fillH + 6} H 14 Z"
                fill="rgba(255,255,255,0.4)">
            <animate attributeName="d" dur="3s" repeatCount="indefinite"
              values="
                M14 ${130 - fillH} Q 27 ${127 - fillH} 40 ${130 - fillH} T 66 ${130 - fillH} V ${130 - fillH + 6} H 14 Z;
                M14 ${130 - fillH} Q 27 ${133 - fillH} 40 ${130 - fillH} T 66 ${130 - fillH} V ${130 - fillH + 6} H 14 Z;
                M14 ${130 - fillH} Q 27 ${127 - fillH} 40 ${130 - fillH} T 66 ${130 - fillH} V ${130 - fillH + 6} H 14 Z"/>
          </path>
        </g>
      </svg>
    `;
  }

  function toggleDone(id) {
    const slot = planState.find(p => p.id === id);
    if (!slot) return;
    slot.done = !slot.done;
    renderSlots();
    updateCapsule();
    if (slot.done) {
      Toast.success('Задача отмечена', '+10% к заправке дня');
    }
  }

  function bindEvents() { /* привязываем через onclick — ничего здесь */ }

  function replan() {
    const body = document.getElementById('timelineBody');
    if (!body) return;
    // 1. Fade out
    body.querySelectorAll('.slot').forEach(s => s.classList.add('slot--leaving'));
    setTimeout(() => {
      body.innerHTML = `
        <div class="replan-overlay">
          <div class="typing-dots"><span></span><span></span><span></span></div>
        </div>
      `;
    }, 320);
    // 2. Wait + rebuild
    setTimeout(() => {
      // Перетасуем: добавим 5-мин обучение между 15:00 и 16:00, если ещё нет
      const hasMicro = planState.some(p => p.title.toLowerCase().includes('микрокурс'));
      if (!hasMicro) {
        planState.splice(7, 0, {
          id: 'p-ai-1', time: '15:00', duration: 25, type: 'ai-suggest',
          title: '✨ Окно от Орбиты: микрокурс',
          desc: '"Idempotency keys" · 5 мин теории + практика'
        });
      }
      renderSlots();
      Toast.success('План пересобран', 'Добавлено 2 окна под обучение');
    }, 1400);
  }

  window.PlannerScreen = { init, toggleDone, replan };
  if (window.Router) window.Router.register('planner', init);
})();
