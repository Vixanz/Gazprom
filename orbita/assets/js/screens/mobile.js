/* === Орбита · Mobile preview === */
(function () {
  function render() {
    const u = window.MOCK.user;
    const slots = window.MOCK.plan.slice(1, 4);
    return `
      <div class="page-head">
        <div class="page-head__title">Мобильное приложение</div>
        <div class="page-head__sub">Предпросмотр iOS / Android-приложения «Орбита»</div>
      </div>

      <div class="mobile-frame">
        <div class="mobile-device">
          <div class="mobile-screen">
            <div class="mobile-status">
              <span>9:41</span>
              <span><i class="ti ti-signal-4g"></i> <i class="ti ti-wifi"></i> <i class="ti ti-battery-3"></i></span>
            </div>

            <div class="mobile-header">
              <div class="mobile-hello">${greeting()}</div>
              <div class="mobile-name">${u.name.split(' ')[0]} 👋</div>
            </div>

            <div class="mobile-content">

              <!-- Orbita CTA -->
              <div class="mobile-orbita-cta" onclick="Toast.info('Открываю чат','С главного экрана')">
                <div style="font-size:24px;">🛰</div>
                <div style="flex:1;">
                  <div style="font-weight:700;">Спросить Орбиту</div>
                  <div style="font-size:11px;opacity:0.85;">Курс, ментор, план — за один тап</div>
                </div>
                <i class="ti ti-arrow-right"></i>
              </div>

              <!-- Today plan -->
              <div class="mobile-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <div style="font-weight:700;font-size:13px;">План на сегодня</div>
                  <span class="badge badge--info" style="font-size:10px;">${slots.length} слота</span>
                </div>
                ${slots.map(s => `
                  <div class="mobile-mini-slot">
                    <span class="mobile-mini-time">${s.time}</span>
                    <span style="flex:1;">${s.title}</span>
                  </div>
                `).join('')}
              </div>

              <!-- Capsule -->
              <div class="mobile-card">
                <div style="display:flex;align-items:center;gap:12px;">
                  <svg viewBox="0 0 80 140" style="width:48px;height:84px;">
                    <defs>
                      <linearGradient id="mcap-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stop-color="#0055A4"/>
                        <stop offset="100%" stop-color="#00B8D9"/>
                      </linearGradient>
                      <clipPath id="mcap-clip"><rect x="14" y="20" width="52" height="110" rx="14"/></clipPath>
                    </defs>
                    <rect x="14" y="20" width="52" height="110" rx="14" fill="none" stroke="#E3E8F1" stroke-width="2"/>
                    <rect x="28" y="12" width="24" height="10" rx="3" fill="#E3E8F1"/>
                    <g clip-path="url(#mcap-clip)">
                      <rect x="14" y="64" width="52" height="66" fill="url(#mcap-grad)"/>
                    </g>
                  </svg>
                  <div style="flex:1;">
                    <div style="font-weight:700;font-size:13px;">Заправка дня · 60%</div>
                    <div style="font-size:11px;color:var(--gz-muted);margin-top:2px;">Ещё 2 задачи до бонуса</div>
                    <div class="progress" style="margin-top:8px;height:6px;"><div class="progress__bar" style="width:60%;"></div></div>
                  </div>
                </div>
              </div>

              <!-- Quick chat -->
              <div class="mobile-card" style="background: linear-gradient(135deg,#EAF4FF,#FFF);">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                  <i class="ti ti-sparkles" style="color:var(--gz-cyan);"></i>
                  <span style="font-weight:700;font-size:12px;">Орбита подсказывает</span>
                </div>
                <div style="font-size:13px;line-height:1.4;color:var(--gz-deep);">
                  Между встречами есть 25 мин — успеете закрыть «Idempotency keys»? Это связано с задачей GZP-2042.
                </div>
                <button class="btn btn--primary btn--sm" style="margin-top:8px;font-size:11px;padding:6px 10px;">
                  Запустить
                </button>
              </div>

            </div>

            <div class="mobile-bottom-bar">
              <div class="mobile-bb-item mobile-bb-item--active">
                <i class="ti ti-home-filled"></i>
                <span>Главная</span>
              </div>
              <div class="mobile-bb-item">
                <i class="ti ti-book-2"></i>
                <span>Обучение</span>
              </div>
              <div class="mobile-bb-item">
                <i class="ti ti-message-chatbot"></i>
                <span>Чат</span>
              </div>
              <div class="mobile-bb-item">
                <i class="ti ti-user"></i>
                <span>Профиль</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="max-width: 720px; margin: 0 auto; text-align:center;">
        <h3 style="margin-bottom: 8px;">Зачем мобильное приложение</h3>
        <p class="u-text-muted u-text-small">
          В поле, на встрече, между задачами — сотрудник остаётся на связи с Орбитой.
          Пуш-уведомления о слотах, голосовой ввод вопросов, оффлайн-доступ к плану дня.
        </p>
      </div>
    `;
  }

  function greeting() {
    const h = new Date().getHours();
    return h < 5 ? 'Доброй ночи' :
           h < 12 ? 'Доброе утро' :
           h < 18 ? 'Добрый день' : 'Добрый вечер';
  }

  function init() {
    const root = document.querySelector('.route[data-route="mobile"]');
    if (!root) return;
    root.innerHTML = render();
  }

  window.MobileScreen = { init };
  if (window.Router) window.Router.register('mobile', init);
})();
