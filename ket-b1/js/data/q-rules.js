(() => {
  const t = (en, lt) => ({ en, lt });
  KET.addQuestions([
    {
      id: 'rul-001', topic: 'rules',
      scene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 360, s: ['pedCrossing'] }], v: [{ id: 'A', you: true, x: 160, to: 'ov', signal: 'L', n: 1 }, { id: 'B', kind: 'truck', x: 290, to: 'S' }], hl: ['zebra'] },
      explainScene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 360, s: ['pedCrossing'] }], v: [{ id: 'A', you: true, x: 160, to: 'S', n: 1 }, { id: 'B', kind: 'truck', x: 290, to: 'S', n: 1 }], hl: ['zebra'] },
      q: t('In which places is overtaking forbidden?', 'Kuriose vietose lenkti draudžiama?'),
      a: [
        t('On a pedestrian crossing, even an empty one', 'Pėsčiųjų perėjoje, net jei joje nieko nėra'),
        t('Where there is more than one lane your way', 'Kur važiavimo kryptimi yra daugiau kaip viena juosta'),
        t('In the yard of a block of flats, even if wide', 'Daugiabučių namų kieme, net jei jis erdvus'),
        t('On a straight road with a broken centre line', 'Tiesiame kelyje su brūkšnine vidurio linija')
      ],
      c: [0, 1, 2],
      why: t('Correct: overtaking is forbidden on pedestrian crossings (p.140.4), where there is more than one lane in your direction (p.140.5), and in residential zones, yards of blocks of flats, car parks and cycle streets (p.140.8). Wrong: a broken centre line with good visibility does not ban overtaking by itself.', 'Teisinga: lenkti draudžiama pėsčiųjų perėjose (p.140.4), kur važiavimo kryptimi daugiau kaip viena eismo juosta (p.140.5), gyvenamosiose zonose, daugiabučių kiemuose, stovėjimo aikštelėse ir dviračių gatvėse (p.140.8). Neteisinga: brūkšninė linija ir geras matomumas lenkti savaime nedraudžia.'),
      ref: 'KET p.140'
    },
    {
      id: 'rul-002', topic: 'rules',
      scene: { type: 'rail', center: 'broken', items: [{ type: 'rail', x: 520 }, { type: 'sign', x: 300, s: ['w_rail'] }, { type: 'dim', x1: 330, x2: 488, text: '? m' }], v: [{ id: 'A', you: true, x: 110, to: 'S' }, { id: 'B', kind: 'quad', x: 220, to: 'S' }], hl: ['rail'] },
      q: t('Near a railway level crossing, from what distance is overtaking forbidden, and from what distance stopping?', 'Kokiu atstumu iki geležinkelio pervažos draudžiama lenkti, o kokiu – sustoti?'),
      a: [
        t('Overtake – 100 m, stop – 50 m', 'Lenkti – 100 m, sustoti – 50 m'),
        t('Overtake – 50 m, stop – 100 m', 'Lenkti – 50 m, sustoti – 100 m'),
        t('Overtake – 100 m, stop – 100 m', 'Lenkti – 100 m, sustoti – 100 m'),
        t('Overtake – 150 m, stop – 50 m', 'Lenkti – 150 m, sustoti – 50 m')
      ],
      c: 0,
      why: t('Correct: overtaking is forbidden on a level crossing and within 100 m before it (p.140.2); stopping and parking on it and closer than 50 m (p.150.1). The other pairs swap or invent the distances.', 'Teisinga: lenkti draudžiama pervažose ir likus 100 m iki jų (p.140.2), o sustoti ir stovėti – pervažose ir arčiau kaip 50 m nuo jų (p.150.1). Kitos poros sukeičia ar išgalvoja atstumus.'),
      ref: 'KET p.140.2, p.150.1'
    },
    {
      id: 'rul-003', topic: 'rules',
      scene: { type: 'road', center: 'solid', v: [{ id: 'A', you: true, x: 150, to: 'S' }, { id: 'B', kind: 'quad', x: 260, to: 'S' }, { x: 520, dir: 'W', color: 'grey', to: 'S' }] },
      q: t('A slow quadricycle is in front of you. The centre line is solid. What should you do?', 'Priekyje lėtai važiuoja keturratis. Kelio viduryje – ištisinė linija. Kaip elgsitės?'),
      a: [
        t('Stay behind it, as the solid line bans overtaking', 'Važiuosiu paskui, nes ištisinė linija draudžia lenkti'),
        t('Overtake quickly while the oncoming lane is still clear', 'Greitai lenksiu, kol priešpriešinė eismo juosta dar laisva'),
        t('Pass it on the right using the road shoulder', 'Apvažiuosiu jį iš dešinės važiuodamas kelkraščiu'),
        t('Overtake it with the hazard warning lights on', 'Lenksiu įjungęs avarinę šviesos signalizaciją')
      ],
      c: 0,
      why: t('Correct: overtaking is forbidden where opposing flows are separated by a solid line (marking 1.1) (p.140.7), and you must keep to the right of it (p.117). Wrong: a clear oncoming lane does not lift the ban. Wrong: passing on the right via the shoulder is forbidden (p.125). Wrong: hazard lights give no right to overtake.', 'Teisinga: lenkti draudžiama, kai priešingų krypčių srautus skiria ištisinė linija (ženklinimas 1.1) (p.140.7), važiuoti reikia dešiniau nuo jos (p.117). Neteisinga: laisva priešpriešinė juosta draudimo nepanaikina. Neteisinga: apvažiuoti iš dešinės kelkraščiu draudžiama (p.125). Neteisinga: avarinė signalizacija teisės lenkti nesuteikia.'),
      ref: 'KET p.117, p.125, p.140.7'
    },
    {
      id: 'rul-004', topic: 'rules',
      scene: { type: 'road', center: 'combo2', v: [{ id: 'A', you: true, x: 130, to: 'ov', n: 1, signal: 'L' }, { id: 'B', kind: 'truck', x: 260, to: 'S' }] },
      q: t('The centre line is solid on the far side and broken on your side. The oncoming lane is clear and visibility is good. May you overtake?', 'Iš priešpriešinio eismo pusės linija ištisinė, o iš jūsų pusės – brūkšninė. Priešpriešinė juosta laisva, matomumas geras. Ar galite lenkti?'),
      a: [
        t('Yes, you may cross it from the broken-line side', 'Taip, ją kirsti galima iš brūkšninės linijos pusės'),
        t('No, a line with any solid part bans it', 'Ne, bet kokia ištisinė dalis tai draudžia'),
        t('Only with the hazard warning lights on', 'Tik įjungus avarinę šviesos signalizaciją'),
        t('Only if the truck is slower than 40 km/h', 'Tik jei sunkvežimis važiuoja lėčiau nei 40 km/h')
      ],
      c: 0,
      why: t('Correct: marking 1.10 bans overtaking only from the solid-line side (p.140.7); from the broken side it may be crossed. Wrong: the solid half on the far side does not bind you. Wrong: hazard lights and the truck’s speed are irrelevant to this rule.', 'Teisinga: ženklinimas 1.10 draudžia lenkti tik iš ištisinės linijos pusės (p.140.7), iš brūkšninės pusės jį kirsti galima. Neteisinga: ištisinė dalis kitoje pusėje jūsų nesaisto. Neteisinga: avarinė signalizacija ir sunkvežimio greitis su šia taisykle nesusiję.'),
      ref: 'KET p.140.7, Annex 3 (1.10)'
    },
    {
      id: 'rul-005', topic: 'rules',
      scene: { type: 'road', lanes: [2, 2], center: 'broken', town: false, v: [{ id: 'A', you: true, x: 140, lane: 0, to: 'S' }, { id: 'B', kind: 'truck', x: 260, lane: 0, to: 'S' }, { id: 'C', x: 240, lane: 1, color: 'green', to: 'S' }] },
      q: t('There are two lanes in your direction. May you overtake by driving into the oncoming lanes?', 'Jūsų kryptimi – dvi eismo juostos. Ar galite lenkti įvažiuodami į priešpriešinio eismo juostas?'),
      a: [
        t('No, with more than one lane in your direction it is banned', 'Ne, kai jūsų kryptimi yra kelios juostos, tai draudžiama'),
        t('Yes, if both oncoming lanes are empty for 300 m', 'Taip, jei abi priešpriešinės juostos tuščios 300 m atstumu'),
        t('Yes, but only outside settlements in daylight', 'Taip, bet tik ne gyvenvietėje šviesiuoju metu'),
        t('Yes, if your left lane is blocked by car C', 'Taip, jei jūsų kairiąją juostą užstoja automobilis C')
      ],
      c: 0,
      why: t('Correct: overtaking means passing by entering the oncoming lane (p.3.9) and is forbidden where there is more than one lane in your direction (p.140.5). On a two-way road with four or more lanes you may not enter the opposite side at all (p.118). The other options invent exceptions.', 'Teisinga: lenkimas – apvažiavimas įvažiuojant į priešpriešinio eismo juostą (p.3.9), o jis draudžiamas, kur važiavimo kryptimi daugiau kaip viena juosta (p.140.5). Dvipusio eismo kelyje iš keturių ir daugiau juostų į priešingą pusę įvažiuoti draudžiama apskritai (p.118). Kiti variantai išgalvoja išimtis.'),
      ref: 'KET p.3.9, p.118, p.140.5'
    },
    {
      id: 'rul-006', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 140, to: 'S', n: 2 }, { id: 'B', x: 280, signal: 'L', to: 'turnL', turnX: 420, n: 1 }] },
      q: t('The car ahead is signalling left and has moved over to turn left. What may you do?', 'Priekyje važiuojantis automobilis rodo kairįjį posūkio signalą ir persirikiavo sukti į kairę. Ką galite daryti?'),
      a: [
        t('Pass it on the right on the carriageway', 'Apvažiuoti jį iš dešinės važiuojamąja dalimi'),
        t('Wait until it clears your lane', 'Palaukti, kol jis atlaisvins eismo juostą'),
        t('Overtake it quickly on the left before it turns', 'Greitai aplenkti jį iš kairės, kol dar nepasuko'),
        t('Sound the horn in town to hurry it', 'Gyvenvietėje duoti garso signalą, kad skubėtų')
      ],
      c: [0, 1],
      why: t('Correct: if the driver ahead signals left and has moved over to turn, you must pass him on the right or wait until he clears the lane (p.137). Wrong: you may not overtake a vehicle signalling left (p.136.2). Wrong: horns are banned in settlements except to avoid an accident (p.88).', 'Teisinga: jei priekyje važiuojantis rodo kairįjį signalą ir yra persirikiavęs posūkiui, privalote jį apvažiuoti iš dešinės arba palaukti, kol jis atlaisvins juostą (p.137). Neteisinga: lenkti transporto priemonės, rodančios kairįjį signalą, negalima (p.136.2). Neteisinga: gyvenvietėje garso signalai draudžiami, išskyrus siekiant išvengti eismo įvykio (p.88).'),
      ref: 'KET p.88, p.136.2, p.137'
    },
    {
      id: 'rul-007', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', x: 120, to: 'ov', signal: 'L', n: 1, color: 'green' }, { id: 'B', you: true, kind: 'quad', x: 260, to: 'S' }] },
      q: t('You are driving the quadricycle (B). Car A has started overtaking you. What must you do?', 'Vairuojate keturratį (B). Automobilis A pradėjo jus lenkti. Ką privalote daryti?'),
      a: [
        t('Not speed up or hinder car A in any other way', 'Nedidinti greičio ir jokiais kitais veiksmais netrukdyti A'),
        t('Keep as close to the right edge as possible', 'Važiuoti kuo arčiau dešiniojo važiuojamosios dalies krašto'),
        t('Speed up so that the manoeuvre is shorter', 'Didinti greitį, kad manevras būtų trumpesnis'),
        t('Move towards the centre line to block it', 'Pasislinkti link vidurio linijos ir užstoti')
      ],
      c: [0, 1],
      why: t('Correct: the driver being overtaken must not hinder overtaking by speeding up or in any other way (p.138), and every driver must keep as close to the right edge as possible (p.119). Wrong: speeding up and moving towards the centre are exactly what p.138 forbids.', 'Teisinga: lenkiamos transporto priemonės vairuotojui draudžiama trukdyti lenkti didinant greitį ar kitais veiksmais (p.138), o kiekvienas vairuotojas privalo važiuoti kuo arčiau dešiniojo krašto (p.119). Neteisinga: greičio didinimas ir slinkimas link vidurio – būtent tai, ką draudžia p.138.'),
      ref: 'KET p.119, p.138'
    },
    {
      id: 'rul-008', topic: 'rules',
      scene: { type: 'road', center: 'solid', town: false, v: [{ id: 'A', you: true, x: 140, to: 'S', y: 260 }, { id: 'B', kind: 'truck', x: 260, to: 'S' }], items: [{ type: 'text', x: 300, y: 278, text: 'Kelkraštis / shoulder', w: 160 }] },
      q: t('May you pass the slow truck on the right using the shoulder?', 'Ar galite apvažiuoti lėtą sunkvežimį iš dešinės kelkraščiu?'),
      a: [
        t('No, passing on the right via the shoulder is forbidden', 'Ne, apvažiuoti iš dešinės važiuojant kelkraščiu draudžiama'),
        t('Yes, if the shoulder is paved and wide enough', 'Taip, jei kelkraštis asfaltuotas ir pakankamai platus'),
        t('Yes, with the right indicator switched on', 'Taip, jei įjungtas dešinysis posūkio signalas'),
        t('Yes, if the truck is slower than 30 km/h', 'Taip, jei sunkvežimis važiuoja lėčiau nei 30 km/h')
      ],
      c: 0,
      why: t('Correct: it is forbidden to pass vehicles going the same way on the right using the shoulder, acceleration or deceleration lane (p.125); slower vehicles are recommended to be passed on the left. Wrong: the shoulder’s width, an indicator or the truck’s speed create no exception.', 'Teisinga: draudžiama apvažiuoti ta pačia kryptimi važiuojančias transporto priemones iš dešinės kelkraščiu, lėtėjimo ar greitėjimo juosta (p.125); lėtesnes rekomenduojama apvažiuoti iš kairės. Neteisinga: kelkraščio plotis, posūkio signalas ar sunkvežimio greitis išimties nesudaro.'),
      ref: 'KET p.125'
    },
    {
      id: 'rul-009', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 150, to: 'S', beam: 'high' }, { id: 'B', x: 290, kind: 'quad', to: 'S' }] },
      q: t('How may you attract the attention of the driver you are about to overtake?', 'Kaip galite atkreipti lenkiamos transporto priemonės vairuotojo dėmesį?'),
      a: [
        t('In a settlement – by flashing your headlights', 'Gyvenvietėje – perjunginėjant žibintų šviesas'),
        t('Outside a settlement – by a short horn signal', 'Ne gyvenvietėje – trumpu garso signalu'),
        t('In a settlement – by a short horn signal', 'Gyvenvietėje – trumpu garso signalu'),
        t('With high beams, even if they dazzle via his mirror', 'Tolimosiomis šviesomis, net jei jos akina per veidrodį')
      ],
      c: [0, 1],
      why: t('Correct: to alert the driver being overtaken you may flash your lights, and outside settlements also use the horn (p.89). Wrong: horns are banned in settlements except to prevent an accident (p.88). Wrong: high beams may not be used as a warning if they can dazzle, even via the mirror (p.90).', 'Teisinga: lenkiamo vairuotojo dėmesiui atkreipti galima perjunginėti šviesas, o ne gyvenvietėse – naudoti ir garso signalą (p.89). Neteisinga: gyvenvietėse garso signalai draudžiami, išskyrus siekiant išvengti eismo įvykio (p.88). Neteisinga: tolimųjų kaip įspėjamojo signalo naudoti negalima, jei jos gali akinti, net per veidrodį (p.90).'),
      ref: 'KET p.88, p.89, p.90'
    },
    {
      id: 'rul-010', topic: 'rules',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', items: [{ type: 'side', x: 430, y: 246, w: 170, h: 40, fill: '#f08a1c' }, { type: 'text', x: 515, y: 268, text: 'Darbai / works', w: 120 }], v: [{ id: 'A', you: true, x: 250, lane: 1, to: 'S', n: 2 }, { id: 'B', x: 330, lane: 0, signal: 'L', to: 'left', n: 1, color: 'green' }, { id: 'C', x: 240, lane: 0, color: 'grey' }] },
      q: t('The right lane is closed ahead and a queue has formed. Car B (first in the queue) signals to move into your lane. What must you do?', 'Priekyje dešinioji juosta uždaryta, susidarė eilė. Pirmasis eilėje automobilis B rodo, kad nori persirikiuoti į jūsų juostą. Ką privalote daryti?'),
      a: [
        t('Let car B, the first in the queue, move in front', 'Leisti pirmajam eilėje automobiliui B persirikiuoti priešais'),
        t('Drive on, as your free lane has priority', 'Važiuoti toliau, nes laisva juosta turi pirmenybę'),
        t('Let every car in the queue move in front', 'Leisti persirikiuoti visiems eilės automobiliams'),
        t('Let in car C, the last one in the queue', 'Leisti persirikiuoti paskutiniam eilėje automobiliui C')
      ],
      c: 0,
      why: t('Correct: when one lane is blocked and a queue forms, each driver in the adjacent lane must let one vehicle – the first in the queue – move in (p.105); the merging driver must make sure he is let in. Wrong: you do not have absolute priority, you need not let the whole queue in, and the rule concerns the first vehicle, not the last.', 'Teisinga: kai vienoje juostoje eismas negalimas ir susidarė eilė, kiekvienas gretima juosta važiuojantis vairuotojas privalo leisti persirikiuoti vienai – pirmajai eilės – transporto priemonei (p.105); persirikiuojantysis turi įsitikinti, kad jam duoda kelią. Neteisinga: besąlygiškos pirmenybės neturite, visos eilės praleisti nereikia, o taisyklė kalba apie pirmąją, ne paskutinę transporto priemonę.'),
      ref: 'KET p.105'
    },
    {
      id: 'rul-011', topic: 'rules',
      scene: { type: 'road', lanes: [3, 1], center: 'double', v: [{ id: 'A', you: true, x: 200, lane: 2, signal: 'R', to: 'right', n: 2 }, { id: 'B', x: 210, lane: 0, signal: 'L', to: 'left', n: 1, color: 'green' }] },
      q: t('You (A) and car B both want to move into the middle lane at the same time. Who must give way?', 'Jūs (A) ir automobilis B vienu metu norite persirikiuoti į vidurinę juostą. Kas turi duoti kelią?'),
      a: [
        t('You (A), to the vehicle on your right', 'Jūs (A) – dešinėje esančiam automobiliui'),
        t('B, because it is moving from the slow lane', 'B – nes jis persirikiuoja iš lėtesnės juostos'),
        t('Whichever driver signalled later', 'Tas vairuotojas, kuris signalą įjungė vėliau'),
        t('Whichever vehicle is driving slower', 'Ta transporto priemonė, kuri važiuoja lėčiau')
      ],
      c: 0,
      why: t('Correct: when vehicles going the same way change lanes at the same time, the driver on the left gives way to the one on the right (p.104). Wrong: the lane B comes from, signal timing (a signal gives no priority, p.87) or speed do not decide this.', 'Teisinga: kai ta pačia kryptimi važiuojančios transporto priemonės persirikiuoja kartu, kelią duoda kairėje esantis dešinėje esančiam (p.104). Neteisinga: nei juosta, iš kurios važiuoja B, nei signalo įjungimo laikas (signalas pirmumo nesuteikia, p.87), nei greitis to nelemia.'),
      ref: 'KET p.87, p.104'
    },
    {
      id: 'rul-012', topic: 'rules',
      scene: { type: 'road', center: 'broken', items: [{ type: 'zebra', x: 330 }, { type: 'sign', x: 290, s: ['pedCrossing'] }], v: [{ id: 'A', you: true, x: 200, signal: 'L', to: 'stop', stopX: 300 }], hl: ['zebra'] },
      q: t('Where is a U-turn forbidden?', 'Kur draudžiama apsisukti?'),
      a: [
        t('On a pedestrian crossing', 'Pačioje pėsčiųjų perėjoje'),
        t('On a bridge or under it', 'Ant tilto arba po tiltu'),
        t('At an unregulated junction', 'Nereguliuojamoje sankryžoje'),
        t('Over a broken centre line', 'Ties brūkšnine linija')
      ],
      c: [0, 1],
      why: t('Correct: U-turns are forbidden on pedestrian crossings, level crossings, in tunnels, on and under bridges, overpasses and viaducts, where visibility is under 100 m in at least one direction, and on roads with a dividing strip except at marked places (p.116). Wrong: an intersection or a broken line does not forbid a U-turn by itself.', 'Teisinga: apsisukti draudžiama pėsčiųjų perėjose, geležinkelio pervažose, tuneliuose, ant tiltų, estakadų, viadukų ir po jais, kur matomumas bent viena kryptimi mažesnis kaip 100 m, keliuose su skiriamąja juosta, išskyrus pažymėtas vietas (p.116). Neteisinga: sankryža ar brūkšninė linija apsisukti savaime nedraudžia.'),
      ref: 'KET p.116'
    },
    {
      id: 'rul-013', topic: 'rules',
      scene: { type: 'view', weather: 'fog', center: 'broken', signs: [{ s: ['w_curveR'], side: 'right', t: 0.4 }] },
      q: t('A U-turn is forbidden where the road can be seen in at least one direction for less than…', 'Apsisukti draudžiama, kai kelias bent viena kryptimi matomas mažiau kaip…'),
      a: [t('50 m', '50 m'), t('100 m', '100 m'), t('150 m', '150 m'), t('300 m', '300 m')],
      c: 1,
      why: t('100 m is correct (p.116.5). 50 m is the visibility limit for stopping in settlements (p.150.12), 300 m is the definition of bad visibility (SEAKĮ art. 2.6), 150 m is the high-beam dipping distance (p.95.2).', '100 m – teisinga (p.116.5). 50 m – sustojimo gyvenvietėse matomumo riba (p.150.12), 300 m – blogo matomumo apibrėžimas (SEAKĮ 2 str. 6 d.), 150 m – tolimųjų perjungimo atstumas (p.95.2).'),
      ref: 'KET p.116.5'
    },
    {
      id: 'rul-014', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 240, signal: 'L', to: 'stop', stopX: 260, n: 2 }, { id: 'B', x: 470, dir: 'W', to: 'S', n: 1, color: 'green' }] },
      q: t('You want to make a U-turn on this road (it is allowed here). Car B is coming towards you. Who goes first?', 'Norite apsisukti šiame kelyje (čia leidžiama). Priešpriešiais važiuoja automobilis B. Kas važiuoja pirmas?'),
      a: [
        t('Car B, as you turn outside a junction', 'Automobilis B, nes sukate ne sankryžoje'),
        t('You, because you signalled first', 'Jūs, nes pirmas įjungėte posūkio signalą'),
        t('You, because car B is still quite far away', 'Jūs, nes automobilis B dar gana toli nuo jūsų'),
        t('Whoever reaches the spot first', 'Tas, kuris pirmas pasieks tą vietą')
      ],
      c: 0,
      why: t('Correct: when turning left or making a U-turn outside an intersection, you must give way to oncoming vehicles going straight or right (p.109). Wrong: signalling gives no priority (p.87); distance and arrival order do not change the duty – if B would have to brake, you are not giving way.', 'Teisinga: sukdamas į kairę ar apsisukdamas ne sankryžoje, vairuotojas privalo duoti kelią priešinga kryptimi tiesiai ar į dešinę važiuojantiems (p.109). Neteisinga: signalas pirmumo nesuteikia (p.87); atstumas ir atvykimo eilė pareigos nekeičia – jei B turėtų stabdyti, jūs kelio nedavėte.'),
      ref: 'KET p.87, p.109'
    },
    {
      id: 'rul-015', topic: 'rules',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, edge: true, v: [{ id: 'A', you: true, x: 300, lane: 0, to: 'S', n: 1 }], items: [{ type: 'text', x: 300, y: 40, text: 'Automagistralė / motorway', w: 200 }, { type: 'text', x: 120, y: 330, text: '↖ Exit missed / pravažiuota nuovaža', w: 240 }] },
      q: t('On a motorway you drove past the exit you needed. Which actions are forbidden?', 'Automagistralėje pravažiavote reikiamą nuovažą. Kurie veiksmai draudžiami?'),
      a: [
        t('Turning round in a gap of the dividing strip', 'Apsisukti skiriamosios juostos tarpe'),
        t('Reversing along the shoulder to the exit', 'Atbulomis kelkraščiu grįžti iki nuovažos'),
        t('Driving on to the next exit and turning there', 'Važiuoti iki kitos nuovažos ir ten apsisukti'),
        t('Stopping to rest in a designated lay-by', 'Sustoti pailsėti tam skirtoje aikštelėje')
      ],
      c: [0, 1],
      why: t('Correct: on motorways and expressways U-turns are banned except at marked turning places, and reversing is banned (p.174.3). Wrong: continuing to the next exit is the correct solution. Wrong: stopping is allowed in specially designated areas (p.174.2).', 'Teisinga: automagistralėse ir greitkeliuose draudžiama apsisukti (išskyrus pažymėtas apsisukimo vietas) ir važiuoti atbulam (p.174.3). Neteisinga: važiuoti iki kitos nuovažos – teisingas sprendimas. Neteisinga: sustoti leidžiama specialiai tam skirtose aikštelėse (p.174.2).'),
      ref: 'KET p.174.2, p.174.3'
    },
    {
      id: 'rul-016', topic: 'rules',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 200, lane: 0, to: 'S' }, { x: 380, lane: 1, color: 'grey', to: 'S' }], items: [{ type: 'sign', x: 90, s: ['motorway'] }, { type: 'text', x: 300, y: 40, text: 'Automagistralė / motorway', w: 200 }] },
      q: t('Which vehicles may NOT use a motorway or expressway?', 'Kuriomis transporto priemonėmis NEGALIMA važiuoti automagistrale ar greitkeliu?'),
      a: [
        t('A heavy-duty quadricycle doing 90 km/h', 'Galinguoju keturračiu, važiuojančiu 90 km/h'),
        t('A light quadricycle in the right lane', 'Lengvuoju keturračiu dešiniąja juosta'),
        t('A motorcycle that can do 120 km/h', 'Motociklu, galinčiu važiuoti 120 km/h'),
        t('A car with a trailer that can do 100 km/h', 'Automobiliu su priekaba, galinčiu važiuoti 100 km/h')
      ],
      c: [0, 1],
      why: t('Correct: all kinds of quadricycles are banned from motorways and expressways, whatever their speed (p.174.1). Wrong: cars, motorcycles, tricycles and cars or motorcycles with trailers may use them if their design or actual speed is at least 60 km/h (p.174.1).', 'Teisinga: visų rūšių keturračiams automagistralėse ir greitkeliuose važiuoti draudžiama, nepriklausomai nuo jų greičio (p.174.1). Neteisinga: automobiliai, motociklai, triračiai, automobiliai ir motociklai su priekabomis gali važiuoti, jei jų konstrukcinis greitis arba greitis dėl techninės būklės ne mažesnis kaip 60 km/h (p.174.1).'),
      ref: 'KET p.174.1'
    },
    {
      id: 'rul-017', topic: 'rules',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout', 'giveway'] }], v: [{ id: 'A', you: true, arm: 'S', to: 'E', n: 1 }] },
      q: t('You enter the roundabout and leave at the first exit. How do you use the indicators?', 'Įvažiuojate į žiedinę sankryžą ir išvažiuojate pirmuoju išvažiavimu. Kaip naudosite posūkio signalus?'),
      a: [
        t('None when entering; the right one before leaving', 'Įvažiuodamas nerodau; prieš išvažiuodamas rodau dešinįjį'),
        t('Right when entering and again before leaving', 'Dešinįjį – ir įvažiuodamas, ir prieš išvažiuodamas'),
        t('Left when entering; none when leaving', 'Įvažiuodamas – kairįjį; išvažiuodamas nerodau'),
        t('None when entering and none when leaving', 'Nerodau nei įvažiuodamas, nei išvažiuodamas')
      ],
      c: 0,
      why: t('Correct: turn signals are not used when entering a roundabout (p.86), but signalling is mandatory before leaving it (p.82.2) and is switched off right after the manoeuvre. The other options either signal on entry or skip the compulsory exit signal.', 'Teisinga: įvažiuojant į žiedinę sankryžą posūkių signalai nerodomi (p.86), o išvažiuojant iš jos signalizuoti privaloma (p.82.2), signalas išjungiamas tuoj po manevro. Kiti variantai arba signalizuoja įvažiuojant, arba praleidžia privalomą išvažiavimo signalą.'),
      ref: 'KET p.82.2, p.86'
    },
    {
      id: 'rul-018', topic: 'rules',
      scene: { type: 'x', v: [{ id: 'A', you: true, arm: 'S', to: 'L', signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', n: 1, color: 'green' }] },
      q: t('At an intersection of equal roads your left indicator has been on for a while. Does it give you priority over car B?', 'Lygiareikšmių kelių sankryžoje jūsų kairysis posūkio signalas įjungtas jau seniai. Ar jis suteikia jums pirmenybę prieš automobilį B?'),
      a: [
        t('No, a signal gives no priority – B goes first here', 'Ne, signalas pirmumo nesuteikia – pirmas važiuoja B'),
        t('Yes, B must let you turn as you signalled', 'Taip, B privalo leisti pasukti, nes signalizuojate'),
        t('Yes, if you signalled before B arrived', 'Taip, jei signalą įjungėte prieš atvykstant B'),
        t('Yes, because B approaches from your left', 'Taip, nes automobilis B artėja iš kairės')
      ],
      c: 0,
      why: t('Correct: a signalling driver gains no priority (p.87); turning left you must give way to oncoming vehicles going straight or right (p.157). Wrong: signal timing does not matter. Wrong: B is oncoming, not from the left – the right-hand rule (p.155) is not what decides here.', 'Teisinga: signalą rodantis vairuotojas pirmumo teisės neįgyja (p.87); sukdami į kairę privalote duoti kelią priešpriešiais tiesiai ar į dešinę važiuojantiems (p.157). Neteisinga: signalo įjungimo laikas nesvarbus. Neteisinga: B važiuoja priešpriešiais, o ne iš kairės – čia lemia ne dešinės taisyklė (p.155).'),
      ref: 'KET p.87, p.157'
    },
    {
      id: 'rul-019', topic: 'rules',
      scene: { type: 'illus', name: 'tow', kind: 'bar', val: '?' },
      q: t('Which statements about a vehicle being towed are correct?', 'Kurie teiginiai apie velkamą transporto priemonę teisingi?'),
      a: [
        t('Hazard lights must be on at any time of day', 'Avarinė signalizacija įjungiama bet kuriuo paros metu'),
        t('If hazards fail, a triangle is fixed at its rear', 'Jai neveikiant, gale tvirtinamas avarinio sustojimo ženklas'),
        t('Hazard lights are needed only in the dark', 'Avarinė signalizacija būtina tik tamsiuoju paros metu'),
        t('A rear fog light may replace the hazards in daylight', 'Dieną galinis rūko žibintas gali pakeisti avarinę signalizaciją')
      ],
      c: [0, 1],
      why: t('Correct: a towed vehicle must have its hazard lights on at any time of day; if they are missing or broken, a warning triangle is fixed at its rear where others can see it (p.216, p.91.5). Wrong: the duty is not limited to darkness. Wrong: a fog light is not a substitute.', 'Teisinga: velkama transporto priemonė bet kuriuo paros metu važiuoja su įjungta avarine šviesos signalizacija; jei jos nėra ar ji neveikia, gale matomoje vietoje tvirtinamas avarinio sustojimo ženklas (p.216, p.91.5). Neteisinga: pareiga neapsiriboja tamsa. Neteisinga: rūko žibintas avarinės signalizacijos nepakeičia.'),
      ref: 'KET p.91.5, p.216'
    },
    {
      id: 'rul-020', topic: 'rules',
      scene: { type: 'illus', name: 'tow', kind: 'rope', val: '? m' },
      q: t('What must the length of a flexible tow rope be?', 'Koks turi būti lanksčios vilkties ilgis?'),
      a: [t('From 1 m to 3 m', 'Nuo 1 m iki 3 m'), t('From 4 m to 6 m', 'Nuo 4 m iki 6 m'), t('Not more than 4 m', 'Ne daugiau kaip 4 m'), t('From 6 m to 8 m', 'Nuo 6 m iki 8 m')],
      c: 1,
      why: t('4–6 m is correct; the rope must also be marked with bright flags (plates) or be brightly coloured and at least 50 mm wide (p.215). “Not more than 4 m” is the rule for a rigid tow bar. 1–3 m and 6–8 m are not KET values.', '4–6 m – teisinga; vilktis turi būti pažymėta ryškiaspalvėmis vėliavėlėmis (skydeliais) arba būti ryškios spalvos ir ne siauresnė kaip 50 mm (p.215). „Ne daugiau kaip 4 m“ – standžios vilkties taisyklė. 1–3 m ir 6–8 m – ne KET reikšmės.'),
      ref: 'KET p.215'
    },
    {
      id: 'rul-021', topic: 'rules',
      scene: { type: 'view', weather: 'snow', center: 'broken', objects: [{ t: 0.35, color: 'red', hazard: true }] },
      q: t('In which cases is towing with a flexible tow rope forbidden?', 'Kuriais atvejais vilkti lanksčia vilktimi draudžiama?'),
      a: [
        t('When part of the road is snowy or icy', 'Kai dalis važiuojamosios dalies apsnigta ar apledėjusi'),
        t('On a road marked as a motorway or expressway', 'Kelyje, pažymėtame „Automagistralė“ ar „Automobilių kelias“'),
        t('When the towed car’s main brakes have completely failed', 'Kai velkamos transporto priemonės pagrindiniai stabdžiai sugedę'),
        t('When towing on a dry, clean road inside a settlement', 'Kai velkama sausu, švariu keliu gyvenvietės teritorijoje')
      ],
      c: [0, 1, 2],
      why: t('Correct: a flexible connection is banned when at least part of the carriageway is snowy or icy, and for a vehicle whose main brakes have failed (p.217.2), and on motorways and expressways (p.217.9, p.174.5). Wrong: a dry road in a settlement is not a ban – only the speed limit applies.', 'Teisinga: lanksčia vilktimi vilkti draudžiama, kai bent dalis važiuojamosios dalies apsnigta ar apledėjusi, ir transporto priemonę su sugedusiais pagrindiniais stabdžiais (p.217.2), taip pat automagistralėse ir greitkeliuose (p.217.9, p.174.5). Neteisinga: sausas kelias gyvenvietėje – ne draudimas, taikomas tik greičio apribojimas.'),
      ref: 'KET p.174.5, p.217'
    },
    {
      id: 'rul-022', topic: 'rules',
      scene: { type: 'road', center: 'none', edge: false, items: [{ type: 'sign', x: 90, s: ['residential'] }], v: [{ id: 'A', you: true, x: 150, to: 'stop', stopX: 250 }, { id: 'P', kind: 'ped', at: [340, 210], rot: 90, walk: true }, { kind: 'ball', at: [390, 236] }] },
      q: t('You are in a residential zone. A pedestrian is walking along the middle of the road. Which statements are correct?', 'Važiuojate gyvenamojoje zonoje. Kelio viduriu eina pėsčiasis. Kurie teiginiai teisingi?'),
      a: [
        t('The pedestrian has priority over all vehicles here', 'Pėsčiasis čia turi pirmumo teisę prieš transporto priemones'),
        t('You may drive at no more than 20 km/h', 'Leidžiama važiuoti ne didesniu kaip 20 km/h greičiu'),
        t('You may overtake a slow cyclist on a wide road', 'Lėtą dviratininką lenkti leidžiama plačiame kelyje'),
        t('The pedestrian must keep to the pavement', 'Pėsčiasis privalo eiti tik šaligatviu')
      ],
      c: [0, 1],
      why: t('Correct: in a residential zone pedestrians may use the whole carriageway and have priority over vehicles (p.175); speed is limited to 20 km/h (p.176.1). Wrong: overtaking is forbidden there (p.176.4). Wrong: pedestrians need not keep to a pavement – they just must not obstruct traffic needlessly.', 'Teisinga: gyvenamojoje zonoje pėstieji gali judėti visa važiuojamąja dalimi ir turi pirmumo teisę prieš transporto priemones (p.175); greitis – ne didesnis kaip 20 km/h (p.176.1). Neteisinga: lenkti ten draudžiama (p.176.4). Neteisinga: pėstieji neprivalo eiti šaligatviu – jie tik neturi be reikalo trukdyti eismui.'),
      ref: 'KET p.175, p.176'
    },
    {
      id: 'rul-023', topic: 'rules',
      scene: { type: 't', missing: 'N', signs: [{ arm: 'S', s: ['residentialEnd'] }], v: [{ id: 'A', you: true, arm: 'S', to: 'R', signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', n: 1, color: 'green' }] },
      q: t('You are leaving a residential zone onto the road. Who goes first?', 'Išvažiuojate iš gyvenamosios zonos į kelią. Kas važiuoja pirmas?'),
      a: [
        t('Car B, because you are leaving a residential zone', 'Automobilis B, nes jūs išvažiuojate iš gyvenamosios zonos'),
        t('You, because you turn right and do not cross B', 'Jūs, nes sukate į dešinę ir B kelio nekertate'),
        t('Car B, but only because it is on your left', 'Automobilis B, bet tik todėl, kad jis iš kairės'),
        t('You, because B is still far from the junction', 'Jūs, nes automobilis B dar toli nuo sankryžos')
      ],
      c: 0,
      why: t('Correct: a driver entering a road from a residential zone must give way to vehicles approaching on it and to pedestrians whose path he crosses (p.177). Wrong: turning right gives no priority; B’s side is not the reason; if B would have to brake, you are not giving way.', 'Teisinga: įvažiuodamas į kelią iš gyvenamosios zonos vairuotojas privalo duoti kelią juo artėjančioms transporto priemonėms ir pėstiesiems, kurių kryptį kerta (p.177). Neteisinga: posūkis į dešinę pirmenybės nesuteikia; B pusė čia ne priežastis; jei B tektų stabdyti, jūs kelio nedavėte.'),
      ref: 'KET p.177'
    },
    {
      id: 'rul-024', topic: 'rules',
      scene: { type: 'road', lanes: [3, 1], center: 'double', v: [{ id: 'A', you: true, kind: 'quad', color: 'yellow', x: 220, lane: 1, to: 'right', n: 1 }, { x: 380, lane: 2, color: 'grey', to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Lengvasis keturratis / light quadricycle', w: 280 }] },
      q: t('You drive a light quadricycle on a road with three lanes in your direction. When may you leave the first lane from the right?', 'Vairuojate lengvąjį keturratį kelyje su trimis tos pačios krypties juostomis. Kada galite nevažiuoti pirmąja nuo dešinės juosta?'),
      a: [
        t('When you are about to turn left at a junction', 'Kai ruošiatės sukti į kairę sankryžoje'),
        t('Going straight when the first lane is for right turns only', 'Važiuojant tiesiai, kai iš pirmosios juostos – tik į dešinę'),
        t('When you want to overtake a slow car ahead of you', 'Kai norite aplenkti priekyje važiuojantį lėtą automobilį'),
        t('When the first lane is busy and moving slowly', 'Kai pirmoji juosta perkrauta ir juda labai lėtai')
      ],
      c: [0, 1],
      why: t('Correct: mopeds and light quadricycles must use only the first lane from the right, except when turning left, making a U-turn, passing an obstacle, going straight when the first lane is right-turn only, or stopping/parking on a one-way road (p.123). Wrong: overtaking a slower car and heavy traffic are not exceptions.', 'Teisinga: mopedų ir lengvųjų keturračių vairuotojai privalo važiuoti tik pirmąja nuo dešinės juosta, išskyrus atvejus, kai suka į kairę, apsisuka, apvažiuoja kliūtį, važiuoja tiesiai, kai iš pirmosios juostos leidžiama sukti tik į dešinę, arba sustoja ar stovi vienpusio eismo kelyje (p.123). Neteisinga: lėtesnio automobilio lenkimas ir perkrautas eismas – ne išimtys.'),
      ref: 'KET p.123'
    },
    {
      id: 'rul-025', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, kind: 'quad', x: 260, to: 'S', n: 1 }], items: [{ type: 'text', x: 300, y: 40, text: 'B1 · keturratis / quadricycle', w: 220 }] },
      q: t('How must a quadricycle be steered?', 'Kaip privalu vairuoti keturratį?'),
      a: [
        t('With both hands, except when giving a hand signal', 'Abiem rankomis, išskyrus atvejus, kai signalas rodomas ranka'),
        t('With one hand on straight roads, two on bends', 'Tiesiame kelyje viena ranka, posūkiuose – dviem'),
        t('With both hands only outside settlements', 'Abiem rankomis tik važiuojant ne gyvenvietėje'),
        t('With both hands only above 30 km/h', 'Abiem rankomis tik važiuojant greičiau kaip 30 km/h')
      ],
      c: 0,
      why: t('Correct: mopeds, motorcycles, tricycles and all kinds of quadricycles must be steered with both hands, except while giving a hand signal (p.19). Wrong: road shape, place and speed create no exceptions.', 'Teisinga: mopedą, motociklą, triratį ir visų rūšių keturračius privalu vairuoti abiem rankomis, išskyrus atvejus, kai signalas rodomas ranka (p.19). Neteisinga: kelio forma, vieta ar greitis išimčių nesudaro.'),
      ref: 'KET p.19'
    },
    {
      id: 'rul-026', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, kind: 'quad', x: 230, to: 'S' }, { kind: 'ped', at: [330, 280], color: 'orange' }], items: [{ type: 'text', x: 330, y: 330, text: '11 m. / 11 years', w: 120 }] },
      q: t('Your 11-year-old brother wants a ride on your quadricycle, which has a passenger seat. May you take him?', 'Vienuolikmetis brolis nori pasivažinėti jūsų keturračiu, kuriame yra keleivio vieta. Ar galite jį vežti?'),
      a: [
        t('No, children under 12 may not ride on it', 'Ne, vaikų iki 12 metų keturračiu vežti negalima'),
        t('Yes, if he wears a motorcycle helmet', 'Taip, jei jis dėvi motociklininko šalmą'),
        t('Yes, but only in a residential zone at 20 km/h', 'Taip, bet tik gyvenamojoje zonoje, važiuojant 20 km/h'),
        t('Yes, if he is taller than 135 cm', 'Taip, jei jis aukštesnis kaip 135 cm')
      ],
      c: 0,
      why: t('Correct: carrying children under 12 on mopeds, motorcycles (except with a sidecar), tricycles and all kinds of quadricycles is forbidden (p.195.3). Wrong: a helmet, a residential zone or height (135 cm is the car child-restraint threshold, p.199) do not lift this ban.', 'Teisinga: draudžiama vežti mopedais, motociklais (išskyrus su priekabomis), triračiais ir visų rūšių keturračiais vaikus iki 12 metų (p.195.3). Neteisinga: šalmas, gyvenamoji zona ar ūgis (135 cm – vaikų prisegimo sistemų automobilyje riba, p.199) šio draudimo nepanaikina.'),
      ref: 'KET p.195.3'
    },
    {
      id: 'rul-027', topic: 'rules',
      scene: { type: 'illus', name: 'phone', ok: false },
      q: t('While driving you get a phone call. Which ways of talking are allowed?', 'Jums vairuojant suskamba telefonas. Kokiu būdu kalbėti leidžiama?'),
      a: [
        t('Hands-free, with the phone in a special holder', 'Laisvų rankų įranga, telefonui esant laikiklyje'),
        t('Through the vehicle’s own built-in system', 'Per transporto priemonėje įrengtą sistemą'),
        t('Phone held in hand while waiting at a red light', 'Telefonu, laikomu rankoje, laukiant prie raudono signalo'),
        t('Phone in hand on loudspeaker in a jam', 'Telefonu rankoje per garsiakalbį spūstyje')
      ],
      c: [0, 1],
      why: t('Correct: hand-held use is banned while taking part in traffic (unless parked), except hands-free with the phone in a special holder or via the vehicle’s equipment (p.20). Wrong: waiting at a red light or in a jam is still taking part in traffic; a loudspeaker does not make hand-held use legal.', 'Teisinga: dalyvaujant eisme (išskyrus kai transporto priemonė stovi) draudžiama naudotis telefonu rankomis, išskyrus laisvų rankų įrangą, kai telefonas pritvirtintas specialiame laikiklyje, ar transporto priemonės įrangą (p.20). Neteisinga: laukimas prie raudono signalo ar spūstyje – vis dar dalyvavimas eisme; garsiakalbis naudojimosi rankomis neleidžia.'),
      ref: 'KET p.20'
    },
    {
      id: 'rul-028', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 300, to: 'S', n: 2 }, { id: 'S', kind: 'ambulance', siren: true, x: 140, to: 'S', n: 1 }], items: [{ type: 'text', x: 300, y: 40, text: '🔊 + 🔵', w: 80 }] },
      explainScene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 300, y: 252, to: 'stop', stopX: 320, n: 1 }, { id: 'S', kind: 'ambulance', siren: true, x: 100, to: 'S', n: 2 }] },
      q: t('An ambulance with blue lights and siren approaches from behind on a road with one lane in each direction. What must you do?', 'Iš paskos artėja greitoji pagalba su mėlynais švyturėliais ir garso signalu. Kelyje – po vieną eismo juostą kiekviena kryptimi. Ką privalote daryti?'),
      a: [
        t('Stop on the right shoulder, or at the right road edge', 'Sustoti dešiniajame kelkraštyje ar prie dešiniojo kelio krašto'),
        t('Speed up so you stay ahead and out of its way', 'Padidinti greitį, kad važiuotumėte priekyje netrukdydami'),
        t('Move to the centre line so it passes on the right', 'Pasislinkti prie vidurio linijos, kad aplenktų iš dešinės'),
        t('Keep going and pull over at the next lay-by', 'Važiuoti toliau ir sustoti artimiausioje aikštelėje')
      ],
      c: 0,
      why: t('Correct: give way immediately; on a road with one lane in your direction stop on the right shoulder or, if there is none, at the right edge of the carriageway (p.12, p.12.1). Wrong: speeding up, moving to the centre or waiting for a lay-by do not give way immediately.', 'Teisinga: kelią duoti privaloma nedelsiant; kelyje su viena juosta jūsų kryptimi sustokite dešiniajame kelkraštyje, o jo nesant – prie dešiniojo važiuojamosios dalies krašto (p.12, p.12.1). Neteisinga: greičio didinimas, slinkimas prie vidurio ar aikštelės laukimas – ne nedelsiamas kelio davimas.'),
      ref: 'KET p.12, p.12.1'
    },
    {
      id: 'rul-029', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 140, to: 'ov', n: 1 }, { id: 'B', kind: 'service', x: 280, to: 'S' }] },
      q: t('A slow road-service truck has its orange flashing beacon on. Which statements are correct?', 'Lėtai važiuojantis kelių tarnybos sunkvežimis įjungęs oranžinį švyturėlį. Kurie teiginiai teisingi?'),
      a: [
        t('The orange beacon gives it no priority', 'Oranžinis švyturėlis pirmenybės nesuteikia'),
        t('You must not hinder its driver’s work', 'Negalima trukdyti jo vairuotojui dirbti'),
        t('It has priority over traffic, like an ambulance', 'Jis turi pirmenybę prieš kitus, kaip greitoji pagalba'),
        t('Overtaking it is banned on any road', 'Jį lenkti draudžiama bet kuriame kelyje')
      ],
      c: [0, 1],
      why: t('Correct: road users must not hinder drivers of vehicles with orange beacons (p.13); the beacon warns of a hazard (works, oversize load) but gives no priority (p.188). Wrong: priority belongs to blue (and red) beacons with a siren (p.12). Wrong: overtaking it is allowed where overtaking is otherwise allowed and safe.', 'Teisinga: eismo dalyviai privalo netrukdyti atlikti pareigų transporto priemonių su oranžiniais švyturėliais vairuotojams (p.13); švyturėlis įspėja apie pavojų (darbai, didžiagabaritis krovinys), bet pirmenybės nesuteikia (p.188). Neteisinga: pirmenybę suteikia mėlyni (ir raudoni) švyturėliai su garso signalu (p.12). Neteisinga: lenkti jį galima ten, kur lenkti leidžiama ir saugu.'),
      ref: 'KET p.12, p.13, p.188'
    },
    {
      id: 'rul-030', topic: 'rules',
      scene: { type: 'road', center: 'broken', items: [{ type: 'busstop', x: 400 }], v: [{ id: 'A', you: true, x: 160, to: 'S', n: 2 }, { id: 'B', kind: 'bus', x: 400, signal: 'L', to: 'left', toY: 222, y: 240, n: 1 }], hl: ['busstop'] },
      q: t('In town, a bus is pulling out from a marked stop. What must you do?', 'Gyvenvietėje autobusas pradeda važiuoti iš pažymėtos stotelės. Ką privalote daryti?'),
      a: [
        t('Give way and let the bus pull out', 'Duoti kelią ir leisti autobusui išvažiuoti'),
        t('Keep going – the bus must wait for a gap', 'Važiuoti – autobusas turi laukti tarpo'),
        t('Overtake it quickly on the left', 'Greitai jį aplenkti iš kairės pusės'),
        t('Give way only if the bus signals left', 'Praleisti tik jei autobusas rodo kairįjį signalą')
      ],
      c: 0,
      why: t('Correct: in a settlement drivers must give way to a route vehicle moving off from a marked stop (p.179); its driver must make sure he is given way (p.180). Wrong: the bus does not wait for a gap; overtaking it as it moves off does not give way; the duty does not depend on its signal (though it must signal, p.82.1).', 'Teisinga: gyvenvietėje vairuotojai privalo duoti kelią maršrutiniam transportui, pradedančiam važiuoti iš pažymėtos stotelės (p.179); jo vairuotojas įsitikina, kad kelias duodamas (p.180). Neteisinga: autobusas tarpo nelaukia; aplenkiant jį pajudantį kelias neduodamas; pareiga nepriklauso nuo jo signalo (nors signalizuoti jis privalo, p.82.1).'),
      ref: 'KET p.179, p.180'
    },
    {
      id: 'rul-031', topic: 'rules',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', town: false, v: [{ id: 'A', you: true, x: 300, lane: 1, to: 'S' }, { id: 'C', x: 300, lane: 0, color: 'grey', to: 'S' }, { id: 'S', kind: 'police', siren: true, x: 90, lane: 1, to: 'S' }] },
      explainScene: { type: 'road', lanes: [2, 1], center: 'solid', town: false, v: [{ id: 'A', you: true, x: 330, y: 207 }, { id: 'C', x: 330, y: 282, color: 'grey' }, { id: 'S', kind: 'police', siren: true, x: 60, y: 244, to: 'S', n: 1 }] },
      q: t('There are two lanes in your direction; you (A) are in the left one, car C in the right one. A police car with blue lights and siren approaches from behind. What must happen?', 'Jūsų kryptimi dvi juostos; jūs (A) – kairiojoje, automobilis C – dešiniojoje. Iš paskos artėja policijos automobilis su mėlynais švyturėliais ir garso signalu. Kaip privaloma elgtis?'),
      a: [
        t('You (A) move as far left as possible and stop', 'Jūs (A) pasitraukiate kuo kairiau ir sustojate'),
        t('Car C moves as far right as possible and then stops', 'Automobilis C pasitraukia kuo dešiniau ir tada sustoja'),
        t('You (A) change into the right lane and stop', 'Jūs (A) persirikiuojate į dešiniąją juostą ir sustojate'),
        t('Both keep going at the same speed and lane', 'Abu važiuojate toliau tuo pačiu greičiu ir juosta')
      ],
      c: [0, 1],
      why: t('Correct: with two or more lanes, drivers in the leftmost lane move as far left as possible and stop, those in the other lanes move as far right as possible and stop – an emergency corridor forms between them (p.12.2). Wrong: changing to the right lane blocks the corridor. Wrong: you must give way immediately (p.12).', 'Teisinga: kelyje su dviem ar daugiau juostų kraštinės kairės juostos vairuotojai pasitraukia kuo kairiau ir sustoja, kitų juostų – kuo dešiniau ir sustoja; tarp jų susidaro avarinis koridorius (p.12.2). Neteisinga: persirikiavimas į dešinę užkiša koridorių. Neteisinga: kelią duoti privaloma nedelsiant (p.12).'),
      ref: 'KET p.12, p.12.2'
    },
    {
      id: 'rul-032', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 320, y: 268 }, { kind: 'ped', at: [250, 236], walk: true }, { x: 160, color: 'grey', to: 'S' }], items: [{ type: 'text', x: 320, y: 330, text: '← atbulomis / reversing', w: 170 }] },
      q: t('Which statements about reversing are correct?', 'Kurie teiginiai apie važiavimą atbulomis teisingi?'),
      a: [
        t('You must give way to all other road users', 'Privalote duoti kelią visiems kitiems eismo dalyviams'),
        t('Reversing on a motorway is forbidden', 'Automagistralėje važiuoti atbulomis draudžiama'),
        t('In town the driver may then be unbelted', 'Gyvenvietėje tada galima neužsisegti diržo'),
        t('You give way only to pedestrians walking behind you', 'Kelią duodate tik už jūsų einantiems pėstiesiems')
      ],
      c: [0, 1, 2],
      why: t('Correct: when reversing the driver must give way to other road users (p.114); reversing is banned on motorways and expressways (p.174.3); in settlements the driver may be unbelted while reversing (p.198). Wrong: the duty covers all road users, not only pedestrians.', 'Teisinga: važiuodamas atbulas vairuotojas privalo duoti kelią kitiems eismo dalyviams (p.114); automagistralėse ir greitkeliuose važiuoti atbulam draudžiama (p.174.3); gyvenvietėse važiuojant atbulomis vairuotojui leidžiama neužsisegti diržo (p.198). Neteisinga: pareiga taikoma visiems eismo dalyviams, ne tik pėstiesiems.'),
      ref: 'KET p.114, p.174.3, p.198'
    },
    {
      id: 'rul-033', topic: 'rules',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 280, to: 'S', y: 234 }, { x: 160, color: 'grey', to: 'S' }, { x: 80, color: 'green', to: 'S' }] },
      q: t('You drive much slower than the speed limit and several cars have queued behind you. What should you do?', 'Važiuojate kur kas lėčiau už leidžiamą greitį, už jūsų susidarė automobilių eilė. Kaip elgsitės?'),
      a: [
        t('Keep as far right as possible and let them pass', 'Pasitrauksiu kuo dešiniau ir juos praleisiu'),
        t('Carry on – they must wait behind you', 'Važiuosiu toliau – jie turi laukti už manęs'),
        t('Switch on the hazard lights and carry on', 'Įjungsiu avarinę signalizaciją ir važiuosiu'),
        t('Wave them past with your left arm out', 'Ištiesta kaire ranka parodysiu, kad lenktų')
      ],
      c: 0,
      why: t('Correct: a driver going much slower than the limit (unless turning left or making a U-turn) must let faster vehicles pass by keeping as far right as possible; a slow vehicle must stop if needed (p.113). Wrong: making them wait breaks p.113 and p.135.3. Wrong: hazard lights are not for this (p.91). Wrong: a left arm out is the left-turn hand signal (p.83) and would mislead them.', 'Teisinga: kur kas lėčiau už leidžiamą greitį važiuojantis vairuotojas (išskyrus sukantį į kairę ar apsisukantį) privalo praleisti greičiau važiuojančius, pasitraukdamas kuo labiau į dešinę; lėtaeigė transporto priemonė prireikus turi sustoti (p.113). Neteisinga: priversti laukti – pažeisti p.113 ir p.135.3. Neteisinga: avarinė signalizacija tam neskirta (p.91). Neteisinga: ištiesta kairė ranka – posūkio į kairę signalas (p.83), jis klaidintų.'),
      ref: 'KET p.83, p.113, p.135.3'
    },
    {
      id: 'rul-101', topic: 'rules',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', v: [{ id: 'A', you: true, kind: 'quad', x: 220, lane: 0, to: 'S' }, { kind: 'bus', x: 400, lane: 0, to: 'S' }, { x: 300, lane: 1, color: 'grey', to: 'S' }], items: [{ type: 'sign', x: 90, s: ['busLane'] }, { type: 'text', x: 520, y: 292, text: 'A+', w: 50 }] },
      q: t('A bus lane is marked with the “A+” symbol. Which of these may drive in it?', 'Eismo juosta maršrutiniam transportui pažymėta simboliu „A+“. Kurie iš šių gali ja važiuoti?'),
      a: [
        t('A light quadricycle', 'Lengvasis keturratis'),
        t('An ordinary moped', 'Paprastas mopedas'),
        t('A quadricycle, not light', 'Keturratis (ne lengvasis)'),
        t('A car with two people', 'Automobilis su 2 žmonėmis')
      ],
      c: [0, 1],
      why: t('Correct: in an “A+” lane, besides route vehicles, bicycles, e-scooters, mopeds and light quadricycles may drive (p.181.1.1). Wrong: ordinary (not light) quadricycles are not on the list. Wrong: cars may use it only in special cases – a taxi with “TAKSI”, 4+ occupants with “4+”, electric cars with the EV symbol, disabled transport (p.181.1.2–181.1.5).', 'Teisinga: juosta su „A+“, be maršrutinio transporto, gali važiuoti dviračiai, elektrinės mikrojudumo priemonės, mopedai ir lengvieji keturračiai (p.181.1.1). Neteisinga: paprasti (ne lengvieji) keturračiai į sąrašą nepatenka. Neteisinga: automobiliai – tik ypatingais atvejais: taksi su užrašu „TAKSI“, 4 ir daugiau žmonių su „4+“, elektromobiliai su jų simboliu, asmenų su negalia vežimas (p.181.1.2–181.1.5).'),
      ref: 'KET p.181, p.181.1'
    },
    {
      id: 'rul-102', topic: 'rules',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, kind: 'quad', x: 260, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Keturratis be kėbulo / quadricycle without body', w: 300 }] },
      q: t('You ride a quadricycle with no body, no roll bars and no seat belts. Which statements are correct?', 'Važiuojate keturračiu be kėbulo, be saugos lankų ir be saugos diržų. Kurie teiginiai teisingi?'),
      a: [
        t('You and your passenger must wear helmets', 'Jūs ir keleivis privalote dėvėti šalmus'),
        t('You must steer it with both hands', 'Jį privalote vairuoti abiem rankomis'),
        t('In a settlement a helmet is not needed', 'Gyvenvietėje šalmas nebūtinas'),
        t('You may carry an 11-year-old who wears a helmet', 'Galite vežti 11 metų vaiką, jei jis dėvi šalmą')
      ],
      c: [0, 1],
      why: t('Correct: driver and passengers of a quadricycle must use motorcyclist protection (helmets, eye protection) unless it has a body/cab or roll bars and seat belts (p.204); quadricycles must be steered with both hands except when signalling by hand (p.19). Wrong: p.204 has no settlement exception. Wrong: children under 12 may not be carried on quadricycles (p.195.3).', 'Teisinga: keturračiu važiuojantys vairuotojas ir keleiviai privalo naudoti motociklininkų apsaugas (šalmus, akių apsaugas), nebent keturratis turi kėbulą (kabiną) ar saugos lankus ir saugos diržus (p.204); keturratį privalu vairuoti abiem rankomis, išskyrus rodant signalą ranka (p.19). Neteisinga: p.204 gyvenvietės išimties nenumato. Neteisinga: vaikų iki 12 metų keturračiais vežti draudžiama (p.195.3).'),
      ref: 'KET p.19, p.195.3, p.204'
    },
    {
      id: 'rul-103', topic: 'rules',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, v: [{ id: 'A', you: true, x: 200, lane: 0, to: 'S' }, { id: 'S', kind: 'ambulance', siren: true, x: 460, lane: 0, dir: 'W', to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Skiriamoji juosta / dividing strip', w: 240 }] },
      q: t('On a road with a dividing strip, an ambulance with blue lights and siren is approaching on the opposite carriageway. What must you do?', 'Kelyje su skiriamąja juosta priešingos krypties važiuojamąja dalimi artėja greitoji pagalba su mėlynais švyturėliais ir sirena. Ką privalote daryti?'),
      a: [
        t('Carry on, as the rule binds only the ambulance’s direction', 'Važiuoti toliau – taisyklė taikoma tik greitosios krypčiai'),
        t('Stop at the right edge of your carriageway', 'Sustoti prie savo važiuojamosios dalies dešiniojo krašto'),
        t('Move to the far left lane and stop there', 'Persirikiuoti į kraštinę kairę juostą ir sustoti'),
        t('Switch on hazard lights and slow to 30 km/h', 'Įjungti avarinę ir sulėtinti iki 30 km/h')
      ],
      c: 0,
      why: t('Correct: on a road with a dividing strip, the duty to pull over and form a corridor applies only to drivers going in the same direction as the emergency vehicle (p.12.3). Wrong: stopping, changing lane or slowing sharply without reason only disrupt your traffic flow.', 'Teisinga: kelyje su skiriamąja juosta pareiga pasitraukti ir sudaryti avarinį koridorių taikoma tik ta pačia kryptimi kaip specialioji transporto priemonė judantiems vairuotojams (p.12.3). Neteisinga: be reikalo sustojus, persirikiavus ar staigiai sulėtinus tik trukdoma savo krypties eismui.'),
      ref: 'KET p.12.3'
    },
    {
      id: 'rul-104', topic: 'rules',
      scene: { type: 'illus', name: 'signal', side: 'R' },
      q: t('Which statements about turn signals are correct?', 'Kurie teiginiai apie posūkių signalus teisingi?'),
      a: [
        t('Required before moving off and before stopping', 'Privalomi prieš pradedant važiuoti ir prieš sustojant'),
        t('If the indicator lights fail, the signal is given by hand', 'Jei posūkių žibintai sugedę, signalas privalo būti rodomas ranka'),
        t('A signalling driver gains priority over others', 'Signalą rodantis vairuotojas įgyja pirmumo teisę'),
        t('They must also be shown when entering a roundabout', 'Juos privaloma rodyti ir įvažiuojant į žiedinę sankryžą')
      ],
      c: [0, 1],
      why: t('Correct: turn signals are compulsory before moving off and before stopping (p.82.1), and by hand if the lights are missing or broken (p.82). Wrong: a signal gives no priority (p.87). Wrong: signals are not shown when entering a roundabout, only before leaving it (p.86, p.82.2).', 'Teisinga: posūkių signalais privaloma įspėti prieš pradedant važiuoti ir prieš sustojant (p.82.1), o jei šviesos signalizacijos nėra ar ji sugedusi, – ranka (p.82). Neteisinga: signalas pirmumo teisės nesuteikia (p.87). Neteisinga: įvažiuojant į žiedinę sankryžą signalai nerodomi, tik prieš išvažiuojant (p.86, p.82.2).'),
      ref: 'KET p.82, p.86, p.87'
    },
    {
      id: 'rul-105', topic: 'rules',
      scene: { type: 'rail', items: [{ type: 'rail', x: 360, barrier: 'down', lights: 'flash' }], v: [{ id: 'A', you: true, x: 150, to: 'stop', stopX: 240 }, { id: 'B', x: 250, color: 'grey' }] },
      q: t('Which actions at a railway level crossing are forbidden?', 'Kurie veiksmai prie geležinkelio pervažos draudžiami?'),
      a: [
        t('Driving round cars that stopped for a train', 'Apvažiuoti traukiniui praleisti sustojusius automobilius'),
        t('Entering it while the barrier begins to lower', 'Įvažiuoti į ją, kai užtvaras pradeda leistis'),
        t('Stopping 10 m from the first rail where there is no barrier', 'Sustoti 10 m nuo pirmojo bėgio, kai nėra užtvaro ir šviesoforo'),
        t('Crossing after checking no train comes, barrier up', 'Pervažiuoti įsitikinus, kad traukinys neartėja')
      ],
      c: [0, 1],
      why: t('Correct: it is forbidden to drive round vehicles stopped before a crossing to let a train pass (p.173.2) and to enter when the barrier is down or starting to lower (p.173.3). Wrong: stopping not closer than 10 m from the first rail is what p.170 requires when there is no stop line, sign, light or barrier. Wrong: crossing after making sure no train is coming is the correct procedure (p.168).', 'Teisinga: draudžiama apvažiuoti prieš pervažą traukiniui praleisti sustojusias transporto priemones (p.173.2) ir įvažiuoti, kai užtvaras nuleistas ar pradeda leistis (p.173.3). Neteisinga: sustoti ne arčiau kaip 10 m nuo pirmojo bėgio – būtent tai reikalauja p.170, kai nėra „Stop“ linijos, ženklo, šviesoforo ar užtvaro. Neteisinga: pervažiuoti įsitikinus, kad traukinys neartėja, – teisinga tvarka (p.168).'),
      ref: 'KET p.168, p.170, p.173'
    },
    {
      id: 'rul-106', topic: 'rules',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', v: [{ id: 'A', you: true, x: 220, lane: 1, signal: 'R', to: 'S' }, { x: 120, lane: 1, color: 'grey' }, { x: 330, lane: 1, color: 'green' }, { x: 440, lane: 1, color: 'blue' }, { x: 170, lane: 0, color: 'grey' }, { x: 280, lane: 0, color: 'yellow' }, { x: 390, lane: 0, color: 'green' }, { x: 500, lane: 0, color: 'blue' }], items: [{ type: 'text', x: 300, y: 40, text: 'Labai intensyvus eismas / very heavy traffic', w: 290 }] },
      q: t('Traffic is very heavy and all lanes are occupied. When may you change lanes?', 'Eismas labai intensyvus, visos eismo juostos užimtos. Kada galite keisti eismo juostą?'),
      a: [
        t('Only when you need to turn, U-turn or stop', 'Tik prireikus pasukti, apsisukti ar sustoti'),
        t('Whenever the neighbouring lane is moving faster', 'Kai tik gretima eismo juosta pradeda judėti greičiau'),
        t('When you want to overtake a slow truck', 'Kai norite aplenkti lėtą sunkvežimį'),
        t('Whenever you signal at least 3 s ahead', 'Kai signalą įjungiate bent 3 s iš anksto')
      ],
      c: 0,
      why: t('Correct: in very heavy traffic with all lanes occupied, changing lanes is allowed only to turn, make a U-turn or stop (p.110). Wrong: a faster neighbouring lane or a slow truck are not reasons. Wrong: signalling does not create a right to change lanes (p.87).', 'Teisinga: kai eismas labai intensyvus ir visos juostos užimtos, keisti eismo juostą leidžiama tik prireikus pasukti, apsisukti ar sustoti (p.110). Neteisinga: greitesnė gretima juosta ar lėtas sunkvežimis – ne priežastis. Neteisinga: signalas teisės keisti juostą nesuteikia (p.87).'),
      ref: 'KET p.87, p.110'
    }
  ]);
})();
