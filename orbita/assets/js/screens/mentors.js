/* === Орбита · Mentors === */
(function () {
  function render() {
    const u = window.MOCK.user;
    const m = window.MOCK.mentors;
    const sessions = window.MOCK.sessions;
    const usedPct = (u.consultationsUsed / u.consultationsTotal) * 100;

    return `
      <div class="page-head">
        <div class="page-head__title">Менторы и консультации</div>
        <div class="page-head__sub">5 бесплатных консультаций с экспертами в год. AI-агент готовит резюме перед эскалацией.</div>
      </div>

      <!-- COUNTER + ESCALATE -->
      <div class="mentor-counter">
        <div class="mentor-counter__body">
          <div class="mentor-counter__label">Платные консультации в этом году</div>
          <div class="mentor-counter__big">${u.consultationsUsed} из ${u.consultationsTotal}</div>
          <div class="mentor-counter__sub">
            Орбита закрывает большую часть запросов сама, экономя ваш лимит. К человеку — только сложные вопросы со смарт-резюме.
          </div>
          <div class="mentor-counter__progress">
            <div style="--w: ${usedPct}%;"></div>
          </div>
        </div>
        <button class="btn btn--cyan btn--lg" onclick="MentorsScreen.openEscalate()">
          <i class="ti ti-user-up"></i>
          Эскалировать к ментору
        </button>
      </div>

      <div class="section-head">
        <div>
          <div class="section-head__title">Рекомендованные Орбитой</div>
          <div class="section-head__sub">По вашей цели «${u.targetRole}» и текущему контексту</div>
        </div>
      </div>

      <div class="mentor-grid">
        ${m.map((mn, i) => `
          <div class="mentor-card ${i === 0 ? 'mentor-card--featured' : ''}">
            <div class="mentor-card__top">
              <div class="avatar avatar--lg">${mn.initials}</div>
              <div style="flex:1;min-width:0;">
                <div class="mentor-card__name">${mn.name}</div>
                <div class="mentor-card__role">${mn.role}</div>
                <div class="mentor-card__rating">
                  <i class="ti ti-star-filled"></i>
                  ${mn.rating} · ${mn.sessions} сессий
                </div>
              </div>
            </div>
            <div class="mentor-card__skills">
              ${mn.skills.map(s => `<span class="chip" style="font-size:11px;padding:3px 8px;">${s}</span>`).join('')}
            </div>
            <div class="mentor-card__bio">${mn.bio}</div>
            <div class="mentor-card__path">
              <i class="ti ti-route"></i> ${mn.pathFrom} → ${mn.pathTo}
            </div>
            <div class="mentor-card__footer">
              <span class="mentor-card__availability ${mn.availability === 'today' ? 'today' : mn.availability === 'busy' ? 'busy' : ''}">
                <i class="ti ti-clock"></i> ${mn.availabilityText}
              </span>
              <button class="btn btn--primary btn--sm" onclick="MentorsScreen.book('${mn.name}')">
                <i class="ti ti-calendar-event"></i>
                Запросить
              </button>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- MY SESSIONS -->
      <div class="section-head" style="margin-top: var(--gz-s-32);">
        <div>
          <div class="section-head__title">Мои сессии</div>
          <div class="section-head__sub">История и предстоящие встречи</div>
        </div>
      </div>
      <div>
        ${sessions.map(s => `
          <div class="session-row">
            <div class="avatar">${(s.mentor.split(' ').map(x => x[0]).slice(0,2).join(''))}</div>
            <div>
              <div class="session-row__topic">${s.topic}</div>
              <div class="session-row__meta">
                <strong>${s.mentor}</strong> · ${s.date} · ${s.duration}
              </div>
            </div>
            <div>
              ${s.status === 'completed'
                ? `<span class="badge badge--good"><i class="ti ti-circle-check"></i> Завершена · ${'★'.repeat(s.rating)}</span>`
                : `<span class="badge badge--cyan"><i class="ti ti-clock"></i> Предстоящая</span>`}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  let selectedMentor = null;

  function openEscalate() {
    const m = window.MOCK.mentors.slice(0, 3);
    selectedMentor = m[0].name;

    const html = `
      <div class="modal__backdrop" onclick="if(event.target===this)MentorsScreen.closeModal()">
        <div class="modal modal--lg" onclick="event.stopPropagation()">
          <div class="modal__header">
            <div class="modal__title">Эскалация к ментору</div>
            <button class="btn--icon" onclick="MentorsScreen.closeModal()"><i class="ti ti-x"></i></button>
          </div>
          <div class="modal__body">
            <p class="u-text-muted u-text-small u-mb-16">Орбита автоматически собрала резюме разговора. Ментор получит контекст — вам не придётся пересказывать с нуля.</p>

            <label class="u-text-bold u-text-small">Тема вашего вопроса</label>
            <input class="input" id="escTopic" value="Архитектурный спор по решению для биллинга" style="margin-top:6px;">

            <div class="esc-summary">
              <div class="esc-summary__head">
                <i class="ti ti-sparkles" style="color: var(--gz-cyan);"></i>
                Авто-резюме от Орбиты
              </div>
              <div class="u-text-small" style="line-height:1.6;">
                Иван (Senior Backend, грейд 14) запросил помощь в разрешении архитектурного спора по проекту биллинга.
                Контекст:
                • Текущая задача — GZP-2042 (рефакторинг billing).
                • Цель карьеры — Тех-лид (8 месяцев).
                • Уровень Architecture — 2/5 (gap для цели).
                Бот предложил 4 подхода (документация решений, прототипирование, ADR, третья сторона). Иван запросил живую консультацию для глубокого разбора.
              </div>
            </div>

            <div class="u-text-bold u-text-small u-mt-16 u-mb-8">3 матченных ментора:</div>

            ${m.map((mn, i) => `
              <div class="esc-mentor-pick ${i === 0 ? 'esc-mentor-pick--selected' : ''}" data-name="${mn.name}">
                <div class="avatar">${mn.initials}</div>
                <div style="flex:1;">
                  <div class="u-text-bold u-text-small">${mn.name}</div>
                  <div class="u-text-tiny u-text-muted">${mn.role} · ★ ${mn.rating} · ${mn.availabilityText}</div>
                  <div class="u-text-tiny u-mt-8" style="color: var(--gz-deep);">
                    <i class="ti ti-route"></i> ${mn.pathFrom} → ${mn.pathTo}
                  </div>
                </div>
                <div class="u-text-small u-text-bold" style="color: var(--gz-good);">
                  ${85 - i * 7}% match
                </div>
              </div>
            `).join('')}
          </div>
          <div class="modal__footer">
            <button class="btn btn--ghost" onclick="MentorsScreen.closeModal()">Отмена</button>
            <button class="btn btn--primary" onclick="MentorsScreen.send()">
              <i class="ti ti-send"></i>
              Отправить запрос
            </button>
          </div>
        </div>
      </div>
    `;
    const wrap = document.createElement('div');
    wrap.id = 'escModalWrap';
    wrap.innerHTML = html;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      const pick = e.target.closest('.esc-mentor-pick');
      if (!pick) return;
      document.querySelectorAll('.esc-mentor-pick').forEach(x => x.classList.remove('esc-mentor-pick--selected'));
      pick.classList.add('esc-mentor-pick--selected');
      selectedMentor = pick.dataset.name;
    });
  }

  function closeModal() {
    const m = document.getElementById('escModalWrap');
    if (m) m.remove();
  }

  function send() {
    closeModal();
    Toast.success('Запрос отправлен', `Ментор ${selectedMentor} ответит в течение 2 часов`);
  }

  function book(name) {
    Toast.success('Запрос на сессию отправлен', `${name} получит уведомление`);
  }

  function init() {
    const root = document.querySelector('.route[data-route="mentors"]');
    if (!root) return;
    root.innerHTML = render();
  }

  window.MentorsScreen = { init, openEscalate, closeModal, send, book };
  if (window.Router) window.Router.register('mentors', init);
})();
