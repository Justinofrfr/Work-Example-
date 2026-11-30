KET.define('Session', ['Config', 'Store'], (Config, Store) => {
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const weight = (q) => {
    const st = Store.qStat(q.id);
    if (!st) return 3;
    if (Store.isMistake(q.id)) return 2 + Config.learn.mistakeWeight;
    return 1 / (1 + st.r);
  };

  const weightedPick = (pool, n) => {
    const items = pool.map((q) => ({ q, k: Math.pow(Math.random(), 1 / Math.max(0.01, weight(q))) }));
    items.sort((a, b) => b.k - a.k);
    return items.slice(0, n).map((i) => i.q);
  };

  const correctSet = (q) => (Array.isArray(q.c) ? q.c.slice().sort() : [q.c]);
  const isRight = (q, ans) => {
    if (!Array.isArray(ans) || !ans.length) return false;
    const c = correctSet(q);
    const a = ans.slice().sort();
    return a.length === c.length && a.every((v, i) => v === c[i]);
  };

  class Session {
    constructor(mode, questions) {
      this.mode = mode;
      this.items = questions.map((q) => ({ q, order: shuffle(q.a.map((_, i) => i)), answer: null, checked: false }));
      this.index = 0;
      this.startedAt = Date.now();
      this.finishedAt = null;
      this.duration = mode === 'exam' ? questions.length * Config.exam.secondsPerQuestion : 0;
    }

    static buildExam(bank) {
      const quota = Config.exam.topicQuota;
      const chosen = [];
      const used = new Set();
      for (const [topic, n] of Object.entries(quota)) {
        const pool = bank.filter((q) => q.topic === topic);
        for (const q of weightedPick(pool, n)) { chosen.push(q); used.add(q.id); }
      }
      const need = Config.exam.questionCount - chosen.length;
      if (need > 0) {
        const rest = bank.filter((q) => !used.has(q.id));
        chosen.push(...weightedPick(rest, need));
      }
      return new Session('exam', shuffle(chosen).slice(0, Config.exam.questionCount));
    }

    static buildLearn(bank, { topics, count, mistakesOnly }) {
      let pool = bank.filter((q) => !topics || topics.includes(q.topic));
      if (mistakesOnly) pool = pool.filter((q) => Store.isMistake(q.id));
      return new Session('learn', weightedPick(pool, Math.min(count, pool.length)));
    }

    get current() { return this.items[this.index]; }
    get total() { return this.items.length; }

    go(i) { this.index = Math.max(0, Math.min(this.total - 1, i)); }

    answer(origIndex) {
      const it = this.current;
      if (this.finishedAt || (this.mode === 'learn' && it.checked)) return;
      const set = new Set(it.answer || []);
      if (set.has(origIndex)) set.delete(origIndex); else set.add(origIndex);
      it.answer = set.size ? [...set] : null;
    }

    static isRight(q, ans) { return isRight(q, ans); }
    static correctSet(q) { return correctSet(q); }

    check() {
      const it = this.current;
      if (it.checked) return;
      it.checked = true;
      Store.record(it.q.id, isRight(it.q, it.answer) ? 'right' : 'wrong');
      Store.save();
    }

    remaining() {
      if (!this.duration) return Infinity;
      const left = this.duration - Math.floor((Date.now() - this.startedAt) / 1000);
      return Math.max(0, left);
    }

    answeredCount() { return this.items.filter((i) => i.answer != null).length; }

    finish() {
      if (this.finishedAt) return this.result;
      this.finishedAt = Date.now();
      let right = 0, wrong = 0, blank = 0;
      const topics = {};
      for (const it of this.items) {
        const ok = isRight(it.q, it.answer);
        if (it.answer == null) blank++; else if (ok) right++; else wrong++;
        if (this.mode === 'exam' || !it.checked) Store.record(it.q.id, ok ? 'right' : 'wrong');
        const tp = topics[it.q.topic] || (topics[it.q.topic] = [0, 0]);
        tp[1]++; if (ok) tp[0]++;
      }
      const total = this.total;
      const mistakes = total - right;
      const pass = total > 0 && right / total >= Config.exam.passRatio;
      const used = Math.round((this.finishedAt - this.startedAt) / 1000);
      this.result = { right, wrong, blank, total, mistakes, pass, used, topics };
      if (this.mode === 'exam') {
        Store.addExam({ d: this.finishedAt, right, total, pass, used, topics });
      } else Store.save();
      return this.result;
    }
  }

  return Session;
});
