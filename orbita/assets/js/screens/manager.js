/* === Орбита · Manager Dashboard === */
(function () {
  function render() {
    const kpi = window.MOCK.kpi;
    return `
      <div class="page-head">
        <div class="page-head__title">Команда «Backend» — обзор</div>
        <div class="page-head__sub">5 сотрудников · Орбита подсветила приоритеты на эту неделю</div>
      </div>

      <!-- APPROVALS ACCORDION -->
      <div class="approvals" id="approvals">
        <div class="approvals__head" onclick="ManagerScreen.toggleApprovals()">
          <div class="approvals__icon"><i class="ti ti-checkbox"></i></div>
          <div>
            <div class="approvals__title">3 заявки на курсы ждут апрува</div>
            <div class="approvals__sub">Каждая — с AI-обоснованием и связью с KPI</div>
          </div>
          <i class="ti ti-chevron-down approvals__chevron"></i>
        </div>
        <div class="approvals__body" id="approvalsBody">
          ${window.MOCK.approvalQueue.map(a => `
            <div class="approval-row" data-id="${a.id}">
              <div class="avatar">${a.initials}</div>
              <div>
                <div class="approval-row__name">${a.employee}</div>
                <div class="approval-row__course">📚 ${a.course}</div>
                <div class="approval-row__reason">${a.reason}</div>
                <div class="approval-row__meta">
                  <span><i class="ti ti-coin"></i> ${a.cost}</span>
                  <span><i class="ti ti-clock"></i> ${a.duration}</span>
                  <span class="badge ${a.urgency === 'high' ? 'badge--bad' : a.urgency === 'mid' ? 'badge--warn' : 'badge--muted'}">${a.urgency === 'high' ? 'высокий приоритет' : a.urgency === 'mid' ? 'средний' : 'низкий'}</span>
                </div>
              </div>
              <div class="approval-row__actions">
                <button class="btn btn--primary btn--sm" onclick="ManagerScreen.approve('${a.id}','${a.employee}')">
                  <i class="ti ti-check"></i> Апрув
                </button>
                <button class="btn btn--ghost btn--sm" onclick="Toast.info('Отклонено','Запрос отправлен сотруднику с пояснением')">
                  <i class="ti ti-x"></i> Отклонить
                </button>
              </div>
            </div>
          `).join('')}
          <div style="padding: var(--gz-s-12) var(--gz-s-20); display:flex; justify-content:flex-end; border-top: 1px solid var(--gz-line);">
            <button class="btn btn--cyan btn--sm" onclick="ManagerScreen.approveAll()">
              <i class="ti ti-checks"></i> Апрув все 3 одной кнопкой
            </button>
          </div>
        </div>
      </div>

      <!-- KPI -->
      <div class="mgr-kpis">
        <div class="kpi">
          <div class="kpi__icon" style="background: var(--gz-good-12); color: var(--gz-good);"><i class="ti ti-users"></i></div>
          <div class="kpi__label">Готовность команды</div>
          <div class="kpi__value"><span data-counter="${kpi.teamReadiness}">0</span><span class="kpi__value-unit">%</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-up-right"></i> +4% за месяц</div>
        </div>
        <div class="kpi">
          <div class="kpi__icon"><i class="ti ti-book-2"></i></div>
          <div class="kpi__label">Прогресс курсов</div>
          <div class="kpi__value"><span data-counter="${kpi.coursesProgress}">0</span><span class="kpi__value-unit">%</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-up-right"></i> +7%</div>
        </div>
        <div class="kpi">
          <div class="kpi__icon" style="background: var(--gz-bad-12); color: var(--gz-bad);"><i class="ti ti-logout"></i></div>
          <div class="kpi__label">Текучесть YTD</div>
          <div class="kpi__value"><span data-counter="${kpi.turnover}">0</span><span class="kpi__value-unit">%</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-down-right"></i> −2.3 п.п.</div>
        </div>
        <div class="kpi">
          <div class="kpi__icon" style="background: var(--gz-cyan-20); color: var(--gz-deep);"><i class="ti ti-rocket"></i></div>
          <div class="kpi__label">Онбординг (дни)</div>
          <div class="kpi__value"><span data-counter="${kpi.onboardingDays}">0</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-down-right"></i> с 21 дн</div>
        </div>
        <div class="kpi">
          <div class="kpi__icon" style="background: var(--gz-warn-12); color: var(--gz-warn);"><i class="ti ti-star"></i></div>
          <div class="kpi__label">Learning NPS</div>
          <div class="kpi__value"><span data-counter="${kpi.learningNPS}">0</span></div>
          <div class="kpi__delta kpi__delta--up"><i class="ti ti-arrow-up-right"></i> +12 п.</div>
        </div>
      </div>

      <!-- HEATMAP -->
      <div class="heatmap-card">
        <div class="section-head">
          <div>
            <div class="section-head__title">Карта компетенций команды</div>
            <div class="section-head__sub">Heatmap навыков 5 сотрудников · цвет = уровень 0–5</div>
          </div>
          <button class="btn btn--ghost btn--sm">
            <i class="ti ti-download"></i> Экспорт
          </button>
        </div>
        ${renderHeatmap()}
      </div>

      <!-- CHART before/after -->
      <div class="chart-card">
        <div class="section-head">
          <div>
            <div class="section-head__title">Эффект обучения на KPI команды</div>
            <div class="section-head__sub">«До/после» — closure rate задач, маркеры = назначенные курсы</div>
          </div>
          <div class="badge badge--cyan">✨ AI-связка курс↔метрика</div>
        </div>
        <div class="chart-svg-wrap">
          ${renderChart()}
        </div>
      </div>

      <!-- INSIGHTS -->
      <div class="section-head">
        <div>
          <div class="section-head__title">AI-инсайты от Орбиты</div>
          <div class="section-head__sub">Рекомендации по управлению командой на эту неделю</div>
        </div>
      </div>
      <div class="insights">
        ${window.MOCK.insights.map(ins => `
          <div class="insight-card insight-card--${ins.type}">
            <div class="insight-card__icon"><i class="ti ${ins.icon}"></i></div>
            <div>
              <div class="insight-card__title">${ins.title}</div>
              <div class="insight-card__text">${ins.text}</div>
              <button class="btn btn--secondary btn--sm" style="margin-top: 8px; font-size: 11px;"
                onclick="Toast.success('Действие запланировано','Орбита добавит в ваш список задач')">
                Действовать
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderHeatmap() {
    const skills = window.MOCK.skills;
    let html = `<div class="heatmap-grid">`;
    html += `<div class="heatmap-corner">Сотрудник / Навык</div>`;
    skills.forEach(s => {
      html += `<div class="heatmap-skill">${s.name}</div>`;
    });
    window.MOCK.team.forEach((emp, i) => {
      html += `<div class="heatmap-emp">
        <div class="avatar avatar--sm">${emp.initials}</div>
        <div>
          <div class="heatmap-emp__name">${emp.name.split(' ')[0]} ${emp.name.split(' ')[1][0]}.</div>
          <div class="heatmap-emp__role">${emp.role}</div>
        </div>
      </div>`;
      skills.forEach((s, j) => {
        const lvl = emp.skills[s.id] || 0;
        html += `<div class="heatmap-cell heatmap-cell--${lvl}" style="animation-delay:${(i * 8 + j) * 24}ms;"
          onmouseover="ManagerScreen.tip(this,'${emp.name} · ${s.name} · ${lvl}/5')"
          onmouseout="ManagerScreen.untip()">${lvl}</div>`;
      });
    });
    html += `</div>`;
    return html;
  }

  function renderChart() {
    // 8-точечный график "до/после"
    const W = 800, H = 200, P = 30;
    const data = [62, 64, 63, 66, 71, 75, 78, 81]; // closure rate
    const markers = [3, 5]; // позиции курсов
    const xStep = (W - 2*P) / (data.length - 1);
    const max = 100;
    const points = data.map((d, i) => [P + i * xStep, H - P - (d / max) * (H - 2*P)]);
    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]},${p[1]}`).join(' ');
    const areaD = pathD + ` L ${points[points.length-1][0]},${H - P} L ${points[0][0]},${H - P} Z`;
    const months = ['Окт', 'Ноя', 'Дек', 'Янв', 'Фев', 'Мар', 'Апр', 'Май'];

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%;">
        <defs>
          <linearGradient id="chart-area" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#00B8D9" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="#00B8D9" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- grid -->
        ${[0,25,50,75,100].map(v => {
          const y = H - P - (v/max)*(H-2*P);
          return `<line x1="${P}" y1="${y}" x2="${W-P}" y2="${y}" stroke="#E3E8F1" stroke-dasharray="2 4" stroke-width="1"/>
                  <text x="${P-6}" y="${y+3}" font-size="10" fill="#5B6B85" text-anchor="end">${v}%</text>`;
        }).join('')}
        <!-- area -->
        <path d="${areaD}" fill="url(#chart-area)">
          <animate attributeName="opacity" from="0" to="1" dur="800ms" fill="freeze"/>
        </path>
        <!-- line -->
        <path d="${pathD}" fill="none" stroke="#0055A4" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"
              stroke-dasharray="2000" stroke-dashoffset="2000">
          <animate attributeName="stroke-dashoffset" from="2000" to="0" dur="1.5s" fill="freeze"/>
        </path>
        <!-- points -->
        ${points.map((p, i) => `
          <circle cx="${p[0]}" cy="${p[1]}" r="4" fill="white" stroke="#0055A4" stroke-width="2">
            <animate attributeName="r" from="0" to="4" begin="${800 + i*80}ms" dur="200ms" fill="freeze"/>
          </circle>
          ${markers.includes(i) ? `
            <g>
              <line x1="${p[0]}" y1="${p[1] - 8}" x2="${p[0]}" y2="${p[1] - 28}" stroke="#00B8D9" stroke-width="2" stroke-dasharray="2 2"/>
              <circle cx="${p[0]}" cy="${p[1] - 32}" r="9" fill="#00B8D9"/>
              <text x="${p[0]}" y="${p[1] - 28}" font-size="9" fill="white" text-anchor="middle">📚</text>
            </g>
          ` : ''}
        `).join('')}
        <!-- x labels -->
        ${months.map((m, i) => `<text x="${P + i * xStep}" y="${H - P + 16}" font-size="11" fill="#5B6B85" text-anchor="middle">${m}</text>`).join('')}
      </svg>
    `;
  }

  // === Actions ===
  function toggleApprovals() {
    document.getElementById('approvals').classList.toggle('approvals--open');
  }
  function approve(id, employee) {
    const row = document.querySelector(`.approval-row[data-id="${id}"]`);
    if (!row) return;
    row.classList.add('approval-row--processing');
    setTimeout(() => {
      row.classList.add('approval-row--done');
      Toast.success(`Курс одобрен`, `${employee} получит уведомление`);
    }, 400);
  }
  function approveAll() {
    document.querySelectorAll('.approval-row').forEach((row, i) => {
      setTimeout(() => {
        row.classList.add('approval-row--processing');
        setTimeout(() => row.classList.add('approval-row--done'), 200);
      }, i * 240);
    });
    setTimeout(() => Toast.success('Все 3 заявки одобрены', 'Метрики до/после будут собраны через 30 дней'), 1000);
  }

  // === Tooltip ===
  let tooltipEl = null;
  function tip(target, text) {
    untip();
    tooltipEl = document.createElement('div');
    tooltipEl.className = 'tooltip tooltip--visible';
    tooltipEl.textContent = text;
    document.body.appendChild(tooltipEl);
    const rect = target.getBoundingClientRect();
    tooltipEl.style.left = (rect.left + rect.width / 2 - tooltipEl.offsetWidth / 2) + 'px';
    tooltipEl.style.top = (rect.top - tooltipEl.offsetHeight - 8) + 'px';
  }
  function untip() {
    if (tooltipEl) tooltipEl.remove();
    tooltipEl = null;
  }

  function init() {
    const root = document.querySelector('.route[data-route="manager"]');
    if (!root) return;
    root.innerHTML = render();
    // Open approvals by default for impact
    setTimeout(() => document.getElementById('approvals')?.classList.add('approvals--open'), 200);
  }

  window.ManagerScreen = { init, toggleApprovals, approve, approveAll, tip, untip };
  if (window.Router) window.Router.register('manager', init);
})();
