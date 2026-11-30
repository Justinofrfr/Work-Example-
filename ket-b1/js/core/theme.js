KET.define('Theme', ['Store', 'I18n'], (Store, I18n) => {
  const MODES = Object.freeze([
    { id: 'auto', icon: '◐', en: 'Auto', lt: 'Auto' },
    { id: 'light', icon: '☀', en: 'Light', lt: 'Šviesi' },
    { id: 'dark', icon: '☾', en: 'Dark', lt: 'Tamsi' }
  ]);
  const ACCENTS = Object.freeze([
    { id: 'amber', en: 'Amber', lt: 'Gintarinė', a: '#ffc531', b: '#4ea1ff' },
    { id: 'blue', en: 'Blue', lt: 'Mėlyna', a: '#3d8bff', b: '#22c7b8' },
    { id: 'green', en: 'Green', lt: 'Žalia', a: '#22c773', b: '#4ea1ff' },
    { id: 'purple', en: 'Purple', lt: 'Violetinė', a: '#9b7bff', b: '#ff7ab6' },
    { id: 'red', en: 'Red', lt: 'Raudona', a: '#ff5a4f', b: '#ffb020' },
    { id: 'teal', en: 'Teal', lt: 'Žydra', a: '#14b8c4', b: '#8b7bff' }
  ]);

  const tx = (o) => (I18n.lang === 'lt' ? o.lt : o.en);

  function apply() {
    const root = document.documentElement;
    const mode = Store.data.theme || 'auto';
    if (mode === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', mode);
    const acc = ACCENTS.find((x) => x.id === Store.data.accent) || ACCENTS[0];
    root.style.setProperty('--accent', acc.a);
    root.style.setProperty('--accent2', acc.b);
  }

  function set(key, value) {
    Store.data[key] = value;
    Store.save();
    apply();
  }

  function panelHtml() {
    const lt = I18n.lang === 'lt';
    const mode = Store.data.theme || 'auto';
    const acc = Store.data.accent || 'amber';
    return `<div class="set-card" role="dialog" aria-label="${lt ? 'Nustatymai' : 'Settings'}">
      <h4>${lt ? 'Fonas' : 'Background'}</h4>
      <div class="seg">${MODES.map((m) => `<button class="seg-btn ${m.id === mode ? 'on' : ''}" data-mode="${m.id}"><i>${m.icon}</i>${tx(m)}</button>`).join('')}</div>
      <h4>${lt ? 'Spalvų tema' : 'Colour theme'}</h4>
      <div class="swatches">${ACCENTS.map((x) => `<button class="sw ${x.id === acc ? 'on' : ''}" data-accent="${x.id}" title="${tx(x)}" style="--a:${x.a};--b:${x.b}"><span></span></button>`).join('')}</div>
      <h4>${lt ? 'Kalba' : 'Language'}</h4>
      <div class="seg">${['lt', 'en'].map((l) => `<button class="seg-btn ${I18n.lang === l ? 'on' : ''}" data-setlang="${l}">${l === 'lt' ? 'Lietuvių' : 'English'}</button>`).join('')}</div>
    </div>`;
  }

  function bind(host, onLang) {
    host.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { set('theme', b.dataset.mode); host.innerHTML = panelHtml(); bind(host, onLang); }));
    host.querySelectorAll('[data-accent]').forEach((b) => b.addEventListener('click', () => { set('accent', b.dataset.accent); host.innerHTML = panelHtml(); bind(host, onLang); }));
    host.querySelectorAll('[data-setlang]').forEach((b) => b.addEventListener('click', () => onLang(b.dataset.setlang)));
  }

  return Object.freeze({ apply, panelHtml, bind });
});
