(() => {
  const t = (en, lt) => ({ en, lt });
  const ORDER = t('In what order will the vehicles drive through the intersection?', 'Kokia eilės tvarka transporto priemonės važiuos per sankryžą?');
  const TRUE = t('Which statements are correct?', 'Kurie teiginiai teisingi?');
  const O = (...g) => t(g.map((x, i) => `${i + 1}. ${x.replace('+', ' and ')}`).join('  '), g.map((x, i) => `${i + 1}. ${x.replace('+', ' ir ')}`).join('  '));
  const V = (l) => t(`Vehicle ${l}`, `Transporto priemonei ${l}`);
  const cap = (en, lt) => ({ en, lt });

  KET.addQuestions([
    {
      id: 'hrd-001', topic: 'priority', ref: 'KET p.154, 155, 156, 157',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'W', s: ['main'] }, { arm: 'N', s: ['giveway'] }, { arm: 'E', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 1 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 2 }, { id: 'C', arm: 'E', to: 'L', color: 'blue', signal: 'L', n: 3 }],
        caption: cap('The main road turns: south ↔ west', 'Pagrindinis kelias suka: pietūs ↔ vakarai')
      },
      q: ORDER,
      a: [O('A', 'B', 'C'), O('B', 'A', 'C'), O('B', 'C', 'A'), O('A+C', 'B')],
      c: 0,
      why: t('A, B, C: A and B are on the main road, C on a secondary road, so C goes last (p.154). As the main road turns, A and B apply equal-road rules to each other (p.156): their paths cross and A is on B’s right, so B waits (p.155). B, A, C wrongly applies the left-turn rule – p.157 concerns only oncoming traffic; B, C, A and “A and C together” let the secondary-road C go too early.',
        'A, B, C: A ir B – pagrindiniame kelyje, C – šalutiniame, todėl C paskutinis (154 p.). Kadangi pagrindinis kelias suka, A ir B tarpusavyje taiko lygiareikšmių kelių taisykles (156 p.): trajektorijos kertasi, o A yra B dešinėje, todėl B laukia (155 p.). B, A, C klaidingai taiko sukimo į kairę taisyklę – 157 p. galioja tik priešpriešiniam eismui; B, C, A ir „A ir C kartu“ per anksti praleidžia šalutinio kelio C.')
    },
    {
      id: 'hrd-002', topic: 'priority', ref: 'KET p.154, 156',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'E', s: ['main'] }, { arm: 'N', s: ['giveway'] }, { arm: 'W', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 1 }, { id: 'C', arm: 'E', to: 'S', color: 'green', n: 1 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 2 }],
        caption: cap('The main road turns: south ↔ east', 'Pagrindinis kelias suka: pietūs ↔ rytai')
      },
      q: TRUE,
      a: [
        t('A and C may go together – their paths do not cross', 'A ir C gali važiuoti kartu – jų trajektorijos nesikerta'),
        t('B must wait until C has passed', 'B privalo palaukti, kol pravažiuos C'),
        t('A must let C go first, as C is on A’s right', 'A privalo pirmiau praleisti C, nes C yra dešinėje'),
        t('B may go together with A, as B goes straight', 'B gali važiuoti kartu su A, nes važiuoja tiesiai')
      ],
      c: [0, 1],
      why: t('Correct: A turns right into its own lane, C goes straight in the other lane – no crossing, so they go together; B on the secondary road crosses C’s path and waits (p.154). Wrong: the right-hand rule between main-road drivers (p.156) matters only when paths cross; B cannot start with A because C is crossing at that moment.',
        'Teisinga: A suka į dešinę į savo juostą, C važiuoja tiesiai kita juosta – trajektorijos nesikerta, todėl važiuoja kartu; B iš šalutinio kelio kerta C kelią ir laukia (154 p.). Neteisinga: dešinės rankos taisyklė tarp pagrindiniu keliu važiuojančių (156 p.) svarbi tik kai trajektorijos kertasi; B negali pajudėti kartu su A, nes tuo metu važiuoja C.')
    },
    {
      id: 'hrd-003', topic: 'priority', ref: 'KET p.155, 157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 3 }, { id: 'B', arm: 'E', to: 'L', color: 'green', signal: 'L', n: 2 }, { id: 'C', arm: 'N', to: 'S', color: 'blue', n: 1 }], caption: cap('No signs, no traffic lights', 'Nėra nei ženklų, nei šviesoforų') },
      q: ORDER,
      a: [O('C', 'B', 'A'), O('A+C', 'B'), O('B', 'C', 'A'), O('C', 'A', 'B')],
      c: 0,
      why: t('C, B, A: C has nobody on its right, so it goes first. B turns left into C’s path and C is on B’s right, so B waits for C. A crosses B’s path and B is on A’s right, so A waits for B. “A and C together” is tempting (they do not cross), but A must still give way to B; B, C, A and C, A, B break the right-hand rule. (KET p.155, 157)',
        'C, B, A: C dešinėje nieko nėra – važiuoja pirmas. B suka į kairę per C kelią, o C yra B dešinėje, todėl B laukia C. A kerta B kelią, o B yra A dešinėje, todėl A laukia B. „A ir C kartu“ vilioja (jų trajektorijos nesikerta), bet A vis tiek turi praleisti B; B, C, A ir C, A, B pažeidžia dešinės rankos taisyklę. (KET 155, 157 p.)')
    },
    {
      id: 'hrd-004', topic: 'priority', ref: 'KET p.12, 155',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 3 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }, { id: 'C', arm: 'W', to: 'S', kind: 'ambulance', siren: true, n: 1 }], caption: cap('C: blue lights and siren on', 'C: įjungti mėlyni švyturėliai ir garso signalas') },
      q: ORDER,
      a: [O('C', 'B', 'A'), O('B', 'A', 'C'), O('C', 'A', 'B'), O('B', 'C', 'A')],
      c: 0,
      why: t('C, B, A: everyone must immediately give way to an emergency vehicle with blue lights and a siren (p.12), so C goes first even from the left. Then the equal-road rule: B is on A’s right, so B goes before A (p.155). B, A, C and B, C, A ignore p.12; C, A, B ignores the right-hand rule.',
        'C, B, A: specialiajai transporto priemonei su mėlynais švyturėliais ir garso signalu visi privalo nedelsdami duoti kelią (12 p.), todėl C pirmas, nors ir iš kairės. Toliau – lygiareikšmių kelių taisyklė: B yra A dešinėje, todėl B važiuoja prieš A (155 p.). B, A, C ir B, C, A pažeidžia 12 p.; C, A, B pažeidžia dešinės rankos taisyklę.')
    },
    {
      id: 'hrd-005', topic: 'priority', ref: 'KET p.27, 102',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'side', x: 176, y: 244, w: 48, h: 160, fill: '#b9bdc4' }, { type: 'text', x: 200, y: 375, w: 110, text: 'Kiemas / Yard' }],
        v: [
          { id: 'A', at: [200, 318], rot: -90, you: true, signal: 'L', path: 'M200,318 L200,232 Q200,178 146,178 L-120,178', n: 2 },
          { id: 'B', x: 40, dir: 'E', to: 'S', color: 'green', n: 1 },
          { id: 'C', x: 560, dir: 'W', to: 'S', color: 'blue', n: 1 }
        ]
      },
      q: t('You are leaving a yard and turning left. To which vehicles must you give way?', 'Išvažiuojate iš kiemo ir sukate į kairę. Kurioms transporto priemonėms privalote duoti kelią?'),
      a: [V('B'), V('C'), t('None – the right-hand rule applies', 'Nė vienai – galioja dešinės taisyklė')],
      c: [0, 1],
      why: t('B and C – yes: a driver entering the road from an adjacent territory (yard, car park, petrol station) gives way to all vehicles on that road, from whichever side (p.102), and to pedestrians whose path he crosses (p.27). “None” – no: the right-hand rule does not apply when leaving a yard.',
        'B ir C – taip: įvažiuodamas į kelią iš šalia esančios teritorijos (kiemo, aikštelės, degalinės), vairuotojas duoda kelią visoms juo važiuojančioms transporto priemonėms, nesvarbu, iš kurios pusės (102 p.), ir pėstiesiems, kurių kryptį kerta (27 p.). „Nė vienai“ – ne: išvažiuojant iš kiemo dešinės rankos taisyklė netaikoma.')
    },
    {
      id: 'hrd-006', topic: 'priority', ref: 'KET p.157, 158',
      scene: {
        type: 'x',
        v: [
          { id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 },
          { id: 'B', arm: 'N', to: 'S', color: 'green', n: 1 },
          { id: 'C', kind: 'bike', at: [226, 128], rot: 90, path: 'M226,128 L226,290', n: 1 }
        ],
        caption: cap('No signs · C: cyclist crossing the road you turn into', 'Ženklų nėra · C: dviratininkas kerta kelią, į kurį sukate')
      },
      q: t('You turn left. To whom must you give way?', 'Sukate į kairę. Kam privalote duoti kelią?'),
      a: [t('Oncoming car B', 'Priešpriešiais važiuojančiam B'), t('Cyclist C', 'Dviratininkui C'), t('Nobody – you entered first', 'Niekam – įvažiavote pirmas')],
      c: [0, 1],
      why: t('B – yes: turning left you give way to oncoming vehicles going straight (p.157). Cyclist C – yes: turning, you give way to cyclists and others crossing the road you turn into (p.158). “Nobody” – no: entering first gives no priority.',
        'B – taip: sukdami į kairę praleidžiate priešpriešais tiesiai važiuojančius (157 p.). Dviratininkas C – taip: sukdami praleidžiate dviratininkus ir kitus, kertančius kelią, į kurį sukate (158 p.). „Niekam“ – ne: pirmas įvažiavimas pirmumo nesuteikia.')
    },
    {
      id: 'hrd-007', topic: 'priority', ref: 'KET p.27, 28, 88',
      scene: {
        type: 'x', zebra: ['E'],
        lights: [{ arm: 'S', state: 'green' }],
        v: [
          { id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 },
          { kind: 'ped', at: [366, 238], rot: -90, walk: true, path: 'M366,238 L366,128', n: 1 }
        ],
        caption: cap('You have green; the pedestrian also had green', 'Jums dega žalias; pėsčiajam taip pat degė žalias')
      },
      q: t('You turn right on green. Which statements are correct?', 'Sukate į dešinę degant žaliam. Kurie teiginiai teisingi?'),
      a: [
        t('You must let the pedestrian cross, then turn', 'Privalote praleisti pėsčiąjį ir tik tada sukti'),
        t('You still yield if his signal has turned red', 'Praleidžiate ir tada, jei jam jau užsidegė raudonas'),
        t('Your green light gives you priority over him', 'Jūsų žalias signalas suteikia pirmumą prieš jį'),
        t('In town you may hurry him with the horn', 'Mieste galite jį paskubinti garso signalu')
      ],
      c: [0, 1],
      why: t('Correct: turning at a junction you let through pedestrians on the road you turn into (p.27), including those who stepped out on their green and have not finished crossing (p.28). Wrong: green lets you go but gives no priority over these pedestrians; in a settlement the horn is only for preventing an accident (p.88).',
        'Teisinga: sukdami sankryžoje praleidžiate pėsčiuosius kelio, į kurį sukate (27 p.), taip pat įžengusius degant jiems žaliam ir nespėjusius pereiti (28 p.). Neteisinga: žalias leidžia važiuoti, bet pirmumo prieš šiuos pėsčiuosius nesuteikia; gyvenvietėje garso signalas – tik eismo įvykiui išvengti (88 p.).')
    },
    {
      id: 'hrd-008', topic: 'priority', ref: 'KET p.3.14, 154, 157',
      scene: {
        type: 'x', gravel: ['S', 'N'],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, kind: 'quad', n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 1 }, { id: 'C', arm: 'N', to: 'L', color: 'blue', signal: 'L', n: 3 }],
        caption: cap('No signs · north–south: gravel · east–west: asphalt', 'Ženklų nėra · šiaurė–pietūs: žvyras · rytai–vakarai: asfaltas')
      },
      q: ORDER,
      a: [O('B', 'A', 'C'), O('B', 'C', 'A'), O('A', 'C', 'B'), O('A+B', 'C')],
      c: 0,
      why: t('B, A, C: a paved road is the main road with respect to a gravel road (p.3.14), so B goes first (p.154). A and C are both on gravel, i.e. equal; C turns left and must give way to oncoming A going straight (p.157). B, C, A ignores p.157; A, C, B and “A and B together” ignore the surface rule.',
        'B, A, C: kelias su kietąja danga yra pagrindinis žvyrkelio atžvilgiu (3.14 p.), todėl B pirmas (154 p.). A ir C abu žvyrkelyje, t. y. lygiaverčiai; C suka į kairę ir privalo praleisti priešpriešais tiesiai važiuojantį A (157 p.). B, C, A pažeidžia 157 p.; A, C, B ir „A ir B kartu“ nepaiso dangos taisyklės.')
    },
    {
      id: 'hrd-009', topic: 'priority', ref: 'KET p.87, 157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'R', color: 'green', signal: 'R', n: 1 }], caption: cap('No signs · you switched on your indicator first', 'Ženklų nėra · posūkio signalą įjungėte pirmas') },
      q: TRUE,
      a: [
        t('B goes first, then you turn left', 'B važiuoja pirmas, jūs sukate po jo'),
        t('Turning before B would break the rules', 'Pasukę prieš B pažeistumėte taisykles'),
        t('You go first, as you signalled earlier', 'Važiuojate pirmas, nes signalą rodėte anksčiau'),
        t('You go first, as you reached it first', 'Važiuojate pirmas, nes privažiavote pirmas')
      ],
      c: [0, 1],
      why: t('Correct: a driver turning left gives way to oncoming vehicles going straight OR turning right (p.157), so you would break the rules by turning first. Wrong: a driver who signals gains no priority (p.87); arriving first does not count either.',
        'Teisinga: sukantis į kairę vairuotojas duoda kelią priešpriešais tiesiai ARBA į dešinę važiuojantiems (157 p.), todėl pasukę pirmi pažeistumėte taisykles. Neteisinga: signalą rodantis vairuotojas pirmumo neįgyja (87 p.); ankstesnis atvykimas taip pat nesvarbus.')
    },
    {
      id: 'hrd-010', topic: 'priority', ref: 'KET p.154; Annex 1, signs 203, 410',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout', 'giveway'] }, { arm: 'E', s: ['roundabout', 'giveway'] }, { arm: 'N', s: ['roundabout', 'giveway'] }, { arm: 'W', s: ['roundabout', 'giveway'] }], v: [{ id: 'A', ring: 128, to: 'E', you: true, n: 1 }, { id: 'B', arm: 'S', to: 'N', color: 'green', n: 2 }] },
      q: t('You (A) are already in the roundabout; B is about to enter. Which statements are correct?', 'Jūs (A) jau važiuojate žiedu; B ruošiasi įvažiuoti. Kurie teiginiai teisingi?'),
      a: [
        t('You go first, B waits at the entry', 'Važiuojate pirmas, B laukia prie įvažiavimo'),
        t('B yields to you because of its Give way sign', 'B jus praleidžia dėl ženklo „Duoti kelią“'),
        t('B goes first, as it is on your right', 'B važiuoja pirmas, nes yra jūsų dešinėje'),
        t('The roundabout sign alone gives you priority', 'Vien ženklas „Eismas ratu“ suteikia jums pirmumą')
      ],
      c: [0, 1],
      why: t('Correct: every entry has a Give way sign (203), so entering drivers yield to those already circulating. Wrong: with priority signs the right-hand rule does not apply; sign 410 “Roundabout” only shows the direction of travel – KET has no separate roundabout priority rule.',
        'Teisinga: prie kiekvieno įvažiavimo yra ženklas „Duoti kelią“ (Nr. 203), todėl įvažiuojantieji praleidžia jau važiuojančius žiedu. Neteisinga: esant pirmumo ženklams dešinės rankos taisyklė netaikoma; ženklas Nr. 410 „Eismas ratu“ tik nurodo važiavimo kryptį – atskiros žiedinių sankryžų pirmumo taisyklės KET nėra.')
    },
    {
      id: 'hrd-011', topic: 'priority', ref: 'KET p.154, 155, 156, 157',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'E', s: ['main'] }, { arm: 'N', s: ['giveway'] }, { arm: 'W', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'E', to: 'L', you: true, signal: 'L', n: 1 }, { id: 'B', arm: 'S', to: 'S', color: 'green', n: 2 }, { id: 'C', arm: 'N', to: 'L', color: 'blue', signal: 'L', n: 3 }],
        caption: cap('The main road turns: east ↔ south', 'Pagrindinis kelias suka: rytai ↔ pietūs')
      },
      q: ORDER,
      a: [O('A', 'B', 'C'), O('B', 'A', 'C'), O('B', 'C', 'A'), O('A+B', 'C')],
      c: 0,
      why: t('A, B, C: A and B are on the main road, C on the secondary, so C goes last (p.154). The main road turns, so A and B apply equal-road rules to each other (p.156): their paths cross and A is on B’s right, so B waits (p.155). The left-turn rule (p.157) only concerns oncoming traffic, and B is not oncoming to A. “A and B together” is impossible – their paths cross.',
        'A, B, C: A ir B – pagrindiniame kelyje, C – šalutiniame, todėl C paskutinis (154 p.). Pagrindinis kelias suka, todėl A ir B tarpusavyje taiko lygiareikšmių kelių taisykles (156 p.): trajektorijos kertasi, o A yra B dešinėje, todėl B laukia (155 p.). Sukimo į kairę taisyklė (157 p.) taikoma tik priešpriešiniam eismui, o B A atžvilgiu nevažiuoja priešpriešiais. „A ir B kartu“ neįmanoma – trajektorijos kertasi.')
    },
    {
      id: 'hrd-012', topic: 'lights', ref: 'KET p.3.14, 157, 167',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'N', s: ['giveway'] }],
        lights: [{ arm: 'S', state: 'green' }, { arm: 'N', state: 'green' }],
        v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'green', n: 1 }],
        hl: ['light:S', 'light:N', 'v:B']
      },
      q: t('The lights work. Your road has a Main road sign, B’s a Give way sign. You turn left. Which statements are correct?', 'Šviesoforai veikia. Jūsų kelyje – ženklas „Pagrindinis kelias“, B kelyje – „Duoti kelią“. Sukate į kairę. Kurie teiginiai teisingi?'),
      a: [
        t('B goes first, then you turn', 'B važiuoja pirmas, jūs sukate po jo'),
        t('While the lights work, the signs do not count', 'Kol šviesoforai veikia, ženklai negalioja'),
        t('You go first, as you are on the main road', 'Važiuojate pirmas, nes esate pagrindiniame kelyje'),
        t('B yields, as its road has a Give way sign', 'B jus praleidžia dėl ženklo „Duoti kelią“')
      ],
      c: [0, 1],
      why: t('Correct: at a junction regulated by lights you follow the lights, whatever the priority signs say (p.167) – there is no main road at a regulated junction (p.3.14). Both have green, so turning left you give way to oncoming B going straight (p.157). Wrong: the Main road / Give way signs would matter only if the lights were off or flashed yellow.',
        'Teisinga: reguliuojamoje sankryžoje vadovaujamasi šviesoforu, kad ir kokie būtų pirmumo ženklai (167 p.) – pagrindinio kelio reguliuojamose sankryžose nėra (3.14 p.). Abiem dega žalias, todėl sukdami į kairę praleidžiate priešpriešais tiesiai važiuojantį B (157 p.). Neteisinga: ženklai „Pagrindinis kelias“ ir „Duoti kelią“ būtų svarbūs tik šviesoforui esant išjungtam ar mirksint geltonai.')
    },
    {
      id: 'hrd-013', topic: 'lights', ref: 'KET p.154, 155, 167',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'N', s: ['giveway'] }, { arm: 'W', s: ['main'] }, { arm: 'E', s: ['main'] }],
        lights: [{ arm: 'S', state: 'off' }, { arm: 'W', state: 'off' }],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }],
        caption: cap('The traffic lights are switched off', 'Šviesoforai išjungti'),
        hl: ['sign:S', 'sign:W']
      },
      q: TRUE,
      a: [
        t('B goes first – it is on the main road', 'B važiuoja pirmas – jis pagrindiniame kelyje'),
        t('With lights off, you follow the road signs', 'Šviesoforui neveikiant vadovaujatės ženklais'),
        t('With lights off, it is always an equal junction', 'Šviesoforui neveikiant sankryža visada lygiareikšmė'),
        t('You go first – B comes from your left', 'Važiuojate pirmas – B atvažiuoja iš kairės')
      ],
      c: [0, 1],
      why: t('Correct: when the lights are off (or flash yellow), drivers follow the road signs (p.167); your Give way sign makes you yield to B on the main road (p.154). Wrong: the junction is equal only if there are no priority signs; the right-hand rule (p.155) does not apply here.',
        'Teisinga: šviesoforui esant išjungtam (ar mirksint geltonai), vadovaujamasi kelio ženklais (167 p.); jūsų ženklas „Duoti kelią“ reiškia, kad praleidžiate pagrindiniu keliu važiuojantį B (154 p.). Neteisinga: sankryža lygiareikšmė tik tada, kai pirmumo ženklų nėra; dešinės rankos taisyklė (155 p.) čia netaikoma.')
    },
    {
      id: 'hrd-014', topic: 'lights', ref: 'KET p.73.2, 73.11, 76, 163',
      scene: {
        type: 'x',
        lights: [{ arm: 'S', state: 'red', arrow: 'R' }, { arm: 'W', state: 'green' }],
        v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }],
        hl: ['light:S', 'v:B']
      },
      q: t('Your main light is red, the additional green arrow to the right is lit; B has green. Which statements are correct?', 'Jums dega raudonas, o papildomoje sekcijoje – žalia rodyklė į dešinę; B dega žalias. Kurie teiginiai teisingi?'),
      a: [
        t('B goes first, then you turn right', 'B važiuoja pirmas, jūs sukate po jo'),
        t('If the arrow went out, turning would be banned', 'Užgesus rodyklei sukti būtų draudžiama'),
        t('You must stop at the line before every turn', 'Prieš kiekvieną posūkį privalote sustoti prie linijos'),
        t('The lit arrow gives you priority over B', 'Deganti rodyklė suteikia jums pirmumą prieš B')
      ],
      c: [0, 1],
      why: t('Correct: driving on an arrow lit together with red, you give way to road users moving on green from other directions (p.163) – B drives into the lane you turn into; without the lit arrow only red remains, which forbids movement (p.73.2, 73.11). Wrong: the compulsory stop belongs to the green-arrow PLATE (p.76); the arrow gives no priority.',
        'Teisinga: važiuodami pagal rodyklę, degančią kartu su raudonu, praleidžiate pagal leidžiamąjį signalą iš kitų krypčių judančius (163 p.) – B važiuoja į juostą, į kurią sukate; užgesus rodyklei lieka tik raudonas, kuris draudžia eismą (73.2, 73.11 p.). Neteisinga: privalomas sustojimas taikomas LENTELEI su žalia rodykle (76 p.); rodyklė pirmumo nesuteikia.')
    },
    {
      id: 'hrd-015', topic: 'lights', ref: 'KET p.73.1, 157, 163.1',
      scene: {
        type: 'x',
        lights: [{ arm: 'S', state: 'green' }, { arm: 'N', state: 'green' }],
        v: [{ id: 'A', arm: 'S', to: 'U', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'green', n: 1 }]
      },
      q: t('You have a green circle and want to make a U-turn; oncoming B also has green. Which statements are correct?', 'Jums dega žalias skritulys ir norite apsisukti; priešpriešais važiuojančiam B taip pat žalias. Kurie teiginiai teisingi?'),
      a: [
        t('B goes first, then you make the U-turn', 'B važiuoja pirmas, jūs apsisukate po jo'),
        t('A green circle also permits a U-turn', 'Žalias skritulys leidžia ir apsisukti'),
        t('A U-turn on a green circle is banned', 'Apsisukti degant žaliam skrituliui draudžiama'),
        t('You go first, as you started earlier', 'Važiuojate pirmas, nes pradėjote anksčiau')
      ],
      c: [0, 1],
      why: t('Correct: a green circle allows all directions, including a U-turn (p.73.1); making a U-turn you give way to oncoming traffic going straight or right (p.157) and, at a junction with lights, to those moving on green from other directions (p.163.1). Wrong: the U-turn is permitted; starting earlier gives no priority.',
        'Teisinga: žalias skritulio signalas leidžia eismą visomis kryptimis, taip pat apsisukti (73.1 p.); apsisukdami praleidžiate priešpriešais tiesiai ar į dešinę važiuojančius (157 p.), o šviesoforu reguliuojamoje sankryžoje – ir iš kitų krypčių pagal leidžiamąjį signalą judančius (163.1 p.). Neteisinga: apsisukti leidžiama; ankstesnė manevro pradžia pirmumo nesuteikia.')
    },
    {
      id: 'hrd-016', topic: 'lights', ref: 'KET p.7, 77.3, 166',
      scene: {
        type: 'x',
        lights: [{ arm: 'S', state: 'green' }],
        controller: { face: 'S', pose: 'up' },
        v: [{ id: 'A', arm: 'S', to: 'S', you: true }],
        hl: ['controller']
      },
      q: t('Your light is green, but the controller has raised his arm. Which statements are correct?', 'Jums dega žalias, bet reguliuotojas pakėlė ranką aukštyn. Kurie teiginiai teisingi?'),
      a: [
        t('You must stop – the controller must be obeyed', 'Privalote sustoti – reguliuotoją privalu vykdyti'),
        t('You stop without changing your lane', 'Sustojate nekeisdami eismo juostos'),
        t('You drive on, as the green light counts', 'Važiuojate toliau, nes galioja žalias'),
        t('You may still turn right with care', 'Atsargiai dar galite sukti į dešinę')
      ],
      c: [0, 1],
      why: t('Correct: road users must obey the traffic controller (p.7); a raised arm forbids all movement in every direction, and drivers stop without changing lanes (p.77.3). Only a driver who could stop solely by sharp braking may continue (p.166). Wrong: you may not follow the green against the controller; a raised arm leaves no permitted direction.',
        'Teisinga: eismo dalyviai privalo paklusti reguliuotojo reikalavimams (7 p.); pakelta ranka draudžia judėti bet kuria kryptimi, o vairuotojai sustoja nekeisdami eismo juostos (77.3 p.). Toliau važiuoti gali tik tas, kuris galėtų sustoti tik staigiai stabdydamas (166 p.). Neteisinga: važiuoti pagal žalią prieš reguliuotojo signalą negalima; pakelta ranka jokios leidžiamos krypties nepalieka.')
    },
    {
      id: 'hrd-017', topic: 'lights', ref: 'KET p.77.1, 77.2',
      scene: {
        type: 'x',
        controller: { face: 'S', pose: 'side' },
        v: [{ id: 'A', arm: 'W', to: 'L', you: true, signal: 'L' }],
        hl: ['controller']
      },
      q: t('The controller faces south with arms stretched to the sides; you approach from his side and want to turn left. May you?', 'Reguliuotojas stovi krūtine į pietus, rankos ištiestos į šalis; atvažiuojate iš jo šono ir norite sukti į kairę. Ar galite?'),
      a: [
        t('No – from his sides only straight and right', 'Ne – iš šonų tik tiesiai ir į dešinę'),
        t('Yes – from his sides all directions', 'Taip – iš šonų visomis kryptimis'),
        t('Yes, after letting oncoming cars pass', 'Taip, praleidęs priešpriešinius automobilius'),
        t('No – from his sides you must stop', 'Ne – iš šonų privalote sustoti')
      ],
      c: 0,
      why: t('No: with arms to the sides (or lowered), vehicles from his left and right sides may go straight and right only (p.77.1.1). “All directions from the side” belongs to the right-arm-forward signal (left side, p.77.2.1); giving way to oncoming traffic does not make a forbidden turn legal; stopping applies to his chest and back (p.77.1.2).',
        'Ne: kai rankos ištiestos į šalis (ar nuleistos), iš kairiojo ir dešiniojo šono leidžiama važiuoti tik tiesiai ir į dešinę (77.1.1 p.). „Visomis kryptimis iš šono“ – dešinės rankos, ištiestos į priekį, signalas (kairiajam šonui, 77.2.1 p.); priešpriešinių praleidimas draudžiamo posūkio neįteisina; sustoti privalo krūtinės ir nugaros pusės eismas (77.1.2 p.).')
    },
    {
      id: 'hrd-018', topic: 'lights', ref: 'KET p.32, 160',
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
      q: t('You have green, but traffic beyond the intersection is stuck. Which statements are correct?', 'Jums dega žalias, bet už sankryžos eismas stovi. Kurie teiginiai teisingi?'),
      a: [
        t('Do not enter until there is room beyond', 'Neįvažiuojate, kol už sankryžos nebus vietos'),
        t('The same applies to a pedestrian crossing', 'Tas pats galioja ir pėsčiųjų perėjai'),
        t('Green lets you enter and wait inside', 'Žalias leidžia įvažiuoti ir laukti viduje'),
        t('You may enter with hazard lights on', 'Galite įvažiuoti įjungę avarinę signalizaciją')
      ],
      c: [0, 1],
      why: t('Correct: it is forbidden to enter the junction if an obstacle beyond it would force you to stop inside and hinder others (p.160); likewise you may not enter a pedestrian crossing if a jam beyond it would make you stop there (p.32). Wrong: green does not cancel p.160; hazard lights do not make blocking a junction legal.',
        'Teisinga: draudžiama įvažiuoti į sankryžą, jei už jos esanti kliūtis priverstų sustoti sankryžoje ir trukdyti kitiems (160 p.); taip pat draudžiama įvažiuoti į pėsčiųjų perėją, jei už jos grūstis priverstų ten sustoti (32 p.). Neteisinga: žalias 160 p. nepanaikina; avarinė šviesos signalizacija sankryžos užblokavimo neįteisina.')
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
      a: [
        t('Yes – the ban ended at the intersection', 'Taip – draudimas baigėsi sankryžoje'),
        t('No – it lasts until “End of restrictions”', 'Ne – galioja iki „Apribojimų pabaiga“'),
        t('No – it lasts 100 m past the intersection', 'Ne – galioja dar 100 m už sankryžos'),
        t('No – it lasts until the end of the town', 'Ne – galioja iki gyvenvietės pabaigos')
      ],
      c: 0,
      why: t('Yes: zone prohibitory signs, including “No stopping”, apply from the sign to the nearest intersection marked with priority signs (Annex 1, III ch. p.5); beyond it you only keep 5 m from the intersection (p.150.8). Wrong: no “End of restrictions” sign is needed; there is no 100 m rule; “until the end of the settlement” applies only when there is no such intersection.',
        'Taip: galiojimo zoną turinčių draudžiamųjų ženklų, taip pat ir „Sustoti draudžiama“, draudimai galioja nuo ženklo iki artimiausios pirmumo ženklais pažymėtos sankryžos (1 priedo III sk. 5 p.); už jos tik laikotės 5 m atstumo nuo sankryžos (150.8 p.). Neteisinga: ženklo „Apribojimų pabaiga“ nereikia; 100 m taisyklės nėra; „iki gyvenvietės pabaigos“ galioja tik kai tokios sankryžos nėra.')
    },
    {
      id: 'hrd-020', topic: 'signs', ref: 'KET Annex 1, III ch. p.5; sign 332',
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
      q: t('A No stopping sign is used together with a solid yellow edge line. Where does the ban end?', 'Ženklas „Sustoti draudžiama“ naudojamas kartu su ištisine geltona linija kelio krašte. Kur baigiasi draudimas?'),
      a: [
        t('Where the yellow line ends', 'Ten, kur baigiasi geltona linija'),
        t('Only at the next intersection', 'Tik artimiausioje sankryžoje'),
        t('25 m after the sign', 'Už 25 m nuo ženklo'),
        t('At the next No parking sign', 'Prie kito ženklo „Stovėti draudžiama“')
      ],
      c: 0,
      why: t('Where the line ends: sign 332 used with marking 1.4 applies to the end of that line (Annex 1, sign 332). Wrong: the “nearest intersection” rule is for the sign used alone; KET has no 25 m rule here; a No parking sign would cancel the stopping ban only for a sign without marking (Annex 1, III ch. p.5.1).',
        'Ten, kur baigiasi linija: ženklas Nr. 332 kartu su 1.4 ženklinimu galioja iki šios linijos pabaigos (1 priedo ženklas Nr. 332). Neteisinga: „iki artimiausios sankryžos“ – kai ženklas be ženklinimo; 25 m taisyklės čia nėra; kitas ženklas Nr. 333 baigtų tik be ženklinimo naudoto ženklo zoną (1 priedo III sk. 5.1 p.).')
    },
    {
      id: 'hrd-021', topic: 'signs', ref: 'KET p.183; Annex 1, signs 301–303',
      scene: { type: 'signs', signs: [['noEntry']] },
      q: t('Who may drive past this sign?', 'Kas gali važiuoti pro šį ženklą?'),
      a: [
        t('Route vehicles (public transport)', 'Maršrutinis transportas'),
        t('Service vehicles of the zone', 'Aptarnaujantysis transportas'),
        t('Mopeds and light quadricycles', 'Mopedai ir lengvieji keturračiai'),
        t('Cars with a “Disabled” badge', 'Automobiliai su ženklu „Asmuo su negalia“')
      ],
      c: 0,
      why: t('Route vehicles only: sign 301 “No entry” forbids entry to all vehicles except route transport. Wrong: service transport is an exception to sign 303; disabled-badge vehicles may enter zones of signs 302 and 303 (p.183), not 301; mopeds and light quadricycles have no exception.',
        'Tik maršrutinis transportas: ženklas Nr. 301 „Įvažiuoti draudžiama“ draudžia įvažiuoti visoms transporto priemonėms, išskyrus maršrutinį transportą. Neteisinga: aptarnaujantysis transportas – ženklo Nr. 303 išimtis; „Asmuo su negalia“ ženklu pažymėtos transporto priemonės gali įvažiuoti į ženklų Nr. 302 ir 303 zoną (183 p.), ne pro Nr. 301; mopedams ir lengviesiems keturračiams išimties nėra.')
    },
    {
      id: 'hrd-022', topic: 'speed', ref: 'KET p.131.6, 132; Annex 1, sign 336',
      scene: { type: 'view', signs: [{ s: ['endAll'], side: 'right', t: 0.45 }], objects: [{ lane: 'oncoming', t: 0.15, color: 'grey' }], caption: cap('Outside a settlement · asphalt · you ride a B1 quadricycle', 'Už gyvenvietės · asfaltas · vairuojate B1 keturratį') },
      q: t('You ride a B1 quadricycle past this sign outside a settlement on asphalt. What is your maximum speed?', 'Už gyvenvietės asfaltuotu keliu B1 keturračiu pravažiuojate šį ženklą. Kokiu didžiausiu greičiu galite važiuoti?'),
      a: [t('70 km/h', '70 km/h'), t('90 km/h', '90 km/h'), t('80 km/h', '80 km/h'), t('100 km/h', '100 km/h')],
      c: 0,
      why: t('70 km/h: “End of all restrictions” cancels sign-imposed limits, so the general KET limits apply again – for quadricycles 70 km/h (p.131.6). 90 km/h is the car limit outside settlements; 80 km/h is the novice limit on asphalt; no sign can let you exceed your vehicle’s KET maximum (p.132).',
        '70 km/h: „Apribojimų pabaiga“ panaikina ženklais nustatytus apribojimus, todėl vėl galioja bendrieji KET apribojimai – keturračiams 70 km/h (131.6 p.). 90 km/h – lengvųjų automobilių ribojimas ne gyvenvietėse; 80 km/h – pradedančiųjų asfaltuotuose keliuose; joks ženklas neleidžia viršyti KET jūsų transporto priemonei nustatyto greičio (132 p.).')
    },
    {
      id: 'hrd-023', topic: 'speed', ref: 'KET p.131.6, 132',
      scene: { type: 'view', signs: [{ s: ['speed:90'], side: 'right', t: 0.45 }], caption: cap('You ride a B1 quadricycle', 'Vairuojate B1 keturratį') },
      q: TRUE,
      a: [
        t('On a quadricycle you may not exceed 70 km/h', 'Keturračiu negalite viršyti 70 km/h'),
        t('A sign cannot raise your vehicle’s KET maximum', 'Ženklas nepadidina KET jums leistino greičio'),
        t('The sign allows 90 km/h for every vehicle', 'Ženklas leidžia 90 km/h visoms transporto priemonėms'),
        t('On a dry road you may ride at 90 km/h', 'Sausu keliu galite važiuoti 90 km/h')
      ],
      c: [0, 1],
      why: t('Correct: you must follow speed signs, but your chosen speed may not exceed the maximum KET sets for your vehicle (p.132) – for quadricycles 70 km/h (p.131.6). Wrong: the 90 km/h sign does not lift that maximum; dry weather changes nothing.',
        'Teisinga: greičio ženklais vadovautis privaloma, tačiau pasirinktas greitis negali viršyti KET jūsų transporto priemonei nustatyto didžiausio greičio (132 p.) – keturračiams 70 km/h (131.6 p.). Neteisinga: 90 km/h ženklas šios ribos nepanaikina; sausas kelias nieko nekeičia.')
    },
    {
      id: 'hrd-024', topic: 'rules', ref: 'KET p.181.1, 182',
      scene: {
        type: 'road', lanes: [2, 1],
        items: [{ type: 'sign', x: 140, s: ['busLane', 'plate:A+'] }],
        v: [{ id: 'A', x: 80, dir: 'E', lane: 1, kind: 'quad', you: true, signal: 'R', to: 'right' }, { x: 420, dir: 'E', lane: 0, kind: 'bus' }]
      },
      q: t('The right lane is marked “A+”. May you drive along it on your B1 quadricycle?', 'Dešinioji juosta pažymėta „A+“. Ar galite ja važiuoti savo B1 keturračiu?'),
      a: [
        t('No – only light quadricycles may use it', 'Ne – ja gali važiuoti tik lengvieji keturračiai'),
        t('Yes – all kinds of quadricycles may use it', 'Taip – ja gali važiuoti visų rūšių keturračiai'),
        t('Yes – if 4 or more people are on board', 'Taip – jei važiuoja 4 ir daugiau žmonių'),
        t('Yes – mopeds may, so quadricycles may too', 'Taip – jei leidžiama mopedams, tai ir keturračiams')
      ],
      c: 0,
      why: t('No: an A+ lane is open to route vehicles, bicycles, e-scooters, mopeds and LIGHT quadricycles (p.181.1.1); a B1 vehicle is a quadricycle, not a light one (you may enter it only before a right turn where it is not separated by a solid line, p.182). Wrong: the 4+ exception is for cars and only on lanes marked “4+”; the moped exception does not extend to quadricycles.',
        'Ne: A+ juosta skirta maršrutiniam transportui, dviračiams, elektrinėms mikrojudumo priemonėms, mopedams ir LENGVIESIEMS keturračiams (181.1.1 p.); B1 transporto priemonė – keturratis, o ne lengvasis keturratis (į juostą galima įvažiuoti tik prieš posūkį į dešinę, jei ji neatskirta ištisine linija, 182 p.). Neteisinga: 4+ išimtis – automobiliams ir tik „4+“ juostoje; mopedų išimtis keturračiams netaikoma.')
    },
    {
      id: 'hrd-025', topic: 'vehicle', ref: 'KET p.230',
      scene: { type: 'illus', name: 'calendar', from: 'XII|1', to: 'II|28', label: t('Quadricycles: summer tyres?', 'Keturračiai: vasarinės padangos?') },
      q: t('When is it forbidden to ride a B1 quadricycle on summer tyres?', 'Kada B1 keturračiu su vasarinėmis padangomis važiuoti draudžiama?'),
      a: [
        t('On 15 January, on a dry road', 'Sausio 15 d., kelias sausas'),
        t('On 20 March, with patches of ice', 'Kovo 20 d., kelias iš dalies apledėjęs'),
        t('On 20 November, on a dry road', 'Lapkričio 20 d., kelias sausas'),
        t('On 5 April, on a wet road', 'Balandžio 5 d., kelias šlapias')
      ],
      c: [0, 1],
      why: t('Forbidden: in December–February always, and in March–November if at least part of the carriageway is covered with snow or ice (p.230) – so 15 January and an icy 20 March. Allowed: a dry 20 November and a wet 5 April – the 10 November–31 March ban applies to cars, not to quadricycles.',
        'Draudžiama: gruodžio–vasario mėnesiais visada, o kovo–lapkričio mėnesiais – jei bent dalis važiuojamosios dalies apsnigta ar apledėjusi (230 p.) – todėl sausio 15 d. ir apledėjusiu keliu kovo 20 d. Leidžiama: sausu keliu lapkričio 20 d. ir šlapiu balandžio 5 d. – draudimas nuo lapkričio 10 d. iki kovo 31 d. taikomas automobiliams, ne keturračiams.')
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
      q: t('In a town your car has stopped after an accident. At least how far away must the warning triangle be placed?', 'Mieste po eismo įvykio jūsų automobilis sustojo. Kokiu mažiausiu atstumu reikia pastatyti avarinio sustojimo ženklą?'),
      a: [t('25 m', '25 m'), t('50 m', '50 m'), t('15 m', '15 m'), t('100 m', '100 m')],
      c: 0,
      why: t('25 m: in settlements the triangle is placed at least 25 m, outside settlements at least 50 m behind the vehicle, on the same side of the carriageway (p.92). 100 m is the visibility threshold in the same point, not a placing distance; 15 m is the bus-stop distance.',
        '25 m: gyvenvietėse avarinio sustojimo ženklas statomas ne arčiau kaip 25 m, ne gyvenvietėse – ne arčiau kaip 50 m nuo transporto priemonės, toje pačioje važiuojamosios dalies pusėje (92 p.). 100 m – tame pačiame punkte minimas matomumo atstumas, o ne pastatymo; 15 m – atstumas nuo stotelės.')
    },
    {
      id: 'hrd-027', topic: 'rules', ref: 'KET p.140.2, 150.1, 170',
      scene: {
        type: 'rail',
        items: [{ type: 'rail', x: 500 }, { type: 'sign', x: 300, s: ['w_rail'] }],
        v: [{ id: 'A', x: 90, dir: 'E', to: 'ov', you: true, signal: 'L' }, { x: 220, dir: 'E', kind: 'truck' }]
      },
      q: t('Which statements about the road before a level crossing are correct?', 'Kurie teiginiai apie kelio ruožą prieš geležinkelio pervažą teisingi?'),
      a: [
        t('Overtaking is banned within 100 m of it', 'Lenkti draudžiama likus 100 m iki jos'),
        t('Stopping is banned closer than 50 m to it', 'Sustoti draudžiama arčiau kaip 50 m nuo jos'),
        t('Overtaking is banned only within 50 m of it', 'Lenkti draudžiama tik likus 50 m iki jos'),
        t('Stopping is allowed 10 m away if no train', 'Sustoti 10 m atstumu galima, jei nėra traukinio')
      ],
      c: [0, 1],
      why: t('Correct: overtaking is forbidden on crossings and within 100 m before them (p.140.2); stopping and parking are forbidden on them and closer than 50 m (p.150.1). Wrong: 50 m is the stopping distance, not the overtaking one; 10 m is where you wait for a train when there is no line, sign, light or barrier (p.170) – not a place to stop otherwise.',
        'Teisinga: lenkti draudžiama pervažose ir likus 100 m iki jų (140.2 p.); sustoti ir stovėti draudžiama pervažose ir arčiau kaip 50 m nuo jų (150.1 p.). Neteisinga: 50 m – sustojimo, ne lenkimo atstumas; 10 m – vieta laukti traukinio, kai nėra linijos, ženklo, šviesoforo ar užtvaro (170 p.), o ne vieta šiaip sustoti.')
    },
    {
      id: 'hrd-028', topic: 'stopping', ref: 'KET p.150.4, 150.9',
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
      q: t('One lane each way. A: 5 m from the stop, hindering buses; B: 30 m from the stop and 20 m before the crossing; C: 3 m before the crossing. Which cars are stopped illegally?', 'Po vieną juostą kiekviena kryptimi. A: 5 m nuo stotelės, trukdo autobusams; B: 30 m nuo stotelės ir 20 m iki perėjos; C: 3 m prieš perėją. Kurie automobiliai sustoję neteisėtai?'),
      a: [t('Car A', 'Automobilis A'), t('Car B', 'Automobilis B'), t('Car C', 'Automobilis C')],
      c: [0, 2],
      why: t('A – illegal: stopping closer than 15 m to a public-transport stop is forbidden if it hinders route vehicles (p.150.9). C – illegal: stopping on a pedestrian crossing and within 5 m before it is forbidden (p.150.4). B – legal: it keeps both distances.',
        'A – neteisėtai: sustoti arčiau kaip 15 m nuo maršrutinio transporto stotelės draudžiama, jei tai kliudo jo eismui (150.9 p.). C – neteisėtai: draudžiama sustoti perėjoje ir arčiau kaip 5 m prieš ją (150.4 p.). B – teisėtai: abiejų atstumų laikosi.')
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
      q: t('In town at 40 km/h you overtake a cyclist. What is the minimum side gap?', 'Mieste 40 km/h greičiu lenkiate dviratininką. Koks mažiausias šoninis atstumas?'),
      a: [t('1.0 m', '1,0 m'), t('1.5 m', '1,5 m'), t('0.5 m', '0,5 m'), t('2.0 m', '2,0 m')],
      c: 0,
      why: t('1.0 m: passing cyclists, e-scooter riders or pedestrians, the side gap must be at least 1.0 m at up to 50 km/h and at least 1.5 m above 50 km/h (p.126). 1.5 m would apply only above 50 km/h; 0.5 m and 2.0 m are not KET values.',
        '1,0 m: lenkiant ar apvažiuojant dviratininkus, elektrinių mikrojudumo priemonių vairuotojus ar pėsčiuosius, šoninis atstumas – ne mažesnis kaip 1,0 m, kai greitis iki 50 km/h, ir ne mažesnis kaip 1,5 m, kai didesnis (126 p.). 1,5 m – tik viršijant 50 km/h; 0,5 m ir 2,0 m – ne KET reikšmės.')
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
      a: [t('45 m', '45 m'), t('90 m', '90 m'), t('35 m', '35 m'), t('25 m', '25 m')],
      c: 0,
      why: t('45 m: KET recommends at least the distance covered in two seconds, or at least half the speedometer reading in metres (p.126) – half of 90 is 45. 90 m is the full reading; 35 m is the KET example for 70 km/h; 25 m is the warning-triangle distance in towns.',
        '45 m: KET rekomenduoja ne mažesnį kaip per dvi sekundes nuvažiuojamą atstumą arba ne mažesnį kaip pusė spidometro rodmens metrais (126 p.) – pusė iš 90 yra 45. 90 m – visas rodmuo; 35 m – KET pavyzdys 70 km/h greičiui; 25 m – avarinio sustojimo ženklo atstumas gyvenvietėje.')
    },
    {
      id: 'hrd-031', topic: 'risk', ref: 'KET p.90, 95.3, 98',
      scene: { type: 'view', weather: 'night', objects: [{ t: 0.3, color: 'grey' }], caption: cap('Unlit road · no oncoming traffic · a car 100 m ahead', 'Neapšviestas kelias · priešpriešinio eismo nėra · 100 m priekyje – automobilis') },
      q: t('At night on an unlit road you follow a car about 100 m ahead. There is no oncoming traffic. Which lights do you use?', 'Naktį neapšviestame kelyje važiuojate už automobilio, esančio apie 100 m priekyje. Priešpriešinio eismo nėra. Kokias šviesas naudojate?'),
      a: [
        t('Dipped beams, not to dazzle the driver ahead', 'Artimąsias, kad neakintumėte priekyje esančio'),
        t('High beams, as nobody is coming towards you', 'Tolimąsias, nes priešpriešiais niekas neatvažiuoja'),
        t('Front fog lights, as the road is unlit', 'Priekinius rūko žibintus, nes kelias neapšviestas'),
        t('High beams, dipping only within 50 m', 'Tolimąsias, perjungiant tik likus 50 m')
      ],
      c: 0,
      why: t('Dipped beams: high beams must be dipped not only 150 m before oncoming vehicles but whenever they could dazzle drivers, even those driving in the same direction (p.95.3), e.g. through the mirror (p.90). Wrong: no oncoming traffic is no excuse; fog lights are only for poor visibility (p.98); KET has no 50 m rule.',
        'Artimąsias: tolimąsias šviesas reikia perjungti ne tik likus 150 m iki priešpriešinės transporto priemonės, bet ir visada, kai jos gali akinti vairuotojus, net važiuojančius ta pačia kryptimi (95.3 p.), pvz., per veidrodį (90 p.). Neteisinga: priešpriešinio eismo nebuvimas – ne pateisinimas; rūko žibintai – tik esant blogam matomumui (98 p.); 50 m taisyklės KET nėra.')
    },
    {
      id: 'hrd-032', topic: 'rules', ref: 'KET p.215',
      scene: { type: 'illus', name: 'tow', kind: 'bar', val: '? m' },
      explainScene: { type: 'illus', name: 'tow', kind: 'bar', val: '≤ 4 m' },
      q: t('What is the maximum length of a rigid tow bar?', 'Kokio didžiausio ilgio gali būti standi vilktis?'),
      a: [t('4 m', '4 m'), t('6 m', '6 m'), t('5 m', '5 m'), t('2 m', '2 m')],
      c: 0,
      why: t('4 m: a rigid tow bar may be no longer than 4 m. 4–6 m is the length range of a flexible tow rope, which must also be marked with bright flags or be brightly coloured and at least 50 mm wide (p.215). 5 m and 2 m are not KET limits for a rigid bar.',
        '4 m: standi vilktis neturi būti ilgesnė kaip 4 m. 4–6 m – lanksčios vilkties ilgis; ji turi būti pažymėta ryškiaspalvėmis vėliavėlėmis arba būti ryškios spalvos ir ne siauresnė kaip 50 mm (215 p.). 5 m ir 2 m – ne KET standžios vilkties ribos.')
    },
    {
      id: 'hrd-033', topic: 'vehicle', ref: 'KET p.229',
      scene: { type: 'illus', name: 'calendar', from: 'IV|10', to: 'X|31', label: t('Studded tyres?', 'Dygliuotos padangos?') },
      q: t('It is 15 April and no extension has been announced. May you drive with studded tyres?', 'Balandžio 15 d., dygliuotų padangų naudojimo terminas nepratęstas. Ar galite važiuoti su dygliuotomis padangomis?'),
      a: [
        t('No – they are banned from 10 April', 'Ne – jos draudžiamos nuo balandžio 10 d.'),
        t('Yes – they are banned only from 1 May', 'Taip – jos draudžiamos tik nuo gegužės 1 d.'),
        t('Yes – if the road surface is wet', 'Taip – jei kelio danga šlapia'),
        t('Yes – until 31 March plus 30 days', 'Taip – iki kovo 31 d. ir dar 30 dienų')
      ],
      c: 0,
      why: t('No: studded tyres are banned from 10 April to 31 October (p.229); the period may be extended only by an order of the Minister of Transport, which has not been issued. Wrong: 1 May and “31 March + 30 days” are not KET dates; wet roads are no exception.',
        'Ne: dygliuotos padangos draudžiamos nuo balandžio 10 d. iki spalio 31 d. (229 p.); terminas gali būti pratęstas tik susisiekimo ministro įsakymu, kurio nėra. Neteisinga: gegužės 1 d. ir „kovo 31 d. + 30 dienų“ – ne KET datos; šlapias kelias išimties nesudaro.')
    },
    {
      id: 'hrd-034', topic: 'vehicle', ref: 'KET p.98',
      scene: { type: 'illus', name: 'dash', lamp: 'frontfog' },
      q: t('Visibility is good, but your front-left dipped headlamp has failed. Which statements are correct?', 'Matomumas geras, bet sugedo priekinis kairysis artimųjų šviesų žibintas. Kurie teiginiai teisingi?'),
      a: [
        t('You may switch on the front fog lights', 'Galite įjungti priekinius rūko žibintus'),
        t('In good visibility rear fog lights stay off', 'Esant geram matomumui galinis rūko žibintas nejungiamas'),
        t('Fog lights are only for poor visibility', 'Rūko žibintai – tik esant blogam matomumui'),
        t('The rear fog light may replace the lamp', 'Galinis rūko žibintas gali pakeisti žibintą')
      ],
      c: [0, 1],
      why: t('Correct: fog lights may be used only in poor visibility, and the front ones also when the front-left dipped headlamp has failed (p.98) – so the front fog lights are allowed, the rear one is not. Wrong: “only in poor visibility” ignores the front-lamp exception; the rear fog light has no such exception.',
        'Teisinga: rūko žibintus leidžiama naudoti tik esant blogam matomumui, o priekinius – ir sugedus priekiniam kairiajam artimųjų šviesų žibintui (98 p.) – todėl priekiniai leidžiami, galinis – ne. Neteisinga: „tik esant blogam matomumui“ neatsižvelgia į priekinių žibintų išimtį; galiniam rūko žibintui tokios išimties nėra.')
    },
    {
      id: 'hrd-035', topic: 'speed', ref: 'KET p.131.2',
      scene: { type: 'view', signs: [{ s: ['plate:AUTOMOBILIŲ KELIAS'], side: 'right', t: 0.4 }], caption: cap('Expressway · July · you have had a B licence for 1 year', 'Greitkelis · liepa · B kategorijos vairavimo stažas – 1 metai') },
      q: t('You have had a B licence for one year and drive a car on an expressway in July. What is your maximum speed?', 'Jūsų B kategorijos vairavimo stažas – vieni metai. Liepą važiuojate automobiliu greitkeliu. Kokiu didžiausiu greičiu galite važiuoti?'),
      a: [t('90 km/h', '90 km/h'), t('120 km/h', '120 km/h'), t('100 km/h', '100 km/h'), t('110 km/h', '110 km/h')],
      c: 0,
      why: t('90 km/h: drivers with less than 2 years’ experience in A1, A2, A or B vehicles may drive at most 100 km/h on motorways, 90 km/h on expressways, 80 km/h on asphalt/concrete roads and 70 km/h on other roads, all year round (p.131.2). 100 km/h is their motorway limit; 110 and 120 km/h are expressway limits for experienced drivers.',
        '90 km/h: pradedantieji vairuotojai (stažas mažesnis kaip 2 metai) A1, A2, A ar B kategorijos transporto priemonėmis automagistralėse gali važiuoti ne greičiau kaip 100 km/h, greitkeliuose – 90 km/h, asfaltuotuose ar betoniniuose keliuose – 80 km/h, kituose – 70 km/h, ištisus metus (131.2 p.). 100 km/h – jų riba automagistralėse; 110 ir 120 km/h – patyrusių vairuotojų greitkelių ribos.')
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
        caption: cap('Three lanes in your direction; an ambulance with siren behind', 'Trys juostos jūsų kryptimi; iš paskos – greitoji su garso signalu')
      },
      q: t('You (A) are in the middle lane, B in the left, C in the right. An ambulance with lights and siren approaches from behind. Which statements are correct?', 'Jūs (A) – vidurinėje juostoje, B – kairiojoje, C – dešiniojoje. Iš paskos artėja greitoji su švyturėliais ir garso signalu. Kurie teiginiai teisingi?'),
      a: [
        t('You move as far right as possible and stop', 'Jūs pasitraukiate kuo dešiniau ir sustojate'),
        t('B moves as far left as possible and stops', 'B pasitraukia kuo kairiau ir sustoja'),
        t('C may keep going at the same speed', 'C gali važiuoti toliau tuo pačiu greičiu'),
        t('You move as far left as possible and stop', 'Jūs pasitraukiate kuo kairiau ir sustojate')
      ],
      c: [0, 1],
      why: t('Correct: with two or more lanes in one direction, drivers in the leftmost lane move as far left as possible and stop, drivers in all other lanes move as far right as possible and stop (p.12.2) – the corridor opens between B and you. Wrong: C must also move right and stop; moving left from the middle lane would close the corridor.',
        'Teisinga: kai viena kryptimi dvi ar daugiau juostų, kraštinės kairės juostos vairuotojai pasitraukia kuo kairiau ir sustoja, o visų kitų juostų – kuo dešiniau ir sustoja (12.2 p.) – koridorius susidaro tarp B ir jūsų. Neteisinga: C taip pat privalo pasitraukti į dešinę ir sustoti; pasitraukę iš vidurinės juostos į kairę uždarytumėte koridorių.')
    },
    {
      id: 'hrd-037', topic: 'rules', ref: 'KET p.174.5, 215',
      scene: { type: 'illus', name: 'tow', kind: 'rope', val: '5 m', signs: ['motorway'] },
      q: t('A friend’s car has broken down. May you tow it with a 5 m flexible rope on a motorway?', 'Draugo automobilis sugedo. Ar galite jį vilkti 5 m lanksčia vilktimi automagistrale?'),
      a: [
        t('No – flexible-rope towing is banned there', 'Ne – vilkti lanksčia vilktimi ten draudžiama'),
        t('Yes – the rope length is within 4–6 m', 'Taip – vilkties ilgis yra tarp 4 ir 6 m'),
        t('Yes – at no more than 50 km/h', 'Taip – ne didesniu kaip 50 km/h greičiu'),
        t('Yes – with hazard lights on both cars', 'Taip – abiem įjungus avarinę signalizaciją')
      ],
      c: 0,
      why: t('No: on roads marked “Motorway” or “Expressway” towing with a flexible tow rope is forbidden (p.174.5). A correct rope length (p.215), a low speed or hazard lights do not lift this ban.',
        'Ne: keliuose, pažymėtuose ženklais „Automagistralė“ ar „Automobilių kelias“, vilkti lanksčia vilktimi draudžiama (174.5 p.). Tinkamas vilkties ilgis (215 p.), mažas greitis ar avarinė šviesos signalizacija šio draudimo nepanaikina.')
    },
    {
      id: 'hrd-038', topic: 'priority', ref: 'KET p.3.14, 155',
      scene: {
        type: 'x', gravel: ['W', 'E', 'N'],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, kind: 'quad', n: 1 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 2 }],
        caption: cap('Your road: gravel, with only a short asphalt stretch before the junction', 'Jūsų kelias – žvyrkelis, tik prieš sankryžą trumpas asfalto ruožas')
      },
      q: t('Your gravel road has a short asphalt stretch right before the junction; the crossing road is gravel. B comes from your left. Who goes first?', 'Jūsų žvyrkelis prieš pat sankryžą turi trumpą asfalto ruožą; kertamasis kelias – žvyrkelis. B atvažiuoja iš kairės. Kas važiuoja pirmas?'),
      a: [
        t('You – the roads are equal, B is on your left', 'Jūs – keliai lygiareikšmiai, B kairėje'),
        t('B – your asphalt stretch is too short', 'B – jūsų asfalto ruožas per trumpas'),
        t('You – asphalt is always the main road', 'Jūs – asfaltas visada pagrindinis kelias'),
        t('B – a gravel road is always secondary', 'B – žvyrkelis visada šalutinis kelias')
      ],
      c: 0,
      why: t('You: a short paved stretch right before a junction does not change a road’s status (p.3.14). Both roads are really gravel, so they are equal and B, on your left, gives way (p.155). Wrong: the length of the stretch is not the issue – the stretch simply does not count; neither surface type “always” wins – it depends on the crossing road.',
        'Jūs: trumpas kietosios dangos ruožas prieš pat sankryžą kelio reikšmės nekeičia (3.14 p.). Abu keliai iš tiesų žvyrkeliai, todėl lygiareikšmiai, o kairėje esantis B duoda kelią (155 p.). Neteisinga: esmė ne ruožo ilgis – toks ruožas tiesiog neskaičiuojamas; nė viena danga „visada“ nenugali – svarbu, koks kertamasis kelias.')
    },
    {
      id: 'hrd-039', topic: 'priority', ref: 'KET p.159',
      scene: { type: 'x', walk: false, weather: 'snow', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }], caption: cap('Snow covers both roads · no priority signs', 'Abu keliai apsnigti · pirmumo ženklų nėra') },
      q: t('Both roads are under snow, you cannot tell their surface, and there are no priority signs. Which statements are correct?', 'Abu keliai apsnigti, negalite nustatyti jų dangos, pirmumo ženklų nėra. Kurie teiginiai teisingi?'),
      a: [
        t('You act as if you were on the secondary road', 'Elgiatės taip, lyg važiuotumėte šalutiniu keliu'),
        t('You give way to B although it is on your left', 'Praleidžiate B, nors jis yra jūsų kairėje'),
        t('You go first, as B is on your left', 'Važiuojate pirmas, nes B yra kairėje'),
        t('You go first after a short horn signal', 'Važiuojate pirmas, davę trumpą garso signalą')
      ],
      c: [0, 1],
      why: t('Correct: if a driver cannot tell the road surface and there are no priority signs, he must act as if he were on the secondary road (p.159) – so you give way even to B on your left. Wrong: the right-hand rule cannot be relied on here; a horn signal gives no priority.',
        'Teisinga: jei vairuotojas negali nustatyti kelio dangos, o pirmumo ženklų nėra, jis turi elgtis taip, lyg važiuotų šalutiniu keliu (159 p.) – todėl praleidžiate net kairėje esantį B. Neteisinga: dešinės rankos taisykle čia remtis negalima; garso signalas pirmumo nesuteikia.')
    },
    {
      id: 'hrd-040', topic: 'rules', ref: 'KET p.82.2, 86',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', town: false, v: [{ id: 'A', x: 90, dir: 'E', to: 'ov', you: true, signal: 'L', n: 1 }, { x: 230, dir: 'E', kind: 'truck' }] },
      q: t('When must you use the indicators when overtaking?', 'Kada lenkdami privalote rodyti posūkio signalą?'),
      a: [
        t('Before you start to overtake', 'Prieš pradėdami lenkti'),
        t('When you return to your lane', 'Baigdami lenkti (grįždami į juostą)'),
        t('Only if cars are behind you', 'Tik jei už jūsų yra automobilių'),
        t('Throughout, in the oncoming lane', 'Visą laiką priešpriešinėje juostoje')
      ],
      c: [0, 1],
      why: t('Correct: signal before overtaking AND when finishing it (p.82.2), starting in good time and stopping straight after the manoeuvre (p.86). Wrong: the duty does not depend on other traffic being near; the indicator must not keep blinking all the time in the oncoming lane.',
        'Teisinga: signalą rodote prieš lenkdami IR baigdami lenkti (82.2 p.), pradedate iš anksto ir išjungiate tuoj pat po manevro (86 p.). Neteisinga: pareiga nepriklauso nuo to, ar šalia yra kitų; visą laiką priešpriešinėje juostoje signalas neturi mirksėti.')
    },

    /* ---------- new hard questions ---------- */
    {
      id: 'hrd-101', topic: 'priority', ref: 'KET p.154, 155, 156',
      scene: {
        type: 'x',
        signs: [{ arm: 'W', s: ['main'] }, { arm: 'N', s: ['main'] }, { arm: 'S', s: ['giveway'] }, { arm: 'E', s: ['giveway'] }],
        v: [
          { id: 'A', arm: 'W', to: 'L', you: true, signal: 'L', n: 1 },
          { id: 'B', arm: 'N', to: 'S', color: 'green', n: 2 },
          { id: 'C', arm: 'S', to: 'R', signal: 'R', color: 'blue', n: 1 },
          { id: 'D', arm: 'E', to: 'S', color: 'grey', n: 3 }
        ],
        caption: cap('The main road turns: west ↔ north', 'Pagrindinis kelias suka: vakarai ↔ šiaurė')
      },
      q: t('You follow the main road as it turns left. Which drivers must give way to you?', 'Važiuojate pagrindiniu keliu, kuris suka į kairę. Kurie vairuotojai privalo jums duoti kelią?'),
      a: [t('Driver B', 'B vairuotojas'), t('Driver C', 'C vairuotojas'), t('Driver D', 'D vairuotojas')],
      c: [0, 2],
      why: t('B – yes: B is also on the main road, so you two apply equal-road rules (p.156); your paths cross and you are on B’s right (p.155). D – yes: it is on a secondary road and crosses your path (p.154). C – no: C turns right into the east road and does not cross your path, so it can go at the same time as you.',
        'B – taip: B taip pat pagrindiniame kelyje, todėl tarpusavyje taikote lygiareikšmių kelių taisykles (156 p.); trajektorijos kertasi, o jūs esate B dešinėje (155 p.). D – taip: jis šalutiniame kelyje ir kerta jūsų kelią (154 p.). C – ne: C suka į dešinę į rytų kelią ir jūsų trajektorijos nekerta, todėl gali važiuoti kartu su jumis.')
    },
    {
      id: 'hrd-102', topic: 'lights', ref: 'KET p.7, 77.2',
      scene: { type: 'x', lights: [{ arm: 'S', state: 'green' }], controller: { face: 'S', pose: 'forward' }, v: [{ id: 'A', arm: 'S', to: 'S', you: true }], hl: ['controller'], caption: cap('Your light: green · controller: right arm forward, chest towards you', 'Jums žalias · reguliuotojas: dešinė ranka į priekį, krūtine į jus') },
      q: TRUE,
      a: [
        t('You may only turn right', 'Galite važiuoti tik į dešinę'),
        t('Pedestrians may cross behind his back', 'Pėstieji gali eiti už jo nugaros'),
        t('You may go straight on the green light', 'Galite važiuoti tiesiai pagal žalią'),
        t('From his right side all directions are open', 'Iš jo dešiniojo šono – visomis kryptimis')
      ],
      c: [0, 1],
      why: t('Correct: you must obey the controller (p.7); with the right arm forward, traffic from his chest side may only turn right, and pedestrians may cross behind his back (p.77.2.2, 77.2.4). Wrong: the green light does not let you ignore the controller; “all directions” is for his LEFT side – his right side is stopped (p.77.2.1, 77.2.3).',
        'Teisinga: privalote paklusti reguliuotojui (7 p.); kai dešinė ranka ištiesta į priekį, iš krūtinės pusės leidžiama važiuoti tik į dešinę, o pėstieji gali eiti už jo nugaros (77.2.2, 77.2.4 p.). Neteisinga: žalias signalas neleidžia nepaisyti reguliuotojo; „visomis kryptimis“ – iš KAIRIOJO šono, o iš dešiniojo eismas draudžiamas (77.2.1, 77.2.3 p.).')
    },
    {
      id: 'hrd-103', topic: 'lights', ref: 'KET p.73.7, 162, 166',
      scene: { type: 'light', lights: [{ state: 'yellow' }] },
      q: t('In which cases may you drive on through the junction when yellow is on?', 'Kuriais atvejais degant geltonam galite važiuoti per sankryžą toliau?'),
      a: [
        t('You could stop only by braking sharply', 'Sustoti galėtumėte tik staigiai stabdydami'),
        t('You entered on green and are finishing a turn', 'Įvažiavote degant žaliam ir baigiate posūkį'),
        t('The yellow light shows a black arrow your way', 'Geltoname signale – juoda rodyklė jūsų kryptimi'),
        t('Another car is following close behind you', 'Už jūsų arti važiuoja kitas automobilis')
      ],
      c: [0, 1],
      why: t('Correct: a driver who could stop only by sharp braking may continue (p.166); a driver who entered on a permitting signal may leave in the intended direction (p.162). Wrong: a yellow signal with a black arrow forbids movement in the arrow’s direction (p.73.7); a close follower is not an exception – the test is whether you could stop without sharp braking.',
        'Teisinga: vairuotojas, kuris galėtų sustoti tik staigiai stabdydamas, gali važiuoti toliau (166 p.); įvažiavęs pagal leidžiamąjį signalą gali išvažiuoti numatyta kryptimi (162 p.). Neteisinga: geltonas signalas su juoda rodykle draudžia eismą rodyklės kryptimi (73.7 p.); arti važiuojantis automobilis išimties nesudaro – svarbu, ar galite sustoti nestabdydami staigiai.')
    },
    {
      id: 'hrd-104', topic: 'priority', ref: 'KET p.30, 150.4',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 360, s: ['pedCrossing'], key: 'ped' }],
        v: [
          { id: 'A', x: 170, you: true, to: 'S', n: 2 },
          { id: 'B', x: 470, dir: 'W', kind: 'truck', brake: true },
          { kind: 'ped', at: [418, 143], rot: 90, walk: true, path: 'M418,143 L400,160 L400,262', n: 1 }
        ],
        hl: ['zebra']
      },
      q: t('Oncoming truck B has stopped before the crossing. Which statements are correct?', 'Priešpriešais važiuojantis sunkvežimis B sustojo prieš perėją. Kurie teiginiai teisingi?'),
      a: [
        t('You yield to a pedestrian entering B’s lane', 'Praleidžiate į B juostą žengiantį pėsčiąjį'),
        t('Approach extra carefully – B may hide someone', 'Artėjate ypač atsargiai – B gali užstoti pėsčiąjį'),
        t('B is in the other lane, so you never need to stop', 'B kitoje juostoje, todėl sustoti nereikia'),
        t('Stopping is banned closer than 15 m to it', 'Sustoti draudžiama arčiau kaip 15 m nuo jos')
      ],
      c: [0, 1],
      why: t('Correct: on a road with one lane each way you let through a pedestrian entering or stepping onto ANY lane of the crossing, and when the crossing cannot be seen well you must take extra care to make sure no one is on it (p.30). Wrong: the stopped truck in the other lane does not free you from p.30; the stopping ban near crossings is 5 m, not 15 m (p.150.4).',
        'Teisinga: kelyje su viena juosta kiekviena kryptimi praleidžiate į BET KURIĄ perėjos juostą įžengusį ar žengiantį pėsčiąjį, o kai perėja blogai apžvelgiama, privalote imtis papildomų atsargumo priemonių ir įsitikinti, kad joje nėra pėsčiųjų (30 p.). Neteisinga: kitoje juostoje stovintis sunkvežimis 30 p. pareigos nepanaikina; sustoti draudžiama arčiau kaip 5 m, o ne 15 m (150.4 p.).')
    },
    {
      id: 'hrd-105', topic: 'lights', ref: 'KET p.73.9, 154, 156, 157, 167',
      scene: {
        type: 'x',
        lights: ['S', 'W', 'N', 'E'].map((arm) => ({ arm, state: 'flash' })),
        signs: [{ arm: 'W', s: ['main'] }, { arm: 'E', s: ['main'] }, { arm: 'S', s: ['giveway'] }, { arm: 'N', s: ['giveway'] }],
        v: [
          { id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 3 },
          { id: 'B', arm: 'E', to: 'S', color: 'green', n: 1 },
          { id: 'C', arm: 'N', to: 'S', color: 'blue', n: 2 }
        ],
        caption: cap('All lights flash yellow', 'Visi šviesoforai mirksi geltonai')
      },
      q: TRUE,
      a: [
        t('You must give way to B on the main road', 'Privalote praleisti pagrindiniu keliu važiuojantį B'),
        t('You must give way to C, oncoming straight on', 'Privalote praleisti priešpriešais tiesiai važiuojantį C'),
        t('C yields to you, as you both are on minor roads', 'C jus praleidžia, nes abu esate šalutiniuose keliuose'),
        t('Flashing yellow means the right-hand rule applies', 'Mirksint geltonai galioja dešinės rankos taisyklė')
      ],
      c: [0, 1],
      why: t('Correct: flashing yellow means the junction is unregulated (p.73.9), so the signs apply (p.167): you yield to B on the main road (p.154). Between the two secondary-road drivers equal-road rules apply (p.156), so turning left you give way to oncoming C going straight (p.157). Wrong: being on minor roads gives C no duty to yield to a left-turner; the signs, not the right-hand rule, decide here.',
        'Teisinga: mirksintis geltonas reiškia, kad sankryža nereguliuojama (73.9 p.), todėl galioja ženklai (167 p.): praleidžiate pagrindiniu keliu važiuojantį B (154 p.). Tarp šalutiniais keliais važiuojančių galioja lygiareikšmių kelių taisyklės (156 p.), todėl sukdami į kairę praleidžiate priešpriešais tiesiai važiuojantį C (157 p.). Neteisinga: šalutinis kelias neįpareigoja C praleisti sukančio į kairę; čia sprendžia ženklai, o ne dešinės rankos taisyklė.')
    },
    {
      id: 'hrd-106', topic: 'priority', ref: 'KET p.3.14, 154',
      scene: {
        type: 'x', gravel: ['S', 'N'],
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'N', s: ['main'] }, { arm: 'E', s: ['giveway'] }, { arm: 'W', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, kind: 'quad', n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }],
        caption: cap('Your road: gravel + Main road sign · B: asphalt + Give way', 'Jūsų kelias – žvyras + „Pagrindinis kelias“ · B – asfaltas + „Duoti kelią“')
      },
      q: TRUE,
      a: [
        t('Your gravel road is the main road here', 'Jūsų žvyrkelis čia yra pagrindinis kelias'),
        t('B on asphalt must give way to you', 'Asfaltu važiuojantis B privalo jus praleisti'),
        t('Asphalt is main over gravel in any case', 'Asfaltas bet kuriuo atveju svarbesnis už žvyrą'),
        t('Different surfaces mean the right-hand rule', 'Skirtingos dangos reiškia dešinės taisyklę')
      ],
      c: [0, 1],
      why: t('Correct: a road marked with the Main road sign is main with respect to the crossing road, and a road with a Give way sign is secondary (p.3.14) – signs decide before the surface, so B yields (p.154). Wrong: the surface rule applies only where there are no such signs; the right-hand rule is for equal roads.',
        'Teisinga: ženklu „Pagrindinis kelias“ pažymėtas kelias yra pagrindinis kertamojo kelio atžvilgiu, o kelias su ženklu „Duoti kelią“ – šalutinis (3.14 p.) – ženklai svarbesni už dangą, todėl B duoda kelią (154 p.). Neteisinga: dangos taisyklė taikoma tik kai tokių ženklų nėra; dešinės rankos taisyklė – lygiareikšmiams keliams.')
    },
    {
      id: 'hrd-107', topic: 'priority', ref: 'KET p.12, 154, 186, 187',
      scene: {
        type: 'x',
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'N', s: ['main'] }, { arm: 'E', s: ['giveway'] }, { arm: 'W', s: ['giveway'] }],
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'S', kind: 'police', n: 2 }],
        hl: ['v:B'], caption: cap('B: blue lights on, but NO siren', 'B: įjungti mėlyni švyturėliai, BET be garso signalo')
      },
      q: TRUE,
      a: [
        t('Police car B must give way to you here', 'Policijos automobilis B čia privalo jus praleisti'),
        t('Lights without a siren give B no priority', 'Švyturėliai be garso signalo pirmumo nesuteikia'),
        t('Blue lights alone already give B priority', 'Vien mėlyni švyturėliai B suteikia pirmumą'),
        t('You must form an emergency corridor', 'Privalote sudaryti avarinį koridorių')
      ],
      c: [0, 1],
      why: t('Correct: the duty to give way immediately applies to special vehicles using blue lights AND a special sound signal (p.12, 186); without the siren B must follow the signs and yield to you on the main road (p.154). Wrong: blue lights alone only warn – for a stationary vehicle they require slowing down (p.187); an emergency corridor is formed only for a vehicle with lights and siren (p.12).',
        'Teisinga: nedelsiant duoti kelią privaloma specialiosioms transporto priemonėms su mėlynais švyturėliais IR specialiaisiais garso signalais (12, 186 p.); be garso signalo B turi paisyti ženklų ir praleisti jus, važiuojantį pagrindiniu keliu (154 p.). Neteisinga: vien mėlyni švyturėliai tik įspėja – pro stovinčią tokią transporto priemonę reikia važiuoti sulėtinus (187 p.); avarinis koridorius sudaromas tik transporto priemonei su švyturėliais ir garso signalu (12 p.).')
    }
  ]);
})();