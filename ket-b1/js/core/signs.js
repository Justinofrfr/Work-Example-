KET.define('Signs', [], () => {
  const RED = '#d0202e';
  const BLUE = '#1d5fb8';
  const INK = '#111';
  const WHITE = '#fff';
  const YEL = '#f6c400';

  const tri = (inner) =>
    `<path d="M0,-28 L28,21 L-28,21 Z" fill="${RED}" stroke="#7a0f17" stroke-width="0.8" stroke-linejoin="round"/>` +
    `<path d="M0,-17.5 L18.8,15.2 L-18.8,15.2 Z" fill="${WHITE}"/>` +
    `<g transform="translate(0,3.5) scale(0.62)">${inner}</g>`;

  const ring = (inner, bg = WHITE) =>
    `<circle r="28" fill="${RED}" stroke="#7a0f17" stroke-width="0.8"/><circle r="21.5" fill="${bg}"/>${inner}`;

  const blueCircle = (inner) =>
    `<circle r="28" fill="${BLUE}" stroke="#0d3570" stroke-width="0.8"/><circle r="26.5" fill="none" stroke="#fff" stroke-width="1"/>${inner}`;

  const blueSquare = (inner, w = 56, h = 56, color = BLUE) =>
    `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="${color}" stroke="#0d3570" stroke-width="0.8"/>` +
    `<rect x="${-w / 2 + 2.5}" y="${-h / 2 + 2.5}" width="${w - 5}" height="${h - 5}" rx="3.5" fill="none" stroke="#fff" stroke-width="1.2"/>${inner}`;

  const arrow = (fill, rot = 0, sx = 1) =>
    `<path transform="rotate(${rot}) scale(${sx})" d="M0,-17 L9,-6 L3.5,-6 L3.5,15 L-3.5,15 L-3.5,-6 L-9,-6 Z" fill="${fill}"/>`;

  const person = (fill = INK, s = 1) =>
    `<g transform="scale(${s})" fill="${fill}" stroke="${fill}" stroke-linecap="round" stroke-linejoin="round">` +
    `<circle cx="1" cy="-15" r="3.6" stroke="none"/>` +
    `<path d="M0.5,-10 L-1.5,2" stroke-width="5.2" fill="none"/>` +
    `<path d="M-1.5,2 L-7,13 M-1.5,2 L5,12" stroke-width="3.6" fill="none"/>` +
    `<path d="M0,-8 L-7,-1 M0,-8 L7,-3" stroke-width="3" fill="none"/></g>`;

  const child = (x, s, fill = INK) =>
    `<g transform="translate(${x},0) scale(${s})">${person(fill)}</g>`;

  const carIcon = (fill = INK) =>
    `<g fill="${fill}"><path d="M-11,2 L-9,-5 Q-8,-8 -5,-8 L5,-8 Q8,-8 9,-5 L11,2 Q12,3 12,5 L12,9 L-12,9 L-12,5 Q-12,3 -11,2 Z"/>` +
    `<path d="M-6.5,-5.5 L6.5,-5.5 L8,0 L-8,0 Z" fill="#fff"/><circle cx="-7" cy="9" r="3"/><circle cx="7" cy="9" r="3"/></g>`;

  const defs = {
    giveway: () =>
      `<path d="M-30,-24 L30,-24 L0,28 Z" fill="${RED}" stroke="#7a0f17" stroke-width="0.8" stroke-linejoin="round"/>` +
      `<path d="M-19.5,-17.5 L19.5,-17.5 L0,16.5 Z" fill="#fff"/>`,

    stop: () => {
      const p = [];
      for (let i = 0; i < 8; i++) {
        const a = Math.PI / 8 + (i * Math.PI) / 4;
        p.push((Math.cos(a) * 29).toFixed(2) + ',' + (Math.sin(a) * 29).toFixed(2));
      }
      return `<polygon points="${p.join(' ')}" fill="${RED}" stroke="#fff" stroke-width="2.2"/>` +
        `<text y="6.5" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="17" fill="#fff" letter-spacing="0.5">STOP</text>`;
    },

    main: () =>
      `<rect x="-20" y="-20" width="40" height="40" transform="rotate(45)" fill="#fff" stroke="#333" stroke-width="0.8"/>` +
      `<rect x="-13.5" y="-13.5" width="27" height="27" transform="rotate(45)" fill="${YEL}"/>`,

    mainEnd: () =>
      defs.main() + `<g stroke="#111" stroke-width="2"><path d="M-12,12 L12,-12"/><path d="M-9,15 L15,-9" stroke-width="1"/><path d="M-15,9 L9,-15" stroke-width="1"/></g>`,

    oncomingPriority: () =>
      ring(`<path d="M-7,-15 L-1,-7 L-4.5,-7 L-4.5,15 L-9.5,15 L-9.5,-7 L-13,-7 Z" fill="${RED}"/>` +
        `<path d="M7,15 L13,7 L9.5,7 L9.5,-15 L4.5,-15 L4.5,7 L1,7 Z" fill="${INK}"/>`),

    priorityOverOncoming: () =>
      blueSquare(`<path d="M-7,-16 L-0.5,-7 L-4.5,-7 L-4.5,16 L-9.5,16 L-9.5,-7 L-13.5,-7 Z" fill="#fff"/>` +
        `<path d="M8,16 L13.5,8 L10,8 L10,-14 L6,-14 L6,8 L2.5,8 Z" fill="${RED}"/>`),

    noEntry: () => `<circle r="28" fill="${RED}" stroke="#7a0f17" stroke-width="0.8"/><rect x="-19" y="-5" width="38" height="10" fill="#fff"/>`,

    noVehicles: () => ring(''),

    noOvertake: () =>
      ring(`<g transform="translate(-8,1) scale(0.62)">${carIcon(RED)}</g><g transform="translate(8,1) scale(0.62)">${carIcon(INK)}</g>`),

    noOvertakeEnd: () =>
      `<circle r="28" fill="#fff" stroke="#999" stroke-width="1"/><g opacity="0.55"><g transform="translate(-8,1) scale(0.62)">${carIcon('#666')}</g><g transform="translate(8,1) scale(0.62)">${carIcon('#666')}</g></g>` +
      `<g stroke="#222" stroke-width="1.4"><path d="M-17,17 L17,-17"/><path d="M-14,20 L20,-14"/><path d="M-20,14 L14,-20"/></g>`,

    speed: (n) =>
      ring(`<text y="${String(n).length > 2 ? 7 : 8}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${String(n).length > 2 ? 19 : 23}" fill="${INK}">${n}</text>`),

    speedEnd: (n) =>
      `<circle r="28" fill="#fff" stroke="#999" stroke-width="1"/><text y="8" text-anchor="middle" font-family="Arial" font-weight="700" font-size="22" fill="#888">${n}</text>` +
      `<g stroke="#222" stroke-width="1.4"><path d="M-17,17 L17,-17"/><path d="M-14,20 L20,-14"/><path d="M-20,14 L14,-20"/></g>`,

    endAll: () =>
      `<circle r="28" fill="#fff" stroke="#999" stroke-width="1"/><g stroke="#222" stroke-width="1.3"><path d="M-17,17 L17,-17"/><path d="M-14,20 L20,-14"/><path d="M-20,14 L14,-20"/><path d="M-10,22 L22,-10"/><path d="M-22,10 L10,-22"/></g>`,

    noStop: () =>
      `<circle r="28" fill="${RED}"/><circle r="21.5" fill="${BLUE}"/><g stroke="${RED}" stroke-width="5.5"><path d="M-15,-15 L15,15"/><path d="M15,-15 L-15,15"/></g>`,

    noPark: () =>
      `<circle r="28" fill="${RED}"/><circle r="21.5" fill="${BLUE}"/><path d="M-15,-15 L15,15" stroke="${RED}" stroke-width="5.5"/>`,

    noLeft: () =>
      ring(`<path d="M7,17 L7,-3 Q7,-9 1,-9 L-6,-9 L-6,-15 L-15,-5 L-6,5 L-6,-1 L-1,-1 Q-1,-1 -1,3 L-1,17 Z" fill="${INK}"/><path d="M-15,-15 L15,15" stroke="${RED}" stroke-width="4.5"/>`),

    noRight: () =>
      ring(`<g transform="scale(-1,1)"><path d="M7,17 L7,-3 Q7,-9 1,-9 L-6,-9 L-6,-15 L-15,-5 L-6,5 L-6,-1 L-1,-1 Q-1,-1 -1,3 L-1,17 Z" fill="${INK}"/></g><path d="M15,-15 L-15,15" stroke="${RED}" stroke-width="4.5"/>`),

    noU: () =>
      ring(`<path d="M7,16 L7,-4 Q7,-13 -1,-13 Q-9,-13 -9,-4 L-9,4 L-14,4 L-6,14 L2,4 L-3,4 L-3,-4 Q-3,-7 -1,-7 Q1,-7 1,-4 L1,16 Z" fill="${INK}"/><path d="M-15,-15 L15,15" stroke="${RED}" stroke-width="4.5"/>`),

    noHorn: () =>
      ring(`<path d="M-12,-4 L-6,-4 L4,-11 L4,11 L-6,4 L-12,4 Z" fill="${INK}"/><path d="M7,-6 Q11,0 7,6" stroke="${INK}" stroke-width="2" fill="none"/><path d="M-15,-15 L15,15" stroke="${RED}" stroke-width="4.5"/>`),

    noPed: () => ring(`${person(INK, 0.85)}<path d="M-15,-15 L15,15" stroke="${RED}" stroke-width="4.5"/>`),

    aheadOnly: () => blueCircle(arrow('#fff')),
    turnRight: () => blueCircle(`<path d="M-6,17 L-6,-1 Q-6,-8 1,-8 L5,-8 L5,-15 L15,-4.5 L5,6 L5,-1 L2,-1 Q1,-1 1,1 L1,17 Z" fill="#fff"/>`),
    turnLeft: () => blueCircle(`<g transform="scale(-1,1)"><path d="M-6,17 L-6,-1 Q-6,-8 1,-8 L5,-8 L5,-15 L15,-4.5 L5,6 L5,-1 L2,-1 Q1,-1 1,1 L1,17 Z" fill="#fff"/></g>`),
    aheadOrRight: () => blueCircle(`<path d="M-5,18 L-5,-6 L-10,-6 L-2,-17 L6,-6 L1,-6 L1,4 Q1,0 5,0 L8,0 L8,-5 L16,3 L8,11 L8,6 L5,6 Q1,6 1,10 L1,18 Z" fill="#fff"/>`),
    aheadOrLeft: () => blueCircle(`<g transform="scale(-1,1)"><path d="M-5,18 L-5,-6 L-10,-6 L-2,-17 L6,-6 L1,-6 L1,4 Q1,0 5,0 L8,0 L8,-5 L16,3 L8,11 L8,6 L5,6 Q1,6 1,10 L1,18 Z" fill="#fff"/></g>`),
    keepRight: () => blueCircle(`<path d="M-11,-11 L5,5 L5,-2 L11,-2 L11,11 L-2,11 L-2,5 L5,5" fill="none"/><path d="M-12,-8 L-8,-12 L6,2 L6,-4 L12,-4 L12,12 L-4,12 L-4,6 L2,6 Z" fill="#fff"/>`),
    roundabout: () =>
      blueCircle([0, 120, 240].map((r) =>
        `<g transform="rotate(${r})"><path d="M-2,-17 A16,16 0 0 1 13,-8 L16,-10 L16,0 L7,-3 L10,-5 A12,12 0 0 0 -2,-12 Z" fill="#fff"/></g>`).join('')),

    oneWay: () => blueSquare(`<path d="M0,-21 L10,-8 L4,-8 L4,21 L-4,21 L-4,-8 L-10,-8 Z" fill="#fff"/>`),

    pedCrossing: () =>
      blueSquare(`<path d="M0,-22 L22,18 L-22,18 Z" fill="#fff"/>` +
        `<g transform="translate(0,4) scale(0.95)">${person(INK, 0.95)}</g>` +
        `<g fill="${INK}"><rect x="-17" y="19.5" width="5" height="2"/><rect x="-8" y="19.5" width="5" height="2"/><rect x="1" y="19.5" width="5" height="2"/><rect x="10" y="19.5" width="5" height="2"/></g>`),

    parking: () => blueSquare(`<text y="14" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" fill="#fff">P</text>`),

    deadEnd: () => blueSquare(`<rect x="-4" y="-4" width="8" height="24" fill="#fff"/><rect x="-15" y="-16" width="30" height="12" fill="${RED}"/>`),

    busStop: () =>
      blueSquare(`<rect x="-18" y="-13" width="36" height="22" rx="4" fill="#fff"/><g fill="${BLUE}"><rect x="-14" y="-9" width="8" height="8" rx="1"/><rect x="-4" y="-9" width="8" height="8" rx="1"/><rect x="6" y="-9" width="8" height="8" rx="1"/></g><circle cx="-10" cy="11" r="4" fill="#fff" stroke="${BLUE}" stroke-width="2"/><circle cx="10" cy="11" r="4" fill="#fff" stroke="${BLUE}" stroke-width="2"/>`),

    residential: () =>
      blueSquare(
        `<path d="M-24,2 L-14,-8 L-4,2 L-4,14 L-24,14 Z" fill="#fff"/>` +
        `<rect x="-18" y="6" width="5" height="8" fill="${BLUE}"/>` +
        `<g transform="translate(5,-4) scale(0.5)">${person('#fff')}</g><g transform="translate(15,-1) scale(0.36)">${person('#fff')}</g>` +
        `<circle cx="10" cy="8" r="2.2" fill="#fff"/><g transform="translate(13,15) scale(0.36)">${carIcon('#fff')}</g>`, 62, 50),

    residentialEnd: () =>
      defs.residential() + `<path d="M-30,24 L30,-24" stroke="${RED}" stroke-width="4"/>`,

    motorway: (color) =>
      blueSquare(`<g fill="#fff"><path d="M-3,22 L-14,-6 Q-15,-12 -10,-12 L-7,-12 L-1,22 Z"/><path d="M3,22 L14,-6 Q15,-12 10,-12 L7,-12 L1,22 Z"/>` +
        `<rect x="-20" y="-20" width="40" height="5" rx="2"/><rect x="-16" y="-15" width="3" height="5"/><rect x="13" y="-15" width="3" height="5"/></g>`, 56, 56, color || '#0a7d3b'),

    busLane: () =>
      blueSquare(`<rect x="-3" y="-22" width="2" height="44" fill="#fff"/><text x="11" y="5" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#fff">BUS</text><path d="M-14,-12 L-8,-20 L-2,-12 L-6,-12 L-6,12 L-10,12 L-10,-12 Z" fill="#fff" transform="translate(-4,6)"/>`),

    w_minor: () => tri(`<rect x="-4" y="-22" width="8" height="40" fill="${INK}"/><rect x="-18" y="-3" width="36" height="5" fill="${INK}"/>`),
    w_minorR: () => tri(`<rect x="-4" y="-22" width="8" height="40" fill="${INK}"/><rect x="0" y="-3" width="18" height="5" fill="${INK}"/>`),
    w_minorL: () => tri(`<rect x="-4" y="-22" width="8" height="40" fill="${INK}"/><rect x="-18" y="-3" width="18" height="5" fill="${INK}"/>`),
    w_round: () => tri([0, 120, 240].map((r) => `<g transform="rotate(${r})"><path d="M-2,-17 A16,16 0 0 1 13,-8 L16,-10 L16,0 L7,-3 L10,-5 A12,12 0 0 0 -2,-12 Z" fill="${INK}"/></g>`).join('')),
    w_lights: () => tri(`<rect x="-7" y="-22" width="14" height="38" rx="4" fill="${INK}"/><circle cy="-14" r="4.2" fill="${RED}"/><circle cy="-3" r="4.2" fill="${YEL}"/><circle cy="8" r="4.2" fill="#18a54a"/>`),
    w_children: () => tri(`${child(-6, 1)}${child(9, 0.78)}`),
    w_ped: () => tri(`${person(INK, 1.15)}`),
    w_cyclists: () => tri(`<g stroke="${INK}" stroke-width="2.6" fill="none"><circle cx="-11" cy="10" r="7"/><circle cx="11" cy="10" r="7"/><path d="M-11,10 L-3,-3 L8,-3 L11,10 M-3,-3 L0,10 L8,-3 M-5,-8 L-1,-8"/></g><circle cx="2" cy="-14" r="3.2" fill="${INK}"/>`),
    w_works: () => tri(`<circle cx="4" cy="-16" r="3.6" fill="${INK}"/><path d="M3,-11 L-2,4 L4,16 M-2,4 L-9,15 M2,-8 L-10,-2 L-15,8" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M6,8 L20,16 L8,16 Z" fill="${INK}"/>`),
    w_slippery: () => tri(`<g transform="translate(0,-6) scale(0.9)">${carIcon(INK)}</g><path d="M-14,16 Q-8,6 -3,16 M3,16 Q8,6 14,16" stroke="${INK}" stroke-width="2.4" fill="none"/>`),
    w_curveR: () => tri(`<path d="M-6,18 L-6,0 Q-6,-10 4,-14 L4,-19 L13,-10 L4,-3 L4,-8 Q0,-6 0,0 L0,18 Z" fill="${INK}"/>`),
    w_curveL: () => tri(`<g transform="scale(-1,1)"><path d="M-6,18 L-6,0 Q-6,-10 4,-14 L4,-19 L13,-10 L4,-3 L4,-8 Q0,-6 0,0 L0,18 Z" fill="${INK}"/></g>`),
    w_narrow: () => tri(`<path d="M-12,-22 L-12,-6 L-6,4 L-6,18 L-2,18 L-2,4 L-8,-6 L-8,-22 Z M12,-22 L12,-6 L6,4 L6,18 L2,18 L2,4 L8,-6 L8,-22 Z" fill="${INK}"/>`),
    w_deer: () => tri(`<path d="M-15,12 L-12,0 Q-10,-5 -2,-5 L8,-5 L13,-15 L16,-14 L12,-5 Q16,-3 14,2 L10,2 L8,12 L5,12 L5,4 L-6,4 L-9,12 Z M12,-16 L9,-22 M14,-15 L18,-21" fill="${INK}" stroke="${INK}" stroke-width="1.4"/>`),
    w_rail_barrier: () => tri(`<g fill="${INK}"><rect x="-17" y="-8" width="34" height="5"/><rect x="-17" y="4" width="34" height="5"/><rect x="-15" y="-12" width="4" height="28"/><rect x="-2" y="-12" width="4" height="28"/><rect x="11" y="-12" width="4" height="28"/></g>`),
    w_rail: () => tri(`<g fill="${INK}"><rect x="-17" y="-2" width="30" height="13" rx="2"/><rect x="2" y="-14" width="12" height="13"/><rect x="-14" y="-10" width="5" height="9"/><circle cx="-11" cy="13" r="4"/><circle cx="0" cy="13" r="4"/><circle cx="10" cy="13" r="4"/><path d="M13,8 L19,15 L13,15 Z"/></g>`),
    w_danger: () => tri(`<rect x="-3.5" y="-20" width="7" height="25" rx="2" fill="${INK}"/><circle cy="13" r="4" fill="${INK}"/>`),
    w_bumps: () => tri(`<path d="M-20,14 Q-14,-2 -7,14 Q0,-2 7,14 Q14,-2 20,14 Z" fill="${INK}"/>`),
    w_twoway: () => tri(`<path d="M-6,-20 L1,-10 L-3.5,-10 L-3.5,18 L-8.5,18 L-8.5,-10 L-13,-10 Z" fill="${INK}"/><path d="M6,20 L13,10 L8.5,10 L8.5,-18 L3.5,-18 L3.5,10 L-1,10 Z" fill="${INK}"/>`),
    w_descent: () => tri(`<path d="M-20,-14 L20,16 L-20,16 Z" fill="${INK}"/><text x="7" y="-4" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="${INK}">10%</text>`),
    w_tram: () => tri(`<rect x="-14" y="-10" width="28" height="22" rx="4" fill="${INK}"/><rect x="-10" y="-6" width="20" height="8" fill="#fff"/><path d="M0,-10 L-6,-20 L6,-20" stroke="${INK}" stroke-width="2" fill="none"/><circle cx="-8" cy="14" r="2.6" fill="${INK}"/><circle cx="8" cy="14" r="2.6" fill="${INK}"/>`),
    w_queue: () => tri(`<g transform="translate(0,-9) scale(0.7)">${carIcon(INK)}</g><g transform="translate(0,9) scale(0.7)">${carIcon(INK)}</g>`),

    railCross: () =>
      `<g transform="rotate(35)"><rect x="-30" y="-5" width="60" height="10" fill="#fff" stroke="${RED}" stroke-width="2"/><rect x="-24" y="-5" width="10" height="10" fill="${RED}"/><rect x="-4" y="-5" width="8" height="10" fill="${RED}"/><rect x="14" y="-5" width="10" height="10" fill="${RED}"/></g>` +
      `<g transform="rotate(-35)"><rect x="-30" y="-5" width="60" height="10" fill="#fff" stroke="${RED}" stroke-width="2"/><rect x="-24" y="-5" width="10" height="10" fill="${RED}"/><rect x="14" y="-5" width="10" height="10" fill="${RED}"/></g>`,

    plate: (text) => {
      const w = Math.max(44, String(text).length * 7.4 + 12);
      return `<rect x="${-w / 2}" y="-11" width="${w}" height="22" rx="3" fill="#fff" stroke="#222" stroke-width="1.5"/><text y="5" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12.5" fill="#111">${text}</text>`;
    },

    plateArrowRight: () =>
      `<rect x="-26" y="-11" width="52" height="22" rx="3" fill="#fff" stroke="#222" stroke-width="1.5"/><path d="M-16,2 L10,2 L10,7 L18,0 L10,-7 L10,-2 L-16,-2 Z" fill="#111"/>`,

    greenArrow: () =>
      `<rect x="-18" y="-14" width="36" height="28" rx="3" fill="#2f2f2f"/><rect x="-15" y="-11" width="30" height="22" rx="2" fill="#fff"/><path d="M-10,2.5 L4,2.5 L4,8 L12,0 L4,-8 L4,-2.5 L-10,-2.5 Z" fill="#14a33f"/>`
  };

  const names = {
    giveway: ['Give way', 'Duoti kelią'],
    stop: ['STOP – stop and give way', 'STOP – sustoti ir duoti kelią'],
    main: ['Main road', 'Pagrindinis kelias'],
    mainEnd: ['End of main road', 'Pagrindinio kelio pabaiga'],
    oncomingPriority: ['Priority for oncoming traffic', 'Pirmumas priešpriešiniam eismui'],
    priorityOverOncoming: ['Priority over oncoming traffic', 'Pirmumas prieš priešpriešinį eismą'],
    noEntry: ['No entry', 'Įvažiuoti draudžiama'],
    noVehicles: ['Road closed to all vehicles', 'Eismas draudžiamas'],
    noOvertake: ['No overtaking', 'Lenkti draudžiama'],
    noOvertakeEnd: ['End of no-overtaking', 'Lenkimo draudimo pabaiga'],
    speed: ['Speed limit', 'Ribotas greitis'],
    speedEnd: ['End of speed limit', 'Greičio ribojimo pabaiga'],
    endAll: ['End of all restrictions', 'Apribojimų pabaiga'],
    noStop: ['No stopping', 'Sustoti draudžiama'],
    noPark: ['No parking', 'Stovėti draudžiama'],
    noLeft: ['No left turn', 'Sukti į kairę draudžiama'],
    noRight: ['No right turn', 'Sukti į dešinę draudžiama'],
    noU: ['No U-turn', 'Apsisukti draudžiama'],
    noHorn: ['No sound signals', 'Garso signalas draudžiamas'],
    noPed: ['No pedestrians', 'Pėsčiųjų eismas draudžiamas'],
    aheadOnly: ['Ahead only', 'Važiuoti tiesiai'],
    turnRight: ['Turn right', 'Važiuoti į dešinę'],
    turnLeft: ['Turn left', 'Važiuoti į kairę'],
    aheadOrRight: ['Ahead or right', 'Važiuoti tiesiai arba į dešinę'],
    aheadOrLeft: ['Ahead or left', 'Važiuoti tiesiai arba į kairę'],
    keepRight: ['Pass on the right', 'Apvažiuoti kliūtį iš dešinės'],
    roundabout: ['Roundabout (traffic circulates)', 'Eismas ratu'],
    oneWay: ['One-way traffic', 'Vienpusis eismas'],
    pedCrossing: ['Pedestrian crossing', 'Pėsčiųjų perėja'],
    parking: ['Parking', 'Stovėjimo aikštelė'],
    deadEnd: ['Dead end', 'Akligatvis'],
    busStop: ['Bus stop', 'Autobuso stotelė'],
    residential: ['Residential zone', 'Gyvenamoji zona'],
    residentialEnd: ['End of residential zone', 'Gyvenamosios zonos pabaiga'],
    motorway: ['Motorway', 'Automagistralė'],
    busLane: ['Bus lane', 'Eismo juosta maršrutiniam transportui'],
    w_minor: ['Crossroads with a minor road', 'Sankryža su šalutiniu keliu'],
    w_minorR: ['Side road on the right', 'Šalutinio kelio prijungimas iš dešinės'],
    w_minorL: ['Side road on the left', 'Šalutinio kelio prijungimas iš kairės'],
    w_round: ['Roundabout ahead', 'Žiedinė sankryža (įspėjamasis)'],
    w_lights: ['Traffic lights ahead', 'Šviesoforinis reguliavimas'],
    w_children: ['Children', 'Vaikai'],
    w_ped: ['Pedestrian crossing ahead', 'Pėsčiųjų perėja (įspėjamasis)'],
    w_cyclists: ['Cyclists', 'Dviratininkai'],
    w_works: ['Road works', 'Kelio darbai'],
    w_slippery: ['Slippery road', 'Slidus kelias'],
    w_curveR: ['Bend to the right', 'Pavojingas posūkis į dešinę'],
    w_curveL: ['Bend to the left', 'Pavojingas posūkis į kairę'],
    w_narrow: ['Road narrows', 'Kelias siaurėja'],
    w_deer: ['Wild animals', 'Laukiniai gyvūnai'],
    w_rail_barrier: ['Level crossing with barrier', 'Geležinkelio pervaža su užtvaru'],
    w_rail: ['Level crossing without barrier', 'Geležinkelio pervaža be užtvaro'],
    w_danger: ['Other danger', 'Kiti pavojai'],
    w_bumps: ['Uneven road', 'Nelygus kelias'],
    w_twoway: ['Two-way traffic', 'Dvipusis eismas'],
    w_descent: ['Steep descent', 'Status nuokalnis'],
    w_tram: ['Tram crossing', 'Tramvajus'],
    w_queue: ['Traffic queues likely', 'Eismo kamštis'],
    railCross: ['Railway crossing (St Andrew’s cross)', 'Geležinkelio pervaža (Andriejaus kryžius)'],
    greenArrow: ['Green arrow plate on traffic light', 'Lentelė su žalia rodykle'],
    plate: ['Additional plate', 'Papildoma lentelė'],
    plateArrowRight: ['Direction plate', 'Krypties lentelė']
  };

  function svg(spec, size = 60) {
    const str = String(spec); const i = str.indexOf(':'); const key = i < 0 ? str : str.slice(0, i); const arg = i < 0 ? undefined : str.slice(i + 1);
    const fn = defs[key];
    if (!fn) return `<circle r="26" fill="#ccc"/><text y="5" text-anchor="middle" font-size="12">?</text>`;
    const scale = size / 60;
    return `<g class="sign sign-${key}" transform="scale(${scale})">${fn(arg)}</g>`;
  }

  function standalone(spec, px = 120) {
    return `<svg class="sign-standalone" viewBox="-32 -32 64 64" width="${px}" height="${px}" aria-hidden="true">${svg(spec)}</svg>`;
  }

  function name(spec, lang) {
    const str = String(spec); const i = str.indexOf(':'); const key = i < 0 ? str : str.slice(0, i); const arg = i < 0 ? undefined : str.slice(i + 1);
    const n = names[key];
    if (!n) return key;
    const label = lang === 'lt' ? n[1] : n[0];
    return arg && key !== 'plate' ? `${label} (${arg})` : label;
  }

  return Object.freeze({ svg, standalone, name, keys: Object.keys(defs) });
});
