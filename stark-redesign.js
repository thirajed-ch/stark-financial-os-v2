/* STARK V2 — Icon + brand polish patch
   Presentation only. Does not touch accounting calculations or stored data. */
(() => {
  const paths = {
    home: '<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    plan: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    assets: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-7"/>',
    settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    income: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    expense: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    payment: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
    invest: '<path d="M4 17 9 12l3 3 8-9"/><path d="M14 6h6v6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  const icon = name => `<svg class="stark-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name] || paths.list}</svg>`;
  const setIcon = (el, name) => {
    if (!el) return;
    el.innerHTML = icon(name);
    el.setAttribute('aria-hidden', 'true');
  };
  function injectStyles() {
    if (document.getElementById('stark-v2-icon-polish')) return;
    const style = document.createElement('style');
    style.id = 'stark-v2-icon-polish';
    style.textContent = `
      .stark-svg{width:20px;height:20px;display:block;flex:none;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
      .bottomnav .stark-svg{width:22px;height:22px;margin:0 auto 3px}
      .quickicon .stark-svg,.txicon .stark-svg{width:20px;height:20px}
      .headbtn{display:inline-flex;align-items:center;gap:7px}
      .headbtn .stark-svg{width:17px;height:17px}
      .typepick button{display:flex;align-items:center;justify-content:center;gap:5px}
      .typepick .stark-svg{width:17px;height:17px}
      .modalhead .close{display:grid;place-items:center}
      .modalhead .close .stark-svg{width:20px;height:20px}
      .brand small{letter-spacing:1.5px}
    `;
    document.head.appendChild(style);
  }
  function apply() {
    injectStyles();
    document.title = 'STARK Financial OS V2';
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.content = '#171B24';
    const brandVersion = document.querySelector('.brand small');
    if (brandVersion) brandVersion.textContent = 'FINANCIAL OS · V2';
    const head = document.querySelector('.headbtn');
    if (head && head.dataset.starkIcon !== 'settings') {
      head.innerHTML = `${icon('settings')}<span>ตั้งค่า</span>`;
      head.dataset.starkIcon = 'settings';
      head.setAttribute('aria-label', 'ตั้งค่า');
    }
    const search = document.querySelector('.searchbox > span');
    if (search) setIcon(search, 'search');
    document.querySelectorAll('.bottomnav [data-page]').forEach(el => {
      const b = el.querySelector('b');
      const key = el.dataset.page;
      setIcon(b, key === 'home' ? 'home' : key === 'activity' ? 'list' : key === 'plan' ? 'plan' : 'assets');
    });
    const plus = document.querySelector('.bottomnav .plus');
    if (plus && plus.dataset.starkIcon !== 'plus') {
      plus.innerHTML = icon('plus');
      plus.dataset.starkIcon = 'plus';
      plus.setAttribute('aria-label', 'เพิ่มรายการ');
    }
    document.querySelectorAll('.quick').forEach(el => {
      const target = el.querySelector('.quickicon');
      const key = el.classList.contains('income') ? 'income' :
        el.classList.contains('payment') ? 'payment' :
        el.classList.contains('invest') ? 'invest' : 'expense';
      setIcon(target, key);
    });
    document.querySelectorAll('.txicon').forEach(el => {
      const key = el.classList.contains('inc') ? 'income' :
        el.classList.contains('pay') ? 'payment' :
        el.classList.contains('inv') ? 'invest' : 'expense';
      setIcon(el, key);
    });
    document.querySelectorAll('.typepick button').forEach((el, i) => {
      if (el.dataset.starkIconDone) return;
      const label = el.textContent.replace(/^[−＋↗◎\s]+/, '').trim();
      const key = ['expense','income','payment','invest'][i];
      el.innerHTML = `${icon(key)}<span>${label}</span>`;
      el.dataset.starkIconDone = '1';
    });
    document.querySelectorAll('.modalhead .close').forEach(el => {
      if (el.dataset.starkIconDone) return;
      el.innerHTML = icon('close');
      el.dataset.starkIconDone = '1';
      el.setAttribute('aria-label', 'ปิด');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; apply(); });
  });
  observer.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('pageshow', apply);
})();
