(() => {
  const t = (en, lt) => ({ en, lt });
  KET.addQuestions([
    {
      id: 'rul-001', topic: 'rules',
      scene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 360, s: ['pedCrossing'] }], v: [{ id: 'A', you: true, x: 160, to: 'ov', signal: 'L', n: 1 }, { id: 'B', kind: 'truck', x: 290, to: 'S' }], hl: ['zebra'] },
      explainScene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 360, s: ['pedCrossing'] }], v: [{ id: 'A', you: true, x: 160, to: 'S', n: 1 }, { id: 'B', kind: 'truck', x: 290, to: 'S', n: 1 }], hl: ['zebra'] },
      q: t('You want to overtake the truck. A pedestrian crossing is just ahead and nobody is on it. May you overtake here?', 'Norite lenkti sunkvežimį. Priekyje – pėsčiųjų perėja, joje nieko nėra. Ar galite čia lenkti?'),
      a: [t('Yes, because the crossing is empty', 'Taip, nes perėjoje nieko nėra'), t('Yes, if the oncoming lane is clear', 'Taip, jeigu priešpriešinė juosta laisva'), t('No, overtaking on a pedestrian crossing is forbidden', 'Ne, lenkti pėsčiųjų perėjoje draudžiama')],
      c: 2,
      why: t('Overtaking on pedestrian crossings is always forbidden, even when nobody is on them – the truck can hide a pedestrian who is about to step out. Wait until you are past the crossing.', 'Lenkti pėsčiųjų perėjose draudžiama visada, net jei jose nieko nėra – sunkvežimis gali užstoti einantį pėsčiąjį. Lenkti galima tik pravažiavus perėją.'),
      ref: 'KET p.140.4'
    },
    {
      id: 'rul-002', topic: 'rules',
      scene: { type: 'rail', center: 'broken', items: [{ type: 'rail', x: 520 }, { type: 'sign', x: 300, s: ['w_rail'] }, { type: 'dim', x1: 330, x2: 488, text: '? m' }], v: [{ id: 'A', you: true, x: 110, to: 'S' }, { id: 'B', kind: 'quad', x: 220, to: 'S' }], hl: ['rail'] },
      q: t('How far before a railway level crossing is overtaking forbidden?', 'Kokiu atstumu prieš geležinkelio pervažą draudžiama lenkti?'),
      a: [t('50 m', '50 m'), t('100 m', '100 m'), t('150 m', '150 m'), t('200 m', '200 m')],
      c: 1,
      why: t('Overtaking is forbidden on a level crossing and within 100 m before it. Do not confuse it with the 50 m stopping/parking ban near crossings.', 'Lenkti draudžiama geležinkelio pervažose ir likus 100 m iki jų. Nepainiokite su 50 m sustojimo ir stovėjimo draudimu prie pervažų.'),
      ref: 'KET p.140.2'
    },
    {
      id: 'rul-003', topic: 'rules',
      scene: { type: 'road', center: 'solid', v: [{ id: 'A', you: true, x: 150, to: 'S' }, { id: 'B', kind: 'quad', x: 260, to: 'S' }, { x: 520, dir: 'W', color: 'grey', to: 'S' }] },
      q: t('A slow quadricycle is in front of you. The centre line is solid. What should you do?', 'Priekyje lėtai važiuoja keturratis. Kelio viduryje – ištisinė linija. Kaip elgsitės?'),
      a: [t('Overtake quickly while the oncoming lane is clear', 'Greitai lenksiu, kol priešpriešinio eismo juosta laisva'), t('Stay behind it – crossing the solid line to overtake is forbidden', 'Važiuosiu paskui – kirsti ištisinę liniją lenkiant draudžiama'), t('Overtake using the right shoulder', 'Apvažiuosiu jį kelkraščiu iš dešinės')],
      c: 1,
      why: t('Overtaking is forbidden where directions are separated by a solid line (marking 1.1). Passing on the right via the shoulder is also forbidden.', 'Lenkti draudžiama, kai priešingų krypčių srautus skiria ištisinė linija (ženklinimas 1.1). Apvažiuoti iš dešinės kelkraščiu taip pat draudžiama.'),
      ref: 'KET p.140.7, p.125'
    },
    {
      id: 'rul-004', topic: 'rules',
      scene: { type: 'road', center: 'combo2', v: [{ id: 'A', you: true, x: 130, to: 'ov', n: 1, signal: 'L' }, { id: 'B', kind: 'truck', x: 260, to: 'S' }] },
      q: t('The centre line is solid on the far side and broken on your side. The oncoming lane is clear and visibility is good. May you overtake?', 'Iš priešpriešinio eismo pusės linija ištisinė, o iš jūsų pusės – brūkšninė. Priešpriešinė juosta laisva, matomumas geras. Ar galite lenkti?'),
      a: [t('Yes – you may cross it from the broken-line side', 'Taip – ją kirsti galima iš brūkšninės linijos pusės'), t('No – any solid line forbids overtaking', 'Ne – bet kokia ištisinė linija draudžia lenkti'), t('Only with the hazard lights on', 'Tik įjungus avarinę šviesos signalizaciją')],
      c: 0,
      why: t('Marking 1.10 (solid + broken) may be crossed from the broken side (from the solid side only to finish overtaking or passing an obstacle). Overtaking is forbidden only when the solid line is on your side. Here the broken line is next to you, so you may overtake and return.', 'Ženklinimą 1.10 (ištisinė + brūkšninė) kirsti galima iš brūkšninės linijos pusės (iš ištisinės – tik baigiant lenkti ar apvažiuoti). Lenkti draudžiama, kai ištisinė linija yra jūsų pusėje. Čia jūsų pusėje – brūkšninė linija, todėl lenkti galima.'),
      ref: 'KET p.140.7, Annex 3 (1.10)'
    },
    {
      id: 'rul-005', topic: 'rules',
      scene: { type: 'road', lanes: [2, 2], center: 'broken', town: false, v: [{ id: 'A', you: true, x: 140, lane: 0, to: 'S' }, { id: 'B', kind: 'truck', x: 260, lane: 0, to: 'S' }, { id: 'C', x: 240, lane: 1, color: 'green', to: 'S' }] },
      q: t('There are two lanes in your direction. May you overtake by driving into the oncoming lanes?', 'Jūsų kryptimi – dvi eismo juostos. Ar galite lenkti įvažiuodami į priešpriešinio eismo juostas?'),
      a: [t('Yes, if the oncoming lanes are empty', 'Taip, jeigu priešpriešinės juostos tuščios'), t('No – where there is more than one lane in your direction, overtaking is forbidden', 'Ne – kur viena kryptimi yra daugiau kaip viena eismo juosta, lenkti draudžiama'), t('Yes, but only outside settlements', 'Taip, bet tik ne gyvenvietėje')],
      c: 1,
      why: t('Overtaking means passing by entering the oncoming lane, and it is forbidden on roads with more than one lane in your direction. Use your own lanes (change lane when free) instead.', 'Lenkimas – tai apvažiavimas įvažiuojant į priešpriešinio eismo juostą. Jis draudžiamas keliuose, kur viena kryptimi yra daugiau kaip viena eismo juosta. Naudokitės savo krypties juostomis.'),
      ref: 'KET p.3.9, p.140.5'
    },
    {
      id: 'rul-006', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 140, to: 'S', n: 2 }, { id: 'B', x: 280, signal: 'L', to: 'turnL', turnX: 420, n: 1 }] },
      q: t('The car ahead is signalling left and has moved towards the centre to turn. What should you do?', 'Priekyje važiuojantis automobilis rodo posūkio į kairę signalą ir pasitraukė į kairę. Kaip elgsitės?'),
      a: [t('Overtake it on the left', 'Lenksiu jį iš kairės'), t('Pass it on the right or wait until it turns', 'Apvažiuosiu iš dešinės arba palauksiu, kol jis pasuks'), t('Sound the horn so it lets you through', 'Duosiu garso signalą, kad praleistų')],
      c: 1,
      why: t('You must not start overtaking a vehicle that signals left. If it has moved over to turn left, pass it on the right or wait. Overtaking on the left is the classic way to crash into a turning car.', 'Draudžiama pradėti lenkti transporto priemonę, rodančią posūkio į kairę signalą. Jei ji persirikiavo sukti į kairę, apvažiuokite ją iš dešinės arba palaukite.'),
      ref: 'KET p.136, p.137'
    },
    {
      id: 'rul-007', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', x: 120, to: 'ov', signal: 'L', n: 1, color: 'green' }, { id: 'B', you: true, kind: 'quad', x: 260, to: 'S' }] },
      q: t('You are driving the B1 quadricycle (B). Car A has started overtaking you. What must you do?', 'Vairuojate keturratį (B). Automobilis A pradėjo jus lenkti. Ką privalote daryti?'),
      a: [t('Speed up so the manoeuvre is shorter', 'Didinsiu greitį, kad manevras būtų trumpesnis'), t('Keep your line and do not speed up or hinder it', 'Važiuosiu tiesiai ir nedidinsiu greičio, netrukdysiu'), t('Move to the centre line so A cannot cut in', 'Pasislinksiu link vidurio linijos')],
      c: 1,
      why: t('The driver being overtaken must not hinder overtaking by speeding up or in any other way. Keep right and steady (slowing slightly helps).', 'Lenkiamos transporto priemonės vairuotojui draudžiama trukdyti lenkti didinant greitį ar kitais veiksmais. Laikykitės dešinės ir važiuokite tolygiai.'),
      ref: 'KET p.138'
    },
    {
      id: 'rul-008', topic: 'rules',
      scene: { type: 'road', center: 'solid', town: false, v: [{ id: 'A', you: true, x: 140, to: 'S', y: 260 }, { id: 'B', kind: 'truck', x: 260, to: 'S' }], items: [{ type: 'text', x: 300, y: 278, text: 'Kelkraštis / shoulder', w: 160 }] },
      q: t('May you pass the slow truck on the right using the shoulder?', 'Ar galite apvažiuoti lėtą sunkvežimį iš dešinės kelkraščiu?'),
      a: [t('Yes, if the shoulder is wide enough', 'Taip, jeigu kelkraštis pakankamai platus'), t('No, it is forbidden', 'Ne, tai draudžiama'), t('Yes, with the right indicator on', 'Taip, įjungus dešinįjį posūkio signalą')],
      c: 1,
      why: t('Passing vehicles going the same way on the right via the shoulder, acceleration or deceleration lane is forbidden (the only exception is passing a vehicle turning left or making a U-turn on the carriageway).', 'Draudžiama apvažiuoti ta pačia kryptimi važiuojančias transporto priemones iš dešinės važiuojant kelkraščiu, greitėjimo ar lėtėjimo juosta.'),
      ref: 'KET p.125'
    },
    {
      id: 'rul-009', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 150, to: 'S', beam: 'high' }, { id: 'B', x: 290, kind: 'quad', to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Gyvenvietė / settlement', w: 180 }] },
      q: t('In a town you want to warn the driver ahead that you are going to overtake. How may you do it?', 'Gyvenvietėje norite atkreipti priekyje važiuojančio vairuotojo dėmesį, kad lenksite. Kaip galite tai padaryti?'),
      a: [t('Short horn signal', 'Trumpu garso signalu'), t('By flashing the headlights', 'Perjunginėdami žibintų šviesas'), t('Horn and lights together', 'Garso signalu ir šviesomis kartu')],
      c: 1,
      why: t('Sound signals are banned in settlements except to prevent an accident. To alert the driver you are overtaking you may flash the lights; the horn may be used for this only outside settlements.', 'Gyvenvietėse garso signalai draudžiami, išskyrus atvejus, kai būtina išvengti eismo įvykio. Lenkiamo vairuotojo dėmesiui atkreipti galima perjunginėti šviesas, o garso signalą naudoti tik ne gyvenvietėje.'),
      ref: 'KET p.88, p.89'
    },
    {
      id: 'rul-010', topic: 'rules',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', items: [{ type: 'side', x: 430, y: 246, w: 170, h: 40, fill: '#f08a1c' }, { type: 'text', x: 515, y: 268, text: 'Darbai / works', w: 120 }], v: [{ id: 'A', you: true, x: 250, lane: 1, to: 'S', n: 2 }, { id: 'B', x: 330, lane: 0, signal: 'L', to: 'left', n: 1, color: 'green' }, { id: 'C', x: 240, lane: 0, color: 'grey' }] },
      q: t('The right lane is closed ahead and a queue has formed. Car B (first in the queue) signals to move into your lane. What must you do?', 'Priekyje dešinioji juosta uždaryta, susidarė eilė. Pirmasis eilėje automobilis B rodo, kad nori persirikiuoti į jūsų juostą. Ką privalote daryti?'),
      a: [t('Let car B (the first in the queue) move in', 'Leisti automobiliui B (pirmajam eilėje) persirikiuoti'), t('Keep going – you are in the free lane and have priority', 'Važiuoti toliau – jūs laisvoje juostoje ir turite pirmenybę'), t('Let all cars from the queue in', 'Praleisti visus eilės automobilius')],
      c: 0,
      why: t('"Zipper" rule: when one lane is blocked and a queue forms, every driver in the adjacent lane must let one vehicle – the first one from the queue – merge in front. The merging driver must still make sure he is let in.', '„Užtrauktuko“ taisyklė: kai vienoje juostoje eismas negalimas ir susidaro eilė, kiekvienas gretima juosta važiuojantis vairuotojas privalo įleisti vieną – pirmąją eilės – transporto priemonę.'),
      ref: 'KET p.105'
    },
    {
      id: 'rul-011', topic: 'rules',
      scene: { type: 'road', lanes: [3, 1], center: 'double', v: [{ id: 'A', you: true, x: 200, lane: 2, signal: 'R', to: 'right', n: 2 }, { id: 'B', x: 210, lane: 0, signal: 'L', to: 'left', n: 1, color: 'green' }] },
      q: t('You (A) and car B both want to move into the middle lane at the same time. Who must give way?', 'Jūs (A) ir automobilis B vienu metu norite persirikiuoti į vidurinę juostą. Kas turi duoti kelią?'),
      a: [t('You (A) – give way to the vehicle on your right', 'Jūs (A) – duodate kelią dešinėje esančiam'), t('B – it is moving from the slower lane', 'B – jis persirikiuoja iš lėtesnės juostos'), t('Whoever signalled later', 'Tas, kuris vėliau įjungė signalą')],
      c: 0,
      why: t('When vehicles going the same way change lanes at the same time, the driver on the left gives way to the one on the right. A signal gives no priority by itself.', 'Kai ta pačia kryptimi važiuojančios transporto priemonės persirikiuoja kartu, kelią duoda kairėje esantis vairuotojas dešinėje esančiam. Signalas pirmenybės nesuteikia.'),
      ref: 'KET p.104, p.87'
    },
    {
      id: 'rul-012', topic: 'rules',
      scene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 330 }, { type: 'sign', x: 290, s: ['pedCrossing'] }], v: [{ id: 'A', you: true, x: 200, signal: 'L', to: 'stop', stopX: 300 }], hl: ['zebra'] },
      q: t('Where is a U-turn forbidden?', 'Kur draudžiama apsisukti?'),
      a: [t('On a pedestrian crossing', 'Pėsčiųjų perėjoje'), t('At any unregulated intersection', 'Bet kurioje nereguliuojamoje sankryžoje'), t('Anywhere with a broken centre line', 'Visur, kur kelio viduryje nubrėžta brūkšninė linija')],
      c: 0,
      why: t('U-turns are forbidden on pedestrian crossings, railway crossings, in tunnels, on and under bridges/viaducts, where visibility is under 100 m and on roads with a dividing strip (except marked places). A broken line or an intersection does not ban it by itself.', 'Apsisukti draudžiama pėsčiųjų perėjose, pervažose, tuneliuose, ant tiltų ir po jais, ten, kur kelias bent viena kryptimi matomas mažiau kaip 100 m, keliuose su skiriamąja juosta (išskyrus pažymėtas vietas). Brūkšninė linija ar sankryža savaime to nedraudžia.'),
      ref: 'KET p.116'
    },
    {
      id: 'rul-013', topic: 'rules',
      scene: { type: 'view', weather: 'fog', center: 'broken', signs: [{ s: ['w_curveR'], side: 'right', t: 0.4 }] },
      q: t('A U-turn is forbidden where the road can be seen in at least one direction for less than…', 'Apsisukti draudžiama, kai kelias bent viena kryptimi matomas mažiau kaip…'),
      a: [t('50 m', '50 m'), t('100 m', '100 m'), t('150 m', '150 m'), t('300 m', '300 m')],
      c: 1,
      why: t('U-turns are banned where visibility in at least one direction is under 100 m – in fog, on bends or hill crests a car can appear before you finish turning.', 'Apsisukti draudžiama ten, kur kelias bent viena kryptimi matomas mažiau kaip 100 m – rūke, posūkyje ar įkalnės viršūnėje automobilis gali pasirodyti jums nespėjus apsisukti.'),
      ref: 'KET p.116.5'
    },
    {
      id: 'rul-014', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 240, signal: 'L', to: 'stop', stopX: 260, n: 2 }, { id: 'B', x: 470, dir: 'W', to: 'S', n: 1, color: 'green' }] },
      q: t('You want to make a U-turn on this road (it is allowed here). Car B is coming towards you. Who goes first?', 'Norite apsisukti šiame kelyje (čia leidžiama). Priešpriešiais važiuoja automobilis B. Kas važiuoja pirmas?'),
      a: [t('You – you signalled first', 'Jūs – pirmas įjungėte signalą'), t('Car B – when turning left or U-turning outside an intersection you give way to oncoming traffic', 'Automobilis B – sukant į kairę ar apsisukant ne sankryžoje duodamas kelias priešpriešiais važiuojantiems'), t('Whoever is faster', 'Tas, kuris greitesnis')],
      c: 1,
      why: t('Outside intersections, a driver turning left or making a U-turn must give way to oncoming vehicles going straight or right (and to overtaking vehicles where overtaking is allowed).', 'Sukdamas į kairę ar apsisukdamas ne sankryžoje, vairuotojas privalo duoti kelią priešinga kryptimi tiesiai ar į dešinę važiuojančioms transporto priemonėms.'),
      ref: 'KET p.109'
    },
    {
      id: 'rul-015', topic: 'rules',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, edge: true, v: [{ id: 'A', you: true, x: 300, lane: 0, to: 'S', n: 1 }], items: [{ type: 'text', x: 300, y: 40, text: 'Automagistralė / motorway', w: 200 }, { type: 'text', x: 120, y: 330, text: '↖ Exit missed / pravažiuota nuovaža', w: 240 }] },
      q: t('On a motorway you drove past the exit you needed. What should you do?', 'Automagistralėje pravažiavote reikiamą nuovažą. Kaip elgsitės?'),
      a: [t('Stop on the shoulder and reverse to the exit', 'Sustosiu kelkraštyje ir atbulomis grįšiu iki nuovažos'), t('Turn around at the nearest gap in the dividing strip', 'Apsisuksiu artimiausiame skiriamosios juostos tarpe'), t('Continue to the next exit', 'Važiuosiu iki kitos nuovažos')],
      c: 2,
      why: t('On motorways and expressways reversing is forbidden, and U-turns are allowed only at specially marked turning places. Stopping is allowed only in designated areas. Simply drive on to the next exit.', 'Automagistralėse ir greitkeliuose draudžiama važiuoti atbulomis, apsisukti galima tik tam pažymėtose vietose, o sustoti – tik nustatytose vietose. Važiuokite iki kitos nuovažos.'),
      ref: 'KET p.174.2–174.3'
    },
    {
      id: 'rul-016', topic: 'rules',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 200, lane: 0, to: 'S' }, { x: 380, lane: 1, color: 'grey', to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Automagistralė / motorway', w: 200 }] },
      q: t('May you drive a quadricycle (B1) on a motorway or expressway?', 'Ar galima keturračiu (B1) važiuoti automagistrale ar greitkeliu?'),
      a: [t('Yes, if it can reach 60 km/h', 'Taip, jei jis gali pasiekti 60 km/h'), t('Only in the right lane', 'Tik dešiniąja juosta'), t('No – all kinds of quadricycles are banned there', 'Ne – visų rūšių keturračiams ten važiuoti draudžiama')],
      c: 2,
      why: t('Motorways and expressways are only for cars, motorcycles and tricycles (also with trailers) that can do at least 60 km/h. Pedestrians, bicycles, mopeds and all kinds of quadricycles are forbidden there regardless of their speed.', 'Automagistralėmis ir greitkeliais gali važiuoti tik automobiliai, motociklai ir triračiai (ir su priekabomis), galintys važiuoti ne mažesniu kaip 60 km/h greičiu. Pėstiesiems, dviračiams, mopedams ir visų rūšių keturračiams ten važiuoti draudžiama.'),
      ref: 'KET p.174.1'
    },
    {
      id: 'rul-017', topic: 'rules',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout', 'giveway'] }], v: [{ id: 'A', you: true, arm: 'S', to: 'E', n: 1 }] },
      q: t('You enter the roundabout and leave at the first exit (A). How do you use the indicators?', 'Įvažiuojate į žiedinę sankryžą ir išvažiuojate pirmuoju išvažiavimu (A). Kaip naudosite posūkio signalus?'),
      a: [t('No signal when entering; right signal before leaving', 'Įvažiuodamas nerodau; prieš išvažiuodamas rodau dešinįjį'), t('Right signal when entering and when leaving', 'Dešinįjį rodau ir įvažiuodamas, ir išvažiuodamas'), t('Left signal when entering, none when leaving', 'Įvažiuodamas rodau kairįjį, išvažiuodamas nerodau')],
      c: 0,
      why: t('Turn signals are not shown when entering a roundabout. Signalling is mandatory before leaving it, and the signal is switched off immediately after the manoeuvre.', 'Įvažiuojant į žiedinę sankryžą posūkio signalai nerodomi. Prieš išvažiuojant signalizuoti privaloma, signalas išjungiamas tuoj pat po manevro.'),
      ref: 'KET p.82, p.86'
    },
    {
      id: 'rul-018', topic: 'rules',
      scene: { type: 'x', v: [{ id: 'A', you: true, arm: 'S', to: 'L', signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', n: 1, color: 'green' }] },
      q: t('Your left indicator has been on for a while. Does it give you priority over car B?', 'Jūsų kairysis posūkio signalas įjungtas jau seniai. Ar jis suteikia jums pirmenybę prieš automobilį B?'),
      a: [t('Yes, B must let you turn', 'Taip, B privalo leisti man pasukti'), t('No – a signal never gives priority', 'Ne – signalas pirmenybės nesuteikia'), t('Yes, if you signalled before B arrived', 'Taip, jei įjungėte jį anksčiau nei atvažiavo B')],
      c: 1,
      why: t('A driver who is signalling does not gain priority. Turning left at an intersection you must give way to oncoming traffic going straight or right, so B goes first.', 'Signalą rodantis vairuotojas neįgyja pirmumo teisės. Sukdami į kairę privalote duoti kelią priešpriešiais tiesiai ar į dešinę važiuojantiems, todėl pirmas važiuoja B.'),
      ref: 'KET p.87, p.157'
    },
    {
      id: 'rul-019', topic: 'rules',
      scene: { type: 'illus', name: 'tow', kind: 'bar', val: '?' },
      q: t('A car is being towed. Which lights must it have on, at any time of day?', 'Velkamas automobilis. Kokias šviesas jis privalo turėti įjungtas bet kuriuo paros metu?'),
      a: [t('Hazard warning lights', 'Avarinę šviesos signalizaciją'), t('Rear fog light', 'Galinį rūko žibintą'), t('Only dipped beams', 'Tik artimąsias šviesas')],
      c: 0,
      why: t('A towed vehicle (or one carried with its front or rear lifted) must have its hazard lights on at any time of day. If they are missing or broken, a warning triangle is fixed at its rear.', 'Velkama transporto priemonė bet kuriuo paros metu turi važiuoti su įjungta avarine šviesos signalizacija. Jei jos nėra ar ji neveikia – gale tvirtinamas avarinio sustojimo ženklas.'),
      ref: 'KET p.216, p.91.5'
    },
    {
      id: 'rul-020', topic: 'rules',
      scene: { type: 'illus', name: 'tow', kind: 'rope', val: '? m' },
      q: t('What must the distance between the towing and the towed vehicle be when a flexible tow rope is used?', 'Koks turi būti atstumas tarp velkančios ir velkamos transporto priemonių, kai velkama lanksčia vilktimi?'),
      a: [t('1–3 m', '1–3 m'), t('4–6 m', '4–6 m'), t('8–10 m', '8–10 m')],
      c: 1,
      why: t('With a flexible tow rope the gap must be 4–6 m and the rope must be marked with bright flags (or be brightly coloured). A rigid tow bar may be at most 4 m.', 'Lanksčios vilkties ilgis turi būti 4–6 m, ji pažymima ryškiaspalvėmis vėliavėlėmis (arba turi būti ryškios spalvos). Standžios vilkties ilgis – ne didesnis kaip 4 m.'),
      ref: 'KET p.215'
    },
    {
      id: 'rul-021', topic: 'rules',
      scene: { type: 'view', weather: 'snow', gravel: false, center: 'broken', objects: [{ t: 0.35, color: 'red', signal: false }] },
      q: t('The road is partly covered with ice and snow. Your friend’s car broke down. How may you tow it?', 'Kelias iš dalies apledėjęs ir apsnigtas. Sugedo draugo automobilis. Kaip galite jį vilkti?'),
      a: [t('With a flexible tow rope, carefully', 'Lanksčia vilktimi, atsargiai'), t('Not with a rope – use a rigid tow bar or a platform', 'Ne lanksčia, o standžia vilktimi arba užkėlus ant platformos'), t('With a rope, but without a driver in the towed car', 'Lanksčia vilktimi, be vairuotojo velkamajame automobilyje')],
      c: 1,
      why: t('Towing with a flexible connection is forbidden when the road is even partly snowy or icy – the towed car could slide into you. Towing a vehicle without a driver in it is forbidden too.', 'Vilkti lanksčia vilktimi draudžiama, kai bent dalis važiuojamosios dalies apsnigta ar apledėjusi – velkamas automobilis gali atsitrenkti. Taip pat draudžiama vilkti be vairuotojo velkamoje transporto priemonėje.'),
      ref: 'KET p.217'
    },
    {
      id: 'rul-022', topic: 'rules',
      scene: { type: 'road', center: 'none', edge: false, items: [{ type: 'sign', x: 90, s: ['residential'] }], v: [{ id: 'A', you: true, x: 150, to: 'stop', stopX: 250 }, { id: 'P', kind: 'ped', at: [340, 210], rot: 90, walk: true }, { kind: 'ball', at: [390, 236] }] },
      q: t('You are in a residential zone. A pedestrian is walking along the middle of the road. What is correct?', 'Važiuojate gyvenamojoje zonoje. Kelio viduriu eina pėsčiasis. Kas teisinga?'),
      a: [t('The pedestrian has priority; drive at no more than 20 km/h and let them pass', 'Pėsčiasis turi pirmenybę; važiuoju ne greičiau kaip 20 km/h ir praleidžiu'), t('The pedestrian must use the pavement – sound the horn', 'Pėsčiasis turi eiti šaligatviu – duosiu garso signalą'), t('You have priority as the road is for vehicles', 'Pirmenybę turiu aš, nes kelias skirtas transportui')],
      c: 0,
      why: t('In a residential zone pedestrians may walk on the whole carriageway and have priority over vehicles (they must not obstruct traffic needlessly). The speed limit there is 20 km/h and overtaking is forbidden.', 'Gyvenamojoje zonoje pėstieji gali eiti visa važiuojamąja dalimi ir turi pirmenybę prieš transporto priemones. Greitis – ne didesnis kaip 20 km/h, lenkti draudžiama.'),
      ref: 'KET p.175, p.176'
    },
    {
      id: 'rul-023', topic: 'rules',
      scene: { type: 't', missing: 'N', signs: [{ arm: 'S', s: ['residentialEnd'] }], v: [{ id: 'A', you: true, arm: 'S', to: 'R', signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', n: 1, color: 'green' }] },
      q: t('You are leaving a residential zone onto the road. Who goes first?', 'Išvažiuojate iš gyvenamosios zonos į kelią. Kas važiuoja pirmas?'),
      a: [t('You – you are turning right', 'Jūs, nes sukate į dešinę'), t('Car B – leaving a residential zone you give way to traffic on the road', 'Automobilis B – išvažiuojant iš gyvenamosios zonos duodamas kelias keliu važiuojantiems'), t('B, only if it is on your right', 'B, bet tik jei jis artėja iš dešinės')],
      c: 1,
      why: t('When leaving a residential zone you must give way to vehicles on the road you are entering and to pedestrians whose path you cross. The other road counts as the main road.', 'Išvažiuodamas iš gyvenamosios zonos vairuotojas privalo duoti kelią keliu važiuojančioms transporto priemonėms ir pėstiesiems, kurių kelią kerta.'),
      ref: 'KET p.177, p.3.14'
    },
    {
      id: 'rul-024', topic: 'rules',
      scene: { type: 'road', lanes: [3, 1], center: 'double', v: [{ id: 'A', you: true, kind: 'quad', color: 'yellow', x: 220, lane: 1, to: 'right', n: 1 }, { x: 380, lane: 2, color: 'grey', to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Lengvasis keturratis / light quadricycle', w: 280 }] },
      q: t('You drive a light quadricycle on a road with three lanes in your direction. Which lane must you normally use?', 'Vairuojate lengvąjį keturratį kelyje su trimis tos pačios krypties juostomis. Kuria juosta paprastai privalote važiuoti?'),
      a: [t('Any lane', 'Bet kuria'), t('The middle lane', 'Vidurine'), t('Only the first lane from the right, as close to its right edge as possible', 'Tik pirmąja nuo dešiniojo krašto, kuo arčiau jos dešiniojo krašto')],
      c: 2,
      why: t('Mopeds and light quadricycles must ride only in the first lane from the right, as far right as possible – except when turning left, making a U-turn, passing an obstacle, or when the first lane is right-turn only and they go straight.', 'Mopedų ir lengvųjų keturračių vairuotojai privalo važiuoti tik pirmąja nuo dešiniojo krašto juosta, kuo arčiau jos krašto, išskyrus atvejus, kai suka į kairę, apsisuka, apvažiuoja kliūtį ar važiuoja tiesiai, kai iš pirmosios juostos leidžiama sukti tik į dešinę.'),
      ref: 'KET p.123'
    },
    {
      id: 'rul-025', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, kind: 'quad', x: 260, to: 'S', n: 1 }], items: [{ type: 'text', x: 300, y: 40, text: 'B1 · keturratis / quadricycle', w: 220 }] },
      q: t('How must a quadricycle be steered?', 'Kaip privalu vairuoti keturratį?'),
      a: [t('With both hands, except when giving a hand signal', 'Abiem rankomis, išskyrus atvejus, kai signalas rodomas ranka'), t('One hand is enough on straight roads', 'Tiesiame kelyje užtenka vienos rankos'), t('Both hands only outside settlements', 'Abiem rankomis tik ne gyvenvietėje')],
      c: 0,
      why: t('Mopeds, motorcycles, tricycles and all kinds of quadricycles must be steered with both hands, except while signalling by hand.', 'Mopedą, motociklą, triratį ir visų rūšių keturračius privalu vairuoti abiem rankomis, išskyrus atvejus, kai signalas rodomas ranka.'),
      ref: 'KET p.19'
    },
    {
      id: 'rul-026', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, kind: 'quad', x: 230, to: 'S' }, { kind: 'ped', at: [330, 280], color: 'orange' }], items: [{ type: 'text', x: 330, y: 330, text: '10 m. / 10 years', w: 120 }] },
      q: t('Your 10-year-old brother wants a ride on your quadricycle. May you take him?', 'Dešimtmetis brolis nori pasivažinėti jūsų keturračiu. Ar galite jį vežti?'),
      a: [t('Yes, if he wears a helmet', 'Taip, jei jis dėvi šalmą'), t('Yes, but only in a residential zone', 'Taip, bet tik gyvenamojoje zonoje'), t('No – children under 12 may not be carried on quadricycles', 'Ne – vaikus iki 12 metų keturračiais vežti draudžiama')],
      c: 2,
      why: t('It is forbidden to carry children under 12 on mopeds, motorcycles (without sidecar), tricycles and all kinds of quadricycles.', 'Draudžiama vežti mopedais, motociklais (be priekabos), triračiais ir visų rūšių keturračiais vaikus iki 12 metų.'),
      ref: 'KET p.195.3'
    },
    {
      id: 'rul-027', topic: 'rules',
      scene: { type: 'illus', name: 'phone', ok: false },
      q: t('While driving you get a call. Which is allowed?', 'Jums vairuojant suskambo telefonas. Kas leidžiama?'),
      a: [t('Hold the phone briefly to your ear', 'Trumpai prisidėti telefoną prie ausies'), t('Answer only while waiting at a red light, holding the phone', 'Atsiliepti laikant telefoną rankoje, bet tik stovint prie raudono šviesoforo signalo'), t('Talk hands-free with the phone fixed in a holder or via the car’s system', 'Kalbėti laisvų rankų įranga, kai telefonas pritvirtintas laikiklyje, ar per automobilio įrangą')],
      c: 2,
      why: t('While taking part in traffic (unless parked) you may not use a phone in your hand. Waiting at a red light is still taking part in traffic. Hands-free with the phone in a dedicated holder, or the car’s own system, is allowed.', 'Dalyvaujant eisme (išskyrus atvejus, kai transporto priemonė stovi) draudžiama naudotis telefonu, laikomu rankoje. Laukimas prie raudono signalo – vis dar dalyvavimas eisme. Leidžiama laisvų rankų įranga, kai telefonas pritvirtintas specialiame laikiklyje, ar transporto priemonės įranga.'),
      ref: 'KET p.20'
    },
    {
      id: 'rul-028', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 300, to: 'S', n: 2 }, { id: 'S', kind: 'ambulance', siren: true, x: 140, to: 'S', n: 1 }], items: [{ type: 'text', x: 300, y: 40, text: '🔊 + 🔵', w: 80 }] },
      explainScene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 300, y: 252, to: 'stop', stopX: 320, n: 1 }, { id: 'S', kind: 'ambulance', siren: true, x: 100, to: 'S', n: 2 }] },
      q: t('An ambulance with blue lights and siren is approaching from behind on a road with one lane in each direction. What must you do?', 'Iš paskos artėja greitoji pagalba su mėlynais švyturėliais ir garso signalu. Kelyje yra po vieną eismo juostą kiekviena kryptimi. Ką privalote daryti?'),
      a: [t('Speed up so you are not in its way', 'Padidinti greitį, kad netrukdytumėte'), t('Immediately move to the right shoulder (or right edge) and stop', 'Nedelsiant pasitraukti į dešinįjį kelkraštį (jei jo nėra – prie dešiniojo važiuojamosios dalies krašto) ir sustoti'), t('Move to the centre line so it can pass on the right', 'Pasislinkti prie vidurio linijos, kad aplenktų iš dešinės')],
      c: 1,
      why: t('You must give way immediately to emergency vehicles using blue lights and a siren. On a road with one lane in your direction, stop on the right shoulder or, if there is none, at the right edge.', 'Privalote nedelsdami duoti kelią specialiosioms transporto priemonėms su mėlynais švyturėliais ir garso signalu. Kelyje su viena juosta jūsų kryptimi sustokite dešiniajame kelkraštyje, o jo nesant – prie dešiniojo važiuojamosios dalies krašto.'),
      ref: 'KET p.12, p.12.1'
    },
    {
      id: 'rul-029', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 140, to: 'ov', n: 1 }, { id: 'B', kind: 'service', x: 280, to: 'S' }] },
      q: t('A slow road-service truck has its orange flashing beacon on. Does it have priority?', 'Lėtai važiuojantis kelių tarnybos sunkvežimis įjungęs oranžinį švyturėlį. Ar jis turi pirmenybę?'),
      a: [t('Yes, like an ambulance', 'Taip, kaip greitoji pagalba'), t('No – the orange beacon only warns of a hazard; it gives no priority', 'Ne – oranžinis švyturėlis tik įspėja apie pavojų, pirmenybės nesuteikia'), t('Yes, but only at intersections', 'Taip, bet tik sankryžose')],
      c: 1,
      why: t('An orange beacon gives no priority; it warns about road works, slow or oversize vehicles or dangerous goods. Take extra care and overtake only where it is allowed and safe.', 'Įjungtas oranžinis švyturėlis nesuteikia pirmenybės, tik įspėja kitus eismo dalyvius apie pavojų (kelio darbai, lėtaeigės ar didelių gabaritų transporto priemonės).'),
      ref: 'KET p.188'
    },
    {
      id: 'rul-030', topic: 'rules',
      scene: { type: 'road', center: 'broken', items: [{ type: 'busstop', x: 400 }], v: [{ id: 'A', you: true, x: 160, to: 'S', n: 2 }, { id: 'B', kind: 'bus', x: 400, signal: 'L', to: 'left', toY: 222, y: 240, n: 1 }], hl: ['busstop'] },
      q: t('In town, a bus is pulling out from a marked stop. What must you do?', 'Gyvenvietėje autobusas pradeda važiuoti iš pažymėtos stotelės. Ką privalote daryti?'),
      a: [t('Give way to the bus', 'Duoti kelią autobusui'), t('Keep going – the bus must wait for a gap', 'Važiuoti – autobusas turi laukti tarpo'), t('Overtake it quickly on the left', 'Greitai jį aplenkti iš kairės')],
      c: 0,
      why: t('In a settlement drivers must give way to a route vehicle (bus, trolleybus) moving off from a marked stop.', 'Gyvenvietėje vairuotojai privalo duoti kelią maršrutiniam transportui, pradedančiam važiuoti iš pažymėtos stotelės.'),
      ref: 'KET p.179'
    },
    {
      id: 'rul-031', topic: 'rules',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', town: false, v: [{ id: 'A', you: true, x: 300, lane: 1, to: 'S' }, { id: 'C', x: 300, lane: 0, color: 'grey', to: 'S' }, { id: 'S', kind: 'police', siren: true, x: 90, lane: 1, to: 'S' }] },
      explainScene: { type: 'road', lanes: [2, 1], center: 'solid', town: false, v: [{ id: 'A', you: true, x: 330, y: 207 }, { id: 'C', x: 330, y: 282, color: 'grey' }, { id: 'S', kind: 'police', siren: true, x: 60, y: 244, to: 'S', n: 1 }] },
      q: t('There are two lanes in your direction and you are in the left one. A police car with blue lights and siren approaches from behind. What should you do?', 'Jūsų kryptimi dvi juostos, jūs – kairiojoje. Iš paskos artėja policijos automobilis su mėlynais švyturėliais ir garso signalu. Ką privalote daryti?'),
      a: [t('Move as far left as possible in your lane and stop', 'Pasitraukti kuo kairiau ir sustoti'), t('Change to the right lane', 'Persirikiuoti į dešiniąją juostą'), t('Keep going at the same speed', 'Važiuoti toliau tuo pačiu greičiu')],
      c: 0,
      why: t('With two or more lanes, drivers in the leftmost lane move as far left as possible and stop; drivers in the other lanes move right and stop. This forms the emergency corridor between the lanes.', 'Kelyje, kuriame viena kryptimi yra dvi ar daugiau eismo juostų, kraštinės kairės juostos vairuotojai pasitraukia kuo kairiau ir sustoja, o kitų juostų – kuo dešiniau ir sustoja. Taip tarp juostų susidaro avarinis koridorius.'),
      ref: 'KET p.12.2'
    },
    {
      id: 'rul-032', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 320, y: 268 }, { kind: 'ped', at: [250, 236], walk: true }, { x: 160, color: 'grey', to: 'S' }], items: [{ type: 'text', x: 320, y: 330, text: '← atbulomis / reversing', w: 170 }] },
      q: t('You are reversing out of a parking spot. Whom must you give way to?', 'Važiuojate atbulomis iš stovėjimo vietos. Kam privalote duoti kelią?'),
      a: [t('Only to pedestrians', 'Tik pėstiesiems'), t('Only to vehicles on your right', 'Tik transporto priemonėms iš dešinės'), t('To all other road users', 'Visiems kitiems eismo dalyviams')],
      c: 2,
      why: t('When reversing a driver must give way to all other road users. Reversing is also forbidden on motorways and expressways.', 'Važiuodamas atbulas vairuotojas privalo duoti kelią kitiems eismo dalyviams. Automagistralėse ir greitkeliuose važiuoti atbulomis draudžiama.'),
      ref: 'KET p.114, p.174.3'
    },
    {
      id: 'rul-033', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 280, to: 'S', y: 234 }, { x: 160, color: 'grey', to: 'S' }, { x: 80, color: 'green', to: 'S' }] },
      q: t('You drive much slower than the speed limit and several cars have queued behind you. What should you do?', 'Važiuojate kur kas lėčiau už leidžiamą greitį, už jūsų susidarė automobilių eilė. Kaip elgsitės?'),
      a: [t('Nothing – they must wait', 'Nieko – jie turi laukti'), t('Keep as far right as possible and let them pass', 'Pasitrauksiu kuo labiau į dešinę ir praleisiu'), t('Turn on the hazard lights and keep going', 'Įjungsiu avarinę šviesos signalizaciją ir važiuosiu')],
      c: 1,
      why: t('A driver going much slower than the speed limit must let faster vehicles behind him pass by keeping as far right as possible; if needed, a slow vehicle must stop to let the queue through.', 'Kur kas lėčiau už leidžiamą greitį važiuojantis vairuotojas privalo praleisti greičiau važiuojančias transporto priemones, pasitraukdamas kuo labiau į dešinę; lėtaeigė transporto priemonė prireikus turi sustoti.'),
      ref: 'KET p.113'
    }
  ]);
})();
