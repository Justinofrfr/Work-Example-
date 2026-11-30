(() => {
  const t = (en, lt) => ({ en, lt });
  const allLights = (state, extra = {}) => ['S', 'W', 'N', 'E'].map((arm) => Object.assign({ arm, state }, extra[arm] || {}));
  const CTRL_Q = t('What may you do at this signal of the traffic controller?', 'Ką galite daryti esant tokiam reguliuotojo signalui?');

  KET.addQuestions([
    {
      id: 'lig-001', topic: 'lights', ref: 'KET p.73.8',
      scene: { type: 'view', light: { state: 'redyellow', t: 0.25 }, objects: [{ t: 0.3, color: 'green', brake: true }] },
      q: t('Red and yellow are lit together. What does it mean?', 'Kartu dega raudonas ir geltonas signalai. Ką tai reiškia?'),
      a: [t('You may start moving', 'Galite pradėti važiuoti'), t('Stay stopped – green will come on soon', 'Važiuoti draudžiama – netrukus užsidegs žalias'), t('The lights are faulty, follow the signs', 'Šviesoforas sugedęs, vadovaujatės ženklais')],
      c: 1,
      why: t('Red plus yellow still forbids moving; it only tells you that the green signal is about to come on. Move off only on green.',
        'Raudonas kartu su geltonu vis dar draudžia važiuoti – jis tik praneša, kad netrukus įsijungs žalias. Pajudėkite tik užsidegus žaliam.')
    },
    {
      id: 'lig-002', topic: 'lights', ref: 'KET p.73.9, 167',
      scene: { type: 'x', lights: allLights('flash'), signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'N', s: ['giveway'] }, { arm: 'E', s: ['main'] }, { arm: 'W', s: ['main'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 1 }], hl: ['sign:S'] },
      q: t('All the lights flash yellow. Who goes first?', 'Visi šviesoforai mirksi geltonai. Kas važiuoja pirmas?'),
      a: [t('You (A) – B is on your left', 'Jūs (A), nes B yra kairėje'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('Flashing yellow means the intersection is unregulated – you follow the priority signs. You have a Give way sign and B is on the main road, so B goes first.',
        'Mirksintis geltonas reiškia, kad sankryža nereguliuojama – vadovaujamasi pirmumo ženklais. Jums galioja ženklas „Duoti kelią“, o B važiuoja pagrindiniu keliu, todėl jis pirmas.')
    },
    {
      id: 'lig-003', topic: 'lights', ref: 'KET p.166',
      scene: { type: 'view', light: { state: 'yellow', t: 0.55 } },
      q: t('The light changes to yellow when you are so close that you could stop only by braking hard. What may you do?', 'Užsidega geltonas, kai esate taip arti, kad sustoti galėtumėte tik staigiai stabdydami. Ką galite daryti?'),
      a: [t('You must brake hard and stop', 'Privalote staigiai stabdyti ir sustoti'), t('You may continue through the intersection', 'Galite važiuoti toliau'), t('You must reverse behind the stop line', 'Privalote atbuline eiga grįžti už „Stop“ linijos')],
      c: 1,
      why: t('Yellow normally means stop, but a driver who could stop only by sudden (emergency) braking may continue. Hard braking could cause a rear-end collision.',
        'Geltonas signalas paprastai draudžia važiuoti, tačiau vairuotojas, galintis sustoti tik staigiai stabdydamas, gali važiuoti toliau. Staigus stabdymas galėtų sukelti susidūrimą iš galo.')
    },
    {
      id: 'lig-004', topic: 'lights', ref: 'KET p.73, 166',
      scene: { type: 'light', lights: [{ state: 'yellow' }] },
      q: t('You are still far from the intersection when the steady yellow light comes on. What must you do?', 'Esate dar toli nuo sankryžos, kai užsidega nemirksintis geltonas signalas. Ką privalote daryti?'),
      a: [t('Stop before the stop line or the light', 'Sustoti prieš „Stop“ liniją ar šviesoforą'), t('Speed up to get through', 'Padidinti greitį ir spėti pravažiuoti'), t('Continue – yellow means the same as green', 'Važiuoti – geltonas reiškia tą patį, ką žalias')],
      c: 0,
      why: t('A steady yellow forbids entering the intersection. Only drivers who are too close to stop without hard braking may continue – which is not your case.',
        'Nemirksintis geltonas draudžia įvažiuoti į sankryžą. Važiuoti toliau gali tik tie, kurie galėtų sustoti tik staigiai stabdydami, – jūsų atvejis ne toks.')
    },
    {
      id: 'lig-005', topic: 'lights', ref: 'KET p.73.3',
      scene: { type: 'light', lights: [{ state: 'greenflash' }] },
      q: t('What does a flashing green light mean?', 'Ką reiškia mirksintis žalias signalas?'),
      a: [t('You may go, but the green phase is about to end', 'Važiuoti galima, bet žalio signalo laikas baigiasi'), t('Stop immediately', 'Nedelsiant sustoti'), t('The intersection is unregulated', 'Sankryža nereguliuojama')],
      c: 0,
      why: t('Flashing green still permits movement but warns that the green time is ending and a yellow will follow. Be ready to stop.',
        'Mirksintis žalias leidžia važiuoti, bet įspėja, kad žalio signalo laikas baigiasi ir netrukus užsidegs geltonas. Būkite pasirengę sustoti.')
    },
    {
      id: 'lig-006', topic: 'lights', ref: 'KET p.76',
      scene: { type: 'x', lights: allLights('red', { S: { plate: 'greenArrow' }, W: { state: 'green' }, E: { state: 'green' } }), v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 1 }], hl: ['light:S'] },
      q: t('Your light is red with a green-arrow plate next to it. You want to turn right. What must you do?', 'Jums dega raudonas, šalia – lentelė su žalia rodykle. Norite sukti į dešinę. Ką privalote daryti?'),
      a: [t('Turn right without stopping – the plate allows it', 'Sukti nesustojus – lentelė tai leidžia'), t('Stop at the stop line first, then turn only if you do not hinder B or anyone else', 'Pirmiausia sustoti prie „Stop“ linijos ir sukti tik netrukdant B ir kitiems'), t('Wait for green – the plate is only for buses', 'Laukti žalio – lentelė skirta tik autobusams')],
      c: 1,
      why: t('The green-arrow plate allows a right turn on red only after a full stop at the stop line, and only if you do not hinder vehicles or pedestrians moving on their green. Here B has green, so you stop and let B pass first.',
        'Lentelė su žalia rodykle leidžia sukti į dešinę degant raudonam tik visiškai sustojus prie „Stop“ linijos ir netrukdant kitomis kryptimis važiuojančioms transporto priemonėms ar pėstiesiems. Transporto priemonei B dega žalias, todėl sustojate ir praleidžiate jį.')
    },
    {
      id: 'lig-007', topic: 'lights', ref: 'KET p.73.2, 163',
      scene: { type: 'x', lights: allLights('red', { S: { arrow: 'R' }, W: { state: 'green' }, E: { state: 'green' } }), v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }], hl: ['light:S'] },
      q: t('The green arrow in the additional section is on, while the main light is red. May you turn right?', 'Dega žalia papildomos sekcijos rodyklė, o pagrindinis signalas – raudonas. Ar galite sukti į dešinę?'),
      a: [t('No, red forbids any movement', 'Ne, raudonas draudžia bet kokį judėjimą'), t('Yes, giving way to vehicles moving on green from other directions', 'Taip, duodami kelią iš kitų krypčių pagal žalią signalą važiuojantiems'), t('Yes, and you have priority over everyone', 'Taip, ir turite pirmumą prieš visus')],
      c: 1,
      why: t('You may move in the direction of the lit arrow, but when the arrow is on together with red, you must give way to everyone moving on green from other directions – here B.',
        'Galite važiuoti rodyklės kryptimi, tačiau kai ji dega kartu su raudonu, privalote duoti kelią visiems, iš kitų krypčių važiuojantiems pagal žalią signalą, – šiuo atveju B.')
    },
    {
      id: 'lig-008', topic: 'lights', ref: 'KET p.73',
      scene: { type: 'light', lights: [{ state: 'red', arrowOff: 'R' }] },
      q: t('The main light is red and the green arrow section is switched off. You want to turn right. What do you do?', 'Pagrindinis signalas raudonas, papildoma sekcija su rodykle nedega. Norite sukti į dešinę. Ką darote?'),
      a: [t('Turn right carefully', 'Atsargiai sukate į dešinę'), t('Wait – a switched-off arrow allows nothing', 'Laukiate – nedeganti rodyklė nieko neleidžia')],
      c: 1,
      why: t('An arrow section that is not lit gives no permission. With red, you may not turn until the arrow or the green light comes on.',
        'Nedeganti papildoma sekcija nieko neleidžia. Degant raudonam negalite sukti, kol neužsidegs rodyklė ar žalias signalas.')
    },
    {
      id: 'lig-009', topic: 'lights', ref: 'KET p.165',
      scene: { type: 'view', light: { state: 'red', t: 0.3 } },
      q: t('There is no stop line at this traffic light. Where must you stop on red?', 'Prie šio šviesoforo nėra „Stop“ linijos. Kur privalote sustoti degant raudonam?'),
      a: [t('Before the traffic light (or before the crossing road / pedestrian crossing)', 'Prieš šviesoforą, kertamą važiuojamąją dalį ar pėsčiųjų perėją'), t('Anywhere inside the intersection', 'Bet kur sankryžoje'), t('Right under the traffic light, past the crossing', 'Po pat šviesoforu, už perėjos')],
      c: 0,
      why: t('Without a stop line you stop before the traffic light; at an intersection – before the crossing carriageway, and never on a pedestrian crossing.',
        'Kai „Stop“ linijos nėra, sustojama prieš šviesoforą, sankryžoje – prieš kertamą važiuojamąją dalį, ir niekada ne pėsčiųjų perėjoje.')
    },
    {
      id: 'lig-010', topic: 'lights', ref: 'KET p.162, 161',
      scene: { type: 'x', lights: allLights('red', { W: { state: 'green' }, E: { state: 'green' } }), v: [{ id: 'A', at: [318, 192], rot: -110, you: true, signal: 'L', path: 'M318,192 Q312,176 288,176 L-120,176', n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }], hl: ['v:A'] },
      q: t('You entered on green and stopped in the middle to turn left. Now your light is red. What do you do?', 'Įvažiavote degant žaliam ir sustojote sankryžos viduryje sukti į kairę. Dabar jums dega raudonas. Ką darote?'),
      a: [t('Stay where you are until the next green', 'Stovite, kol vėl užsidegs žalias'), t('Leave the intersection in your intended direction', 'Išvažiuojate iš sankryžos numatyta kryptimi'), t('Reverse back behind the stop line', 'Grįžtate atbuline eiga už „Stop“ linijos')],
      c: 1,
      why: t('A driver who entered on green may leave the intersection in the intended direction whatever the light shows. Drivers who get green must let such vehicles clear the intersection first.',
        'Įvažiavęs degant žaliam vairuotojas gali išvažiuoti numatyta kryptimi, nepaisydamas šviesoforo signalų. Tie, kuriems užsidegė žalias, privalo pirmiau praleisti iš sankryžos išvažiuojančiuosius.')
    },
    {
      id: 'lig-011', topic: 'lights', ref: 'KET p.157',
      scene: { type: 'x', lights: allLights('red', { S: { state: 'green' }, N: { state: 'green' } }), v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 1 }], hl: ['v:B'] },
      q: t('You and B both have green. You turn left. Who goes first?', 'Jums ir B dega žalias. Jūs sukate į kairę. Kas važiuoja pirmas?'),
      a: [t('You – you both have green', 'Jūs – abiem dega žalias'), t('Vehicle B', 'Transporto priemonė B')],
      c: 1,
      why: t('Green does not cancel the left-turn rule: turning left you must give way to oncoming vehicles going straight or turning right.',
        'Žalias neatšaukia sukimo į kairę taisyklės: sukdami į kairę privalote praleisti priešpriešiais važiuojančius tiesiai ar į dešinę.')
    },
    {
      id: 'lig-012', topic: 'lights', ref: 'KET p.161',
      scene: { type: 'x', zebra: ['N'], lights: allLights('red', { S: { state: 'green' }, N: { state: 'green' } }), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { at: [262, 134], rot: 0, kind: 'ped', walk: true, path: 'M262,134 L380,134', n: 1 }] },
      q: t('Your light has just turned green, but a pedestrian is still finishing crossing ahead. What do you do?', 'Jums ką tik užsidegė žalias, bet pėsčiasis dar baigia pereiti kelią priekyje. Ką darote?'),
      a: [t('Go – you have green', 'Važiuojate – jums žalias'), t('Let the pedestrian finish crossing, then go', 'Leidžiate pėsčiajam baigti pereiti ir tik tada važiuojate')],
      c: 1,
      why: t('When the green comes on, you must first let through vehicles finishing their movement in the intersection and pedestrians who have not finished crossing.',
        'Užsidegus žaliam, pirmiausia privalote praleisti sankryžoje manevrą baigiančias transporto priemones ir dar nespėjusius pereiti pėsčiuosius.')
    },
    {
      id: 'lig-013', topic: 'lights', ref: 'KET p.73.11',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400, lights: 'flash' }], v: [{ id: 'A', x: 230, you: true }], hl: ['raillights'] },
      q: t('Two red lights flash alternately at a level crossing without a barrier. What do you do?', 'Prie pervažos be užtvaro pakaitomis mirksi du raudoni žibintai. Ką darote?'),
      a: [t('Cross quickly before the train', 'Greitai pravažiuojate prieš traukinį'), t('Stop and wait until they go out', 'Sustojate ir laukiate, kol jie užges'), t('Slow down and cross if you see no train', 'Sulėtinate ir važiuojate, jei traukinio nematyti')],
      c: 1,
      why: t('Alternately flashing red lights mean the same as a red light – movement is forbidden. A train is approaching even if you cannot see it yet.',
        'Pakaitomis mirksintys raudoni žibintai reiškia tą patį, ką raudonas signalas – važiuoti draudžiama. Traukinys artėja, net jei jo dar nematyti.')
    },
    {
      id: 'lig-014', topic: 'lights', ref: 'KET p.73.10',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400, lights: 'white' }], v: [{ id: 'A', x: 230, you: true, to: 'S' }], hl: ['raillights'] },
      q: t('A white light flashes at the level crossing. What does it mean?', 'Prie pervažos mirksi baltas žibintas. Ką jis reiškia?'),
      a: [t('A train is approaching – stop', 'Artėja traukinys – sustoti'), t('You may cross after making sure no train is coming', 'Galite važiuoti įsitikinę, kad neartėja traukinys'), t('The crossing is closed', 'Pervaža uždaryta')],
      c: 1,
      why: t('A flashing white light allows crossing, but you must still make sure no train is approaching. The train always has priority.',
        'Mirksintis baltas žibintas leidžia važiuoti, tačiau vis tiek turite įsitikinti, kad neartėja traukinys. Traukinys visada turi pirmumą.')
    },
    {
      id: 'lig-015', topic: 'lights', ref: 'KET p.77',
      scene: { type: 'x', controller: { face: 'S', pose: 'side' }, v: [{ id: 'A', arm: 'S', to: 'S', you: true }], hl: ['controller'] },
      q: CTRL_Q,
      a: [t('Drive straight or turn right', 'Važiuoti tiesiai arba į dešinę'), t('Stop', 'Sustoti'), t('Drive in any direction', 'Važiuoti bet kuria kryptimi')],
      c: 1,
      why: t('Arms stretched to the sides (or lowered): traffic from the controller’s chest and back must stop. You are facing his chest, so you stop.',
        'Rankos ištiestos į šalis (ar nuleistos): iš reguliuotojo krūtinės ir nugaros pusių eismas draudžiamas. Esate priešais jo krūtinę, todėl sustojate.')
    },
    {
      id: 'lig-016', topic: 'lights', ref: 'KET p.77',
      scene: { type: 'x', controller: { face: 'S', pose: 'side' }, v: [{ id: 'A', arm: 'W', to: 'S', you: true, n: 1 }], hl: ['controller'] },
      q: CTRL_Q,
      a: [t('Stop', 'Sustoti'), t('Drive straight or turn right only', 'Važiuoti tik tiesiai arba į dešinę'), t('Drive in any direction, including left', 'Važiuoti bet kuria kryptimi, taip pat ir į kairę')],
      c: 1,
      why: t('With arms to the sides, traffic approaching from the controller’s left and right sides may go straight or turn right. Turning left is not allowed.',
        'Rankos ištiestos į šalis: iš reguliuotojo kairės ir dešinės pusių galima važiuoti tiesiai ir į dešinę. Sukti į kairę negalima.')
    },
    {
      id: 'lig-017', topic: 'lights', ref: 'KET p.77',
      scene: { type: 'x', controller: { face: 'S', pose: 'forward' }, v: [{ id: 'A', arm: 'E', to: 'L', you: true, signal: 'L', n: 1 }], hl: ['controller'], caption: t('The controller’s right arm is stretched forward', 'Reguliuotojo dešinė ranka ištiesta į priekį') },
      q: t('You approach from the controller’s left side. Where may you go?', 'Artėjate iš reguliuotojo kairės pusės. Kur galite važiuoti?'),
      a: [t('In any direction', 'Bet kuria kryptimi'), t('Only to the right', 'Tik į dešinę'), t('Nowhere – you must stop', 'Niekur – privalote sustoti')],
      c: 0,
      why: t('Right arm stretched forward: from the controller’s left side you may drive in all directions. From his chest side only right; from his back and right side – stop.',
        'Dešinė ranka ištiesta į priekį: iš reguliuotojo kairės pusės galima važiuoti visomis kryptimis. Iš krūtinės pusės galima važiuoti tik į dešinę, o iš nugaros ir dešinės pusių eismas draudžiamas.')
    },
    {
      id: 'lig-018', topic: 'lights', ref: 'KET p.77',
      scene: { type: 'x', controller: { face: 'S', pose: 'forward' }, v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 1 }], hl: ['controller'], caption: t('The controller’s right arm is stretched forward', 'Reguliuotojo dešinė ranka ištiesta į priekį') },
      q: t('You face the controller’s chest. Where may you go?', 'Esate priešais reguliuotojo krūtinę. Kur galite važiuoti?'),
      a: [t('Straight on', 'Tiesiai'), t('Only to the right', 'Tik į dešinę'), t('In any direction', 'Bet kuria kryptimi')],
      c: 1,
      why: t('With the right arm stretched forward, traffic from the chest side may only turn right.',
        'Kai dešinė ranka ištiesta į priekį, iš krūtinės pusės galima važiuoti tik į dešinę.')
    },
    {
      id: 'lig-019', topic: 'lights', ref: 'KET p.77',
      scene: { type: 'x', controller: { face: 'S', pose: 'forward' }, v: [{ id: 'A', arm: 'N', to: 'S', you: true }], hl: ['controller'], caption: t('The controller’s right arm is stretched forward', 'Reguliuotojo dešinė ranka ištiesta į priekį') },
      q: t('You approach from behind the controller (his back). What do you do?', 'Artėjate iš reguliuotojo nugaros pusės. Ką darote?'),
      a: [t('Drive straight', 'Važiuojate tiesiai'), t('Turn right', 'Sukate į dešinę'), t('Stop', 'Sustojate')],
      c: 2,
      why: t('With the right arm forward, traffic from the controller’s back and from his right side must stop.',
        'Kai dešinė ranka ištiesta į priekį, iš reguliuotojo nugaros ir dešinės pusių eismas draudžiamas.')
    },
    {
      id: 'lig-020', topic: 'lights', ref: 'KET p.77, 166',
      scene: { type: 'x', controller: { face: 'S', pose: 'up' }, v: [{ id: 'A', arm: 'W', to: 'S', you: true }], hl: ['controller'], caption: t('The controller raises his arm', 'Reguliuotojas pakėlė ranką aukštyn') },
      q: t('The controller raises his arm up. What does it mean for you?', 'Reguliuotojas pakėlė ranką aukštyn. Ką tai jums reiškia?'),
      a: [t('Stop, unless you could stop only by braking hard', 'Sustoti, nebent sustoti galėtumėte tik staigiai stabdydami'), t('You may turn right', 'Sukti į dešinę'), t('Drive straight on', 'Važiuoti tiesiai')],
      c: 0,
      why: t('A raised arm forbids movement for all road users from every direction. Drivers who could stop only by emergency braking may continue.',
        'Aukštyn pakelta ranka draudžia visiems eismo dalyviams judėti bet kuria kryptimi. Važiuoti toliau gali tik tie, kurie galėtų sustoti tik staigiai stabdydami.')
    },
    {
      id: 'lig-021', topic: 'lights', ref: 'KET p.167',
      scene: { type: 'x', lights: allLights('red', { S: { state: 'green' }, N: { state: 'green' } }), signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'E', s: ['main'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'blue', brake: true }], hl: ['light:S'] },
      q: t('You have a green light, but there is also a Give way sign. B has red. What do you follow?', 'Jums dega žalias, bet yra ir ženklas „Duoti kelią“. Transporto priemonei B dega raudonas. Kuo vadovaujatės?'),
      a: [t('The sign – you must let B go', 'Ženklu – privalote praleisti B'), t('The traffic light – you may go', 'Šviesoforu – galite važiuoti')],
      c: 1,
      why: t('Traffic light signals take precedence over priority signs. The signs apply only when the lights are off or flash yellow.',
        'Šviesoforo signalai turi pirmenybę prieš pirmumo ženklus. Ženklai galioja tik tada, kai šviesoforas išjungtas arba mirksi geltonai.')
    }
  ]);
})();
