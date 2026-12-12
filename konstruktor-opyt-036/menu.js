/* 021/4.10 — одно общее меню панели: иконки, сворачивание, телефон.
   Страница ставит пустой <aside id="menu007"></aside> и сразу за ним
   <script src="/menu.js"></script> — до скриптов страницы. */
window.Q4Menu = (function () {
  'use strict';

  var COLLAPSE_KEY = 'quartet.menu.collapsed';
  var THEME_KEY = 'quartet.theme';
  var MOBILE_MAX = 760;

  var ICONS = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    orders: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    directions: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    diagnostics: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    memory: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    notes: '<path d="M5 4h10l4 4v12H5z"/><path d="M14 4v5h5"/><path d="M8 13h8M8 17h5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    limits: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/>',
    costs: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="16" cy="15" r="1.3"/>',
    balances: '<path d="M3 7h16v12H3z"/><path d="M3 7l2-3h12l2 3"/><circle cx="16" cy="13" r="1.3"/>',
    manage: '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="17" r="2"/>',
    exchange: '<path d="M4 8h13l-3-3"/><path d="M20 16H7l3 3"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    scout: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    chief: '<path d="M4 8l4 4 4-7 4 7 4-4v9H4z"/><path d="M4 20h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5z"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    fold: '<path d="M15 6l-6 6 6 6"/><path d="M20 5v14"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };

  function svg(name, cls) {
    return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  function pagePath() {
    var p = '/';
    try { p = String(location.pathname || '/'); } catch (e) {}
    p = p.replace(/\/+$/, '');
    return p || '/';
  }

  function pageHash() {
    try { return String(location.hash || '').replace(/^#/, ''); } catch (e) { return ''; }
  }

  function itemKey(opts) {
    return opts.key || '';
  }

  function queryParam(name) {
    var raw = '';
    try { raw = String(location.search || ''); } catch (e) { raw = ''; }
    var parts = raw.replace(/^\?/, '').split('&');
    for (var i = 0; i < parts.length; i += 1) {
      var kv = parts[i].split('=');
      if (decodeURIComponent(kv[0] || '') !== name) continue;
      return decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    }
    return '';
  }

  function isIndex() {
    var p = pagePath();
    return p === '/' || /\/index\.html$/i.test(p);
  }

  function localHref(hash) {
    return (isIndex() ? '#' : '/#') + hash;
  }

  function activeKey() {
    return 'exchange/constructor';
    var p = pagePath();
    var hash = pageHash();
    if (isIndex()) {
      var view = hash.split('--')[0];
      if (!view || view === 'home') return 'home';
      if (view === 'notes' || view === 'chat') return view;
      if (view === 'limits') return 'sys/limits';
      if (view === 'balances') return 'sys/balances';
      if (view === 'costs') return 'sys/costs';
      if (view === 'ai') return 'scout';
      return '';
    }
    if (/\/manage\.html$/i.test(p) || /\/chief\.html$/i.test(p)) return 'sys/chief';
    if (/\/diagnostics\.html$/i.test(p)) return 'sys/diag';
    if (/\/memory(?:-tree)?\.html$/i.test(p)) return 'dev/memory';
    if (/\/brain\.html$/i.test(p)) return 'dev/brain';
    if (/\/plan\.html$/i.test(p)) {
      var dir = queryParam('dir');
      if (dir === 'q4') return 'plan/q4';
      if (dir === 'preorders') return 'plan/preorders';
      if (!dir) return 'plan/order';
      return '';
    }
    if (/\/diag-service\.html$/i.test(p)) return 'orders/diag';
    if (/\/navigator\.html$/i.test(p)) return 'exchange/navigator';
    if (/\/zayavki\.html$/i.test(p)) return 'exchange/requests';
    if (/\/advisor\.html$/i.test(p)) return 'exchange/advisor';
    if (/\/exchange(?:-[a-z0-9]+)?\.html$/i.test(p)) return 'directions/exch';
    if (/\/razvedka(?:-[12])?\.html$/i.test(p)) return 'scout';
    if (/\/kleinanzeigen(?:-b)?\.html$/i.test(p)) return 'klein';
    if (/\/mockup\/diag-021\.html$/i.test(p) || /\/diag-service\.html$/i.test(p)) return 'orders/diag';
    if (/\/sales\.html$/i.test(p)) return 'klein';
    if (/\/skills\.html$/i.test(p)) return 'dev/skills';
    if (/\/tools\.html$/i.test(p)) return 'exchange/constructor';
    if (/\/orders\.html$/i.test(p)) {
      var parts = hash.split('/');
      if (parts[0] === 'directions' && parts[1] === 'mech') return 'dev/mech';
      if (parts[0] === 'directions' && parts[1]) return 'directions/' + parts[1];
      if (parts[0] === 'orders' && parts[1]) return 'orders/' + parts[1];
      return 'orders/pre';
    }
    return '';
  }

  function attrs(key, current, match) {
    var a = '';
    if (key) a += ' data-menu="' + key + '"';
    if (current === (match || key)) a += ' aria-current="page"';
    return a;
  }

  function link(opts, current) {
    var extra = opts.attrs || '';
    return '<a href="' + opts.href + '"' + attrs(itemKey(opts), current, opts.match) + extra +
      ' title="' + opts.label + '" data-label="' + opts.label + '">' + svg(opts.icon) +
      '<span class="lbl">' + opts.label + '</span>' + (opts.tail || '') + '</a>';
  }

  function group(opts, current, collapsed) {
    var open = '';
    if (!collapsed) {
      for (var i = 0; i < opts.kids.length; i += 1) {
        if (itemKey(opts.kids[i]) && itemKey(opts.kids[i]) === current) { open = ' open'; break; }
      }
    }
    var kids = '';
    for (var j = 0; j < opts.kids.length; j += 1) {
      var kid = opts.kids[j];
      kids += '<a href="' + kid.href + '"' + attrs(itemKey(kid), current) +
        ' title="' + kid.label + '" data-label="' + kid.label + '">' + kid.label +
        (kid.tail || '') + '</a>';
    }
    return '<div class="g' + open + '"><button class="grp" type="button" title="' +
      opts.label + '" data-label="' + opts.label + '" aria-expanded="' + (open ? 'true' : 'false') +
      '">' + svg(opts.icon) + '<span class="lbl">' + opts.label + '</span>' +
      svg('chev', 'chev') + '</button><div class="kids"><div class="fly-t">' +
      opts.label + '</div>' + kids + '</div></div>';
  }

  function buildHTML(collapsed) {
    var current = activeKey();
    var html = '<div class="brand"><span class="logo" aria-hidden="true">Q4</span>' +
      '<span class="brand-t"><span class="brand-name">Quartet 4</span>' +
      '<small id="inst">панель Owner</small></span>' +
      '<button class="fold" type="button" title="Свернуть меню" aria-label="Свернуть меню">' +
      svg('fold') + '</button></div><nav id="nav">';

    var homeTail = isIndex() ? '<span class="cnt" id="home-nav-count" hidden>0</span>' : '';
    html += link({ href: localHref('home'), icon: 'home', label: 'Главная', match: 'home',
      attrs: ' data-v="home"' + (isIndex() ? '' : ''), tail: homeTail }, current);

    html += group({ icon: 'orders', label: 'Заказы и планы', kids: [
      { key: 'orders/pre', href: '/orders.html#orders/pre', label: 'Предзаказы',
        tail: ' <span class="menu-count" data-cnt="pre"></span>' },
      { key: 'orders/ord', href: '/orders.html#orders/ord', label: 'Заказы',
        tail: ' <span class="menu-count" data-cnt="ord"></span>' },
      { key: 'orders/diag', href: '/mockup/diag-021.html', label: 'Диагностика' }
    ] }, current, collapsed);

    html += group({ icon: 'exchange', label: 'Биржи', kids: [
      { key: 'exchange/navigator', href: '/navigator.html', label: 'Навигатор заказов' },
      { key: 'exchange/constructor', href: '/tools.html', label: 'Конструктор' },
      { key: 'exchange/requests', href: '/zayavki.html', label: 'Экспресс-анализ' },
      { key: 'directions/exch', href: '/orders.html#directions/exch', label: 'Направления' },
      { key: 'exchange/advisor', href: '/advisor.html', label: 'Советник' }
    ] }, current, collapsed);

    html += group({ icon: 'directions', label: 'Проекты', kids: [
      { key: 'scout', href: '/#ai', label: 'Разведка' },
      { key: 'klein', href: '/kleinanzeigen.html', label: 'Kleinanzeigen' },
      { key: 'plan/q4', href: '/plan.html?dir=q4', label: 'Квартет 4' }
    ] }, current, collapsed);

    html += group({ icon: 'manage', label: 'Система', kids: [
      { key: 'sys/chief', href: '/chief.html', label: 'Главный архитектор' },
      { key: 'sys/diag', href: '/diagnostics.html', label: 'Диагностика' },
      { key: 'sys/limits', href: '/#limits', label: 'Лимиты' },
      { key: 'sys/balances', href: '/#balances', label: 'Балансы' },
      { key: 'sys/costs', href: '/#costs', label: 'Расходы GitHub' },
      { key: 'sys/tools', href: '#', label: 'Инструменты' }
    ] }, current, collapsed);
    html += group({ icon: 'brain', label: 'Развитие', kids: [
      { key: 'dev/memory', href: '/memory-tree.html', label: 'Библиотека памяти' },
      { key: 'dev/brain', href: '/brain.html', label: 'Большой мозг' },
      { key: 'dev/mech', href: '/orders.html#directions/mech', label: 'Механизмы' },
      { key: 'dev/skills', href: '/skills.html', label: 'Навыки интерфейса' }
    ] }, current, collapsed);
    html += link({ match: 'notes', href: localHref('notes'), icon: 'notes', label: 'Заметки',
      attrs: ' data-v="notes"' }, current);

    html += '</nav><div class="themebar" role="group" aria-label="Тема панели">' +
      '<button type="button" data-theme-set="light" title="Светлая тема" aria-label="Светлая тема">' +
      svg('sun', 't-ic') + '<span class="t-lbl">Светлая</span></button>' +
      '<button type="button" data-theme-set="dark" title="Тёмная тема" aria-label="Тёмная тема">' +
      svg('moon', 't-ic') + '<span class="t-lbl">Тёмная</span></button></div>';
    return html;
  }

  var CSS = [
    '#menu007{--q4-menu-w:220px;width:var(--q4-menu-w);box-sizing:border-box;flex:none;',
    'background:var(--q-bg-surface);border-right:1px solid var(--q-border-default);',
    'padding:14px 10px;font:var(--q-body);display:flex;flex-direction:column;',
    'transition:width .18s;overflow-x:hidden;overflow-y:auto;position:sticky;top:0;height:100vh}',
    '#menu007.collapsed{--q4-menu-w:64px;overflow:visible}',
    '#menu007 .brand{display:flex;align-items:center;gap:10px;padding:0 6px 10px;',
    'font:600 16px/22px var(--q-font);white-space:nowrap}',
    '#menu007 .logo{width:32px;height:32px;flex:none;border-radius:8px;',
    'background:var(--q-accent-primary);color:var(--q-text-on-accent);display:grid;',
    'place-items:center;font:600 13px/1 var(--q-font)}',
    '#menu007 .brand-t{flex:1;min-width:0;display:block}',
    '#menu007 .brand-name{display:block}',
    '#menu007 .brand small{display:block;font:var(--q-caption);color:var(--q-text-secondary)}',
    '#menu007 .fold{width:32px;height:32px;flex:none;border:1px solid var(--q-border-default);',
    'border-radius:8px;background:var(--q-bg-surface);display:grid;place-items:center;',
    'cursor:pointer;color:var(--q-text-secondary);margin-left:auto}',
    '#menu007 .fold:hover{background:var(--q-bg-subtle)}',
    '#menu007 .fold:focus-visible{outline:3px solid var(--q-accent-focus);outline-offset:2px}',
    '#menu007 .fold .ic{width:18px;height:18px}',
    '#menu007 #nav{display:flex;flex-direction:column;gap:2px;margin-top:6px}',
    '#menu007 a,#menu007 .grp{display:flex;align-items:center;gap:10px;min-height:40px;',
    'padding:0 10px;border-radius:8px;color:var(--q-text-primary);text-decoration:none;',
    'border:0;background:none;font:inherit;font-size:14px;cursor:pointer;width:100%;',
    'box-sizing:border-box;text-align:left;white-space:nowrap;position:relative}',
    '#menu007 a:hover,#menu007 .grp:hover{background:var(--q-bg-subtle)}',
    '#menu007 a[aria-current="page"]{background:var(--q-accent-subtle);',
    'color:var(--q-accent-primary);font-weight:600}',
    '#menu007 a:focus-visible,#menu007 .grp:focus-visible,#menu007 .themebar button:focus-visible{',
    'outline:3px solid var(--q-accent-focus);outline-offset:2px}',
    '#menu007 .ic{width:20px;height:20px;flex:none}',
    '#menu007 .lbl{flex:1;overflow:hidden;text-overflow:ellipsis}',
    '#menu007 a[data-menu="manage"]{white-space:normal}',
    '#menu007 a[data-menu="manage"] .lbl{overflow:visible;text-overflow:clip;',
    'white-space:normal;line-height:1.25}',
    '#menu007 .chev{width:16px;height:16px;flex:none;transition:transform .15s;',
    'color:var(--q-text-secondary)}',
    '#menu007 .g.open > .grp .chev{transform:rotate(90deg)}',
    '#menu007 .kids{display:none;flex-direction:column;padding-left:40px}',
    '#menu007 .g.open > .kids{display:flex}',
    '#menu007.collapsed .g.open:not(.uopen) > .kids{display:none}',
    '#menu007.collapsed .g.open:not(.uopen) > .grp .chev{transform:none}',
    '#menu007 .kids a{min-height:36px;padding:0 10px;font-size:14px}',
    '#menu007 .fly-t{display:none}',
    '#menu007 .cnt,#menu007 .menu-count{font:600 12px/16px var(--q-font);',
    'border-radius:var(--q-radius-pill);padding:1px 7px;background:var(--q-status-waiting-bg);',
    'color:var(--q-status-waiting-fg);margin-left:auto}',
    '#menu007 .menu-count:empty,#menu007 .cnt:empty{display:none}',
    '#menu007 a[aria-current="page"] .cnt{background:var(--q-bg-surface);',
    'color:var(--q-accent-primary)}',
    '#menu007 .themebar{display:flex;gap:6px;margin-top:auto;padding:12px 4px 4px}',
    '#menu007 .themebar button{flex:1;min-height:28px;padding:0 8px;',
    'border-radius:var(--q-radius-control);border:1px solid var(--q-border-default);',
    'background:var(--q-bg-surface);color:var(--q-text-primary);',
    'font:500 13px/18px var(--q-font);cursor:pointer;display:flex;align-items:center;',
    'justify-content:center;gap:6px;white-space:nowrap}',
    '#menu007 .themebar .t-ic{width:16px;height:16px;flex:none;display:none}',
    '#menu007 .themebar .t-lbl{display:block}',
    '#menu007 .themebar button.on,#menu007 .themebar button[aria-pressed="true"]{',
    'background:var(--q-accent-subtle);border-color:var(--q-accent-primary);',
    'color:var(--q-accent-primary)}',
    '#menu007.collapsed .brand{padding:0 0 10px;flex-direction:column;gap:8px}',
    '#menu007.collapsed .brand-t{display:none}',
    '#menu007.collapsed .fold{margin-left:0}',
    '#menu007.collapsed .fold .ic{transform:scaleX(-1)}',
    '#menu007.collapsed .lbl,#menu007.collapsed .chev{display:none}',
    '#menu007.collapsed a,#menu007.collapsed .grp{justify-content:center;padding:0}',
    '#menu007.collapsed .cnt,#menu007.collapsed .menu-count{position:absolute;top:2px;',
    'right:4px;padding:0 5px;font-size:10px;line-height:15px;margin:0}',
    '#menu007.collapsed .g{position:relative}',
    '#menu007.collapsed .kids{position:absolute;left:52px;top:0;z-index:5;',
    'background:var(--q-bg-surface);border:1px solid var(--q-border-default);',
    'border-radius:10px;box-shadow:0 8px 24px var(--q-border-strong);padding:8px;',
    'min-width:190px}',
    '#menu007.collapsed .fly-t{display:block;font-weight:600;font-size:13px;',
    'padding:4px 10px 6px;color:var(--q-text-secondary)}',
    '#menu007.collapsed .themebar{flex-direction:column;padding:12px 0 0}',
    '#menu007.collapsed .themebar button{min-height:32px;padding:0 4px;font-size:11px}',
    '#menu007.collapsed .themebar .t-lbl{display:none}',
    '#menu007.collapsed .themebar .t-ic{display:block;width:18px;height:18px}',
    '#q4-menu-toggle{display:none;position:fixed;left:12px;top:12px;width:44px;height:44px;',
    'border:1px solid var(--q-border-default);border-radius:8px;background:var(--q-bg-surface);',
    'color:var(--q-text-primary);z-index:55;place-items:center;cursor:pointer}',
    '#q4-menu-toggle .ic{width:22px;height:22px}',
    '#q4-menu-toggle:focus-visible{outline:3px solid var(--q-accent-focus);outline-offset:2px}',
    '#q4-menu-overlay{display:none;position:fixed;inset:0;background:var(--q-text-primary);',
    'opacity:.35;z-index:59}',
    '#q4-menu-overlay.show{display:block}',
    'body.q4-menu-lock{overflow:hidden}',
    '@media (max-width:760px){',
    'body{padding-top:0}',
    '#q4-menu-toggle{display:grid}',
    'body::before{content:"";position:fixed;left:0;top:0;right:0;height:56px;',
    'background:var(--q-bg-page);z-index:54}',
    'body .content{padding-top:56px}',
    '.page-sticky{top:56px;margin-top:0}',
    '#menu007,#menu007.collapsed{position:fixed;left:0;top:0;bottom:0;height:100vh;',
    'width:280px;max-width:86vw;transform:translateX(-105%);transition:transform .2s ease;',
    'z-index:60;border-right:1px solid var(--q-border-default);border-bottom:0;',
    'box-shadow:0 8px 24px var(--q-border-strong);overflow-y:auto}',
    '#menu007.q4-open,#menu007.collapsed.q4-open{transform:none}',
    '#menu007.collapsed .brand{flex-direction:row;padding:0 6px 10px}',
    '#menu007.collapsed .brand-t{display:block}',
    '#menu007 .fold,#menu007.collapsed .fold{width:44px;height:44px;margin-left:auto}',
    '#menu007.collapsed .lbl,#menu007.collapsed .chev{display:block}',
    '#menu007.collapsed a,#menu007.collapsed .grp{justify-content:flex-start;padding:0 10px}',
    '#menu007.collapsed .cnt,#menu007.collapsed .menu-count{position:static;padding:1px 7px;',
    'font-size:12px;line-height:16px;margin-left:auto}',
    '#menu007.collapsed .kids{position:static;display:none;padding-left:40px;border:0;',
    'box-shadow:none;min-width:0;background:none}',
    '#menu007.collapsed .g.open > .kids{display:flex}',
    '#menu007.collapsed .g.open:not(.uopen) > .kids{display:flex}',
    '#menu007.collapsed .fly-t{display:none}',
    '#menu007 a,#menu007 .grp,#menu007 .kids a{min-height:44px}',
    '#menu007 .themebar{flex-direction:row}',
    '#menu007 .themebar .t-lbl,#menu007.collapsed .themebar .t-lbl{display:block}',
    '#menu007 .themebar .t-ic,#menu007.collapsed .themebar .t-ic{display:none}',
    '#menu007 .themebar button,#menu007.collapsed .themebar button{min-height:44px;font-size:13px;padding:0 8px}',
    '}'
  ].join('\n');

  function injectCSS() {
    try {
      if (document.getElementById('q4-menu-css')) return;
      var style = document.createElement('style');
      style.id = 'q4-menu-css';
      style.textContent = CSS;
      (document.head || document.documentElement).appendChild(style);
    } catch (e) {}
  }

  function readCollapsed() {
    try { return localStorage.getItem(COLLAPSE_KEY) === '1'; } catch (e) { return false; }
  }

  function saveCollapsed(value) {
    try { localStorage.setItem(COLLAPSE_KEY, value ? '1' : '0'); } catch (e) {}
  }

  function isMobile() {
    try { return window.innerWidth <= MOBILE_MAX; } catch (e) { return false; }
  }

  function effectiveTheme() {
    var root = document.documentElement;
    var t = root && root.getAttribute ? root.getAttribute('data-theme') : '';
    if (t === 'light' || t === 'dark') return t;
    try { return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    catch (e) { return 'light'; }
  }

  function markTheme(aside) {
    var t = effectiveTheme();
    aside.querySelectorAll('[data-theme-set]').forEach(function (b) {
      var on = b.getAttribute('data-theme-set') === t;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function bindTheme(aside) {
    aside.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-theme-set');
        try { document.documentElement.setAttribute('data-theme', t); } catch (e) {}
        try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
        markTheme(aside);
      });
    });
    markTheme(aside);
  }

  function syncTitles(aside) {
    var items = aside.querySelectorAll('[data-label]');
    for (var i = 0; i < items.length; i += 1) {
      var el = items[i];
      var label = el.getAttribute('data-label') || '';
      var count = '';
      var cnt = el.querySelector('.menu-count, .cnt');
      if (cnt) count = (cnt.textContent || '').replace(/\s+/g, ' ').trim();
      if (!count && cnt && cnt.hasAttribute && cnt.hasAttribute('data-cnt')) count = '';
      el.setAttribute('title', count ? label + ' · ' + count : label);
    }
  }

  function closeGroups(aside) {
    aside.querySelectorAll('.g.open').forEach(function (g) {
      g.classList.remove('open');
      g.classList.remove('uopen');
      var b = g.querySelector('.grp');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }

  function openCurrent(aside) {
    var a = aside.querySelector('a[aria-current="page"]');
    if (!a || !a.closest) return;
    var g = a.closest('.g');
    if (!g) return;
    closeGroups(aside);
    g.classList.add('open');
    var b = g.querySelector('.grp');
    if (b) b.setAttribute('aria-expanded', 'true');
  }

  function openGroupOf(href) {
    var aside = document.getElementById('menu007');
    if (!aside) return false;
    var links = aside.querySelectorAll('a[href]');
    var a = null;
    for (var i = 0; i < links.length; i += 1) {
      if (links[i].getAttribute('href') === href) { a = links[i]; break; }
    }
    if (!a) return false;
    if (a.setAttribute) a.setAttribute('aria-current', 'page');
    if (aside.classList && aside.classList.contains('collapsed')) return true;
    var g = a.closest ? a.closest('.g') : null;
    if (!g) return true;
    closeGroups(aside);
    g.classList.add('open');
    var b = g.querySelector('.grp');
    if (b) b.setAttribute('aria-expanded', 'true');
    return true;
  }

  function closeMobile(aside) {
    aside.classList.remove('q4-open');
    var overlay = document.getElementById('q4-menu-overlay');
    if (overlay) overlay.classList.remove('show');
    try { document.body.classList.remove('q4-menu-lock'); } catch (e) {}
    var toggle = document.getElementById('q4-menu-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function openMobile(aside) {
    aside.classList.add('q4-open');
    var overlay = document.getElementById('q4-menu-overlay');
    if (overlay) overlay.classList.add('show');
    try { document.body.classList.add('q4-menu-lock'); } catch (e) {}
    var toggle = document.getElementById('q4-menu-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  }

  function ensureChrome(aside) {
    try {
      if (!document.getElementById('q4-menu-toggle')) {
        var btn = document.createElement('button');
        btn.id = 'q4-menu-toggle';
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Меню');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = svg('menu');
        (document.body || document.documentElement).appendChild(btn);
        btn.addEventListener('click', function () {
          if (aside.classList.contains('q4-open')) closeMobile(aside); else openMobile(aside);
        });
      }
      if (!document.getElementById('q4-menu-overlay')) {
        var ov = document.createElement('div');
        ov.id = 'q4-menu-overlay';
        (document.body || document.documentElement).appendChild(ov);
        ov.addEventListener('click', function () { closeMobile(aside); closeGroups(aside); });
      }
    } catch (e) {}
  }

  function bind(aside) {
    var fold = aside.querySelector('.fold');
    if (fold) {
      fold.addEventListener('click', function () {
        var collapsed = !aside.classList.contains('collapsed');
        aside.classList.toggle('collapsed', collapsed);
        if (collapsed) closeGroups(aside); else openCurrent(aside);
        fold.setAttribute('title', collapsed ? 'Развернуть меню' : 'Свернуть меню');
        fold.setAttribute('aria-label', collapsed ? 'Развернуть меню' : 'Свернуть меню');
        saveCollapsed(collapsed);
        syncTitles(aside);
      });
    }

    aside.addEventListener('click', function (e) {
      var grp = e.target.closest ? e.target.closest('button.grp') : null;
      if (grp) {
        e.preventDefault();
        var g = grp.parentElement;
        var willOpen = aside.classList.contains('collapsed')
          ? !g.classList.contains('uopen')
          : !g.classList.contains('open');
        if (aside.classList.contains('collapsed') || isMobile()) closeGroups(aside);
        else {
          g.classList.remove('open');
          g.classList.remove('uopen');
          grp.setAttribute('aria-expanded', 'false');
        }
        if (willOpen) {
          g.classList.add('open');
          g.classList.add('uopen');
          grp.setAttribute('aria-expanded', 'true');
        }
        return;
      }
      var a = e.target.closest ? e.target.closest('a[href]') : null;
      if (a && isMobile()) {
        closeGroups(aside);
        closeMobile(aside);
      }
      syncTitles(aside);
    });

    aside.addEventListener('mouseover', function () { syncTitles(aside); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') {
        closeGroups(aside);
        closeMobile(aside);
      }
    });

    document.addEventListener('click', function (e) {
      if (e.target && aside.contains && aside.contains(e.target)) return;
      if (e.target && e.target.closest && e.target.closest('#q4-menu-toggle')) return;
      if (aside.classList.contains('collapsed') || isMobile()) closeGroups(aside);
      if (isMobile()) closeMobile(aside);
    });

    try {
      window.addEventListener('resize', function () {
        if (!isMobile()) closeMobile(aside);
      });
    } catch (e) {}
  }

  function mount() {
    injectCSS();
    var aside = document.getElementById('menu007');
    if (!aside) return null;
    if (aside.getAttribute && aside.getAttribute('data-q4-ready') === '1') return aside;

    var collapsed = readCollapsed();
    aside.innerHTML = buildHTML(collapsed);
    if (collapsed) aside.classList.add('collapsed');
    if (aside.setAttribute) aside.setAttribute('data-q4-ready', '1');

    var fold = aside.querySelector('.fold');
    if (fold) {
      fold.setAttribute('title', collapsed ? 'Развернуть меню' : 'Свернуть меню');
      fold.setAttribute('aria-label', collapsed ? 'Развернуть меню' : 'Свернуть меню');
    }

    ensureChrome(aside);
    bind(aside);
    bindTheme(aside);
    syncTitles(aside);

    try {
      if (typeof MutationObserver !== 'undefined') {
        var nav = aside.querySelector('#nav');
        if (nav) new MutationObserver(function () { syncTitles(aside); })
          .observe(nav, { subtree: true, childList: true, characterData: true });
      }
    } catch (e) {}

    return aside;
  }

  var api = {
    key: COLLAPSE_KEY,
    themeKey: THEME_KEY,
    markup: buildHTML,
    mount: mount,
    openGroupOf: openGroupOf
  };

  if (document.readyState === 'loading') {
    mount();
  } else {
    mount();
  }

  return api;
})();
