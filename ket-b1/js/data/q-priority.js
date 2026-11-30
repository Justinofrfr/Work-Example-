(() => {
  const t = (en, lt) => ({ en, lt });
  const ORDER = t('In what order will the vehicles drive through the intersection?', 'Kokia eilės tvarka transporto priemonės važiuos per sankryžą?');
  const TRUE = t('Which statements are correct?', 'Kurie teiginiai teisingi?');
  const YIELD = t('To which vehicles must you give way?', 'Kurioms transporto priemonėms privalote duoti kelią?');
  const ACT = t('What must you do?', 'Kokius veiksmus privalote atlikti?');
  const O = (...g) => t(g.map((x, i) => `${i + 1}. ${x.replace('+', ' and ')}`).join('  '), g.map((x, i) => `${i + 1}. ${x.replace('+', ' ir ')}`).join('  '));
  const V = (l) => t(`Vehicle ${l}`, `Transporto priemonei ${l}`);
  const S4 = (main, minor) => [
    ...main.map((a) => ({ arm: a, s: ['main'] })),
    ...minor.map(([a, s]) => ({ arm: a, s: [s] }))
  ];

  KET.addQuestions([
    {
      id: 'pri-001', topic: 'priority', ref: 'KET p.155',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 1 }], hl: ['v:B'], caption: t('No signs, no traffic lights', 'Nėra nei ženklų, nei šviesoforų') },
      q: TRUE,
      a: [
        t('B goes first because it comes from your right', 'B važiuoja pirmas, nes artėja iš jūsų dešinės'),
        t('You go first because you are driving straight on', 'Jūs važiuojate pirmas, nes važiuojate tiesiai'),
        t('Arriving first at the junction gives no priority', 'Pirmas atvykimas į sankryžą pirmumo nesuteikia'),
        t('Whoever reached the junction first goes first', 'Pirmas važiuoja tas, kas pirmas privažiavo')
      ],
      c: [0, 2],
      why: t('Correct: at an intersection of equal roads you give way to vehicles from the right when paths cross – B is on your right, so B goes first; the order of arrival does not matter. Wrong: driving straight on gives no priority; “first come, first served” is not a KET rule. (KET p.155)',
        'Teisinga: lygiareikšmių kelių sankryžoje duodate kelią iš dešinės artėjančioms transporto priemonėms, jei trajektorijos kertasi – B yra jūsų dešinėje, todėl važiuoja pirmas; atvykimo eilė nesvarbi. Neteisinga: važiavimas tiesiai pirmumo nesuteikia; taisyklės „kas pirmas atvyko, tas pirmas važiuoja“ KET nėra. (KET 155 p.)')
    },
    {
      id: 'pri-002', topic: 'priority', ref: 'KET p.82.2, 87, 157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'L', kind: 'quad', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 1 }], hl: ['v:B'] },
      q: t('You drive a B1 quadricycle and want to turn left. What must you do?', 'Vairuojate B1 keturratį ir norite sukti į kairę. Ką privalote daryti?'),
      a: [
        t('Let oncoming B pass, then turn left', 'Praleisti priešpriešiais atvažiuojantį B ir tada sukti'),
        t('Switch on the left indicator in good time', 'Iš anksto įjungti kairiojo posūkio signalą'),
        t('Turn first, as your indicator was on earlier', 'Sukti pirmam, nes signalą įjungėte anksčiau'),
        t('Give way to B only if B also turns right', 'Praleisti B tik tada, jei jis suka į dešinę')
      ],
      c: [0, 1],
      why: t('Correct: turning left you give way to oncoming vehicles going straight or right (p.157), and you must signal before turning (p.82.2). Wrong: an indicator gives no priority (p.87); you give way to B whether it goes straight or turns right.',
        'Teisinga: sukdami į kairę praleidžiate priešpriešiais tiesiai ar į dešinę važiuojančius (157 p.), o prieš sukdami privalote rodyti posūkio signalą (82.2 p.). Neteisinga: signalą rodantis vairuotojas pirmumo neįgyja (87 p.); B praleidžiate ir tada, kai jis važiuoja tiesiai, ir tada, kai suka į dešinę.')
    },
    {
      id: 'pri-003', topic: 'priority', ref: 'KET p.157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'R', signal: 'R', color: 'green', n: 1 }], hl: ['v:B'] },
      q: TRUE,
      a: [
        t('B turns first, you turn after it', 'B pasuka pirmas, jūs – po jo'),
        t('You must give way to B although B is turning', 'Privalote praleisti B, nors jis suka'),
        t('You go first because B is on your left', 'Važiuojate pirmas, nes B yra jūsų kairėje'),
        t('You may both turn at the same time', 'Abu galite sukti vienu metu')
      ],
      c: [0, 1],
      why: t('Correct: a driver turning left gives way to oncoming vehicles going straight or turning right – B turns right, so it goes first. Wrong: B is oncoming, not on your left; you both enter the same road, so you cannot turn at the same time. (KET p.157)',
        'Teisinga: sukantis į kairę vairuotojas duoda kelią priešpriešiais tiesiai ar į dešinę važiuojantiems – B suka į dešinę, todėl važiuoja pirmas. Neteisinga: B artėja ne iš kairės, o priešpriešiais; abu įvažiuojate į tą patį kelią, todėl kartu sukti negalite. (KET 157 p.)')
    },
    {
      id: 'pri-004', topic: 'priority', ref: 'KET p.155, 157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 3 }, { id: 'B', arm: 'E', to: 'L', signal: 'L', color: 'blue', n: 2 }, { id: 'C', arm: 'N', to: 'S', color: 'green', n: 1 }], caption: t('No signs, no traffic lights', 'Nėra nei ženklų, nei šviesoforų') },
      q: ORDER,
      a: [O('A', 'B', 'C'), O('C', 'B', 'A'), O('C+A', 'B'), O('B', 'C', 'A')],
      c: 1,
      why: t('C, B, A is correct: C has nobody on its right and goes first; B turns left and waits for C (C is on B’s right); you wait for B, who is on your right. “C and A together” is wrong – although C and A do not cross, A must still give way to B. A, B, C and B, C, A ignore the right-hand rule. (KET p.155, 157)',
        'Teisinga C, B, A: C dešinėje nieko nėra – važiuoja pirmas; B suka į kairę ir laukia C (C yra B dešinėje); jūs laukiate B, kuris yra jūsų dešinėje. „C ir A kartu“ – neteisinga: nors C ir A trajektorijos nesikerta, A vis tiek privalo praleisti B. A, B, C ir B, C, A pažeidžia dešinės rankos taisyklę. (KET 155, 157 p.)')
    },
    {
      id: 'pri-005', topic: 'priority', ref: 'KET p.3.14, 155, 157',
      scene: { type: 't', missing: 'N', v: [{ id: 'A', arm: 'W', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'S', to: 'L', signal: 'L', color: 'green', n: 1 }], hl: ['v:B'] },
      q: t('A T-junction of equal roads. You (A) drive straight on. Which statements are correct?', 'Lygiareikšmių kelių T formos sankryža. Jūs (A) važiuojate tiesiai. Kurie teiginiai teisingi?'),
      a: [
        t('Without signs, the through road is not a main road', 'Be ženklų tiesiai einantis kelias nėra pagrindinis'),
        t('You give way to B because it comes from your right', 'Duodate kelią B, nes jis artėja iš dešinės'),
        t('B gives way to you because B is turning left', 'B duoda jums kelią, nes jis suka į kairę'),
        t('You have priority because you drive straight on', 'Turite pirmumą, nes važiuojate tiesiai')
      ],
      c: [0, 1],
      why: t('Correct: a main road is created only by signs or surface type – the shape of the junction does not count (p.3.14); B is on your right and your paths cross, so you yield (p.155). Wrong: the left-turn rule (p.157) applies only to oncoming traffic, and B is not oncoming; going straight gives no priority.',
        'Teisinga: pagrindinį kelią nustato ženklai arba danga, o ne sankryžos forma (3.14 p.); B yra jūsų dešinėje ir trajektorijos kertasi, todėl duodate kelią (155 p.). Neteisinga: sukimo į kairę taisyklė (157 p.) taikoma tik priešpriešiniam eismui, o B atvažiuoja ne priešpriešiais; važiavimas tiesiai pirmumo nesuteikia.')
    },
    {
      id: 'pri-006', topic: 'priority', ref: 'KET p.87, 155',
      scene: { type: 't', missing: 'N', v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', kind: 'quad', n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'blue', n: 1 }], hl: ['v:B'] },
      q: t('Equal T-junction. Who goes first?', 'Lygiareikšmių kelių T formos sankryža. Kas važiuoja pirmas?'),
      a: [
        t('You – at a T-junction the turning driver goes first', 'Jūs – T sankryžoje pirmas važiuoja sukantysis'),
        t('B – it approaches from your right', 'B – jis artėja iš jūsų dešinės'),
        t('You – your indicator was switched on first', 'Jūs – posūkio signalą įjungėte pirmas'),
        t('B – a quadricycle always gives way to cars', 'B – keturratis visada praleidžia automobilius')
      ],
      c: 1,
      why: t('B is correct: at an equal junction you give way to the right when paths cross, and turning left you cross B’s path (p.155). Wrong: KET gives no priority to the turning driver at a T-junction; an indicator gives no priority (p.87); there is no rule that quadricycles yield to cars – B goes first only because it is on your right.',
        'Teisinga B: lygiareikšmių kelių sankryžoje duodate kelią iš dešinės, jei trajektorijos kertasi, o sukdami į kairę kertate B kelią (155 p.). Neteisinga: KET nesuteikia pirmumo T sankryžoje sukančiajam; posūkio signalas pirmumo nesuteikia (87 p.); taisyklės, kad keturratis praleidžia automobilius, nėra – B pirmas tik todėl, kad yra dešinėje.')
    },
    {
      id: 'pri-007', topic: 'priority', ref: 'KET p.154',
      scene: { type: 'x', signs: S4(['E', 'W'], [['S', 'giveway'], ['N', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'blue', n: 1 }, { id: 'C', arm: 'W', to: 'S', color: 'green', n: 1 }], hl: ['sign:S'] },
      q: ORDER,
      a: [O('A', 'B+C'), O('B+C', 'A'), O('C', 'A', 'B'), O('B', 'A', 'C')],
      c: 1,
      why: t('B and C together, then A: the Give way sign puts you on the secondary road; B and C are on the main road and their paths do not cross, so they go together. Your left turn crosses both their paths, so you cannot slip in between them (C, A, B or B, A, C) and you certainly cannot go first. (KET p.154)',
        'B ir C kartu, tada A: ženklas „Duoti kelią“ reiškia, kad esate šalutiniame kelyje; B ir C važiuoja pagrindiniu keliu, jų trajektorijos nesikerta, todėl jie važiuoja kartu. Sukdami į kairę kertate abiejų kelią, todėl negalite įsiterpti tarp jų (C, A, B ar B, A, C), o juo labiau važiuoti pirmas. (KET 154 p.)')
    },
    {
      id: 'pri-008', topic: 'priority', ref: 'KET p.154, 157',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 1 }, { id: 'C', arm: 'E', to: 'S', color: 'green', n: 3 }] },
      q: t('Which drivers must give way?', 'Kurie vairuotojai privalo duoti kelią?'),
      a: [
        t('You (A) must yield to B', 'Jūs (A) privalote praleisti B'),
        t('C must yield to you (A) and to B', 'C privalo praleisti jus (A) ir B'),
        t('B must yield to you (A)', 'B privalo praleisti jus (A)'),
        t('C must yield only to B', 'C privalo praleisti tik B')
      ],
      c: [0, 1],
      why: t('Correct: you and B are on the main road; turning left you give way to oncoming B going straight (p.157). C is on the secondary road and gives way to both main-road vehicles – your left turn ends in the very lane C wants to use (p.154). Wrong: B does not yield to you – you are oncoming, not on its left; C must yield to you as well, not only to B.',
        'Teisinga: jūs ir B esate pagrindiniame kelyje; sukdami į kairę praleidžiate priešpriešiais tiesiai važiuojantį B (157 p.). C yra šalutiniame kelyje ir duoda kelią abiem pagrindiniu keliu važiuojantiems – jūsų posūkis baigiasi toje juostoje, kuria nori važiuoti C (154 p.). Neteisinga: B jums kelio neduoda – esate priešpriešiais, o ne jo kairėje; C privalo praleisti ir jus, ne tik B.')
    },
    {
      id: 'pri-009', topic: 'priority', ref: 'KET p.154, 157',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'R', signal: 'R', color: 'blue', n: 1 }, { id: 'C', arm: 'W', to: 'S', color: 'green', n: 3 }] },
      q: ORDER,
      a: [O('B', 'A', 'C'), O('A', 'B', 'C'), O('B', 'C', 'A'), O('A+B', 'C')],
      c: 0,
      why: t('B, A, C: C is on the secondary road and waits for both main-road vehicles. On the main road you turn left and must give way to oncoming B turning right (p.157). A, B, C and “A and B together” ignore p.157 (you both enter the same road); B, C, A lets the secondary-road C go before you. (KET p.154, 157)',
        'B, A, C: C yra šalutiniame kelyje ir laukia abiejų pagrindiniu keliu važiuojančių. Pagrindiniame kelyje jūs sukate į kairę ir privalote praleisti priešpriešiais į dešinę sukantį B (157 p.). A, B, C ir „A ir B kartu“ pažeidžia 157 p. (abu įvažiuojate į tą patį kelią); B, C, A praleistų šalutinio kelio C anksčiau už jus. (KET 154, 157 p.)')
    },
    {
      id: 'pri-010', topic: 'priority', ref: 'KET Annex 1, sign 204',
      scene: { type: 'x', signs: S4(['E', 'W'], [['S', 'stop'], ['N', 'stop']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true }], hl: ['sign:S'] },
      q: t('The intersection is empty and you can see far both ways. Which statements are correct?', 'Sankryža tuščia, gerai matote abi puses. Kurie teiginiai teisingi?'),
      a: [
        t('You must stop at the stop line even now', 'Privalote sustoti prie „Stop“ linijos ir dabar'),
        t('Without a stop line you would stop at the sign', 'Jei linijos nebūtų, sustotumėte prie ženklo'),
        t('You need not stop if nobody is coming', 'Sustoti nebūtina, jei niekas neatvažiuoja'),
        t('Slowing down as for Give way is enough', 'Užtenka sulėtinti kaip prie „Duoti kelią“')
      ],
      c: [0, 1],
      why: t('Correct: the STOP sign forbids driving on without stopping at the stop line, or at the sign if there is no line – every time, even with an empty junction. Wrong: “nobody is coming” is no exception; slowing down is enough only at a Give way sign. (KET Annex 1, sign 204)',
        'Teisinga: ženklas „Stop“ draudžia važiuoti nesustojus prieš „Stop“ liniją, o jei jos nėra – prieš ženklą, ir tai galioja visada, net tuščioje sankryžoje. Neteisinga: tai, kad niekas neatvažiuoja, išimties nesudaro; tik sulėtinti užtenka prie ženklo „Duoti kelią“. (KET 1 priedas, ženklas Nr. 204)')
    },
    {
      id: 'pri-011', topic: 'priority', ref: 'KET p.3.14, 155',
      scene: { type: 'x', gravel: ['E', 'W'], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }], hl: ['v:A'], caption: t('Your road: asphalt · B’s road: gravel · no signs', 'Jūsų kelias – asfaltas · B kelias – žvyras · ženklų nėra') },
      q: TRUE,
      a: [
        t('Your road is the main road with respect to B’s', 'Jūsų kelias yra pagrindinis B kelio atžvilgiu'),
        t('B must give way although you are on its left', 'B privalo duoti kelią, nors esate jo kairėje'),
        t('The right-hand rule applies, so B goes first', 'Galioja dešinės rankos taisyklė – B pirmas'),
        t('Asphalt counts as main only with a main-road sign', 'Asfaltas pagrindinis tik su ženklu „Pagrindinis kelias“')
      ],
      c: [0, 1],
      why: t('Correct: a hard-surfaced road (asphalt, concrete, paving) is the main road with respect to a gravel road, so B yields although you come from its left. Wrong: the right-hand rule applies only to equal roads; surface type creates a main road even without signs. (KET p.3.14, 155)',
        'Teisinga: kelias su kietąja danga (asfaltas, betonas, grindinys) yra pagrindinis žvyrkelio atžvilgiu, todėl B duoda kelią, nors esate jo kairėje. Neteisinga: dešinės rankos taisyklė taikoma tik lygiareikšmiams keliams; danga nustato pagrindinį kelią ir be ženklų. (KET 3.14, 155 p.)')
    },
    {
      id: 'pri-012', topic: 'priority', ref: 'KET p.3.14, 154',
      scene: { type: 'x', gravel: ['W', 'E'], v: [{ id: 'A', arm: 'W', to: 'S', you: true, kind: 'quad', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 1 }], hl: ['v:B'] },
      q: t('You ride a quadricycle on a gravel road. B drives on asphalt from your left. Who goes first?', 'Keturračiu važiuojate žvyrkeliu. B iš kairės važiuoja asfaltuotu keliu. Kas važiuoja pirmas?'),
      a: [
        t('You – B comes from your left', 'Jūs – B atvažiuoja iš kairės'),
        t('B – it is on the paved road', 'B – jis važiuoja asfaltuotu keliu'),
        t('Whoever reaches the junction first', 'Tas, kas pirmas privažiuoja'),
        t('You – B is turning onto your road', 'Jūs – B įvažiuoja į jūsų kelią')
      ],
      c: 1,
      why: t('B is correct: from a gravel road you join a hard-surfaced road, which is the main road (p.3.14), so you give way even to traffic from your left (p.154). Wrong: the right-hand rule does not apply between unequal roads; arrival order means nothing; B is not turning at all – it drives straight on.',
        'Teisinga B: iš žvyrkelio išvažiuojate į kelią su kietąja danga, kuris yra pagrindinis (3.14 p.), todėl kelią duodate net iš kairės atvažiuojančiam (154 p.). Neteisinga: dešinės rankos taisyklė nelygiareikšmiams keliams netaikoma; atvykimo eilė nieko nereiškia; B visai nesuka – važiuoja tiesiai.')
    },
    {
      id: 'pri-013', topic: 'priority', ref: 'KET p.154; Annex 1, sign 204',
      scene: { type: 'x', signs: S4(['E', 'W'], [['S', 'stop'], ['N', 'stop']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'E', to: 'R', signal: 'R', color: 'green', n: 1 }], hl: ['sign:S', 'v:B'] },
      q: ACT,
      a: [
        t('Stop at the stop line first', 'Pirmiausia sustoti prie „Stop“ linijos'),
        t('Let B turn first, then drive on', 'Praleisti B ir tik tada važiuoti'),
        t('Go without stopping, B is turning', 'Važiuoti nesustojus, nes B suka'),
        t('Yield to B only if it goes straight', 'Praleisti B, tik jei jis važiuotų tiesiai')
      ],
      c: [0, 1],
      why: t('Correct: STOP requires a full stop at the line and giving way to main-road traffic; B turning right enters the very lane you want, so you let it go first. Wrong: B’s turn does not cancel the STOP sign, and you must yield to B whether it goes straight or turns into your road. (KET p.154; Annex 1, sign 204)',
        'Teisinga: ženklas „Stop“ reikalauja sustoti prie linijos ir praleisti pagrindiniu keliu važiuojančius; B, sukdamas į dešinę, įvažiuoja į tą pačią juostą, kuria norite važiuoti, todėl praleidžiate jį. Neteisinga: B posūkis ženklo „Stop“ nepanaikina, o B praleisti privalote ir jam važiuojant tiesiai, ir sukant į jūsų kelią. (KET 154 p.; 1 priedas, ženklas Nr. 204)')
    },
    {
      id: 'pri-014', topic: 'priority', ref: 'KET p.154, 156, 157',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'L', signal: 'L', color: 'blue', n: 2 }, { id: 'C', arm: 'W', to: 'R', signal: 'R', color: 'green', n: 1 }] },
      q: ORDER,
      a: [O('A+C', 'B'), O('A', 'B', 'C'), O('A+B', 'C'), O('C', 'A', 'B')],
      c: 0,
      why: t('A and C together, then B: you are on the main road. C turns right without crossing your path, so it can go with you. B turns left across your path, and between the two secondary-road drivers B must give way to oncoming C turning right (p.156, 157). A, B, C and “A and B together” let B go before C; C, A, B makes the main-road driver wait needlessly. (KET p.154)',
        'A ir C kartu, tada B: jūs esate pagrindiniame kelyje. C suka į dešinę nekirsdamas jūsų trajektorijos, todėl gali važiuoti kartu su jumis. B suka į kairę per jūsų kelią, o tarp šalutinio kelio vairuotojų B privalo praleisti priešpriešiais į dešinę sukantį C (156, 157 p.). A, B, C ir „A ir B kartu“ praleistų B anksčiau už C; C, A, B be reikalo verstų laukti pagrindiniu keliu važiuojantį. (KET 154 p.)')
    },
    {
      id: 'pri-015', topic: 'priority', ref: 'KET p.155',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'R', you: true, kind: 'quad', signal: 'R', n: 1 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 2 }], hl: ['v:A'], caption: t('No signs, no traffic lights', 'Nėra nei ženklų, nei šviesoforų') },
      q: TRUE,
      a: [
        t('Your paths cross – you both enter the same lane', 'Trajektorijos kertasi – įvažiuojate į tą pačią juostą'),
        t('B must give way to you although it goes straight', 'B privalo duoti jums kelią, nors važiuoja tiesiai'),
        t('A right-turning driver yields to straight traffic', 'Sukantis į dešinę praleidžia važiuojančius tiesiai'),
        t('No priority rule applies – you do not cross B’s lane', 'Pirmumo taisyklės netaikomos – nekertate B juostos')
      ],
      c: [0, 1],
      why: t('Correct: turning right you enter the lane B is heading for, so your paths cross; you are on B’s right, so B must yield. Wrong: KET has no rule that right-turners yield to straight-on traffic; “paths cross” also means merging into the same lane. (KET p.155)',
        'Teisinga: sukdami į dešinę įvažiuojate į tą juostą, į kurią važiuoja B, todėl trajektorijos kertasi; esate B dešinėje, todėl B privalo duoti kelią. Neteisinga: KET nėra taisyklės, kad sukantis į dešinę praleidžia važiuojančius tiesiai; trajektorijos kertasi ir tada, kai įvažiuojama į tą pačią juostą. (KET 155 p.)')
    },
    {
      id: 'pri-016', topic: 'priority', ref: 'KET p.155, 157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'N', to: 'L', signal: 'L', color: 'blue', n: 3 }, { id: 'C', arm: 'E', to: 'R', signal: 'R', color: 'green', n: 1 }], caption: t('No signs, no traffic lights', 'Nėra nei ženklų, nei šviesoforų') },
      q: ORDER,
      a: [O('C', 'A', 'B'), O('A', 'C', 'B'), O('C+B', 'A'), O('A+B', 'C')],
      c: 0,
      why: t('C, A, B: C turns right into your lane from your right, so you wait for C. B turns left and must give way to you, the oncoming vehicle going straight (p.157). “C and B together” is tempting because C and B do not cross, but B must still wait for you. A, C, B ignores the right-hand rule. (KET p.155, 157)',
        'C, A, B: C iš jūsų dešinės suka į dešinę į jūsų juostą, todėl laukiate C. B suka į kairę ir privalo praleisti jus – priešpriešiais tiesiai važiuojantį (157 p.). „C ir B kartu“ vilioja, nes C ir B trajektorijos nesikerta, tačiau B vis tiek turi laukti jūsų. A, C, B pažeidžia dešinės rankos taisyklę. (KET 155, 157 p.)')
    },
    {
      id: 'pri-017', topic: 'priority', ref: 'KET p.86; Annex 1, signs 203, 410',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout', 'giveway'] }, { arm: 'W', s: ['roundabout', 'giveway'] }, { arm: 'N', s: ['roundabout', 'giveway'] }, { arm: 'E', s: ['roundabout', 'giveway'] }], v: [{ id: 'A', arm: 'S', to: 'N', you: true, n: 2 }, { id: 'B', ring: 150, to: 'E', color: 'green', n: 1 }], hl: ['sign:S'] },
      q: t('You want to enter the roundabout. Which statements are correct?', 'Norite įvažiuoti į žiedinę sankryžą. Kurie teiginiai teisingi?'),
      a: [
        t('You give way to B because of the Give way sign', 'Praleidžiate B dėl ženklo „Duoti kelią“'),
        t('You do not use an indicator when entering', 'Įvažiuodami posūkio signalo nerodote'),
        t('B gives way to you, as you are on its right', 'B praleidžia jus, nes esate jo dešinėje'),
        t('The roundabout sign alone gives the ring priority', 'Vien ženklas „Eismas ratu“ suteikia pirmumą žiedui')
      ],
      c: [0, 1],
      why: t('Correct: here priority comes from the Give way sign at your entry, so you let B pass; indicators are not used when entering a roundabout (p.86). Wrong: the right-hand rule does not apply where priority signs stand; sign 410 “Roundabout” only shows the direction of travel – without Give way signs it would give the ring no priority.',
        'Teisinga: pirmumą čia nustato ženklas „Duoti kelią“ prie jūsų įvažiavimo, todėl praleidžiate B; įvažiuojant į žiedinę sankryžą posūkio signalai nerodomi (86 p.). Neteisinga: kur yra pirmumo ženklai, dešinės rankos taisyklė netaikoma; ženklas Nr. 410 „Eismas ratu“ tik nurodo važiavimo kryptį – be ženklų „Duoti kelią“ jis žiedui pirmumo nesuteiktų.')
    },
    {
      id: 'pri-018', topic: 'priority', ref: 'KET p.82.2, 86',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout', 'giveway'] }], v: [{ id: 'A', arm: 'S', to: 'E', you: true, signal: 'R', n: 1 }] },
      q: t('You will leave the roundabout at the first exit. Which statements are correct?', 'Iš žiedinės sankryžos išvažiuosite pirmuoju išvažiavimu. Kurie teiginiai teisingi?'),
      a: [
        t('No indicator is used when entering', 'Įvažiuojant posūkio signalas nerodomas'),
        t('The right indicator is used before leaving', 'Prieš išvažiuojant rodomas dešinysis signalas'),
        t('The left indicator is used when entering', 'Įvažiuojant rodomas kairysis signalas'),
        t('The indicator may stay on until the next junction', 'Signalas gali degti iki kitos sankryžos')
      ],
      c: [0, 1],
      why: t('Correct: indicators are not shown when entering a roundabout, but signalling is mandatory when leaving it (p.82.2, 86). Wrong: a left signal on entry is not used and would mislead; a signal must be switched off immediately after the manoeuvre (p.86).',
        'Teisinga: įvažiuojant į žiedinę sankryžą posūkių signalai nerodomi, o išvažiuojant rodyti signalą privaloma (82.2, 86 p.). Neteisinga: kairysis signalas įvažiuojant nerodomas ir klaidintų kitus; signalą reikia išjungti tuoj pat po manevro (86 p.).')
    },
    {
      id: 'pri-019', topic: 'priority', ref: 'KET p.12, 154, 186',
      scene: { type: 'x', signs: S4(['S', 'N'], [['W', 'giveway'], ['E', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', kind: 'ambulance', siren: true, n: 1 }], hl: ['v:B', 'sign:W'], caption: t('B: blue lights and siren on', 'B: įjungti mėlyni švyturėliai ir garso signalas') },
      q: t('You are on the main road. An ambulance comes from the side road on your left. Which statements are correct?', 'Važiuojate pagrindiniu keliu. Iš šalutinio kelio kairėje artėja greitoji pagalba. Kurie teiginiai teisingi?'),
      a: [
        t('You must give way to the ambulance at once', 'Privalote nedelsdami praleisti greitąją'),
        t('The Give way sign on B’s road does not help you now', 'Ženklas „Duoti kelią“ B kelyje jums dabar nepadeda'),
        t('B must wait, as its road has a Give way sign', 'B turi laukti, nes jo kelyje ženklas „Duoti kelią“'),
        t('You yield only to an ambulance on the main road', 'Greitąją praleidžiate, tik jei ji pagrindiniame kelyje')
      ],
      c: [0, 1],
      why: t('Correct: everyone must immediately give way to a special vehicle using blue lights and a siren (p.12), whatever the signs say – its driver may then disregard the priority signs once sure he is given way (p.186). Wrong: the Give way sign binds B only when it has no lights and siren on; the duty to yield does not depend on which road the ambulance uses.',
        'Teisinga: visi privalo nedelsdami duoti kelią specialiajai transporto priemonei su mėlynais švyturėliais ir garso signalu (12 p.), nepaisant ženklų – jos vairuotojas gali nepaisyti pirmumo ženklų, įsitikinęs, kad jam duodamas kelias (186 p.). Neteisinga: ženklas „Duoti kelią“ B saistytų, jei jis nebūtų įjungęs švyturėlių ir garso signalo; pareiga praleisti nepriklauso nuo to, kuriuo keliu važiuoja greitoji.')
    },
    {
      id: 'pri-020', topic: 'priority', ref: 'KET p.12.1',
      scene: { type: 'road', lanes: [1, 1], v: [{ id: 'A', x: 260, you: true, path: 'M260,222 C300,222 300,240 340,240', signal: 'R', n: 1 }, { x: 60, kind: 'ambulance', siren: true, to: 'S', n: 2 }] },
      q: t('An ambulance with blue lights and siren comes from behind. There is one lane in each direction. What must you do?', 'Iš paskos artėja greitoji su mėlynais švyturėliais ir garso signalu. Kiekviena kryptimi po vieną juostą. Ką privalote daryti?'),
      a: [
        t('Move to the right shoulder or right edge', 'Pasitraukti į dešinįjį kelkraštį ar kraštą'),
        t('Stop there and let the ambulance pass', 'Ten sustoti ir praleisti greitąją'),
        t('Speed up so the ambulance need not brake', 'Didinti greitį, kad greitoji nestabdytų'),
        t('Move into the oncoming lane and stop there', 'Išvažiuoti į priešpriešinę juostą ir sustoti')
      ],
      c: [0, 1],
      why: t('Correct: with one lane in your direction you stop on the right shoulder or, if there is none, at the right edge of the carriageway. Wrong: speeding up is not giving way; moving into the oncoming lane blocks the ambulance’s path and endangers oncoming traffic. (KET p.12.1)',
        'Teisinga: kai jūsų kryptimi viena juosta, sustojate dešiniajame kelkraštyje, o jei jo nėra – prie dešiniojo važiuojamosios dalies krašto. Neteisinga: greičio didinimas nėra kelio davimas; išvažiavę į priešpriešinę juostą užstotumėte greitosios kelią ir keltumėte pavojų priešpriešiniam eismui. (KET 12.1 p.)')
    },
    {
      id: 'pri-021', topic: 'priority', ref: 'KET p.12.2',
      scene: { type: 'road', lanes: [2, 1], v: [{ id: 'A', x: 260, you: true, lane: 1, path: 'M260,222 C300,222 300,206 340,206', signal: 'L', n: 1 }, { id: 'B', x: 300, lane: 0, color: 'green', path: 'M300,266 C340,266 340,282 380,282', signal: 'R', n: 1 }, { x: 60, y: 244, kind: 'police', siren: true, to: 'S', n: 2 }] },
      q: t('Two lanes in your direction; a police car with blue lights and siren comes from behind. You are in the left lane, B in the right lane. Which statements are correct?', 'Jūsų kryptimi dvi juostos; iš paskos artėja policijos automobilis su mėlynais švyturėliais ir garso signalu. Jūs – kairiojoje juostoje, B – dešiniojoje. Kurie teiginiai teisingi?'),
      a: [
        t('You move as far left as possible and stop', 'Jūs pasitraukiate kuo kairiau ir sustojate'),
        t('B moves as far right as possible and stops', 'B pasitraukia kuo dešiniau ir sustoja'),
        t('You change to the right lane and stop there', 'Jūs persirikiuojate į dešiniąją juostą ir sustojate'),
        t('B keeps driving, as the police use the left lane', 'B važiuoja toliau, nes policija važiuoja kairiąja')
      ],
      c: [0, 1],
      why: t('Correct: on a road with two or more lanes in one direction, drivers in the leftmost lane move as far left as possible and stop, drivers in the other lanes move as far right as possible and stop – an emergency corridor opens between them. Wrong: changing to the right lane closes the corridor; B must also move aside and stop. (KET p.12.2)',
        'Teisinga: kai viena kryptimi dvi ar daugiau juostų, kraštinės kairės juostos vairuotojai pasitraukia kuo kairiau ir sustoja, kitų juostų – kuo dešiniau ir sustoja; tarp jų susidaro avarinis koridorius. Neteisinga: persirikiavę į dešiniąją juostą uždarytumėte koridorių; B taip pat privalo pasitraukti ir sustoti. (KET 12.2 p.)')
    },
    {
      id: 'pri-022', topic: 'priority', ref: 'KET p.155, 188',
      scene: { type: 'x', v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'W', to: 'S', kind: 'service', n: 2 }], hl: ['v:B'], caption: t('No signs · B: orange flashing beacon', 'Ženklų nėra · B: įjungtas oranžinis švyturėlis') },
      q: TRUE,
      a: [
        t('An orange beacon gives B no priority', 'Oranžinis švyturėlis B pirmumo nesuteikia'),
        t('B must give way to you – you are on its right', 'B privalo jus praleisti – esate jo dešinėje'),
        t('B has priority because it does road maintenance', 'B turi pirmumą, nes prižiūri kelią'),
        t('You give way to any vehicle with a beacon on', 'Praleidžiate bet kurią su švyturėliu važiuojančią')
      ],
      c: [0, 1],
      why: t('Correct: an orange beacon only draws attention and warns of a hazard – it gives no priority (p.188); at an equal intersection B must yield to you on its right (p.155). Wrong: road work does not create priority; you must give way only to special vehicles using blue (or blue and red) lights together with a siren.',
        'Teisinga: oranžinis švyturėlis tik atkreipia dėmesį ir įspėja apie pavojų, pirmenybės nesuteikia (188 p.); lygiareikšmių kelių sankryžoje B privalo praleisti jus, esantį jo dešinėje (155 p.). Neteisinga: kelio darbai pirmumo nesuteikia; nedelsiant praleisti privaloma tik specialiąsias transporto priemones su mėlynais (ar mėlynais ir raudonais) švyturėliais ir garso signalu.')
    },
    {
      id: 'pri-023', topic: 'priority', ref: 'KET p.12, 187',
      scene: { type: 'road', lanes: [1, 1], v: [{ id: 'A', x: 150, you: true, to: 'S' }, { x: 400, y: 236, kind: 'police', lights: true }], caption: t('Stationary police car · blue lights on · no siren', 'Stovintis policijos automobilis · mėlyni švyturėliai · be garso signalo') },
      q: t('How must you pass this police car?', 'Kaip privalote pravažiuoti pro šį policijos automobilį?'),
      a: [
        t('At a speed that lets you stop at once if needed', 'Tokiu greičiu, kad prireikus tuoj pat sustotumėte'),
        t('Only after stopping and waiting for a signal', 'Tik sustoję ir sulaukę pareigūno signalo'),
        t('At normal speed, since no siren is on', 'Įprastu greičiu, nes garso signalas neįjungtas'),
        t('After pulling onto the shoulder and stopping', 'Pasitraukę į kelkraštį ir sustoję')
      ],
      c: 0,
      why: t('Correct: past a stationary special vehicle with blue lights you drive at a speed that lets you stop immediately if needed without endangering others (p.187). Wrong: you need not stop unless an officer signals; ignoring the warning is not allowed even without a siren; pulling over and stopping is what you do for a vehicle with lights AND siren approaching you (p.12).',
        'Teisinga: pro stovinčią specialiąją transporto priemonę su mėlynais švyturėliais važiuojate tokiu greičiu, kad prireikus galėtumėte tuoj pat sustoti, nesukeldami pavojaus kitiems (187 p.). Neteisinga: sustoti nereikia, jei pareigūnas to neliepia; nepaisyti įspėjimo negalima net be garso signalo; pasitraukti ir sustoti reikia artėjant specialiajai transporto priemonei su švyturėliais IR garso signalu (12 p.).')
    },
    {
      id: 'pri-024', topic: 'priority', ref: 'KET p.179, 180',
      scene: { type: 'road', lanes: [1, 1], items: [{ type: 'busstop', x: 340, side: 'bottom' }, { type: 'sign', x: 260, s: ['busStop'], key: 'bus' }], v: [{ id: 'A', x: 140, you: true, to: 'S', n: 2 }, { id: 'B', x: 350, y: 234, kind: 'bus', signal: 'L', path: 'M350,234 C400,234 400,222 450,222 L700,222', n: 1 }], hl: ['v:B'], caption: t('In a settlement', 'Gyvenvietėje') },
      q: TRUE,
      a: [
        t('You must give way to the bus moving off', 'Privalote praleisti iš stotelės išvažiuojantį autobusą'),
        t('The bus driver must make sure he is given way', 'Autobuso vairuotojas turi įsitikinti, kad jį praleidžia'),
        t('The bus would have the same priority outside towns', 'Autobusas tokį pat pirmumą turėtų ir už gyvenvietės'),
        t('The bus must wait, as you drive on the carriageway', 'Autobusas turi laukti, nes jūs jau važiuojamojoje dalyje')
      ],
      c: [0, 1],
      why: t('Correct: in settlements drivers must give way to route vehicles moving off from a marked stop (p.179); the bus driver must still make sure he is given way before pulling out (p.180). Wrong: this priority applies only in settlements; your being on the carriageway does not cancel p.179.',
        'Teisinga: gyvenvietėje vairuotojai privalo duoti kelią maršrutiniam transportui, pradedančiam važiuoti iš pažymėtos stotelės (179 p.); autobuso vairuotojas vis tiek turi įsitikinti, kad jam duodamas kelias (180 p.). Neteisinga: ši pirmenybė galioja tik gyvenvietėse; tai, kad jau važiuojate važiuojamąja dalimi, 179 p. nepanaikina.')
    },
    {
      id: 'pri-025', topic: 'priority', ref: 'KET p.27, 102',
      scene: { type: 'road', lanes: [1, 1], items: [{ type: 'side', x: 270, y: 244, w: 70, h: 160, fill: '#5a6068' }], v: [{ id: 'A', at: [305, 330], rot: -90, you: true, signal: 'R', path: 'M305,330 L305,262 Q305,222 345,222 L700,222', n: 2 }, { id: 'B', x: 80, color: 'blue', to: 'S', n: 1 }, { id: 'C', x: 190, y: 236, kind: 'bike', to: 'S', n: 1 }, { kind: 'ped', at: [236, 257], rot: 0, walk: true, path: 'M236,257 L420,257', n: 1 }] },
      q: t('You are leaving a courtyard and turning right. To whom must you give way?', 'Išvažiuojate iš kiemo ir sukate į dešinę. Kam privalote duoti kelią?'),
      a: [
        t('Car B driving along the road', 'Keliu važiuojančiam automobiliui B'),
        t('Cyclist C riding along the road', 'Keliu važiuojančiam dviratininkui C'),
        t('The pedestrian walking across the exit', 'Pėsčiajam, einančiam per išvažiavimą'),
        t('Nobody – a right turn crosses no lane', 'Niekam – sukant į dešinę juostos nekertamos')
      ],
      c: [0, 1, 2],
      why: t('Correct: a driver entering the road from an adjacent territory gives way to all vehicles on that road, cyclists included (p.102), and to pedestrians whose path he crosses (p.27). Wrong: turning right you still merge into B’s and C’s lane and cross the pedestrian’s path.',
        'Teisinga: įvažiuodamas į kelią iš šalia esančios teritorijos vairuotojas duoda kelią visoms juo važiuojančioms transporto priemonėms, ir dviračiams (102 p.), bei pėstiesiems, kurių judėjimo kryptį kerta (27 p.). Neteisinga: sukdami į dešinę vis tiek įsiliejate į B ir C juostą ir kertate pėsčiojo kelią.')
    },
    {
      id: 'pri-026', topic: 'priority', ref: 'KET p.3.14, 177',
      scene: { type: 't', missing: 'N', signs: [{ arm: 'S', s: ['residentialEnd'] }], v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }, { kind: 'ped', at: [252, 262], rot: 0, walk: true, path: 'M252,262 L360,262', n: 1 }], hl: ['sign:S'] },
      q: t('You are leaving a residential zone. To whom must you give way?', 'Išvažiuojate iš gyvenamosios zonos. Kam privalote duoti kelią?'),
      a: [
        t('Vehicle B driving on the road', 'Keliu važiuojančiai transporto priemonei B'),
        t('The pedestrian whose path you cross', 'Pėsčiajam, kurio judėjimo kryptį kertate'),
        t('Nobody – B is on your left side', 'Niekam – B yra jūsų kairėje pusėje'),
        t('Only to vehicles from your right', 'Tik iš dešinės artėjančioms transporto priemonėms')
      ],
      c: [0, 1],
      why: t('Correct: a driver entering a road from a residential zone gives way to vehicles on that road and to pedestrians whose path he crosses (p.177); the road is main with respect to the zone exit (p.3.14). Wrong: the right-hand rule does not apply here, so B on your left still goes first.',
        'Teisinga: įvažiuodamas į kelią iš gyvenamosios zonos vairuotojas duoda kelią juo artėjančioms transporto priemonėms ir pėstiesiems, kurių judėjimo kryptį kerta (177 p.); kelias yra pagrindinis zonos išvažiavimo atžvilgiu (3.14 p.). Neteisinga: dešinės rankos taisyklė čia netaikoma, todėl ir iš kairės atvažiuojantis B važiuoja pirmas.')
    },
    {
      id: 'pri-027', topic: 'priority', ref: 'KET p.30',
      scene: { type: 'road', lanes: [1, 1], items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 360, s: ['pedCrossing'], key: 'ped' }], v: [{ id: 'A', x: 180, you: true, to: 'S', n: 2 }, { x: 400, y: 150, rot: 90, kind: 'ped', walk: true, at: [400, 150], path: 'M400,150 L400,262', n: 1 }], hl: ['zebra'] },
      q: t('A pedestrian steps onto the crossing on the far side of a road with one lane each way. Which statements are correct?', 'Pėsčiasis žengia į perėją priešingoje kelio pusėje (po vieną juostą kiekviena kryptimi). Kurie teiginiai teisingi?'),
      a: [
        t('You must slow down or stop and let him cross', 'Privalote sulėtinti ar sustoti ir jį praleisti'),
        t('Here you yield to pedestrians entering any lane', 'Čia praleidžiate žengiančius į bet kurią juostą'),
        t('You yield only once he is in your own lane', 'Praleidžiate, tik kai jis įžengs į jūsų juostą'),
        t('He must wait, as there are no traffic lights', 'Jis turi laukti, nes šviesoforo nėra')
      ],
      c: [0, 1],
      why: t('Correct: at an unregulated crossing on a road with one lane each way you must let through a pedestrian who has entered, is stepping onto or is waiting at ANY lane. Wrong: the “own lane only” rule applies on roads with more lanes; at an unregulated crossing pedestrians have priority. (KET p.30)',
        'Teisinga: nereguliuojamoje perėjoje kelyje su viena juosta kiekviena kryptimi privalote praleisti pėsčiąjį, įžengusį, žengiantį ar laukiantį prie BET KURIOS juostos. Neteisinga: „tik jūsų juosta“ galioja keliuose, kuriuose daugiau juostų; nereguliuojamoje perėjoje pirmumą turi pėstieji. (KET 30 p.)')
    },
    {
      id: 'pri-028', topic: 'priority', ref: 'KET p.31, 88',
      scene: { type: 'road', lanes: [2, 1], items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 450, s: ['pedCrossing'], key: 'ped' }], v: [{ id: 'A', x: 170, lane: 1, you: true, to: 'S', n: 2 }, { id: 'B', x: 340, lane: 0, kind: 'truck', brake: true }, { at: [400, 302], rot: -90, kind: 'ped', walk: true, path: 'M400,302 L400,140', n: 1 }] },
      q: t('The truck in the right lane has stopped in front of the crossing. What must you do?', 'Dešiniojoje juostoje prieš perėją sustojo sunkvežimis. Ką privalote daryti?'),
      a: [
        t('Stop in front of the crossing too', 'Taip pat sustoti prieš perėją'),
        t('Move on only once sure no pedestrian is there', 'Važiuoti tik įsitikinus, kad pėsčiųjų nėra'),
        t('Just slow down and pass the truck on the left', 'Tik sulėtinti ir aplenkti sunkvežimį iš kairės'),
        t('Sound the horn to warn pedestrians, then go', 'Įspėti pėsčiuosius garso signalu ir važiuoti')
      ],
      c: [0, 1],
      why: t('Correct: if a vehicle has stopped in front of a crossing, a driver going the same way must also stop and move on only when sure there is no pedestrian he could hinder (p.31). Wrong: merely slowing down is enough only when the other vehicle slowed down (not stopped); in a settlement the horn is only for preventing an accident (p.88).',
        'Teisinga: jei prieš perėją sustojo transporto priemonė, ta pačia kryptimi važiuojantis vairuotojas privalo sustoti ir vėl važiuoti tik įsitikinęs, kad perėjoje nėra pėsčiojo (31 p.). Neteisinga: tik sulėtinti užtenka, kai kita transporto priemonė sulėtino, o ne sustojo; gyvenvietėje garso signalas – tik eismo įvykiui išvengti (88 p.).')
    },
    {
      id: 'pri-029', topic: 'priority', ref: 'KET p.27',
      scene: { type: 'x', zebra: ['E'], v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { at: [366, 262], rot: -90, kind: 'ped', walk: true, path: 'M366,262 L366,130', n: 1 }], hl: ['zebra'] },
      q: t('You turn right; a pedestrian crosses the road you are turning into. Which statements are correct?', 'Sukate į dešinę; pėsčiasis eina per kelią, į kurį sukate. Kurie teiginiai teisingi?'),
      a: [
        t('You must let the pedestrian cross, then turn', 'Privalote praleisti pėsčiąjį ir tik tada sukti'),
        t('You would also yield to one waiting at the kerb', 'Praleistumėte ir prie krašto laukiantį pėsčiąjį'),
        t('You yield only where a crossing sign stands', 'Praleidžiate tik ten, kur yra perėjos ženklas'),
        t('You turn first, as he is on the far side', 'Sukate pirmas, nes jis kitoje kelio pusėje')
      ],
      c: [0, 1],
      why: t('Correct: turning at an intersection you must let through a pedestrian who has entered, is stepping onto or is waiting right at the lane of the road you turn into; on a road with one lane each way – any of its lanes. Wrong: this duty does not depend on a crossing sign; the far side of a one-lane-each-way road still counts. (KET p.27)',
        'Teisinga: sukdami sankryžoje privalote praleisti pėsčiąjį, įžengusį, žengiantį ar prieš pat juostą laukiantį kelio, į kurį sukate; kelyje su viena juosta kiekviena kryptimi – bet kurioje juostoje. Neteisinga: ši pareiga nepriklauso nuo perėjos ženklo; tolimoji juosta kelyje su viena juosta kiekviena kryptimi taip pat skaičiuojama. (KET 27 p.)')
    },
    {
      id: 'pri-030', topic: 'priority', ref: 'KET p.12, 154',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 3 }, { id: 'C', arm: 'W', to: 'S', kind: 'fire', siren: true, n: 1 }], caption: t('C: blue lights and siren on', 'C: įjungti mėlyni švyturėliai ir garso signalas') },
      q: ORDER,
      a: [O('A', 'B', 'C'), O('C', 'A', 'B'), O('A', 'C', 'B'), O('C', 'B', 'A')],
      c: 1,
      why: t('C, A, B: the fire engine uses blue lights and a siren, so everyone gives way to it first (p.12). Then normal rules: you are on the main road and go before B from the secondary road (p.154). A, B, C and A, C, B ignore p.12; C, B, A ignores the signs.',
        'C, A, B: gaisrinė važiuoja su mėlynais švyturėliais ir garso signalu, todėl visi pirmiausia praleidžia ją (12 p.). Toliau – įprastos taisyklės: jūs pagrindiniame kelyje važiuojate anksčiau nei šalutiniame kelyje esantis B (154 p.). A, B, C ir A, C, B pažeidžia 12 p.; C, B, A nepaiso ženklų.')
    },
    {
      id: 'pri-031', topic: 'priority', ref: 'KET p.35',
      scene: { type: 'road', lanes: [1, 1], town: false, v: [{ id: 'A', x: 170, you: true, to: 'S', n: 2 }, { at: [380, 150], rot: 90, kind: 'ped', cane: true, walk: true, path: 'M380,150 L380,262', n: 1 }], caption: t('Outside a settlement · no crossing nearby', 'Ne gyvenvietė · perėjos šalia nėra') },
      q: t('A person with a white cane is crossing the road away from any crossing. Which statements are correct?', 'Žmogus su balta lazdele eina per kelią ne perėjoje. Kurie teiginiai teisingi?'),
      a: [
        t('You must let him cross although it is not a crossing', 'Privalote jį praleisti, nors čia ne perėja'),
        t('You must also yield to a wheelchair user crossing', 'Taip pat praleidžiate per kelią važiuojantį vežimėliu'),
        t('This duty applies only inside settlements', 'Ši pareiga galioja tik gyvenvietėse'),
        t('A short horn signal warning him is enough', 'Pakanka jį įspėti trumpu garso signalu')
      ],
      c: [0, 1],
      why: t('Correct: everywhere, even away from crossings, a driver must let through a visually impaired person signalling with a white cane or a disabled person crossing in a wheelchair (p.35). Wrong: “everywhere” includes roads outside settlements; warning with the horn does not replace giving way.',
        'Teisinga: visur, net ir ne perėjoje, vairuotojas privalo praleisti asmenį su regos negalia, signalizuojantį balta lazdele, ar asmenį, važiuojantį per kelią vežimėliu (35 p.). Neteisinga: „visur“ apima ir kelius ne gyvenvietėse; įspėjimas garso signalu kelio davimo nepakeičia.')
    },
    {
      id: 'pri-032', topic: 'priority', ref: 'KET p.150.1, 170',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400 }, { type: 'sign', x: 330, s: ['railCross'], key: 'rail', size: 40 }, { type: 'dim', x1: 330, x2: 384, y: 200, text: '? m' }], v: [{ id: 'A', x: 307, you: true }] },
      explainScene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400 }, { type: 'sign', x: 330, s: ['railCross'], key: 'rail', size: 40 }, { type: 'dim', x1: 330, x2: 384, y: 200, text: '≥ 10 m' }], v: [{ id: 'A', x: 307, you: true }] },
      q: t('No stop line, STOP sign, light or barrier here. Where do you stop when a train approaches?', 'Čia nėra „Stop“ linijos, ženklo „Stop“, šviesoforo ar užtvaro. Kur sustojate artėjant traukiniui?'),
      a: [
        t('No closer than 10 m to the first rail', 'Ne arčiau kaip 10 m nuo pirmojo bėgio'),
        t('No closer than 50 m to the crossing', 'Ne arčiau kaip 50 m nuo pervažos'),
        t('No closer than 5 m to the first rail', 'Ne arčiau kaip 5 m nuo pirmojo bėgio'),
        t('No closer than 100 m to the crossing', 'Ne arčiau kaip 100 m nuo pervažos')
      ],
      c: 0,
      why: t('10 m is correct: without a stop line, sign, light or barrier you stop no closer than 10 m to the first rail (p.170). 50 m is the zone where stopping and parking are forbidden (p.150.1); 100 m is the no-overtaking zone before crossings; 5 m is the distance from pedestrian crossings.',
        'Teisinga 10 m: kai nėra „Stop“ linijos, ženklo, šviesoforo ar užtvaro, sustojama ne arčiau kaip 10 m nuo pirmojo bėgio (170 p.). 50 m – zona, kurioje draudžiama sustoti ir stovėti (150.1 p.); 100 m – draudimo lenkti zona prieš pervažą; 5 m – atstumas nuo pėsčiųjų perėjų.')
    },
    {
      id: 'pri-033', topic: 'priority', ref: 'KET p.170, 173.3',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400, barrier: 'down', lights: 'flash' }], v: [{ id: 'A', x: 230, you: true }] },
      q: t('The barrier is down, but no train is visible. Which actions are forbidden?', 'Užtvaras nuleistas, bet traukinio nesimato. Kurie veiksmai draudžiami?'),
      a: [
        t('Driving round the barrier', 'Apvažiuoti užtvarą'),
        t('Lifting the barrier yourself', 'Savavališkai pakelti užtvarą'),
        t('Entering the crossing now', 'Įvažiuoti į pervažą dabar'),
        t('Stopping before the barrier', 'Sustoti prieš užtvarą')
      ],
      c: [0, 1, 2],
      why: t('Forbidden: entering the crossing while the barrier is down or lowering, lifting it yourself or driving round it (p.173.3). Stopping before the barrier is not forbidden – it is exactly what you must do (p.170).',
        'Draudžiama: įvažiuoti į pervažą, kai užtvaras nuleistas ar leidžiasi, savavališkai jį pakelti ar apvažiuoti (173.3 p.). Sustoti prieš užtvarą nedraudžiama – būtent tai ir privalote padaryti (170 p.).')
    },
    {
      id: 'pri-034', topic: 'priority', ref: 'KET p.140.2, 173.2',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 430, lights: 'flash', train: 'moving' }], v: [{ id: 'A', x: 140, you: true, to: 'ov', ovLen: 80 }, { id: 'B', x: 300, color: 'green', brake: true }] },
      q: t('Vehicle B has stopped before the crossing to let a train pass. Which statements are correct?', 'B sustojo prieš pervažą praleisti traukinio. Kurie teiginiai teisingi?'),
      a: [
        t('Driving round B waiting at the crossing is banned', 'Apvažiuoti prieš pervažą stovintį B draudžiama'),
        t('You must stop behind B and wait for the train', 'Privalote sustoti už B ir palaukti traukinio'),
        t('You may pass B if the oncoming lane is free', 'Apvažiuoti B galima, jei priešinga juosta laisva'),
        t('You may pass B if the train is still far away', 'Apvažiuoti B galima, jei traukinys dar toli')
      ],
      c: [0, 1],
      why: t('Correct: it is forbidden to drive round vehicles that stopped before a crossing to let a train pass (p.173.2) – you wait behind B. Wrong: neither a free oncoming lane nor a distant train lifts this ban; overtaking is also banned within 100 m of crossings (p.140.2).',
        'Teisinga: draudžiama apvažiuoti transporto priemones, sustojusias prieš pervažą praleisti traukinio (173.2 p.) – laukiate už B. Neteisinga: nei laisva priešpriešinė juosta, nei toli esantis traukinys šio draudimo nepanaikina; be to, lenkti draudžiama likus 100 m iki pervažos (140.2 p.).')
    },
    {
      id: 'pri-035', topic: 'priority', ref: 'KET p.140.2',
      scene: { type: 'road', lanes: [1, 1], items: [{ type: 'sign', x: 450, s: ['w_rail_barrier'], key: 'rail', size: 40 }, { type: 'text', x: 470, y: 120, text: '≈ 80 m', w: 80 }], v: [{ id: 'A', x: 120, you: true, to: 'ov' }, { id: 'B', x: 250, kind: 'truck' }], hl: ['sign:rail'] },
      q: t('A level crossing is about 80 m ahead. May you overtake the slow truck?', 'Maždaug už 80 m – geležinkelio pervaža. Ar galite lenkti lėtai važiuojantį sunkvežimį?'),
      a: [
        t('No – overtaking is banned within 100 m of it', 'Ne – likus 100 m iki pervažos lenkti draudžiama'),
        t('Yes – overtaking is banned only within 50 m', 'Taip – lenkti draudžiama tik likus 50 m'),
        t('Yes – the crossing has a barrier, so it is safe', 'Taip – pervaža su užtvaru, todėl saugu'),
        t('Yes – if you finish before the warning sign', 'Taip – jei baigsite iki įspėjamojo ženklo')
      ],
      c: 0,
      why: t('No: overtaking is forbidden on level crossings and within 100 m before them (p.140.2), and 80 m is inside that zone. 50 m is the no-stopping distance, not the overtaking one; a barrier changes nothing; the ban is measured from the crossing, not the sign.',
        'Ne: lenkti draudžiama pervažose ir likus 100 m iki jų (140.2 p.), o 80 m – šioje zonoje. 50 m – draudimo sustoti atstumas, ne lenkimo; užtvaras nieko nekeičia; draudimas skaičiuojamas nuo pervažos, o ne nuo ženklo.')
    },
    {
      id: 'pri-036', topic: 'priority', ref: 'KET p.171',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 360, lights: 'flash' }], v: [{ id: 'A', x: 360, you: true, hazard: true }] },
      q: t('Your vehicle has stalled on the level crossing. What must you do?', 'Jūsų transporto priemonė sustojo pervažoje ir neužsiveda. Ką privalote daryti?'),
      a: [
        t('Get the passengers out immediately', 'Nedelsdami išlaipinti keleivius'),
        t('Try every way to move the car off', 'Visais būdais bandyti patraukti automobilį'),
        t('If that fails, signal the train driver', 'Nepavykus – duoti signalus mašinistui'),
        t('Keep everyone inside and call for help', 'Laikyti visus viduje ir kviesti pagalbą')
      ],
      c: [0, 1, 2],
      why: t('Correct: get the passengers out at once, take every step to clear the crossing, and if you cannot, signal the train driver – circle your arm, by day with a bright object, at night with a torch or lantern. Wrong: staying inside a car on the rails is the most dangerous choice. (KET p.171)',
        'Teisinga: nedelsiant išlaipinti keleivius, imtis visų veiksmų pervažai atlaisvinti, o nepavykus – duoti signalus mašinistui, sukant ranka ratu: šviesiuoju paros metu – su ryškiaspalviu daiktu, tamsiuoju – su fakelu ar žibintu. Neteisinga: likti automobilyje ant bėgių – pavojingiausias pasirinkimas. (KET 171 p.)')
    },
    {
      id: 'pri-037', topic: 'priority', ref: 'KET p.154, 155',
      scene: { type: 'x', signs: S4(['E', 'W'], [['S', 'giveway'], ['N', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'R', you: true, kind: 'quad', signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 1 }], hl: ['sign:S'] },
      q: t('You turn right from the secondary road; B drives straight on the main road. Which statements are correct?', 'Iš šalutinio kelio sukate į dešinę; B pagrindiniu keliu važiuoja tiesiai. Kurie teiginiai teisingi?'),
      a: [
        t('You must let B pass before turning', 'Privalote praleisti B ir tik tada sukti'),
        t('Your paths cross, as you enter B’s lane', 'Trajektorijos kertasi – įvažiuojate į B juostą'),
        t('You may turn with B – a right turn crosses no one', 'Galite sukti kartu su B – į dešinę nieko nekertate'),
        t('B yields to you – you are on its right', 'B jums duoda kelią – esate jo dešinėje')
      ],
      c: [0, 1],
      why: t('Correct: turning right you enter the very lane B drives in, so the paths cross, and from the secondary road you give way to main-road traffic (p.154). Wrong: a right turn into an occupied lane does conflict; the right-hand rule (p.155) applies only between equal roads.',
        'Teisinga: sukdami į dešinę įvažiuojate į tą pačią juostą, kuria važiuoja B, todėl trajektorijos kertasi, o iš šalutinio kelio duodate kelią pagrindiniu keliu važiuojantiems (154 p.). Neteisinga: posūkis į užimtą juostą sukelia konfliktą; dešinės rankos taisyklė (155 p.) taikoma tik lygiareikšmiams keliams.')
    },
    {
      id: 'pri-038', topic: 'priority', ref: 'KET p.155, 157',
      scene: { type: 'x', v: [{ id: 'A', arm: 'W', to: 'L', you: true, kind: 'quad', signal: 'L', n: 2 }, { id: 'B', arm: 'S', to: 'S', color: 'green', n: 1 }], hl: ['v:B'], caption: t('No signs, no traffic lights', 'Nėra nei ženklų, nei šviesoforų') },
      q: t('Who goes first?', 'Kas važiuoja pirmas?'),
      a: [
        t('You – B must yield to a left-turner', 'Jūs – B turi praleisti sukantį į kairę'),
        t('B – it comes from your right', 'B – jis artėja iš jūsų dešinės'),
        t('You – B is the oncoming vehicle', 'Jūs – B yra priešpriešinė transporto priemonė'),
        t('B – a straight-on driver goes first', 'B – važiuojantis tiesiai visada pirmas')
      ],
      c: 1,
      why: t('B is correct: at an equal intersection you yield to the right when paths cross; you both head into the same road, and B is on your right (p.155). Wrong: nobody must yield to a left-turner; B is not oncoming – it approaches from your right; going straight on is not itself a reason for priority.',
        'Teisinga B: lygiareikšmių kelių sankryžoje duodate kelią iš dešinės, kai trajektorijos kertasi; abu važiuojate į tą patį kelią, o B yra jūsų dešinėje (155 p.). Neteisinga: sukančio į kairę niekas praleisti neprivalo; B atvažiuoja ne priešpriešiais, o iš dešinės; važiavimas tiesiai pats savaime pirmumo nesuteikia.')
    },
    {
      id: 'pri-039', topic: 'priority', ref: 'KET p.154, 155',
      scene: { type: 'x', signs: S4(['S', 'N'], [['E', 'giveway'], ['W', 'giveway']]), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }], hl: ['sign:S'] },
      q: t('You are on the main road; B approaches from your right. Which statements are correct?', 'Važiuojate pagrindiniu keliu, B artėja iš dešinės. Kurie teiginiai teisingi?'),
      a: [
        t('You go first; B waits at its sign', 'Važiuojate pirmas, B laukia prie ženklo'),
        t('The right-hand rule does not apply here', 'Dešinės rankos taisyklė čia netaikoma'),
        t('B goes first, as it is on your right', 'B važiuoja pirmas, nes jis dešinėje'),
        t('Whoever arrived first goes first', 'Pirmas važiuoja tas, kas pirmas atvyko')
      ],
      c: [0, 1],
      why: t('Correct: B faces a Give way sign and must yield to you on the main road (p.154); the right-hand rule is only for equal roads (p.155). Wrong: B being on your right does not matter here; the order of arrival is not a KET criterion.',
        'Teisinga: B kelyje – ženklas „Duoti kelią“, todėl jis praleidžia jus, važiuojantį pagrindiniu keliu (154 p.); dešinės rankos taisyklė – tik lygiareikšmiams keliams (155 p.). Neteisinga: tai, kad B dešinėje, čia nesvarbu; atvykimo eilė nėra KET kriterijus.')
    },
    {
      id: 'pri-040', topic: 'priority', ref: 'KET p.158',
      scene: { type: 'x', zebra: ['E'], v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', kind: 'quad', n: 2 }, { at: [366, 266], rot: -90, kind: 'bike', path: 'M366,266 L366,120', n: 1 }] },
      q: t('You turn right; a cyclist is crossing the road you turn into. Which statements are correct?', 'Sukate į dešinę; dviratininkas kerta kelią, į kurį sukate. Kurie teiginiai teisingi?'),
      a: [
        t('You must let the cyclist cross first', 'Privalote pirmiausia praleisti dviratininką'),
        t('On a road with one lane each way, any lane counts', 'Kelyje su viena juosta kiekviena kryptimi – bet kuri juosta'),
        t('Cyclists must yield to motor vehicles', 'Dviratininkai praleidžia motorines transporto priemones'),
        t('You yield only to a cyclist on a cycle crossing', 'Praleidžiate tik dviračių pervaža važiuojantį')
      ],
      c: [0, 1],
      why: t('Correct: turning at an intersection you give way to road users (cyclists and others) crossing the lanes of the road you turn into; if that road has one lane each way – crossing any of its lanes. Wrong: no rule makes cyclists yield to motor vehicles here; the duty does not depend on a marked cycle crossing. (KET p.158)',
        'Teisinga: sukdamas sankryžoje vairuotojas duoda kelią eismo dalyviams (dviratininkams ir kitiems), kertantiems kelio, į kurį suka, juostas; jei tas kelias su viena juosta kiekviena kryptimi – kertantiems bet kurią juostą. Neteisinga: taisyklės, kad dviratininkas čia praleidžia motorines transporto priemones, nėra; pareiga nepriklauso nuo dviračių pervažos. (KET 158 p.)')
    },

    /* ---------- new hard questions ---------- */
    {
      id: 'pri-101', topic: 'priority', ref: 'KET p.27, 30, 155, 156, 157',
      scene: {
        type: 'x', zebra: ['W'],
        signs: [{ arm: 'S', s: ['main'] }, { arm: 'W', s: ['main'] }, { arm: 'N', s: ['giveway'] }, { arm: 'E', s: ['giveway'] }],
        v: [
          { id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 },
          { id: 'B', arm: 'W', to: 'S', color: 'green', d: 120, n: 3 },
          { kind: 'ped', at: [234, 140], rot: 90, walk: true, path: 'M234,140 L234,262', n: 1 }
        ],
        caption: t('The main road turns: south ↔ west', 'Pagrindinis kelias suka: pietūs ↔ vakarai')
      },
      q: t('You follow the main road as it turns left. Which statements are correct?', 'Važiuojate pagrindiniu keliu, kuris suka į kairę. Kurie teiginiai teisingi?'),
      a: [
        t('B must give way to you – you are on its right', 'B privalo jus praleisti – esate jo dešinėje'),
        t('You must let the pedestrian finish crossing', 'Privalote leisti pėsčiajam pereiti kelią'),
        t('You give way to B, as you are turning left', 'Praleidžiate B, nes sukate į kairę'),
        t('The pedestrian waits – you are on the main road', 'Pėsčiasis laukia – jūs pagrindiniame kelyje')
      ],
      c: [0, 1],
      why: t('Correct: when the main road turns, drivers on it apply equal-road rules to each other (p.156); your paths cross and you are on B’s right, so B yields (p.155). Turning, you must let through pedestrians crossing the road you turn into (p.27, 30). Wrong: the left-turn rule (p.157) concerns only oncoming traffic, and B is not oncoming; being on the main road gives no priority over pedestrians.',
        'Teisinga: kai pagrindinis kelias suka, juo važiuojantys tarpusavyje taiko lygiareikšmių kelių taisykles (156 p.); jūsų trajektorijos kertasi, o jūs esate B dešinėje, todėl B duoda kelią (155 p.). Sukdami privalote praleisti pėsčiuosius, einančius per kelią, į kurį sukate (27, 30 p.). Neteisinga: sukimo į kairę taisyklė (157 p.) taikoma tik priešpriešiniam eismui, o B važiuoja ne priešpriešiais; pagrindinis kelias pirmumo prieš pėsčiuosius nesuteikia.')
    },
    {
      id: 'pri-102', topic: 'priority', ref: 'KET p.27, 103',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'side', x: 372, y: 0, w: 72, h: 154, fill: '#5a6068' }, { type: 'text', x: 408, y: 40, w: 110, text: 'Kiemas / Yard' }],
        v: [
          { id: 'A', x: 230, you: true, signal: 'L', to: 'turnL', turnX: 398, n: 3 },
          { id: 'B', x: 560, dir: 'W', color: 'green', to: 'S', n: 1 },
          { kind: 'ped', at: [330, 143], rot: 0, walk: true, path: 'M330,143 L480,143', n: 2 }
        ]
      },
      q: t('You turn left off the road into a courtyard. To whom must you give way?', 'Iš kelio sukate į kairę į kiemą. Kam privalote duoti kelią?'),
      a: [
        t('Vehicle B coming towards you', 'Priešpriešiais važiuojančiam B'),
        t('The pedestrian on the pavement', 'Šaligatviu einančiam pėsčiajam'),
        t('Nobody – a yard is not a junction', 'Niekam – kiemas nėra sankryža'),
        t('Only B; the pedestrian must wait', 'Tik B; pėsčiasis turi palaukti')
      ],
      c: [0, 1],
      why: t('Correct: leaving the road a driver gives way to vehicles travelling on it (p.103), so oncoming B goes first; leaving the road into an adjacent territory you also let through pedestrians whose path you cross (p.27). Wrong: these duties apply exactly because you leave the road – a junction is not needed; the pedestrian has priority over you here.',
        'Teisinga: išvažiuodamas iš kelio vairuotojas duoda kelią juo važiuojančioms transporto priemonėms (103 p.), todėl priešpriešiais važiuojantis B pirmas; išvažiuodami į šalia kelio esančią teritoriją taip pat praleidžiate pėsčiuosius, kurių judėjimo kryptį kertate (27 p.). Neteisinga: šios pareigos galioja būtent išvažiuojant iš kelio – sankryžos nereikia; pėsčiasis čia turi pirmumą prieš jus.')
    },
    {
      id: 'pri-103', topic: 'priority', ref: 'KET p.3.14, 154, 156, 157',
      scene: {
        type: 'x', gravel: ['S', 'N'],
        v: [
          { id: 'A', arm: 'S', to: 'S', you: true, kind: 'quad', n: 2 },
          { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 },
          { id: 'C', arm: 'N', to: 'L', signal: 'L', color: 'blue', n: 3 },
          { id: 'D', arm: 'E', to: 'R', signal: 'R', color: 'grey', n: 1 }
        ],
        caption: t('No signs · north–south: gravel · east–west: asphalt', 'Ženklų nėra · šiaurė–pietūs: žvyras · rytai–vakarai: asfaltas')
      },
      q: YIELD,
      a: [V('B'), V('C'), V('D')],
      c: [0, 2],
      why: t('B and D – yes: they drive on asphalt, which is the main road with respect to gravel (p.3.14), so you yield to B (it crosses your path, even from the left) and to D (it turns right into the lane you are heading for) (p.154). C – no: you and C are both on gravel, i.e. equal; C turns left and must give way to you, the oncoming vehicle going straight (p.156, 157).',
        'B ir D – taip: jie važiuoja asfaltu, kuris yra pagrindinis žvyrkelio atžvilgiu (3.14 p.), todėl praleidžiate B (jis kerta jūsų kelią, nors ir iš kairės) ir D (jis suka į dešinę į juostą, į kurią važiuojate jūs) (154 p.). C – ne: jūs ir C abu žvyrkelyje, t. y. lygiaverčiai; C suka į kairę ir privalo praleisti jus – priešpriešiais tiesiai važiuojantį (156, 157 p.).')
    },
    {
      id: 'pri-104', topic: 'priority', ref: 'KET p.154, 157',
      scene: {
        type: 'x',
        signs: S4(['E', 'W'], [['S', 'giveway'], ['N', 'giveway']]),
        v: [
          { id: 'A', arm: 'W', to: 'L', you: true, signal: 'L', n: 2 },
          { id: 'B', arm: 'E', to: 'S', color: 'green', n: 1 },
          { id: 'C', arm: 'S', to: 'S', color: 'blue', n: 3 },
          { id: 'D', arm: 'N', to: 'S', color: 'grey', n: 3 }
        ]
      },
      q: t('You are on the main road and turn left. Which drivers must give way to you?', 'Važiuojate pagrindiniu keliu ir sukate į kairę. Kurie vairuotojai privalo jums duoti kelią?'),
      a: [t('Driver B', 'B vairuotojas'), t('Driver C', 'C vairuotojas'), t('Driver D', 'D vairuotojas')],
      c: [1, 2],
      why: t('C and D – yes: they are on secondary roads and your turn crosses both their paths – D’s lane, and the lane C is heading for (p.154). B – no: B is on the main road too and comes towards you; turning left you must give way to oncoming B going straight (p.157). So B goes first, then you, then C and D (they do not cross each other).',
        'C ir D – taip: jie šalutiniuose keliuose, o jūsų posūkis kerta jų trajektorijas (154 p.). B – ne: B taip pat pagrindiniame kelyje ir važiuoja priešpriešiais; sukdami į kairę privalote praleisti tiesiai važiuojantį B (157 p.). Todėl pirmas B, tada jūs, tada C ir D (jų trajektorijos nesikerta).')
    },
    {
      id: 'pri-105', topic: 'priority', ref: 'KET p.175, 176',
      scene: {
        type: 'road', lanes: [1, 1],
        items: [{ type: 'sign', x: 110, s: ['residential'], key: 'res' }],
        v: [{ id: 'A', x: 190, you: true, to: 'S' }, { kind: 'ped', at: [400, 186], rot: 180, walk: true }, { kind: 'ped', at: [420, 206], rot: 180, walk: true, color: 'green' }],
        hl: ['sign:res']
      },
      q: t('You drive into this zone. Which statements are correct?', 'Įvažiuojate į šią zoną. Kurie teiginiai teisingi?'),
      a: [
        t('Pedestrians may walk on the whole carriageway here', 'Pėstieji čia gali eiti visa važiuojamąja dalimi'),
        t('You may drive no faster than 20 km/h', 'Galite važiuoti ne greičiau kaip 20 km/h'),
        t('Overtaking is allowed if no pedestrians are near', 'Lenkti leidžiama, jei pėsčiųjų šalia nėra'),
        t('You may drive no faster than 30 km/h', 'Galite važiuoti ne greičiau kaip 30 km/h')
      ],
      c: [0, 1],
      why: t('Correct: in a residential zone pedestrians may use the whole carriageway and have priority over vehicles (though they must not obstruct traffic) (p.175); the speed limit is 20 km/h (p.176.1). Wrong: overtaking in a residential zone is forbidden in all cases (p.176.4); 30 km/h is the limit in a cycle street, not in a residential zone.',
        'Teisinga: gyvenamojoje zonoje pėstieji gali eiti visa važiuojamąja dalimi ir turi pirmumo teisę prieš transporto priemones (tik neturi trukdyti eismui) (175 p.); greitis – ne didesnis kaip 20 km/h (176.1 p.). Neteisinga: lenkti gyvenamojoje zonoje draudžiama visada (176.4 p.); 30 km/h – dviračių gatvės, o ne gyvenamosios zonos apribojimas.')
    },
    {
      id: 'pri-106', topic: 'priority', ref: 'KET p.12, 154',
      scene: {
        type: 'x',
        signs: S4(['S', 'N'], [['W', 'giveway'], ['E', 'giveway']]),
        v: [
          { id: 'A', arm: 'S', to: 'S', you: true, n: 2 },
          { id: 'B', arm: 'W', to: 'S', kind: 'police', siren: true, n: 1 },
          { id: 'C', arm: 'W', d: 175, to: 'S', kind: 'bus', color: 'white', n: 1 },
          { id: 'D', arm: 'E', to: 'S', color: 'green', n: 3 }
        ],
        caption: t('Police car B (lights and siren) escorts bus C', 'Policijos automobilis B (švyturėliai ir garso signalas) lydi autobusą C')
      },
      q: YIELD,
      a: [V('B'), V('C'), V('D')],
      c: [0, 1],
      why: t('B and C – yes: everyone must immediately give way to a special vehicle with blue lights and a siren AND to the vehicles it escorts (p.12), even though they come from a road with a Give way sign. D – no: D has a Give way sign and no special signals, so D yields to you on the main road (p.154).',
        'B ir C – taip: visi privalo nedelsdami duoti kelią specialiajai transporto priemonei su mėlynais švyturėliais ir garso signalu IR jos lydimoms transporto priemonėms (12 p.), nors jos atvažiuoja keliu su ženklu „Duoti kelią“. D – ne: D kelyje ženklas „Duoti kelią“, specialiųjų signalų jis neturi, todėl praleidžia jus, važiuojantį pagrindiniu keliu (154 p.).')
    },
    {
      id: 'pri-107', topic: 'priority', ref: 'KET p.155, 157',
      scene: {
        type: 'x',
        v: [
          { id: 'A', arm: 'S', to: 'U', you: true, signal: 'L', n: 2 },
          { id: 'B', arm: 'N', to: 'R', signal: 'R', color: 'green', n: 1 },
          { id: 'C', arm: 'W', to: 'S', color: 'blue', n: 3 }
        ],
        caption: t('No signs, no traffic lights · you make a U-turn', 'Nėra ženklų ir šviesoforų · jūs apsisukate')
      },
      q: TRUE,
      a: [
        t('You must let oncoming B turn first', 'Privalote pirmiau praleisti priešpriešinį B'),
        t('C must give way to you – you are on its right', 'C privalo jus praleisti – esate jo dešinėje'),
        t('You go before B, as B is only turning right', 'Važiuojate prieš B, nes B tik suka į dešinę'),
        t('C goes first, as it is driving straight on', 'C važiuoja pirmas, nes važiuoja tiesiai')
      ],
      c: [0, 1],
      why: t('Correct: a driver making a U-turn, like one turning left, gives way to oncoming vehicles going straight or turning right (p.157), so B goes first; C comes from your left and its path crosses yours, so C yields to you (p.155). Wrong: B’s right turn does not lose priority to a U-turn; going straight gives C no priority over a vehicle on its right.',
        'Teisinga: apsisukantis vairuotojas, kaip ir sukantis į kairę, duoda kelią priešpriešiais tiesiai ar į dešinę važiuojantiems (157 p.), todėl B pirmas; C atvažiuoja iš jūsų kairės ir jo trajektorija kertasi su jūsų, todėl C praleidžia jus (155 p.). Neteisinga: B, sukdamas į dešinę, pirmumo prieš apsisukantį nepraranda; važiavimas tiesiai C pirmumo prieš dešinėje esantį nesuteikia.')
    }
  ]);
})();