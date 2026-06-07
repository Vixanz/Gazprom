/* === Орбита · Chat engine === */
window.ChatEngine = (function () {
  // ===== Helpers =====
  function escapeHTML(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function formatMd(text) {
    // лёгкий markdown
    let s = escapeHTML(text);
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\n/g, '<br>');
    return s;
  }
  function citationsHTML(citations) {
    if (!citations || !citations.length) return '';
    return `
      <div class="msg-cites">
        ${citations.map(c => {
          const doc = window.findDoc ? window.findDoc(c.docId) : null;
          if (!doc) return '';
          return `
            <div class="msg-cite" onclick="window.openDoc && window.openDoc(${doc.id})">
              <div class="msg-cite__icon"><i class="ti ti-file-text"></i></div>
              <div class="msg-cite__body">
                <div class="msg-cite__title">${doc.title} <i class="ti ti-external-link"></i></div>
                <div class="msg-cite__snippet">${escapeHTML(c.snippet)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
  function actionsHTML(actions) {
    if (!actions || !actions.length) return '';
    return `
      <div class="msg-actions">
        ${actions.map(a => `
          <button class="btn ${a.primary ? 'btn--primary' : 'btn--secondary'} btn--sm"
                  onclick="ChatEngine.act('${a.target}', ${a.docId || 'null'})">
            <i class="ti ${a.icon || 'ti-arrow-right'}"></i>
            ${a.label}
          </button>
        `).join('')}
      </div>
    `;
  }

  // ===== Public: send/respond =====
  function addUserMsg(container, text) {
    const initials = (window.MOCK?.user?.initials) || 'ИП';
    const el = document.createElement('div');
    el.className = 'msg msg--user';
    el.innerHTML = `
      <div class="msg__avatar">${initials}</div>
      <div class="msg__bubble">${escapeHTML(text)}</div>
    `;
    container.appendChild(el);
    scrollToBottom(container);
  }

  function addTypingDots(container) {
    const el = document.createElement('div');
    el.className = 'typing-dots';
    el.innerHTML = `<span></span><span></span><span></span>`;
    container.appendChild(el);
    scrollToBottom(container);
    return el;
  }

  function addBotMsg(container, answer, citations, actions, opts = {}) {
    const el = document.createElement('div');
    el.className = 'msg msg--bot';
    el.innerHTML = `
      <div class="msg__avatar">🛰</div>
      <div style="min-width:0;">
        <div class="msg__bubble" data-bubble></div>
        <div class="msg-extras" style="display:none;" data-extras></div>
      </div>
    `;
    container.appendChild(el);
    const bubble = el.querySelector('[data-bubble]');
    const extras = el.querySelector('[data-extras]');

    if (opts.instant) {
      bubble.innerHTML = formatMd(answer);
      extras.innerHTML = citationsHTML(citations) + actionsHTML(actions);
      extras.style.display = 'block';
      scrollToBottom(container);
      return Promise.resolve();
    }

    // Streaming эффект
    bubble.classList.add('typing-cursor');
    return new Promise(resolve => {
      let i = 0;
      function step() {
        if (i >= answer.length) {
          bubble.classList.remove('typing-cursor');
          extras.innerHTML = citationsHTML(citations) + actionsHTML(actions);
          extras.style.display = 'block';
          scrollToBottom(container);
          resolve();
          return;
        }
        i += randInt(2, 4);
        bubble.innerHTML = formatMd(answer.slice(0, i));
        scrollToBottom(container);
        setTimeout(step, randInt(8, 18));
      }
      step();
    });
  }

  function scrollToBottom(container) {
    container.scrollTop = container.scrollHeight;
  }
  function randInt(a, b) { return Math.floor(a + Math.random() * (b - a + 1)); }

  // ===== Main flow =====
  async function send(container, text) {
    if (!text || !text.trim()) return;
    text = text.trim();
    addUserMsg(container, text);

    const dots = addTypingDots(container);
    const scenario = window.findScenario(text);
    const responder = scenario || window.randomFallback();
    const delay = scenario?.delay || randInt(800, 1400);
    await new Promise(r => setTimeout(r, delay));
    dots.remove();

    await addBotMsg(container, responder.answer, responder.citations, responder.actions);
  }

  async function sendByKey(container, key) {
    const sc = window.scenarioByKey(key);
    if (!sc) return;
    // Используем quick label вместо raw text
    const quickPrompt = (window.CHAT_QUICK_PROMPTS || []).find(q => q.key === key);
    const text = quickPrompt?.label || key;
    await send(container, text);
  }

  // ===== Actions handler =====
  function act(target, docId) {
    if (target === 'knowledge' && docId) {
      window.openDoc && window.openDoc(docId);
      return;
    }
    if (target === 'mentors') {
      window.Router.go('mentors');
      Toast.info('Открываю менторов', 'Подобрал 3 матча по вашему контексту');
      return;
    }
    if (window.Router && target) window.Router.go(target);
  }

  // ===== Welcome message =====
  function welcome(container) {
    const u = window.MOCK?.user;
    const text = `Привет, ${u ? u.name.split(' ')[0] : 'коллега'}! Я **Орбита** — корпоративный AI-агент.

Могу:
• Ответить по корп. базе знаний и регламентам.
• Подобрать курсы под вашу цель карьеры.
• Спланировать день с окнами под обучение.
• Эскалировать сложный вопрос к ментору с авто-резюме.

Что вас интересует? Можно нажать одну из быстрых кнопок ниже или написать свой вопрос.`;
    return addBotMsg(container, text, [], [
      { label: 'Что я могу спросить?', icon: 'ti-help', target: 'chat' },
    ], { instant: true });
  }

  return {
    send, sendByKey, addUserMsg, addBotMsg, addTypingDots, welcome, act,
  };
})();

// Helper: открыть документ из чата
window.openDoc = function (docId) {
  window.Router.go('knowledge');
  setTimeout(() => {
    const ev = new CustomEvent('open-doc', { detail: { docId } });
    document.dispatchEvent(ev);
  }, 50);
};
