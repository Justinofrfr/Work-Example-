KET.define('Fx', [], () => {
  const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function confetti(duration = 2600) {
    if (reduce()) return;
    const c = document.createElement('canvas');
    c.className = 'fx-canvas';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; };
    resize();
    const colors = ['#ffcf33', '#2fd27a', '#4ea1ff', '#ff5a4f', '#ffffff', '#b38bff'];
    const parts = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 220,
      y: innerHeight * 0.38,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 15 - 5,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      s: 5 + Math.random() * 7,
      c: colors[(Math.random() * colors.length) | 0]
    }));
    const t0 = performance.now();
    const tick = (now) => {
      const t = now - t0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of parts) {
        p.vy += 0.38; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - t / duration);
        ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      }
      if (t < duration) requestAnimationFrame(tick); else c.remove();
    };
    requestAnimationFrame(tick);
  }

  function ripple(el, ev) {
    if (reduce() || !el) return;
    const r = el.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'ripple';
    const size = Math.max(r.width, r.height);
    s.style.width = s.style.height = size + 'px';
    s.style.left = ((ev && ev.clientX ? ev.clientX - r.left : r.width / 2) - size / 2) + 'px';
    s.style.top = ((ev && ev.clientY ? ev.clientY - r.top : r.height / 2) - size / 2) + 'px';
    el.appendChild(s);
    setTimeout(() => s.remove(), 600);
  }

  function countUp(el, to, ms = 900, suffix = '') {
    if (!el) return;
    if (reduce()) { el.textContent = to + suffix; return; }
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  return Object.freeze({ confetti, ripple, countUp });
});
