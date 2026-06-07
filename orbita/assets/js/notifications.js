/* === Орбита · Тост-уведомления === */
window.Toast = (function () {
  function getContainer() {
    let c = document.querySelector('.toast-container');
    if (!c) {
      c = document.createElement('div');
      c.className = 'toast-container';
      document.body.appendChild(c);
    }
    return c;
  }

  function show(type, title, msg, opts = {}) {
    const c = getContainer();
    const t = document.createElement('div');
    t.className = `toast toast--${type}`;

    const iconMap = {
      success: 'ti-circle-check',
      info:    'ti-info-circle',
      warn:    'ti-alert-triangle',
      error:   'ti-x',
    };

    t.innerHTML = `
      <div class="toast__icon"><i class="ti ${iconMap[type] || 'ti-info-circle'}"></i></div>
      <div class="toast__body">
        <div class="toast__title">${title}</div>
        ${msg ? `<div class="toast__msg">${msg}</div>` : ''}
      </div>
    `;
    c.appendChild(t);

    const dur = opts.duration || 4000;
    setTimeout(() => {
      t.classList.add('toast--leaving');
      setTimeout(() => t.remove(), 260);
    }, dur);

    return t;
  }

  return {
    success: (title, msg, opts) => show('success', title, msg, opts),
    info:    (title, msg, opts) => show('info', title, msg, opts),
    warn:    (title, msg, opts) => show('warn', title, msg, opts),
    error:   (title, msg, opts) => show('error', title, msg, opts),
  };
})();
