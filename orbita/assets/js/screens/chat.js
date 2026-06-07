/* === Орбита · Chat screen === */
(function () {
  function render() {
    return `
      <div class="page-head">
        <div class="page-head__title">Чат с Орбитой</div>
        <div class="page-head__sub">Один помощник для обучения, карьеры и базы знаний · on-prem T-pro 2.0</div>
      </div>

      <div class="chat-screen">
        <!-- LEFT: history -->
        <aside class="chat-history">
          <div class="chat-history__head">История</div>
          <div class="chat-history__item chat-history__item--active">
            <div class="u-text-bold">Текущий диалог</div>
            <div class="chat-history__time">только что</div>
          </div>
          <div class="chat-history__item">
            <div>План перехода к тех-лиду</div>
            <div class="chat-history__time">вчера, 14:20</div>
          </div>
          <div class="chat-history__item">
            <div>Регламент работы с инцидентами</div>
            <div class="chat-history__time">23 мая</div>
          </div>
          <div class="chat-history__item">
            <div>Подбор курсов по DevOps</div>
            <div class="chat-history__time">21 мая</div>
          </div>
          <div class="chat-history__head" style="margin-top: var(--gz-s-12);">Закреплённые</div>
          <div class="chat-history__item">
            <div>📌 Авто-резюме встречи с Анной</div>
            <div class="chat-history__time">20 мая</div>
          </div>
        </aside>

        <!-- CENTER: conversation -->
        <div class="chat-main">
          <div class="chat-main__head">
            <div class="chat-main__avatar">🛰</div>
            <div>
              <div class="chat-main__name">Орбита · AI-агент</div>
              <div class="chat-main__status">
                <i class="ti ti-circle-filled" style="font-size:8px;"></i>
                On-prem · T-pro 2.0
              </div>
            </div>
            <div class="chat-main__actions">
              <button class="btn--icon" title="Очистить" onclick="ChatScreen.clear()"><i class="ti ti-eraser"></i></button>
              <button class="btn--icon" title="Настройки"><i class="ti ti-settings"></i></button>
            </div>
          </div>

          <div class="chat-messages" id="chatMessages"></div>

          <div class="chat-input">
            <div class="chat-quick" id="chatQuick"></div>
            <div class="chat-input__row">
              <textarea class="chat-input__field" id="chatInput" rows="1"
                placeholder="Спросите Орбиту что-нибудь… (Enter — отправить, Shift+Enter — новая строка)"></textarea>
              <button class="chat-input__send" id="chatSend" title="Отправить">
                <i class="ti ti-send"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- RIGHT: context -->
        <aside class="chat-context">
          <div class="chat-context__head">
            <i class="ti ti-target-arrow"></i> Контекст агента
          </div>

          <div class="ctx-block">
            <div class="ctx-block__title">Сотрудник</div>
            <div class="ctx-block__value">Иван Петров</div>
            <div class="u-text-small u-text-muted">Senior Backend · грейд 14</div>
          </div>

          <div class="ctx-block">
            <div class="ctx-block__title">Карьерная цель</div>
            <div class="ctx-block__value">Тех-лид</div>
            <div class="u-text-small u-text-muted">~8 месяцев до цели</div>
          </div>

          <div class="ctx-block">
            <div class="ctx-block__title">Активные курсы</div>
            <div class="ctx-block__value">5 курсов</div>
            <div class="ctx-block__chip-row">
              <span class="chip" style="font-size:11px;padding:3px 8px;">Security</span>
              <span class="chip" style="font-size:11px;padding:3px 8px;">Cloud</span>
              <span class="chip" style="font-size:11px;padding:3px 8px;">+3</span>
            </div>
          </div>

          <div class="ctx-block">
            <div class="ctx-block__title">Активные задачи</div>
            <div class="ctx-block__value">3 задачи</div>
            <div class="u-text-small u-text-muted">GZP-2042, GZP-2041, GZP-2043</div>
          </div>

          <div class="ctx-trust">
            <div class="ctx-trust__head">
              <i class="ti ti-shield-check"></i>
              Trusted AI
            </div>
            <div>
              Ответы только из корп. базы. Все запросы логируются. 152-ФЗ.
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  function bindQuick() {
    const container = document.getElementById('chatQuick');
    container.innerHTML = (window.CHAT_QUICK_PROMPTS || []).map(q => `
      <button class="chat-quick__btn" data-key="${q.key}">
        <i class="ti ${q.icon}"></i>
        ${q.label}
      </button>
    `).join('');
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-key]');
      if (!btn) return;
      ChatEngine.sendByKey(document.getElementById('chatMessages'), btn.dataset.key);
    });
  }

  function bindInput() {
    const input = document.getElementById('chatInput');
    const send = document.getElementById('chatSend');
    function dispatch() {
      const v = input.value.trim();
      if (!v) return;
      input.value = '';
      input.style.height = 'auto';
      ChatEngine.send(document.getElementById('chatMessages'), v);
    }
    send.addEventListener('click', dispatch);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        dispatch();
      }
    });
    // autosize
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(140, input.scrollHeight) + 'px';
    });
  }

  function init() {
    const root = document.querySelector('.route[data-route="chat"]');
    if (!root) return;
    root.innerHTML = render();
    bindQuick();
    bindInput();
    const container = document.getElementById('chatMessages');
    if (container && !container.dataset.welcomed) {
      ChatEngine.welcome(container);
      container.dataset.welcomed = '1';
    }
  }

  function clear() {
    const c = document.getElementById('chatMessages');
    if (!c) return;
    c.innerHTML = '';
    delete c.dataset.welcomed;
    ChatEngine.welcome(c);
    c.dataset.welcomed = '1';
  }

  window.ChatScreen = { init, clear };
  if (window.Router) window.Router.register('chat', init);
})();

/* === Drawer (FAB chat) — переиспользует ChatEngine === */
window.ChatDrawer = (function () {
  let el = null;

  function build() {
    if (el) return;
    el = document.createElement('div');
    el.className = 'chat-drawer';
    el.innerHTML = `
      <div class="chat-drawer__head">
        <div class="chat-main__avatar">🛰</div>
        <div>
          <div class="chat-main__name">Орбита</div>
          <div class="chat-main__status">
            <i class="ti ti-circle-filled" style="font-size:8px;"></i>
            On-prem · T-pro 2.0
          </div>
        </div>
        <button class="btn--icon chat-drawer__close" onclick="ChatDrawer.close()" title="Закрыть">
          <i class="ti ti-x"></i>
        </button>
      </div>
      <div class="chat-messages" id="drawerMessages"></div>
      <div class="chat-input">
        <div class="chat-quick" id="drawerQuick"></div>
        <div class="chat-input__row">
          <textarea class="chat-input__field" id="drawerInput" rows="1" placeholder="Спросите что-нибудь…"></textarea>
          <button class="chat-input__send" id="drawerSend"><i class="ti ti-send"></i></button>
        </div>
      </div>
    `;
    document.body.appendChild(el);

    const quick = el.querySelector('#drawerQuick');
    quick.innerHTML = (window.CHAT_QUICK_PROMPTS || []).slice(0, 4).map(q => `
      <button class="chat-quick__btn" data-key="${q.key}"><i class="ti ${q.icon}"></i>${q.label}</button>
    `).join('');
    quick.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-key]');
      if (!btn) return;
      ChatEngine.sendByKey(el.querySelector('#drawerMessages'), btn.dataset.key);
    });

    const input = el.querySelector('#drawerInput');
    const send = el.querySelector('#drawerSend');
    function dispatch() {
      const v = input.value.trim();
      if (!v) return;
      input.value = '';
      input.style.height = 'auto';
      ChatEngine.send(el.querySelector('#drawerMessages'), v);
    }
    send.addEventListener('click', dispatch);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); dispatch();
      }
    });
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(140, input.scrollHeight) + 'px';
    });

    const messages = el.querySelector('#drawerMessages');
    if (!messages.dataset.welcomed) {
      ChatEngine.welcome(messages);
      messages.dataset.welcomed = '1';
    }
  }

  function open() { build(); el.classList.add('chat-drawer--open'); }
  function close() { if (el) el.classList.remove('chat-drawer--open'); }
  function toggle() {
    build();
    el.classList.toggle('chat-drawer--open');
  }

  return { init: () => {}, open, close, toggle };
})();
