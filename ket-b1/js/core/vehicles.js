KET.define('Vehicles', [], () => {
  const PALETTE = Object.freeze({
    you: '#e0312b', red: '#e0312b', blue: '#2f6fd6', green: '#2a9d5c', yellow: '#f2b705',
    white: '#f4f6f8', black: '#2a2d33', grey: '#8a94a3', orange: '#f07b1d', purple: '#7b4fd1', teal: '#13a3a3'
  });

  let uid = 0;
  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt));
    return '#' + ((1 << 24) + (c(n >> 16) << 16) + (c((n >> 8) & 255) << 8) + c(n & 255)).toString(16).slice(1);
  };

  const signals = (L, W, sig) => {
    if (!sig) return '';
    const ys = sig === 'L' ? [-W / 2 + 1.5] : sig === 'R' ? [W / 2 - 1.5] : [-W / 2 + 1.5, W / 2 - 1.5];
    return ys.map((y) =>
      `<circle class="blink" cx="${L / 2 - 2}" cy="${y}" r="2.6" fill="#ffae00"/><circle class="blink" cx="${-L / 2 + 2}" cy="${y}" r="2.6" fill="#ffae00"/>`
    ).join('');
  };

  function car(color, opt = {}) {
    const id = 'vg' + (++uid);
    const L = 46, W = 23;
    const body = PALETTE[color] || color || PALETTE.blue;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(body, 40)}"/><stop offset="0.5" stop-color="${body}"/><stop offset="1" stop-color="${shade(body, -45)}"/></linearGradient></defs>` +
      `<ellipse cx="1" cy="2" rx="${L / 2 + 2}" ry="${W / 2 + 1}" fill="rgba(0,0,0,.28)" filter="url(#softShadow)"/>` +
      `<g fill="#15171a"><rect x="${L / 2 - 15}" y="${-W / 2 - 1.6}" width="9" height="4" rx="1.5"/><rect x="${L / 2 - 15}" y="${W / 2 - 2.4}" width="9" height="4" rx="1.5"/><rect x="${-L / 2 + 6}" y="${-W / 2 - 1.6}" width="9" height="4" rx="1.5"/><rect x="${-L / 2 + 6}" y="${W / 2 - 2.4}" width="9" height="4" rx="1.5"/></g>` +
      `<rect x="${-L / 2}" y="${-W / 2}" width="${L}" height="${W}" rx="7" fill="url(#${id})" stroke="${shade(body, -70)}" stroke-width="0.8"/>` +
      `<path d="M${L / 2 - 14},${-W / 2 + 3} Q${L / 2 - 8},0 ${L / 2 - 14},${W / 2 - 3} L${L / 2 - 20},${W / 2 - 4} L${L / 2 - 20},${-W / 2 + 4} Z" fill="#1e2b3c" opacity="0.92"/>` +
      `<rect x="${-L / 2 + 8}" y="${-W / 2 + 4}" width="18" height="${W - 8}" rx="3" fill="${shade(body, -18)}"/>` +
      `<path d="M${-L / 2 + 8},${-W / 2 + 4} L${-L / 2 + 4},${-W / 2 + 5} L${-L / 2 + 4},${W / 2 - 5} L${-L / 2 + 8},${W / 2 - 4} Z" fill="#1e2b3c" opacity="0.88"/>` +
      `<path d="M${-L / 2 + 10},${-W / 2 + 5.5} L${L / 2 - 22},${-W / 2 + 5.5}" stroke="rgba(255,255,255,.35)" stroke-width="1.2"/>` +
      `<rect x="${L / 2 - 18}" y="${-W / 2 - 2.2}" width="3.5" height="2.6" rx="1" fill="${shade(body, -30)}"/><rect x="${L / 2 - 18}" y="${W / 2 - 0.4}" width="3.5" height="2.6" rx="1" fill="${shade(body, -30)}"/>` +
      `<g fill="#fff6c9"><rect x="${L / 2 - 2.5}" y="${-W / 2 + 2.5}" width="2.5" height="4.5" rx="1"/><rect x="${L / 2 - 2.5}" y="${W / 2 - 7}" width="2.5" height="4.5" rx="1"/></g>` +
      `<g fill="#b3141c"><rect x="${-L / 2}" y="${-W / 2 + 2.5}" width="2.2" height="4.5" rx="1"/><rect x="${-L / 2}" y="${W / 2 - 7}" width="2.2" height="4.5" rx="1"/></g>` +
      (opt.taxi ? `<rect x="-6" y="-3" width="9" height="6" rx="1" fill="#ffd400" stroke="#333" stroke-width=".5"/>` : '') +
      signals(L, W, opt.hazard ? 'H' : opt.signal) +
      (opt.brake ? `<g fill="#ff1f2b" class="glow"><rect x="${-L / 2 - 1}" y="${-W / 2 + 2}" width="3" height="5.5" rx="1"/><rect x="${-L / 2 - 1}" y="${W / 2 - 7.5}" width="3" height="5.5" rx="1"/></g>` : '') +
      (opt.beam ? `<path d="M${L / 2},${-W / 2 + 4} L${L / 2 + 70},${-W / 2 - 14} L${L / 2 + 70},${W / 2 + 14} L${L / 2},${W / 2 - 4} Z" fill="url(#beamGrad)" opacity="${opt.beam === 'high' ? 0.85 : 0.5}"/>` : '');
  }

  function quad(color, opt = {}) {
    const L = 32, W = 20;
    const body = PALETTE[color] || color || PALETTE.yellow;
    return `<ellipse cx="1" cy="2" rx="${L / 2 + 2}" ry="${W / 2 + 1}" fill="rgba(0,0,0,.28)"/>` +
      `<g fill="#15171a"><rect x="5" y="${-W / 2 - 1.6}" width="7" height="3.6" rx="1.3"/><rect x="5" y="${W / 2 - 2}" width="7" height="3.6" rx="1.3"/><rect x="-12" y="${-W / 2 - 1.6}" width="7" height="3.6" rx="1.3"/><rect x="-12" y="${W / 2 - 2}" width="7" height="3.6" rx="1.3"/></g>` +
      `<rect x="${-L / 2}" y="${-W / 2}" width="${L}" height="${W}" rx="6" fill="${body}" stroke="${shade(body, -70)}" stroke-width="0.8"/>` +
      `<path d="M8,${-W / 2 + 3} Q12,0 8,${W / 2 - 3} L3,${W / 2 - 3.5} L3,${-W / 2 + 3.5} Z" fill="#1e2b3c"/>` +
      `<rect x="-10" y="${-W / 2 + 3.5}" width="12" height="${W - 7}" rx="2.5" fill="${shade(body, -25)}"/>` +
      `<g fill="#fff6c9"><rect x="${L / 2 - 2}" y="${-W / 2 + 2}" width="2" height="3.5"/><rect x="${L / 2 - 2}" y="${W / 2 - 5.5}" width="2" height="3.5"/></g>` +
      `<text x="-4" y="3" font-size="6" font-family="Arial" font-weight="700" fill="#fff" transform="rotate(90 -4 0)">B1</text>` +
      signals(L, W, opt.hazard ? 'H' : opt.signal);
  }

  function longVeh(kind, color, opt = {}) {
    const L = kind === 'bus' ? 92 : 80, W = 27;
    const body = kind === 'bus' ? (PALETTE[color] || '#1d6fd6') : (PALETTE[color] || '#d9dde3');
    const cab = kind === 'truck'
      ? `<rect x="${L / 2 - 20}" y="${-W / 2}" width="20" height="${W}" rx="4" fill="${shade(body === '#d9dde3' ? '#2f6fd6' : body, -10)}"/><rect x="${L / 2 - 6}" y="${-W / 2 + 3}" width="4" height="${W - 6}" fill="#1e2b3c"/><rect x="${-L / 2}" y="${-W / 2}" width="${L - 22}" height="${W}" rx="2" fill="${body}" stroke="#7b8592" stroke-width=".8"/>`
      : `<rect x="${-L / 2}" y="${-W / 2}" width="${L}" height="${W}" rx="5" fill="${body}" stroke="${shade(body, -60)}" stroke-width=".8"/><rect x="${L / 2 - 6}" y="${-W / 2 + 3}" width="4" height="${W - 6}" rx="1" fill="#1e2b3c"/>` +
        `<g fill="rgba(255,255,255,.35)">${[0, 1, 2, 3].map((i) => `<rect x="${-L / 2 + 10 + i * 18}" y="${-W / 2 + 6}" width="12" height="${W - 12}" rx="2"/>`).join('')}</g>` +
        (opt.school ? `<rect x="${-L / 2 + 8}" y="-5" width="18" height="10" fill="#fff" stroke="#111" stroke-width=".6"/><text x="${-L / 2 + 17}" y="3" text-anchor="middle" font-size="7" font-family="Arial" font-weight="700" fill="#d0202e">⚠</text><circle class="blink" cx="${-L / 2 + 3}" cy="${-W / 2 + 3}" r="2.6" fill="#ff9d00"/><circle class="blink" cx="${-L / 2 + 3}" cy="${W / 2 - 3}" r="2.6" fill="#ff9d00"/><circle class="blink" cx="${L / 2 - 3}" cy="${-W / 2 + 3}" r="2.6" fill="#ff9d00"/><circle class="blink" cx="${L / 2 - 3}" cy="${W / 2 - 3}" r="2.6" fill="#ff9d00"/>` : '');
    return `<rect x="${-L / 2 + 2}" y="${-W / 2 + 3}" width="${L}" height="${W}" rx="5" fill="rgba(0,0,0,.25)"/>` + cab + signals(L, W, opt.signal) +
      (opt.hazard ? signals(L, W, 'H') : '');
  }

  function emergency(kind, opt = {}) {
    const base = kind === 'police' ? '#f4f6f8' : kind === 'fire' ? '#d0202e' : '#f7f19a';
    const stripe = kind === 'police' ? '#1d4fb8' : kind === 'fire' ? '#f4f6f8' : '#d0202e';
    const L = kind === 'fire' ? 70 : 50, W = 24;
    return `<rect x="${-L / 2 + 2}" y="${-W / 2 + 3}" width="${L}" height="${W}" rx="6" fill="rgba(0,0,0,.25)"/>` +
      `<rect x="${-L / 2}" y="${-W / 2}" width="${L}" height="${W}" rx="6" fill="${base}" stroke="#555" stroke-width=".8"/>` +
      `<rect x="${-L / 2 + 2}" y="-2.5" width="${L - 4}" height="5" fill="${stripe}"/>` +
      `<path d="M${L / 2 - 12},${-W / 2 + 3} Q${L / 2 - 6},0 ${L / 2 - 12},${W / 2 - 3} L${L / 2 - 18},${W / 2 - 4} L${L / 2 - 18},${-W / 2 + 4} Z" fill="#1e2b3c"/>` +
      `<rect x="-4" y="${-W / 2 + 2}" width="7" height="${W - 4}" rx="2" fill="#333"/>` +
      `<rect class="${opt.lights === false ? '' : 'beacon-a'}" x="-3.5" y="${-W / 2 + 2.5}" width="6" height="${W / 2 - 3}" rx="1.5" fill="#1f6bff"/>` +
      `<rect class="${opt.lights === false ? '' : 'beacon-b'}" x="-3.5" y="0.5" width="6" height="${W / 2 - 3}" rx="1.5" fill="${kind === 'police' ? '#ff2a2a' : '#1f6bff'}"/>` +
      (opt.lights === false ? '' : `<circle class="beacon-halo" r="22" fill="url(#beaconGlow)"/>`) +
      (opt.siren ? `<g class="siren" stroke="#1f6bff" fill="none" stroke-width="1.5"><path d="M${L / 2 + 6},-8 Q${L / 2 + 12},0 ${L / 2 + 6},8"/><path d="M${L / 2 + 12},-13 Q${L / 2 + 20},0 ${L / 2 + 12},13"/></g>` : '');
  }

  function orangeBeacon(opt = {}) {
    const L = 70, W = 27;
    return `<rect x="${-L / 2 + 2}" y="${-W / 2 + 3}" width="${L}" height="${W}" rx="4" fill="rgba(0,0,0,.25)"/>` +
      `<rect x="${-L / 2}" y="${-W / 2}" width="${L}" height="${W}" rx="4" fill="#f08a1c" stroke="#7a4a10" stroke-width=".8"/>` +
      `<rect x="${L / 2 - 20}" y="${-W / 2}" width="20" height="${W}" rx="4" fill="#f4f6f8"/><rect x="${L / 2 - 6}" y="${-W / 2 + 3}" width="4" height="${W - 6}" fill="#1e2b3c"/>` +
      `<rect class="beacon-o" x="${L / 2 - 16}" y="-4" width="7" height="8" rx="2" fill="#ffb300"/>` +
      `<circle class="beacon-halo-o" cx="${L / 2 - 12}" r="18" fill="url(#beaconGlowO)"/>` + signals(L, W, opt.signal);
  }

  function bike(color) {
    const c = PALETTE[color] || color || '#2a9d5c';
    return `<ellipse cx="1" cy="1.5" rx="15" ry="5" fill="rgba(0,0,0,.22)"/>` +
      `<rect x="-15" y="-1.5" width="30" height="3" rx="1.5" fill="#222"/>` +
      `<rect x="9" y="-6" width="2" height="12" rx="1" fill="#444"/>` +
      `<ellipse cx="-1" cy="0" rx="6" ry="8" fill="${c}"/><circle cx="3" cy="0" r="4" fill="#f1c9a5"/><path d="M1,-4 Q6,0 1,4" fill="#333"/>`;
  }

  function scooter(color) {
    const c = PALETTE[color] || color || '#13a3a3';
    return `<rect x="-11" y="-2" width="22" height="4" rx="2" fill="#222"/><rect x="8" y="-6" width="2" height="12" fill="#444"/>` +
      `<ellipse cx="-1" cy="0" rx="5" ry="7" fill="${c}"/><circle cx="2" cy="0" r="3.6" fill="#f1c9a5"/>`;
  }

  function pedestrian(color, opt = {}) {
    const c = PALETTE[color] || color || '#7b4fd1';
    return `<ellipse cx="1" cy="1" rx="7" ry="9" fill="rgba(0,0,0,.2)"/>` +
      `<g class="${opt.walk ? 'walk' : ''}"><ellipse cx="-2" cy="-3" rx="4" ry="2.4" fill="#333"/><ellipse cx="2" cy="3" rx="4" ry="2.4" fill="#333"/></g>` +
      `<ellipse cx="0" cy="0" rx="5" ry="8.5" fill="${c}"/><circle cx="1" cy="0" r="4.3" fill="#f1c9a5"/><path d="M-2,-4 Q2,-5 4,0 Q2,5 -2,4 Z" fill="#4a3426"/>` +
      (opt.cane ? `<path d="M3,6 L18,14" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M15,12.5 L18,14" stroke="#d0202e" stroke-width="2"/>` : '') +
      (opt.child ? '' : '');
  }

  function train() {
    return `<rect x="-130" y="-15" width="260" height="30" rx="6" fill="rgba(0,0,0,.25)" transform="translate(3,3)"/>` +
      `<rect x="-130" y="-15" width="260" height="30" rx="6" fill="#2f7d3a" stroke="#173f1c"/>` +
      `<rect x="-130" y="-4" width="260" height="8" fill="#f2c200"/>` +
      `<rect x="112" y="-11" width="12" height="22" rx="3" fill="#1e2b3c"/>` +
      [-90, -40, 10, 60].map((x) => `<rect x="${x}" y="-12" width="30" height="5" rx="1" fill="rgba(255,255,255,.4)"/>`).join('');
  }

  function deer() {
    return `<ellipse cx="0" cy="0" rx="13" ry="6" fill="#8a5a2b"/><ellipse cx="13" cy="0" rx="5" ry="3.6" fill="#7a4d22"/>` +
      `<path d="M15,-3 L20,-9 M17,-6 L22,-6 M15,3 L20,9 M17,6 L22,6" stroke="#5b3916" stroke-width="1.4"/>`;
  }

  function ball() {
    return `<circle r="5" fill="#fff" stroke="#d0202e" stroke-width="1.6"/><path d="M-5,0 L5,0 M0,-5 L0,5" stroke="#d0202e" stroke-width="1"/>`;
  }

  function draw(v) {
    const kind = v.kind || 'car';
    const opt = { signal: v.signal, brake: v.brake, beam: v.beam, siren: v.siren, lights: v.lights, school: v.school, cane: v.cane, walk: v.walk, taxi: v.taxi, hazard: v.hazard };
    switch (kind) {
      case 'car': return car(v.color || (v.you ? 'you' : 'blue'), opt);
      case 'quad': return quad(v.color || (v.you ? 'you' : 'yellow'), opt);
      case 'bus': return longVeh('bus', v.color, opt);
      case 'truck': return longVeh('truck', v.color, opt);
      case 'police': case 'ambulance': case 'fire': return emergency(kind, opt);
      case 'service': return orangeBeacon(opt);
      case 'bike': return bike(v.color);
      case 'scooter': return scooter(v.color);
      case 'ped': return pedestrian(v.color, opt);
      case 'train': return train();
      case 'deer': return deer();
      case 'ball': return ball();
      default: return car(v.color, opt);
    }
  }

  const lengthOf = (kind) => ({ bus: 92, truck: 80, fire: 70, service: 70, train: 260, quad: 32, ped: 14, bike: 30, scooter: 22, ball: 10, deer: 30 }[kind] || 46);

  return Object.freeze({ draw, lengthOf, PALETTE });
});
