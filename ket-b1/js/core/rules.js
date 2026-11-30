KET.define('Rules', ['I18n', 'Signs'], (I18n, Signs) => {
  const SIGN_MAP = Object.freeze({
    101: 'w_rail_barrier', 102: 'w_rail', 105: 'w_children', 106: 'w_works', 108: 'w_minor', 109: 'w_minorR', 110: 'w_minorL',
    111: 'w_round', 112: 'w_lights', 113: 'w_curveR', 114: 'w_curveL', 117: 'w_descent', 119: 'w_slippery', 120: 'w_bumps',
    123: 'w_narrow', 126: 'w_twoway', 127: 'w_ped', 129: 'w_cyclists', 131: 'w_deer', 135: 'w_queue', 137: 'w_danger',
    138: 'railCross', 139: 'railCross', 201: 'main', 202: 'mainEnd', 203: 'giveway', 204: 'stop', 205: 'oncomingPriority',
    206: 'priorityOverOncoming', 301: 'noEntry', 302: 'noVehicles', 310: 'noPed', 322: 'noRight', 323: 'noLeft', 324: 'noU',
    325: 'noOvertake', 326: 'noOvertakeEnd', 329: 'speed:50', 331: 'noHorn', 332: 'noStop', 333: 'noPark', 336: 'endAll',
    401: 'aheadOnly', 402: 'turnRight', 403: 'turnLeft', 404: 'aheadOrRight', 405: 'aheadOrLeft', 407: 'keepRight',
    410: 'roundabout', 501: 'motorway', 503: 'oneWay', 523: 'busLane', 528: 'parking', 533: 'pedCrossing', 534: 'pedCrossing',
    548: 'busStop', 552: 'residential', 553: 'residentialEnd'
  });
  const MAX_HITS = 80;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = (s) => String(s).replace(/\./g, '-').replace('^', 's');
  const supNum = (s) => String(s).replace(/\^(\d)/, (m, d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);

  let bookPromise = null;
  function loadBook() {
    if (!bookPromise) {
      bookPromise = new Promise((resolve, reject) => {
        try { return resolve(KET.require('Book')); } catch (e) { /* not loaded yet */ }
        const s = document.createElement('script');
        s.src = 'js/data/ket-book.js';
        s.onload = () => { try { resolve(KET.require('Book')); } catch (e) { reject(e); } };
        s.onerror = () => { bookPromise = null; reject(new Error('load')); };
        document.head.appendChild(s);
      });
    }
    return bookPromise;
  }

  function anchorOf(docId, item) {
    if (item.k) return docId === 'ket' ? `p-${slug(item.k)}` : `${docId}-${slug(item.k)}`;
    if (item.s) return `s-${slug(item.s)}`;
    if (item.m) return `m-${slug(item.m)}`;
    return '';
  }

  function itemHtml(docId, item, mark) {
    const id = anchorOf(docId, item);
    const hl = (t) => (mark ? esc(t).replace(mark, (m) => `<mark>${m}</mark>`) : esc(t));
    if (item.s) {
      const key = SIGN_MAP[parseInt(item.s, 10)];
      return `<div class="rb-sign" id="${id}"><div class="rb-sign-img">${key ? Signs.standalone(key, 64) : `<span class="rb-noimg">${esc(item.s)}</span>`}</div><div><b>${esc(item.s)}. ${hl(item.name)}</b><p>${hl(item.x)}</p></div></div>`;
    }
    if (item.k || item.m) {
      const num = item.k || item.m;
      return `<p class="rb-pt" ${id ? `id="${id}"` : ''}><a class="rb-num" href="#rules-${id}">${esc(supNum(num))}.</a> ${hl(item.x)}</p>`;
    }
    return `<p class="rb-txt">${hl(item.x)}</p>`;
  }

  function locate(book, anchor) {
    if (!anchor) return null;
    if (anchor.startsWith('p-')) return 'ket';
    if (anchor.startsWith('s-')) return 'signs';
    if (anchor.startsWith('m-')) return 'marks';
    const d = anchor.split('-')[0];
    return book.docs.some((x) => x.id === d) ? d : null;
  }

  async function render(view, anchor) {
    const lt = I18n.lang === 'lt';
    view.innerHTML = `<section class="rulebook"><p class="muted">${lt ? 'Įkeliama…' : 'Loading…'}</p></section>`;
    let book;
    try { book = await loadBook(); } catch (e) {
      view.innerHTML = `<section class="rulebook"><p>${lt ? 'Nepavyko įkelti taisyklių teksto.' : 'Could not load the rules text.'}</p></section>`;
      return;
    }
    const state = { doc: locate(book, anchor) || 'ket' };
    view.innerHTML = `
      <section class="rulebook">
        <div class="rb-head">
          <div><h1>📖 ${lt ? 'Kelių eismo taisyklės' : 'Road Traffic Rules (KET)'}</h1>
          <p class="muted small">${lt ? 'Visas oficialus KET tekstas su priedais ir Saugaus eismo automobilių keliais įstatymas. Paspauskite punkto numerį – gausite nuorodą į jį.' : 'The full official KET text (in Lithuanian) with its annexes, plus the Road Traffic Safety Law. Click a point number to get a link to it.'}
          <a href="${book.source}" target="_blank" rel="noopener">${lt ? 'Oficialus šaltinis (e-seimas)' : 'Official source (e-seimas)'} ↗</a></p></div>
          <label class="rb-search"><span>🔍</span><input id="rbq" type="search" autocomplete="off" placeholder="${lt ? 'Ieškoti taisyklėse (pvz. „perėja“, „155“)…' : 'Search the rules (e.g. “perėja”, “155”)…'}"></label>
        </div>
        <div class="rb-tabs">${book.docs.map((d) => `<button class="tab ${d.id === state.doc ? 'on' : ''}" data-doc="${d.id}">${esc(lt ? d.lt : d.en)}</button>`).join('')}</div>
        <div class="rb-grid"><nav class="rb-toc" id="rbtoc"></nav><article class="rb-body" id="rbbody"></article></div>
      </section>`;
    const toc = view.querySelector('#rbtoc');
    const body = view.querySelector('#rbbody');
    const showDoc = (id) => {
      state.doc = id;
      const d = book.docs.find((x) => x.id === id);
      view.querySelectorAll('[data-doc]').forEach((b) => b.classList.toggle('on', b.dataset.doc === id));
      toc.innerHTML = d.ch.map((c, i) => `<a href="#" data-ch="${i}"><b>${esc(c.n)}</b> ${esc(c.t)}${c.r ? `<em>${esc(c.r)}</em>` : ''}</a>`).join('');
      body.innerHTML = d.ch.map((c, i) => `<h2 id="ch-${id}-${i}"><span>${esc(c.n)}</span> ${esc(c.t)}</h2>${c.p.map((it) => itemHtml(id, it)).join('')}`).join('');
      toc.querySelectorAll('[data-ch]').forEach((a) => a.addEventListener('click', (e) => {
        e.preventDefault();
        const el = body.querySelector(`#ch-${id}-${a.dataset.ch}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }));
    };
    const jump = (a) => {
      const el = body.querySelector('#' + CSS.escape(a));
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('flash');
      void el.offsetWidth;
      el.classList.add('flash');
    };
    view.querySelectorAll('[data-doc]').forEach((b) => b.addEventListener('click', () => { showDoc(b.dataset.doc); window.scrollTo({ top: 0 }); }));
    let timer = null;
    view.querySelector('#rbq').addEventListener('input', (e) => {
      clearTimeout(timer);
      const q = e.target.value.trim();
      timer = setTimeout(() => {
        if (q.length < 2) { showDoc(state.doc); return; }
        const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        const hits = [];
        for (const d of book.docs) for (const c of d.ch) for (const it of c.p) {
          const text = `${it.k || it.s || it.m || ''} ${it.name || ''} ${it.x}`;
          rx.lastIndex = 0;
          if (rx.test(text)) hits.push({ d, it });
          if (hits.length >= MAX_HITS) break;
        }
        toc.innerHTML = `<p class="muted small">${hits.length}${hits.length >= MAX_HITS ? '+' : ''} ${lt ? 'rezultatų' : 'results'}</p>`;
        body.innerHTML = hits.length
          ? hits.map(({ d, it }) => `<div class="rb-hit"><small>${esc(lt ? d.lt : d.en)}</small>${itemHtml(d.id, it, rx).replace(/ id="[^"]*"/, '')}</div>`).join('')
          : `<p class="muted">${lt ? 'Nieko nerasta.' : 'Nothing found.'}</p>`;
      }, 180);
    });
    showDoc(state.doc);
    if (anchor) setTimeout(() => jump(anchor), 60);
  }

  function refLinks(ref) {
    const out = [];
    const s = String(ref || '');
    const p = s.match(/p\.\s?(\d+(?:\.\d+)*)/);
    if (p && /KET/i.test(s)) out.push({ href: `#rules-p-${slug(p[1])}`, label: `KET ${p[1]} p.` });
    const sg = s.match(/(?:sign|ženkl\w*|Nr\.)\s?(\d{3})/i);
    if (sg) out.push({ href: `#rules-s-${sg[1]}`, label: `${I18n.lang === 'lt' ? 'Ženklas' : 'Sign'} ${sg[1]}` });
    return out;
  }

  return Object.freeze({ render, refLinks });
});
