(() => {
  const t = (en, lt) => ({ en, lt });
  const ORDER = t('In what order will the vehicles drive through the intersection?', 'Kokia eilės tvarka transporto priemonės važiuos per sankryžą?');
  const cap = (en, lt) => ({ en, lt });

  KET.addQuestions([
    {
      id: 'hrd-001', topic: 'priority', ref: 'KET p.154, p.156',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'W', s: ['main'] }, { arm: 'N', s: ['giveway'] }, { arm: 'E', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 1 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 2 }, { id: 'C', arm: 'E', to: 'L', color: 'blue', signal: 'L', n: 3 }],
        caption: cap('The main road turns: South ↔ West', 'Pagrindinis kelias suka: pietūs ↔ vakarai')
      },
      q: ORDER,
      a: [t('A, B, C', 'A, B, C'), t('B, A, C', 'B, A, C'), t('B, C, A', 'B, C, A'), t('A and C together, then B', 'A ir C kartu, tada B')],
      c: 0,
      why: t('Step 1: A and B are on the main road, C is on a secondary road, so C goes last. Step 2: the main road turns here, so A and B apply the equal-intersection rule between themselves (p.156). Their paths cross and A comes from B’s right, so B gives way to A. Many people think the car turning left always waits — but here A follows the main road and is on B’s right.',
        '1 žingsnis: A ir B važiuoja pagrindiniu keliu, C – šalutiniu, todėl C važiuos paskutinis. 2 žingsnis: pagrindinis kelias čia suka, tad A ir B tarpusavyje taiko lygiareikšmių kelių sankryžos taisyklę (156 p.). Jų trajektorijos kertasi, o A yra B dešinėje, todėl B duoda kelią A. Dažnai manoma, kad sukantis į kairę visada laukia, bet čia A važiuoja pagrindiniu keliu ir yra B dešinėje.')
    },
    {
      id: 'hrd-002', topic: 'priority', ref: 'KET p.154, p.156',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'E', s: ['main'] }, { arm: 'N', s: ['giveway'] }, { arm: 'W', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 1 }, { id: 'C', arm: 'E', to: 'S', color: 'green', n: 1 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 2 }],
        caption: cap('The main road turns: South ↔ East', 'Pagrindinis kelias suka: pietūs ↔ rytai')
      },
      q: ORDER,
      a: [t('A and C together, then B', 'A ir C kartu, tada B'), t('C, A, B', 'C, A, B'), t('A, B, C', 'A, B, C'), t('B, A, C', 'B, A, C')],
      c: 0,
      why: t('A and C are on the main road; B is on a secondary road and must wait for main-road vehicles whose path it crosses (p.154). Between A and C the equal-road rule applies (p.156), but their paths do not cross: A turns right into its own lane while C drives straight in the other lane. So A and C go together, and B goes after C has passed.',
        'A ir C važiuoja pagrindiniu keliu; B – šalutiniu ir privalo praleisti pagrindiniu keliu važiuojančius, kurių trajektoriją kerta (154 p.). Tarp A ir C galioja lygiareikšmių kelių sankryžos taisyklė (156 p.), tačiau jų trajektorijos nesikerta: A suka į dešinę į savo juostą, o C važiuoja tiesiai kita juosta. Todėl A ir C važiuoja kartu, o B – kai pravažiuos C.')
    },
    {
      id: 'hrd-003', topic: 'priority', ref: 'KET p.155, p.157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 3 }, { id: 'B', arm: 'E', to: 'L', color: 'green', signal: 'L', n: 2 }, { id: 'C', arm: 'N', to: 'S', color: 'blue', n: 1 }], caption: cap('No signs, no traffic lights', 'Nėra nei ženklų, nei šviesoforų') },
      q: ORDER,
      a: [t('C, B, A', 'C, B, A'), t('A and C together, then B', 'A ir C kartu, tada B'), t('B, C, A', 'B, C, A'), t('C, A, B', 'C, A, B')],
      c: 0,
      why: t('Equal roads: give way to the right when paths cross. C has nobody on its right, so C goes first. B turns left into C’s lane and C is on B’s right, so B waits for C. A crosses B’s path and B is on A’s right, so A must wait for B — even though A could physically pass alongside C. Order: C, B, A.',
        'Lygiareikšmių kelių sankryža: kelią duodame iš dešinės artėjančioms transporto priemonėms, jei trajektorijos kertasi. C dešinėje nieko nėra – C važiuoja pirmas. B suka į kairę į C juostą, o C yra B dešinėje, todėl B laukia C. A kerta B trajektoriją, o B yra A dešinėje, todėl A turi laukti B, nors fiziškai galėtų pravažiuoti kartu su C. Tvarka: C, B, A.')
    },
    {
      id: 'hrd-004', topic: 'priority', ref: 'KET p.12, p.155',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 3 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }, { id: 'C', arm: 'W', to: 'S', kind: 'ambulance', siren: true, n: 1 }], caption: cap('C: blue lights and siren on', 'C: įjungti mėlyni švyturėliai ir garso signalas') },
      q: ORDER,
      a: [t('C, B, A', 'C, B, A'), t('B, A, C', 'B, A, C'), t('B, C, A', 'B, C, A'), t('C, A, B', 'C, A, B')],
      c: 0,
      why: t('Everyone must immediately give way to an emergency vehicle with blue lights and a siren (p.12), so C goes first even though it comes from the left. After that the normal equal-road rule applies: B is on A’s right, so B goes before A.',
        'Specialiajai transporto priemonei su įjungtais mėlynais švyturėliais ir garso signalu visi privalo nedelsdami duoti kelią (12 p.), todėl C važiuoja pirmas, nors artėja iš kairės. Toliau – įprasta lygiareikšmių kelių taisyklė: B yra A dešinėje, todėl B važiuoja prieš A.')
    },
    {
      id: 'hrd-005', topic: 'priority', ref: 'KET p.102, p.27',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'side', x: 176, y: 244, w: 48, h: 160, fill: '#b9bdc4' }, { type: 'text', x: 200, y: 375, w: 110, text: 'Kiemas / Yard' }],
        v: [
          { id: 'A', at: [200, 318], rot: -90, you: true, signal: 'L', path: 'M200,318 L200,232 Q200,178 146,178 L-120,178', n: 2 },
          { id: 'B', x: 40, dir: 'E', to: 'S', color: 'green', n: 1 },
          { id: 'C', x: 560, dir: 'W', to: 'S', color: 'blue', n: 1 }
        ]
      },
      q: t('You are leaving a yard and want to turn left. Who goes first?', 'Išvažiuojate iš kiemo ir norite sukti į kairę. Kas važiuoja pirmas?'),
      a: [t('B and C, then you', 'B ir C, tada jūs'), t('B, then you, then C', 'B, tada jūs, tada C'), t('You, because C is on your right and B is far away', 'Jūs, nes C yra jūsų dešinėje, o B dar toli'), t('C, then you, then B', 'C, tada jūs, tada B')],
      c: 0,
      why: t('A driver entering the road from an adjacent territory (yard, car park, petrol station) must give way to all vehicles on that road, whichever side they come from (p.102). The right-hand rule does not apply here. You also give way to pedestrians whose path you cross (p.27).',
        'Įvažiuodamas į kelią iš šalia esančios teritorijos (kiemo, aikštelės, degalinės), vairuotojas privalo duoti kelią visoms tuo keliu važiuojančioms transporto priemonėms, nesvarbu, iš kurios pusės jos važiuoja (102 p.). Dešinės rankos taisyklė čia netaikoma. Taip pat praleidžiate pėsčiuosius, kurių kelią kertate (27 p.).')
    },
    {
      id: 'hrd-006', topic: 'priority', ref: 'KET p.157, p.158',
      scene: {
        type: 'x',
        v: [
          { id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 },
          { id: 'B', arm: 'N', to: 'S', color: 'green', n: 1 },
          { id: 'C', kind: 'bike', at: [226, 128], rot: 90, path: 'M226,128 L226,290', n: 1 }
        ],
        caption: cap('C: cyclist crossing the road you turn into', 'C: dviratininkas kerta kelią, į kurį sukate')
      },
      q: t('No signs. You turn left. Who goes first?', 'Ženklų nėra. Jūs sukate į kairę. Kas važiuoja pirmas?'),
      a: [t('B and the cyclist C, then you', 'B ir dviratininkas C, tada jūs'), t('B, then you, then the cyclist', 'B, tada jūs, tada dviratininkas'), t('You first, the cyclist must wait for cars', 'Jūs pirmas – dviratininkas turi laukti automobilių'), t('The cyclist, you, then B', 'Dviratininkas, jūs, tada B')],
      c: 0,
      why: t('Turning left you give way to oncoming B going straight (p.157). When turning, you must also give way to cyclists and other road users crossing the road you turn into (p.158). B and the cyclist do not conflict with each other, so both go before you.',
        'Sukdami į kairę praleidžiate priešpriešiais tiesiai važiuojantį B (157 p.). Sukdami taip pat privalote praleisti dviratininkus ir kitus eismo dalyvius, kertančius kelią, į kurį sukate (158 p.). B ir dviratininkas vienas kitam netrukdo, todėl abu važiuoja prieš jus.')
    },
    {
      id: 'hrd-007', topic: 'priority', ref: 'KET p.27, p.28',
      scene: {
        type: 'x', zebra: ['E'],
        lights: [{ arm: 'S', state: 'green' }],
        v: [
          { id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 },
          { kind: 'ped', at: [366, 238], rot: -90, walk: true, path: 'M366,238 L366,128', n: 1 }
        ],
        caption: cap('Your light is green; pedestrians on the crossing also have green', 'Jums dega žalias signalas; pėstiesiems perėjoje taip pat dega žalias')
      },
      q: t('You have a green light and turn right. What do you do?', 'Jums dega žalias signalas ir sukate į dešinę. Ką darote?'),
      a: [t('Let the pedestrian cross first, then turn', 'Praleidžiu pėsčiąjį, tada suku'), t('Turn — a green light gives me priority', 'Suku – žalias signalas suteikia man pirmenybę'), t('Sound the horn so the pedestrian hurries up', 'Duodu garso signalą, kad pėsčiasis paskubėtų')],
      c: 0,
      why: t('A green light lets you go, but when turning at an intersection you must give way to pedestrians on, stepping onto or waiting at the road you turn into (p.27), and to pedestrians finishing crossing on their signal (p.28). The horn in a settlement is only for preventing an accident (p.88).',
        'Žalias signalas leidžia važiuoti, tačiau sukdami sankryžoje privalote praleisti pėsčiuosius, įžengusius ar žengiančius į kelio, į kurį sukate, eismo juostą arba laukiančius prieš pat ją (27 p.), taip pat nespėjusius pereiti pėsčiuosius, kurie įžengė į važiuojamąją dalį degant leidžiančiam eiti signalui (28 p.). Garso signalas gyvenvietėje – tik eismo įvykiui išvengti (88 p.).')
    },
    {
      id: 'hrd-008', topic: 'priority', ref: 'KET p.3.14, p.157',
      scene: {
        type: 'x', gravel: ['S', 'N'],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, kind: 'quad', n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 1 }, { id: 'C', arm: 'N', to: 'L', color: 'blue', signal: 'L', n: 3 }],
        caption: cap('No signs. North–south: gravel; east–west: asphalt', 'Ženklų nėra. Šiaurė–pietūs: žvyras; rytai–vakarai: asfaltas')
      },
      q: ORDER,
      a: [t('B, A, C', 'B, A, C'), t('B, C, A', 'B, C, A'), t('A, C, B', 'A, C, B'), t('A and B together, then C', 'A ir B kartu, tada C')],
      c: 0,
      why: t('A paved road is the main road in relation to a gravel road (p.3.14), so B goes first. A and C are both on gravel, i.e. equal to each other. C turns left and must give way to oncoming A going straight (p.157). Order: B, A, C.',
        'Kelias su kietąja danga yra pagrindinis žvyrkelio atžvilgiu (3.14 p.), todėl B važiuoja pirmas. A ir C abu važiuoja žvyrkeliu, t. y. jų keliai lygiareikšmiai. C suka į kairę ir privalo praleisti priešpriešiais tiesiai važiuojantį A (157 p.). Tvarka: B, A, C.')
    },
    {
      id: 'hrd-009', topic: 'priority', ref: 'KET p.157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'R', color: 'green', signal: 'R', n: 1 }], caption: cap('No signs. Both want to enter the same road', 'Ženklų nėra. Abu nori įvažiuoti į tą patį kelią') },
      q: t('You turn left, the oncoming car B turns right into the same road. Who goes first?', 'Jūs sukate į kairę, priešpriešiais važiuojantis B suka į dešinę į tą patį kelią. Kas važiuoja pirmas?'),
      a: [t('B', 'B'), t('You, because B is turning', 'Jūs, nes B suka'), t('You, because you reached the intersection first', 'Jūs, nes pirmas privažiavote sankryžą')],
      c: 0,
      why: t('A driver turning left must give way to oncoming vehicles going straight OR turning right (p.157). The fact that B is also turning does not help you.',
        'Sukantis į kairę vairuotojas privalo duoti kelią transporto priemonėms, priešpriešiais važiuojančioms tiesiai ARBA į dešinę (157 p.). Tai, kad B taip pat suka, jums pirmenybės nesuteikia.')
    },
    {
      id: 'hrd-010', topic: 'priority', ref: 'KET Annex 1, sign 203; p.154',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout', 'giveway'] }, { arm: 'E', s: ['roundabout', 'giveway'] }, { arm: 'N', s: ['roundabout', 'giveway'] }, { arm: 'W', s: ['roundabout', 'giveway'] }], v: [{ id: 'A', ring: 128, to: 'E', you: true, n: 1 }, { id: 'B', arm: 'S', to: 'N', color: 'green', n: 2 }] },
      q: t('You (A) are already driving in the roundabout. B is about to enter. Who goes first?', 'Jūs (A) jau važiuojate žiedu. B ruošiasi įvažiuoti. Kas važiuoja pirmas?'),
      a: [t('You (A)', 'Jūs (A)'), t('B, because it is on your right', 'B, nes jis jūsų dešinėje'), t('B, because it goes straight across', 'B, nes jis važiuoja tiesiai')],
      c: 0,
      why: t('Every entry has a “Give way” sign, so drivers entering must give way to those already in the roundabout. KET has no special roundabout priority rule — priority comes from the signs, and here they favour the ring. The right-hand rule does not apply because there are priority signs.',
        'Prie kiekvieno įvažiavimo stovi ženklas „Duoti kelią“, todėl įvažiuojantieji praleidžia jau važiuojančius žiedu. KET neturi atskiros žiedinių sankryžų pirmumo taisyklės – pirmumą nustato ženklai, o čia jie suteikia pirmenybę žiedu važiuojantiems. Dešinės rankos taisyklė netaikoma, nes yra pirmumo ženklai.')
    },
    {
      id: 'hrd-011', topic: 'priority', ref: 'KET p.154, p.156',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'E', s: ['main'] }, { arm: 'N', s: ['giveway'] }, { arm: 'W', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'E', to: 'L', you: true, signal: 'L', n: 1 }, { id: 'B', arm: 'S', to: 'S', color: 'green', n: 2 }, { id: 'C', arm: 'N', to: 'L', color: 'blue', signal: 'L', n: 3 }],
        caption: cap('The main road turns: East ↔ South', 'Pagrindinis kelias suka: rytai ↔ pietūs')
      },
      q: ORDER,
      a: [t('A, B, C', 'A, B, C'), t('B, A, C', 'B, A, C'), t('B, C, A', 'B, C, A'), t('A and C together, then B', 'A ir C kartu, tada B')],
      c: 0,
      why: t('A and B are on the main road, C on the secondary road, so C goes last. Between A and B the equal-road rule applies because the main road turns (p.156). Their paths cross and A is on B’s right, so B waits. The left-turn rule p.157 only concerns oncoming traffic — B is not oncoming to A.',
        'A ir B važiuoja pagrindiniu keliu, C – šalutiniu, todėl C važiuos paskutinis. Tarp A ir B galioja lygiareikšmių kelių taisyklė, nes pagrindinis kelias suka (156 p.). Jų trajektorijos kertasi, o A yra B dešinėje, todėl B laukia. Sukimo į kairę taisyklė (157 p.) taikoma tik priešpriešiniam eismui, o B A atžvilgiu priešpriešiais nevažiuoja.')
    },
    {
      id: 'hrd-012', topic: 'lights', ref: 'KET p.167, p.157, p.3.14',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'N', s: ['giveway'] }],
        lights: [{ arm: 'S', state: 'green' }, { arm: 'N', state: 'green' }],
        v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'green', n: 1 }],
        hl: ['light:S', 'light:N', 'v:B']
      },
      q: t('The traffic lights work. Your road has a “Main road” sign, B’s road a “Give way” sign. You turn left. Who goes first?', 'Šviesoforai veikia. Jūsų kelyje – ženklas „Pagrindinis kelias“, B kelyje – „Duoti kelią“. Jūs sukate į kairę. Kas važiuoja pirmas?'),
      a: [t('B', 'B'), t('You, because you are on the main road', 'Jūs, nes važiuojate pagrindiniu keliu'), t('Whoever starts moving first', 'Tas, kas pirmas pajuda')],
      c: 0,
      why: t('When traffic lights work, you follow the lights whatever the priority signs say (p.167) — there is no main road at a regulated intersection (p.3.14). Both have green, so the normal rule applies: turning left you give way to oncoming B going straight (p.157).',
        'Kai veikia šviesoforas, vadovaujamasi jo signalais, kad ir kokie būtų pirmumo ženklai (167 p.) – reguliuojamose sankryžose pagrindinio kelio nėra (3.14 p.). Abiem dega žalias, todėl taikoma įprasta taisyklė: sukdami į kairę praleidžiate priešpriešiais tiesiai važiuojantį B (157 p.).')
    },
    {
      id: 'hrd-013', topic: 'lights', ref: 'KET p.167, p.154',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'N', s: ['giveway'] }, { arm: 'W', s: ['main'] }, { arm: 'E', s: ['main'] }],
        lights: [{ arm: 'S', state: 'off' }, { arm: 'W', state: 'off' }],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }],
        caption: cap('The traffic lights are switched off', 'Šviesoforai išjungti'),
        hl: ['sign:S', 'sign:W']
      },
      q: t('The traffic lights are completely switched off. Who goes first?', 'Šviesoforai visiškai išjungti. Kas važiuoja pirmas?'),
      a: [t('B', 'B'), t('You, because B comes from your left', 'Jūs, nes B atvažiuoja iš kairės'), t('Nobody may go until the lights work again', 'Niekas negali važiuoti, kol neįsijungs šviesoforas')],
      c: 0,
      why: t('If the lights are off (or flashing yellow), you follow the road signs (p.167). Your approach has “Give way”, B’s road is the main road, so you give way to B (p.154). The right-hand rule only applies when there are no priority signs.',
        'Jeigu šviesoforas išjungtas (arba mirksi geltonai), vadovaujamasi kelio ženklais (167 p.). Jūsų kelyje – „Duoti kelią“, B važiuoja pagrindiniu keliu, todėl praleidžiate B (154 p.). Dešinės rankos taisyklė taikoma tik tada, kai pirmumo ženklų nėra.')
    },
    {
      id: 'hrd-014', topic: 'lights', ref: 'KET p.163',
      scene: {
        type: 'x',
        lights: [{ arm: 'S', state: 'red', arrow: 'R' }, { arm: 'W', state: 'green' }],
        v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }],
        hl: ['light:S', 'v:B']
      },
      q: t('Your main light is red, the additional green arrow to the right is on. B has green. Who goes first?', 'Jums dega raudonas signalas, o papildomoje sekcijoje – žalia rodyklė į dešinę. Transporto priemonei B dega žalias. Kas važiuoja pirmas?'),
      a: [t('B', 'B'), t('You, the green arrow gives you priority', 'Jūs – žalia rodyklė suteikia pirmenybę'), t('You, because B is on your left', 'Jūs, nes B yra kairėje')],
      c: 0,
      why: t('When you drive on an additional-section arrow shown together with a red (or yellow) light, you must give way to road users moving from other directions on their green signal (p.163). B has green and drives into the lane you turn into, so B goes first.',
        'Važiuodamas pagal papildomos sekcijos rodyklę, įjungtą kartu su raudonu (ar geltonu) signalu, vairuotojas privalo duoti kelią iš kitų krypčių pagal leidžiamąjį signalą judantiems eismo dalyviams (163 p.). Transporto priemonei B dega žalias signalas ir ji važiuoja į juostą, į kurią sukate, todėl B važiuoja pirmas.')
    },
    {
      id: 'hrd-015', topic: 'lights', ref: 'KET p.163.1, p.157',
      scene: {
        type: 'x',
        lights: [{ arm: 'S', state: 'green' }, { arm: 'N', state: 'green' }],
        v: [{ id: 'A', arm: 'S', to: 'U', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'green', n: 1 }]
      },
      q: t('You have green and want to make a U-turn. B comes from the opposite side, also on green. Who goes first?', 'Jums dega žalias signalas ir norite apsisukti. B atvažiuoja iš priešingos pusės, jam taip pat dega žalias. Kas važiuoja pirmas?'),
      a: [t('B', 'B'), t('You, because you are on the left and turn first', 'Jūs, nes esate kairėje ir pirmas pradedate manevrą'), t('You, a green light allows a U-turn without restrictions', 'Jūs – žalias signalas leidžia apsisukti be apribojimų')],
      c: 0,
      why: t('A green circle allows a U-turn, but when making a U-turn at an intersection controlled by lights you must give way to road users moving from other directions on green (p.163.1), and like a left turn, to oncoming traffic going straight or right (p.157).',
        'Žalias signalas leidžia apsisukti, tačiau apsisukdamas šviesoforu reguliuojamoje sankryžoje vairuotojas privalo duoti kelią iš kitų krypčių pagal leidžiamąjį signalą judantiems (163.1 p.), o kaip ir sukant į kairę – priešpriešiais tiesiai ar į dešinę važiuojantiems (157 p.).')
    },
    {
      id: 'hrd-016', topic: 'lights', ref: 'KET p.7, p.77.3',
      scene: {
        type: 'x',
        lights: [{ arm: 'S', state: 'green' }],
        controller: { face: 'S', pose: 'up' },
        v: [{ id: 'A', arm: 'S', to: 'S', you: true }],
        hl: ['controller']
      },
      q: t('Your traffic light shows green, but the traffic controller has raised his arm up. What do you do?', 'Jums dega žalias šviesoforo signalas, bet reguliuotojas pakėlė ranką aukštyn. Ką darote?'),
      a: [t('Stop: the controller’s signal must be obeyed', 'Sustoju – privalau vykdyti reguliuotojo signalą'), t('Drive on — the green light has priority', 'Važiuoju – pirmenybę turi žalias signalas'), t('Drive on only if I am going straight', 'Važiuoju toliau, bet tik tiesiai')],
      c: 0,
      why: t('Road users must obey the traffic controller’s requirements (p.7); a controller’s signal overrides traffic lights and signs. An arm raised up forbids all movement in every direction (p.77.3). Only a driver who could stop solely by braking sharply may continue (p.166).',
        'Eismo dalyviai privalo vykdyti reguliuotojo nurodymus (7 p.); reguliuotojo signalai turi pirmenybę prieš šviesoforo signalus ir kelio ženklus. Aukštyn pakelta ranka draudžia visiems eismo dalyviams judėti bet kuria kryptimi (77.3 p.). Važiuoti toliau gali tik tas, kuris galėtų sustoti tik staigiai stabdydamas (166 p.).')
    },
    {
      id: 'hrd-017', topic: 'lights', ref: 'KET p.77.1.1',
      scene: {
        type: 'x',
        controller: { face: 'S', pose: 'side' },
        v: [{ id: 'A', arm: 'W', to: 'L', you: true, signal: 'L' }],
        hl: ['controller']
      },
      q: t('The controller faces south with arms stretched out to the sides; you approach from his side and want to turn left. May you?', 'Reguliuotojas stovi krūtine į pietus, rankos ištiestos į šalis; jūs atvažiuojate iš jo šono ir norite sukti į kairę. Ar galite?'),
      a: [t('No — from the sides only straight and right are allowed', 'Ne – iš šonų leidžiama važiuoti tik tiesiai ir į dešinę'), t('Yes — from the sides all directions are allowed', 'Taip – iš šonų leidžiama visomis kryptimis'), t('Yes, after giving way to oncoming traffic', 'Taip, praleidęs priešpriešinį eismą')],
      c: 0,
      why: t('With arms stretched to the sides (or lowered), traffic from the left and right sides may go straight and right only, and pedestrians may cross; from the chest and back all traffic is stopped (p.77.1). “All directions from the left side” is the right-arm-forward signal — a common mix-up.',
        'Kai rankos ištiestos į šalis (ar nuleistos), iš kairiojo ir dešiniojo šono leidžiama važiuoti tik tiesiai ir į dešinę, o pėstiesiems – eiti; iš krūtinės ir nugaros pusės eismas draudžiamas (77.1 p.). „Visomis kryptimis iš kairiojo šono“ – tai dešinės rankos ištiestos į priekį signalas; juos dažnai supainioja.')
    },
    {
      id: 'hrd-018', topic: 'lights', ref: 'KET p.160',
      scene: {
        type: 'x',
        lights: [{ arm: 'S', state: 'green' }],
        v: [
          { id: 'A', arm: 'S', to: 'S', you: true },
          { at: [324, 112], rot: -90, color: 'grey', brake: true },
          { at: [324, 36], rot: -90, kind: 'truck', color: 'white', brake: true }
        ],
        caption: cap('A traffic jam right after the intersection', 'Iškart už sankryžos – spūstis')
      },
      q: t('You have green, but the traffic beyond the intersection is stuck. What do you do?', 'Jums dega žalias, bet už sankryžos eismas stovi. Ką darote?'),
      a: [t('Wait before the stop line until there is room beyond the intersection', 'Laukiu prieš „Stop“ liniją, kol už sankryžos atsiras vietos'), t('Enter the intersection — I have green', 'Įvažiuoju į sankryžą – man dega žalias'), t('Enter and wait in the middle; the others will go round me', 'Įvažiuoju ir laukiu viduryje – kiti mane apvažiuos')],
      c: 0,
      why: t('It is forbidden to enter an intersection if a jam ahead would force you to stop inside it and block crossing traffic (p.160). A green light does not cancel this rule.',
        'Draudžiama įvažiuoti į sankryžą, jeigu už jos esanti kliūtis priverstų sustoti sankryžoje ir trukdyti kitų transporto priemonių eismui (160 p.). Žalias signalas šios taisyklės nepanaikina.')
    },
    {
      id: 'hrd-019', topic: 'signs', ref: 'KET Annex 1, III ch. p.5; p.150.8',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main', 'noStop'] }, { arm: 'W', s: ['giveway'] }, { arm: 'E', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true }],
        caption: cap('You want to stop 20 m after the intersection, on the right', 'Norite sustoti dešinėje, 20 m už sankryžos'),
        hl: ['sign:S']
      },
      q: t('There are no other signs after the intersection. May you stop 20 m beyond it on the right?', 'Už sankryžos kitų ženklų nėra. Ar galite sustoti dešinėje, 20 m už jos?'),
      a: [t('Yes — the no-stopping zone ends at the intersection', 'Taip – draudimo sustoti zona baigiasi sankryžoje'), t('No — the ban applies until an “End of all restrictions” sign', 'Ne – draudimas galioja iki ženklo „Apribojimų pabaiga“'), t('No — the ban applies for the next 100 m', 'Ne – draudimas galioja dar 100 m')],
      c: 0,
      why: t('Prohibitory signs with a zone (incl. “No stopping”) apply from the sign to the nearest intersection marked with priority signs (Annex 1, prohibitory signs p.5). After the intersection the ban no longer applies — just keep the 5 m distance from the intersection (p.150.8).',
        'Galiojimo zoną turinčių draudžiamųjų ženklų (taip pat ir „Sustoti draudžiama“) draudimai galioja nuo ženklo iki artimiausios pirmumo ženklais pažymėtos sankryžos (1 priedo draudžiamųjų ženklų 5 p.). Už sankryžos draudimas nebegalioja – tik laikykitės 5 m atstumo nuo sankryžos (150.8 p.).')
    },
    {
      id: 'hrd-020', topic: 'signs', ref: 'KET Annex 1, sign 332',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [
          { type: 'sign', x: 110, s: ['noStop'] },
          { type: 'yellowEdge', x: 110, w: 300 },
          { type: 'text', x: 260, y: 300, w: 150, text: '1.4 →' }
        ],
        v: [{ id: 'A', x: 50, dir: 'E', to: 'stop', stopX: 470, you: true, signal: 'R', n: 1 }],
        hl: ['sign:r110']
      },
      q: t('A “No stopping” sign is used together with a solid yellow edge line. Where does the ban end?', '„Sustoti draudžiama“ ženklas naudojamas kartu su ištisine geltona linija kelio krašte. Kur baigiasi draudimas?'),
      a: [t('Where the yellow line ends', 'Ten, kur baigiasi geltona linija'), t('Only at the next intersection', 'Tik artimiausioje sankryžoje'), t('25 m after the sign', '25 m už ženklo')],
      c: 0,
      why: t('If sign 332 “No stopping” is used together with marking 1.4 (solid yellow line), it applies until the end of that line (Annex 1, sign 332). After the line ends you may stop if no other rule forbids it.',
        'Jeigu ženklas Nr. 332 „Sustoti draudžiama“ naudojamas kartu su 1.4 ženklinimo linija (ištisine geltona), jis galioja iki šios linijos pabaigos (1 priedo ženklas Nr. 332). Linijai pasibaigus sustoti galima, jei to nedraudžia kitos taisyklės.')
    },
    {
      id: 'hrd-021', topic: 'signs', ref: 'KET Annex 1, sign 301',
      scene: { type: 'signs', signs: [['noEntry']] },
      q: t('Who may drive past this sign?', 'Kas gali važiuoti pro šį ženklą?'),
      a: [t('Only route (public transport) vehicles', 'Tik maršrutinis transportas'), t('Nobody', 'Niekas'), t('Light quadricycles and mopeds', 'Lengvieji keturračiai ir mopedai'), t('Local residents', 'Vietos gyventojai')],
      c: 0,
      why: t('“No entry” (301) forbids entry for all vehicles except route transport (buses, trolleybuses on their routes). Quadricycles, mopeds and residents have no exception.',
        '„Įvažiuoti draudžiama“ (301) draudžia įvažiuoti visoms transporto priemonėms, išskyrus maršrutinį transportą. Keturračiams, mopedams ar gyventojams išimčių nėra.')
    },
    {
      id: 'hrd-022', topic: 'speed', ref: 'KET p.131.6, Annex 1 sign 336',
      scene: { type: 'view', signs: [{ s: ['endAll'], side: 'right', t: 0.45 }], objects: [{ lane: 'oncoming', t: 0.15, color: 'grey' }], caption: cap('Outside a settlement · asphalt · you drive a B1 quadricycle', 'Už gyvenvietės · asfaltas · vairuojate B1 keturratį') },
      q: t('You drive a B1 quadricycle past this sign outside a settlement on asphalt. What is your maximum speed?', 'Už gyvenvietės asfaltuotu keliu B1 keturračiu pravažiuojate šį ženklą. Kokiu didžiausiu greičiu galite važiuoti?'),
      a: [t('70 km/h', '70 km/h'), t('90 km/h', '90 km/h'), t('80 km/h', '80 km/h'), t('No limit until the next sign', 'Neribojamas iki kito ženklo')],
      c: 0,
      why: t('“End of all restrictions” cancels sign-imposed limits, so the general KET limits apply again. For quadricycles (keturračiai) the general limit outside settlements is 70 km/h (p.131.6) — the 90 km/h limit is for cars.',
        '„Apribojimų pabaiga“ panaikina ženklais nustatytus apribojimus, todėl vėl galioja bendrieji KET greičio apribojimai. Keturračiais ne gyvenvietėse leidžiama važiuoti ne didesniu kaip 70 km/h greičiu (131.6 p.); 90 km/h – lengviesiems automobiliams.')
    },
    {
      id: 'hrd-023', topic: 'speed', ref: 'KET p.131.6, p.132',
      scene: { type: 'view', signs: [{ s: ['speed:90'], side: 'right', t: 0.45 }], caption: cap('You drive a B1 quadricycle', 'Vairuojate B1 keturratį') },
      q: t('You drive a B1 quadricycle. May you drive at 90 km/h after this sign?', 'Vairuojate B1 keturratį. Ar už šio ženklo galite važiuoti 90 km/h greičiu?'),
      a: [t('No, a quadricycle may not exceed 70 km/h', 'Ne, keturračiu negalima viršyti 70 km/h'), t('Yes, the sign allows 90 km/h for everyone', 'Taip, ženklas leidžia 90 km/h visiems'), t('Yes, if the road is dry', 'Taip, jei kelias sausas')],
      c: 0,
      why: t('A sign may change the limit, but a driver may never exceed the maximum KET sets for their vehicle (p.132). For quadricycles that is 70 km/h (p.131.6).',
        'Ženklas gali keisti greičio apribojimą, tačiau vairuotojas jokiu atveju negali viršyti KET jo transporto priemonei nustatyto didžiausio greičio (132 p.). Keturračiams tai – 70 km/h (131.6 p.).')
    },
    {
      id: 'hrd-024', topic: 'rules', ref: 'KET p.181.1.1',
      scene: {
        type: 'road', lanes: [2, 1],
        items: [{ type: 'sign', x: 140, s: ['busLane', 'plate:A+'] }],
        v: [{ id: 'A', x: 80, dir: 'E', lane: 1, kind: 'quad', you: true, signal: 'R', to: 'right' }, { x: 420, dir: 'E', lane: 0, kind: 'bus' }]
      },
      q: t('The right lane is marked “A+”. May you use it with your B1 quadricycle (keturratis)?', 'Dešinioji juosta pažymėta „A+“. Ar galite ja važiuoti savo B1 keturračiu?'),
      a: [t('No — only light quadricycles are allowed there, not B1 quadricycles', 'Ne – ja leidžiama važiuoti tik lengviesiems keturračiams, o ne B1 keturračiams'), t('Yes — all quadricycles may use an A+ lane', 'Taip – A+ juosta gali važiuoti visi keturračiai'), t('Yes, if 4 or more people are on board', 'Taip, jei važiuoja 4 ir daugiau žmonių')],
      c: 0,
      why: t('An A+ lane is for route vehicles, plus bicycles, e-scooters, mopeds and LIGHT quadricycles (p.181.1.1). A B1 quadricycle is a “keturratis”, not a light one, so it may not use the lane (except to turn right where it is not separated by a solid line, p.182). The 4+ exception applies only to cars when the lane is marked “4+”.',
        'A+ juosta skirta maršrutiniam transportui, taip pat dviračiams, elektrinėms mikrojudumo priemonėms, mopedams ir LENGVIESIEMS keturračiams (181.1.1 p.). B1 kategorijos transporto priemonė – keturratis, o ne lengvasis keturratis, todėl važiuoti šia juosta negalima (išskyrus sukimą į dešinę, kai juosta neatskirta ištisine linija, 182 p.). Išimtis „4+“ – tik automobiliams, kai juosta pažymėta „4+“.')
    },
    {
      id: 'hrd-025', topic: 'vehicle', ref: 'KET p.230',
      scene: { type: 'illus', name: 'calendar', from: 'XII|1', to: 'II|28', label: t('Quadricycles: no summer tyres', 'Keturračiai: be vasarinių padangų') },
      q: t('It is 20 November and the road is dry. May you drive your B1 quadricycle with summer tyres?', 'Lapkričio 20 d., kelias sausas. Ar galite važiuoti B1 keturračiu su vasarinėmis padangomis?'),
      a: [t('Yes', 'Taip'), t('No, summer tyres are banned from 10 November', 'Ne, vasarinės padangos draudžiamos nuo lapkričio 10 d.'), t('Only in a settlement', 'Tik gyvenvietėje')],
      c: 0,
      why: t('The 10 November – 31 March ban applies to cars, not to quadricycles. Quadricycles may not use summer tyres in December–February, and in March–November only when at least part of the road is covered with snow or ice (p.230). A dry road on 20 November is allowed.',
        'Draudimas nuo lapkričio 10 d. iki kovo 31 d. taikomas automobiliams, o ne keturračiams. Keturračiais su vasarinėmis padangomis draudžiama važiuoti gruodžio–vasario mėn., o kovo–lapkričio mėn. – tik kai bent dalis važiuojamosios dalies apsnigta ar apledėjusi (230 p.). Todėl lapkričio 20 d. sausu keliu važiuoti galima.')
    },
    {
      id: 'hrd-026', topic: 'safety', ref: 'KET p.92',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'triangle', x: 220 }, { type: 'dim', x1: 228, x2: 400, text: '? m' }, { type: 'text', x: 300, y: 30, w: 210, text: 'Gyvenvietė / Settlement' }],
        v: [{ id: 'A', x: 430, dir: 'E', you: true, signal: 'H' }]
      },
      explainScene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'triangle', x: 220 }, { type: 'dim', x1: 228, x2: 400, text: '≥ 25 m' }, { type: 'text', x: 300, y: 30, w: 210, text: 'Gyvenvietė / Settlement' }],
        v: [{ id: 'A', x: 430, dir: 'E', you: true, signal: 'H' }], hl: ['triangle']
      },
      q: t('In a town your car stopped after an accident. How far at least must the warning triangle be placed?', 'Mieste po eismo įvykio jūsų automobilis sustojo. Kokiu mažiausiu atstumu reikia pastatyti avarinio sustojimo ženklą?'),
      a: [t('25 m', '25 m'), t('50 m', '50 m'), t('15 m', '15 m'), t('100 m', '100 m')],
      c: 0,
      why: t('In settlements the warning triangle is placed at least 25 m, outside settlements at least 50 m behind the vehicle, on the same side of the road (p.92). People often mix the two values up.',
        'Gyvenvietėse avarinio sustojimo ženklas statomas ne arčiau kaip 25 m, o ne gyvenvietėse – ne arčiau kaip 50 m nuo transporto priemonės, toje pačioje kelio pusėje (92 p.). Šias reikšmes dažnai painioja.')
    },
    {
      id: 'hrd-027', topic: 'rules', ref: 'KET p.140.2, p.150.1, p.170',
      scene: {
        type: 'rail',
        items: [{ type: 'rail', x: 500 }, { type: 'sign', x: 300, s: ['w_rail'] }],
        v: [{ id: 'A', x: 90, dir: 'E', to: 'ov', you: true, signal: 'L' }, { x: 220, dir: 'E', kind: 'truck' }]
      },
      q: t('Which statement about the road before a level crossing is correct?', 'Kuris teiginys apie kelio ruožą prieš geležinkelio pervažą teisingas?'),
      a: [
        t('Overtaking is banned within 100 m, stopping within 50 m', 'Lenkti draudžiama likus 100 m, sustoti – arčiau kaip 50 m'),
        t('Overtaking is banned within 50 m, stopping within 100 m', 'Lenkti draudžiama likus 50 m, sustoti – arčiau kaip 100 m'),
        t('Overtaking is banned within 100 m, stopping within 10 m', 'Lenkti draudžiama likus 100 m, sustoti – arčiau kaip 10 m'),
        t('Both are banned only on the crossing itself', 'Abu draudžiama tik pačioje pervažoje')
      ],
      c: 0,
      why: t('Overtaking is forbidden on level crossings and within 100 m before them (p.140.2). Stopping and parking are forbidden on them and within 50 m (p.150.1). The 10 m value is different: when you must wait for a train and there is no line, sign, light or barrier, you stop at least 10 m from the first rail (p.170).',
        'Lenkti draudžiama pervažose ir likus 100 m iki jų (140.2 p.). Sustoti ir stovėti draudžiama pervažose ir arčiau kaip 50 m nuo jų (150.1 p.). 10 m – kita taisyklė: laukiant traukinio, kai nėra „Stop“ linijos, ženklo „Stop“, šviesoforo ar užtvaro, sustojama ne arčiau kaip 10 m nuo pirmojo bėgio (170 p.).')
    },
    {
      id: 'hrd-028', topic: 'stopping', ref: 'KET p.150.4, p.150.9',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [
          { type: 'zebra', x: 520 }, { type: 'busstop', x: 110 },
          { type: 'text', x: 110, y: 300, w: 120, text: 'A: 5 m / stotelė' },
          { type: 'text', x: 300, y: 300, w: 130, text: 'B: 30 m / 20 m' },
          { type: 'text', x: 470, y: 300, w: 120, text: 'C: 3 m → zebra' }
        ],
        v: [{ id: 'A', x: 130, dir: 'E', color: 'green' }, { id: 'B', x: 300, dir: 'E', color: 'blue' }, { id: 'C', x: 470, dir: 'E', color: 'grey' }]
      },
      q: t('Road with one lane each way, bus stop on the left, crossing on the right. Which car is stopped legally? (A: 5 m from the stop, blocking buses; B: 30 m from the stop, 20 m before the crossing; C: 3 m before the crossing)', 'Kelias su viena juosta kiekviena kryptimi, kairėje – stotelė, dešinėje – perėja. Kuris automobilis sustojęs teisėtai? (A: 5 m nuo stotelės, trukdo autobusams; B: 30 m nuo stotelės, 20 m iki perėjos; C: 3 m prieš perėją)'),
      a: [t('B', 'B'), t('A', 'A'), t('C', 'C'), t('None of the three cars', 'Nė vienas iš trijų')],
      c: 0,
      why: t('Stopping is forbidden closer than 15 m to a public-transport stop if it hinders route vehicles (p.150.9) — A breaks this. It is also forbidden on a crossing and within 5 m before it (and after it on roads with one lane each way) (p.150.4) — C breaks this. B respects both distances.',
        'Sustoti draudžiama arčiau kaip 15 m nuo maršrutinio transporto stotelės, jei tai kliudytų jo eismui (150.9 p.) – tai pažeidžia A. Taip pat draudžiama perėjoje ir arčiau kaip 5 m prieš ją (keliuose su viena juosta kiekviena kryptimi – ir už jos) (150.4 p.) – tai pažeidžia C. B laikosi abiejų atstumų.')
    },
    {
      id: 'hrd-029', topic: 'speed', ref: 'KET p.126',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'text', x: 330, y: 300, w: 170, text: 'Miestas 40 km/h · ↕ ? m' }],
        v: [{ id: 'A', x: 150, dir: 'E', you: true, to: 'ov', ovLen: 60, signal: 'L' }, { kind: 'bike', x: 300, dir: 'E', y: 232 }]
      },
      explainScene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'text', x: 330, y: 300, w: 170, text: '≤ 50 km/h → ≥ 1.0 m' }],
        v: [{ id: 'A', x: 150, dir: 'E', you: true, to: 'ov', ovLen: 60, signal: 'L', n: 1 }, { kind: 'bike', x: 300, dir: 'E', y: 232 }]
      },
      q: t('In town at 40 km/h you pass a cyclist. What minimum side distance must you leave?', 'Mieste, važiuodami 40 km/h greičiu, lenkiate dviratininką. Kokį mažiausią šoninį atstumą privalote palikti?'),
      a: [t('1.0 m', '1,0 m'), t('1.5 m', '1,5 m'), t('0.5 m', '0,5 m'), t('2.0 m', '2,0 m')],
      c: 0,
      why: t('When passing cyclists, e-scooter riders or pedestrians the side gap must be at least 1.0 m at speeds up to 50 km/h and at least 1.5 m above 50 km/h (p.126). At 40 km/h the minimum is 1.0 m.',
        'Lenkiant ar apvažiuojant dviratininkus, elektrinių mikrojudumo priemonių vairuotojus, apvažiuojant pėsčiuosius, šoninis atstumas turi būti ne mažesnis kaip 1,0 m, kai greitis ne didesnis kaip 50 km/h, ir ne mažesnis kaip 1,5 m, kai greitis didesnis kaip 50 km/h (126 p.). Važiuojant 40 km/h greičiu – ne mažesnis kaip 1,0 m.')
    },
    {
      id: 'hrd-030', topic: 'speed', ref: 'KET p.126',
      scene: {
        type: 'road', lanes: [1, 1], town: false,
        items: [{ type: 'dim', x1: 175, x2: 415, text: '? m' }],
        v: [{ id: 'A', x: 150, dir: 'E', you: true }, { x: 440, dir: 'E', color: 'green' }],
        caption: cap('You drive at 90 km/h', 'Važiuojate 90 km/h')
      },
      explainScene: {
        type: 'road', lanes: [1, 1], town: false,
        items: [{ type: 'dim', x1: 175, x2: 415, text: '≥ 45 m' }],
        v: [{ id: 'A', x: 150, dir: 'E', you: true }, { x: 440, dir: 'E', color: 'green' }],
        caption: cap('2 s ≈ half the speed in metres', '2 s ≈ pusė greičio metrais')
      },
      q: t('You drive at 90 km/h. What minimum distance to the vehicle ahead does KET recommend?', 'Važiuojate 90 km/h. Kokį mažiausią atstumą iki priekyje važiuojančios transporto priemonės rekomenduoja KET?'),
      a: [t('45 m', '45 m'), t('90 m', '90 m'), t('25 m', '25 m'), t('9 m', '9 m')],
      c: 0,
      why: t('KET recommends at least the distance covered in two seconds, or at least half the speedometer reading in metres (p.126). Half of 90 is 45 m.',
        'KET rekomenduoja ne mažesnį kaip per dvi sekundes nuvažiuojamą atstumą arba ne mažesnį kaip pusę spidometro rodmens metrais (126 p.). Pusė iš 90 – 45 m.')
    },
    {
      id: 'hrd-031', topic: 'risk', ref: 'KET p.95.3',
      scene: { type: 'view', weather: 'night', objects: [{ t: 0.3, color: 'grey' }], caption: cap('Unlit road · no oncoming traffic · a car 100 m ahead', 'Neapšviestas kelias · priešpriešinio eismo nėra · 100 m priekyje – automobilis') },
      q: t('At night on an unlit road you follow a car about 100 m ahead. There is no oncoming traffic. Which lights do you use?', 'Naktį neapšviestame kelyje važiuojate už automobilio, esančio apie 100 m priekyje. Priešpriešinio eismo nėra. Kokias šviesas naudojate?'),
      a: [t('Dipped beams, so I do not dazzle the driver ahead', 'Artimąsias, kad neakinčiau priekyje važiuojančio vairuotojo'), t('High beams, because there is no oncoming traffic', 'Tolimąsias, nes priešpriešinio eismo nėra'), t('Front fog lights', 'Priekinius rūko žibintus')],
      c: 0,
      why: t('High beams must be switched to dipped not only 150 m before oncoming vehicles, but in all cases where they could dazzle drivers — even those driving in the same direction (p.95.3). Fog lights are allowed only in poor visibility (p.98).',
        'Tolimąsias šviesas reikia perjungti į artimąsias ne tik likus 150 m iki priešpriešinės transporto priemonės, bet ir visais atvejais, kai jos gali akinti vairuotojus, net važiuojančius ta pačia kryptimi (95.3 p.). Rūko žibintai – tik esant blogam matomumui (98 p.).')
    },
    {
      id: 'hrd-032', topic: 'rules', ref: 'KET p.215',
      scene: { type: 'illus', name: 'tow', kind: 'bar', val: '? m' },
      explainScene: { type: 'illus', name: 'tow', kind: 'bar', val: '≤ 4 m' },
      q: t('What is the maximum length of a rigid tow bar?', 'Kokio didžiausio ilgio gali būti standi vilktis?'),
      a: [t('4 m', '4 m'), t('6 m', '6 m'), t('4–6 m', '4–6 m'), t('2 m', '2 m')],
      c: 0,
      why: t('A rigid tow bar may not be longer than 4 m. The 4–6 m range applies to a flexible tow rope, which must also be marked with bright flags or be brightly coloured and at least 50 mm wide (p.215).',
        'Standi vilktis neturi būti ilgesnė kaip 4 m. 4–6 m – tai lanksčios vilkties ilgis; ji turi būti pažymėta ryškiaspalvėmis vėliavėlėmis arba būti ryškios spalvos ir ne siauresnė kaip 50 mm (215 p.).')
    },
    {
      id: 'hrd-033', topic: 'vehicle', ref: 'KET p.229',
      scene: { type: 'illus', name: 'calendar', from: 'IV|10', to: 'X|31', label: t('Studded tyres?', 'Dygliuotos padangos?') },
      q: t('It is 15 April and no extension has been announced. May you drive with studded tyres?', 'Balandžio 15 d., dygliuotų padangų naudojimo terminas nepratęstas. Ar galite važiuoti su dygliuotomis padangomis?'),
      a: [t('No', 'Ne'), t('Yes, until 1 May', 'Taip, iki gegužės 1 d.'), t('Yes, if the road is wet', 'Taip, jei kelias šlapias')],
      c: 0,
      why: t('Studded tyres are banned from 10 April to 31 October (p.229). If winter conditions last, the period may be extended by an order of the Minister of Transport — but without such an order, 15 April is already in the ban.',
        'Dygliuotos padangos draudžiamos nuo balandžio 10 d. iki spalio 31 d. (229 p.). Užsitęsus žiemos sąlygoms, dygliuotų padangų naudojimas gali būti pratęstas susisiekimo ministro įsakymu, bet be tokio įsakymo balandžio 15 d. jau galioja draudimas.')
    },
    {
      id: 'hrd-034', topic: 'vehicle', ref: 'KET p.98',
      scene: { type: 'illus', name: 'dash', lamp: 'frontfog' },
      q: t('Visibility is good, but your front-left dipped headlamp has failed. May you switch on the front fog lights?', 'Matomumas geras, bet sugedo priekinis kairysis artimųjų šviesų žibintas. Ar galite įjungti priekinius rūko žibintus?'),
      a: [t('Yes', 'Taip'), t('No, fog lights only in poor visibility', 'Ne, rūko žibintai – tik esant blogam matomumui'), t('Only the rear fog light', 'Tik galinį rūko žibintą')],
      c: 0,
      why: t('Fog lights are allowed only in poor visibility — with one exception: the front fog lights may also be used if the front-left dipped headlamp has failed (p.98).',
        'Rūko žibintus leidžiama naudoti tik esant blogam matomumui, išskyrus vieną atvejį: priekinius – ir sugedus priekiniam kairiajam artimųjų šviesų žibintui (98 p.).')
    },
    {
      id: 'hrd-035', topic: 'speed', ref: 'KET p.131.2',
      scene: { type: 'view', signs: [{ s: ['plate:AUTOMOBILIŲ KELIAS'], side: 'right', t: 0.4 }], caption: cap('Expressway · July · you have had a B licence for 1 year', 'Greitkelis · liepa · B kategorijos vairavimo stažas – 1 metai') },
      q: t('You have had a B licence for one year and drive a car on an expressway in July. What is your maximum speed?', 'Jūsų B kategorijos vairavimo stažas – vieni metai. Liepą važiuojate automobiliu greitkeliu. Kokiu didžiausiu greičiu galite važiuoti?'),
      a: [t('90 km/h', '90 km/h'), t('120 km/h', '120 km/h'), t('100 km/h', '100 km/h'), t('110 km/h', '110 km/h')],
      c: 0,
      why: t('Novice drivers (less than 2 years) in A1, A2, A or B vehicles may drive at most 100 km/h on motorways, 90 km/h on expressways, 80 km/h on asphalt/concrete roads and 70 km/h on other roads — all year round (p.131.2). 120 km/h is the summer expressway limit for experienced drivers.',
        'Pradedantieji vairuotojai (kurių vairavimo stažas mažesnis kaip 2 metai) A1, A2, A ar B kategorijos transporto priemonėmis automagistralėse gali važiuoti ne greičiau kaip 100 km/h, greitkeliuose – 90 km/h, asfaltuotuose keliuose – 80 km/h, kituose – 70 km/h, ištisus metus (131.2 p.). 120 km/h greičiu vasarą greitkeliuose leidžiama važiuoti tik patyrusiems vairuotojams.')
    },
    {
      id: 'hrd-036', topic: 'rules', ref: 'KET p.12.2',
      scene: {
        type: 'road', lanes: [3, 0], center: 'none', edge: false,
        v: [
          { kind: 'ambulance', siren: true, x: 60, dir: 'E', y: 244, path: 'M60,244 L760,244', n: 2 },
          { id: 'B', x: 300, dir: 'E', lane: 2, color: 'green', path: 'M300,222 C350,222 340,212 400,212', n: 1 },
          { id: 'A', x: 260, dir: 'E', lane: 1, you: true, path: 'M260,266 C310,266 300,284 360,284', n: 1 },
          { id: 'C', x: 420, dir: 'E', lane: 0, color: 'blue', path: 'M420,310 C470,310 460,320 520,320', n: 1 }
        ],
        caption: cap('Three lanes in your direction; an ambulance with siren behind', 'Trys juostos jūsų kryptimi; iš paskos artėja greitosios pagalbos automobilis su garso signalu')
      },
      q: t('Three lanes in your direction, you are in the middle lane. An ambulance with blue lights and siren approaches from behind. What do you do?', 'Jūsų kryptimi trys eismo juostos, esate vidurinėje. Iš paskos artėja greitosios pagalbos automobilis su įjungtais mėlynais švyturėliais ir garso signalu. Ką darote?'),
      a: [t('Move as far right as possible and stop', 'Pasitraukiu kuo dešiniau ir sustoju'), t('Move as far left as possible and stop', 'Pasitraukiu kuo kairiau ir sustoju'), t('Stay in my lane and speed up', 'Lieku savo juostoje ir didinu greitį'), t('Stop where I am', 'Sustoju ten, kur esu')],
      c: 0,
      why: t('On roads with two or more lanes in one direction, drivers in the leftmost lane move as far left as possible and stop; drivers in all other lanes move as far right as possible and stop (p.12.2). This forms an emergency corridor between the left lane and the rest.',
        'Keliuose, kuriuose viena kryptimi yra dvi ar daugiau eismo juostų, kraštinės kairės juostos vairuotojai pasitraukia kuo kairiau ir sustoja, o visų kitų juostų – kuo dešiniau ir sustoja (12.2 p.). Taip tarp kairiosios juostos ir kitų susidaro avarinis koridorius.')
    },
    {
      id: 'hrd-037', topic: 'rules', ref: 'KET p.174.5, p.217.9',
      scene: { type: 'illus', name: 'tow', kind: 'rope', val: '5 m', signs: ['motorway'] },
      q: t('Your friend’s car broke down. May you tow it with a 5 m flexible tow rope on a motorway?', 'Draugo automobilis sugedo. Ar galite jį vilkti 5 m lanksčia vilktimi automagistrale?'),
      a: [t('No, towing with a flexible rope is banned on motorways and expressways', 'Ne, automagistralėse ir greitkeliuose vilkti lanksčia vilktimi draudžiama'), t('Yes, the rope length is within 4–6 m', 'Taip, vilkties ilgis yra nuo 4 iki 6 m'), t('Yes, at no more than 50 km/h', 'Taip, ne didesniu kaip 50 km/h greičiu')],
      c: 0,
      why: t('On roads marked “Motorway” or “Expressway” towing with a flexible tow rope is forbidden (p.174.5, p.217.9). A correct rope length and the 50 km/h towing limit do not lift this ban.',
        'Keliuose, pažymėtuose ženklais „Automagistralė“ ar „Automobilių kelias“, vilkti lanksčia vilktimi draudžiama (174.5, 217.9 p.). Tinkamas vilkties ilgis ar 50 km/h greitis šio draudimo nepanaikina.')
    },
    {
      id: 'hrd-038', topic: 'priority', ref: 'KET p.3.14',
      scene: {
        type: 'x', gravel: ['W', 'E', 'N'],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, kind: 'quad', n: 1 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 2 }],
        caption: cap('Your road: gravel, with only a short asphalt stretch before the junction', 'Jūsų kelias – žvyrkelis, tik prieš sankryžą trumpas asfalto ruožas')
      },
      q: t('Your gravel road has a short asphalt stretch right before the junction; the crossing road is gravel. B comes from your left. Who goes first?', 'Jūsų žvyrkelis prieš pat sankryžą turi trumpą asfalto ruožą; kertamasis kelias – žvyrkelis. B atvažiuoja iš kairės. Kas važiuoja pirmas?'),
      a: [t('You (A) — the roads are equal and B is on your left', 'Jūs (A) – keliai lygiareikšmiai, o B kairėje'), t('B — you are on asphalt only briefly, so you are secondary', 'B – jūs asfaltu važiuojate tik trumpai, todėl jūsų kelias šalutinis'), t('You — asphalt is always the main road', 'Jūs – kelias su asfalto danga visada pagrindinis')],
      c: 0,
      why: t('A short paved stretch right before an intersection on a secondary road does not make it equal to — or main over — the crossing road (p.3.14). Here both roads are really gravel, so they are equal and the right-hand rule applies: B is on your left and gives way to you.',
        'Šalutiniame kelyje prieš pat sankryžą esantis kietosios dangos ruožas nekeičia kelių reikšmės (3.14 p.). Čia abu keliai iš tiesų žvyrkeliai, todėl jie lygiareikšmiai ir taikoma dešinės rankos taisyklė: B yra jūsų kairėje ir jis duoda kelią jums.')
    },
    {
      id: 'hrd-039', topic: 'priority', ref: 'KET p.159',
      scene: { type: 'x', walk: false, weather: 'snow', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }], caption: cap('Snow covers both roads · no priority signs', 'Abu keliai apsnigti · pirmumo ženklų nėra') },
      q: t('Both roads are under snow, you cannot tell their surface, and there are no priority signs. What must you do?', 'Abu keliai apsnigti, negalite nustatyti jų dangos, pirmumo ženklų nėra. Ką privalote daryti?'),
      a: [t('Act as if I were on the secondary road', 'Elgtis taip, lyg važiuočiau šalutiniu keliu'), t('Go first, because B is on my left', 'Važiuoti pirmas, nes B kairėje'), t('Use the horn and go first', 'Duoti garso signalą ir važiuoti pirmas')],
      c: 0,
      why: t('If a driver cannot determine the road surface and there are no priority signs, they must act as if they were on the secondary road (p.159). So do not rely on B being on your left — give way.',
        'Jeigu vairuotojas negali nustatyti kelio dangos, o pirmumo ženklų nėra, jis turi elgtis taip, lyg važiuotų šalutiniu keliu (159 p.). Todėl nesiremkite tuo, kad B yra kairėje – duokite kelią.')
    },
    {
      id: 'hrd-040', topic: 'rules', ref: 'KET p.82.2',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', town: false, v: [{ id: 'A', x: 90, dir: 'E', to: 'ov', you: true, signal: 'L', n: 1 }, { x: 230, dir: 'E', kind: 'truck' }] },
      q: t('When must you use the indicators when overtaking?', 'Kada lenkdami privalote rodyti posūkio signalą?'),
      a: [t('Before starting to overtake and when returning to my lane', 'Prieš pradėdamas lenkti ir baigdamas lenkti (grįždamas į savo juostą)'), t('Only before starting to overtake', 'Tik prieš pradėdamas lenkti'), t('Only if other vehicles are nearby', 'Tik jei šalia yra kitų transporto priemonių')],
      c: 0,
      why: t('A driver must signal before overtaking AND when finishing overtaking (p.82.2) — the right indicator when moving back. Signalling is required regardless of whether you see other road users.',
        'Vairuotojas privalo rodyti signalą prieš lenkdamas IR baigdamas lenkti (82.2 p.) – grįžtant į savo juostą įjungiamas dešiniojo posūkio signalas. Signalą rodyti privaloma nesvarbu, ar matote kitų eismo dalyvių.')
    }
  ]);
})();
