KET.define('App', ['Config', 'I18n', 'Store', 'Session', 'Scene', 'Fx', 'Guide', 'Signs', 'Tutor', 'Theme', 'Rules'], (Config, I18n, Store, Session, Scene, Fx, Guide, Signs, Tutor, Theme, Rules) => {
  const { t, pick } = I18n;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LETTERS = ['1', '2', '3', '4'];
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const topicName = (id) => { const tp = Config.topics.find((x) => x.id === id); return tp ? pick(tp) : id; };

  class App {
    constructor(root) {
      this.root = root;
      this.bank = KET.bank;
      this.session = null;
      this.timer = null;
      this.learnOpts = { topics: Config.topics.map((x) => x.id), count: Config.learn.defaultCount, mistakesOnly: false };
      I18n.setLang(Store.lang);
      Theme.apply();
      document.addEventListener('keydown', (e) => this.onKey(e));
      window.addEventListener('hashchange', () => this.route());
      document.addEventListener('click', (e) => {
        const b = e.target.closest('.btn, .ans');
        if (b) Fx.ripple(b, e);
        const ai = e.target.closest('.ask-ai');
        if (ai) {
          const q = this.bank.find((x) => x.id === ai.dataset.qid);
          if (q) Tutor.open(q, ai.dataset.ans === '' ? null : ai.dataset.ans.split(',').map(Number));
        }
      });
    }

    start() { this.renderShell(); this.route(); }

    renderShell() {
      document.body.innerHTML = `
        <header class="topbar">
          <a class="brand" href="#home"><span class="brand-mark">${Signs.standalone('main', 30)}</span><span><b>${t('brand')}</b><small>${t('tagline')}</small></span></a>
          <nav class="nav">
            <a href="#home" data-nav="home">${t('navHome')}</a>
            <a href="#learn" data-nav="learn">${t('navLearn')}</a>
            <a href="#exam" data-nav="exam">${t('navExam')}</a>
            <a href="#rules" data-nav="rules">${I18n.lang === 'lt' ? 'KET knyga' : 'Rule book'}</a>
            <a href="#guide" data-nav="guide">${t('navGuide')}</a>
          </nav>
          <div class="lang">${Config.languages.map((l) => `<button class="lang-btn ${I18n.lang === l ? 'on' : ''}" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div>
          <div class="settings"><button class="gear" id="gear" aria-label="${I18n.lang === 'lt' ? 'Nustatymai' : 'Settings'}" aria-expanded="false">⚙</button><div class="set-pop" id="setPop" hidden></div></div>
        </header>
        <main id="view" class="view"></main>`;
      const setLang = (l) => {
        Store.lang = l;
        I18n.setLang(l);
        this.renderShell();
        this.route(true);
      };
      $$('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
      const pop = $('#setPop'), gear = $('#gear');
      gear.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = pop.hidden;
        pop.hidden = !open;
        gear.setAttribute('aria-expanded', String(open));
        if (open) { pop.innerHTML = Theme.panelHtml(); Theme.bind(pop, setLang); }
      });
      pop.addEventListener('click', (e) => e.stopPropagation());
      document.addEventListener('click', () => { if (!pop.hidden) { pop.hidden = true; gear.setAttribute('aria-expanded', 'false'); } });
    }

    route(keep) {
      const h = (location.hash || '#home').replace(/^#\/?/, '') || 'home';
      const [first] = h.split('/');
      const name = first.startsWith('rules') ? 'rules' : first;
      $$('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === name));
      if (name !== 'quiz' && name !== 'result') this.stopTimer();
      Tutor.close();
      const view = $('#view');
      view.classList.remove('enter');
      void view.offsetWidth;
      view.classList.add('enter');
      switch (name) {
        case 'learn': return this.viewLearnSetup();
        case 'exam': return this.viewExamIntro();
        case 'guide': return this.viewGuide();
        case 'rules': return Rules.render(view, first.length > 6 ? first.slice(6) : '');
        case 'quiz': return this.session ? this.viewQuiz() : (location.hash = '#home');
        case 'result': return this.session && this.session.result ? this.viewResult() : (location.hash = '#home');
        default: return this.viewHome();
      }
    }

    /* ---------------- HOME ---------------- */
    viewHome() {
      const ex = Store.data.exams;
      const passes = ex.filter((e) => e.pass).length;
      const best = ex.reduce((m, e) => Math.max(m, e.right), 0);
      const seen = Object.keys(Store.data.q).length;
      const recent = ex.slice(-Config.readiness.recentExams);
      let streak = 0;
      for (let i = ex.length - 1; i >= 0 && ex[i].pass; i--) streak++;
      const avg = recent.length ? recent.reduce((s, e) => s + e.right / e.total, 0) / recent.length : 0;
      const ready = Math.round(Math.min(1, avg * 0.75 + Math.min(streak, Config.readiness.readyPassStreak) / Config.readiness.readyPassStreak * 0.25) * 100);
      const mistakes = this.bank.filter((q) => Store.isMistake(q.id)).length;
      const hero = Scene.render({ type: 'round', signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'E', s: ['giveway'] }], v: [{ id: 'A', arm: 'S', to: 'N', you: true, kind: 'quad', n: 2 }, { id: 'B', ring: 20, to: 'W', color: 'green', n: 1 }, { id: 'C', arm: 'E', to: 'S', color: 'blue', n: 3, signal: 'R' }] }, 'explain');

      $('#view').innerHTML = `
        <section class="hero">
          <div class="hero-copy">
            <h1>${I18n.lang === 'lt' ? 'Išlaikykite <span>KET</span> teorijos egzaminą iš pirmo karto' : 'Pass the <span>KET</span> theory exam first time'}</h1>
            <p>${t('tagline')} · <b>${this.bank.length}</b> ${t('bankSize')}</p>
            <div class="hero-cta">
              <a class="btn primary big" href="#exam">${t('examTitle')} →</a>
              <a class="btn ghost big" href="#learn">${t('learnTitle')}</a>
            </div>
            <p class="muted small">${t('disclaimer')}</p>
          </div>
          <div class="hero-art">${hero}</div>
        </section>

        <section class="mode-grid">
          <a class="mode-card learn" href="#learn"><div class="mode-ico">🎓</div><h2>${t('learnTitle')}</h2><p>${t('learnDesc')}</p><span class="btn small">${t('startLearn')} →</span></a>
          <a class="mode-card exam" href="#exam"><div class="mode-ico">⏱️</div><h2>${t('examTitle')}</h2><p>${t('examDesc')}</p><span class="btn small primary">${t('startExam')} →</span></a>
        </section>

        <section class="stats-grid">
          <div class="stat"><b data-count="${ex.length}">0</b><span>${t('statExams')}</span></div>
          <div class="stat"><b data-count="${ex.length ? Math.round(passes / ex.length * 100) : 0}" data-suffix="%">0</b><span>${t('statPass')}</span></div>
          <div class="stat"><b>${best}/${Config.exam.questionCount}</b><span>${t('statBest')}</span></div>
          <div class="stat"><b data-count="${seen}">0</b><span>${t('statSeen')} / ${this.bank.length}</span></div>
        </section>

        <section class="panel-grid">
          <div class="panel">
            <h3>${t('readiness')}</h3>
            <div class="ready">
              <svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="50" class="ring-bg"/><circle cx="60" cy="60" r="50" class="ring-fg ${ready >= 85 ? 'ok' : ready >= 60 ? 'mid' : 'low'}" style="--p:${ready}"/></svg>
              <div class="ready-num"><b data-count="${ready}" data-suffix="%">0</b></div>
            </div>
            <p class="muted small">${t('readyHint')}</p>
          </div>
          <div class="panel">
            <h3>${t('mastery')}</h3>
            <div class="mastery">${Config.topics.map((tp) => {
              const qs = this.bank.filter((q) => q.topic === tp.id);
              let r = 0, s = 0;
              for (const q of qs) { const st = Store.qStat(q.id); if (st) { r += st.r; s += st.s; } }
              const pct = s ? Math.round(r / s * 100) : 0;
              return `<div class="m-row"><span>${tp.icon} ${pick(tp)}</span><div class="bar"><i style="--w:${pct}%" class="${pct >= 80 ? 'ok' : pct >= 60 ? 'mid' : 'low'}"></i></div><em>${s ? pct + '%' : '–'}</em></div>`;
            }).join('')}</div>
          </div>
          <div class="panel">
            <h3>${t('mistakeBank')} <span class="pill">${mistakes}</span></h3>
            <p class="muted small">${t('mistakeBankDesc')}</p>
            ${mistakes ? `<button class="btn primary" id="goMist">${t('practiseMistakes')}</button>` : `<p>${t('noMistakes')}</p>`}
            <h3 class="mt">${t('recent')}</h3>
            <div class="recent">${ex.length ? ex.slice(-6).reverse().map((e) => `<div class="r-row ${e.pass ? 'ok' : 'bad'}"><span>${new Date(e.d).toLocaleDateString()}</span><b>${e.right}/${e.total}</b><em>${e.pass ? t('passed') : t('failed')}</em></div>`).join('') : `<p class="muted">${t('none')}</p>`}</div>
            ${ex.length || Object.keys(Store.data.q).length ? `<button class="btn ghost small mt" id="reset">${t('reset')}</button>` : ''}
          </div>
        </section>`;
      $$('[data-count]').forEach((el) => Fx.countUp(el, Number(el.dataset.count), 900, el.dataset.suffix || ''));
      const gm = $('#goMist');
      if (gm) gm.addEventListener('click', () => this.startLearn({ topics: null, count: 50, mistakesOnly: true }));
      const rs = $('#reset');
      if (rs) rs.addEventListener('click', () => { if (confirm(t('resetConfirm'))) { Store.reset(); this.route(); } });
    }

    /* ---------------- LEARN SETUP ---------------- */
    viewLearnSetup() {
      const o = this.learnOpts;
      const counts = {};
      for (const q of this.bank) counts[q.topic] = (counts[q.topic] || 0) + 1;
      $('#view').innerHTML = `
        <section class="setup">
          <h1>🎓 ${t('learnTitle')}</h1>
          <p class="muted">${t('learnDesc')}</p>
          <h3>${t('topics')}</h3>
          <div class="chips">
            <button class="chip all" data-all>${t('allTopics')}</button>
            ${Config.topics.map((tp) => `<button class="chip ${o.topics.includes(tp.id) ? 'on' : ''}" data-topic="${tp.id}"><i>${tp.icon}</i>${pick(tp)}<em>${counts[tp.id] || 0}</em></button>`).join('')}
          </div>
          <h3>${t('count')}</h3>
          <div class="chips">${Config.learn.countOptions.map((n) => `<button class="chip ${o.count === n ? 'on' : ''}" data-count="${n}">${n}</button>`).join('')}</div>
          <label class="switch"><input type="checkbox" id="mOnly" ${o.mistakesOnly ? 'checked' : ''}><span></span>${t('onlyMistakes')}</label>
          <div class="setup-go"><button class="btn primary big" id="go">${t('startLearn')} →</button><span class="muted small" id="warn"></span></div>
          <p class="muted small">${t('keys')}</p>
        </section>`;
      $$('[data-topic]').forEach((b) => b.addEventListener('click', () => {
        const id = b.dataset.topic;
        o.topics = o.topics.includes(id) ? o.topics.filter((x) => x !== id) : [...o.topics, id];
        b.classList.toggle('on');
      }));
      $('[data-all]').addEventListener('click', () => {
        const all = o.topics.length === Config.topics.length;
        o.topics = all ? [] : Config.topics.map((x) => x.id);
        $$('[data-topic]').forEach((b) => b.classList.toggle('on', !all));
      });
      $$('[data-count]').forEach((b) => b.addEventListener('click', () => {
        o.count = Number(b.dataset.count);
        $$('[data-count]').forEach((x) => x.classList.toggle('on', x === b));
      }));
      $('#mOnly').addEventListener('change', (e) => { o.mistakesOnly = e.target.checked; });
      $('#go').addEventListener('click', () => {
        if (!o.topics.length) { $('#warn').textContent = t('pickTopic'); return; }
        this.startLearn(o);
      });
    }

    startLearn(opts) {
      const s = Session.buildLearn(this.bank, opts);
      if (!s.total) { alert(t('noMistakes')); return; }
      this.session = s;
      location.hash = '#quiz';
    }

    /* ---------------- EXAM INTRO ---------------- */
    viewExamIntro() {
      $('#view').innerHTML = `
        <section class="setup exam-intro">
          <h1>⏱️ ${t('examTitle')}</h1>
          <p class="muted">${t('examDesc')}</p>
          <div class="station">
            <div class="st-row"><span>${I18n.lang === 'lt' ? 'Testavimo vieta' : 'Test station'}</span><b>${I18n.lang === 'lt' ? 'Treniruočių vieta Nr. 1' : 'Practice seat No. 1'}</b></div>
            <div class="st-row"><span>${I18n.lang === 'lt' ? 'Kategorija' : 'Category'}</span><b>B1</b></div>
            <div class="st-row"><span>${I18n.lang === 'lt' ? 'Testo kalba' : 'Test language'}</span><b>${I18n.lang === 'lt' ? 'Lietuvių' : 'English'}</b></div>
            <div class="st-row"><span>${I18n.lang === 'lt' ? 'Klausimai / laikas' : 'Questions / time'}</span><b>${Config.exam.questionCount} / ${Config.exam.questionCount * Config.exam.secondsPerQuestion / 60} min</b></div>
            <div class="st-row"><span>${I18n.lang === 'lt' ? 'Leistinų klaidų' : 'Mistakes allowed'}</span><b>${Config.exam.questionCount - Math.ceil(Config.exam.questionCount * Config.exam.passRatio)}</b></div>
            <button class="btn primary big" id="go">${I18n.lang === 'lt' ? 'Pradėkite egzaminą' : 'Start the exam'} →</button>
          </div>
          <div class="facts">${Guide.facts.slice(3, 6).map((f) => `<div class="fact"><i>${f.icon}</i><span>${pick(f)}</span></div>`).join('')}</div>
          <p class="muted small">${t('keys')}</p>
          <p class="muted small">${t('disclaimer')} <a href="https://www.eregitra.lt/public-egzis/" target="_blank" rel="noopener">${t('officialMock')} ↗</a></p>
        </section>`;
      $('#go').addEventListener('click', () => {
        this.session = Session.buildExam(this.bank);
        location.hash = '#quiz';
      });
    }

    /* ---------------- QUIZ ---------------- */
    viewQuiz() {
      const s = this.session;
      const exam = s.mode === 'exam';
      $('#view').innerHTML = `
        <section class="quiz ${exam ? 'is-exam' : 'is-learn'}">
          <div class="qbar">
            <span class="badge ${exam ? 'exam' : 'learn'}">${exam ? t('examTitle') : t('learnTitle')}</span>
            <span class="qcount"></span>
            ${exam ? `<span class="timer"><i>⏱</i><b id="tm">--:--</b></span>` : ''}
            <button class="btn small ${exam ? 'danger' : 'ghost'}" id="fin">${exam ? t('finish') : t('finishLearn')}</button>
          </div>
          <div class="progress"><i id="prog"></i></div>
          <div class="qgrid">
            <div class="qart" id="art"></div>
            <div class="qside">
              <div class="qtopic" id="qtopic"></div>
              <h2 class="qtext" id="qtext"></h2>
              <div class="multi-hint">☑ ${I18n.lang === 'lt' ? 'Gali būti keli teisingi atsakymai – pažymėkite visus.' : 'There may be several correct answers – tick all of them.'}</div>
              <div class="answers" id="answers"></div>
              <div class="explain" id="explain" hidden></div>
              <div class="qnav">
                <button class="btn ghost" id="prev">← ${t('prev')}</button>
                <button class="btn ghost" id="skip">${t('skip')}</button>
                ${exam ? '' : `<button class="btn primary" id="check" disabled>${t('check')}</button>`}
                <button class="btn primary" id="next">${t('next')} →</button>
              </div>
            </div>
          </div>
          ${exam ? `<div class="navgrid" id="navgrid"></div>` : ''}
        </section>`;
      $('#prev').addEventListener('click', () => this.move(-1));
      $('#next').addEventListener('click', () => this.move(1));
      $('#skip').addEventListener('click', () => this.skip());
      if (!exam) $('#check').addEventListener('click', () => this.confirm());
      $('#fin').addEventListener('click', () => this.confirmFinish());
      if (exam) {
        $('#navgrid').innerHTML = s.items.map((_, i) => `<button class="nb" data-i="${i}">${i + 1}</button>`).join('');
        $$('#navgrid .nb').forEach((b) => b.addEventListener('click', () => { s.go(Number(b.dataset.i)); this.drawQuestion(); }));
        this.startTimer();
      }
      this.drawQuestion();
    }

    drawQuestion() {
      const s = this.session;
      const it = s.current;
      const q = it.q;
      const exam = s.mode === 'exam';
      $('.qcount').textContent = `${t('question')} ${s.index + 1} ${t('of')} ${s.total}`;
      $('#prog').style.width = ((exam ? s.answeredCount() : s.index + (it.checked ? 1 : 0)) / s.total * 100) + '%';
      $('#qtopic').textContent = topicName(q.topic);
      const qt = $('#qtext');
      qt.textContent = pick(q.q);
      const art = $('#art');
      art.classList.remove('flip');
      void art.offsetWidth;
      art.classList.add('flip');
      art.innerHTML = Scene.render(q.scene, 'question');
      const answers = $('#answers');
      answers.innerHTML = it.order.map((oi, k) =>
        `<button class="ans" data-oi="${oi}"><span class="let">${LETTERS[k]}</span><span class="txt">${esc(pick(q.a[oi]))}</span></button>`).join('');
      $$('.ans', answers).forEach((b) => b.addEventListener('click', () => this.choose(Number(b.dataset.oi))));
      $('#explain').hidden = true;
      $('#prev').disabled = s.index === 0;
      if (!exam && it.checked) this.reveal(false);
      this.paintAnswers();
      if (exam) this.paintNav();
      const nx = $('#next');
      nx.textContent = (s.index === s.total - 1 ? (exam ? t('finish') : t('finishLearn')) : t('next')) + ' →';
      $('#skip').hidden = !exam && it.checked;
      const cb = $('#check');
      if (cb) { cb.hidden = it.checked; cb.disabled = !it.answer; }
    }

    paintAnswers() {
      const it = this.session.current;
      const learn = this.session.mode === 'learn';
      $$('.ans').forEach((b) => {
        const oi = Number(b.dataset.oi);
        const chosen = !!it.answer && it.answer.includes(oi);
        const correct = Session.correctSet(it.q).includes(oi);
        b.classList.toggle('sel', chosen);
        if (learn && it.checked) {
          b.classList.toggle('right', correct);
          b.classList.toggle('wrong', chosen && !correct);
          b.classList.toggle('missed', correct && !chosen);
          b.disabled = true;
        }
      });
    }

    paintNav() {
      const s = this.session;
      $$('#navgrid .nb').forEach((b, i) => {
        b.classList.toggle('done', s.items[i].answer != null);
        b.classList.toggle('cur', i === s.index);
      });
    }

    choose(oi) {
      const s = this.session;
      const it = s.current;
      if (s.mode === 'learn' && it.checked) return;
      s.answer(oi);
      if (s.mode === 'learn') {
        this.paintAnswers();
        const cb = $('#check');
        if (cb) cb.disabled = !it.answer;
      } else {
        this.paintAnswers();
        this.paintNav();
        $('#prog').style.width = (s.answeredCount() / s.total * 100) + '%';
      }
    }

    confirm() {
      const s = this.session;
      const it = s.current;
      if (s.mode !== 'learn' || it.checked || !it.answer) return;
      s.check();
      this.reveal(true);
    }

    reveal(animate) {
      const s = this.session;
      const it = s.current;
      const q = it.q;
      const ok = Session.isRight(q, it.answer);
      const status = it.answer == null ? 'blank' : ok ? 'right' : 'wrong';
      this.paintAnswers();
      const cb = $('#check');
      if (cb) cb.hidden = true;
      if (animate) {
        for (const oi of it.answer || []) {
          const sel = $(`.ans[data-oi="${oi}"]`);
          if (sel) sel.classList.add(Session.correctSet(q).includes(oi) ? 'pop' : 'shake');
        }
      }
      $('#art').innerHTML = Scene.render(q.explainScene || q.scene, 'explain');
      const ex = $('#explain');
      ex.hidden = false;
      ex.className = 'explain ' + status;
      ex.innerHTML = this.explainHtml(q, status, it.answer);
      $('#skip').hidden = true;
      $('#prog').style.width = ((s.index + 1) / s.total * 100) + '%';
      const rb = $('.replay', ex);
      if (rb) rb.addEventListener('click', () => { $('#art').innerHTML = Scene.render(q.explainScene || q.scene, 'explain'); });
    }

    explainHtml(q, status, ans) {
      const head = status === 'right' ? `✔ ${t('correct')}` : status === 'wrong' ? `✖ ${t('wrong')}` : `○ ${t('blank')}`;
      return `<div class="ex-head"><b>${head}</b>${q.ref ? `<span class="ref">${t('ref')}: ${esc(q.ref)}</span>` : ''}${Rules.refLinks(q.ref).map((l) => `<a class="ref ref-link" href="${l.href}">📖 ${esc(l.label)}</a>`).join('')}<button class="btn tiny ghost replay">↻ ${t('replay')}</button></div>
        ${status !== 'right' ? `<div class="ex-ans"><span>${t('rightAnswer')}:</span> ${Session.correctSet(q).map((i) => `<b>✔ ${esc(pick(q.a[i]))}</b>`).join('<br>')}</div>` : ''}
        ${status === 'wrong' ? `<div class="ex-ans bad"><span>${t('yourAnswer')}:</span> ${(ans || []).map((i) => esc(pick(q.a[i]))).join('; ')}</div>` : ''}
        <p>${esc(pick(q.why))}</p>
        <button class="btn small ask-ai" data-qid="${esc(q.id)}" data-ans="${ans == null ? '' : ans.join(',')}">🤖 ${t('askAi')}</button>`;
    }

    skip() {
      const s = this.session;
      if (s.mode === 'learn') {
        const it = s.current;
        if (!it.checked) { s.check(); this.reveal(true); }
        return;
      }
      this.move(1);
    }

    move(d) {
      const s = this.session;
      const last = s.index === s.total - 1;
      if (d > 0 && last) return s.mode === 'exam' ? this.confirmFinish() : this.finish();
      if (d > 0 && s.mode === 'learn' && !s.current.checked && s.current.answer == null) { this.skip(); return; }
      s.go(s.index + d);
      this.drawQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    confirmFinish() {
      const s = this.session;
      if (s.mode === 'learn') return this.finish();
      const left = s.total - s.answeredCount();
      const dlg = document.createElement('div');
      dlg.className = 'modal';
      dlg.innerHTML = `<div class="modal-card"><h3>${t('confirmFinish')}</h3>${left ? `<p><b>${left}</b> ${t('unanswered')}</p>` : ''}<div class="row"><button class="btn ghost" data-no>${t('no')}</button><button class="btn danger" data-yes>${t('yes')}</button></div></div>`;
      document.body.appendChild(dlg);
      $('[data-no]', dlg).addEventListener('click', () => dlg.remove());
      $('[data-yes]', dlg).addEventListener('click', () => { dlg.remove(); this.finish(); });
    }

    finish() {
      this.stopTimer();
      this.session.finish();
      location.hash = '#result';
    }

    startTimer() {
      this.stopTimer();
      const tick = () => {
        const s = this.session;
        if (!s || s.finishedAt) return this.stopTimer();
        const left = s.remaining();
        const el = $('#tm');
        if (el) {
          el.textContent = fmtTime(left);
          el.parentElement.classList.toggle('low', left <= 120);
        }
        if (left <= 0) this.finish();
      };
      tick();
      this.timer = setInterval(tick, 1000);
    }

    stopTimer() { if (this.timer) { clearInterval(this.timer); this.timer = null; } }

    onKey(e) {
      if (!this.session || !/^#\/?quiz/.test(location.hash)) return;
      if (e.target.closest('input, textarea')) return;
      const k = e.key;
      if (k >= '1' && k <= '4') {
        const b = $$('.ans')[Number(k) - 1];
        if (b && !b.disabled) b.click();
      } else if (k === 'Enter' && this.session.mode === 'learn' && !this.session.current.checked && this.session.current.answer) this.confirm();
      else if (k === 'ArrowRight' || k === 'Enter') this.move(1);
      else if (k === 'ArrowLeft') this.move(-1);
    }

    /* ---------------- RESULT ---------------- */
    viewResult() {
      const s = this.session;
      const r = s.result;
      const exam = s.mode === 'exam';
      const pct = Math.round(r.right / r.total * 100);
      $('#view').innerHTML = `
        <section class="result ${r.pass ? 'pass' : 'fail'}">
          <div class="res-head">
            <div class="ready big">
              <svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="50" class="ring-bg"/><circle cx="60" cy="60" r="50" class="ring-fg ${r.pass ? 'ok' : 'low'}" style="--p:${pct}"/></svg>
              <div class="ready-num"><b data-count="${pct}" data-suffix="%">0</b><small>${r.right} / ${r.total}</small></div>
            </div>
            <div class="res-copy">
              ${exam ? `<div class="stamp ${r.pass ? 'ok' : 'bad'}">${r.pass ? t('passed') : t('failed')}</div><p>${r.pass ? t('passNote') : t('failNote')}</p>` : `<div class="stamp ok">${t('learnDone')}</div>`}
              <div class="pct-bar"><i style="--w:${pct}%" class="${pct >= Config.exam.passRatio * 100 ? 'ok' : 'low'}"></i><span class="pct-mark" style="--m:${Config.exam.passRatio * 100}%">${Config.exam.passRatio * 100} %</span></div>
              <p class="pct-note">${I18n.lang === 'lt'
                ? `Rezultatas: <b>${pct} %</b> (${r.right} iš ${r.total} teisingai, klaidų: ${r.total - r.right}). Norint išlaikyti, reikia ne mažiau kaip ${Config.exam.passRatio * 100} % – ${Math.ceil(r.total * Config.exam.passRatio)} iš ${r.total}, t. y. galima ne daugiau kaip ${r.total - Math.ceil(r.total * Config.exam.passRatio)} klaidų.`
                : `Score: <b>${pct}%</b> (${r.right} of ${r.total} correct, ${r.total - r.right} mistakes). To pass you need at least ${Config.exam.passRatio * 100}% – ${Math.ceil(r.total * Config.exam.passRatio)} of ${r.total}, i.e. at most ${r.total - Math.ceil(r.total * Config.exam.passRatio)} mistakes.`}</p>
              <div class="res-stats">
                <div><b>${r.right}</b><span>${t('correct')}</span></div>
                <div><b>${r.wrong}</b><span>${t('wrong')}</span></div>
                <div><b>${r.blank}</b><span>${t('blank')}</span></div>
                ${exam ? `<div><b>${fmtTime(r.used)}</b><span>${t('timeUsed')}</span></div>` : ''}
              </div>
              <div class="row"><button class="btn primary" id="again">${t('again')}</button><a class="btn ghost" href="#home">${t('home')}</a></div>
            </div>
          </div>
          <div class="topic-break">${Object.entries(r.topics).map(([k, [a, b]]) => `<span class="tb ${a === b ? 'ok' : a / b >= 0.8 ? 'mid' : 'low'}">${topicName(k)} <b>${a}/${b}</b></span>`).join('')}</div>
          <h2>${t('review')}</h2>
          <div class="tabs">${[['all', 'fAll'], ['wrong', 'fWrong'], ['blank', 'fBlank'], ['right', 'fRight']].map(([k, l], i) => `<button class="tab ${i === (r.mistakes ? 1 : 0) ? 'on' : ''}" data-f="${k}">${t(l)}</button>`).join('')}</div>
          <div class="review" id="review"></div>
        </section>`;
      $$('[data-count]').forEach((el) => Fx.countUp(el, Number(el.dataset.count), 900, el.dataset.suffix || ''));
      if (r.pass && exam) setTimeout(() => Fx.confetti(), 350);
      $('#again').addEventListener('click', () => {
        if (exam) this.session = Session.buildExam(this.bank);
        else this.session = Session.buildLearn(this.bank, this.learnOpts);
        location.hash = '#quiz';
      });
      $$('.tab').forEach((b) => b.addEventListener('click', () => {
        $$('.tab').forEach((x) => x.classList.toggle('on', x === b));
        this.drawReview(b.dataset.f);
      }));
      this.drawReview(r.mistakes ? 'wrong' : 'all');
    }

    drawReview(filter) {
      const s = this.session;
      const list = s.items.map((it, i) => ({ it, i, st: it.answer == null ? 'blank' : Session.isRight(it.q, it.answer) ? 'right' : 'wrong' }))
        .filter((x) => filter === 'all' || x.st === filter || (filter === 'wrong' && x.st === 'blank'));
      const rv = $('#review');
      rv.innerHTML = list.map(({ it, i, st }) => `
        <details class="rv ${st}" data-i="${i}">
          <summary><span class="rv-n">${i + 1}</span><span class="rv-ic">${st === 'right' ? '✔' : st === 'wrong' ? '✖' : '○'}</span><span class="rv-q">${esc(pick(it.q.q))}</span><span class="rv-t">${topicName(it.q.topic)}</span></summary>
          <div class="rv-body"><div class="rv-art"></div><div class="rv-side">
            <div class="answers static">${it.order.map((oi, k) => `<div class="ans ${Session.correctSet(it.q).includes(oi) ? 'right' : ''} ${it.answer && it.answer.includes(oi) && !Session.correctSet(it.q).includes(oi) ? 'wrong' : ''} ${it.answer && it.answer.includes(oi) ? 'sel' : ''}"><span class="let">${LETTERS[k]}</span><span class="txt">${esc(pick(it.q.a[oi]))}</span></div>`).join('')}</div>
            <div class="explain ${st}">${this.explainHtml(it.q, st, it.answer)}</div>
          </div></div>
        </details>`).join('') || `<p class="muted">—</p>`;
      $$('details.rv', rv).forEach((d) => d.addEventListener('toggle', () => {
        if (!d.open) return;
        const it = s.items[Number(d.dataset.i)];
        const art = $('.rv-art', d);
        art.innerHTML = Scene.render(it.q.explainScene || it.q.scene, 'explain');
        const rb = $('.replay', d);
        if (rb) rb.onclick = () => { art.innerHTML = Scene.render(it.q.explainScene || it.q.scene, 'explain'); };
      }));
      const first = $('details.rv', rv);
      if (first && filter !== 'all') first.open = true;
    }

    /* ---------------- GUIDE ---------------- */
    viewGuide() {
      const L = I18n.lang;
      const done = Guide.checklist.filter((c) => Store.data.checklist[c.id]).length;
      $('#view').innerHTML = `
        <section class="guide">
          <h1>📋 ${L === 'lt' ? 'Ko reikia teorijos egzaminui (B1)' : 'What you need for the theory exam (B1)'}</h1>
          <p class="muted">${L === 'lt' ? 'Pažymėkite, ką jau turite, – pažanga išsaugoma.' : 'Tick off what you already have — progress is saved.'} <b>${done}/${Guide.checklist.length}</b></p>
          <div class="check-grid">${Guide.checklist.map((c) => {
            const [title, body] = c[L] || c.en;
            const on = !!Store.data.checklist[c.id];
            return `<label class="check-card ${on ? 'on' : ''}"><input type="checkbox" data-ck="${c.id}" ${on ? 'checked' : ''}><span class="ck-ico">${c.icon}</span><span class="ck-body"><b>${title}</b><span>${body}</span><small>${c.src}</small></span><span class="ck-box"></span></label>`;
          }).join('')}</div>
          <h2>${L === 'lt' ? 'Kaip vyksta egzaminas' : 'How the exam works'}</h2>
          <div class="facts">${Guide.facts.map((f) => `<div class="fact"><i>${f.icon}</i><span>${pick(f)}</span></div>`).join('')}</div>
          <h2>${L === 'lt' ? 'Egzamino temos („Regitra“)' : 'Official exam topics (Regitra)'}</h2>
          <ol class="topics-ol">${Guide.topics.map((x) => `<li>${pick(x)}</li>`).join('')}</ol>
          <h2>${L === 'lt' ? 'Naudingos nuorodos' : 'Useful links'}</h2>
          <div class="links">${Guide.links.map((l) => `<a class="link-card" href="${l.url}" target="_blank" rel="noopener">${pick(l)} ↗</a>`).join('')}</div>
        </section>`;
      $$('[data-ck]').forEach((cb) => cb.addEventListener('change', () => {
        Store.setCheck(cb.dataset.ck, cb.checked);
        cb.closest('.check-card').classList.toggle('on', cb.checked);
        this.viewGuide();
      }));
    }
  }

  return App;
});
