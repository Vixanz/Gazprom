/* === Орбита · Achievements / Orbit map === */
(function () {
  function render() {
    const u = window.MOCK.user;
    return `
      <div class="page-head">
        <div class="page-head__title">Карта орбиты</div>
        <div class="page-head__sub">Ваше развитие как путешествие по солнечной системе компетенций</div>
      </div>

      <!-- HERO with orbit map -->
      <div class="achv-hero">
        <div class="achv-hero__stars"></div>
        <div class="achv-hero__info">
          <div>
            <div class="achv-hero__title">Иван Петров</div>
            <div class="achv-hero__desc">Senior Backend · Курс на тех-лида. Вы открыли ${u.achievements} планет из ${u.achievementsTotal} и набрали ${u.xp.toLocaleString('ru-RU')} XP.</div>
            <div class="achv-stats">
              <div class="achv-stat"><div class="achv-stat__value" data-counter="${u.xp}">0</div><div class="achv-stat__label">XP всего</div></div>
              <div class="achv-stat"><div class="achv-stat__value" data-counter="${u.achievements}">0</div><div class="achv-stat__label">Бейджей</div></div>
              <div class="achv-stat"><div class="achv-stat__value">#2</div><div class="achv-stat__label">в команде</div></div>
            </div>
            <div class="next-planet">
              <div class="next-planet__head">
                <span>До планеты "Soft Skills"</span>
                <span>720 XP</span>
              </div>
              <div class="next-planet__bar"><div style="width: 62%;"></div></div>
            </div>
          </div>
          <div class="orbit-svg-wrap">
            ${orbitSvg()}
          </div>
        </div>
      </div>

      <!-- BADGES -->
      <div class="section-head">
        <div>
          <div class="section-head__title">Бейджи</div>
          <div class="section-head__sub">${window.MOCK.badges.filter(b => b.unlocked).length} из ${window.MOCK.badges.length} открыто (всего достижений: ${u.achievementsTotal})</div>
        </div>
        <button class="btn btn--ghost btn--sm">
          Все бейджи <i class="ti ti-arrow-right"></i>
        </button>
      </div>
      <div class="badges-grid">
        ${window.MOCK.badges.map(b => `
          <div class="badge-tile ${b.unlocked ? '' : 'badge-tile--locked'}"
               onclick="${b.unlocked ? `Toast.info('${b.name}','Этот бейдж уже ваш')` : `Toast.info('${b.name}','Заблокирован — продолжайте развиваться!')`}">
            <div class="badge-tile__icon"><i class="ti ${b.icon}"></i></div>
            <div class="badge-tile__name">${b.name}</div>
          </div>
        `).join('')}
      </div>

      <!-- LEADERBOARD + REWARDS -->
      <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:var(--gz-s-24);margin-top:var(--gz-s-32);">
        <!-- Leaderboard -->
        <div class="card">
          <div class="section-head" style="margin-bottom: var(--gz-s-12);">
            <div>
              <div class="section-head__title">Лидерборд команды</div>
              <div class="section-head__sub">XP за май 2026</div>
            </div>
          </div>
          ${window.MOCK.leaderboard.map((l, i) => {
            const rank = i + 1;
            const ch = l.change === '0' ? 'leader-change--same' :
              (l.change.startsWith('-') || l.change.startsWith('−') ? 'leader-change--down' : '');
            const initials = l.name.split(' ').map(x => x[0]).slice(0,2).join('');
            return `
              <div class="leader-row ${l.isCurrent ? 'leader-row--current' : ''}">
                <div class="leader-rank leader-rank--${rank}">${rank === 1 ? '👑' : rank}</div>
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <div class="avatar avatar--sm">${initials}</div>
                  <div class="leader-name u-truncate">${l.name}${l.isCurrent ? ' · вы' : ''}</div>
                </div>
                <div class="leader-xp">${l.xp.toLocaleString('ru-RU')}</div>
                <div class="leader-change ${ch}">${l.change}</div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Rewards -->
        <div>
          <div class="section-head">
            <div>
              <div class="section-head__title">Магазин бонусов</div>
              <div class="section-head__sub">Обменивайте XP на реальные плюшки</div>
            </div>
            <div class="badge badge--warn">⚡ ${u.xp.toLocaleString('ru-RU')} XP доступно</div>
          </div>
          <div class="rewards-grid">
            ${window.MOCK.rewards.map(r => `
              <div class="reward-card" onclick="AchievementsScreen.redeem('${r.name}', ${r.cost})">
                <div class="reward-card__cover" style="background: ${r.bg};">
                  <i class="ti ${r.icon}"></i>
                </div>
                <div class="reward-card__body">
                  <div class="reward-card__name">${r.name}</div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="reward-card__price"><i class="ti ti-bolt-filled"></i>${r.cost.toLocaleString('ru-RU')} XP</span>
                    <button class="btn btn--ghost btn--sm" style="font-size:11px;">Обменять</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function orbitSvg() {
    return `
      <svg class="orbit-svg" viewBox="0 0 540 420">
        <defs>
          <radialGradient id="sun-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFE583"/>
            <stop offset="50%" stop-color="#E07A1A"/>
            <stop offset="100%" stop-color="#D14343"/>
          </radialGradient>
          <path id="rocket-path" d="M270,80 A 190,90 0 1 1 270,300" fill="none"/>
        </defs>

        <!-- Орбиты (эллипсы) -->
        <ellipse class="orbit-path" cx="270" cy="210" rx="60" ry="32"/>
        <ellipse class="orbit-path" cx="270" cy="210" rx="110" ry="56"/>
        <ellipse class="orbit-path" cx="270" cy="210" rx="160" ry="82"/>
        <ellipse class="orbit-path" cx="270" cy="210" rx="220" ry="118"/>

        <!-- Солнце-ядро (центр) -->
        <g style="transform-origin: 270px 210px;">
          <circle class="orbit-sun" cx="270" cy="210" r="22"/>
          <text x="270" y="216" text-anchor="middle" fill="white" font-size="11" font-weight="700">Я</text>
        </g>

        <!-- Планета 1: Backend (открыта) -->
        <g class="planet-group planet-group--1">
          <g transform="translate(330, 210)">
            <circle class="planet-glow" r="14" fill="#0055A4" style="color:#0055A4;"/>
            <text class="planet-label" y="-22">Backend</text>
          </g>
        </g>

        <!-- Планета 2: DevOps -->
        <g class="planet-group planet-group--2">
          <g transform="translate(380, 210)">
            <circle class="planet-glow" r="16" fill="#7B61FF" style="color:#7B61FF;"/>
            <text class="planet-label" y="-24">DevOps</text>
          </g>
        </g>

        <!-- Планета 3: Security -->
        <g class="planet-group planet-group--3">
          <g transform="translate(430, 210)">
            <circle class="planet-glow" r="12" fill="#1B9F6A" style="color:#1B9F6A;"/>
            <text class="planet-label" y="-20">Security</text>
          </g>
        </g>

        <!-- Планета 4: Soft Skills (closed - dimmed) -->
        <g class="planet-group planet-group--4">
          <g transform="translate(490, 210)">
            <circle class="planet-glow" r="14" fill="#E07A1A" style="color:#E07A1A;" opacity="0.55"/>
            <text class="planet-label" y="-22" opacity="0.6">Soft Skills</text>
          </g>
        </g>

        <!-- Ракета на орбите Backend -->
        <g class="rocket-orbit">
          <g transform="translate(330, 210)">
            <text class="rocket-icon" text-anchor="middle" dy="6" font-size="22">🛰</text>
          </g>
        </g>
      </svg>
    `;
  }

  function redeem(name, cost) {
    if (window.MOCK.user.xp < cost) {
      Toast.warn('Недостаточно XP', `Нужно ещё ${cost - window.MOCK.user.xp} XP`);
      return;
    }
    Toast.success(`Награда получена: ${name}`, `Списано ${cost.toLocaleString('ru-RU')} XP`);
  }

  function init() {
    const root = document.querySelector('.route[data-route="achievements"]');
    if (!root) return;
    root.innerHTML = render();
  }

  window.AchievementsScreen = { init, redeem };
  if (window.Router) window.Router.register('achievements', init);
})();
