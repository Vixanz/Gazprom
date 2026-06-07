/* === Орбита · Dashboard === */
(function () {
  function render() {
    const m = window.MOCK;
    const u = m.user;
    const hour = new Date().getHours();
    const greeting =
      hour < 5 ? 'Доброй ночи' :
      hour < 12 ? 'Доброе утро' :
      hour < 18 ? 'Добрый день' : 'Добрый вечер';

    const planSlots = m.plan.slice(0, 4);
    const recs = m.courses.filter(c => c.status === 'recommended' || c.status === 'active').slice(0, 3);

    return `
      <div class="page-head reveal">
        <div class="page-head__title">${greeting}, ${u.name.split(' ')[0]} 👋</div>
        <div class="page-head__sub">Сегодня в плане ${planSlots.length} активности и 2 окна под обучение от Орбиты</div>
      </div>

      <!-- HERO -->
      <div class="card card--hero dash-hero reveal" data-stagger="0">
        <div class="dash-hero__left">
          <div class="dash-hero__tag">
            <i class="ti ti-sparkles"></i>
            Рекомендация Орбиты на сегодня
          </div>
          <h2 class="dash-hero__title">Закройте курс «Кибербезопасность» —
            <span style="opacity:.85;">25% осталось</span></h2>
          <p class="dash-hero__desc">У вас 2 свободных окна по 30 мин. Курс закрывает требование для повышения и связан с задачей GZP-2042.</p>
          <div class="dash-hero__actions">
            <button class="btn btn--cyan" onclick="Router.go('learning')">
              <i class="ti ti-player-play"></i>
              Продолжить курс
            </button>
            <button class="btn btn--ghost" style="color:white;background:var(--gz-white-16);" onclick="Router.go('planner')">
              Открыть план
            </button>
          </div>
        </div>
        <div class="dash-hero__right">
          ${makeDonut(u.gradeProgress, 140)}
          <div class="dash-hero__donut-label">Прогресс по грейду</div>
        </div>
      </div>

      <!-- KPI ROW -->
      <div class="dash-kpis anim-stagger" style="margin-top: var(--gz-s-24);">
        <div class="kpi anim-fade-up reveal">
          <div class="kpi__icon"><i class="ti ti-book"></i></div>
          <div class="kpi__label">Активные курсы</div>
          <div class="kpi__value"><span data-counter="${u.activeCourses}">0</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-up-right"></i> +2 за месяц</div>
        </div>
        <div class="kpi anim-fade-up reveal">
          <div class="kpi__icon" style="background: var(--gz-good-12); color: var(--gz-good);"><i class="ti ti-circle-check"></i></div>
          <div class="kpi__label">Завершено всего</div>
          <div class="kpi__value"><span data-counter="${u.completedCourses}">0</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-up-right"></i> +3 за квартал</div>
        </div>
        <div class="kpi anim-fade-up reveal">
          <div class="kpi__icon" style="background: var(--gz-cyan-20); color: var(--gz-deep);"><i class="ti ti-target-arrow"></i></div>
          <div class="kpi__label">До след. грейда</div>
          <div class="kpi__value"><span data-counter="${u.nextGradeIn}">0</span><span class="kpi__value-unit">курса</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-up-right"></i> на 1 ближе</div>
        </div>
        <div class="kpi anim-fade-up reveal">
          <div class="kpi__icon" style="background: var(--gz-warn-12); color: var(--gz-warn);"><i class="ti ti-trophy"></i></div>
          <div class="kpi__label">Достижения</div>
          <div class="kpi__value"><span data-counter="${u.achievements}">0</span><span class="kpi__value-unit">/ ${u.achievementsTotal}</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-up-right"></i> +2 за неделю</div>
        </div>
      </div>

      <!-- MAIN GRID -->
      <div class="dash-grid" style="margin-top: var(--gz-s-24);">
        <!-- LEFT COL -->
        <div class="u-flex-col" style="gap: var(--gz-s-16);">
          <!-- План на сегодня -->
          <div class="card reveal">
            <div class="section-head">
              <div>
                <div class="section-head__title">План на сегодня</div>
                <div class="section-head__sub">Ближайшие 4 слота</div>
              </div>
              <button class="btn btn--ghost btn--sm" onclick="Router.go('planner')">
                Открыть планер <i class="ti ti-arrow-right"></i>
              </button>
            </div>
            <div class="dash-timeline">
              ${planSlots.map(slot => `
                <div class="dash-slot dash-slot--${slot.type}">
                  <div class="dash-slot__time">
                    <div class="dash-slot__time-start">${slot.time}</div>
                    <div class="dash-slot__time-dur">${slot.duration} мин</div>
                  </div>
                  <div class="dash-slot__line">
                    <span class="dash-slot__dot"></span>
                  </div>
                  <div class="dash-slot__body">
                    <div class="dash-slot__title">${slot.title}</div>
                    ${slot.desc ? `<div class="dash-slot__desc">${slot.desc}</div>` : ''}
                  </div>
                  <div class="dash-slot__type">
                    ${typeBadge(slot.type)}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Орбита рекомендует -->
          <div class="card reveal">
            <div class="section-head">
              <div>
                <div class="section-head__title">
                  <span style="display:inline-flex;align-items:center;gap:6px;">
                    <i class="ti ti-sparkles" style="color: var(--gz-cyan);"></i>
                    Орбита рекомендует
                  </span>
                </div>
                <div class="section-head__sub">По вашей цели «${u.targetRole}» и текущим задачам</div>
              </div>
              <button class="btn btn--ghost btn--sm" onclick="Router.go('learning')">
                Все курсы <i class="ti ti-arrow-right"></i>
              </button>
            </div>
            <div class="dash-recs">
              ${recs.map(c => `
                <div class="dash-rec lift" onclick="Router.go('learning')">
                  <div class="dash-rec__cover" style="background:${c.cover};">
                    <i class="ti ti-book-2"></i>
                  </div>
                  <div class="dash-rec__body">
                    <div class="dash-rec__name">${c.name}</div>
                    <div class="dash-rec__meta">
                      <span><i class="ti ti-clock"></i> ${c.duration}</span>
                      <span><i class="ti ti-stairs-up"></i> ${c.level}</span>
                    </div>
                    ${c.progress > 0
                      ? `<div class="progress progress--sm" style="margin-top:8px;"><div class="progress__bar" style="width:${c.progress}%;"></div></div>`
                      : ''}
                    <div class="dash-rec__reason">
                      <i class="ti ti-info-circle"></i>
                      ${c.progress > 0 ? `Продолжить · ${c.progress}% пройдено` : 'Закроет gap по ' + (c.tags[0] || 'навыку')}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- RIGHT COL -->
        <div class="u-flex-col" style="gap: var(--gz-s-16);">
          <!-- Мини-орбита -->
          <div class="card dash-orbit-card reveal" onclick="Router.go('achievements')">
            <div class="section-head">
              <div>
                <div class="section-head__title">Моя орбита</div>
                <div class="section-head__sub">${u.achievements} из ${u.achievementsTotal} планет</div>
              </div>
              <i class="ti ti-arrow-up-right" style="color: var(--gz-muted);"></i>
            </div>
            ${miniOrbit()}
            <div class="dash-orbit-card__xp">
              <i class="ti ti-bolt-filled" style="color: var(--gz-warn);"></i>
              <span><strong>${u.xp.toLocaleString('ru-RU')}</strong> XP</span>
              <span class="badge badge--cyan">+120 сегодня</span>
            </div>
          </div>

          <!-- Капсула -->
          <div class="card reveal">
            <div class="section-head">
              <div>
                <div class="section-head__title">Заправка дня</div>
                <div class="section-head__sub">Заполняется при выполнении задач</div>
              </div>
            </div>
            <div class="dash-capsule">
              ${fuelCapsule(u.capsuleFill)}
              <div class="dash-capsule__info">
                <div class="dash-capsule__pct"><span data-counter="${u.capsuleFill}">0</span>%</div>
                <div class="u-text-muted u-text-small">
                  До бонуса осталось <strong>2 задачи</strong>
                </div>
                <button class="btn btn--secondary btn--sm" style="margin-top: 10px;" onclick="Router.go('achievements')">
                  <i class="ti ti-gift"></i> Магазин бонусов
                </button>
              </div>
            </div>
          </div>

          <!-- Quick action -->
          <div class="card card--accent reveal" style="background: var(--gz-grad-card);">
            <div class="u-flex u-items-center u-gap-12">
              <div style="font-size:24px;">🛰</div>
              <div style="flex:1;">
                <div style="font-weight:600;margin-bottom:2px;">Спросить Орбиту</div>
                <div class="u-text-small u-text-muted">Один помощник для всех вопросов</div>
              </div>
            </div>
            <button class="btn btn--primary btn--block" style="margin-top: var(--gz-s-12);" onclick="Router.go('chat')">
              <i class="ti ti-message-chatbot"></i>
              Открыть чат
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function typeBadge(type) {
    const map = {
      meeting: '<span class="badge" style="background:var(--gz-purple-12);color:var(--gz-purple);"><i class="ti ti-users"></i> Встреча</span>',
      task:    '<span class="badge badge--info"><i class="ti ti-checkbox"></i> Задача</span>',
      learn:   '<span class="badge badge--good"><i class="ti ti-book"></i> Обучение</span>',
      break:   '<span class="badge badge--muted"><i class="ti ti-coffee"></i> Перерыв</span>',
    };
    return map[type] || '';
  }

  function miniOrbit() {
    return `
      <svg class="mini-orbit" viewBox="0 0 220 160">
        <defs>
          <radialGradient id="mini-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFD166"/>
            <stop offset="60%" stop-color="#E07A1A"/>
            <stop offset="100%" stop-color="#D14343"/>
          </radialGradient>
        </defs>
        <!-- орбиты -->
        <ellipse cx="110" cy="80" rx="45" ry="22" fill="none" stroke="#E3E8F1" stroke-width="1"/>
        <ellipse cx="110" cy="80" rx="70" ry="34" fill="none" stroke="#E3E8F1" stroke-width="1"/>
        <ellipse cx="110" cy="80" rx="95" ry="48" fill="none" stroke="#E3E8F1" stroke-width="1"/>
        <!-- солнце -->
        <circle cx="110" cy="80" r="10" fill="url(#mini-sun)"/>
        <!-- планеты с вращением -->
        <g class="mini-orbit__planet" style="animation-duration: 28s;">
          <circle cx="155" cy="80" r="5" fill="#0055A4"/>
        </g>
        <g class="mini-orbit__planet" style="animation-duration: 42s; animation-direction: reverse;">
          <circle cx="180" cy="80" r="6" fill="#00B8D9"/>
        </g>
        <g class="mini-orbit__planet" style="animation-duration: 60s;">
          <circle cx="205" cy="80" r="4" fill="#1B9F6A"/>
        </g>
        <!-- ракета -->
        <g class="mini-orbit__rocket">
          <text x="155" y="84" font-size="14" text-anchor="middle">🛰</text>
        </g>
      </svg>
    `;
  }

  function fuelCapsule(pct) {
    const fillHeight = (pct / 100) * 110;
    return `
      <svg class="fuel-capsule" viewBox="0 0 80 140" width="64" height="112">
        <defs>
          <linearGradient id="fuel-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#0055A4"/>
            <stop offset="100%" stop-color="#00B8D9"/>
          </linearGradient>
          <clipPath id="capsule-clip">
            <rect x="14" y="20" width="52" height="110" rx="14"/>
          </clipPath>
        </defs>
        <!-- контур -->
        <rect x="14" y="20" width="52" height="110" rx="14" fill="none" stroke="#E3E8F1" stroke-width="2"/>
        <!-- крышка -->
        <rect x="28" y="12" width="24" height="10" rx="3" fill="#E3E8F1"/>
        <!-- заправка -->
        <g clip-path="url(#capsule-clip)">
          <rect x="14" y="${130 - fillHeight}" width="52" height="${fillHeight}" fill="url(#fuel-grad)">
            <animate attributeName="height" from="0" to="${fillHeight}" dur="1s" fill="freeze"/>
            <animate attributeName="y" from="130" to="${130 - fillHeight}" dur="1s" fill="freeze"/>
          </rect>
          <!-- волна -->
          <path d="M14 ${130 - fillHeight} Q 27 ${127 - fillHeight} 40 ${130 - fillHeight} T 66 ${130 - fillHeight} V ${130 - fillHeight + 6} H 14 Z"
                fill="rgba(255,255,255,0.4)">
            <animate attributeName="d" dur="3s" repeatCount="indefinite"
              values="
                M14 ${130 - fillHeight} Q 27 ${127 - fillHeight} 40 ${130 - fillHeight} T 66 ${130 - fillHeight} V ${130 - fillHeight + 6} H 14 Z;
                M14 ${130 - fillHeight} Q 27 ${133 - fillHeight} 40 ${130 - fillHeight} T 66 ${130 - fillHeight} V ${130 - fillHeight + 6} H 14 Z;
                M14 ${130 - fillHeight} Q 27 ${127 - fillHeight} 40 ${130 - fillHeight} T 66 ${130 - fillHeight} V ${130 - fillHeight + 6} H 14 Z
              "/>
          </path>
        </g>
      </svg>
    `;
  }

  function init() {
    const root = document.querySelector('.route[data-route="dashboard"]');
    if (!root) return;
    root.innerHTML = render();
  }

  if (window.Router) window.Router.register('dashboard', init);
})();
