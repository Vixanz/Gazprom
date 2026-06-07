/* === Орбита · Knowledge Base === */
(function () {
  let activeFilter = null;
  let aiAnswered = false;

  function render() {
    const cats = Array.from(new Set(window.KNOWLEDGE.map(d => d.category)));
    return `
      <div class="page-head">
        <div class="page-head__title">База знаний</div>
        <div class="page-head__sub">Регламенты, инструкции, кейсы. Спросите Орбиту — она ответит с пруфами.</div>
      </div>

      <!-- AI SEARCH -->
      <div class="card" style="margin-bottom: var(--gz-s-24);">
        <div style="display:flex;gap:var(--gz-s-12);align-items:center;margin-bottom: var(--gz-s-12);">
          <div style="width:40px;height:40px;border-radius:var(--gz-r-sm);background:var(--gz-grad-cyan);display:flex;align-items:center;justify-content:center;color:white;font-size:20px;">🛰</div>
          <div style="flex:1;">
            <div style="font-weight:700;">Спросить Орбиту по базе знаний</div>
            <div class="u-text-small u-text-muted">RAG-поиск по 10 актуальным документам с цитированием</div>
          </div>
        </div>
        <div class="search">
          <i class="ti ti-search"></i>
          <input class="input input--lg" id="kbSearch"
            placeholder="Например: какие правила оформления pull request?">
        </div>
        <div id="kbAiAnswer" style="margin-top: var(--gz-s-16);"></div>
      </div>

      <!-- BODY -->
      <div style="display:grid;grid-template-columns:200px 1fr;gap:var(--gz-s-24);">
        <!-- Filters -->
        <aside>
          <div class="section-head" style="margin-bottom: var(--gz-s-8);">
            <div class="section-head__title" style="font-size:13px;text-transform:uppercase;letter-spacing:0.5px;color:var(--gz-muted);">Категории</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <button class="chip ${activeFilter === null ? 'chip--active' : ''}" data-filter="" style="justify-content:flex-start;width:100%;">
              Все · ${window.KNOWLEDGE.length}
            </button>
            ${cats.map(cat => {
              const count = window.KNOWLEDGE.filter(d => d.category === cat).length;
              return `<button class="chip ${activeFilter === cat ? 'chip--active' : ''}" data-filter="${cat}" style="justify-content:flex-start;width:100%;">
                ${cat} · ${count}
              </button>`;
            }).join('')}
          </div>
        </aside>

        <!-- Docs grid -->
        <div>
          <div id="docsGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:var(--gz-s-12);"></div>
        </div>
      </div>

      <!-- DRAWER -->
      <div id="docDrawer" class="doc-drawer">
        <div class="doc-drawer__head">
          <button class="btn--icon" onclick="KnowledgeScreen.closeDoc()" title="Закрыть">
            <i class="ti ti-x"></i>
          </button>
          <div style="flex:1;min-width:0;">
            <div class="u-text-small u-text-muted" id="docCat"></div>
            <div style="font-weight:700;font-size:18px;" id="docTitle"></div>
          </div>
        </div>
        <div class="doc-drawer__body">
          <div class="doc-drawer__meta">
            <span><i class="ti ti-user"></i> <span id="docAuthor"></span></span>
            <span><i class="ti ti-calendar"></i> <span id="docDate"></span></span>
          </div>
          <div class="doc-drawer__content" id="docContent"></div>
          <div style="margin-top: var(--gz-s-20);display:flex;gap:var(--gz-s-8);">
            <button class="btn btn--primary" onclick="KnowledgeScreen.askAboutDoc()">
              <i class="ti ti-message-chatbot"></i>
              Спросить Орбиту по этому документу
            </button>
            <button class="btn btn--secondary" onclick="Toast.success('Сохранено', 'Документ добавлен в закладки')">
              <i class="ti ti-bookmark"></i>
              В закладки
            </button>
          </div>
        </div>
      </div>
      <div id="docBackdrop" class="doc-backdrop" onclick="KnowledgeScreen.closeDoc()"></div>
    `;
  }

  function renderGrid() {
    const grid = document.getElementById('docsGrid');
    if (!grid) return;
    const docs = activeFilter
      ? window.KNOWLEDGE.filter(d => d.category === activeFilter)
      : window.KNOWLEDGE;
    grid.innerHTML = docs.map(d => `
      <div class="doc-card lift" onclick="KnowledgeScreen.openDoc(${d.id})">
        <div class="doc-card__head">
          <div class="doc-card__icon"><i class="ti ${docIcon(d.category)}"></i></div>
          <span class="badge ${categoryBadge(d.category)}">${d.category}</span>
        </div>
        <div class="doc-card__title">${d.title}</div>
        <div class="doc-card__snippet">${d.content.split('\n')[0].slice(0, 100)}...</div>
        <div class="doc-card__meta">
          <span><i class="ti ti-calendar"></i> ${d.updated}</span>
          <span><i class="ti ti-tags"></i> ${d.tags.length} тегов</span>
        </div>
      </div>
    `).join('');
  }

  function docIcon(cat) {
    return {
      'Регламент': 'ti-file-text',
      'Инструкция': 'ti-list-check',
      'Безопасность': 'ti-shield-check',
      'Кейс': 'ti-bulb',
      'Карьера': 'ti-route',
      'FAQ': 'ti-question-mark',
    }[cat] || 'ti-file';
  }
  function categoryBadge(cat) {
    return {
      'Регламент': 'badge--info',
      'Инструкция': 'badge--cyan',
      'Безопасность': 'badge--bad',
      'Кейс': 'badge--good',
      'Карьера': 'badge--warn',
      'FAQ': 'badge--muted',
    }[cat] || 'badge--muted';
  }

  function bindFilters() {
    document.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || null;
        document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('chip--active'));
        btn.classList.add('chip--active');
        renderGrid();
      });
    });
  }

  function bindSearch() {
    const input = document.getElementById('kbSearch');
    if (!input) return;
    let timer;
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        doAiSearch(input.value);
      }
    });
    input.addEventListener('input', () => {
      clearTimeout(timer);
      const v = input.value.trim();
      if (v.length < 3) {
        const a = document.getElementById('kbAiAnswer');
        if (a) a.innerHTML = '';
        return;
      }
      timer = setTimeout(() => doAiSearch(v), 600);
    });
  }

  function doAiSearch(query) {
    const a = document.getElementById('kbAiAnswer');
    if (!a || !query.trim()) return;
    a.innerHTML = `<div class="typing-dots" style="margin-left:0;"><span></span><span></span><span></span></div>`;
    setTimeout(() => {
      const scenario = window.findScenario(query);
      if (scenario) {
        a.innerHTML = renderAiAnswer(scenario.answer, scenario.citations);
      } else {
        a.innerHTML = renderAiAnswer(
          'Я нашёл несколько релевантных материалов. Уточните вопрос или откройте документы ниже.',
          [
            { docId: 1, snippet: window.findDoc(1).content.slice(0, 120) + '...' },
            { docId: 7, snippet: window.findDoc(7).content.slice(0, 120) + '...' },
          ]
        );
      }
    }, 900);
  }

  function renderAiAnswer(text, citations) {
    return `
      <div style="background:linear-gradient(135deg,#EAF4FF,#FFF);border:1px solid var(--gz-blue-12);border-radius:var(--gz-r-md);padding:var(--gz-s-16);">
        <div style="display:flex;gap:var(--gz-s-8);align-items:center;margin-bottom:var(--gz-s-12);">
          <i class="ti ti-sparkles" style="color:var(--gz-cyan);"></i>
          <span class="u-text-small u-text-bold">Ответ Орбиты</span>
          <span class="badge badge--good" style="margin-left:auto;"><i class="ti ti-shield-check"></i> с цитатами</span>
        </div>
        <div style="font-size:var(--gz-fs-14);line-height:1.6;white-space:pre-wrap;">${escapeMd(text)}</div>
        ${citations && citations.length ? `
          <div style="margin-top:var(--gz-s-12);display:flex;flex-direction:column;gap:6px;">
            ${citations.map(c => {
              const doc = window.findDoc(c.docId);
              if (!doc) return '';
              return `<div class="msg-cite" onclick="KnowledgeScreen.openDoc(${doc.id})">
                <div class="msg-cite__icon"><i class="ti ti-file-text"></i></div>
                <div class="msg-cite__body">
                  <div class="msg-cite__title">${doc.title} <i class="ti ti-external-link"></i></div>
                  <div class="msg-cite__snippet">${c.snippet}</div>
                </div>
              </div>`;
            }).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function escapeMd(s) {
    let x = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    x = x.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return x;
  }

  let openedDoc = null;
  function openDoc(id) {
    const doc = window.findDoc(id);
    if (!doc) return;
    openedDoc = doc;
    document.getElementById('docCat').textContent = doc.category;
    document.getElementById('docTitle').textContent = doc.title;
    document.getElementById('docAuthor').textContent = doc.author;
    document.getElementById('docDate').textContent = 'Обновлён ' + doc.updated;
    document.getElementById('docContent').innerHTML = escapeMd(doc.content);
    document.getElementById('docDrawer').classList.add('doc-drawer--open');
    document.getElementById('docBackdrop').classList.add('doc-backdrop--visible');
  }
  function closeDoc() {
    document.getElementById('docDrawer').classList.remove('doc-drawer--open');
    document.getElementById('docBackdrop').classList.remove('doc-backdrop--visible');
    openedDoc = null;
  }
  function askAboutDoc() {
    if (!openedDoc) return;
    closeDoc();
    setTimeout(() => {
      window.Router.go('chat');
      setTimeout(() => {
        const c = document.getElementById('chatMessages');
        if (c) ChatEngine.send(c, `Расскажи подробнее про регламент: "${openedDoc.title}"`);
      }, 200);
    }, 200);
  }

  function init() {
    const root = document.querySelector('.route[data-route="knowledge"]');
    if (!root) return;
    root.innerHTML = render();
    renderGrid();
    bindFilters();
    bindSearch();
    document.addEventListener('open-doc', (e) => {
      const id = e.detail?.docId;
      if (id) openDoc(id);
    });
  }

  window.KnowledgeScreen = { init, openDoc, closeDoc, askAboutDoc };
  if (window.Router) window.Router.register('knowledge', init);
})();
