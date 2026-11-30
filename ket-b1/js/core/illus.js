KET.define('Illus', ['Signs'], (Signs) => {
  const W = 600, H = 400;
  const L = () => document.documentElement.lang || 'en';
  const tx = (v) => (v == null ? '' : typeof v === 'string' ? v : (v[L()] || v.en || ''));

  let bgId = 0;
  const bg = (a = '#eaf2ff', b = '#cfe0f7', id = 'ilBg' + (++bgId)) =>
    `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>` +
    `<g opacity=".08" fill="#0b3d91">${Array.from({ length: 12 }, (_, i) => `<circle cx="${(i * 131) % 600}" cy="${(i * 71) % 400}" r="${20 + (i % 4) * 14}"/>`).join('')}</g>`;

  const chip = (x, y, text, color = '#111') => {
    const w = Math.max(70, String(text).length * 11 + 28);
    return `<g class="chip-pop"><rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="22" fill="${color}"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="22" fill="#fff">${text}</text></g>`;
  };

  const bigX = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" class="mark-pop"><circle r="30" fill="#e0312b"/><path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
  const bigOk = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" class="mark-pop"><circle r="30" fill="#14a35a"/><path d="M-13,1 L-3,11 L14,-10" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  const draws = {
    alcohol(sc) {
      return bg('#fff3e8', '#ffd9bf') +
        `<g transform="translate(190,210)"><rect x="-70" y="-120" width="140" height="240" rx="28" fill="#2b313b"/><rect x="-56" y="-100" width="112" height="70" rx="10" fill="#0d1b12"/>` +
        `<text x="0" y="-52" text-anchor="middle" font-family="'Courier New',monospace" font-weight="700" font-size="30" fill="#39ff88">${sc.val || '0.00 ‰'}</text>` +
        `<rect x="-14" y="-150" width="28" height="36" rx="6" fill="#dfe3ea"/><circle cy="10" r="18" fill="#3b4350"/><circle cy="10" r="10" fill="#e0312b"/><rect x="-40" y="50" width="80" height="12" rx="6" fill="#3b4350"/></g>` +
        `<g transform="translate(420,220)"><path d="M-45,-90 L45,-90 L30,40 Q0,55 -30,40 Z" fill="rgba(255,255,255,.65)" stroke="#9aa6b5" stroke-width="3"/><path d="M-38,-40 L38,-40 L30,40 Q0,55 -30,40 Z" fill="#f2b705" opacity=".85"/><g fill="#fff" opacity=".8"><circle cx="-10" cy="0" r="3"/><circle cx="8" cy="18" r="2.4"/><circle cx="14" cy="-18" r="2"/></g><rect x="-8" y="44" width="16" height="50" fill="#9aa6b5"/><ellipse cy="96" rx="40" ry="8" fill="#9aa6b5"/></g>` +
        (sc.label ? chip(300, 360, tx(sc.label), '#b4232c') : '');
    },

    phone(sc) {
      const ok = sc.ok;
      return bg('#eef2f7', '#d5dde8') +
        `<g transform="translate(300,250)"><circle r="150" fill="none" stroke="#2a2f38" stroke-width="26"/><path d="M-150,0 L-40,10 Q0,40 40,10 L150,0" stroke="#2a2f38" stroke-width="22" fill="none"/><circle r="34" fill="#2a2f38"/><circle r="14" fill="#596273"/></g>` +
        (ok
          ? `<g transform="translate(430,120)"><rect x="-40" y="-14" width="80" height="12" rx="4" fill="#444"/><rect x="-30" y="-80" width="60" height="110" rx="10" fill="#111"/><rect x="-25" y="-72" width="50" height="90" rx="5" fill="#3a8dff"/><path d="M-14,-30 L14,-30 M-14,-20 L8,-20" stroke="#fff" stroke-width="3"/></g>${bigOk(520, 70, .8)}`
          : `<g transform="translate(360,150) rotate(-12)"><path d="M-30,60 Q-55,30 -40,-20 L-20,-30 L40,-30 L50,40 Q30,80 -30,60 Z" fill="#f1c9a5"/><rect x="-22" y="-95" width="56" height="104" rx="9" fill="#111"/><rect x="-17" y="-88" width="46" height="86" rx="5" fill="#3a8dff"/><path d="M-6,-56 Q6,-68 18,-56" stroke="#fff" stroke-width="3" fill="none"/></g>${bigX(510, 80, .9)}`);
    },

    belt() {
      return bg('#eef5ef', '#cfe6d4') +
        `<g transform="translate(300,215)"><path d="M-80,140 L-90,-20 Q-92,-110 -20,-125 L30,-125 Q85,-118 88,-40 L80,140 Z" fill="#3a3f48"/><rect x="-60" y="-190" width="110" height="70" rx="30" fill="#3a3f48"/>` +
        `<path d="M-60,140 L-70,-10 Q-70,-95 -10,-105 L28,-105 Q70,-100 70,-30 L62,140 Z" fill="#4a515c"/>` +
        `<path d="M60,-110 L-50,110" stroke="#1d1f24" stroke-width="26" stroke-linecap="round"/><path d="M60,-110 L-50,110" stroke="#c1c7d0" stroke-width="3" stroke-dasharray="8 8" fill="none"/>` +
        `<path d="M-70,90 L70,95" stroke="#1d1f24" stroke-width="26" stroke-linecap="round"/>` +
        `<rect x="-62" y="96" width="32" height="22" rx="4" fill="#cfd4db"/><rect x="-52" y="101" width="12" height="12" rx="2" fill="#e0312b"/></g>${bigOk(500, 80, .9)}`;
    },

    childseat(sc) {
      return bg('#fff7e6', '#ffe2a8') +
        `<g transform="translate(280,230)"><path d="M-110,90 Q-130,-40 -60,-120 L40,-120 Q60,-110 60,-80 L60,90 Z" fill="#3b4350"/>` +
        `<g transform="translate(-10,0) ${sc.rear ? 'scale(-1,1)' : ''}"><path d="M-70,90 L-80,-60 Q-70,-110 -20,-110 L20,-110 Q40,-100 40,-70 L40,40 Q30,90 -20,95 Z" fill="#e0312b"/><path d="M-60,80 L-65,-50 Q-55,-90 -15,-90 L15,-90 Q25,-80 25,-60 L25,35 Q20,70 -20,75 Z" fill="#ff6a5c"/>` +
        `<circle cx="-20" cy="-55" r="22" fill="#f1c9a5"/><path d="M-42,-60 Q-20,-90 2,-60" fill="#6b4226"/><rect x="-42" y="-30" width="44" height="58" rx="14" fill="#2f6fd6"/>` +
        `<path d="M-38,-30 L-20,20 M-2,-30 L-20,20" stroke="#222" stroke-width="5"/></g></g>` +
        (sc.airbag ? `<g transform="translate(470,150)"><circle r="56" fill="#fff" stroke="#e0312b" stroke-width="6"/><text y="-8" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="20" fill="#e0312b">AIRBAG</text><text y="20" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="16" fill="#111">${sc.airbag === 'off' ? 'OFF' : 'ON'}</text></g>` : '') +
        (sc.label ? chip(300, 365, tx(sc.label), '#111') : '');
    },

    tyre(sc) {
      return bg('#eef0f4', '#d4d9e1') +
        `<g transform="translate(220,210)"><circle r="150" fill="#1d1f23"/><circle r="140" fill="none" stroke="#2c2f35" stroke-width="18" stroke-dasharray="14 10"/><circle r="92" fill="#aeb4be"/><circle r="80" fill="#cfd4db"/>` +
        [0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M-10,-20 L10,-20 L16,-74 L-16,-74 Z" fill="#9aa1ad"/>`).join('') + `<circle r="22" fill="#6b727e"/></g>` +
        `<g transform="translate(470,210)"><rect x="-60" y="-100" width="120" height="200" rx="10" fill="#1d1f23"/>` +
        [0, 1, 2, 3].map((i) => `<rect x="${-50 + i * 28}" y="-90" width="16" height="180" fill="#2f333a"/>`).join('') +
        `<rect x="-58" y="-140" width="10" height="${40 + (sc.depth || 1.6) * 8}" fill="#f2b705"/><text x="-40" y="-120" font-family="Inter,Arial" font-weight="800" font-size="15" fill="#111">↕</text></g>` +
        chip(470, 350, sc.val || '1.6 mm', '#111');
    },

    kit(sc) {
      const has = sc.items || ['triangle', 'kit', 'ext', 'vest'];
      const pos = [[130, 210], [250, 210], [370, 210], [490, 210]];
      const art = {
        triangle: `<path d="M0,-60 L55,40 L-55,40 Z" fill="#e0312b"/><path d="M0,-30 L30,25 L-30,25 Z" fill="#ffd4cc"/>`,
        kit: `<rect x="-50" y="-40" width="100" height="80" rx="12" fill="#f4f6f8" stroke="#bbb" stroke-width="2"/><rect x="-25" y="-58" width="50" height="22" rx="6" fill="none" stroke="#bbb" stroke-width="5"/><rect x="-8" y="-24" width="16" height="48" fill="#14a35a"/><rect x="-24" y="-8" width="48" height="16" fill="#14a35a"/>`,
        ext: `<rect x="-20" y="-50" width="40" height="100" rx="16" fill="#d0202e"/><rect x="-10" y="-70" width="20" height="24" fill="#333"/><path d="M10,-62 Q40,-60 38,-20" stroke="#111" stroke-width="6" fill="none"/><rect x="-14" y="-15" width="28" height="30" fill="#fff" opacity=".8"/>`,
        vest: `<path d="M-45,-55 L-15,-55 L0,-25 L15,-55 L45,-55 L50,55 L-50,55 Z" fill="#d6f03c"/><rect x="-50" y="5" width="100" height="10" fill="#c9cfd8"/><rect x="-50" y="28" width="100" height="10" fill="#c9cfd8"/>`
      };
      return bg() + has.map((k, i) => `<g transform="translate(${pos[i][0]},${pos[i][1]})">${art[k] || ''}</g>`).join('') + (sc.label ? chip(300, 350, tx(sc.label)) : '');
    },

    documents() {
      const card = (x, y, title, color, r) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-90" y="-56" width="180" height="112" rx="10" fill="${color}" stroke="rgba(0,0,0,.2)"/><rect x="-78" y="-40" width="50" height="62" rx="4" fill="rgba(255,255,255,.7)"/><circle cx="-53" cy="-20" r="12" fill="#9aa6b5"/><path d="M-70,10 Q-53,-6 -36,10" fill="#9aa6b5"/><text x="20" y="-28" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="13" fill="#111">${title}</text><g fill="rgba(0,0,0,.25)"><rect x="-15" y="-10" width="90" height="6" rx="3"/><rect x="-15" y="4" width="70" height="6" rx="3"/><rect x="-15" y="18" width="80" height="6" rx="3"/></g></g>`;
      return bg() + card(160, 160, 'LT · B / B1', '#f5c6d4', -8) + card(430, 150, 'REG. LIUDIJIMAS', '#cfe6d4', 6) + card(300, 280, 'DRAUDIMAS', '#ffe2a8', -3);
    },

    dash(sc) {
      const icons = {
        highbeam: `<path d="M-6,-22 Q22,-22 22,0 Q22,22 -6,22 Z" fill="#2f7bff"/>${[-16, -8, 0, 8, 16].map((y) => `<rect x="-38" y="${y - 2.5}" width="26" height="5" rx="2" fill="#2f7bff"/>`).join('')}`,
        lowbeam: `<path d="M-6,-22 Q22,-22 22,0 Q22,22 -6,22 Z" fill="#20c060"/>${[-14, -4, 6, 16].map((y) => `<rect x="-38" y="${y - 2.5}" width="26" height="5" rx="2" fill="#20c060" transform="rotate(-18 -25 ${y})"/>`).join('')}`,
        frontfog: `<path d="M-6,-22 Q22,-22 22,0 Q22,22 -6,22 Z" fill="#20c060"/>${[-12, 0, 12].map((y) => `<rect x="-38" y="${y - 2.5}" width="26" height="5" rx="2" fill="#20c060"/>`).join('')}<path d="M-26,-26 Q-20,0 -26,26" stroke="#20c060" stroke-width="4" fill="none"/>`,
        rearfog: `<path d="M6,-22 Q-22,-22 -22,0 Q-22,22 6,22 Z" fill="#ffa000"/>${[-12, 0, 12].map((y) => `<rect x="12" y="${y - 2.5}" width="26" height="5" rx="2" fill="#ffa000"/>`).join('')}<path d="M26,-26 Q20,0 26,26" stroke="#ffa000" stroke-width="4" fill="none"/>`,
        hazard: `<path d="M0,-30 L30,22 L-30,22 Z" fill="none" stroke="#e0312b" stroke-width="7" stroke-linejoin="round"/><path d="M0,-12 L13,12 L-13,12 Z" fill="none" stroke="#e0312b" stroke-width="5" stroke-linejoin="round"/>`,
        oil: `<path d="M-34,10 L-10,-6 L20,-6 L34,-16 L28,10 Z" fill="#e0312b"/><path d="M30,-16 Q40,-6 36,4" stroke="#e0312b" stroke-width="3" fill="none"/><circle cx="38" cy="12" r="4" fill="#e0312b"/><rect x="-6" y="-16" width="10" height="10" fill="#e0312b"/>`,
        battery: `<rect x="-32" y="-18" width="64" height="40" rx="4" fill="#e0312b"/><rect x="-24" y="-26" width="12" height="8" fill="#e0312b"/><rect x="12" y="-26" width="12" height="8" fill="#e0312b"/><path d="M-20,2 L-8,2 M-14,-4 L-14,8 M10,2 L22,2" stroke="#fff" stroke-width="4"/>`,
        temp: `<rect x="-5" y="-30" width="10" height="40" rx="5" fill="#e0312b"/><circle cy="16" r="11" fill="#e0312b"/>${[-22, -12, -2].map((y) => `<rect x="8" y="${y}" width="14" height="4" fill="#e0312b"/>`).join('')}<path d="M-34,26 Q-22,20 -10,26 Q2,32 14,26 Q26,20 34,26" stroke="#e0312b" stroke-width="4" fill="none"/>`,
        brake: `<circle r="22" fill="none" stroke="#e0312b" stroke-width="6"/><path d="M-30,-20 Q-40,0 -30,20 M30,-20 Q40,0 30,20" stroke="#e0312b" stroke-width="5" fill="none"/><text y="10" text-anchor="middle" font-family="Arial" font-weight="900" font-size="28" fill="#e0312b">!</text>`,
        engine: `<path d="M-34,-8 L-24,-8 L-24,-18 L6,-18 L14,-10 L26,-10 L26,-18 L34,-18 L34,22 L26,22 L26,14 L14,14 L6,22 L-24,22 L-24,10 L-34,10 Z" fill="#ffa000"/>`,
        abs: `<circle r="22" fill="none" stroke="#ffa000" stroke-width="6"/><text y="7" text-anchor="middle" font-family="Arial" font-weight="900" font-size="17" fill="#ffa000">ABS</text>`
      };
      const lamp = icons[sc.lamp] || icons.hazard;
      return `<rect width="${W}" height="${H}" fill="#101318"/>` +
        `<g transform="translate(300,230)"><path d="M-280,120 Q-260,-120 0,-140 Q260,-120 280,120 Z" fill="#1b1f27" stroke="#2c3340" stroke-width="4"/>` +
        `<g transform="translate(-150,0)"><circle r="95" fill="#0d1016" stroke="#3a4352" stroke-width="5"/>${Array.from({ length: 13 }, (_, i) => `<rect x="-2" y="-88" width="4" height="${i % 2 ? 8 : 14}" fill="#cfd6e2" transform="rotate(${-120 + i * 20})"/>`).join('')}<rect x="-2" y="-78" width="4" height="80" fill="#ff4b3a" transform="rotate(-40)"/><circle r="9" fill="#cfd6e2"/></g>` +
        `<g transform="translate(150,0)"><circle r="95" fill="#0d1016" stroke="#3a4352" stroke-width="5"/>${Array.from({ length: 9 }, (_, i) => `<rect x="-2" y="-88" width="4" height="12" fill="#cfd6e2" transform="rotate(${-120 + i * 30})"/>`).join('')}<rect x="-2" y="-70" width="4" height="72" fill="#ff4b3a" transform="rotate(-80)"/><circle r="9" fill="#cfd6e2"/></g>` +
        `<g transform="translate(0,-30) scale(1.4)" class="glow">${lamp}</g></g>`;
    },

    novice() {
      const leaf = `<path d="M0,-58 L10,-34 L24,-40 L20,-14 L44,-22 L36,0 L52,6 L26,22 L30,34 L6,30 L4,58 L-4,58 L-6,30 L-30,34 L-26,22 L-52,6 L-36,0 L-44,-22 L-20,-14 L-24,-40 L-10,-34 Z" fill="#139443"/>`;
      return bg('#eef7ee', '#cfe7d1') +
        `<g transform="translate(200,200)"><rect x="-90" y="-90" width="180" height="180" rx="8" fill="#fff" stroke="#139443" stroke-width="12"/>${leaf}</g>` +
        `<g transform="translate(450,215)"><rect x="-120" y="-60" width="240" height="120" rx="24" fill="#e0312b"/><rect x="-100" y="-40" width="200" height="50" rx="8" fill="#1e2b3c"/><rect x="-108" y="18" width="46" height="18" rx="5" fill="#a5141b"/><rect x="62" y="18" width="46" height="18" rx="5" fill="#a5141b"/>` +
        `<rect x="-36" y="20" width="72" height="22" rx="3" fill="#fff"/><g transform="translate(-85,-2) scale(.22)"><rect x="-90" y="-90" width="180" height="180" fill="#fff" stroke="#139443" stroke-width="12"/>${leaf}</g></g>`;
    },

    speedo(sc) {
      const v = Number(sc.val || 50), max = 180;
      const ang = -120 + (v / max) * 240;
      return `<rect width="${W}" height="${H}" fill="#0f1218"/>` +
        `<g transform="translate(300,220)"><circle r="160" fill="#151a22" stroke="#2f3846" stroke-width="8"/>` +
        Array.from({ length: 19 }, (_, i) => {
          const a = -120 + i * (240 / 18);
          const big = i % 2 === 0;
          return `<rect x="-2" y="-150" width="4" height="${big ? 20 : 10}" fill="#d9e1ec" transform="rotate(${a})"/>` +
            (big ? `<text transform="rotate(${a}) translate(0,-112) rotate(${-a})" y="6" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="15" fill="#d9e1ec">${i * 10}</text>` : '');
        }).join('') +
        `<g transform="rotate(${ang})"><animateTransform attributeName="transform" type="rotate" from="-120" to="${ang}" dur="1.2s" fill="freeze"/><rect x="-3" y="-130" width="6" height="140" rx="3" fill="#ff4b3a"/></g><circle r="14" fill="#d9e1ec"/>` +
        `<text y="80" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="30" fill="#fff">${v}</text><text y="102" text-anchor="middle" font-family="Inter,Arial" font-size="14" fill="#8b97a8">km/h</text></g>`;
    },

    stopdist(sc) {
      const v = Number(sc.speed || 50);
      const react = v / 10 * 3, brake = (v / 10) * (v / 10);
      const scale = 520 / Math.max(60, react + brake);
      return bg() +
        `<rect x="40" y="170" width="520" height="70" fill="#4a4f57"/><line x1="40" y1="205" x2="560" y2="205" stroke="#f4f4f4" stroke-width="3" stroke-dasharray="18 18"/>` +
        `<rect class="bar-grow" x="40" y="250" width="${react * scale}" height="26" fill="#f2b705"/><rect class="bar-grow d2" x="${40 + react * scale}" y="250" width="${brake * scale}" height="26" fill="#e0312b"/>` +
        `<text x="${40 + react * scale / 2}" y="296" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="13" fill="#7a5a00">${L() === 'lt' ? 'Reakcija' : 'Reaction'} ≈ ${Math.round(react)} m</text>` +
        `<text x="${40 + react * scale + brake * scale / 2}" y="296" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="13" fill="#a01c22">${L() === 'lt' ? 'Stabdymas' : 'Braking'} ≈ ${Math.round(brake)} m</text>` +
        chip(300, 120, `${v} km/h → ≈ ${Math.round(react + brake)} m`, '#111');
    },

    accident() {
      return bg('#f4f1ec', '#e0d8cc') +
        `<rect x="0" y="150" width="600" height="110" fill="#4a4f57"/><line x1="0" y1="205" x2="600" y2="205" stroke="#f4f4f4" stroke-width="3" stroke-dasharray="18 22"/>` +
        `<g transform="translate(260,230) rotate(-12)"><rect x="-30" y="-14" width="60" height="28" rx="8" fill="#2f6fd6"/><rect x="10" y="-11" width="10" height="22" fill="#1e2b3c"/><circle class="blink" cx="28" cy="-11" r="3.5" fill="#ffae00"/><circle class="blink" cx="28" cy="11" r="3.5" fill="#ffae00"/><circle class="blink" cx="-28" cy="-11" r="3.5" fill="#ffae00"/><circle class="blink" cx="-28" cy="11" r="3.5" fill="#ffae00"/></g>` +
        `<g transform="translate(322,222) rotate(8)"><rect x="-30" y="-14" width="60" height="28" rx="8" fill="#e0312b"/><rect x="-20" y="-11" width="10" height="22" fill="#1e2b3c"/></g>` +
        `<g fill="#ffd400" class="glow"><path d="M290,190 L298,202 L310,196 L304,208 L316,214 L302,216 L300,228 L292,216 L280,220 L286,208 Z"/></g>` +
        `<g transform="translate(110,232)"><path d="M0,-14 L13,9 L-13,9 Z" fill="#ff3b2f" stroke="#fff" stroke-width="2"/></g>` +
        `<g transform="translate(470,90)"><rect x="-34" y="-50" width="68" height="100" rx="12" fill="#111"/><rect x="-28" y="-42" width="56" height="74" rx="6" fill="#e0312b"/><text y="6" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="24" fill="#fff">112</text></g>`;
    },

    calendar(sc) {
      const page = (x, title, day, color) => `<g transform="translate(${x},200)"><rect x="-80" y="-90" width="160" height="180" rx="14" fill="#fff" stroke="#ccd3dd" stroke-width="2"/><rect x="-80" y="-90" width="160" height="46" rx="14" fill="${color}"/><rect x="-80" y="-60" width="160" height="16" fill="${color}"/><text y="-58" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="18" fill="#fff">${title}</text><text y="40" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="64" fill="#1d2430">${day}</text><circle cx="-40" cy="-90" r="6" fill="#9aa6b5"/><circle cx="40" cy="-90" r="6" fill="#9aa6b5"/></g>`;
      const [m1, d1] = (sc.from || 'XI|10').split('|');
      const [m2, d2] = (sc.to || 'III|31').split('|');
      return bg('#eef6ff', '#d3e4f8') + page(160, m1, d1, '#2f6fd6') + `<path d="M260,200 L340,200" stroke="#1d2430" stroke-width="6" marker-end="url(#arrHead)"/>` + page(440, m2, d2, '#e0312b') + (sc.label ? chip(300, 352, tx(sc.label), '#111') : '');
    },

    tired() {
      return bg('#1a1f2e', '#2b3550') +
        `<circle cx="480" cy="80" r="40" fill="#f3f0d6"/><circle cx="496" cy="70" r="36" fill="#1f2638"/>` +
        `<g transform="translate(260,230)"><circle r="80" fill="#f1c9a5"/><path d="M-80,-10 Q-80,-95 0,-95 Q80,-95 80,-10 Q60,-60 0,-62 Q-60,-60 -80,-10 Z" fill="#4a3426"/>` +
        `<path d="M-45,-8 Q-30,2 -15,-8" stroke="#222" stroke-width="5" fill="none"/><path d="M15,-8 Q30,2 45,-8" stroke="#222" stroke-width="5" fill="none"/><ellipse cy="38" rx="18" ry="24" fill="#5a1d1d"/></g>` +
        `<g fill="#cfd6e2" font-family="Inter,Arial" font-weight="900"><text x="370" y="190" font-size="40">Z</text><text x="410" y="150" font-size="30">z</text><text x="440" y="120" font-size="22">z</text></g>`;
    },

    tow(sc) {
      const rope = sc.kind !== 'bar';
      return bg() +
        `<rect x="0" y="150" width="600" height="110" fill="#4a4f57"/><line x1="0" y1="205" x2="600" y2="205" stroke="#f4f4f4" stroke-width="3" stroke-dasharray="18 22"/>` +
        `<g transform="translate(420,228)"><rect x="-40" y="-16" width="80" height="32" rx="9" fill="#2f6fd6"/><rect x="14" y="-13" width="12" height="26" fill="#1e2b3c"/></g>` +
        `<g transform="translate(180,228)"><rect x="-40" y="-16" width="80" height="32" rx="9" fill="#e0312b"/><rect x="14" y="-13" width="12" height="26" fill="#1e2b3c"/>${[[-38, -13], [-38, 13], [38, -13], [38, 13]].map(([x, y]) => `<circle class="blink" cx="${x}" cy="${y}" r="4" fill="#ffae00"/>`).join('')}</g>` +
        (rope
          ? `<path d="M220,228 Q300,240 380,228" stroke="#f2b705" stroke-width="5" fill="none"/><g fill="#e0312b"><path d="M290,236 l10,-14 l6,10 z"/><path d="M320,236 l10,-14 l6,10 z"/></g>`
          : `<rect x="220" y="225" width="160" height="7" fill="#9aa6b5"/>`) +
        `<g><line x1="220" y1="285" x2="380" y2="285" stroke="#111" stroke-width="2.5" marker-start="url(#arrHead)" marker-end="url(#arrHead)" style="stroke:#111"/></g>` +
        chip(300, 330, sc.val || (rope ? '4–6 m' : '≤ 4 m'), '#111');
    },

    vest() {
      return bg('#1a2133', '#33405f') +
        `<g transform="translate(300,210)"><circle cy="-120" r="30" fill="#f1c9a5"/><path d="M-80,-80 L-30,-80 L0,-40 L30,-80 L80,-80 L90,120 L-90,120 Z" fill="#d6f03c"/><rect x="-90" y="10" width="180" height="16" fill="#e8edf3" class="glow"/><rect x="-90" y="50" width="180" height="16" fill="#e8edf3" class="glow"/></g>`;
    },

    aquaplane() {
      return bg('#dfeefc', '#b9d6f2') +
        `<rect x="0" y="250" width="600" height="150" fill="#4a5a6a"/><path d="M0,250 Q75,236 150,250 T300,250 T450,250 T600,250 L600,275 L0,275 Z" fill="#7fb6e8" opacity=".8"/>` +
        `<g transform="translate(300,170)"><circle r="90" fill="#1d1f23"/><circle r="52" fill="#aeb4be"/><circle r="14" fill="#6b727e"/></g>` +
        `<g fill="#7fb6e8"><circle cx="190" cy="230" r="8"/><circle cx="160" cy="210" r="6"/><circle cx="410" cy="230" r="8"/><circle cx="440" cy="210" r="6"/></g>`;
    },

    medical() {
      return bg('#eef7f3', '#cfe9de') +
        `<g transform="translate(200,200)"><rect x="-90" y="-120" width="180" height="240" rx="12" fill="#fff" stroke="#c6d2cc" stroke-width="2"/><rect x="-60" y="-90" width="120" height="14" rx="7" fill="#14a35a"/><g fill="#dde4e0">${[0, 1, 2, 3, 4].map((i) => `<rect x="-60" y="${-56 + i * 26}" width="${120 - (i % 2) * 30}" height="10" rx="5"/>`).join('')}</g><circle cx="45" cy="85" r="22" fill="none" stroke="#14a35a" stroke-width="5"/></g>` +
        `<g transform="translate(430,200)"><rect x="-70" y="-50" width="140" height="100" rx="14" fill="#14a35a"/><rect x="-12" y="-35" width="24" height="70" fill="#fff"/><rect x="-35" y="-12" width="70" height="24" fill="#fff"/></g>`;
    },

    signal(sc) {
      return bg() + `<g transform="translate(300,220)"><rect x="-150" y="-40" width="300" height="80" rx="30" fill="#2f6fd6"/><rect x="40" y="-34" width="40" height="68" fill="#1e2b3c"/>` +
        `<circle class="blink" cx="${sc.side === 'L' ? 140 : 140}" cy="${sc.side === 'L' ? -32 : 32}" r="10" fill="#ffae00"/><circle class="blink" cx="-140" cy="${sc.side === 'L' ? -32 : 32}" r="10" fill="#ffae00"/></g>`;
    }
  };

  function draw(scene, explain) {
    const fn = draws[scene.name];
    if (!fn) return bg() + `<text x="300" y="210" text-anchor="middle" font-size="30">?</text>`;
    let out = fn(scene, explain);
    if (scene.signs) {
      scene.signs.forEach((s, i) => {
        out += `<g transform="translate(${70 + i * 90},70)">${Signs.svg(s, 70)}</g>`;
      });
    }
    if (scene.caption && !scene.label) {
      const text = tx(scene.caption);
      const w = Math.min(560, text.length * 7 + 26);
      out += `<g><rect x="${(W - w) / 2}" y="${H - 34}" width="${w}" height="24" rx="12" fill="rgba(10,14,22,.78)"/><text x="${W / 2}" y="${H - 18}" text-anchor="middle" font-family="Inter,Arial" font-weight="600" font-size="12.5" fill="#fff">${text}</text></g>`;
    }
    return out;
  }

  return Object.freeze({ draw, names: Object.keys(draws) });
});
