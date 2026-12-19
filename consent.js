// Alpha Global EU — cookie consent (GDPR / RODO, Prawo komunikacji elektronicznej art. 399).
// The ONLY place where Google Analytics and the Meta Pixel are configured and loaded.
// Nothing is loaded before the visitor opts in. The choice is stored in localStorage
// under "alpha-consent" as {necessary, analytics, marketing, v, ts}.
// To switch a tool off, set its ID below to "".
(function () {
  var CFG = {
    ga: 'G-DT2S8KCMR0',          // Google Analytics 4  → category "analytics"
    fb: '1716055020247767',      // Meta Pixel          → category "marketing"
    key: 'alpha-consent',
    version: 1,                  // raise to ask every visitor again (e.g. after adding a new tool)
    privacy: '/polityka-prywatnosci/'
  };

  var TXT = {
    pl: {
      title: 'Pliki cookies i prywatność',
      text: 'Niezbędne technologie zapewniają działanie strony. Za Twoją zgodą korzystamy też z Google Analytics (statystyka) i Meta Pixel (marketing). Zgodę możesz w każdej chwili zmienić lub wycofać w „Ustawieniach cookies” w stopce strony.',
      more: 'Polityka prywatności',
      accept: 'Akceptuj wszystkie', reject: 'Odrzuć', settings: 'Ustawienia', save: 'Zapisz wybór',
      necessary: 'Niezbędne', necessaryDesc: 'Zapamiętują Twój wybór dotyczący cookies. Zawsze aktywne.',
      analytics: 'Statystyka', analyticsDesc: 'Google Analytics 4: analiza ruchu na stronie (skracany adres IP), abyśmy mogli ją ulepszać.',
      marketing: 'Marketing', marketingDesc: 'Meta Pixel: mierzy wizyty, abyśmy mogli oceniać i wyświetlać nasze reklamy na Facebooku i Instagramie.',
      footer: 'Ustawienia cookies', close: 'Zamknij'
    },
    en: {
      title: 'Cookies and privacy',
      text: 'Necessary technologies keep this site working. With your consent we also use Google Analytics (statistics) and the Meta Pixel (marketing). You can change or withdraw your consent at any time via “Cookie settings” in the footer.',
      more: 'Privacy policy',
      accept: 'Accept all', reject: 'Reject', settings: 'Settings', save: 'Save choice',
      necessary: 'Necessary', necessaryDesc: 'Remember your cookie choice. Always active.',
      analytics: 'Statistics', analyticsDesc: 'Google Analytics 4: analyses site traffic (shortened IP address) so we can improve the site.',
      marketing: 'Marketing', marketingDesc: 'Meta Pixel: measures visits so we can evaluate and show our ads on Facebook and Instagram.',
      footer: 'Cookie settings', close: 'Close'
    },
    de: {
      title: 'Cookies und Datenschutz',
      text: 'Notwendige Technologien sorgen dafür, dass die Website funktioniert. Mit Ihrer Einwilligung nutzen wir außerdem Google Analytics (Statistik) und den Meta Pixel (Marketing). Sie können Ihre Einwilligung jederzeit über „Cookie-Einstellungen“ im Footer ändern oder widerrufen.',
      more: 'Datenschutzerklärung',
      accept: 'Alle akzeptieren', reject: 'Ablehnen', settings: 'Einstellungen', save: 'Auswahl speichern',
      necessary: 'Notwendig', necessaryDesc: 'Speichern Ihre Cookie-Auswahl. Immer aktiv.',
      analytics: 'Statistik', analyticsDesc: 'Google Analytics 4: wertet die Nutzung der Website aus (gekürzte IP-Adresse), damit wir sie verbessern können.',
      marketing: 'Marketing', marketingDesc: 'Meta Pixel: misst Besuche, damit wir unsere Anzeigen auf Facebook und Instagram auswerten und ausspielen können.',
      footer: 'Cookie-Einstellungen', close: 'Schließen'
    },
    ru: {
      title: 'Файлы cookie и конфиденциальность',
      text: 'Необходимые технологии обеспечивают работу сайта. С вашего согласия мы также используем Google Analytics (статистика) и Meta Pixel (маркетинг). Вы можете в любой момент изменить или отозвать согласие в разделе «Настройки cookie» внизу страницы.',
      more: 'Политика конфиденциальности',
      accept: 'Принять все', reject: 'Отклонить', settings: 'Настройки', save: 'Сохранить выбор',
      necessary: 'Необходимые', necessaryDesc: 'Сохраняют ваш выбор по cookie. Всегда активны.',
      analytics: 'Статистика', analyticsDesc: 'Google Analytics 4: анализ посещаемости сайта (сокращённый IP-адрес), чтобы мы могли его улучшать.',
      marketing: 'Маркетинг', marketingDesc: 'Meta Pixel: измеряет посещения, чтобы мы могли оценивать и показывать нашу рекламу в Facebook и Instagram.',
      footer: 'Настройки cookie', close: 'Закрыть'
    },
    uk: {
      title: 'Файли cookie та конфіденційність',
      text: 'Необхідні технології забезпечують роботу сайту. За вашою згодою ми також використовуємо Google Analytics (статистика) і Meta Pixel (маркетинг). Ви можете будь-коли змінити або відкликати згоду в розділі «Налаштування cookie» внизу сторінки.',
      more: 'Політика конфіденційності',
      accept: 'Прийняти всі', reject: 'Відхилити', settings: 'Налаштування', save: 'Зберегти вибір',
      necessary: 'Необхідні', necessaryDesc: 'Зберігають ваш вибір щодо cookie. Завжди активні.',
      analytics: 'Статистика', analyticsDesc: 'Google Analytics 4: аналіз відвідуваності сайту (скорочена IP-адреса), щоб ми могли його покращувати.',
      marketing: 'Маркетинг', marketingDesc: 'Meta Pixel: вимірює відвідування, щоб ми могли оцінювати та показувати нашу рекламу у Facebook та Instagram.',
      footer: 'Налаштування cookie', close: 'Закрити'
    }
  };
  var lang = (document.documentElement.lang || 'pl').slice(0, 2).toLowerCase();
  var t = TXT[lang] || TXT.en;

  /* storage (localStorage can throw, e.g. in private mode or blocked storage) */
  function read() {
    try {
      var c = JSON.parse(window.localStorage.getItem(CFG.key));
      return c && c.v === CFG.version ? c : null;
    } catch (e) { return null; }
  }
  function write(c) {
    try { window.localStorage.setItem(CFG.key, JSON.stringify(c)); } catch (e) { /* choice then lasts for this page only */ }
  }

  /* loaders — only ever called after consent */
  function loadGA() {
    if (!CFG.ga || window.__agGA) return;
    window.__agGA = true;
    window['ga-disable-' + CFG.ga] = false;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CFG.ga);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CFG.ga, { anonymize_ip: true });
  }
  function loadFB() {
    if (!CFG.fb) return;
    if (window.fbq) { window.fbq('consent', 'grant'); return; }
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    n('init', CFG.fb);
    n('track', 'PageView');
  }
  function dropCookies(re) {
    var host = location.hostname, parts = host.split('.');
    var domains = ['', host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (kv) {
      var name = kv.split('=')[0].trim();
      if (!re.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }
  function revoke(c) {
    if (!c.analytics) {
      if (CFG.ga) window['ga-disable-' + CFG.ga] = true;
      dropCookies(/^_ga/);
    }
    if (!c.marketing) {
      if (window.fbq) window.fbq('consent', 'revoke');
      dropCookies(/^_fb[pc]$/);
    }
  }

  /* UI */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]; }); }
  var CSS = '' +
    '.ag-cc{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:1000;max-width:680px;margin:0 auto;background:var(--bg-raised,#0D1526);color:var(--text-primary,#E8EDF8);border:1px solid var(--border-hover,rgba(255,255,255,.12));border-radius:var(--r-md,14px);padding:1.25rem 1.4rem;box-shadow:0 20px 60px rgba(0,0,0,.55);font-size:.88rem;line-height:1.6}' +
    '.ag-cc[hidden],.ag-cm[hidden]{display:none}' +
    '.ag-cc-t{font-weight:700;font-size:1rem;margin:0 0 .35rem}' +
    '.ag-cc-p{color:var(--text-secondary,#8B9AB8);margin:0 0 1rem}' +
    '.ag-cc-p a{color:var(--blue-light,#3B82F6);text-decoration:underline;text-underline-offset:3px}' +
    '.ag-cc-b{display:flex;flex-wrap:wrap;gap:.6rem}' +
    '.ag-cc-b button{flex:1 1 0;min-width:9rem;font:inherit;font-weight:600;font-size:.85rem;padding:.7rem 1rem;border-radius:var(--r-sm,8px);border:1px solid var(--border-blue,rgba(37,99,235,.3));background:var(--bg-card,#0F1A2E);color:var(--text-primary,#E8EDF8);cursor:pointer;transition:background .2s,border-color .2s}' +
    '.ag-cc-b button:hover{background:rgba(37,99,235,.14);border-color:var(--blue-light,#3B82F6)}' +
    '.ag-cc-b button:focus-visible,.ag-cat input:focus-visible,.ag-cc-x:focus-visible,.ag-open:focus-visible{outline:2px solid var(--cyan,#06B6D4);outline-offset:2px}' +
    '.ag-cm{position:fixed;inset:0;z-index:1001;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:1rem}' +
    '.ag-cm .ag-cc{position:relative;left:auto;right:auto;bottom:auto;width:100%;max-height:90vh;overflow:auto}' +
    '.ag-cc-x{position:absolute;top:.7rem;right:.8rem;background:none;border:0;color:var(--text-secondary,#8B9AB8);font-size:1.4rem;line-height:1;cursor:pointer;padding:.2rem .4rem}' +
    '.ag-cat{display:flex;gap:.8rem;align-items:flex-start;padding:.8rem 0;border-top:1px solid var(--border,rgba(255,255,255,.07));cursor:pointer}' +
    '.ag-cat:last-child{margin-bottom:1rem;border-bottom:1px solid var(--border,rgba(255,255,255,.07))}' +
    '.ag-cat input{margin-top:.3rem;width:1.05rem;height:1.05rem;accent-color:var(--blue,#2563EB);flex-shrink:0}' +
    '.ag-cat,.ag-cat span{text-transform:none;letter-spacing:normal;margin:0}' +
    '.ag-cat-t{display:block;font-weight:600;font-size:.9rem;color:var(--text-primary,#E8EDF8)}' +
    '.ag-cat-d{display:block;color:var(--text-secondary,#8B9AB8);font-size:.82rem;font-weight:400;line-height:1.55}' +
    '.ag-open{background:none;border:0;padding:0;font:inherit;font-size:.82rem;color:var(--text-secondary,#8B9AB8);cursor:pointer;transition:color .2s}' +
    '.ag-open:hover{color:var(--text-primary,#E8EDF8)}' +
    '@media(max-width:560px){.ag-cc{left:.5rem;right:.5rem;bottom:.5rem;padding:1rem}.ag-cc-b button{flex-basis:100%}}';

  var cats = [['necessary', t.necessary, t.necessaryDesc, true]];
  if (CFG.ga) cats.push(['analytics', t.analytics, t.analyticsDesc, false]);
  if (CFG.fb) cats.push(['marketing', t.marketing, t.marketingDesc, false]);

  var banner, modal;
  function build() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    banner = document.createElement('div');
    banner.className = 'ag-cc';
    banner.hidden = true;
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', t.title);
    banner.innerHTML =
      '<p class="ag-cc-t">' + esc(t.title) + '</p>' +
      '<p class="ag-cc-p">' + esc(t.text) + ' <a href="' + CFG.privacy + '">' + esc(t.more) + '</a></p>' +
      '<div class="ag-cc-b"><button type="button" data-ag-accept>' + esc(t.accept) + '</button>' +
      '<button type="button" data-ag-reject>' + esc(t.reject) + '</button>' +
      '<button type="button" data-ag-settings>' + esc(t.settings) + '</button></div>';

    modal = document.createElement('div');
    modal.className = 'ag-cm';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="ag-cc" role="dialog" aria-modal="true" aria-labelledby="ag-cm-t">' +
      '<button type="button" class="ag-cc-x" data-ag-close aria-label="' + esc(t.close) + '">×</button>' +
      '<p class="ag-cc-t" id="ag-cm-t">' + esc(t.settings) + '</p>' +
      '<p class="ag-cc-p">' + esc(t.text) + ' <a href="' + CFG.privacy + '">' + esc(t.more) + '</a></p>' +
      '<div>' + cats.map(function (c) {
        return '<label class="ag-cat"><input type="checkbox" data-ag-cat="' + c[0] + '"' + (c[3] ? ' checked disabled' : '') + '>' +
          '<span><span class="ag-cat-t">' + esc(c[1]) + '</span><span class="ag-cat-d">' + esc(c[2]) + '</span></span></label>';
      }).join('') + '</div>' +
      '<div class="ag-cc-b"><button type="button" data-ag-accept>' + esc(t.accept) + '</button>' +
      '<button type="button" data-ag-reject>' + esc(t.reject) + '</button>' +
      '<button type="button" data-ag-save>' + esc(t.save) + '</button></div></div>';

    document.body.appendChild(banner);
    document.body.appendChild(modal);

    function on(sel, fn) {
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) { el.addEventListener('click', fn); });
    }
    on('[data-ag-accept]', function () { apply({ analytics: true, marketing: true }); });
    on('[data-ag-reject]', function () { apply({ analytics: false, marketing: false }); });
    on('[data-ag-settings]', openModal);
    on('[data-ag-close]', closeModal);
    on('[data-ag-save]', function () {
      var c = { analytics: false, marketing: false };
      Array.prototype.forEach.call(modal.querySelectorAll('[data-ag-cat]'), function (i) {
        if (!i.disabled) c[i.getAttribute('data-ag-cat')] = i.checked;
      });
      apply(c);
    });
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

    /* footer links "Cookie settings" — present in the HTML, hidden until JS runs */
    Array.prototype.forEach.call(document.querySelectorAll('[data-open-cookies]'), function (b) {
      b.textContent = t.footer;
      b.classList.add('ag-open');
      var li = b.closest('li'); if (li) li.hidden = false;
      b.hidden = false;
      b.addEventListener('click', openModal);
    });
  }

  var lastFocus = null;
  function openModal() {
    var c = read() || {};
    Array.prototype.forEach.call(modal.querySelectorAll('[data-ag-cat]'), function (i) {
      if (!i.disabled) i.checked = !!c[i.getAttribute('data-ag-cat')];   // nothing pre-ticked without a stored choice
    });
    lastFocus = document.activeElement;
    modal.hidden = false;
    var first = modal.querySelector('[data-ag-cat]:not([disabled])') || modal.querySelector('button');
    if (first) first.focus();
  }
  function closeModal() {
    modal.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function apply(c) {
    var prev = read();
    var rec = { necessary: true, analytics: !!c.analytics, marketing: !!c.marketing, v: CFG.version, ts: new Date().toISOString() };
    write(rec);
    banner.hidden = true;
    modal.hidden = true;
    revoke(rec);
    if (rec.analytics) loadGA();
    if (rec.marketing) loadFB();
    /* a tool that was already running cannot be fully unloaded — reload once so it is gone */
    if (prev && ((prev.analytics && !rec.analytics && window.__agGA) || (prev.marketing && !rec.marketing && window.fbq))) {
      location.reload();
    }
  }

  function init() {
    build();
    var c = read();
    if (!c) { banner.hidden = false; return; }
    if (c.analytics) loadGA();
    if (c.marketing) loadFB();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
