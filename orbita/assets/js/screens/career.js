/* === Орбита · Career screen === */
(function () {
  let currentTarget = null;
  let graphInst = null;

  function render() {
    const m = window.MOCK;
    const roles = Object.entries(m.targetRoles);
    currentTarget = currentTarget || m.user.targetRole;

    return `
      <div class="page-head">
        <div class="page-head__title">Карьерный симулятор</div>
        <div class="page-head__sub">Выберите целевую роль — Орбита перестроит граф навыков и подберёт траекторию</div>
      </div>

      <!-- ROLE SELECTOR -->
      <div class="role-selector" id="roleSelector">
        ${roles.map(([name, role]) => `
          <button class="role-card ${name === currentTarget ? 'role-card--active' : ''}" data-role="${name}">
            <div class="role-card__icon"><i class="ti ${role.icon}"></i></div>
            <div class="role-card__name">${name}</div>
            <div class="role-card__meta">~ ${role.duration}</div>
          </button>
        `).join('')}
      </div>

      <!-- MAIN -->
      <div class="career">
        <div class="graph-card">
          <div class="graph-card__head">
            <div>
              <div class="section-head__title">Карта навыков</div>
              <div class="section-head__sub">Цвет = уровень владения (0–5). Пунктир — gap.</div>
            </div>
            <div class="badge badge--cyan"><i class="ti ti-sparkles"></i> AI-анализ</div>
          </div>
          <div class="graph-svg-wrap" id="graphWrap"></div>
          <div class="graph-legend">
            <span class="graph-legend__item"><span class="graph-legend__dot" style="background:#E3E8F1;"></span> 0 — нет</span>
            <span class="graph-legend__item"><span class="graph-legend__dot" style="background:#7E94B6;"></span> 2 — базовый</span>
            <span class="graph-legend__item"><span class="graph-legend__dot" style="background:#4D6F9C;"></span> 3 — уверенный</span>
            <span class="graph-legend__item"><span class="graph-legend__dot" style="background:#1F538B;"></span> 4 — опытный</span>
            <span class="graph-legend__item"><span class="graph-legend__dot" style="background:#00B8D9;"></span> 5 — мастер</span>
            <span class="graph-legend__item" style="margin-left:auto;color:var(--gz-bad);">
              <i class="ti ti-alert-circle"></i> Красный контур — нужно прокачать
            </span>
          </div>
        </div>

        <!-- RIGHT PANEL -->
        <div class="career-panel">
          <div class="target-card">
            <div class="target-card__label">Целевая роль</div>
            <div class="target-card__name" id="targetName">${currentTarget}</div>
            <div class="target-card__duration"><i class="ti ti-clock"></i> <span id="targetDuration">${m.targetRoles[currentTarget].duration}</span></div>
            <div class="target-card__desc" id="targetDesc">${m.targetRoles[currentTarget].description}</div>
          </div>

          <div class="gap-block">
            <div class="gap-block__title">
              <i class="ti ti-target-arrow" style="color: var(--gz-bad);"></i>
              Ключевые gap'ы
            </div>
            <div id="gapList"></div>
          </div>

          <div class="gap-block">
            <div class="gap-block__title">
              <i class="ti ti-book-2" style="color: var(--gz-cyan);"></i>
              Рекомендованные курсы
            </div>
            <div id="courseList"></div>
            <button class="btn btn--primary btn--block" style="margin-top: var(--gz-s-12);" onclick="CareerScreen.enroll()">
              <i class="ti ti-checkbox"></i>
              Записаться на все
            </button>
          </div>
        </div>
      </div>

      <!-- MENTORS WHO PASSED -->
      <div class="career-mentors">
        <div class="section-head">
          <div>
            <div class="section-head__title">Сотрудники, которые прошли этот путь</div>
            <div class="section-head__sub">Готовые менторы под вашу траекторию</div>
          </div>
          <button class="btn btn--ghost btn--sm" onclick="Router.go('mentors')">
            Все менторы <i class="ti ti-arrow-right"></i>
          </button>
        </div>
        <div class="mentor-strip" id="mentorStrip"></div>
      </div>

      <!-- ALTERNATIVE BRANCHES -->
      <div class="career-mentors">
        <div class="section-head">
          <div>
            <div class="section-head__title">Альтернативные ветки развития</div>
            <div class="section-head__sub">Орбита показывает, куда ещё может вести ваш текущий уровень</div>
          </div>
        </div>
        <div class="branches">
          ${roles.filter(([n]) => n !== currentTarget).slice(0, 3).map(([name, role]) => `
            <div class="branch-card" onclick="CareerScreen.select('${name}')">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <div class="role-card__icon"><i class="ti ${role.icon}"></i></div>
                <div>
                  <div style="font-weight:700;">${name}</div>
                  <div style="font-size:11px;color:var(--gz-muted);">${role.duration}</div>
                </div>
              </div>
              <p class="u-text-small u-text-muted" style="line-height:1.5;">${role.description}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function updatePanel() {
    const m = window.MOCK;
    const role = m.targetRoles[currentTarget];

    document.getElementById('targetName').textContent = currentTarget;
    document.getElementById('targetDuration').textContent = role.duration;
    document.getElementById('targetDesc').textContent = role.description;

    // Гэпы
    const gaps = m.skills.map(s => {
      const need = role.requirements[s.id] ?? s.level;
      return { ...s, need, gap: need - s.level };
    }).sort((a, b) => b.gap - a.gap).slice(0, 5);

    document.getElementById('gapList').innerHTML = gaps.map(g => {
      const curPct = (g.level / 5) * 100;
      const needPct = ((g.need - g.level) / 5) * 100;
      const cls = g.gap > 0 ? 'gap-row__bar-need' : 'gap-row__bar-cur';
      return `
        <div class="gap-row">
          <div class="gap-row__name">${g.name}</div>
          <div class="gap-row__bar">
            <div class="gap-row__bar-cur" style="width:${curPct}%;"></div>
            ${g.gap > 0 ? `<div class="gap-row__bar-need" style="width:${needPct}%;"></div>` : ''}
          </div>
          <div class="gap-row__levels">
            <b>${g.level}</b> → <b>${g.need}</b>
          </div>
        </div>
      `;
    }).join('');

    // Курсы
    document.getElementById('courseList').innerHTML = (role.courses || []).map(c => `
      <div class="course-row" onclick="Router.go('learning')">
        <div class="course-row__icon"><i class="ti ti-book-2"></i></div>
        <div style="flex:1; min-width:0;">
          <div class="course-row__name">${c.name}</div>
          <div class="course-row__meta">${c.duration}</div>
        </div>
        <div class="course-row__impact">${c.impact}</div>
      </div>
    `).join('');

    // Менторы (по path)
    const mentors = m.mentors.filter(mn =>
      mn.pathTo === currentTarget || mn.pathTo.includes(currentTarget.split(' ')[0])
    ).slice(0, 3);
    if (mentors.length === 0) {
      // fallback — первые 3
      mentors.push(...m.mentors.slice(0, 3));
    }
    document.getElementById('mentorStrip').innerHTML = mentors.slice(0, 3).map(mn => `
      <div class="mentor-mini">
        <div class="mentor-mini__head">
          <div class="avatar avatar--lg" style="background: var(--gz-grad-cyan);">${mn.initials}</div>
          <div class="mentor-mini__body">
            <div class="mentor-mini__name">${mn.name}</div>
            <div class="mentor-mini__role">${mn.role}</div>
          </div>
        </div>
        <div class="mentor-mini__path">
          <i class="ti ti-route"></i> ${mn.pathFrom} → ${mn.pathTo}
        </div>
        <button class="btn btn--secondary btn--sm" onclick="CareerScreen.requestMentor('${mn.name}')">
          <i class="ti ti-user-up"></i> Запросить менторство
        </button>
      </div>
    `).join('');
  }

  function init() {
    const root = document.querySelector('.route[data-route="career"]');
    if (!root) return;
    root.innerHTML = render();

    // Селектор ролей
    const sel = document.getElementById('roleSelector');
    sel.addEventListener('click', (e) => {
      const card = e.target.closest('[data-role]');
      if (!card) return;
      select(card.dataset.role);
    });

    // Построение графа
    setTimeout(() => {
      const wrap = document.getElementById('graphWrap');
      graphInst = window.SkillGraph.build(wrap, { targetRole: currentTarget });
      updatePanel();
    }, 50);
  }

  function select(role) {
    currentTarget = role;
    document.querySelectorAll('.role-card').forEach(c => {
      c.classList.toggle('role-card--active', c.dataset.role === role);
    });
    if (graphInst) graphInst.update(role);
    updatePanel();
    Toast.info('Цель обновлена', `Граф перерисован под "${role}"`);
  }

  function enroll() {
    Toast.success('Запросы отправлены', '3 заявки ушли на апрув руководителю');
  }

  function requestMentor(name) {
    Toast.success('Запрос отправлен', `Ментор ${name} ответит в течение 2 часов`);
  }

  window.CareerScreen = { init, select, enroll, requestMentor };
  if (window.Router) window.Router.register('career', init);
})();
