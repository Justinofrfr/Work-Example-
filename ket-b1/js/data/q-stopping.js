(() => {
  const t = (en, lt) => ({ en, lt });
  const m = (...xs) => xs.map((x) => t(x + ' m', x + ' m'));
  KET.addQuestions([
    {
      id: 'stp-001', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 420 }, { type: 'dim', x1: 330, x2: 402, y: 290, text: '? m' }], v: [{ id: 'A', you: true, x: 300, y: 232, signal: 'R' }], hl: ['zebra'] },
      q: t('How close before a pedestrian crossing is stopping forbidden?', 'Arčiau kaip kokiu atstumu prieš pėsčiųjų perėją draudžiama sustoti?'),
      a: m(3, 5, 10, 15), c: 1,
      why: t('Stopping is forbidden on a pedestrian crossing and within 5 m before it. On roads with one lane in each direction it is also forbidden within 5 m after it. A stopped car there hides pedestrians from other drivers.', 'Sustoti draudžiama pėsčiųjų perėjose ir arčiau kaip 5 m prieš jas, o keliuose su viena juosta kiekviena kryptimi – ir arčiau kaip 5 m už jų. Sustojęs automobilis užstoja pėsčiuosius.'),
      ref: 'KET p.150.4'
    },
    {
      id: 'stp-002', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 300 }, { type: 'dim', x1: 318, x2: 380, y: 290, text: '5 m' }], v: [{ id: 'A', you: true, x: 400, y: 232 }] },
      q: t('The road has one lane in each direction. May you stop 3 m after the pedestrian crossing?', 'Kelyje yra po vieną eismo juostą kiekviena kryptimi. Ar galite sustoti 3 m už pėsčiųjų perėjos?'),
      a: [t('Yes – only the area before the crossing is restricted', 'Taip – draudžiama tik prieš perėją'), t('No – on such roads stopping is also forbidden within 5 m after the crossing', 'Ne – tokiuose keliuose draudžiama sustoti ir arčiau kaip 5 m už perėjos'), t('Yes, with hazard lights on', 'Taip, įjungus avarinę šviesos signalizaciją')],
      c: 1,
      why: t('On roads with one lane in each direction, stopping is forbidden on the crossing and within 5 m before AND after it.', 'Keliuose, kuriuose yra po vieną kiekvienos krypties juostą, sustoti draudžiama perėjoje ir arčiau kaip 5 m prieš ją ir už jos.'),
      ref: 'KET p.150.4'
    },
    {
      id: 'stp-003', topic: 'stopping',
      scene: { type: 'x', v: [{ id: 'A', you: true, arm: 'E', d: 75, dx: 6, signal: 'R' }], caption: t('How close may you stop to the intersection?', 'Kaip arti sankryžos galima sustoti?') },
      q: t('Unless signs allow it, stopping is forbidden in an intersection and closer to it than…', 'Jei ženklai neleidžia, sustoti draudžiama sankryžoje ir arčiau jos kaip…'),
      a: m(3, 5, 10, 20), c: 1,
      why: t('Stopping is forbidden in intersections and within 5 m of them (unless a sign allows it). Cars there block visibility for drivers turning in and out.', 'Sustoti draudžiama sankryžose ir arčiau kaip 5 m nuo jų (jei to neleidžia kelio ženklai). Ten sustojęs automobilis užstoja matomumą.'),
      ref: 'KET p.150.8'
    },
    {
      id: 'stp-004', topic: 'stopping',
      scene: { type: 'rail', center: 'broken', town: false, items: [{ type: 'rail', x: 470 }, { type: 'dim', x1: 320, x2: 432, y: 290, text: '? m' }], v: [{ id: 'A', you: true, x: 290, y: 232, signal: 'R' }], hl: ['rail'] },
      q: t('How close to a railway level crossing is stopping and parking forbidden?', 'Arčiau kaip kokiu atstumu nuo geležinkelio pervažos draudžiama sustoti ir stovėti?'),
      a: m(10, 25, 50, 100), c: 2,
      why: t('Stopping and parking are forbidden on level crossings and within 50 m of them. (100 m is the overtaking ban before crossings; 10 m is where you stop before the first rail when there is no line or barrier.)', 'Sustoti ir stovėti draudžiama pervažose ir arčiau kaip 50 m nuo jų. (100 m – lenkimo draudimas prieš pervažą, 10 m – mažiausias atstumas iki pirmojo bėgio, kai laukiama traukinio, o „Stop“ linijos ar užtvaro nėra.)'),
      ref: 'KET p.150.1'
    },
    {
      id: 'stp-005', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'busstop', x: 420 }, { type: 'dim', x1: 300, x2: 378, y: 300, text: '? m' }], v: [{ id: 'A', you: true, x: 270, y: 232, signal: 'R' }], hl: ['busstop'] },
      q: t('How close to a public transport stop is stopping forbidden if you would hinder buses?', 'Arčiau kaip kokiu atstumu nuo maršrutinio transporto stotelės draudžiama sustoti, jei trukdytumėte autobusams?'),
      a: m(5, 10, 15, 30), c: 2,
      why: t('Stopping is forbidden within 15 m of the stop area (or the stop sign) where it would obstruct route vehicles.', 'Draudžiama sustoti arčiau kaip 15 m nuo stotelės aikštelės (ar ženklo), jei tai trukdytų maršrutiniam transportui.'),
      ref: 'KET p.150.9'
    },
    {
      id: 'stp-006', topic: 'stopping',
      scene: { type: 'road', center: 'solid', v: [{ id: 'A', you: true, x: 300, y: 232, signal: 'R' }], items: [{ type: 'text', x: 400, y: 216, text: '< 3 m', w: 70 }] },
      q: t('The gap between your stopped car and the solid centre line would be less than 3 m. May you stop here?', 'Tarpas tarp jūsų sustojusio automobilio ir ištisinės linijos būtų mažesnis kaip 3 m. Ar galite čia sustoti?'),
      a: [t('Yes, for up to 5 minutes', 'Taip, iki 5 minučių'), t('No – stopping is forbidden there', 'Ne – sustoti draudžiama'), t('Yes, if the hazard lights are on', 'Taip, jei įjungta avarinė šviesos signalizacija')],
      c: 1,
      why: t('Stopping is forbidden where the distance between the stopped vehicle and a solid line (or the kerb/opposite edge) would be less than 3 m – others could pass you only by crossing the solid line.', 'Sustoti draudžiama, kai tarp sustojusios transporto priemonės ir ištisinės linijos (bortelio ar važiuojamosios dalies krašto) liktų mažiau kaip 3 m – kiti galėtų apvažiuoti tik kirsdami ištisinę liniją.'),
      ref: 'KET p.150.7'
    },
    {
      id: 'stp-007', topic: 'stopping',
      scene: { type: 'view', center: 'solid', signs: [{ s: ['w_curveR'], side: 'right', t: 0.4 }] },
      q: t('Outside a settlement you want to stop just before a bend. The road is visible for less than 100 m in one direction. May you stop?', 'Ne gyvenvietėje norite sustoti prieš posūkį. Kelias vienoje pusėje matomas mažiau kaip 100 m. Ar galite sustoti?'),
      a: [t('Yes, on the right edge', 'Taip, prie dešiniojo krašto'), t('No – stopping is forbidden where visibility is under 100 m', 'Ne – sustoti draudžiama ten, kur kelias matomas mažiau kaip 100 m'), t('Yes, if you set up a warning triangle', 'Taip, pastačius avarinio sustojimo ženklą')],
      c: 1,
      why: t('Outside settlements, stopping is forbidden where the road is visible for less than 100 m in at least one direction (in settlements: less than 50 m). Other drivers would see your car too late.', 'Ne gyvenvietėse sustoti draudžiama ten, kur kelias bent viena kryptimi matomas mažiau kaip 100 m (gyvenvietėse – mažiau kaip 50 m).'),
      ref: 'KET p.150.11'
    },
    {
      id: 'stp-008', topic: 'stopping',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['w_curveL'], side: 'right', t: 0.4 }], objects: [{ t: 0.3, color: 'grey', brake: true }] },
      q: t('In a settlement, stopping is forbidden where the road is visible in at least one direction for less than…', 'Gyvenvietėje sustoti draudžiama, kur kelias bent viena kryptimi matomas mažiau kaip…'),
      a: m(25, 50, 100, 150), c: 1,
      why: t('In settlements the limit is 50 m; outside settlements 100 m.', 'Gyvenvietėse – 50 m, ne gyvenvietėse – 100 m.'),
      ref: 'KET p.150.12'
    },
    {
      id: 'stp-009', topic: 'stopping',
      scene: { type: 'road', center: 'broken', town: false, items: [{ type: 'side', x: 150, y: 150, w: 300, h: 8, fill: '#9aa0a8' }, { type: 'side', x: 150, y: 242, w: 300, h: 8, fill: '#9aa0a8' }, { type: 'text', x: 300, y: 40, text: 'Tiltas / bridge', w: 120 }], v: [{ id: 'A', you: true, x: 300, to: 'S', signal: 'R' }] },
      q: t('May you stop on a bridge to take a photo (no sign allows it)?', 'Ar galite sustoti ant tilto, kad nusifotografuotumėte (ženklai to neleidžia)?'),
      a: [t('Yes, briefly at the right edge', 'Taip, trumpam prie dešiniojo krašto'), t('No – stopping on and under bridges, viaducts and in tunnels is forbidden', 'Ne – sustoti ant tiltų, po jais, ant viadukų ir tuneliuose draudžiama'), t('Yes, with hazard lights on', 'Taip, įjungus avarinę šviesos signalizaciją')],
      c: 1,
      why: t('Stopping is forbidden on and under bridges, viaducts and overpasses (unless a sign allows it) and in tunnels.', 'Sustoti draudžiama ant tiltų, viadukų, estakadų ir po jais (jei ženklai neleidžia), taip pat tuneliuose.'),
      ref: 'KET p.150.3'
    },
    {
      id: 'stp-010', topic: 'stopping',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', items: [{ type: 'text', x: 300, y: 266, text: 'A  (BUS)', w: 90 }, { type: 'sign', x: 120, s: ['busLane'] }], v: [{ id: 'A', you: true, x: 420, lane: 0, signal: 'R' }] },
      q: t('May you stop in a lane reserved for route vehicles (marked "A") to drop off a passenger?', 'Ar galite sustoti maršrutiniam transportui skirtoje juostoje (pažymėtoje „A“), kad išleistumėte keleivį?'),
      a: [t('Yes, for a short moment', 'Taip, trumpam'), t('No – stopping in it is forbidden', 'Ne – joje sustoti draudžiama'), t('Yes, outside rush hours', 'Taip, ne piko metu')],
      c: 1,
      why: t('Stopping in lanes for route vehicles is forbidden. You may only enter such a lane where allowed – e.g. to turn right when it is at the right edge and not separated by a solid line.', 'Maršrutinio transporto juostose sustoti draudžiama. Į ją įvažiuoti galima tik leidžiamais atvejais, pvz., sukant į dešinę, kai ji neatskirta ištisine linija.'),
      ref: 'KET p.150.14, p.182'
    },
    {
      id: 'stp-011', topic: 'stopping',
      scene: { type: 'road', center: 'broken', town: false, weather: 'night', v: [{ id: 'A', you: true, x: 300, y: 232, hazard: true }] },
      q: t('At night on an unlit road you have to stop briefly. What is required?', 'Naktį neapšviestame kelyje turite trumpam sustoti. Ką privalote padaryti?'),
      a: [t('Hazard warning lights on', 'Įjungti avarinę šviesos signalizaciją'), t('Only parking lights', 'Įjungti tik gabaritinius žibintus'), t('Nothing special', 'Nieko ypatingo daryti nereikia')],
      c: 0,
      why: t('On unlit roads in darkness or bad visibility, stopping is allowed only with the hazard lights on, and parking only in parking areas or off the road. If you get out, wear the reflective vest.', 'Neapšviestuose kelio ruožuose tamsiuoju paros metu ar esant blogam matomumui sustoti leidžiama įjungus avarinę šviesos signalizaciją, o stovėti – tik stovėjimo aikštelėse ar už kelio ribų. Išlipę iš transporto priemonės vilkėkite šviesą atspindinčią liemenę.'),
      ref: 'KET p.143, p.91.4, p.22'
    },
    {
      id: 'stp-012', topic: 'stopping',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 320, dir: 'W', y: 166, signal: 'L' }], items: [{ type: 'text', x: 300, y: 40, text: 'Gyvenvietė · 1+1 juosta / town · 1 lane each way', w: 330 }] },
      q: t('In town, on a road with one lane in each direction, may you stop on the left side of the road?', 'Gyvenvietėje, kelyje su viena juosta kiekviena kryptimi, ar galite sustoti kairėje kelio pusėje?'),
      a: [t('Yes', 'Taip'), t('No, only on the right', 'Ne, tik dešinėje'), t('Only on one-way roads', 'Tik vienos krypties keliuose')],
      c: 0,
      why: t('Normally you stop on the right. In settlements you may also stop on the left on one-way roads and on roads with one lane in each direction.', 'Paprastai sustojama dešinėje. Gyvenvietėse sustoti ir stovėti leidžiama ir kairėje pusėje vienos krypties keliuose ir keliuose, kuriuose po vieną kiekvienos krypties juostą.'),
      ref: 'KET p.141, p.142'
    },
    {
      id: 'stp-013', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'side', x: 360, y: 244, w: 70, h: 26, fill: '#8d9198' }, { type: 'text', x: 395, y: 320, text: 'Įvažiavimas / driveway', w: 160 }, { type: 'dim', x1: 300, x2: 355, y: 340, text: '5 m' }], v: [{ id: 'A', you: true, x: 300, y: 232, signal: 'R' }] },
      q: t('Can you stop right next to the entrance of a yard on your side of the road?', 'Ar galite sustoti prie pat įvažiavimo į kiemą savo kelio pusėje?'),
      a: [t('Yes, if nobody is driving out', 'Taip, jei niekas neišvažiuoja'), t('No – not at a driveway and within 5 m of it on that side', 'Ne – prie įvažiavimo ir arčiau kaip 5 m nuo jo toje pusėje draudžiama'), t('Yes, for up to 1 minute', 'Taip, iki 1 minutės')],
      c: 1,
      why: t('Stopping is forbidden at an entrance/exit to an adjacent territory and within 5 m of it, on that side of the road.', 'Draudžiama sustoti prie įvažiavimo į gretimą teritoriją (išvažiavimo iš jos) ir arčiau kaip 5 m nuo jo toje kelio pusėje.'),
      ref: 'KET p.150.15'
    },
    {
      id: 'stp-014', topic: 'stopping',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, items: [{ type: 'sign', x: 120, s: ['speed:70'] }], v: [{ id: 'A', you: true, x: 330, lane: 0, signal: 'R' }] },
      q: t('A road has two lanes in your direction and a 70 km/h limit. May you stop at its edge outside a marked place?', 'Kelyje dvi juostos jūsų kryptimi, leidžiamas greitis 70 km/h. Ar galite sustoti prie krašto ne tam pažymėtoje vietoje?'),
      a: [t('Yes, with the hazard lights on', 'Taip, įjungus avarinę šviesos signalizaciją'), t('No – it is forbidden on such roads except at marked places', 'Ne – tokiuose keliuose draudžiama, išskyrus pažymėtas vietas'), t('Yes, if no sign forbids it', 'Taip, jei ženklas nedraudžia')],
      c: 1,
      why: t('Stopping is forbidden at the side of a road with two or more lanes in one direction where the speed limit is above 50 km/h, except at specially marked places.', 'Draudžiama sustoti kelio pusėje, kurioje yra dvi ar daugiau eismo juostų ir leidžiamas greitis didesnis kaip 50 km/h, išskyrus specialiai pažymėtas vietas.'),
      ref: 'KET p.150.17'
    },
    {
      id: 'stp-015', topic: 'stopping',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 300, y: 208, signal: 'R' }, { x: 240, y: 234, color: 'grey' }, { x: 300, y: 234, color: 'blue' }, { x: 360, y: 234, color: 'green' }], items: [{ type: 'text', x: 300, y: 330, text: '2-a eilė? / second row?', w: 170 }] },
      q: t('All parking spaces along the kerb are taken. May you stop next to them in a second row?', 'Visos vietos prie krašto užimtos. Ar galite sustoti šalia jų antra eile?'),
      a: [t('Yes, for a short stop', 'Taip, trumpam'), t('No – on the carriageway you may stop only in a single row', 'Ne – važiuojamojoje dalyje sustoti leidžiama tik viena eile'), t('Yes, with hazard lights on', 'Taip, įjungus avarinę šviesos signalizaciją')],
      c: 1,
      why: t('Vehicles may stop and park on the carriageway only in a single row.', 'Transporto priemonėms sustoti ir stovėti važiuojamojoje dalyje leidžiama tik viena eile.'),
      ref: 'KET p.144'
    },
    {
      id: 'stp-016', topic: 'stopping',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 300, y: 256 }], items: [{ type: 'text', x: 300, y: 340, text: 'Šaligatvis / pavement', w: 160 }] },
      q: t('No sign allows it. May you park with two wheels on the pavement?', 'Ženklai to neleidžia. Ar galite stovėti dviem ratais užvažiavę ant šaligatvio?'),
      a: [t('Yes, if pedestrians can still pass', 'Taip, jei pėstieji gali praeiti'), t('No – stopping on pavements is forbidden unless signs allow it', 'Ne – sustoti ant šaligatvių draudžiama, jei to neleidžia ženklai'), t('Yes, at night', 'Taip, naktį')],
      c: 1,
      why: t('Stopping and parking on pavements (sidewalks), lawns and playgrounds is forbidden, unless road signs allow it.', 'Sustoti ir stovėti ant šaligatvių, vejų, žaidimų aikštelių draudžiama, jei to neleidžia kelio ženklai.'),
      ref: 'KET p.150.5'
    }
  ]);
})();
