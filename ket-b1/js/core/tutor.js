KET.define('Tutor', ['I18n', 'Scene', 'Config'], (I18n, Scene, Config) => {
  const { t, pick } = I18n;

  const SCENE_DOC = `Scene JSON (renders a 600x400 top-down picture with the site's own engine; vehicles drive on the RIGHT):
- Intersection: {"type":"x"} 4-way, or {"type":"t","missing":"N"} T-junction. Arms: "S" bottom, "N" top, "W" left, "E" right.
  "signs":[{"arm":"S","s":["giveway"]}] signs facing traffic that comes FROM that arm. Sign codes: giveway, stop, main, mainEnd, oncomingPriority, priorityOverOncoming, noEntry, noVehicles, noOvertake, noOvertakeEnd, speed:50, speedEnd:50, endAll, noStop, noPark, noLeft, noRight, noU, aheadOnly, turnRight, turnLeft, aheadOrRight, aheadOrLeft, keepRight, roundabout, oneWay, pedCrossing, parking, deadEnd, busStop, residential, residentialEnd, w_minor, w_minorR, w_minorL, w_round, w_lights, w_children, w_ped, w_cyclists, w_works, w_slippery, w_curveR, w_curveL, w_narrow, w_deer, w_rail_barrier, w_rail, w_danger, railCross, plate:TEXT.
  "lights":[{"arm":"S","state":"red|yellow|green|redyellow|flash|off","arrow":"R"}], "zebra":["N"], "controller":{"face":"S","pose":"side|forward|up"}.
  "v":[{"id":"A","arm":"S","to":"L|S|R|U","you":true,"kind":"car|quad|bus|truck|police|ambulance|bike|ped","signal":"L|R","n":1,"siren":true}]. "n" = order in which vehicles drive in the animation (same n = together; omit = stays).
- Roundabout: {"type":"round","signs":[...],"v":[{"id":"A","arm":"S","to":"E"} or {"id":"B","ring":-30,"to":"W"}]} (to = exit arm).
- Straight road: {"type":"road","lanes":[1,1],"center":"broken|solid|double|combo|combo2|yellow","v":[{"id":"A","x":120,"dir":"E|W","lane":0,"to":"S|ov|left|right|stop","stopX":300,"you":true}],"items":[{"type":"zebra","x":400},{"type":"sign","x":300,"s":["noOvertake"],"side":"bottom|top"},{"type":"dim","x1":300,"x2":360,"text":"5 m"},{"type":"triangle","x":100},{"type":"busstop","x":300},{"type":"rail","x":360,"barrier":"down","lights":"flash"}]}. x is 0..600; "ov" = overtake.
- Driver's view: {"type":"view","signs":[{"s":["speed:50"],"side":"right","t":0.4}],"light":{"state":"red"},"center":"solid","weather":"night|fog|rain|snow"}.
- Big signs: {"type":"signs","signs":[["main"],["stop","plate:50 m"]],"labels":["A","B"]}. Traffic light close-up: {"type":"light","lights":[{"state":"red","arrow":"R"}]}.
Optional on any scene: "caption":"short text", "hl":["sign:S","light:E","v:A"] to make elements pulse.`;

  class Tutor {
    constructor() {
      this.sample = null;
      this.ready = false;
      this.turns = [];
      this.q = null;
      this.ctl = null;
      this.el = null;
      this.init();
    }

    async init() {
      this.mode = null;
      if (window.claude && typeof window.claude.use === 'function') {
        try { this.sample = await window.claude.use('sample'); } catch (e) { this.sample = null; }
        if (this.sample) this.mode = 'sample';
      }
      if (!this.mode && /^https?:$/.test(location.protocol)) {
        try {
          const r = await fetch(Config.tutor.endpoint, { method: 'GET', headers: { Accept: 'application/json' } });
          const j = r.ok ? await r.json() : null;
          if (j && j.enabled) this.mode = 'http';
        } catch (e) { /* no backend */ }
      }
      this.ready = !!this.mode;
      document.documentElement.classList.toggle('has-tutor', this.ready);
    }

    async askHttp(history, scenes, pics, body, log) {
      const context = this.context(this.q, this.answerIdx);
      const msgs = this.api || [];
      msgs.push({ role: 'user', content: history[history.length - 1].content });
      let shown = '';
      for (let round = 0; round < Config.tutor.maxRounds; round++) {
        const r = await fetch(Config.tutor.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ context, messages: tail(msgs, Config.tutor.maxTurns) }),
          signal: this.ctl.signal
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw { code: j.error === 'rate_limited' ? 'rate_limited' : j.error === 'not_configured' ? 'not_granted' : 'upstream_error', text: shown };
        const content = Array.isArray(j.content) ? j.content : [];
        msgs.push({ role: 'assistant', content });
        const results = [];
        for (const b of content) {
          if (b.type === 'text' && b.text) { shown += (shown ? '\n\n' : '') + b.text; body.innerHTML = formatText(shown); }
          if (b.type === 'tool_use') {
            let out = 'shown', err = false;
            try { out = this.showScene(b.input, scenes, pics, log); } catch (e) { out = String(e.message || e); err = true; }
            results.push({ type: 'tool_result', tool_use_id: b.id, content: out, ...(err ? { is_error: true } : {}) });
          }
        }
        if (j.stop_reason !== 'tool_use' || !results.length) break;
        msgs.push({ role: 'user', content: results });
      }
      if (msgs[msgs.length - 1].role === 'user') msgs.pop();
      this.api = msgs;
      if (!shown) throw { code: 'empty_completion' };
      return shown;
    }

    showScene(input, scenes, pics, log) {
      const s = input && input.scene;
      if (!s || typeof s !== 'object' || typeof s.type !== 'string') throw new Error('scene.type is required');
      if (scenes.length >= 3) throw new Error('At most 3 pictures');
      clean(s, 0);
      let html;
      try { html = Scene.render(s, 'explain'); } catch (e) { throw new Error('Render failed: ' + e.message); }
      if (!html) throw new Error('Unknown scene type');
      scenes.push(s);
      pics.insertAdjacentHTML('beforeend', `<div class="tu-pic">${html}</div>`);
      log.scrollTop = log.scrollHeight;
      return 'shown';
    }

    get available() { return this.ready; }

    context(q, answerIdx) {
      const lang = I18n.lang === 'lt' ? 'Lithuanian' : 'English';
      const cs = Array.isArray(q.c) ? q.c : [q.c];
      const opts = q.a.map((a, i) => `${i + 1}) ${pick(a)}${cs.includes(i) ? '  <-- correct' : ''}`).join('\n');
      return `You are a friendly, precise driving-theory tutor inside a study website for the Lithuanian Regitra theory exam, category B1 (quadricycles, learner aged 16). Answer in ${lang}. Base every rule on the current Lithuanian Road Traffic Rules (KET); cite the KET point when you can; never invent numbers; if unsure, say so.

Keep answers short and clear: a few sentences or a short step-by-step list. Use simple words. You can SHOW things visually: call the tool show_scene with a scene JSON to draw a top-down picture (cars move in the order "n" you give them). Use it whenever a picture helps (priority order, positions, distances, signs), up to 2 pictures per answer, then explain in text what the picture shows.

${SCENE_DOC}

The question the learner is looking at:
Topic: ${q.topic}
Question: ${pick(q.q)}
Options:
${opts}
${answerIdx == null || !answerIdx.length ? 'The learner did not answer.' : `The learner ticked option(s) ${answerIdx.map((i) => i + 1).join(', ')}.`} (Questions may have several correct answers; all correct ones must be ticked and no wrong ones.)
Official explanation: ${pick(q.why)}
Rule reference: ${q.ref || '-'}
Picture shown with the question (scene JSON): ${JSON.stringify(q.scene).slice(0, 3000)}`;
    }

    open(q, answerIdx) {
      if (!this.ready) return;
      if (this.q !== q) { this.turns = []; this.api = []; this.q = q; this.answerIdx = answerIdx; }
      this.render();
      this.el.classList.add('open');
      setTimeout(() => this.el.querySelector('textarea').focus(), 200);
    }

    close() {
      if (this.ctl) this.ctl.abort();
      if (this.el) this.el.classList.remove('open');
    }

    render() {
      if (!this.el) {
        this.el = document.createElement('aside');
        this.el.className = 'tutor';
        document.body.appendChild(this.el);
      }
      const lt = I18n.lang === 'lt';
      const chips = lt
        ? ['Paaiškink paprasčiau', 'Parodyk vaizdžiai', 'Kodėl mano atsakymas neteisingas?', 'Duok panašų pavyzdį']
        : ['Explain it more simply', 'Show it visually', 'Why is my answer wrong?', 'Give me a similar example'];
      this.el.innerHTML = `
        <div class="tu-head"><span class="tu-ava">🤖</span><div><b>${lt ? 'DI mokytojas' : 'AI tutor'}</b><small>${lt ? 'Klauskite apie šį klausimą' : 'Ask about this question'}</small></div><button class="tu-x" aria-label="close">✕</button></div>
        <div class="tu-q">${escapeHtml(pick(this.q.q))}</div>
        <div class="tu-log" aria-live="polite"></div>
        <div class="tu-chips">${chips.map((c) => `<button class="chip">${c}</button>`).join('')}</div>
        <form class="tu-form"><textarea rows="2" placeholder="${lt ? 'Užduokite klausimą…' : 'Ask a question…'}"></textarea><button class="btn primary" type="submit">➤</button></form>
        <p class="tu-note">${lt ? 'Atsakymus generuoja dirbtinis intelektas – tikrinkite pagal KET.' : 'Answers are AI-generated — check against the KET.'}</p>`;
      this.el.querySelector('.tu-x').addEventListener('click', () => this.close());
      const ta = this.el.querySelector('textarea');
      this.el.querySelector('.tu-form').addEventListener('submit', (e) => { e.preventDefault(); this.ask(ta.value); ta.value = ''; });
      ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.ask(ta.value); ta.value = ''; } });
      this.el.querySelectorAll('.tu-chips .chip').forEach((b) => b.addEventListener('click', () => this.ask(b.textContent)));
      const log = this.el.querySelector('.tu-log');
      for (const m of this.turns) log.appendChild(this.bubble(m.role, m.content, m.scenes));
    }

    bubble(role, text, scenes) {
      const b = document.createElement('div');
      b.className = 'tu-msg ' + role;
      const body = document.createElement('div');
      body.className = 'tu-text';
      body.innerHTML = formatText(text || '');
      b.appendChild(body);
      const pics = document.createElement('div');
      pics.className = 'tu-pics';
      for (const s of scenes || []) pics.insertAdjacentHTML('beforeend', `<div class="tu-pic">${Scene.render(s, 'explain')}</div>`);
      b.appendChild(pics);
      return b;
    }

    async ask(text) {
      text = String(text || '').trim();
      if (!text || !this.mode || this.busy) return;
      this.busy = true;
      const log = this.el.querySelector('.tu-log');
      this.turns.push({ role: 'user', content: text });
      log.appendChild(this.bubble('user', text));
      const scenes = [];
      const reply = this.bubble('assistant', '');
      const body = reply.querySelector('.tu-text');
      const pics = reply.querySelector('.tu-pics');
      body.innerHTML = `<span class="tu-typing"><i></i><i></i><i></i></span>`;
      log.appendChild(reply);
      log.scrollTop = log.scrollHeight;
      this.ctl = new AbortController();
      const history = this.turns.slice(-10).map((m) => ({ role: m.role, content: m.content }));
      const input = [{ role: 'user', content: this.context(this.q, this.answerIdx) }, ...history];
      const tools = [{
        name: 'show_scene',
        description: 'Draw a top-down road picture for the learner using the site engine (the scene JSON format described in the instructions). Returns "shown" or an error message to fix.',
        inputSchema: { type: 'object', properties: { scene: { type: 'object', description: 'Scene JSON' } }, required: ['scene'] },
        execute: (input) => this.showScene(input, scenes, pics, log)
      }];
      try {
        if (this.mode === 'http') {
          const textOut = await this.askHttp(this.turns, scenes, pics, body, log);
          this.turns.push({ role: 'assistant', content: textOut, scenes });
          return;
        }
        const limits = await this.sample.limits().catch(() => null);
        const res = await this.sample(input, {
          signal: this.ctl.signal,
          cache: false,
          tools: limits && limits.tools ? tools : undefined,
          onText: ({ text: whole }) => { body.innerHTML = formatText(whole); log.scrollTop = log.scrollHeight; }
        });
        this.turns.push({ role: 'assistant', content: res.text, scenes });
      } catch (e) {
        const code = e && e.code;
        if (e && e.text) body.innerHTML = formatText(e.text);
        else body.innerHTML = '';
        if (this.mode === 'http' && this.api && this.api.length && this.api[this.api.length - 1].role === 'user') this.api.pop();
        if (code === 'not_granted' || code === 'sampling_disabled' || code === 'not_declared' || code === 'capability_disabled') {
          this.ready = false;
          document.documentElement.classList.remove('has-tutor');
          body.insertAdjacentHTML('beforeend', `<em>${I18n.lang === 'lt' ? 'DI mokytojas šiame lange nepasiekiamas.' : 'The AI tutor is not available in this view.'}</em>`);
        } else if (code === 'rate_limited') {
          body.insertAdjacentHTML('beforeend', `<em>${I18n.lang === 'lt' ? 'Per daug užklausų – pabandykite vėliau.' : 'Too many requests — try again a bit later.'}</em>`);
        } else if (code !== 'cancelled') {
          body.insertAdjacentHTML('beforeend', `<em>${I18n.lang === 'lt' ? 'Nepavyko gauti atsakymo. Bandykite dar kartą.' : 'Could not get an answer. Please try again.'}</em>`);
        }
        if (e && e.text) this.turns.push({ role: 'assistant', content: e.text, scenes });
        else this.turns.pop();
      } finally {
        this.busy = false;
        this.ctl = null;
      }
    }
  }

  function clean(o, depth) {
    if (depth > 6 || !o || typeof o !== 'object') return;
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (typeof v === 'string') o[k] = v.replace(/[<>&"'`]/g, '').slice(0, 80);
      else if (typeof v === 'number') o[k] = Number.isFinite(v) ? Math.max(-2000, Math.min(2000, v)) : 0;
      else if (v && typeof v === 'object') clean(v, depth + 1);
    }
  }

  function tail(msgs, n) {
    let i = Math.max(0, msgs.length - n);
    while (i < msgs.length && !(msgs[i].role === 'user' && typeof msgs[i].content === 'string')) i++;
    return msgs.slice(i);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function formatText(s) {
    return escapeHtml(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/^\s*[-•]\s+(.*)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m.replace(/\n/g, '')}</ul>`)
      .replace(/\n{2,}/g, '<br><br>')
      .replace(/\n/g, '<br>');
  }

  return new Tutor();
});
