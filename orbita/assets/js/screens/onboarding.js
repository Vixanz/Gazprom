/* === Орбита · Onboarding (Дип:код) === */
(function () {
  function render() {
    const checklist = window.MOCK.onboardingChecklist;
    const total = checklist.length;
    const done = checklist.filter(x => x.done).length;
    const progress = Math.round((done / total) * 100);

    return `
      <div class="page-head">
        <div class="page-head__title">Онбординг «Дип:код» · Неделя 1 👋</div>
        <div class="page-head__sub">Программа стажировки для будущих инженеров ИТ-кластера. Орбита ведёт по шагам.</div>
      </div>

      <!-- WEEKS PROGRESS -->
      <div class="onb-weeks">
        <div class="onb-week onb-week--done">
          <div class="onb-week__num"><i class="ti ti-check"></i> Неделя 1</div>
          <div class="onb-week__label">Доступы и знакомство</div>
        </div>
        <div class="onb-week onb-week--active">
          <div class="onb-week__num">→ Неделя 2</div>
          <div class="onb-week__label">Первая задача</div>
        </div>
        <div class="onb-week">
          <div class="onb-week__num">Неделя 3</div>
          <div class="onb-week__label">Парное программирование</div>
        </div>
        <div class="onb-week">
          <div class="onb-week__num">Неделя 4</div>
          <div class="onb-week__label">Pulse-ревью</div>
        </div>
      </div>

      <div class="onb">
        <!-- LEFT -->
        <div>
          <!-- Today's step -->
          <div class="onb-step-card">
            <div class="onb-step-card__num">Сегодняшний шаг</div>
            <div class="onb-step-card__title">Получите доступ к Git и пройдите PR-туториал</div>
            <p class="onb-step-card__desc">
              Запросите доступ через корп. портал → раздел «Доступы» → выберите репозиторий вашей команды.
              После — Орбита проведёт вас через короткий туториал по созданию первого PR.
            </p>
            <div style="display:flex;gap:var(--gz-s-8);position:relative;z-index:1;">
              <button class="btn btn--cyan" onclick="Toast.success('Готово','Шаг отмечен как выполненный')">
                <i class="ti ti-check"></i> Отметить как выполнено
              </button>
              <button class="btn btn--ghost" style="background: var(--gz-white-16);color:white;" onclick="Router.go('chat')">
                <i class="ti ti-message-chatbot"></i> Спросить Орбиту
              </button>
              <button class="btn btn--ghost" style="background: var(--gz-white-16);color:white;" onclick="Toast.info('Сообщение отправлено','Наставник ответит в течение часа')">
                <i class="ti ti-message-circle"></i> Наставнику
              </button>
            </div>
          </div>

          <!-- Checklist -->
          <div class="onb-checklist">
            <div class="section-head" style="margin-bottom: var(--gz-s-12);">
              <div>
                <div class="section-head__title">Чек-лист первой недели</div>
                <div class="section-head__sub">${done} из ${total} шагов · ${progress}%</div>
              </div>
              <div>
                <div class="progress" style="width:120px;"><div class="progress__bar" style="width:${progress}%;"></div></div>
              </div>
            </div>
            ${checklist.map(t => `
              <div class="onb-task ${t.done ? 'onb-task--done' : ''} ${t.active ? 'onb-task--active' : ''}"
                   onclick="OnboardingScreen.toggle('${t.id}')">
                <div class="onb-check"><i class="ti ti-check"></i></div>
                <div class="onb-task__name">${t.task}</div>
                ${t.active ? '<span class="badge badge--cyan" style="margin-left:auto;">текущий</span>' : ''}
                ${t.done ? '<span class="badge badge--good" style="margin-left:auto;">✓</span>' : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- RIGHT: Mentor + Mini-chat -->
        <aside>
          <div class="onb-mentor" style="margin-bottom: var(--gz-s-16);">
            <div class="u-text-small u-text-muted u-text-bold" style="text-transform:uppercase;letter-spacing:0.5px;margin-bottom:var(--gz-s-12);">
              <i class="ti ti-user-heart"></i> Ваш наставник
            </div>
            <div style="display:flex;gap:var(--gz-s-12);align-items:center;margin-bottom:var(--gz-s-12);">
              <div class="avatar avatar--lg">АМ</div>
              <div>
                <div class="u-text-bold">Анна Михайлова</div>
                <div class="u-text-small u-text-muted">Тех-лид · Платформа</div>
              </div>
            </div>
            <button class="btn btn--secondary btn--block btn--sm">
              <i class="ti ti-calendar"></i> Запланировать встречу
            </button>
          </div>

          <div class="onb-mentor">
            <div class="u-text-small u-text-muted u-text-bold" style="text-transform:uppercase;letter-spacing:0.5px;margin-bottom:var(--gz-s-12);">
              <i class="ti ti-message-chatbot"></i> Орбита-новичок
            </div>
            <p class="u-text-small u-text-muted u-mb-16">
              Специальный режим Орбиты для стажёров: упрощённые объяснения, ссылки на людей и быстрые подсказки по корпоративным процессам.
            </p>
            <div class="card" style="background: var(--gz-blue-08);border-color:var(--gz-blue-12);padding:var(--gz-s-12);">
              <div class="u-text-small">«Подскажи, как написать первый PR?»</div>
              <div class="u-text-tiny u-text-muted u-mt-8">→ Орбита: смотри сценарий "PR" в чате</div>
            </div>
            <button class="btn btn--primary btn--block" style="margin-top: var(--gz-s-12);" onclick="Router.go('chat')">
              <i class="ti ti-arrow-right"></i> Открыть чат
            </button>
          </div>
        </aside>
      </div>
    `;
  }

  function toggle(id) {
    const item = window.MOCK.onboardingChecklist.find(x => x.id === id);
    if (!item) return;
    item.done = !item.done;
    init();
    if (item.done) Toast.success('Шаг закрыт', '+50 XP к заправке капсулы');
  }

  function init() {
    const root = document.querySelector('.route[data-route="onboarding"]');
    if (!root) return;
    root.innerHTML = render();
  }

  window.OnboardingScreen = { init, toggle };
  if (window.Router) window.Router.register('onboarding', init);
})();
