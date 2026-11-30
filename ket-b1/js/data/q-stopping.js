(() => {
  const t = (en, lt) => ({ en, lt });
  const WHERE = t('Where is stopping forbidden here?', 'Kur šioje situacijoje sustoti draudžiama?');
  KET.addQuestions([
    {
      id: 'stp-001', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 300 }, { type: 'dim', x1: 220, x2: 282, y: 285, text: '? m' }, { type: 'dim', x1: 318, x2: 380, y: 285, text: '? m' }, { type: 'text', x: 300, y: 40, text: 'Gyvenvietė · 1+1 juosta', w: 180 }], v: [{ id: 'A', you: true, x: 140, signal: 'R' }], hl: ['zebra'] },
      q: t('A road with one lane in each direction. Where may you NOT stop?', 'Kelyje po vieną eismo juostą kiekviena kryptimi. Kur sustoti draudžiama?'),
      a: [t('3 m before the pedestrian crossing', '3 m prieš pėsčiųjų perėją'), t('3 m after the pedestrian crossing', '3 m už pėsčiųjų perėjos'), t('8 m before the pedestrian crossing', '8 m prieš pėsčiųjų perėją'), t('7 m after the pedestrian crossing', '7 m už pėsčiųjų perėjos')],
      c: [0, 1],
      why: t('Stopping is forbidden on a crossing and within 5 m before it; on roads with one lane in each direction also within 5 m after it (p.150.4). So 3 m before and 3 m after are both forbidden. 8 m before and 7 m after are further than 5 m, so stopping there is allowed.',
        'Sustoti draudžiama perėjoje ir arčiau kaip 5 m prieš ją, o keliuose su viena kiekvienos krypties eismo juosta – ir arčiau kaip 5 m už jos (150.4 p.). Todėl 3 m prieš ir 3 m už perėjos sustoti draudžiama. 8 m prieš ir 7 m už perėjos – toliau kaip 5 m, ten sustoti galima.'),
      ref: 'KET p.150.4'
    },
    {
      id: 'stp-002', topic: 'stopping',
      scene: { type: 'road', lanes: [2, 2], center: 'solid', items: [{ type: 'zebra', x: 300 }, { type: 'sign', x: 90, s: ['speed:50'], key: 's50' }, { type: 'text', x: 300, y: 40, text: 'Gyvenvietė · 2+2 juostos', w: 190 }], v: [{ id: 'A', you: true, x: 160, lane: 0, signal: 'R' }], hl: ['zebra'] },
      q: t('In a town, two lanes in each direction, 50 km/h. Where is stopping at the right edge forbidden?', 'Gyvenvietėje po dvi eismo juostas kiekviena kryptimi, leidžiama 50 km/h. Kur prie dešiniojo krašto sustoti draudžiama?'),
      a: [t('3 m before the pedestrian crossing', '3 m prieš pėsčiųjų perėją'), t('3 m after the pedestrian crossing', '3 m už pėsčiųjų perėjos'), t('6 m before the pedestrian crossing', '6 m prieš pėsčiųjų perėją'), t('6 m after the pedestrian crossing', '6 m už pėsčiųjų perėjos')],
      c: 0,
      why: t('Within 5 m before a crossing stopping is always forbidden, so 3 m before is wrong. The 5 m ban AFTER the crossing applies only on roads with one lane in each direction – here there are two, so 3 m after is allowed. 6 m before and after are outside the 5 m zone. The two-lane ban of p.150.17 applies only above 50 km/h, not here.',
        '5 m prieš perėją sustoti draudžiama visada, todėl 3 m prieš – negalima. Draudimas 5 m UŽ perėjos taikomas tik keliuose su viena kiekvienos krypties juosta, o čia jų po dvi, tad 3 m už perėjos sustoti galima. 6 m prieš ir už – už 5 m zonos ribų. 150.17 p. draudimas kelyje su dviem juostomis taikomas tik kai leidžiama daugiau kaip 50 km/h.'),
      ref: 'KET p.150.4, p.150.17'
    },
    {
      id: 'stp-003', topic: 'stopping',
      scene: { type: 'x', v: [{ id: 'A', you: true, arm: 'S', d: 110, dx: 10, signal: 'R' }], caption: t('No signs at this intersection', 'Šioje sankryžoje kelio ženklų nėra') },
      q: WHERE,
      a: [t('4 m before the intersection, no signs at all', '4 m iki sankryžos, kur jokių ženklų nėra'), t('4 m after the intersection, no signs at all', '4 m už sankryžos, kur jokių ženklų nėra'), t('4 m before it, sign 528 marks parking', '4 m iki sankryžos, kur yra ženklas Nr. 528'), t('7 m before the intersection, no signs at all', '7 m iki sankryžos, kur jokių ženklų nėra')],
      c: [0, 1],
      why: t('Stopping is forbidden in an intersection and within 5 m of it – before and after it (p.150.8), so both 4 m positions without signs are forbidden. The exception: where signs indicating a parking place (e.g. 528 “Parking place”) allow it, so that option is legal. 7 m is outside the 5 m zone.',
        'Sustoti draudžiama sankryžoje ir arčiau kaip 5 m nuo jos – ir prieš ją, ir už jos (150.8 p.), todėl abi 4 m vietos be ženklų draudžiamos. Išimtis – kai stovėti leidžia stovėjimo vietą nurodantys ženklai (pvz., Nr. 528 „Stovėjimo vieta“), tad toks variantas leidžiamas. 7 m – už 5 m zonos.'),
      ref: 'KET p.150.8; Annex 1, sign 528'
    },
    {
      id: 'stp-004', topic: 'stopping',
      scene: { type: 'rail', center: 'broken', town: false, items: [{ type: 'rail', x: 470 }, { type: 'dim', x1: 300, x2: 432, y: 290, text: '40 m' }], v: [{ id: 'A', you: true, x: 240, y: 232, signal: 'R' }], hl: ['rail'] },
      q: t('You are 40 m from a level crossing outside a settlement. What is forbidden here?', 'Esate 40 m nuo geležinkelio pervažos ne gyvenvietėje. Kas čia draudžiama?'),
      a: [t('Stopping briefly to let a passenger out', 'Trumpam sustoti išlaipinti keleivį'), t('Leaving the car parked at the edge', 'Palikti automobilį stovėti prie krašto'), t('Overtaking a slow tractor ahead', 'Lenkti priekyje lėtai važiuojantį traktorių'), t('Driving on with dipped headlights switched on', 'Važiuoti toliau įjungus artimąsias priekines šviesas')],
      c: [0, 1, 2],
      why: t('Stopping and parking are forbidden on a level crossing and within 50 m of it (p.150.1) – 40 m is inside that zone. Overtaking is forbidden on the crossing and within 100 m before it (p.140.2). Driving on with dipped headlights is of course allowed.',
        'Sustoti ir stovėti draudžiama pervažose ir arčiau kaip 50 m nuo jų (150.1 p.) – 40 m patenka į šią zoną. Lenkti draudžiama pervažose ir likus 100 m iki jų (140.2 p.). Važiuoti toliau su artimosiomis šviesomis, žinoma, leidžiama.'),
      ref: 'KET p.150.1, p.140.2'
    },
    {
      id: 'stp-005', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'busstop', x: 330 }, { type: 'dim', x1: 160, x2: 288, y: 290, text: '? m' }, { type: 'dim', x1: 372, x2: 500, y: 290, text: '? m' }], v: [{ id: 'A', you: true, x: 110, signal: 'R' }, { x: 560, dir: 'W', kind: 'bus' }], hl: ['busstop'] },
      q: t('Buses use this stop. Where would stopping be forbidden because it hinders them?', 'Šia stotele naudojasi autobusai. Kur sustoti draudžiama, nes tai kliudytų maršrutiniam transportui?'),
      a: [t('10 m before the stop bay', '10 m prieš stotelės aikštelę'), t('10 m after the stop bay', '10 m už stotelės aikštelės'), t('20 m before the stop bay', '20 m prieš stotelės aikštelę'), t('25 m after the stop bay', '25 m už stotelės aikštelės')],
      c: [0, 1],
      why: t('Stopping is forbidden in route-transport stop bays and closer than 15 m to them (without a bay – to the “Stop” sign 548) if it would hinder route vehicles (p.150.9). “Closer than 15 m” applies on both sides, so 10 m before and 10 m after are forbidden; 20 m and 25 m are outside the zone. (5 m is the crossing/intersection distance, 50 m the level-crossing one.)',
        'Draudžiama sustoti maršrutinio transporto sustojimo aikštelėse ir arčiau kaip 15 m nuo jų (kai aikštelės nėra – nuo ženklo Nr. 548 „Stotelė“), jei tai kliudytų maršrutiniam transportui (150.9 p.). 15 m taikoma abiem pusėms, todėl 10 m prieš ir 10 m už – draudžiama; 20 m ir 25 m – už zonos ribų. (5 m – perėjų ir sankryžų atstumas, 50 m – pervažų.)'),
      ref: 'KET p.150.9; Annex 1, sign 548'
    },
    {
      id: 'stp-006', topic: 'stopping',
      scene: { type: 'road', center: 'solid', v: [{ id: 'A', you: true, x: 300, y: 232, signal: 'R' }], items: [{ type: 'text', x: 400, y: 212, text: '< 3 m', w: 70 }] },
      q: t('In which cases is stopping at the right edge forbidden?', 'Kuriais atvejais sustoti prie dešiniojo krašto draudžiama?'),
      a: [t('2.5 m would remain to the solid centre line', 'Iki ištisinės ašinės linijos liktų 2,5 m'), t('2.5 m to a broken line, 6 m to the far kerb', 'Iki brūkšninės linijos liktų 2,5 m, iki kito bortelio – 6 m'), t('No markings, 2.5 m would remain to the far kerb', 'Ženklinimo nėra, iki priešingo bortelio liktų 2,5 m'), t('3.5 m would remain to the solid centre line', 'Iki ištisinės ašinės linijos liktų 3,5 m')],
      c: [0, 2],
      why: t('Stopping is forbidden where less than 3 m would remain between the stopped vehicle and a solid line; where there is none – the kerb or edge of the carriageway (p.150.7). 2.5 m to a solid line or (without markings) to the kerb is forbidden. A broken line may be crossed, so what counts is the 6 m to the kerb – allowed. 3.5 m to a solid line is more than 3 m – allowed.',
        'Sustoti draudžiama, kai tarp sustojusios transporto priemonės ir ištisinės linijos, o kai jos nėra – bortelio ar važiuojamosios dalies krašto, liktų mažiau kaip 3 m (150.7 p.). 2,5 m iki ištisinės linijos arba (be ženklinimo) iki bortelio – draudžiama. Brūkšninę liniją kirsti galima, todėl svarbu 6 m iki bortelio – leidžiama. 3,5 m iki ištisinės – daugiau kaip 3 m, leidžiama.'),
      ref: 'KET p.150.7'
    },
    {
      id: 'stp-007', topic: 'stopping',
      scene: { type: 'view', center: 'solid', signs: [{ s: ['w_curveR'], side: 'right', t: 0.4 }], caption: t('Outside a settlement', 'Ne gyvenvietėje') },
      q: WHERE,
      a: [t('In the bend marked with the “Bend to the right” sign', 'Vingyje, pažymėtame ženklu „Vingis į dešinę“'), t('Where the road is visible for 80 m behind you', 'Kur kelias atgal matomas tik 80 m atstumu'), t('Where the road is visible 150 m both ways', 'Kur kelias abiem kryptimis matomas 150 m'), t('In a section marked with the warning sign “Slippery road”', 'Ruože, pažymėtame įspėjamuoju ženklu „Slidus kelias“')],
      c: [0, 1],
      why: t('Outside settlements stopping is forbidden where the road is visible for less than 100 m in at least one direction, and on slopes or bends marked with signs 113–118 (p.150.11). The bend (113) and 80 m backwards are therefore forbidden. 150 m both ways is enough. Sign 119 “Slippery road” is not among 113–118, so it does not ban stopping.',
        'Ne gyvenvietėse sustoti draudžiama ten, kur kelias bent viena kryptimi matomas mažiau kaip 100 m, taip pat įkalnėje, nuokalnėje ar vingyje, pažymėtuose ženklais Nr. 113–118 (150.11 p.). Todėl vingis (Nr. 113) ir 80 m matomumas atgal – draudžiama. 150 m abiem kryptimis pakanka. Ženklas Nr. 119 „Slidus kelias“ nepatenka į 113–118, sustoti nedraudžia.'),
      ref: 'KET p.150.11; Annex 1, signs 113, 119'
    },
    {
      id: 'stp-008', topic: 'stopping',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['w_curveL'], side: 'right', t: 0.4 }], objects: [{ t: 0.3, color: 'grey', brake: true }], caption: t('In a settlement: ahead visible 70 m, behind 40 m', 'Gyvenvietėje: į priekį matoma 70 m, atgal – 40 m') },
      q: t('May you stop here? Choose the correct statement.', 'Ar galite čia sustoti? Pasirinkite teisingą teiginį.'),
      a: [t('No – in one direction you see less than 50 m', 'Ne – viena kryptimi matoma mažiau kaip 50 m'), t('Yes – only visibility ahead matters', 'Taip – svarbus tik matomumas į priekį'), t('No – a town requires 100 m visibility', 'Ne – gyvenvietėje reikia 100 m matomumo'), t('Yes – with the hazard lights switched on', 'Taip – įjungus avarinę šviesos signalizaciją')],
      c: 0,
      why: t('In settlements stopping is forbidden where the road is visible for less than 50 m in at least one direction (p.150.12); 40 m backwards is not enough. Both directions count, not only ahead. 100 m is the limit outside settlements (p.150.11). Hazard lights do not make a forbidden stop legal.',
        'Gyvenvietėse sustoti draudžiama, kur kelias bent viena kryptimi matomas mažiau kaip 50 m (150.12 p.); 40 m atgal – nepakanka. Svarbios abi kryptys, ne tik į priekį. 100 m – riba ne gyvenvietėse (150.11 p.). Avarinė šviesos signalizacija draudžiamo sustojimo neįteisina.'),
      ref: 'KET p.150.11, p.150.12'
    },
    {
      id: 'stp-009', topic: 'stopping',
      scene: { type: 'road', center: 'broken', town: false, items: [{ type: 'side', x: 150, y: 150, w: 300, h: 8, fill: '#9aa0a8' }, { type: 'side', x: 150, y: 242, w: 300, h: 8, fill: '#9aa0a8' }, { type: 'text', x: 300, y: 40, text: 'Tiltas / bridge', w: 120 }], v: [{ id: 'A', you: true, x: 300, to: 'S', signal: 'R' }] },
      q: WHERE,
      a: [t('On a bridge where there are no signs', 'Ant tilto, kur jokių ženklų nėra'), t('Under a viaduct where sign 528 allows parking', 'Po viaduku, kur ženklas Nr. 528 leidžia stovėti'), t('In a tunnel, close to the right edge', 'Tunelyje, prie pat dešiniojo krašto'), t('20 m before a bridge, on a wide verge', '20 m prieš tiltą, plačiame kelkraštyje')],
      c: [0, 2],
      why: t('Stopping and parking are forbidden on and under bridges, viaducts and overpasses unless signs indicating a parking place allow it, and in tunnels (p.150.3; sign 546 also forbids stopping in a tunnel). So the bridge without signs and the tunnel are forbidden; under the viaduct sign 528 allows it. 20 m before a bridge there is no such ban.',
        'Sustoti ir stovėti draudžiama ant tiltų, viadukų, estakadų ir po jais, išskyrus atvejus, kai tai leidžia stovėjimo vietą nurodantys ženklai, taip pat tuneliuose (150.3 p.; ženklas Nr. 546 „Tunelis“ taip pat draudžia sustoti). Taigi tiltas be ženklų ir tunelis – draudžiama; po viaduku leidžia ženklas Nr. 528. 20 m prieš tiltą tokio draudimo nėra.'),
      ref: 'KET p.150.3; Annex 1, signs 528, 546'
    },
    {
      id: 'stp-010', topic: 'stopping',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', items: [{ type: 'text', x: 300, y: 266, text: 'A', w: 30 }, { type: 'sign', x: 120, s: ['busLane'], key: 'bl' }], v: [{ id: 'A', you: true, x: 420, lane: 1, to: 'right', signal: 'R' }], hl: ['sign:bl'] },
      q: t('The right lane is a route-transport lane marked “A”, not separated by a solid line. What is forbidden for you in your car?', 'Dešinioji juosta – maršrutiniam transportui, pažymėta „A“, neatskirta ištisine linija. Kas jums, vairuojant automobilį, draudžiama?'),
      a: [t('Stopping in it to let a passenger out', 'Joje sustoti, kad išlaipintumėte keleivį'), t('Driving straight along it for a block', 'Ja važiuoti tiesiai iki kitos sankryžos'), t('Moving into it before turning right', 'Į ją persirikiuoti prieš sukant į dešinę'), t('Entering it to pass a car turning left', 'Į ją įvažiuoti apvažiuojant sukantį į kairę')],
      c: [0, 1],
      why: t('Other vehicles may not stop in a route-transport lane (p.150.14) and may not drive along a lane marked “A” (p.181). But where such a lane is at the right edge and not separated by a solid line, drivers turning right MUST move into it, and drivers passing a vehicle that is stopped to turn left MAY move into it (p.182).',
        'Kitoms transporto priemonėms draudžiama sustoti maršrutiniam transportui skirtoje juostoje (150.14 p.) ir važiuoti „A“ pažymėta juosta (181 p.). Tačiau kai tokia juosta yra dešiniajame krašte ir neatskirta ištisine linija, sukantys į dešinę privalo, o apvažiuojantys sustojusią į kairę sukti transporto priemonę gali į ją persirikiuoti (182 p.).'),
      ref: 'KET p.150.14, p.181, p.182; Annex 1, sign 523'
    },
    {
      id: 'stp-011', topic: 'stopping',
      scene: { type: 'road', center: 'broken', town: false, weather: 'night', v: [{ id: 'A', you: true, x: 300, y: 232, hazard: true }] },
      q: t('At night on an unlit road outside a settlement. Which statements are correct?', 'Naktį neapšviestame kelyje ne gyvenvietėje. Kurie teiginiai teisingi?'),
      a: [t('You may stop only with the hazard lights on', 'Sustoti galima tik įjungus avarinę šviesos signalizaciją'), t('Parking is allowed only in a parking area or off the road', 'Stovėti galima tik stovėjimo aikštelėje arba už kelio ribų'), t('You may park on the verge with only parking lights on', 'Kelkraštyje stovėti galima įjungus tik gabaritinius žibintus'), t('After a short stop you may get out without the vest', 'Trumpam sustojus galima išlipti ir be atšvaitinės liemenės')],
      c: [0, 1],
      why: t('On unlit road sections in darkness or poor visibility, stopping is allowed with the hazard lights on, and parking only in parking areas or off the road (p.143, p.91.4) – parking lights alone are not enough. A driver who gets out after stopping on an unlit road in the dark (except in places for parking) must wear a bright vest with reflective elements (p.22), even for a short stop.',
        'Neapšviestuose kelių ruožuose tamsiuoju paros metu arba esant blogam matomumui sustoti leidžiama įjungus avarinę šviesos signalizaciją, o stovėti – tik stovėjimo aikštelėse arba už kelio ribų (143 p., 91.4 p.); vien gabaritinių žibintų nepakanka. Išlipęs vairuotojas, sustojęs tamsiuoju paros metu neapšviestame kelyje (išskyrus stovėti skirtas vietas), privalo vilkėti ryškiaspalvę liemenę su šviesą atspindinčiais elementais (22 p.) – ir trumpam sustojęs.'),
      ref: 'KET p.143, p.91.4, p.22'
    },
    {
      id: 'stp-012', topic: 'stopping',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 320, dir: 'W', y: 166, signal: 'L' }], items: [{ type: 'text', x: 300, y: 40, text: 'Kairė kelio pusė? / left side?', w: 210 }] },
      q: t('Where may you stop and park on the LEFT side of the road?', 'Kur galima sustoti ir stovėti KAIRĖJE kelio pusėje?'),
      a: [t('In a settlement, on a one-way road', 'Gyvenvietėje, vienos krypties eismo kelyje'), t('In a settlement, one lane in each direction', 'Gyvenvietėje, kelyje su viena juosta kiekviena kryptimi'), t('In a settlement, two lanes in each direction', 'Gyvenvietėje, kelyje su dviem juostomis kiekviena kryptimi'), t('Outside a settlement, one lane each direction', 'Ne gyvenvietėje, kelyje su viena juosta kiekviena kryptimi')],
      c: [0, 1],
      why: t('As a rule you stop on the right side (p.141). Only in settlements may you also stop and park on the left – on one-way roads and on roads with one lane in each direction (p.142). With two lanes each way, or outside settlements, the left side is not allowed.',
        'Paprastai sustojama dešinėje kelio pusėje (141 p.). Tik gyvenvietėse sustoti ir stovėti leidžiama ir kairėje – vienos krypties eismo keliuose ir keliuose, kuriuose po vieną kiekvienos krypties eismo juostą (142 p.). Kai juostų po dvi arba ne gyvenvietėje – kairėje negalima.'),
      ref: 'KET p.141, p.142'
    },
    {
      id: 'stp-013', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'side', x: 360, y: 244, w: 70, h: 26, fill: '#8d9198' }, { type: 'text', x: 395, y: 320, text: 'Įvažiavimas į kiemą', w: 150 }, { type: 'dim', x1: 296, x2: 358, y: 290, text: '5 m' }], v: [{ id: 'A', you: true, x: 160, y: 232, to: 'stop', stopX: 300, signal: 'R' }] },
      q: t('A yard entrance is on your side of the road. Where may you NOT stop?', 'Jūsų kelio pusėje – įvažiavimas į kiemą. Kur sustoti draudžiama?'),
      a: [t('Right at the entrance, while nobody drives out', 'Prie pat įvažiavimo, kol niekas neišvažiuoja'), t('4 m from the entrance on the same side', '4 m nuo įvažiavimo toje pačioje pusėje'), t('8 m from the entrance on the same side', '8 m nuo įvažiavimo toje pačioje pusėje'), t('At the entrance, where sign 528 marks parking', 'Prie įvažiavimo, kur ženklas Nr. 528 žymi stovėjimo vietą')],
      c: [0, 1],
      why: t('Stopping is forbidden where a road meets an entrance to an adjacent territory and within 5 m of it, on that side of the road, unless signs indicating a parking place allow it (p.150.15). “Nobody is driving out” does not matter. 8 m is outside the zone, and sign 528 creates the stated exception.',
        'Sustoti draudžiama kelio ir įvažiavimo į šalia esančią teritoriją sankirtoje ir arčiau kaip 5 m nuo jos toje kelio pusėje, išskyrus atvejus, kai stovėti leidžia stovėjimo vietą nurodantys ženklai (150.15 p.). Tai, kad niekas neišvažiuoja, nesvarbu. 8 m – už zonos ribų, o ženklas Nr. 528 sukuria nurodytą išimtį.'),
      ref: 'KET p.150.15; Annex 1, sign 528'
    },
    {
      id: 'stp-014', topic: 'stopping',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, items: [{ type: 'sign', x: 120, s: ['speed:70'], key: 's70' }], v: [{ id: 'A', you: true, x: 330, lane: 0, signal: 'R' }] },
      q: t('In which case is stopping at the side of this road forbidden?', 'Kuriuo atveju sustoti šio kelio pusėje draudžiama?'),
      a: [t('Two lanes your way, 70 km/h, unmarked spot', 'Dvi juostos jūsų kryptimi, 70 km/h, nepažymėta vieta'), t('Two lanes your way, 70 km/h, on the verge', 'Dvi juostos jūsų kryptimi, 70 km/h, kelkraštyje'), t('Two lanes your way, 50 km/h, unmarked spot', 'Dvi juostos jūsų kryptimi, 50 km/h, nepažymėta vieta'), t('One lane your way, 70 km/h, unmarked spot', 'Viena juosta jūsų kryptimi, 70 km/h, nepažymėta vieta')],
      c: 0,
      why: t('Stopping is forbidden at the side of a road with two or more lanes and a speed limit above 50 km/h, except at specially marked places, route-transport stops or on the verge (p.150.17). So only the unmarked spot at 70 km/h is forbidden. The verge is an explicit exception; at exactly 50 km/h and with one lane the rule does not apply.',
        'Sustoti draudžiama kelio pusėje, kurioje yra dvi ir daugiau eismo juostų ir leidžiamas greitis didesnis kaip 50 km/h, išskyrus specialiai pažymėtas vietas, maršrutinio transporto stoteles ar kelkraštį (150.17 p.). Todėl draudžiama tik nepažymėta vieta esant 70 km/h. Kelkraštis – aiški išimtis; esant 50 km/h ar vienai juostai taisyklė netaikoma.'),
      ref: 'KET p.150.17'
    },
    {
      id: 'stp-015', topic: 'stopping',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 300, y: 208, signal: 'R' }, { x: 240, y: 234, color: 'grey' }, { x: 300, y: 234, color: 'blue' }, { x: 360, y: 234, color: 'green' }], items: [{ type: 'text', x: 300, y: 330, text: 'Antra eilė? / second row?', w: 180 }] },
      q: t('Which vehicles may be parked in two rows if this does not hinder traffic?', 'Kurias transporto priemones leidžiama statyti dviem eilėmis, jei tai nekliudo eismui?'),
      a: [t('A motorcycle without a trailer', 'Motociklą be priekabos'), t('A moped next to the kerb', 'Mopedą šalia bortelio'), t('A quadricycle for a short stop', 'Keturratį trumpam sustojus'), t('A car with hazard lights on', 'Automobilį su įjungta avarine')],
      c: [0, 1],
      why: t('Vehicles stop and park on the carriageway only in a single row (p.144). Only motorcycles without a trailer, mopeds, bicycles and e-scooters may stand in two rows if this does not hinder traffic (p.145). Quadricycles and cars are not on that list – hazard lights or a short stop do not change it.',
        'Transporto priemonėms sustoti ir stovėti važiuojamojoje dalyje leidžiama viena eile (144 p.). Tik motociklus be priekabos, mopedus, dviračius ir elektrines mikrojudumo priemones leidžiama statyti dviem eilėmis, jei tai nekliudo eismui (145 p.). Keturračių ir automobilių šiame sąraše nėra – avarinė signalizacija ar trumpas sustojimas to nekeičia.'),
      ref: 'KET p.144, p.145'
    },
    {
      id: 'stp-016', topic: 'stopping',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 300, y: 256 }], items: [{ type: 'text', x: 300, y: 340, text: 'Šaligatvis / pavement', w: 160 }] },
      q: t('Where is parking forbidden?', 'Kur stovėti draudžiama?'),
      a: [t('Two wheels on the pavement, no sign allows it', 'Dviem ratais ant šaligatvio, kai ženklai to neleidžia'), t('On the pavement where a parking-method sign allows it', 'Ant šaligatvio, kai tai leidžia stovėjimo būdo ženklas'), t('On the lawn next to the pavement, out of the way', 'Ant vejos šalia šaligatvio, niekam netrukdant'), t('Next to a cycle lane at the right of the road', 'Greta dešinėje įrengtos dviračių juostos')],
      c: [0, 2],
      why: t('Stopping and parking on lawns, pavements, sports and playgrounds is forbidden (p.150.5) – partly on the pavement counts too. The exception is where signs indicating the parking method (plates 830–838) allow it. If there is a cycle lane on the right, you may stop and park next to it (p.141), but not on it (p.150.6).',
        'Sustoti ir stovėti draudžiama ant vejos, šaligatvio, sporto ir vaikų žaidimo aikštelėse (150.5 p.) – ir užvažiavus dalimi ratų. Išimtis – kai tai leidžia stovėjimo būdą nurodantys ženklai (lentelės Nr. 830–838). Jei dešinėje įrengta dviračių juosta, sustoti ir stovėti leidžiama greta jos (141 p.), bet ne ant jos (150.6 p.).'),
      ref: 'KET p.150.5, p.141; Annex 1, plates 830–838'
    },
    {
      id: 'stp-101', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 110 }, { type: 'busstop', x: 500 }, { type: 'text', x: 185, y: 232, text: 'A', w: 26 }, { type: 'dim', x1: 126, x2: 172, y: 285, text: '3 m' }, { type: 'text', x: 290, y: 232, text: 'B', w: 26 }, { type: 'text', x: 360, y: 232, text: 'C', w: 26 }, { type: 'dim', x1: 375, x2: 458, y: 285, text: '10 m' }, { type: 'text', x: 290, y: 178, text: 'D', w: 26 }, { type: 'text', x: 300, y: 40, text: 'Gyvenvietė · 1+1 juosta', w: 180 }], v: [{ x: 40, color: 'grey' }, { x: 560, dir: 'W', kind: 'bus' }] },
      q: t('A town street, one lane in each direction; buses use the stop. At which marked points is stopping forbidden?', 'Gyvenvietės gatvė, po vieną juostą kiekviena kryptimi; stotele naudojasi autobusai. Kuriuose pažymėtuose taškuose sustoti draudžiama?'),
      a: [t('Point A, 3 m after the crossing', 'Taške A, 3 m už perėjos'), t('Point B, in the middle of the block', 'Taške B, kvartalo viduryje'), t('Point C, 10 m before the bus stop', 'Taške C, 10 m prieš stotelę'), t('Point D, on the left side of the street', 'Taške D, kairėje gatvės pusėje')],
      c: [0, 2],
      why: t('A: on a road with one lane each way stopping is forbidden within 5 m after a crossing too (p.150.4). C: closer than 15 m to a stop where it would hinder buses (p.150.9). B has no restriction. D: in settlements you may stop on the left on roads with one lane in each direction (p.142).',
        'A: kelyje su viena kiekvienos krypties juosta sustoti draudžiama ir arčiau kaip 5 m už perėjos (150.4 p.). C: arčiau kaip 15 m nuo stotelės, jei tai kliudytų autobusams (150.9 p.). B vietoje apribojimų nėra. D: gyvenvietėse kelyje su viena kiekvienos krypties juosta sustoti galima ir kairėje (142 p.).'),
      ref: 'KET p.150.4, p.150.9, p.142'
    },
    {
      id: 'stp-102', topic: 'stopping',
      scene: { type: 'road', center: 'solid', items: [{ type: 'zebra', x: 250 }, { type: 'text', x: 300, y: 40, text: 'Gyvenvietė', w: 100 }], v: [{ id: 'A', x: 205, y: 232, color: 'grey' }, { id: 'B', x: 420, y: 232, color: 'green' }, { id: 'C', x: 425, y: 207, color: 'blue', hazard: true }, { id: 'D', x: 90, dir: 'W', y: 168, color: 'yellow' }] },
      q: t('The centre line is solid. Which parked drivers break the rules?', 'Ašinė linija ištisinė. Kurie sustoję vairuotojai pažeidžia KET?'),
      a: [t('A – just before the pedestrian crossing', 'A – prieš pat pėsčiųjų perėją'), t('B – at the kerb, well after the crossing', 'B – prie bortelio, toli už perėjos'), t('C – beside B with hazard lights on', 'C – šalia B, įjungęs avarinę signalizaciją'), t('D – at the edge of the oncoming side', 'D – priešpriešinės pusės krašte')],
      c: [0, 2],
      why: t('A stands within 5 m before the crossing (p.150.4). C stands in a second row – on the carriageway vehicles stop only in one row (p.144), and it also leaves less than 3 m to the solid line (p.150.7); hazard lights do not help. B is fine. D stands at the right edge of its own direction of travel – the correct side for it.',
        'A stovi arčiau kaip 5 m prieš perėją (150.4 p.). C stovi antra eile – važiuojamojoje dalyje sustoti leidžiama tik viena eile (144 p.), be to, iki ištisinės linijos lieka mažiau kaip 3 m (150.7 p.); avarinė signalizacija nepadeda. B stovi tvarkingai. D stovi savo važiavimo krypties dešiniajame krašte – jam tai teisinga pusė.'),
      ref: 'KET p.144, p.150.4, p.150.7'
    },
    {
      id: 'stp-103', topic: 'stopping',
      scene: { type: 'rail', center: 'broken', town: false, items: [{ type: 'rail', x: 470 }, { type: 'triangle', x: 130 }, { type: 'text', x: 300, y: 40, text: 'Gedimas / breakdown', w: 150 }], v: [{ id: 'A', you: true, x: 330, y: 222, hazard: true }] },
      q: t('Your car broke down 30 m before a level crossing, where stopping is forbidden. What must you do?', 'Jūsų automobilis sugedo 30 m prieš pervažą, kur sustoti draudžiama. Ką privalote daryti?'),
      a: [t('Switch on the hazard warning lights', 'Įjungti avarinę šviesos signalizaciją'), t('Remove the car from the road as soon as possible', 'Kuo skubiau pašalinti automobilį nuo kelio'), t('Wait there for help, as the lights are on', 'Laukti pagalbos ten pat, nes signalizacija įjungta'), t('Place the warning triangle at least 10 m away', 'Pastatyti avarinio sustojimo ženklą bent 10 m atstumu')],
      c: [0, 1],
      why: t('After a forced stop where stopping is forbidden (here within 50 m of a crossing, p.150.1) the driver must switch on the hazard lights and remove the vehicle from the road as soon as possible (p.151, p.91.1). Simply waiting is not allowed. If a triangle is used, it goes at least 25 m away in settlements and 50 m outside them, not 10 m (p.92).',
        'Priverstinai sustojęs ten, kur sustoti draudžiama (čia – arčiau kaip 50 m nuo pervažos, 150.1 p.), vairuotojas privalo įjungti avarinę šviesos signalizaciją ir kuo skubiau pašalinti transporto priemonę nuo kelio (151 p., 91.1 p.). Tiesiog laukti negalima. Avarinio sustojimo ženklas statomas gyvenvietėse ne arčiau kaip 25 m, ne gyvenvietėse – ne arčiau kaip 50 m, ne 10 m (92 p.).'),
      ref: 'KET p.151, p.91.1, p.92, p.150.1'
    },
    {
      id: 'stp-104', topic: 'stopping',
      scene: { type: 'road', center: 'broken', items: [{ type: 'side', x: 270, y: 130, w: 60, h: 140, fill: 'rgba(192,80,77,.6)' }, { type: 'text', x: 300, y: 320, text: 'Dviračių takas', w: 120 }, { type: 'dim', x1: 210, x2: 268, y: 290, text: '? m' }], v: [{ id: 'A', you: true, x: 120, y: 232, to: 'stop', stopX: 220, signal: 'R' }] },
      q: t('A cycle path crosses a road with one lane in each direction. Where is stopping forbidden?', 'Dviračių takas kerta kelią, kuriame po vieną juostą kiekviena kryptimi. Kur sustoti draudžiama?'),
      a: [t('4 m before the cycle path crossing', '4 m prieš dviračių tako sankirtą'), t('4 m after the cycle path crossing', '4 m už dviračių tako sankirtos'), t('Next to a cycle lane on the right', 'Greta dešinėje esančios dviračių juostos'), t('On a cycle lane, to drop a passenger', 'Ant dviračių juostos, išlaipinti keleivį')],
      c: [0, 1, 3],
      why: t('Stopping is forbidden on pedestrian and/or cycle paths and cycle lanes, within 5 m before the point where a road crosses such a path, and on roads with one lane each way also within 5 m after it (p.150.6). So 4 m before, 4 m after and on the cycle lane are all forbidden. Next to a cycle lane on the right is where you SHOULD stop (p.141).',
        'Sustoti draudžiama ant pėsčiųjų ir (ar) dviračių tako, dviračių juostos, arčiau kaip 5 m prieš važiuojamosios dalies susikirtimą su tokiu taku, o keliuose su viena kiekvienos krypties juosta – ir arčiau kaip 5 m už jo (150.6 p.). Todėl 4 m prieš, 4 m už ir ant dviračių juostos – draudžiama. Greta dešinėje esančios dviračių juostos sustoti ir reikia (141 p.).'),
      ref: 'KET p.150.6, p.141'
    },
    {
      id: 'stp-105', topic: 'stopping',
      scene: { type: 'signs', signs: [['parking', 'plate:2 h']], hl: ['sign:0'] },
      q: t('You leave your car in the zone of this sign (limited-time parking). What must you do?', 'Paliekate automobilį šio ženklo (stovėjimo ribotą laiką vieta) zonoje. Ką privalote padaryti?'),
      a: [t('Display your arrival time behind the windscreen', 'Už priekinio stiklo palikti atvykimo laiko informaciją'), t('Leave the car for no longer than 2 hours', 'Palikti automobilį stovėti ne ilgiau kaip 2 valandas'), t('Display your planned departure time on the rear window', 'Ant galinio stiklo palikti planuojamo išvykimo laiko informaciją'), t('Pay for 2 hours at the nearest machine', 'Susimokėti už 2 valandas artimiausiame automate')],
      c: [0, 1],
      why: t('A parking place with limited time (sign 529) allows parking no longer than indicated. In the zone of a sign limiting parking time you must leave your arrival time behind the front windscreen, visible to others (p.149). Departure time or the rear window are wrong; payment is shown only by plate 840 “Paid services”, which is not here.',
        'Stovėjimo ribotą laiką vietoje (ženklas Nr. 529) stovėti leidžiama ne ilgiau, negu nurodyta. Palikdamas automobilį stovėjimo trukmę ribojančio ženklo zonoje, vairuotojas privalo už priekinio stiklo palikti informaciją apie atvykimo laiką, matomą kitiems (149 p.). Išvykimo laikas ar galinis stiklas – neteisinga; mokėjimą nurodytų lentelė Nr. 840 „Mokamos paslaugos“, kurios čia nėra.'),
      ref: 'KET p.149; Annex 1, signs 529, 840'
    },
    {
      id: 'stp-106', topic: 'stopping',
      scene: { type: 'signs', signs: [['residential']], hl: ['sign:0'] },
      q: t('What is forbidden in the zone that begins with this sign?', 'Kas draudžiama zonoje, kuri prasideda šiuo ženklu?'),
      a: [t('Standing with the engine running longer than needed', 'Stovėti įjungus variklį ilgiau, nei reikia pasiruošti'), t('Leaving a lorry over 3.5 t parked overnight', 'Palikti stovėti didesnį kaip 3,5 t krovininį automobilį'), t('Driving at 20 km/h when there are no pedestrians around', 'Važiuoti 20 km/h greičiu, kai gatvėje nėra jokių pėsčiųjų'), t('Stopping at a house to let a passenger out', 'Sustoti prie namo, kad išlaipintumėte keleivį')],
      c: [0, 1],
      why: t('In a residential zone (sign 552) it is forbidden to drive faster than 20 km/h, to stand with the engine running longer than needed to prepare to drive, to leave lorries over 3.5 t, buses with more than 12 seats, tractors parked, and to overtake (p.176). 20 km/h itself is the maximum and is allowed; letting a passenger out is not forbidden.',
        'Gyvenamojoje zonoje (ženklas Nr. 552) draudžiama važiuoti greičiau kaip 20 km/h, stovėti įjungus variklį ilgiau, nei būtina paruošti transporto priemonę važiuoti, palikti stovėti didesnius kaip 3,5 t krovininius automobilius, daugiau kaip 12 vietų autobusus, traktorius, taip pat lenkti (176 p.). 20 km/h – didžiausias leidžiamas greitis, jis leidžiamas; išlaipinti keleivį nedraudžiama.'),
      ref: 'KET p.176; Annex 1, sign 552'
    }
  ]);
})();
