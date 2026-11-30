(() => {
  const t = (en, lt) => ({ en, lt });
  const ORDER = t('In what order will the vehicles drive through the intersection?', 'Kokia eilės tvarka transporto priemonės važiuos per sankryžą?');
  const FIRST = t('Who drives through the intersection first?', 'Kas pirmas važiuos per sankryžą?');
  const you = t('You (A)', 'Jūs (A)');
  const veh = (l) => t(`Vehicle ${l}`, `Transporto priemonė ${l}`);
  const S4 = (main, minor) => [
    ...main.map((a) => ({ arm: a, s: ['main'] })),
    ...minor.map(([a, s]) => ({ arm: a, s: [s] }))
  ];

  KET.addQuestions([
    {
      id: 'pri-001', topic: 'priority', ref: 'KET p.155',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 1 }], hl: ['v:B'] },
      q: t('There are no signs or traffic lights at this intersection. Who goes first?', 'Šioje sankryžoje nėra nei ženklų, nei šviesoforų. Kas važiuoja pirmas?'),
      a: [t('You (A), because you are going straight', 'Jūs (A), nes važiuojate tiesiai'), t('Vehicle B', 'Transporto priemonė B'), t('Whoever reached the intersection first', 'Tas, kas pirmas privažiavo sankryžą')],
      c: 1,
      why: t('At an intersection of equal roads you must give way to vehicles approaching from your right when your paths cross. B comes from your right, so B goes first. Going straight gives no priority, and neither does arriving first.',
        'Lygiareikšmių kelių sankryžoje privalote duoti kelią iš dešinės artėjančioms transporto priemonėms, jei jūsų trajektorijos kertasi. B artėja iš dešinės, todėl važiuoja pirmas. Važiavimas tiesiai ar ankstesnis atvykimas pirmumo nesuteikia.')
    },
    {
      id: 'pri-002', topic: 'priority', ref: 'KET p.157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'L', kind: 'quad', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 1 }], hl: ['v:B'] },
      q: t('You are driving a B1 quadricycle and want to turn left. Who goes first?', 'Vairuojate B1 keturratį ir norite sukti į kairę. Kas važiuoja pirmas?'),
      a: [t('You (A)', 'Jūs (A)'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('When turning left you must give way to oncoming vehicles going straight or turning right. B is oncoming and going straight, so you wait in the intersection and turn after B passes.',
        'Sukdami į kairę privalote duoti kelią priešpriešiais važiuojančioms transporto priemonėms, važiuojančioms tiesiai arba į dešinę. B atvažiuoja priešpriešiais tiesiai, todėl sukate tik jam pravažiavus.')
    },
    {
      id: 'pri-003', topic: 'priority', ref: 'KET p.157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'R', signal: 'R', color: 'green', n: 1 }], hl: ['v:B'] },
      q: FIRST,
      a: [t('You (A), because B is on your left', 'Jūs (A), nes B yra iš kairės'), t('Vehicle B', 'Transporto priemonė B'), t('Both at the same time', 'Abu kartu')],
      c: 1,
      why: t('B is not on your left – it is oncoming. A driver turning left gives way to oncoming traffic going straight or turning right, so B turns right first and you turn left after.',
        'B artėja ne iš kairės, o priešpriešiais. Sukantis į kairę vairuotojas duoda kelią priešpriešiais važiuojantiems tiesiai ar sukantiems į dešinę, todėl pirmas pasuka B, o jūs – po jo.')
    },
    {
      id: 'pri-004', topic: 'priority', ref: 'KET p.155, 157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 3 }, { id: 'B', arm: 'E', to: 'L', signal: 'L', color: 'blue', n: 2 }, { id: 'C', arm: 'N', to: 'S', color: 'green', n: 1 }] },
      q: ORDER,
      a: [t('A, B, C', 'A, B, C'), t('C, B, A', 'C, B, A'), t('B, C, A', 'B, C, A'), t('B, A, C', 'B, A, C')],
      c: 1,
      why: t('Equal intersection: everyone yields to the right. C has nobody on its right, so it goes first. B must yield to C (C is on B’s right), then B turns. You (A) must yield to B, who is on your right, so you go last.',
        'Lygiareikšmių kelių sankryža – kiekvienas duoda kelią iš dešinės artėjantiems. C dešinėje nieko nėra, todėl C važiuoja pirmas. B duoda kelią C (C yra B dešinėje), tada suka. Jūs (A) duodate kelią B, kuris yra jūsų dešinėje, todėl važiuojate paskutinis.')
    },
    {
      id: 'pri-005', topic: 'priority', ref: 'KET p.155',
      scene: { type: 't', missing: 'N', v: [{ id: 'A', arm: 'W', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'S', to: 'L', signal: 'L', color: 'green', n: 1 }], hl: ['v:B'] },
      q: t('A T-junction of equal roads. You (A) are going straight through. Who goes first?', 'Lygiareikšmių kelių T formos sankryža. Jūs (A) važiuojate tiesiai. Kas važiuoja pirmas?'),
      a: [t('You, because you are on the road that continues straight', 'Jūs, nes važiuojate tiesiai einančiu keliu'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('Without signs, the “through” road is not a main road. B approaches from your right and your paths cross, so you must give way to B.',
        'Be ženklų tiesiai einantis kelias nėra pagrindinis. B artėja iš jūsų dešinės ir jūsų trajektorijos kertasi, todėl privalote duoti jam kelią.')
    },
    {
      id: 'pri-006', topic: 'priority', ref: 'KET p.155',
      scene: { type: 't', missing: 'N', v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', kind: 'quad', n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'blue', n: 1 }], hl: ['v:B'] },
      q: FIRST,
      a: [t('You (A)', 'Jūs (A)'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('This is an equal T-junction. B comes from your right and you will cross its path when turning left, so you give way to B.',
        'Tai lygiareikšmių kelių T formos sankryža. B artėja iš dešinės, o sukdami į kairę kirsite jo trajektoriją, todėl duodate kelią B.')
    },
    {
      id: 'pri-007', topic: 'priority', ref: 'KET p.154',
      scene: { type: 'x', signs: S4(['E', 'W'], [['S', 'giveway'], ['N', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'blue', n: 1 }, { id: 'C', arm: 'W', to: 'S', color: 'green', n: 1 }], hl: ['sign:S'] },
      q: ORDER,
      a: [t('A, then B and C', 'A, po to B ir C'), t('B and C together, then A', 'B ir C kartu, po to A'), t('B, A, C', 'B, A, C')],
      c: 1,
      why: t('The Give way sign puts you on the secondary road. B and C are on the main road and their paths do not cross each other, so they go together. You turn last.',
        'Ženklas „Duoti kelią“ reiškia, kad esate šalutiniame kelyje. B ir C važiuoja pagrindiniu keliu, jų trajektorijos nesikerta, todėl jie važiuoja kartu. Jūs sukate paskutinis.')
    },
    {
      id: 'pri-008', topic: 'priority', ref: 'KET p.154, 157',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 1 }, { id: 'C', arm: 'E', to: 'S', color: 'green', n: 3 }] },
      q: ORDER,
      a: [t('A, B, C', 'A, B, C'), t('B, A, C', 'B, A, C'), t('C, B, A', 'C, B, A'), t('B, C, A', 'B, C, A')],
      c: 1,
      why: t('You and B are on the main road; C is on the secondary road and goes last. Between the two main-road vehicles, you turn left, so you give way to oncoming B going straight.',
        'Jūs ir B esate pagrindiniame kelyje, C – šalutiniame, todėl jis važiuoja paskutinis. Tarp pagrindiniu keliu važiuojančiųjų jūs sukate į kairę, todėl praleidžiate priešpriešiais tiesiai važiuojantį B.')
    },
    {
      id: 'pri-009', topic: 'priority', ref: 'KET p.154, 157',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'R', signal: 'R', color: 'blue', n: 1 }, { id: 'C', arm: 'W', to: 'S', color: 'green', n: 3 }] },
      q: ORDER,
      a: [t('B, A, C', 'B, A, C'), t('A, B, C', 'A, B, C'), t('C, A, B', 'C, A, B')],
      c: 0,
      why: t('C is on the secondary road and waits for both main-road vehicles. On the main road, you are turning left and must give way to oncoming B turning right.',
        'C yra šalutiniame kelyje ir laukia, kol pravažiuos abu pagrindiniu keliu važiuojantys. Pagrindiniame kelyje jūs sukate į kairę ir privalote praleisti priešpriešiais į dešinę sukantį B.')
    },
    {
      id: 'pri-010', topic: 'priority', ref: 'KET Annex 1, sign 204',
      scene: { type: 'x', signs: S4(['E', 'W'], [['S', 'stop'], ['N', 'stop']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true }], hl: ['sign:S'] },
      q: t('The intersection is completely empty and you can see far in both directions. What must you do?', 'Sankryža visiškai tuščia, gerai matote abi puses. Ką privalote daryti?'),
      a: [t('Drive through without stopping', 'Važiuoti nesustojus'), t('Stop at the stop line, then drive on', 'Sustoti prie „Stop“ linijos ir tik tada važiuoti'), t('Only slow down', 'Tik sulėtinti greitį')],
      c: 1,
      why: t('The STOP sign requires a full stop at the stop line (or before the sign if there is no line) every time, even when no one is coming. Only after stopping and giving way may you continue.',
        'Ženklas „Stop“ visada reikalauja visiškai sustoti prie „Stop“ linijos (jei jos nėra – prieš kelio ženklą), net jei niekas neatvažiuoja. Tik sustoję ir davę kelią galite važiuoti toliau.')
    },
    {
      id: 'pri-011', topic: 'priority', ref: 'KET p.3.14',
      scene: { type: 'x', gravel: ['E', 'W'], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }], hl: ['v:A'] },
      q: t('You drive on an asphalt road; B comes from a gravel road. There are no signs. Who goes first?', 'Važiuojate asfaltuotu keliu, B – žvyrkeliu. Ženklų nėra. Kas važiuoja pirmas?'),
      a: [t('B, because it is on your right', 'B, nes jis iš dešinės'), t('You (A)', 'Jūs (A)')],
      c: 1,
      why: t('A road with a hard surface (asphalt, concrete, paving stones) is the main road with respect to a gravel road or a road without any surface. So the right-hand rule does not apply here – B must give way to you.',
        'Kelias su kietąja danga (asfaltas, betonas, grindinys) yra pagrindinis kelio su biriąja danga (žvyro, skaldos) ar kelio be dangos atžvilgiu. Todėl dešinės rankos taisyklė čia netaikoma – B privalo duoti kelią jums.')
    },
    {
      id: 'pri-012', topic: 'priority', ref: 'KET p.3.14, 159',
      scene: { type: 'x', gravel: ['W', 'E'], v: [{ id: 'A', arm: 'W', to: 'S', you: true, kind: 'quad', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 1 }], hl: ['v:B'] },
      q: t('You drive a quadricycle on a gravel road. B drives on asphalt from your left. Who goes first?', 'Keturračiu važiuojate žvyrkeliu. B iš kairės važiuoja asfaltuotu keliu. Kas važiuoja pirmas?'),
      a: [t('You, because B is on your left', 'Jūs, nes B yra kairėje'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('From a gravel road you join a paved road, which counts as the main road. You must give way to B even though it comes from the left.',
        'Iš žvyrkelio išvažiuojate į kelią su kietąja danga, kuris laikomas pagrindiniu. Privalote duoti kelią B, nors jis ir yra kairėje.')
    },
    {
      id: 'pri-013', topic: 'priority', ref: 'KET p.154',
      scene: { type: 'x', signs: S4(['E', 'W'], [['S', 'stop'], ['N', 'stop']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'E', to: 'R', signal: 'R', color: 'green', n: 1 }], hl: ['sign:S', 'v:B'] },
      q: FIRST,
      a: [t('You, because B is turning', 'Jūs, nes B suka'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('B is on the main road and you have a STOP sign. B turning right will drive into the same lane you want to use, so you stop and let B go first.',
        'B važiuoja pagrindiniu keliu, o jums galioja ženklas „Stop“. Sukdamas į dešinę B įvažiuos į tą pačią juostą, kuria norite važiuoti, todėl sustojate ir praleidžiate B.')
    },
    {
      id: 'pri-014', topic: 'priority', ref: 'KET p.154, 157',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'L', signal: 'L', color: 'blue', n: 2 }, { id: 'C', arm: 'W', to: 'R', signal: 'R', color: 'green', n: 1 }] },
      q: ORDER,
      a: [t('A and C together, then B', 'A ir C kartu, po to B'), t('A, B, C', 'A, B, C'), t('C, B, A', 'C, B, A'), t('B, A, C', 'B, A, C')],
      c: 0,
      why: t('You are on the main road and go first. C turns right without crossing your path, so it can go at the same time. B turns left and must give way to oncoming C turning right, so B goes last.',
        'Jūs esate pagrindiniame kelyje ir važiuojate pirmas. C suka į dešinę nekirsdamas jūsų trajektorijos, todėl gali važiuoti kartu su jumis. B suka į kairę ir privalo praleisti priešpriešiais į dešinę sukantį C, todėl važiuoja paskutinis.')
    },
    {
      id: 'pri-015', topic: 'priority', ref: 'KET p.155',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'R', you: true, kind: 'quad', signal: 'R', n: 1 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 2 }], hl: ['v:A'] },
      q: t('Equal intersection. You turn right; B goes straight into the same road. Who goes first?', 'Lygiareikšmių kelių sankryža. Jūs sukate į dešinę, B važiuoja tiesiai į tą patį kelią. Kas važiuoja pirmas?'),
      a: [t('You (A)', 'Jūs (A)'), t('Vehicle B', 'Transporto priemonė B')],
      c: 0,
      why: t('Both of you end up in the same lane, so your paths cross. You are on B’s right, so B must give way to you.',
        'Abu įvažiuojate į tą pačią juostą, todėl trajektorijos kertasi. Jūs esate B dešinėje, todėl B privalo duoti jums kelią.')
    },
    {
      id: 'pri-016', topic: 'priority', ref: 'KET p.155, 157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'N', to: 'L', signal: 'L', color: 'blue', n: 3 }, { id: 'C', arm: 'E', to: 'R', signal: 'R', color: 'green', n: 1 }] },
      q: ORDER,
      a: [t('C, A, B', 'C, A, B'), t('A, C, B', 'A, C, B'), t('B, C, A', 'B, C, A'), t('C, B, A', 'C, B, A')],
      c: 0,
      why: t('C turns right into your lane and is on your right, so C goes first. Then you go straight. B turns left and must give way to you, the oncoming vehicle going straight.',
        'C suka į dešinę į jūsų juostą ir yra jūsų dešinėje, todėl važiuoja pirmas. Tada važiuojate jūs tiesiai. B suka į kairę ir privalo praleisti jus, važiuojantį priešpriešiais tiesiai.')
    },
    {
      id: 'pri-017', topic: 'priority', ref: 'KET Annex 1, signs 203, 410',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout', 'giveway'] }, { arm: 'W', s: ['roundabout', 'giveway'] }, { arm: 'N', s: ['roundabout', 'giveway'] }, { arm: 'E', s: ['roundabout', 'giveway'] }], v: [{ id: 'A', arm: 'S', to: 'N', you: true, n: 2 }, { id: 'B', ring: 150, to: 'E', color: 'green', n: 1 }], hl: ['sign:S'] },
      q: t('You want to enter the roundabout. Who goes first?', 'Norite įvažiuoti į žiedinę sankryžą. Kas važiuoja pirmas?'),
      a: [t('You (A), B is on your left', 'Jūs (A), nes B yra kairėje'), t('Vehicle B, already in the roundabout', 'B, nes jau važiuoja žiedu')],
      c: 1,
      why: t('Priority at a roundabout is set by the signs. Here every entry has a Give way sign, so vehicles already circulating have priority. You wait until B passes.',
        'Pirmumą žiedinėje sankryžoje nustato ženklai. Čia prie kiekvieno įvažiavimo yra ženklas „Duoti kelią“, todėl pirmumą turi jau važiuojantys žiedu. Palaukite, kol pravažiuos B.')
    },
    {
      id: 'pri-018', topic: 'priority', ref: 'KET p.82, 86',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout', 'giveway'] }], v: [{ id: 'A', arm: 'S', to: 'E', you: true, signal: 'R', n: 1 }] },
      q: t('You will leave the roundabout at the first exit. How do you use your indicators?', 'Iš žiedinės sankryžos išvažiuosite pirmuoju išvažiavimu. Kaip rodote posūkio signalus?'),
      a: [t('Left indicator when entering', 'Įvažiuodami įjungiate kairįjį posūkio signalą'), t('No signal when entering; right indicator before leaving', 'Įvažiuodami signalo nerodote, prieš išvažiuodami įjungiate dešinįjį'), t('No indicators needed at all', 'Posūkio signalų rodyti visai nereikia')],
      c: 1,
      why: t('KET says not to signal when entering a roundabout, but a signal is mandatory before leaving it. Switch the right indicator off right after the manoeuvre.',
        'Pagal KET, įvažiuojant į žiedinę sankryžą, posūkių šviesos signalai nerodomi, tačiau išvažiuojant rodyti signalą privaloma. Atlikę manevrą, posūkio signalą iš karto išjunkite.')
    },
    {
      id: 'pri-019', topic: 'priority', ref: 'KET p.12',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', kind: 'ambulance', siren: true, n: 1 }], hl: ['v:B'] },
      q: t('An ambulance with blue flashing lights and a siren approaches from your left. Who goes first?', 'Iš kairės artėja greitosios pagalbos automobilis su mėlynais švyturėliais ir garso signalu. Kas važiuoja pirmas?'),
      a: [t('You (A), the ambulance is on your left', 'Jūs (A), nes greitoji iš kairės'), t('The ambulance (B)', 'Greitosios pagalbos automobilis (B)')],
      c: 1,
      why: t('Every driver must immediately give way to a vehicle using blue (or blue and red) flashing lights together with a siren, whatever the normal priority rules say.',
        'Kiekvienas vairuotojas privalo nedelsdamas duoti kelią transporto priemonei su įjungtais mėlynais (ar mėlynais ir raudonais) švyturėliais ir garso signalu, nepaisant įprastų pirmumo taisyklių.')
    },
    {
      id: 'pri-020', topic: 'priority', ref: 'KET p.12.1',
      scene: { type: 'road', lanes: [1, 1], v: [{ id: 'A', x: 260, you: true, path: 'M260,222 C300,222 300,240 340,240', signal: 'R', n: 1 }, { x: 60, kind: 'ambulance', siren: true, to: 'S', n: 2 }] },
      q: t('An ambulance with a siren and blue lights comes from behind on a road with one lane in each direction. What do you do?', 'Iš paskos kelyje, kuriame po vieną eismo juostą kiekviena kryptimi, artėja greitoji su mėlynais švyturėliais ir garso signalu. Ką darote?'),
      a: [t('Speed up to get out of its way', 'Padidinate greitį, kad netrukdytumėte'), t('Move to the right shoulder (or right edge) and stop', 'Pasitraukiate į dešinįjį kelkraštį (jei jo nėra – prie dešiniojo važiuojamosios dalies krašto) ir sustojate'), t('Move into the opposite lane', 'Išvažiuojate į priešpriešinę juostą')],
      c: 1,
      why: t('With one lane in your direction, you must pull over onto the right shoulder or, if there is none, to the right edge of the road and stop, leaving room for the emergency vehicle.',
        'Kai jūsų kryptimi viena juosta, privalote pasitraukti į dešinįjį kelkraštį, o jei jo nėra – prie dešiniojo važiuojamosios dalies krašto ir sustoti, palikdami vietos specialiajai transporto priemonei.')
    },
    {
      id: 'pri-021', topic: 'priority', ref: 'KET p.12.2',
      scene: { type: 'road', lanes: [2, 1], v: [{ id: 'A', x: 260, you: true, lane: 1, path: 'M260,222 C300,222 300,206 340,206', signal: 'L', n: 1 }, { id: 'B', x: 300, lane: 0, color: 'green', path: 'M300,266 C340,266 340,282 380,282', signal: 'R', n: 1 }, { x: 60, y: 244, kind: 'police', siren: true, to: 'S', n: 2 }] },
      q: t('There are two lanes in your direction and a police car with blue lights and a siren comes from behind. You are in the left lane. What do you do?', 'Jūsų kryptimi dvi juostos, iš paskos artėja policijos automobilis su mėlynais švyturėliais ir garso signalu. Esate kairiojoje juostoje. Ką darote?'),
      a: [t('Change to the right lane', 'Persirikiuojate į dešiniąją juostą'), t('Move as far left as possible and stop', 'Pasitraukiate kuo kairiau ir sustojate'), t('Keep driving at the same speed', 'Važiuojate toliau tuo pačiu greičiu')],
      c: 1,
      why: t('This forms an “emergency corridor”: vehicles in the leftmost lane move as far left as possible and stop; vehicles in the other lanes move right and stop. The gap in between is left for the emergency vehicle.',
        'Taip sudaromas „avarinis koridorius“: kraštinės kairės juostos transporto priemonės pasitraukia kuo kairiau ir sustoja, kitų juostų – kuo dešiniau ir sustoja. Tarp jų lieka laisvas tarpas specialiajai transporto priemonei.')
    },
    {
      id: 'pri-022', topic: 'priority', ref: 'KET p.188, 155',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'W', to: 'S', kind: 'service', n: 2 }], hl: ['v:B'] },
      q: t('A road-maintenance truck with an orange flashing beacon approaches from your left. Who goes first?', 'Iš kairės artėja kelių priežiūros sunkvežimis su įjungtu oranžiniu švyturėliu. Kas važiuoja pirmas?'),
      a: [t('The truck, because of its beacon', 'Sunkvežimis, nes įjungtas švyturėlis'), t('You (A)', 'Jūs (A)')],
      c: 1,
      why: t('An orange beacon gives no priority – it only warns of a hazard or slow vehicle. Normal rules apply: you are on the truck’s right, so it must give way to you.',
        'Oranžinis švyturėlis pirmumo nesuteikia – jis tik įspėja apie pavojų ar lėtą transporto priemonę. Galioja įprastos taisyklės: jūs esate sunkvežimio dešinėje, todėl jis turi jus praleisti.')
    },
    {
      id: 'pri-023', topic: 'priority', ref: 'KET p.187',
      scene: { type: 'road', lanes: [1, 1], v: [{ id: 'A', x: 150, you: true, to: 'S' }, { x: 400, y: 236, kind: 'police', lights: true }] },
      q: t('A police car with blue flashing lights but no siren is standing at the edge of your lane. What do you do?', 'Prie jūsų juostos krašto stovi policijos automobilis su įjungtais mėlynais švyturėliais, be garso signalo. Ką darote?'),
      a: [t('Stop and wait for permission to pass', 'Sustojate ir laukiate leidimo važiuoti'), t('Pass at a speed that lets you stop immediately if needed', 'Pravažiuojate tokiu greičiu, kad prireikus galėtumėte nedelsiant sustoti'), t('Nothing special – it has no siren', 'Nieko ypatingo – nėra garso signalo')],
      c: 1,
      why: t('When approaching a stationary vehicle with blue flashing lights, slow down so that you could stop at once if necessary. You do not have to stop if the way is clear.',
        'Artėdami prie stovinčios transporto priemonės su mėlynais švyturėliais, sumažinkite greitį tiek, kad prireikus galėtumėte iš karto sustoti. Sustoti neprivalote, jei kelias laisvas.')
    },
    {
      id: 'pri-024', topic: 'priority', ref: 'KET p.179',
      scene: { type: 'road', lanes: [1, 1], items: [{ type: 'busstop', x: 340, side: 'bottom' }, { type: 'sign', x: 260, s: ['busStop'], key: 'bus' }], v: [{ id: 'A', x: 140, you: true, to: 'S', n: 2 }, { id: 'B', x: 350, y: 234, kind: 'bus', signal: 'L', path: 'M350,234 C400,234 400,222 450,222 L700,222', n: 1 }], hl: ['v:B'] },
      q: t('In a town, a bus signals to pull out from a marked stop. What do you do?', 'Gyvenvietėje autobusas rodo, kad išvažiuoja iš pažymėtos stotelės. Ką darote?'),
      a: [t('Give way and let the bus pull out', 'Duodate kelią ir leidžiate autobusui išvažiuoti'), t('Continue – you are on the main carriageway', 'Važiuojate toliau – jūs jau esate važiuojamojoje dalyje'), t('Overtake it quickly', 'Greitai jį aplenkiate')],
      c: 0,
      why: t('In settlements drivers must give way to a route vehicle (bus, trolleybus) moving off from a marked stop.',
        'Gyvenvietėse vairuotojai privalo duoti kelią maršrutinėms transporto priemonėms, išvažiuojančioms iš pažymėtos stotelės.')
    },
    {
      id: 'pri-025', topic: 'priority', ref: 'KET p.102',
      scene: { type: 'road', lanes: [1, 1], items: [{ type: 'side', x: 270, y: 244, w: 70, h: 160, fill: '#5a6068' }], v: [{ id: 'A', at: [305, 330], rot: -90, you: true, signal: 'R', path: 'M305,330 L305,262 Q305,222 345,222 L700,222', n: 2 }, { id: 'B', x: 80, color: 'blue', to: 'S', n: 1 }, { id: 'C', x: 190, y: 236, kind: 'bike', to: 'S', n: 1 }] },
      q: t('You are leaving a courtyard onto the road. Who goes first?', 'Išvažiuojate iš kiemo į kelią. Kas važiuoja pirmas?'),
      a: [t('You, because you turn right', 'Jūs, nes sukate į dešinę'), t('B and the cyclist C, then you', 'B ir dviratininkas C, po to jūs'), t('Only the cyclist C, then you, then B', 'Tik dviratininkas C, tada jūs, tada B')],
      c: 1,
      why: t('A driver leaving an adjacent territory (yard, car park, petrol station) must give way to all vehicles on the road, including cyclists, and to pedestrians.',
        'Išvažiuojantis iš šalia kelio esančios teritorijos (kiemo, aikštelės, degalinės) vairuotojas privalo duoti kelią visoms tuo keliu važiuojančioms transporto priemonėms (ir dviračiams), taip pat pėstiesiems.')
    },
    {
      id: 'pri-026', topic: 'priority', ref: 'KET p.177, 3.14',
      scene: { type: 't', missing: 'N', signs: [{ arm: 'S', s: ['residentialEnd'] }], v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }], hl: ['sign:S'] },
      q: t('You are leaving a residential zone. Who goes first?', 'Išvažiuojate iš gyvenamosios zonos. Kas važiuoja pirmas?'),
      a: [t('You – B is on your left', 'Jūs, nes B yra kairėje'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('When leaving a residential zone you must give way to vehicles on the road you enter and to pedestrians. The road outside the zone counts as the main road, so the right-hand rule does not help you.',
        'Išvažiuodami iš gyvenamosios zonos privalote duoti kelią keliu važiuojančioms transporto priemonėms ir pėstiesiems. Kelias už zonos laikomas pagrindiniu, todėl dešinės rankos taisyklė čia netaikoma.')
    },
    {
      id: 'pri-027', topic: 'priority', ref: 'KET p.30',
      scene: { type: 'road', lanes: [1, 1], items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 360, s: ['pedCrossing'], key: 'ped' }], v: [{ id: 'A', x: 180, you: true, to: 'S', n: 2 }, { x: 400, y: 150, rot: 90, kind: 'ped', walk: true, at: [400, 150], path: 'M400,150 L400,262', n: 1 }], hl: ['zebra'] },
      q: t('A pedestrian is stepping onto the crossing on the opposite side of the road. Must you give way?', 'Pėsčiasis žengia į perėją priešingoje kelio pusėje. Ar privalote duoti kelią?'),
      a: [t('No, he is in the oncoming half', 'Ne, jis yra priešingoje kelio pusėje'), t('Yes – slow down or stop and let him cross', 'Taip – sulėtinate ar sustojate ir praleidžiate'), t('Only if he raises his hand', 'Tik jei jis pakelia ranką')],
      c: 1,
      why: t('On a road with one lane in each direction you must let through a pedestrian who has entered, is stepping onto or is waiting at the crossing in any lane.',
        'Kelyje, kuriame po vieną juostą kiekviena kryptimi, privalote praleisti pėsčiąjį, kuris įžengė ar žengia į bet kurią eismo juostą arba stovi prieš pat ją ir laukia galimybės įžengti.')
    },
    {
      id: 'pri-028', topic: 'priority', ref: 'KET p.31',
      scene: { type: 'road', lanes: [2, 1], items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 450, s: ['pedCrossing'], key: 'ped' }], v: [{ id: 'A', x: 170, lane: 1, you: true, to: 'S', n: 2 }, { id: 'B', x: 340, lane: 0, kind: 'truck', brake: true }, { at: [400, 302], rot: -90, kind: 'ped', walk: true, path: 'M400,302 L400,140', n: 1 }] },
      q: t('The truck in the right lane has stopped in front of the crossing. What do you do?', 'Dešiniojoje juostoje prieš perėją sustojo sunkvežimis. Ką darote?'),
      a: [t('Pass the truck – your lane is free', 'Aplenkiate sunkvežimį – jūsų juosta laisva'), t('Also stop and move on only when sure nobody is on the crossing', 'Taip pat sustojate ir važiuojate tik įsitikinę, kad perėjoje nėra pėsčiųjų'), t('Sound the horn and continue', 'Signalizuojate ir važiuojate')],
      c: 1,
      why: t('If a vehicle has stopped in front of a pedestrian crossing, drivers going in the same direction must also stop and move on only when sure there is no pedestrian on the crossing (if it only slowed down, they must slow down or stop). The truck may be hiding a pedestrian.',
        'Jei prieš pėsčiųjų perėją sustojo transporto priemonė, ta pačia kryptimi važiuojantis vairuotojas taip pat privalo sustoti ir vėl važiuoti tik įsitikinęs, kad perėjoje nėra pėsčiojo (jei ji tik sulėtino greitį, privalu sulėtinti greitį arba sustoti). Sunkvežimis gali užstoti pėsčiąjį.')
    },
    {
      id: 'pri-029', topic: 'priority', ref: 'KET p.27',
      scene: { type: 'x', zebra: ['E'], v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { at: [366, 262], rot: -90, kind: 'ped', walk: true, path: 'M366,262 L366,130', n: 1 }], hl: ['zebra'] },
      q: t('You turn right. A pedestrian is crossing the road you are turning into. What do you do?', 'Sukate į dešinę. Pėsčiasis eina per kelią, į kurį sukate. Ką darote?'),
      a: [t('Turn first – he must wait for vehicles', 'Pasukate pirmas – jis turi palaukti'), t('Let the pedestrian cross, then turn', 'Praleidžiate pėsčiąjį ir tik tada sukate')],
      c: 1,
      why: t('When turning you must give way to pedestrians crossing the carriageway you are turning into.',
        'Sukdami privalote duoti kelią pėstiesiems, einantiems per važiuojamąją dalį, į kurią sukate.')
    },
    {
      id: 'pri-030', topic: 'priority', ref: 'KET p.12, 154',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 3 }, { id: 'C', arm: 'W', to: 'S', kind: 'fire', siren: true, n: 1 }] },
      q: ORDER,
      a: [t('A, B, C', 'A, B, C'), t('C, A, B', 'C, A, B'), t('A, C, B', 'A, C, B'), t('C, B, A', 'C, B, A')],
      c: 1,
      why: t('The fire engine uses blue lights and a siren, so everyone gives way to it first. After that normal rules apply: you are on the main road, so you go before B on the secondary road.',
        'Gaisrinės automobilis važiuoja su įjungtais mėlynais švyturėliais ir garso signalu, todėl visi pirmiausia praleidžia jį. Toliau galioja įprastos taisyklės: jūs esate pagrindiniame kelyje, todėl važiuojate anksčiau nei šalutiniame kelyje esantis B.')
    },
    {
      id: 'pri-031', topic: 'priority', ref: 'KET p.35',
      scene: { type: 'road', lanes: [1, 1], v: [{ id: 'A', x: 170, you: true, to: 'S', n: 2 }, { at: [380, 150], rot: 90, kind: 'ped', cane: true, walk: true, path: 'M380,150 L380,262', n: 1 }] },
      q: t('A person with a white cane is crossing the road away from any crossing. What do you do?', 'Žmogus su balta lazdele eina per kelią ne perėjoje. Ką darote?'),
      a: [t('Continue – he is not on a crossing', 'Važiuojate – jis ne perėjoje'), t('Give way to him', 'Duodate jam kelią'), t('Warn him with the horn', 'Įspėjate garso signalu')],
      c: 1,
      why: t('Drivers must give way to a blind pedestrian using a white cane (and to a person in a wheelchair) everywhere, not only at pedestrian crossings.',
        'Vairuotojai privalo praleisti asmenis su regos negalia, signalizuojančius balta lazdele (ir asmenis su negalia, važiuojančius per kelią vežimėliu), visur, ne tik pėsčiųjų perėjose.')
    },
    {
      id: 'pri-032', topic: 'priority', ref: 'KET p.170',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400 }, { type: 'sign', x: 330, s: ['railCross'], key: 'rail', size: 40 }, { type: 'dim', x1: 330, x2: 384, y: 200, text: '≥ 10 m' }], v: [{ id: 'A', x: 307, you: true }] },
      q: t('There is no stop line, STOP sign, light or barrier at this level crossing. Where do you stop when a train approaches?', 'Prie šios pervažos nėra „Stop“ linijos, ženklo „Stop“, šviesoforo ar užtvaro. Kur sustojate artėjant traukiniui?'),
      a: [t('Right at the first rail', 'Prie pat pirmojo bėgio'), t('No closer than 10 m to the nearest rail', 'Ne arčiau kaip 10 m nuo pirmojo bėgio'), t('At least 50 m before the crossing', 'Ne arčiau kaip 50 m nuo pervažos')],
      c: 1,
      why: t('Without a stop line, sign, light or barrier, you must stop no closer than 10 m to the nearest rail. The 50 m distance is about the ban on stopping or parking near crossings, not where to wait for a train.',
        'Jei nėra „Stop“ linijos, ženklo „Stop“, šviesoforo ar užtvaro, sustoti reikia ne arčiau kaip 10 m nuo pirmojo bėgio. 50 m – tai draudimas sustoti ar stovėti prie pervažos, o ne vieta laukti traukinio.')
    },
    {
      id: 'pri-033', topic: 'priority', ref: 'KET p.173',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400, barrier: 'down', lights: 'flash' }], v: [{ id: 'A', x: 230, you: true }] },
      q: t('The barrier is down and the red lights flash, but you cannot see any train. What do you do?', 'Užtvaras nuleistas, mirksi raudoni žibintai, bet traukinio nesimato. Ką darote?'),
      a: [t('Drive round the barrier carefully', 'Atsargiai apvažiuojate užtvarą'), t('Stop and wait until the barrier opens', 'Sustojate ir laukiate, kol užtvaras pakils'), t('Lift the barrier and drive through', 'Pakeliate užtvarą ir pravažiuojate')],
      c: 1,
      why: t('It is forbidden to enter a crossing when the barrier is down or lowering, and to drive round or lift it. Trains can be fast and quiet – wait for the barrier to rise.',
        'Draudžiama važiuoti per pervažą, kai užtvaras nuleistas ar leidžiasi, taip pat jį apvažiuoti ar savavališkai pakelti. Traukinys gali būti greitas ir tylus – palaukite, kol užtvaras pakils.')
    },
    {
      id: 'pri-034', topic: 'priority', ref: 'KET p.173',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 430, lights: 'flash', train: 'moving' }], v: [{ id: 'A', x: 140, you: true, to: 'ov', ovLen: 80 }, { id: 'B', x: 300, color: 'green', brake: true }] },
      q: t('Vehicle B has stopped before the crossing because a train is coming. May you drive round it?', 'B sustojo prieš pervažą, nes artėja traukinys. Ar galite jį apvažiuoti?'),
      a: [t('Yes, if the oncoming lane is free', 'Taip, jei priešpriešinė juosta laisva'), t('No, it is forbidden', 'Ne, draudžiama')],
      c: 1,
      why: t('Driving round vehicles that have stopped in front of a level crossing is forbidden. Wait behind B.',
        'Draudžiama apvažiuoti prieš pervažą sustojusias transporto priemones. Laukite už B.')
    },
    {
      id: 'pri-035', topic: 'priority', ref: 'KET p.140.2',
      scene: { type: 'road', lanes: [1, 1], items: [{ type: 'sign', x: 450, s: ['w_rail_barrier'], key: 'rail', size: 40 }, { type: 'text', x: 470, y: 120, text: '≈ 80 m', w: 80 }], v: [{ id: 'A', x: 120, you: true, to: 'ov' }, { id: 'B', x: 250, kind: 'truck' }], hl: ['sign:rail'] },
      q: t('A level crossing is about 80 m ahead. May you overtake the slow truck?', 'Maždaug už 80 m – geležinkelio pervaža. Ar galite lenkti lėtai važiuojantį sunkvežimį?'),
      a: [t('Yes, if the road is clear', 'Taip, jei kelias laisvas'), t('No – overtaking is forbidden on crossings and within 100 m before them', 'Ne – lenkti draudžiama pervažose ir likus 100 m iki jų')],
      c: 1,
      why: t('Overtaking is forbidden on level crossings and within 100 m before them, so you stay behind the truck.',
        'Lenkti draudžiama geležinkelio pervažose ir likus 100 m iki jų, todėl važiuojate už sunkvežimio.')
    },
    {
      id: 'pri-036', topic: 'priority', ref: 'KET p.171',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 360, lights: 'flash' }], v: [{ id: 'A', x: 360, you: true, hazard: true }] },
      q: t('Your vehicle has stalled on the level crossing. What do you do first?', 'Jūsų transporto priemonė sustojo pervažoje ir neužsiveda. Ką darote pirmiausia?'),
      a: [t('Stay inside and call for help', 'Liekate viduje ir kviečiate pagalbą'), t('Get the passengers out at once and try to move the vehicle off the crossing', 'Nedelsdami išlaipinate keleivius ir bandote patraukti transporto priemonę iš pervažos'), t('Switch on the hazard lights and wait', 'Įjungiate avarinę šviesos signalizaciją ir laukiate')],
      c: 1,
      why: t('First get everyone out, then try to clear the crossing. If you cannot, warn the train driver – circle your arm, by day with a brightly coloured object, at night with a torch or lantern.',
        'Pirmiausia išlaipinkite žmones, tada bandykite atlaisvinti pervažą. Jei nepavyksta – duokite signalą mašinistui sukdami ranka ratu: šviesiuoju paros metu – su ryškiaspalviu daiktu, tamsiuoju – su žibintu.')
    },
    {
      id: 'pri-037', topic: 'priority', ref: 'KET p.154',
      scene: { type: 'x', signs: S4(['E', 'W'], [['S', 'giveway'], ['N', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'R', you: true, kind: 'quad', signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 1 }], hl: ['sign:S'] },
      q: t('You turn right from the secondary road. B drives straight on the main road. Who goes first?', 'Iš šalutinio kelio sukate į dešinę. B pagrindiniu keliu važiuoja tiesiai. Kas važiuoja pirmas?'),
      a: [t('You – turning right does not cross B’s path', 'Jūs – sukdami į dešinę nekertate B trajektorijos'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('Turning right you join the very lane B is driving in, so your paths do meet. From a secondary road you must give way to B on the main road.',
        'Sukdami į dešinę įvažiuojate į tą pačią juostą, kuria važiuoja B, todėl trajektorijos kertasi. Iš šalutinio kelio privalote duoti kelią pagrindiniu keliu važiuojančiam B.')
    },
    {
      id: 'pri-038', topic: 'priority', ref: 'KET p.155',
      scene: { type: 'x', v: [{ id: 'A', arm: 'W', to: 'L', you: true, kind: 'quad', signal: 'L', n: 2 }, { id: 'B', arm: 'S', to: 'S', color: 'green', n: 1 }], hl: ['v:B'] },
      q: FIRST,
      a: [t('You (A)', 'Jūs (A)'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('Equal intersection: B approaches from your right and you will both use the same road. You give way to B.',
        'Lygiareikšmių kelių sankryža: B artėja iš jūsų dešinės, abu važiuosite tuo pačiu keliu. Duodate kelią B.')
    },
    {
      id: 'pri-039', topic: 'priority', ref: 'KET p.154',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }], hl: ['sign:S'] },
      q: t('You are on the main road; B is on your right. Who goes first?', 'Važiuojate pagrindiniu keliu, B – iš dešinės. Kas važiuoja pirmas?'),
      a: [t('B, because it is on your right', 'B, nes jis iš dešinės'), t('You (A)', 'Jūs (A)')],
      c: 1,
      why: t('The right-hand rule only applies to equal roads. B faces a Give way sign, so it must wait for you on the main road.',
        'Dešinės rankos taisyklė taikoma tik lygiareikšmių kelių sankryžose. B kelyje stovi ženklas „Duoti kelią“, todėl jis turi palaukti, kol pravažiuosite pagrindiniu keliu.')
    },
    {
      id: 'pri-040', topic: 'priority', ref: 'KET p.158',
      scene: { type: 'x', zebra: ['E'], v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', kind: 'quad', n: 2 }, { at: [366, 266], rot: -90, kind: 'bike', path: 'M366,266 L366,120', n: 1 }] },
      q: t('You turn right. A cyclist is crossing the road you are turning into. What do you do?', 'Sukate į dešinę. Dviratininkas kerta kelią, į kurį sukate. Ką darote?'),
      a: [t('Let the cyclist cross first', 'Pirmiausia praleidžiate dviratininką'), t('Turn first – cyclists must give way to motor vehicles', 'Pasukate pirmas – dviratininkai turi praleisti motorines transporto priemones')],
      c: 0,
      why: t('When turning, a driver must give way to cyclists and other road users crossing the carriageway he is turning into.',
        'Sukdamas vairuotojas privalo duoti kelią dviratininkams ir kitiems eismo dalyviams, kertantiems važiuojamąją dalį, į kurią jis suka.')
    }
  ]);
})();
