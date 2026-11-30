KET.define('Store', ['Config'], (Config) => {
  class Store {
    constructor(key) {
      this.key = key;
      this.data = this.load();
    }

    blank() {
      return { v: 1, lang: Config.defaultLang, q: {}, exams: [], checklist: {} };
    }

    load() {
      try {
        const raw = localStorage.getItem(this.key);
        if (!raw) return this.blank();
        const d = JSON.parse(raw);
        if (!d || d.v !== 1 || typeof d.q !== 'object' || !Array.isArray(d.exams)) return this.blank();
        return Object.assign(this.blank(), d);
      } catch (e) {
        return this.blank();
      }
    }

    save() {
      try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) { /* storage unavailable */ }
    }

    get lang() { return this.data.lang; }
    set lang(l) { this.data.lang = l; this.save(); }

    record(id, result) {
      const r = this.data.q[id] || { s: 0, r: 0, w: 0, streak: 0, t: 0 };
      r.s++;
      r.t = Date.now();
      if (result === 'right') { r.r++; r.streak++; } else { r.w++; r.streak = 0; }
      this.data.q[id] = r;
    }

    qStat(id) { return this.data.q[id]; }

    isMistake(id) {
      const r = this.data.q[id];
      return !!r && r.w > 0 && r.streak < 2;
    }

    addExam(entry) {
      this.data.exams.push(entry);
      if (this.data.exams.length > 200) this.data.exams.splice(0, this.data.exams.length - 200);
      this.save();
    }

    setCheck(k, v) { this.data.checklist[k] = !!v; this.save(); }

    reset() {
      const lang = this.data.lang;
      this.data = this.blank();
      this.data.lang = lang;
      this.save();
    }
  }

  return new Store(Config.storageKey);
});
