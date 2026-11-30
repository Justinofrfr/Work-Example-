KET.define('Scene', ['Signs', 'Vehicles', 'Config', 'Illus'], (Signs, Vehicles, Config, Illus) => {
  const W = 600, H = 400, CX = 300, CY = 200, R = 48, LANE = 24;
  const ARM_ANGLE = Object.freeze({ S: 0, W: 90, N: 180, E: 270 });
  const RING_R = 84, RING_OUT = 122, ISLAND = 48;

  const rad = (d) => (d * Math.PI) / 180;
  const rot = (x, y, a, cx = CX, cy = CY) => {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a));
    const dx = x - cx, dy = y - cy;
    return [cx + dx * c - dy * s, cy + dx * s + dy * c];
  };
  const f = (n) => Math.round(n * 10) / 10;

  const segsToPath = (segs, a) => segs.map((sg) => {
    const [cmd, ...p] = sg;
    if (cmd === 'A') {
      const [rx, ry, xr, la, sw, x, y] = p;
      const [X, Y] = rot(x, y, a);
      return `A${rx},${ry} ${xr} ${la} ${sw} ${f(X)},${f(Y)}`;
    }
    const out = [];
    for (let i = 0; i < p.length; i += 2) {
      const [X, Y] = rot(p[i], p[i + 1], a);
      out.push(`${f(X)},${f(Y)}`);
    }
    return cmd + out.join(' ');
  }).join(' ');

  const DEFS = `<defs>
    <pattern id="grassTex" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#5f9e4a"/><circle cx="7" cy="9" r="1.4" fill="#6fae58"/><circle cx="28" cy="22" r="1.2" fill="#558f41"/><circle cx="17" cy="33" r="1.6" fill="#6aa953"/><circle cx="35" cy="5" r="1" fill="#4f8a3c"/></pattern>
    <pattern id="asphaltTex" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#4a4f57"/><circle cx="4" cy="6" r=".7" fill="#59606a"/><circle cx="19" cy="14" r=".6" fill="#3f444b"/><circle cx="25" cy="26" r=".7" fill="#565c66"/><circle cx="11" cy="23" r=".5" fill="#5d636d"/></pattern>
    <pattern id="gravelTex" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#a68a64"/><circle cx="5" cy="5" r="1.3" fill="#8d7352"/><circle cx="16" cy="11" r="1.1" fill="#bba07a"/><circle cx="9" cy="19" r="1.4" fill="#937855"/><circle cx="21" cy="21" r=".9" fill="#7c6446"/></pattern>
    <pattern id="paveTex" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#c9ccd1"/><path d="M0,8 H16 M8,0 V8 M0,16 H16 M4,8 V16 M12,8 V16" stroke="#b5b9bf" stroke-width=".8"/></pattern>
    <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="none"/><rect width="4" height="10" fill="#f4f4f4"/></pattern>
    <radialGradient id="beaconGlow"><stop offset="0" stop-color="#3d7bff" stop-opacity=".55"/><stop offset="1" stop-color="#3d7bff" stop-opacity="0"/></radialGradient>
    <radialGradient id="beaconGlowO"><stop offset="0" stop-color="#ffb300" stop-opacity=".6"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
    <linearGradient id="beamGrad" x1="0" x2="1"><stop offset="0" stop-color="#fff6c0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c0" stop-opacity="0"/></linearGradient>
    <radialGradient id="lampGlowR"><stop offset="0" stop-color="#ff3b3b" stop-opacity=".8"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></radialGradient>
    <radialGradient id="lampGlowY"><stop offset="0" stop-color="#ffc21a" stop-opacity=".8"/><stop offset="1" stop-color="#ffc21a" stop-opacity="0"/></radialGradient>
    <radialGradient id="lampGlowG"><stop offset="0" stop-color="#22e06b" stop-opacity=".8"/><stop offset="1" stop-color="#22e06b" stop-opacity="0"/></radialGradient>
    <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb3ff"/><stop offset="1" stop-color="#d7ecff"/></linearGradient>
    <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b1c"/><stop offset="1" stop-color="#1d2b4a"/></linearGradient>
    <linearGradient id="fogGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eef2" stop-opacity=".95"/><stop offset=".6" stop-color="#e9eef2" stop-opacity=".75"/><stop offset="1" stop-color="#e9eef2" stop-opacity=".35"/></linearGradient>
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>
    <marker id="arrHead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="context-stroke"/></marker>
  </defs>`;

  /* ---------- traffic lights ---------- */
  function lamp(cx, cy, color, on, cls = '') {
    const off = { r: '#3a1414', y: '#3a2f10', g: '#0f2e1a' }[color];
    const onc = { r: '#ff3030', y: '#ffc21a', g: '#1fe068' }[color];
    const glow = { r: 'lampGlowR', y: 'lampGlowY', g: 'lampGlowG' }[color];
    return on
      ? `<g class="${cls}"><circle cx="${cx}" cy="${cy}" r="13" fill="url(#${glow})"/><circle cx="${cx}" cy="${cy}" r="5.2" fill="${onc}"/><circle cx="${cx - 1.5}" cy="${cy - 1.6}" r="1.6" fill="#fff" opacity=".7"/></g>`
      : `<circle cx="${cx}" cy="${cy}" r="5.2" fill="${off}"/>`;
  }

  function trafficLight(x, y, L, scale = 1) {
    const st = L.state || 'red';
    const r = st === 'red' || st === 'redyellow';
    const yl = st === 'yellow' || st === 'redyellow' || st === 'flash';
    const g = st === 'green' || st === 'greenflash';
    const cls = st === 'flash' ? 'blink' : st === 'greenflash' ? 'blink' : '';
    let extra = '';
    const arrowSide = L.arrow || L.arrowOff;
    if (arrowSide) {
      const on = !!L.arrow;
      const sx = arrowSide === 'L' ? -16 : 16;
      const rotA = arrowSide === 'L' ? 180 : 0;
      extra = `<rect x="${sx - 8}" y="16" width="16" height="16" rx="3" fill="#1b1d21" stroke="#000" stroke-width=".6"/>` +
        (on ? `<circle cx="${sx}" cy="24" r="12" fill="url(#lampGlowG)"/>` : '') +
        `<path transform="translate(${sx},24) rotate(${rotA})" d="M-5,1.6 L1,1.6 L1,4.5 L5.5,0 L1,-4.5 L1,-1.6 L-5,-1.6 Z" fill="${on ? '#1fe068' : '#123320'}"/>`;
    }
    const plate = L.plate ? `<g transform="translate(${L.plate === 'greenArrow' ? 22 : 0},30) scale(.42)">${Signs.svg(L.plate)}</g>` : '';
    return `<g class="tlight" data-hl="light:${L.arm || ''}" transform="translate(${f(x)},${f(y)}) scale(${scale})">` +
      `<rect x="-1.5" y="10" width="3" height="40" fill="#555"/>` +
      `<rect x="-9" y="-26" width="18" height="52" rx="5" fill="#1b1d21" stroke="#000" stroke-width=".6"/>` +
      `<path d="M-9,-22 L-13,-24 L-13,-14 L-9,-12 Z M-9,-5 L-13,-7 L-13,3 L-9,5 Z M-9,12 L-13,10 L-13,20 L-9,22 Z M9,-22 L13,-24 L13,-14 L9,-12 Z M9,-5 L13,-7 L13,3 L9,5 Z M9,12 L13,10 L13,20 L9,22 Z" fill="#111"/>` +
      lamp(0, -16, 'r', r) + lamp(0, 0, 'y', yl, cls) + lamp(0, 16, 'g', g, cls) + extra + plate + `</g>`;
  }

  /* ---------- sign posts ---------- */
  function signPost(x, y, list, key, size = 30) {
    const items = list.map((s, i) => {
      const isPlate = String(s).startsWith('plate');
      const h = isPlate ? size * 0.42 : size;
      return { s, h, isPlate };
    });
    let total = items.reduce((a, b) => a + b.h + 2, 0);
    let cy = y - total;
    let out = `<g class="signpost" data-hl="sign:${key}"><rect x="${f(x - 1.3)}" y="${f(cy)}" width="2.6" height="${f(total + 14)}" fill="#8b9199"/>`;
    for (const it of items) {
      out += `<g transform="translate(${f(x)},${f(cy + it.h / 2)})">${Signs.svg(it.s, size)}</g>`;
      cy += it.h + 2;
    }
    return out + `<ellipse cx="${f(x)}" cy="${f(y + 14)}" rx="5" ry="2" fill="rgba(0,0,0,.25)"/></g>`;
  }

  /* ---------- vehicles placement ---------- */
  const armStart = (v) => [CX + LANE + (v.dx || 0), CY + (v.d == null ? 88 : v.d)];

  function maneuverSegs(v, full) {
    const [x0, y0] = armStart(v);
    const far = full ? 420 : 0;
    const lx = CX + LANE + (v.dx || 0);
    switch (v.to) {
      case 'S': return [['M', x0, y0], ['L', lx, full ? CY - far : CY - 70]];
      case 'R': return [['M', x0, y0], ['L', lx, CY + 56], ['Q', lx, CY + LANE, CX + 58, CY + LANE], ['L', full ? CX + far : CX + 100, CY + LANE]];
      case 'L': return [['M', x0, y0], ['L', lx, CY + 40], ['Q', lx, CY - LANE, CX - 40, CY - LANE], ['L', full ? CX - far : CX - 100, CY - LANE]];
      case 'U': return [['M', x0, y0], ['L', lx, CY - 6], ['Q', lx, CY - 40, CX, CY - 40], ['Q', CX - LANE, CY - 40, CX - LANE, CY - 6], ['L', CX - LANE, full ? CY + far : CY + 70]];
      default: return null;
    }
  }

  function ringAngleOfEntry(arm) { return 73 + ARM_ANGLE[arm]; }
  function ringAngleOfExit(arm) { return 107 + ARM_ANGLE[arm]; }
  const norm = (a) => ((a % 360) + 360) % 360;

  function ringPath(startPt, fromAng, exitArm, full, prefix) {
    const toAng = ringAngleOfExit(exitArm);
    let delta = norm(fromAng - toAng);
    if (delta < 8) delta += 360;
    const large = delta > 180 ? 1 : 0;
    const ex = CX + Math.cos(rad(toAng)) * RING_R;
    const ey = CY + Math.sin(rad(toAng)) * RING_R;
    const [ox, oy] = rot(CX - LANE, CY + RING_OUT + (full ? 320 : 40), ARM_ANGLE[exitArm]);
    return `${prefix} A${RING_R},${RING_R} 0 ${large} 0 ${f(ex)},${f(ey)} L${f(ox)},${f(oy)}`;
  }

  function vehiclePath(v, scene, full) {
    if (v.path) return v.path;
    if (scene.type === 'round') {
      if (!v.to) return null;
      if (v.ring != null) {
        const sx = CX + Math.cos(rad(v.ring)) * RING_R, sy = CY + Math.sin(rad(v.ring)) * RING_R;
        return ringPath([sx, sy], v.ring, v.to, full, `M${f(sx)},${f(sy)}`);
      }
      const a = ARM_ANGLE[v.arm];
      const [sx, sy] = rot(CX + LANE, CY + (v.d == null ? 160 : v.d), a);
      const ea = ringAngleOfEntry(v.arm);
      const [ex, ey] = [CX + Math.cos(rad(ea)) * RING_R, CY + Math.sin(rad(ea)) * RING_R];
      return ringPath([ex, ey], ea, v.to, full, `M${f(sx)},${f(sy)} L${f(ex)},${f(ey)}`);
    }
    if (scene.type === 'road' || scene.type === 'rail') return roadPath(v, scene, full);
    if (!v.arm || !v.to || v.to === 'stop') return null;
    const segs = maneuverSegs(v, full);
    return segs ? segsToPath(segs, ARM_ANGLE[v.arm]) : null;
  }

  function placeStatic(v, scene) {
    if (v.at) return { x: v.at[0], y: v.at[1], h: v.rot || 0 };
    if (scene.type === 'road' || scene.type === 'rail') return roadPlace(v, scene);
    if (scene.type === 'round' && v.ring != null) {
      return { x: CX + Math.cos(rad(v.ring)) * RING_R, y: CY + Math.sin(rad(v.ring)) * RING_R, h: v.ring - 90 };
    }
    const a = ARM_ANGLE[v.arm || 'S'];
    const d = v.d == null ? (scene.type === 'round' ? 160 : 88) : v.d;
    const [x, y] = rot(CX + LANE + (v.dx || 0), CY + d, a);
    return { x, y, h: -90 + a };
  }

  function label(x, y, text, you) {
    return `<g class="vlabel" transform="translate(${f(x)},${f(y)})"><circle r="10" fill="${you ? '#e0312b' : '#fff'}" stroke="#111" stroke-width="1.4"/><text y="4.2" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="12" fill="${you ? '#fff' : '#111'}">${text}</text></g>`;
  }

  /* ---------- road (straight) scene ---------- */
  function roadGeom(scene) {
    const lanes = scene.lanes || [1, 1];
    const nE = lanes[0], nW = lanes[1];
    const lw = 44;
    const top = CY - nW * lw, bottom = CY + nE * lw;
    return { nE, nW, lw, top, bottom };
  }
  function laneY(scene, dir, lane) {
    const g = roadGeom(scene);
    if (dir === 'W') return CY - g.lw / 2 - g.lw * (g.nW - 1 - (lane || 0));
    return CY + g.lw / 2 + g.lw * (g.nE - 1 - (lane || 0));
  }
  function roadPlace(v, scene) {
    const dir = v.dir || 'E';
    const y = v.y != null ? v.y : laneY(scene, dir, v.lane);
    return { x: v.x, y, h: dir === 'W' ? 180 : 0 };
  }
  function roadPath(v, scene, full) {
    const dir = v.dir || 'E';
    const s = dir === 'W' ? -1 : 1;
    const { x } = v;
    const y = v.y != null ? v.y : laneY(scene, dir, v.lane);
    const far = full ? 700 : 130;
    switch (v.to) {
      case 'S': return `M${x},${y} L${x + s * far},${y}`;
      case 'stop': return `M${x},${y} L${v.stopX},${y}`;
      case 'ov': {
        const oy = dir === 'W' ? laneY(scene, 'E', 0) : laneY(scene, 'W', 0);
        const len = v.ovLen || 170;
        return `M${x},${y} C${x + s * 50},${y} ${x + s * 40},${oy} ${x + s * 90},${oy} L${x + s * (90 + len)},${oy} C${x + s * (130 + len)},${oy} ${x + s * (120 + len)},${y} ${x + s * (170 + len)},${y} L${x + s * (far + len + 200)},${y}`;
      }
      case 'left': case 'right': {
        const delta = (v.to === 'left' ? 1 : -1);
        const ny = v.toY != null ? v.toY : laneY(scene, dir, (v.lane || 0) + delta);
        return `M${x},${y} C${x + s * 60},${y} ${x + s * 50},${ny} ${x + s * 120},${ny} L${x + s * (full ? 700 : 200)},${ny}`;
      }
      case 'turnR': return `M${x},${y} L${v.turnX - s * 30},${y} Q${v.turnX},${y} ${v.turnX},${y + s * 30} L${v.turnX},${y + s * 400}`;
      case 'turnL': {
        const oy2 = dir === 'W' ? laneY(scene, 'E', 0) : laneY(scene, 'W', 0);
        return `M${x},${y} L${v.turnX - s * 30},${y} Q${v.turnX + s * 10},${y} ${v.turnX + s * 10},${oy2} L${v.turnX + s * 10},${y - s * 400}`;
      }
      default: return null;
    }
  }

  function drawRoad(scene) {
    const g = roadGeom(scene);
    const surf = scene.gravel ? 'url(#gravelTex)' : 'url(#asphaltTex)';
    let s = `<rect width="${W}" height="${H}" fill="url(#grassTex)"/>`;
    if (scene.town !== false && !scene.gravel) {
      s += `<rect x="0" y="${g.top - 26}" width="${W}" height="26" fill="url(#paveTex)"/><rect x="0" y="${g.bottom}" width="${W}" height="26" fill="url(#paveTex)"/>`;
      s += `<rect x="0" y="${g.top - 2}" width="${W}" height="2" fill="#9aa0a8"/><rect x="0" y="${g.bottom}" width="${W}" height="2" fill="#9aa0a8"/>`;
    }
    s += `<rect x="0" y="${g.top}" width="${W}" height="${g.bottom - g.top}" fill="${surf}"/>`;
    if (!scene.gravel) {
      const center = scene.center || 'broken';
      const line = (y, kind, color = '#f4f4f4') => {
        if (kind === 'solid') return `<rect x="0" y="${y - 1.5}" width="${W}" height="3" fill="${color}"/>`;
        if (kind === 'broken') return `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${color}" stroke-width="3" stroke-dasharray="18 22"/>`;
        if (kind === 'approach') return `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${color}" stroke-width="3" stroke-dasharray="36 12"/>`;
        return '';
      };
      if (Array.isArray(center)) {
        for (const seg of center) {
          const clip = `<clipPath id="cl${seg.from}_${seg.to}"><rect x="${seg.from}" y="0" width="${seg.to - seg.from}" height="${H}"/></clipPath>`;
          s += clip + `<g clip-path="url(#cl${seg.from}_${seg.to})">${centerLine(seg.kind, line)}</g>`;
        }
      } else s += centerLine(center, line);
      for (let i = 1; i < g.nE; i++) s += line(CY + g.lw * i, scene.laneLine || 'broken');
      for (let i = 1; i < g.nW; i++) s += line(CY - g.lw * i, scene.laneLine || 'broken');
      if (scene.edge !== false) s += line(g.top + 4, 'solid', '#e8e8e8') + line(g.bottom - 4, 'solid', '#e8e8e8');
    }
    for (const it of scene.items || []) s += roadItem(it, scene, g);
    return s;
  }

  function centerLine(kind, line) {
    switch (kind) {
      case 'solid': return line(CY, 'solid');
      case 'double': return line(CY - 3.5, 'solid') + line(CY + 3.5, 'solid');
      case 'combo': return line(CY - 3.5, 'solid') + line(CY + 3.5, 'broken');
      case 'combo2': return line(CY - 3.5, 'broken') + line(CY + 3.5, 'solid');
      case 'approach': return line(CY, 'approach');
      case 'yellow': return line(CY, 'solid', '#f2c200');
      case 'none': return '';
      default: return line(CY, 'broken');
    }
  }

  function roadItem(it, scene, g) {
    const side = it.side || 'bottom';
    switch (it.type) {
      case 'zebra': {
        let z = '';
        for (let y = g.top + 4; y < g.bottom - 4; y += 12) z += `<rect x="${it.x - 16}" y="${y}" width="32" height="7" fill="#f4f4f4"/>`;
        return `<g data-hl="zebra">${z}</g>`;
      }
      case 'stopline': return `<rect x="${it.x}" y="${it.dir === 'W' ? g.top : CY}" width="5" height="${it.dir === 'W' ? CY - g.top : g.bottom - CY}" fill="#f4f4f4"/>`;
      case 'sign': {
        const y = side === 'top' ? g.top - 18 : g.bottom + 52;
        return signPost(it.x, y, it.s, it.key || ('r' + it.x), it.size || 34);
      }
      case 'light': return trafficLight(it.x, side === 'top' ? g.top - 40 : g.bottom + 40, it, 1.15);
      case 'busstop': {
        const y = side === 'top' ? g.top - 26 : g.bottom;
        return `<g data-hl="busstop"><rect x="${it.x - 40}" y="${y + (side === 'top' ? 0 : 6)}" width="80" height="18" rx="3" fill="#2a6dd3" opacity=".85"/><text x="${it.x}" y="${y + (side === 'top' ? 13 : 19)}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="10" fill="#fff">STOTELĖ</text></g>`;
      }
      case 'hatch': return `<rect x="${it.x}" y="${it.y != null ? it.y : CY - 14}" width="${it.w}" height="${it.h || 28}" fill="url(#hatch)" stroke="#f4f4f4" stroke-width="2"/>`;
      case 'yellowEdge': return `<rect x="${it.x}" y="${(side === 'top' ? g.top + 2 : g.bottom - 5)}" width="${it.w}" height="3" fill="#f2c200"/>`;
      case 'yellowBroken': return `<line x1="${it.x}" y1="${side === 'top' ? g.top + 3.5 : g.bottom - 3.5}" x2="${it.x + it.w}" y2="${side === 'top' ? g.top + 3.5 : g.bottom - 3.5}" stroke="#f2c200" stroke-width="3" stroke-dasharray="12 10"/>`;
      case 'zigzag': {
        const y = side === 'top' ? g.top + 10 : g.bottom - 10;
        let p = `M${it.x},${y}`;
        for (let x = it.x; x < it.x + it.w; x += 16) p += ` L${x + 8},${y + (side === 'top' ? 7 : -7)} L${x + 16},${y}`;
        return `<path d="${p}" stroke="#f2c200" stroke-width="2.6" fill="none"/>`;
      }
      case 'triangle': {
        const y = it.y || laneY(scene, 'E', 0);
        return `<g data-hl="triangle" transform="translate(${it.x},${y})"><path d="M0,-11 L10,7 L-10,7 Z" fill="#ff3b2f" stroke="#fff" stroke-width="1.5"/></g>`;
      }
      case 'dim': {
        const y = it.y || g.bottom + 16;
        return `<g class="dim"><line x1="${it.x1}" y1="${y}" x2="${it.x2}" y2="${y}" stroke="#fff" stroke-width="2" marker-start="url(#arrHead)" marker-end="url(#arrHead)" style="stroke:#fff"/><rect x="${(it.x1 + it.x2) / 2 - 30}" y="${y - 11}" width="60" height="20" rx="10" fill="#111" opacity=".85"/><text x="${(it.x1 + it.x2) / 2}" y="${y + 4}" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="12" fill="#fff">${it.text}</text></g>`;
      }
      case 'rail': {
        let r = `<g data-hl="rail"><rect x="${it.x - 34}" y="${g.top - 40}" width="68" height="${g.bottom - g.top + 80}" fill="#8d8270" opacity=".55"/>`;
        for (let y = g.top - 40; y < g.bottom + 40; y += 9) r += `<rect x="${it.x - 30}" y="${y}" width="60" height="4" fill="#6b4f33"/>`;
        r += `<rect x="${it.x - 16}" y="${g.top - 40}" width="3" height="${g.bottom - g.top + 80}" fill="#c8ccd2"/><rect x="${it.x + 13}" y="${g.top - 40}" width="3" height="${g.bottom - g.top + 80}" fill="#c8ccd2"/></g>`;
        if (it.barrier) {
          const down = it.barrier === 'down';
          const bx = it.x - 70;
          r += `<g data-hl="barrier"><rect x="${bx - 5}" y="${g.bottom + 6}" width="10" height="10" fill="#444"/>` +
            (down ? `<rect x="${bx - 3}" y="${CY}" width="6" height="${g.bottom - CY + 8}" fill="#fff" stroke="#d0202e" stroke-width="1"/><g fill="#d0202e">${[0, 1, 2].map((i) => `<rect x="${bx - 3}" y="${CY + 6 + i * 16}" width="6" height="8"/>`).join('')}</g>`
              : `<rect x="${bx - 3}" y="${g.bottom + 6}" width="6" height="40" fill="#fff" stroke="#d0202e" stroke-width="1" transform="rotate(70 ${bx} ${g.bottom + 10})"/>`) + `</g>`;
        }
        if (it.lights) {
          const lx = it.x - 90, ly = g.bottom + 40;
          const on = it.lights === 'flash';
          r += `<g data-hl="raillights" transform="translate(${lx},${ly})"><rect x="-1.5" y="0" width="3" height="30" fill="#555"/><rect x="-22" y="-12" width="44" height="18" rx="9" fill="#111"/>` +
            (on ? `<g class="alt-a"><circle cx="-11" cy="-3" r="12" fill="url(#lampGlowR)"/><circle cx="-11" cy="-3" r="5.5" fill="#ff3030"/></g><g class="alt-b"><circle cx="11" cy="-3" r="12" fill="url(#lampGlowR)"/><circle cx="11" cy="-3" r="5.5" fill="#ff3030"/></g>`
              : it.lights === 'white' ? `<circle cx="-11" cy="-3" r="5.5" fill="#3a1414"/><circle cx="11" cy="-3" r="5.5" fill="#3a1414"/><g class="blink"><circle cx="0" cy="14" r="10" fill="rgba(255,255,255,.6)"/><circle cx="0" cy="14" r="4.5" fill="#fff"/></g>`
                : `<circle cx="-11" cy="-3" r="5.5" fill="#3a1414"/><circle cx="11" cy="-3" r="5.5" fill="#3a1414"/>`) +
            `<g transform="translate(0,-28) scale(.5)">${Signs.svg('railCross')}</g></g>`;
        }
        if (it.train) r += `<g class="${it.train === 'moving' ? 'train-move' : ''}" transform="translate(${it.x},${it.trainY || g.top - 120}) rotate(90)">${Vehicles.draw({ kind: 'train' })}</g>`;
        return r;
      }
      case 'side': {
        return `<rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" fill="${it.fill || '#c9ccd1'}" rx="${it.rx || 0}"/>`;
      }
      case 'text': return `<g><rect x="${it.x - (it.w || 70) / 2}" y="${it.y - 13}" width="${it.w || 70}" height="22" rx="11" fill="#111" opacity=".82"/><text x="${it.x}" y="${it.y + 2.5}" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="11.5" fill="#fff">${it.text}</text></g>`;
      default: return '';
    }
  }

  /* ---------- intersection ---------- */
  function drawIntersection(scene) {
    const missing = new Set(scene.type === 't' ? [scene.missing || 'N'] : []);
    const arms = ['S', 'W', 'N', 'E'].filter((a) => !missing.has(a));
    const gravel = new Set(scene.gravel || []);
    let s = `<rect width="${W}" height="${H}" fill="url(#grassTex)"/>`;
    const armRect = (a, half, fill) => {
      const len = 420;
      const pts = [[CX - half, CY], [CX + half, CY], [CX + half, CY + len], [CX - half, CY + len]].map(([x, y]) => rot(x, y, ARM_ANGLE[a]));
      return `<polygon points="${pts.map((p) => p.map(f).join(',')).join(' ')}" fill="${fill}"/>`;
    };
    if (scene.walk !== false) for (const a of arms) if (!gravel.has(a)) s += armRect(a, R + 16, 'url(#paveTex)');
    s += `<rect x="${CX - R - (scene.walk !== false ? 16 : 0)}" y="${CY - R - (scene.walk !== false ? 16 : 0)}" width="${2 * R + (scene.walk !== false ? 32 : 0)}" height="${2 * R + (scene.walk !== false ? 32 : 0)}" fill="url(#paveTex)"/>`;
    for (const a of arms) s += armRect(a, R, gravel.has(a) ? 'url(#gravelTex)' : 'url(#asphaltTex)');
    s += `<rect x="${CX - R}" y="${CY - R}" width="${2 * R}" height="${2 * R}" fill="url(#asphaltTex)"/>`;
    if (missing.size) {
      const m = [...missing][0];
      const [x1, y1] = rot(CX - R - 16, CY - R - 16, ARM_ANGLE[m] - 180);
      const [x2, y2] = rot(CX + R + 16, CY - R, ARM_ANGLE[m] - 180);
      s += `<rect x="${Math.min(x1, x2)}" y="${Math.min(y1, y2)}" width="${Math.abs(x2 - x1)}" height="${Math.abs(y2 - y1)}" fill="url(#paveTex)"/>`;
    }
    for (const a of ['NE', 'NW', 'SE', 'SW']) {
      const [vy, hx] = [a[0], a[1]];
      if (missing.has(vy) && missing.has(hx)) continue;
      const sx = hx === 'E' ? 1 : -1, sy = vy === 'S' ? 1 : -1;
      if (missing.has(vy) || missing.has(hx)) continue;
      const x0 = CX + sx * R, y0 = CY + sy * R;
      s += `<path d="M${x0},${y0 + sy * 16} Q${x0},${y0} ${x0 + sx * 16},${y0} L${x0},${y0} Z" fill="url(#asphaltTex)"/>`;
    }
    const signArms = {};
    for (const sg of scene.signs || []) signArms[sg.arm] = sg.s;
    const lightArms = {};
    for (const lt of scene.lights || []) lightArms[lt.arm] = lt;
    for (const a of arms) {
      if (gravel.has(a)) continue;
      const ang = ARM_ANGLE[a];
      let g = `<g transform="rotate(${ang} ${CX} ${CY})">`;
      const startY = CY + R + 8;
      const ownSigns = signArms[a] || [];
      const hasStop = ownSigns.includes('stop') || lightArms[a];
      const hasGive = ownSigns.includes('giveway');
      const zebra = (scene.zebra || []).includes(a);
      const zOff = zebra ? 30 : 0;
      if (zebra) for (let x = CX - R + 4; x < CX + R - 4; x += 12) g += `<rect x="${x}" y="${CY + R + 6}" width="7" height="24" fill="#f4f4f4"/>`;
      const solidLen = hasStop || hasGive ? 50 : 0;
      if (solidLen) g += `<rect x="${CX - 1.5}" y="${startY + zOff}" width="3" height="${solidLen}" fill="#f4f4f4"/>`;
      g += `<line x1="${CX}" y1="${startY + zOff + solidLen + 10}" x2="${CX}" y2="${CY + 420}" stroke="#f4f4f4" stroke-width="3" stroke-dasharray="18 22"/>`;
      if (hasStop) g += `<rect x="${CX + 2}" y="${startY + zOff + 4}" width="${R - 2}" height="5" fill="#f4f4f4"/>`;
      else if (hasGive) for (let x = CX + 4; x < CX + R - 4; x += 10) g += `<path d="M${x},${startY + zOff + 2} L${x + 8},${startY + zOff + 2} L${x + 4},${startY + zOff + 12} Z" fill="#f4f4f4"/>`;
      g += '</g>';
      s += g;
    }
    return s;
  }

  function drawRoundabout(scene) {
    const arms = scene.arms || ['S', 'W', 'N', 'E'];
    let s = `<rect width="${W}" height="${H}" fill="url(#grassTex)"/>`;
    for (const a of arms) {
      const pts = [[CX - R - 14, CY], [CX + R + 14, CY], [CX + R + 14, CY + 420], [CX - R - 14, CY + 420]].map(([x, y]) => rot(x, y, ARM_ANGLE[a]));
      s += `<polygon points="${pts.map((p) => p.map(f).join(',')).join(' ')}" fill="url(#paveTex)"/>`;
    }
    s += `<circle cx="${CX}" cy="${CY}" r="${RING_OUT + 14}" fill="url(#paveTex)"/>`;
    for (const a of arms) {
      const pts = [[CX - R, CY], [CX + R, CY], [CX + R, CY + 420], [CX - R, CY + 420]].map(([x, y]) => rot(x, y, ARM_ANGLE[a]));
      s += `<polygon points="${pts.map((p) => p.map(f).join(',')).join(' ')}" fill="url(#asphaltTex)"/>`;
    }
    s += `<circle cx="${CX}" cy="${CY}" r="${RING_OUT}" fill="url(#asphaltTex)"/>`;
    const signArms = {};
    for (const sg of scene.signs || []) signArms[sg.arm] = sg.s;
    for (const a of arms) {
      const own = signArms[a] || [];
      let g = `<g transform="rotate(${ARM_ANGLE[a]} ${CX} ${CY})">`;
      g += `<path d="M${CX - 10},${CY + RING_OUT + 6} L${CX + 10},${CY + RING_OUT + 6} L${CX + 6},${CY + RING_OUT + 50} L${CX - 6},${CY + RING_OUT + 50} Z" fill="#cfd3d8" stroke="#f4f4f4" stroke-width="1.5"/>`;
      g += `<line x1="${CX}" y1="${CY + RING_OUT + 60}" x2="${CX}" y2="${CY + 420}" stroke="#f4f4f4" stroke-width="3" stroke-dasharray="18 22"/>`;
      if (own.includes('giveway')) for (let x = CX + 12; x < CX + R - 4; x += 10) g += `<path d="M${x},${CY + RING_OUT + 4} L${x + 8},${CY + RING_OUT + 4} L${x + 4},${CY + RING_OUT + 14} Z" fill="#f4f4f4"/>`;
      if (own.includes('stop')) g += `<rect x="${CX + 12}" y="${CY + RING_OUT + 4}" width="${R - 14}" height="5" fill="#f4f4f4"/>`;
      g += '</g>';
      s += g;
    }
    s += `<circle cx="${CX}" cy="${CY}" r="${ISLAND + 6}" fill="#d9dce0"/><circle cx="${CX}" cy="${CY}" r="${ISLAND}" fill="url(#grassTex)" stroke="#e9ecef" stroke-width="3"/>`;
    s += `<g transform="translate(${CX},${CY})"><circle r="20" fill="#3f7f34"/><circle cx="-6" cy="-5" r="10" fill="#4f9440"/><circle cx="7" cy="4" r="9" fill="#468b38"/><circle cx="2" cy="-9" r="7" fill="#5aa64b"/></g>`;
    return s;
  }

  function armDecor(scene) {
    let s = '';
    const round = scene.type === 'round';
    for (const sg of scene.signs || []) {
      const off = round ? [CX + R + 34, CY + RING_OUT + 70] : [CX + R + 30, CY + R + 70];
      const [x, y] = rot(off[0], off[1] + (sg.dy || 0), ARM_ANGLE[sg.arm]);
      s += signPost(x, y, sg.s, sg.arm, sg.size || 42);
    }
    for (const lt of scene.lights || []) {
      const [x, y] = rot(CX + R + 22, CY + R + 18, ARM_ANGLE[lt.arm]);
      s += trafficLight(x, y, lt, 1.15);
    }
    return s;
  }

  /* ---------- controller (top-down officer) ---------- */
  function officer(c) {
    const face = ARM_ANGLE[c.face || 'S'];
    const pose = c.pose || 'side';
    let arms = '';
    if (pose === 'side' || pose === 'down') {
      const len = pose === 'side' ? 30 : 10;
      arms = `<rect x="${-len - 9}" y="-4" width="${len}" height="8" rx="4" fill="#26324a"/><rect x="9" y="-4" width="${len}" height="8" rx="4" fill="#26324a"/>` +
        `<circle cx="${-len - 9}" cy="0" r="4.6" fill="#fff"/><circle cx="${len + 9}" cy="0" r="4.6" fill="#fff"/>`;
    } else if (pose === 'forward') {
      arms = `<rect x="8" y="-4" width="6" height="8" rx="3" fill="#26324a"/><rect x="-18" y="4" width="8" height="30" rx="4" fill="#26324a"/><circle cx="-14" cy="36" r="4.6" fill="#fff"/><rect x="-16" y="34" width="4" height="16" rx="2" fill="#f4f4f4" stroke="#111" stroke-width=".6"/><rect x="-16" y="40" width="4" height="4" fill="#111"/>`;
    } else if (pose === 'up') {
      arms = `<rect x="8" y="-4" width="6" height="8" rx="3" fill="#26324a"/><circle cx="-12" cy="0" r="7.5" fill="#26324a"/><circle cx="-12" cy="0" r="4.6" fill="#fff" stroke="#26324a" stroke-width="1"/><rect x="-13.5" y="-12" width="3" height="10" fill="#f4f4f4" stroke="#111" stroke-width=".5"/>`;
    }
    return `<g data-hl="controller" transform="translate(${CX},${CY}) rotate(${face}) scale(1.55)">` +
      `<circle r="34" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.5)" stroke-dasharray="4 4"/>` +
      `<ellipse cx="2" cy="3" rx="16" ry="10" fill="rgba(0,0,0,.3)"/>` +
      `<ellipse rx="14" ry="9" fill="#2e3c5c"/>` + arms +
      `<rect x="-8" y="2" width="16" height="5" rx="2" fill="#c8f03c" opacity=".95"/>` +
      `<circle r="7.5" fill="#f4f6f8" stroke="#1d2a44" stroke-width="1.4"/><circle r="3.5" fill="#1d2a44"/>` +
      `<path d="M-6,6 L6,6 L0,13 Z" fill="#1d2a44"/>` +
            `</g>`;
  }

  /* ---------- driver view (perspective) ---------- */
  function drawView(scene) {
    const night = scene.weather === 'night';
    const hy = 165;
    let s = `<rect width="${W}" height="${hy + 2}" fill="url(#${night ? 'skyNight' : 'skyDay'})"/>`;
    if (!night) s += `<g fill="#fff" opacity=".85"><ellipse cx="110" cy="50" rx="34" ry="11"/><ellipse cx="135" cy="44" rx="22" ry="10"/><ellipse cx="460" cy="70" rx="40" ry="10"/><ellipse cx="490" cy="63" rx="20" ry="9"/></g>`;
    else s += `<circle cx="520" cy="45" r="14" fill="#f3f0d6"/><g fill="#fff">${Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 53) % 120}" r="${i % 3 ? .8 : 1.2}"/>`).join('')}</g>`;
    s += `<rect y="${hy}" width="${W}" height="${H - hy}" fill="${night ? '#14321b' : '#5f9e4a'}"/>`;
    const tree = (x, sc) => `<g transform="translate(${x},${hy}) scale(${sc})"><rect x="-2" y="-22" width="4" height="22" fill="#5a3d22"/><circle cy="-30" r="14" fill="${night ? '#0f2a16' : '#3c7d32'}"/><circle cx="-7" cy="-24" r="10" fill="${night ? '#12301a' : '#469238'}"/><circle cx="8" cy="-25" r="10" fill="${night ? '#0e2614' : '#357029'}"/></g>`;
    for (const [x, sc] of [[40, 1.2], [90, .8], [150, .55], [205, .4], [395, .4], [450, .55], [510, .85], [565, 1.2]]) s += tree(x, sc);
    const vx = 300, roadTop = 40, roadBot = 560;
    const surf = scene.gravel ? '#a68a64' : (night ? '#25292f' : '#4a4f57');
    s += `<polygon points="${vx - roadTop / 2},${hy} ${vx + roadTop / 2},${hy} ${vx + roadBot / 2},${H} ${vx - roadBot / 2},${H}" fill="${surf}"/>`;
    if (!scene.gravel) {
      const center = scene.center || 'broken';
      if (center === 'broken') for (let i = 0; i < 9; i++) {
        const t0 = Math.pow(i / 9, 1.8), t1 = Math.pow((i + .5) / 9, 1.8);
        const y0 = hy + (H - hy) * t0, y1 = hy + (H - hy) * t1;
        const w0 = 1 + 4 * t0, w1 = 1 + 4 * t1;
        s += `<polygon points="${vx - w0 / 2},${y0} ${vx + w0 / 2},${y0} ${vx + w1 / 2},${y1} ${vx - w1 / 2},${y1}" fill="#f1f1f1"/>`;
      }
      else if (center === 'solid') s += `<polygon points="${vx - .6},${hy} ${vx + .6},${hy} ${vx + 3},${H} ${vx - 3},${H}" fill="#f1f1f1"/>`;
      else if (center === 'double') s += `<polygon points="${vx - 2},${hy} ${vx - 1},${hy} ${vx - 5},${H} ${vx - 10},${H}" fill="#f1f1f1"/><polygon points="${vx + 1},${hy} ${vx + 2},${hy} ${vx + 10},${H} ${vx + 5},${H}" fill="#f1f1f1"/>`;
      s += `<polygon points="${vx - roadTop / 2 + 2},${hy} ${vx - roadTop / 2 + 3},${hy} ${vx - roadBot / 2 + 16},${H} ${vx - roadBot / 2 + 10},${H}" fill="#e6e6e6"/>`;
      s += `<polygon points="${vx + roadTop / 2 - 3},${hy} ${vx + roadTop / 2 - 2},${hy} ${vx + roadBot / 2 - 10},${H} ${vx + roadBot / 2 - 16},${H}" fill="#e6e6e6"/>`;
    }
    for (const o of scene.objects || []) {
      const t = o.t == null ? 0.4 : o.t;
      const y = hy + (H - hy) * t;
      const half = (roadTop + (roadBot - roadTop) * t) / 2;
      const laneX = o.lane === 'oncoming' ? vx - half / 2 : vx + half / 2;
      const sc = 0.25 + 1.6 * t;
      s += `<g transform="translate(${laneX},${y}) scale(${sc})">${rearCar(o, o.lane === 'oncoming', night)}</g>`;
    }
    for (const sg of scene.signs || []) {
      const t = sg.t == null ? 0.35 : sg.t;
      const y = hy + (H - hy) * t;
      const half = (roadTop + (roadBot - roadTop) * t) / 2;
      const x = sg.side === 'left' ? vx - half - 30 * (0.4 + t) : vx + half + 30 * (0.4 + t);
      const size = sg.size || 24 + 90 * t;
      s += signPost(x, y, sg.s, sg.key || sg.side || 'right', size);
    }
    if (scene.light) {
      const L = scene.light;
      const t = L.t == null ? 0.25 : L.t;
      const y = hy + (H - hy) * t - 40;
      s += `<rect x="${vx + 120}" y="${y - 60}" width="4" height="${hy + (H - hy) * t - y + 60}" fill="#6b7078"/><rect x="${vx + 20}" y="${y - 60}" width="104" height="4" fill="#6b7078"/>`;
      s += trafficLight(vx + 40, y - 30, L, 1.5);
    }
    if (scene.weather === 'fog') s += `<rect width="${W}" height="${H}" fill="url(#fogGrad)"/>`;
    if (scene.weather === 'rain') s += rainLayer();
    if (scene.weather === 'snow') s += snowLayer();
    if (night && scene.beams !== false) s += `<polygon points="120,${H} 480,${H} ${vx + 50},${hy + 25} ${vx - 50},${hy + 25}" fill="url(#beamGrad)" opacity=".25"/>`;
    s += `<path d="M0,${H} L0,${H - 26} Q300,${H - 58} 600,${H - 26} L600,${H} Z" fill="${night ? '#0c0d10' : '#1c1f24'}"/><path d="M60,${H - 32} Q300,${H - 60} 540,${H - 32}" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none"/>`;
    return s;
  }

  function rearCar(o, front, night) {
    const c = Vehicles.PALETTE[o.color] || o.color || '#2f6fd6';
    if (front) {
      return `<rect x="-22" y="-26" width="44" height="26" rx="6" fill="${c}"/><rect x="-17" y="-24" width="34" height="11" rx="3" fill="#1e2b3c"/>` +
        `<circle cx="-14" cy="-7" r="4" fill="${night || o.lights ? '#fffbe0' : '#ddd'}"/><circle cx="14" cy="-7" r="4" fill="${night || o.lights ? '#fffbe0' : '#ddd'}"/>` +
        (night || o.lights === 'high' ? `<circle cx="-14" cy="-7" r="${o.lights === 'high' ? 26 : 13}" fill="rgba(255,250,210,.45)"/><circle cx="14" cy="-7" r="${o.lights === 'high' ? 26 : 13}" fill="rgba(255,250,210,.45)"/>` : '') +
        `<rect x="-20" y="0" width="7" height="5" fill="#111"/><rect x="13" y="0" width="7" height="5" fill="#111"/>`;
    }
    return `<rect x="-22" y="-28" width="44" height="28" rx="6" fill="${c}"/><rect x="-16" y="-25" width="32" height="10" rx="3" fill="#1e2b3c"/>` +
      `<rect x="-20" y="-11" width="9" height="5" rx="1.5" fill="${o.brake ? '#ff2020' : '#a5141b'}"/><rect x="11" y="-11" width="9" height="5" rx="1.5" fill="${o.brake ? '#ff2020' : '#a5141b'}"/>` +
      (o.signal ? `<rect class="blink" x="${o.signal === 'L' ? -22 : 15}" y="-6" width="7" height="4" fill="#ffae00"/>` : '') +
      `<rect x="-8" y="-8" width="16" height="5" fill="#f4f4f4"/><rect x="-20" y="0" width="7" height="5" fill="#111"/><rect x="13" y="0" width="7" height="5" fill="#111"/>`;
  }

  const rainLayer = () => `<g class="rain" stroke="rgba(210,225,255,.55)" stroke-width="1.2">${Array.from({ length: 80 }, (_, i) => { const x = f(rnd(i, 5) * 600), y = f(rnd(i, 6) * 400); return `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 16}"/>`; }).join('')}</g>`;
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const snowLayer = () => `<g class="snow" fill="#fff">${Array.from({ length: 90 }, (_, i) => `<circle cx="${f(rnd(i, 1) * 600)}" cy="${f(rnd(i, 2) * 400)}" r="${f(1 + rnd(i, 3) * 2.2)}" opacity="${f(.6 + rnd(i, 4) * .4)}"/>`).join('')}</g>`;

  /* ---------- illustrations ---------- */

  /* ---------- render ---------- */
  function render(scene, mode = 'question') {
    if (!scene) return '';
    const explain = mode === 'explain';
    if (scene.type === 'signs') return renderSigns(scene, explain);
    if (scene.type === 'illus') return `<svg class="scene" viewBox="0 0 ${W} ${H}" role="img">${DEFS}${Illus.draw(scene, explain)}</svg>`;
    let base = '';
    switch (scene.type) {
      case 'x': case 't': base = drawIntersection(scene) + armDecor(scene); break;
      case 'round': base = drawRoundabout(scene) + armDecor(scene); break;
      case 'road': case 'rail': base = drawRoad(scene); break;
      case 'view': base = drawView(scene); break;
      case 'light': base = drawBigLight(scene); break;
      default: base = '';
    }
    let objs = '';
    const vs = scene.v || [];
    if (!explain && scene.arrows !== false) {
      for (const v of vs) {
        if (v.arrow === false) continue;
        const p = vehiclePath(v, scene, false);
        if (p) objs += `<path class="intent" d="${p}" fill="none" stroke="${v.you ? '#ff5a4f' : '#ffffff'}" stroke-width="4" stroke-dasharray="9 7" marker-end="url(#arrHead)" opacity=".9"/>`;
      }
    }
    const groups = [...new Set(vs.map((v) => v.n).filter((n) => n > 0))].sort((a, b) => a - b);
    const slot = 2.3, lead = 0.8;
    const total = Math.max(Config.scene.loopSeconds, lead + groups.length * slot + 1.5);
    const motion = {};
    for (const v of vs) {
      const st = placeStatic(v, scene);
      const draw = Vehicles.draw(v);
      const moving = explain && v.n > 0 && Config.scene.playExplainAnimation;
      const path = moving ? vehiclePath(v, scene, true) : null;
      if (moving && path) {
        const gi = groups.indexOf(v.n);
        const t0 = (lead + gi * slot) / total, t1 = Math.min(0.97, (lead + gi * slot + slot * 1.4) / total);
        objs += `<path class="trail" d="${path}" fill="none" stroke="${v.you ? '#ff5a4f' : '#5fd0ff'}" stroke-width="3" stroke-dasharray="6 6" opacity=".55"/>`;
        const anim = `dur="${total}s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;${t0.toFixed(3)};${t1.toFixed(3)};1" calcMode="linear" path="${path}"`;
        motion[v.id] = anim;
        objs += `<g class="veh moving" data-hl="v:${v.id || ''}">${draw}<animateMotion ${anim} rotate="auto"/></g>`;
      } else {
        objs += `<g class="veh" data-hl="v:${v.id || ''}" transform="translate(${f(st.x)},${f(st.y)}) rotate(${f(st.h)})">${draw}</g>`;
      }
    }
    for (const v of vs) {
      if (!v.id) continue;
      const st = placeStatic(v, scene);
      const lx = st.x + (v.lx || 0) + (scene.type === 'road' || scene.type === 'rail' ? 0 : 0);
      const ly = st.y + (v.ly != null ? v.ly : -24);
      const tag = explain && v.n > 0 && groups.length > 1 ? orderBadge(0, v.ly != null ? v.ly : -24, groups.indexOf(v.n) + 1, v.you) : label(0, v.ly != null ? v.ly : -24, v.id, v.you);
      if (motion[v.id]) objs += `<g>${tag}<animateMotion ${motion[v.id]}/></g>`;
      else objs += `<g transform="translate(${f(lx)},${f(ly - (v.ly != null ? v.ly : -24))})">${tag}</g>`;
    }
    if (scene.controller) objs += officer(scene.controller);
    let weather = '';
    if (scene.type !== 'view') {
      if (scene.weather === 'night') weather = `<rect width="${W}" height="${H}" fill="#030a1f" opacity=".55"/>`;
      if (scene.weather === 'fog') weather = `<rect width="${W}" height="${H}" fill="#e9eef2" opacity=".6"/>`;
      if (scene.weather === 'rain') weather = rainLayer();
      if (scene.weather === 'snow') weather = `<rect width="${W}" height="${H}" fill="#fff" opacity=".18"/>` + snowLayer();
    }
    const hl = explain ? highlightCss(scene.hl) : '';
    const capt = scene.caption ? caption(scene.caption) : '';
    return `<svg class="scene ${explain ? 'is-explain' : ''}" viewBox="0 0 ${W} ${H}" role="img">${DEFS}${hl}${base}${objs}${weather}${capt}</svg>`;
  }

  function orderBadge(x, y, n, you) {
    return `<g class="order-badge" transform="translate(${f(x)},${f(y)})"><circle r="12" fill="${you ? '#e0312b' : '#0aa36b'}" stroke="#fff" stroke-width="2"/><text y="4.5" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="13" fill="#fff">${n}</text></g>`;
  }

  function caption(t) {
    const text = typeof t === 'string' ? t : (t[KET_LANG()] || t.en || '');
    const w = Math.min(560, text.length * 7 + 26);
    return `<g><rect x="${(W - w) / 2}" y="${H - 34}" width="${w}" height="24" rx="12" fill="rgba(10,14,22,.78)"/><text x="${W / 2}" y="${H - 18}" text-anchor="middle" font-family="Inter,Arial" font-weight="600" font-size="12.5" fill="#fff">${text}</text></g>`;
  }

  const KET_LANG = () => document.documentElement.lang || 'en';

  const DEFAULT_HL = '[data-hl^="sign:"],[data-hl^="light:"],[data-hl="controller"],[data-hl="zebra"],[data-hl="raillights"],[data-hl="barrier"],[data-hl="triangle"],[data-hl="busstop"]';
  function highlightCss(list) {
    const sel = list ? list.map((h) => `[data-hl="${h}"]`).join(',') : DEFAULT_HL;
    return `<style>${sel}{animation:hlPulse 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}</style>`;
  }

  function drawBigLight(scene) {
    let s = `<rect width="${W}" height="${H}" fill="url(#skyDay)"/><rect y="300" width="${W}" height="100" fill="#4a4f57"/><rect y="296" width="${W}" height="6" fill="#c9ccd1"/>`;
    const list = scene.lights || [scene];
    const n = list.length;
    list.forEach((L, i) => {
      const x = W / 2 + (i - (n - 1) / 2) * 150;
      s += `<rect x="${x - 3}" y="200" width="6" height="110" fill="#6b7078"/>`;
      s += trafficLight(x, 130, L, 2.6);
      if (L.ped) {
        const on = L.ped;
        s += `<g transform="translate(${x + 60},190)"><rect x="-16" y="-30" width="32" height="60" rx="5" fill="#1b1d21"/>` +
          `<g transform="translate(0,-14) scale(.5)">${on === 'red' ? `<circle r="17" fill="url(#lampGlowR)"/>` : ''}<g fill="${on === 'red' ? '#ff3030' : '#3a1414'}"><circle cy="-10" r="4"/><rect x="-5" y="-5" width="10" height="16" rx="3"/><rect x="-5" y="10" width="4" height="10"/><rect x="1" y="10" width="4" height="10"/></g></g>` +
          `<g transform="translate(0,14) scale(.5)">${on === 'green' ? `<circle r="17" fill="url(#lampGlowG)"/>` : ''}<g fill="${on === 'green' ? '#1fe068' : '#0f2e1a'}"><circle cy="-10" r="4"/><path d="M-3,-5 L4,-5 L7,6 L4,7 L2,0 L1,9 L6,20 L2,21 L-2,12 L-6,21 L-10,20 L-4,8 L-4,0 L-7,6 L-10,5 Z"/></g></g></g>`;
      }
    });
    return s;
  }

  function renderSigns(scene, explain) {
    const list = scene.signs || [];
    const n = list.length;
    let s = `<rect width="${W}" height="${H}" fill="url(#skyDay)"/><rect y="320" width="${W}" height="80" fill="#5f9e4a"/>`;
    s += `<g opacity=".5">${[60, 140, 470, 540].map((x, i) => `<g transform="translate(${x},322) scale(${1 + (i % 2) * .4})"><rect x="-2" y="-22" width="4" height="22" fill="#5a3d22"/><circle cy="-30" r="14" fill="#3c7d32"/></g>`).join('')}</g>`;
    const gap = Math.min(170, 520 / Math.max(1, n));
    list.forEach((sg, i) => {
      const x = W / 2 + (i - (n - 1) / 2) * gap;
      const stack = Array.isArray(sg) ? sg : [sg];
      const size = n === 1 ? 150 : n === 2 ? 125 : n === 3 ? 105 : 88;
      const plates = stack.filter((t) => String(t).startsWith('plate')).length;
      const top = 40 + (n === 1 ? 0 : 20) - plates * 10;
      let y = top;
      s += `<rect x="${x - 3}" y="${top + 20}" width="6" height="${330 - top}" fill="#8b9199"/>`;
      stack.forEach((t) => {
        const isPlate = String(t).startsWith('plate');
        const h = isPlate ? size * 0.42 : size;
        s += `<g data-hl="sign:${i}" transform="translate(${x},${y + h / 2})">${Signs.svg(t, size)}</g>`;
        y += h + 6;
      });
      if (scene.labels) {
        s += `<g><rect x="${x - 22}" y="350" width="44" height="26" rx="13" fill="#111" opacity=".85"/><text x="${x}" y="368" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="14" fill="#fff">${scene.labels[i]}</text></g>`;
      }
    });
    const hl = explain ? highlightCss(scene.hl) : '';
    return `<svg class="scene" viewBox="0 0 ${W} ${H}" role="img">${DEFS}${hl}${s}</svg>`;
  }

  return Object.freeze({ render, W, H, CX, CY });
});
