(() => {
  const t = (en, lt) => ({ en, lt });
  const TRUE = t('Which statements are correct?', 'Kurie teiginiai teisingi?');
  const ovScene = (center, aTo, n) => ({ type: 'road', lanes: [1, 1], center, town: false, v: [{ id: 'A', x: 150, to: aTo, you: true, n: n ? 1 : undefined }, { id: 'B', x: 270, kind: 'truck', color: 'grey', to: n ? 'S' : undefined, n: n ? 1 : undefined }] });
  KET.addQuestions([
    {
      id: 'mrk-001', topic: 'markings',
      scene: ovScene('solid', 'ov'),
      explainScene: ovScene('solid', 'S', true),
      q: t('The centre line is a single solid line (1.1). Which manoeuvres are forbidden?', 'Ašinė linija – siaura ištisinė (1.1). Kurie manevrai draudžiami?'),
      a: [t('Overtaking the lorry when the oncoming lane is empty', 'Lenkti sunkvežimį, kai priešpriešinė juosta tuščia'), t('Crossing the line to turn left into a yard', 'Kirsti liniją, kad įsuktumėte į kiemą kairėje'), t('Crossing it to pass a fallen tree blocking your lane', 'Kirsti ją apvažiuojant juostą užvertusį medį'), t('Passing a cyclist in your lane, leaving 1 m', 'Apvažiuoti dviratininką savo juostoje, paliekant 1 m')],
      c: [0, 1],
      why: t('Line 1.1 must not be crossed (except when it marks the carriageway edge or a parking place), so you may neither overtake across it (p.140.7) nor cross it to turn into a yard. Solid lines may be crossed in the exceptional case of a stationary obstacle such as a fallen tree, when you cannot continue otherwise (p.117). Passing a cyclist within your own lane with at least 1.0 m lateral gap does not cross the line (p.126).',
        '1.1 linijos kirsti draudžiama (išskyrus kai ji žymi važiuojamosios dalies kraštą ar stovėjimo vietą), todėl negalima nei lenkti ją kertant (140.7 p.), nei kirsti ją sukant į kiemą. Ištisines linijas leidžiama kirsti išskirtiniu atveju – dėl stacionarios kliūties, pvz., nuvirtusio medžio, kai kitaip važiuoti neįmanoma (117 p.). Dviratininką apvažiuojant savo juostoje ir paliekant ne mažesnį kaip 1,0 m tarpą linija nekertama (126 p.).'),
      ref: 'KET p.117, p.126, p.140.7; Annex 3, marking 1.1'
    },
    {
      id: 'mrk-002', topic: 'markings',
      scene: ovScene('broken', 'ov'),
      explainScene: ovScene('broken', 'ov', true),
      q: t('The centre line is broken (1.5) and the oncoming lane looks clear. When is overtaking still forbidden?', 'Ašinė linija brūkšninė (1.5), priešpriešinė juosta atrodo laisva. Kada lenkti vis tiek draudžiama?'),
      a: [t('The lorry driver is showing the left turn signal', 'Sunkvežimio vairuotojas rodo kairįjį posūkio signalą'), t('A level crossing is 80 m ahead of you', 'Iki geležinkelio pervažos liko 80 m'), t('The vehicle ahead is a lorry over 3.5 t', 'Priekyje važiuoja didesnis kaip 3,5 t sunkvežimis'), t('The driver behind you has started overtaking you', 'Paskui važiuojantis vairuotojas pradėjo lenkti jus')],
      c: [0, 1, 3],
      why: t('Line 1.5 may be crossed from both sides, but before overtaking you must make sure that nobody behind has started to overtake you and that the vehicle ahead is not signalling left (p.136.1–136.2). Overtaking is also forbidden on level crossings and within 100 m before them (p.140.2). That the vehicle ahead is a heavy lorry is no reason not to overtake.',
        '1.5 liniją leidžiama kirsti iš abiejų pusių, tačiau prieš lenkdamas vairuotojas privalo įsitikinti, kad niekas iš paskui važiuojančių nepradėjo jo lenkti ir kad priekyje važiuojantis nerodo kairiojo posūkio signalo (136.1–136.2 p.). Lenkti draudžiama ir geležinkelio pervažose bei likus 100 m iki jų (140.2 p.). Tai, kad priekyje sunkvežimis, lenkimo nedraudžia.'),
      ref: 'KET p.136, p.140.2; Annex 3, marking 1.5'
    },
    {
      id: 'mrk-003', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'double', items: [{ type: 'side', x: 360, y: 104, w: 70, h: 52, fill: '#4a4f57' }, { type: 'text', x: 395, y: 90, text: 'Kiemas / Yard', w: 110 }], v: [{ id: 'A', x: 150, to: 'turnL', turnX: 380, you: true, signal: 'L' }] },
      q: t('Which statements about the double solid line (1.3) are correct?', 'Kurie teiginiai apie dvigubą ištisinę liniją (1.3) teisingi?'),
      a: [t('It separates traffic flows in opposite directions', 'Ji skiria priešingų krypčių transporto srautus'), t('It must not be crossed even to turn into a yard', 'Jos negalima kirsti net norint įsukti į kiemą'), t('It may be crossed when finishing an overtaking', 'Ją galima kirsti, kai baigiate lenkti sunkvežimį'), t('It may be crossed to make a U-turn if no one is coming', 'Ją galima kirsti apsisukant, jei niekas neatvažiuoja')],
      c: [0, 1],
      why: t('Line 1.3 separates opposite flows and forbids driving in the oncoming lanes; it must not be crossed – not to turn left into a yard, not to make a U-turn (Annex 3, 1.3). Crossing from the solid side when finishing overtaking is allowed only for the combined line 1.10, not for 1.3.',
        '1.3 linija skiria priešingų krypčių srautus ir draudžia važiuoti priešpriešinio eismo juostomis; jos kirsti draudžiama – nei sukant į kiemą kairėje, nei apsisukant (3 priedas, 1.3). Kirsti iš ištisinės pusės baigiant lenkti leidžiama tik mišrią 1.10 liniją, bet ne 1.3.'),
      ref: 'KET p.117; Annex 3, markings 1.3, 1.10'
    },
    {
      id: 'mrk-004', topic: 'markings',
      scene: ovScene('combo', 'ov'),
      explainScene: ovScene('combo', 'ov', true),
      q: t('Line 1.10: broken on your side, solid on the oncoming side. Which statements are correct?', '1.10 linija: jūsų pusėje brūkšninė, priešpriešinėje – ištisinė. Kurie teiginiai teisingi?'),
      a: [t('You may cross it to overtake if it is safe', 'Jūs galite ją kirsti lenkdami, jei saugu'), t('Oncoming drivers may cross it only to finish overtaking', 'Priešpriešiniai ją gali kirsti tik baigdami lenkti'), t('Everyone may cross it from both sides at any time', 'Visi ją gali kirsti iš abiejų pusių bet kada'), t('Its solid part forbids overtaking in both directions', 'Jos ištisinė dalis draudžia lenkti abiem kryptimis')],
      c: [0, 1],
      why: t('Line 1.10 may be crossed from the broken side, and from the solid side only when finishing overtaking or passing an obstacle (Annex 3, 1.10; p.140.7). You are on the broken side, so you may overtake. Oncoming drivers are on the solid side: they may not start overtaking, only return. So it is not crossable “from both sides at any time”, and the solid part does not bind you.',
        '1.10 liniją leidžiama kirsti iš brūkšninės pusės, o iš ištisinės – tik baigiant lenkti ar apvažiuoti (3 priedas, 1.10; 140.7 p.). Jūs esate brūkšninėje pusėje, todėl lenkti galite. Priešpriešiniai – ištisinėje pusėje: pradėti lenkti negali, gali tik grįžti. Todėl „iš abiejų pusių bet kada“ – neteisinga, o ištisinė dalis jums negalioja.'),
      ref: 'KET p.140.7; Annex 3, marking 1.10'
    },
    {
      id: 'mrk-005', topic: 'markings',
      scene: ovScene('combo2', 'ov'),
      explainScene: ovScene('combo2', 'S', true),
      q: t('Line 1.10: solid on your side, broken on the oncoming side. Which statement is correct?', '1.10 linija: jūsų pusėje ištisinė, priešpriešinėje – brūkšninė. Kuris teiginys teisingas?'),
      a: [t('You may not start overtaking from this side', 'Pradėti lenkti iš šios pusės jums negalima'), t('You may overtake – the far side is broken', 'Lenkti galite, nes kita linija brūkšninė'), t('You may overtake outside a town if visibility is good', 'Ne gyvenvietėje lenkti galite, jei gerai matosi'), t('You may overtake single vehicles below 30 km/h', 'Galite lenkti pavienes, lėtesnes nei 30 km/h')],
      c: 0,
      why: t('From the solid side line 1.10 may be crossed only when finishing overtaking or passing an obstacle, so you may not start overtaking (p.140.7). The broken line applies to oncoming drivers only. Good visibility outside a town does not change the marking. The “single vehicles below 30 km/h” exception belongs to sign 325 “No overtaking”, not to markings.',
        'Iš ištisinės pusės 1.10 liniją kirsti leidžiama tik baigiant lenkti ar apvažiuoti, todėl pradėti lenkti negalima (140.7 p.). Brūkšninė linija galioja tik priešpriešiais važiuojantiems. Geras matomumas ne gyvenvietėje ženklinimo nepakeičia. Išimtis „pavienes, lėčiau kaip 30 km/h“ priklauso ženklui Nr. 325 „Lenkti draudžiama“, o ne ženklinimui.'),
      ref: 'KET p.140.7; Annex 3, marking 1.10; Annex 1, sign 325'
    },
    {
      id: 'mrk-006', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'combo', town: false, v: [{ id: 'A', x: 260, y: 178, to: 'right', toY: 222, you: true, signal: 'R' }, { id: 'B', x: 160, kind: 'truck', color: 'grey' }] },
      explainScene: { type: 'road', lanes: [1, 1], center: 'combo', town: false, v: [{ id: 'A', x: 260, y: 178, to: 'right', toY: 222, you: true, signal: 'R', n: 1 }, { id: 'B', x: 160, kind: 'truck', color: 'grey', to: 'S', n: 2 }] },
      q: t('You started overtaking legally from the broken side. Now the line beside you is solid. May you return to your lane?', 'Lenkti pradėjote teisėtai iš brūkšninės pusės. Dabar šalia jūsų linija ištisinė. Ar galite grįžti į savo juostą?'),
      a: [t('Yes – when finishing overtaking you may cross it', 'Taip – baigiant lenkti ją kirsti leidžiama'), t('No – stay in that lane until the line ends', 'Ne – važiuokite ta juosta, kol linija baigsis'), t('Only after stopping and letting traffic pass', 'Tik sustoję ir praleidę kitas transporto priemones'), t('Only where both lines become broken again', 'Tik ten, kur abi linijos vėl brūkšninės')],
      c: 0,
      why: t('Line 1.10 may be crossed from the solid side when finishing overtaking or passing (Annex 3, 1.10). Staying in the oncoming lane would be dangerous and is not required; stopping there would be wrong too, and you need not wait for the lines to become broken.',
        '1.10 liniją iš ištisinės pusės leidžiama kirsti baigiant lenkti ar apvažiuoti (3 priedas, 1.10). Likti priešpriešinėje juostoje būtų pavojinga ir nereikalaujama; sustoti ten – taip pat netinka, o laukti, kol abi linijos taps brūkšninės, nebūtina.'),
      ref: 'KET Annex 3, marking 1.10'
    },
    {
      id: 'mrk-007', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], town: false, center: [{ from: 0, to: 360, kind: 'approach' }, { from: 360, to: 600, kind: 'solid' }], v: [{ id: 'A', x: 140, to: 'S', you: true }] },
      q: t('Which statements about the line with long dashes and short gaps are correct?', 'Kurie teiginiai apie liniją ilgais brūkšniais ir trumpais tarpais teisingi?'),
      a: [t('It warns that a solid line is coming up', 'Ji įspėja, kad artėjama prie ištisinės linijos'), t('It may still be crossed from both sides', 'Ją dar leidžiama kirsti iš abiejų pusių'), t('It may be crossed only to finish overtaking', 'Ją leidžiama kirsti tik baigiant lenkti'), t('Its dashes are three times shorter than gaps', 'Jos brūkšniai tris kartus trumpesni už tarpus')],
      c: [0, 1],
      why: t('Line 1.6 (approach line) has dashes three times longer than the gaps; it warns of an upcoming solid line 1.1, 1.3 or 1.10 and may be crossed from both sides (Annex 3, 1.6). “Only to finish overtaking” describes the solid side of 1.10. Dashes three times shorter than the gaps describe the ordinary centre line 1.5.',
        '1.6 linija (artėjimo linija) – brūkšniai tris kartus ilgesni už tarpus; ji įspėja, kad artėjama prie 1.1, 1.3 ar 1.10 ištisinės linijos, ir ją leidžiama kirsti iš abiejų pusių (3 priedas, 1.6). „Tik baigiant lenkti“ – tai 1.10 linijos ištisinė pusė. Brūkšniai tris kartus trumpesni už tarpus – įprasta 1.5 linija.'),
      ref: 'KET Annex 3, markings 1.5, 1.6'
    },
    {
      id: 'mrk-008', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'yellowEdge', x: 180, w: 300 }], v: [{ id: 'A', x: 90, to: 'stop', stopX: 300, you: true, signal: 'R' }] },
      q: t('A solid yellow line runs along the edge. What is forbidden next to it?', 'Kelio krašte – geltona ištisinė linija. Kas prie jos draudžiama?'),
      a: [t('Stopping briefly to let a passenger out', 'Trumpam sustoti išlaipinti keleivį'), t('Leaving the car parked while shopping', 'Palikti automobilį stovėti apsiperkant'), t('Stopping beyond the end of the yellow line', 'Sustoti už geltonos linijos pabaigos'), t('Driving past it without touching the line', 'Važiuoti pro šalį neužvažiuojant ant linijos')],
      c: [0, 1],
      why: t('Yellow solid line 1.4 marks places where stopping AND parking are forbidden, so both a short stop and parking are banned. Beyond the end of the line the ban no longer applies (unless another rule forbids it), and simply driving past is of course allowed.',
        'Geltona ištisinė linija 1.4 žymi vietas, kur draudžiama sustoti IR stovėti, todėl draudžiamas ir trumpas sustojimas, ir stovėjimas. Už linijos pabaigos šis draudimas nebegalioja (jei nedraudžia kita taisyklė), o važiuoti pro šalį, žinoma, leidžiama.'),
      ref: 'KET Annex 3, marking 1.4'
    },
    {
      id: 'mrk-009', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'yellowBroken', x: 180, w: 300 }], v: [{ id: 'A', x: 90, to: 'stop', stopX: 300, you: true, signal: 'R' }] },
      q: t('A broken yellow line runs along the edge. What is allowed next to it?', 'Kelio krašte – geltona brūkšninė linija. Kas prie jos leidžiama?'),
      a: [t('Stopping briefly to let a passenger out', 'Trumpam sustoti išlaipinti keleivį'), t('Stopping to unload a parcel from the boot', 'Sustoti iškrauti siuntinį iš bagažinės'), t('Parking for an hour while you work nearby', 'Valandą stovėti, kol dirbate netoliese'), t('Parking for 10 minutes with hazard lights on', 'Stovėti 10 minučių įjungus avarinę signalizaciją')],
      c: [0, 1],
      why: t('Yellow broken line 1.9 marks places where PARKING is forbidden; stopping is allowed. Stopping means halting no longer than needed to let passengers in/out or to load/unload (SEAKĮ 2.80), so both of those are fine. Anything longer is parking – forbidden, and hazard lights do not change it.',
        'Geltona brūkšninė linija 1.9 žymi vietas, kur draudžiama STOVĖTI; sustoti leidžiama. Sustojimas – sustabdymas ne ilgesniam laikui, negu reikia keleiviams laipinti ar kroviniui krauti (SEAKĮ 2.80), todėl abu šie veiksmai leidžiami. Ilgiau – jau stovėjimas, draudžiamas; avarinė signalizacija to nekeičia.'),
      ref: 'KET Annex 3, marking 1.9; SEAKĮ art. 2.79–2.80'
    },
    {
      id: 'mrk-010', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'zigzag', x: 200, w: 192 }], v: [{ id: 'A', x: 90, to: 'stop', stopX: 290, you: true, signal: 'R' }] },
      q: TRUE,
      a: [t('Parking is forbidden along its whole length', 'Per visą jo ilgį stovėti draudžiama'), t('A short stop to drop a passenger is allowed', 'Trumpai sustoti išlaipinti keleivį leidžiama'), t('It forbids stopping, but parking is allowed', 'Jis draudžia sustoti, bet stovėti leidžiama'), t('Parking is banned only 5 m from its start', 'Stovėti draudžiama tik 5 m nuo jo pradžios')],
      c: [0, 1],
      why: t('The yellow zigzag 1.27 marks the place (side) where parking is forbidden along the whole length of the zigzag. It does not forbid stopping, so a short stop to drop a passenger is allowed. It is not limited to 5 m and does not work “the other way round”.',
        'Geltonas zigzagas 1.27 žymi kelio vietą (pusę), kur per visą zigzago ilgį uždrausta stovėti. Sustoti jis nedraudžia, todėl trumpai sustoti išlaipinti keleivį galima. Draudimas neapsiriboja 5 m ir neveikia „atvirkščiai“.'),
      ref: 'KET Annex 3, marking 1.27'
    },
    {
      id: 'mrk-011', topic: 'markings',
      scene: { type: 'road', lanes: [2, 0], center: 'none', laneLine: 'broken', items: [{ type: 'hatch', x: 250, y: 200, w: 140, h: 44 }], v: [{ id: 'A', x: 120, lane: 0, to: 'left', you: true, signal: 'L' }, { x: 480, lane: 1, color: 'green' }] },
      q: t('What is forbidden regarding a hatched area (1.15)?', 'Kas draudžiama dėl užbrūkšniuoto ploto (1.15)?'),
      a: [t('Driving across it to change lanes', 'Važiuoti per jį persirikiuojant'), t('Stopping on it to let a passenger out', 'Sustoti ant jo išlaipinti keleivį'), t('Overtaking where it separates opposite flows', 'Lenkti, kai jis skiria priešingus srautus'), t('Crossing it to pass a crashed car blocking the lane', 'Kirsti jį apvažiuojant juostą užtvėrusią avariją')],
      c: [0, 1, 2],
      why: t('Marking 1.15 marks traffic islands on which driving is forbidden; stopping on them is forbidden (p.150.13); overtaking is forbidden where 1.15 separates opposite flows (p.140.7). Solid lines and traffic islands may be crossed only in the exceptional case of a stationary obstacle such as an accident that leaves no other way (p.117).',
        '1.15 ženklinimas žymi nukreipimo saleles, kuriomis važiuoti draudžiama; sustoti ant jų draudžiama (150.13 p.); lenkti draudžiama, kai 1.15 skiria priešingų krypčių srautus (140.7 p.). Ištisines linijas ir nukreipimo saleles kirsti leidžiama tik išskirtiniu atveju – dėl stacionarios kliūties, pvz., eismo įvykio, kai kitaip važiuoti neįmanoma (117 p.).'),
      ref: 'KET p.117, p.140.7, p.150.13; Annex 3, marking 1.15'
    },
    {
      id: 'mrk-012', topic: 'markings',
      scene: { type: 'x', lights: [{ arm: 'S', state: 'red' }], v: [{ id: 'A', arm: 'S', d: 100, to: 'S', you: true }] },
      q: t('The traffic light shows red. Where must you stop?', 'Dega raudonas šviesoforo signalas. Kur privalote sustoti?'),
      a: [t('Before the STOP line, if one is marked there', 'Prieš „Stop“ liniją, jei ji ten nubrėžta'), t('Without a line – before the light or the crossing', 'Jei linijos nėra – prieš šviesoforą ar perėją'), t('Right under the light, even if that means passing the line', 'Po pačiu šviesoforu, net jei tektų užvažiuoti už linijos'), t('Anywhere before the junction centre, if not in the way', 'Bet kur iki sankryžos vidurio, jei netrukdote')],
      c: [0, 1],
      why: t('At a prohibiting signal you must stop before the “Stop line” sign and/or the STOP line (marking 1.11); without them – before the traffic light, the crossing carriageway, the pedestrian crossing or cycle crossing, so as not to hinder others (p.165). Driving past the line or into the junction is not allowed.',
        'Esant draudžiamajam signalui privaloma sustoti prieš ženklą „„Stop“ linija“ ir (ar) „Stop“ liniją (1.11 ženklinimas), o jei jų nėra – prieš šviesoforą, kertamą važiuojamąją dalį, pėsčiųjų perėją ar dviračių pervažą taip, kad nekliudytumėte kitiems (165 p.). Važiuoti už linijos ar į sankryžą negalima.'),
      ref: 'KET p.165; Annex 3, marking 1.11'
    },
    {
      id: 'mrk-013', topic: 'markings',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'E', s: ['main'] }, { arm: 'W', s: ['main'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 1 }], caption: t('Across your lane: a line of white triangles', 'Per jūsų juostą – baltų trikampių linija') },
      q: TRUE,
      a: [t('The triangle line shows where to give way', 'Trikampių linija rodo, kur reikia duoti kelią'), t('A single triangle in the lane warns of a main road', 'Trikampis juostoje įspėja apie sankryžą su pagrindiniu'), t('At the triangle line you must stop even if clear', 'Prie trikampių linijos būtina sustoti net laisvame kelyje'), t('The triangle line marks a speed bump ahead', 'Trikampių linija žymi greičio mažinimo kalnelį')],
      c: [0, 1],
      why: t('Marking 1.12 (a line of triangles) shows where you must give way to vehicles on the crossing or joining road; a single triangle 1.18 announces an intersection with a main road. Stopping when the road is clear is required by the STOP line with sign 204, not by triangles. Speed bumps are marked with chequered squares 1.25.',
        '1.12 ženklinimas (iš trikampių sudaryta linija) rodo vietą, kur privaloma duoti kelią kertamuoju ar prisijungiančiuoju keliu važiuojantiems; pavienis trikampis 1.18 praneša, kad artėjama prie sankryžos su pagrindiniu keliu. Sustoti ir laisvame kelyje reikalauja „Stop“ linija su ženklu Nr. 204, o ne trikampiai. Greičio mažinimo priemonės žymimos šachmatų tvarka išdėstytais langeliais 1.25.'),
      ref: 'KET Annex 3, markings 1.12, 1.18, 1.25'
    },
    {
      id: 'mrk-014', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'zebra', x: 400 }], v: [{ id: 'A', x: 160, to: 'stop', stopX: 345, you: true }] },
      q: TRUE,
      a: [t('A “zebra” without lights marks an unregulated crossing', '„Zebras“ be šviesoforo žymi nereguliuojamą perėją'), t('Two lines of rectangles mark an unregulated crossing', 'Dvi stačiakampių linijos žymi nereguliuojamą perėją'), t('Stopping is forbidden within 5 m before it', 'Arčiau kaip 5 m prieš ją sustoti draudžiama'), t('A cycle crossing is marked with the same “zebra”', 'Dviračių pervaža žymima tokiu pačiu „zebru“')],
      c: [0, 2],
      why: t('The “zebra” 1.13.1 marks an unregulated pedestrian crossing; stopping is forbidden on it and within 5 m before it (p.150.4). Two parallel lines of rectangles (1.13.3) mark a crossing regulated by traffic lights. A cycle crossing (1.14) is two parallel lines of squares, not a zebra.',
        '„Zebras“ 1.13.1 žymi nereguliuojamą pėsčiųjų perėją; sustoti draudžiama joje ir arčiau kaip 5 m prieš ją (150.4 p.). Dvi lygiagrečios linijos iš stačiakampių (1.13.3) žymi šviesoforu reguliuojamą perėją. Dviračių pervaža (1.14) – dvi lygiagrečios linijos iš kvadratų, ne „zebras“.'),
      ref: 'KET p.150.4; Annex 3, markings 1.13.1, 1.13.3, 1.14'
    },
    {
      id: 'mrk-015', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'side', x: 0, y: 214, w: 600, h: 3, fill: '#f2c200' }, { type: 'sign', x: 120, s: ['w_works'], key: 'wk' }, { type: 'text', x: 470, y: 120, text: 'Darbai / Works', w: 120 }], v: [{ id: 'A', x: 200, y: 232, to: 'S', you: true }] },
      q: t('At road works a yellow line runs across the white lane lines. Which do you follow?', 'Kelio darbų vietoje geltona linija nubrėžta per baltas eismo juostų linijas. Kuria vadovaujatės?'),
      a: [t('The yellow line, ignoring the white ones', 'Geltona linija, nepaisydami baltųjų'), t('The white lines, as they are permanent', 'Baltomis linijomis, nes jos nuolatinės'), t('Whichever line is closer to the centre', 'Ta linija, kuri arčiau kelio vidurio'), t('Whichever line allows more manoeuvres', 'Ta linija, kuri leidžia daugiau manevrų')],
      c: 0,
      why: t('Yellow lines 1.4 and 1.9 may mark lanes at road works; when used together with white lane lines, you follow the yellow line (Annex 3, 1.4, 1.9). Permanence, position or which one is “more convenient” do not matter.',
        'Geltonos linijos 1.4 ir 1.9 gali žymėti eismo juostas darbų vietoje; kai jos naudojamos kartu su baltomis eismo juostų linijomis, reikia vadovautis geltona linija (3 priedas, 1.4, 1.9). Nuolatinumas, vieta ar „patogumas“ neturi reikšmės.'),
      ref: 'KET Annex 3, markings 1.4, 1.9'
    },
    {
      id: 'mrk-016', topic: 'markings',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', laneLine: 'solid', v: [{ id: 'A', x: 150, lane: 0, to: 'left', you: true, signal: 'L' }, { x: 380, lane: 1, color: 'green' }] },
      explainScene: { type: 'road', lanes: [2, 1], center: 'solid', laneLine: 'solid', v: [{ id: 'A', x: 150, lane: 0, to: 'S', you: true, n: 1 }, { x: 380, lane: 1, color: 'green', to: 'S', n: 1 }] },
      q: t('A solid line separates the two lanes in your direction. Which statements are correct?', 'Dvi jūsų krypties juostas skiria ištisinė linija. Kurie teiginiai teisingi?'),
      a: [t('You may not cross it to change lanes', 'Persirikiuoti ją kertant negalima'), t('You may cross it after signalling in good time', 'Ją kirsti galima laiku įjungus posūkio signalą'), t('You may cross it to pass a stationary obstacle', 'Ją kirsti galima apvažiuojant stacionarią kliūtį'), t('You may cross it as both lanes go the same way', 'Ją kirsti galima, nes juostos tos pačios krypties')],
      c: [0, 2],
      why: t('Solid lines may be crossed only in the cases given in Annex 3 (p.117); line 1.1 also marks lane edges and must not be crossed. A timely signal or the same direction of the lanes changes nothing. Exception (p.117): when continuing in your lane is impossible because of a stationary obstacle (fallen tree, accident, broken-down vehicle).',
        'Ištisines linijas kirsti leidžiama tik 3 priede nurodytais atvejais (117 p.); 1.1 linija žymi ir eismo juostų kraštus – jos kirsti negalima. Laiku įjungtas signalas ar ta pati juostų kryptis nieko nekeičia. Išimtis (117 p.): kai tęsti važiavimą savo juosta neįmanoma dėl stacionarios kliūties (nuvirtęs medis, eismo įvykis, sugedusi transporto priemonė).'),
      ref: 'KET p.117; Annex 3, marking 1.1'
    },
    {
      id: 'mrk-101', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'yellowBroken', x: 150, w: 360 }, { type: 'sign', x: 170, s: ['parking'], key: 'pk' }], v: [{ id: 'A', x: 90, to: 'stop', stopX: 300, you: true, signal: 'R' }], hl: ['sign:pk'] },
      q: t('There is a yellow broken line (1.9) at the edge, but also a “Parking place” sign. May you park there?', 'Krašte – geltona brūkšninė linija (1.9), bet pastatytas ir ženklas „Stovėjimo vieta“. Ar galite čia stovėti?'),
      a: [t('Yes – a road sign prevails over marking', 'Taip – kelio ženklas viršesnis už ženklinimą'), t('No – a yellow line prevails over signs', 'Ne – geltona linija viršesnė už ženklus'), t('No – the stricter of the two requirements applies', 'Ne – taikomas griežtesnis iš dviejų reikalavimų'), t('Only for a short stop to let passengers out', 'Tik trumpam sustoti ir išlaipinti keleivius')],
      c: 0,
      why: t('If the requirements of a sign and of road marking differ, you follow the sign (p.8). Sign 528 “Parking place” therefore allows parking despite line 1.9. Yellow lines prevail only over WHITE lines (Annex 3, 1.4, 1.9), there is no “stricter wins” rule, and limiting yourself to a short stop is unnecessary.',
        'Jeigu kelio ženklo ir kelio ženklinimo reikalavimai skiriasi, reikia vadovautis kelio ženklu (8 p.). Todėl ženklas Nr. 528 „Stovėjimo vieta“ leidžia stovėti nepaisant 1.9 linijos. Geltona linija viršesnė tik už BALTAS linijas (3 priedas, 1.4, 1.9), taisyklės „griežtesnis laimi“ nėra, o apsiriboti trumpu sustojimu nereikia.'),
      ref: 'KET p.8; Annex 1, sign 528; Annex 3, marking 1.9'
    },
    {
      id: 'mrk-102', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'yellowEdge', x: 130, w: 330 }, { type: 'sign', x: 130, s: ['noStop'], key: 'ns' }, { type: 'text', x: 470, y: 300, text: 'linijos pabaiga', w: 120 }], v: [{ id: 'A', x: 70, to: 'S', you: true }], hl: ['sign:ns'] },
      q: t('Sign 332 “No stopping” stands where a yellow solid line (1.4) begins. Until where does the ban apply?', 'Ženklas Nr. 332 „Sustoti draudžiama“ pastatytas ten, kur prasideda geltona ištisinė linija (1.4). Iki kur galioja draudimas?'),
      a: [t('Until the end of the yellow line', 'Iki geltonos linijos pabaigos'), t('Until the next intersection, line or not', 'Iki kitos sankryžos, nepaisant linijos'), t('Until the end of the settlement', 'Iki gyvenvietės pabaigos ženklo'), t('Only for 25 m beyond the sign itself', 'Tik 25 m atstumu už paties ženklo')],
      c: 0,
      why: t('When sign 332 is used together with line 1.4, it applies until the end of that line (Annex 1, sign 332). Without the line its zone would end at the nearest intersection marked with priority/intersection signs or, in a settlement without one, at the settlement end (Annex 1, III ch., p.5). There is no fixed 25 m zone.',
        'Kai ženklas Nr. 332 naudojamas kartu su 1.4 ženklinimo linija, jis galioja iki šios linijos pabaigos (1 priedas, ženklas Nr. 332). Be linijos zona baigtųsi artimiausioje pirmumo ar sankryžos ženklais pažymėtoje sankryžoje, o gyvenvietėje, jei tokios nėra, – gyvenvietės pabaigoje (1 priedo III sk. 5 p.). Fiksuotos 25 m zonos nėra.'),
      ref: 'KET Annex 1, sign 332, III ch. p.5; Annex 3, marking 1.4'
    },
    {
      id: 'mrk-103', topic: 'markings',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', laneLine: 'solid', items: [{ type: 'text', x: 300, y: 266, text: 'A', w: 30 }, { type: 'sign', x: 110, s: ['busLane'], key: 'bl' }], v: [{ id: 'A', x: 170, lane: 1, to: 'S', you: true }, { x: 380, lane: 0, kind: 'bus' }] },
      q: TRUE,
      a: [t('A wide solid line separating an “A” lane must not be crossed', 'Plačios ištisinės linijos, skiriančios „A“ juostą, kirsti negalima'), t('Wide broken line 1.22 shows where you may enter the lane', 'Plati brūkšninė linija 1.22 rodo, kur į juostą leidžiama įvažiuoti'), t('Any car may drive in an “A+” lane outside rush hour', '„A+“ juosta ne piko metu gali važiuoti bet kuris automobilis'), t('An “A” lane may be used by taxis without any symbol', '„A“ juosta gali važiuoti taksi ir be jokio užrašo')],
      c: [0, 1],
      why: t('Wide solid line 1.2 separates a route-transport lane and must not be crossed (except where signs 523/524 do not apply). Wide broken line 1.22 marks the places where entering the lane is allowed. An “A+” lane may be used only by those listed in p.181.1 (e.g. mopeds, light quadricycles, taxis with “TAKSI”, cars with 4+ people with the “4+” symbol), not by any car; taxis need the “TAKSI” inscription with “A+”.',
        'Plati ištisinė linija 1.2 atskiria maršrutiniam transportui skirtą juostą, jos kirsti negalima (išskyrus kai ženklai Nr. 523/524 negalioja). Plati brūkšninė linija 1.22 žymi vietas, kur į juostą leidžiama įvažiuoti. „A+“ juosta gali važiuoti tik 181.1 p. išvardyti (pvz., mopedai, lengvieji keturračiai, taksi su užrašu „TAKSI“, automobiliai su 4+ žmonėmis, kai yra simbolis 4+), ne bet kuris automobilis; taksi reikia užrašo „TAKSI“ kartu su „A+“.'),
      ref: 'KET p.181, p.181.1; Annex 3, markings 1.2, 1.21, 1.22, 1.28'
    },
    {
      id: 'mrk-104', topic: 'markings',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['stop'] }, { arm: 'E', s: ['main'] }, { arm: 'W', s: ['main'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true }], caption: t('In your lane: the inscription STOP, then a wide transverse line', 'Jūsų juostoje – užrašas STOP, toliau plati skersinė linija') },
      q: TRUE,
      a: [t('The STOP inscription announces the STOP line ahead', 'Užrašas „STOP“ praneša, kad artėjama prie „Stop“ linijos'), t('At this STOP line you must stop even on an empty road', 'Prie šios „Stop“ linijos sustoti privaloma net tuščiame kelyje'), t('You must stop right at the STOP inscription itself', 'Sustoti privaloma ties pačiu užrašu „STOP“ ant kelio'), t('This STOP line applies only while a traffic light shows red', 'Ši „Stop“ linija galioja tik tada, kai dega raudonas šviesoforo signalas')],
      c: [0, 1],
      why: t('Inscription 1.19 “STOP” announces line 1.11 used with sign 204 “Stop”. With sign 204 you may not drive on without stopping before the STOP line (or the sign if there is no line), even when the road is clear (Annex 1, sign 204). You stop at the line, not at the inscription; at a traffic light the line applies to a prohibiting signal, but here sign 204 governs.',
        'Užrašas „STOP“ (1.19) praneša, kad artėjama prie 1.11 linijos, naudojamos su ženklu Nr. 204 „Stop“. Esant ženklui Nr. 204 draudžiama važiuoti nesustojus prieš „Stop“ liniją (jei jos nėra – prieš ženklą), net jei kelias laisvas (1 priedas, ženklas Nr. 204). Sustojama prie linijos, ne ties užrašu; šviesoforo atveju linija taikoma draudžiamajam signalui, bet čia galioja ženklas Nr. 204.'),
      ref: 'KET Annex 1, sign 204; Annex 3, markings 1.11, 1.19'
    },
    {
      id: 'mrk-105', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], town: false, center: [{ from: 0, to: 300, kind: 'approach' }, { from: 300, to: 600, kind: 'combo2' }], v: [{ id: 'A', x: 110, to: 'ov', you: true }, { id: 'B', x: 210, kind: 'truck', color: 'grey' }] },
      q: t('Outside a settlement. In which situations is overtaking forbidden?', 'Ne gyvenvietėje. Kuriose situacijose lenkti draudžiama?'),
      a: [t('Line 1.10 with its solid part on your side', '1.10 linija, kurios ištisinė dalis jūsų pusėje'), t('Opposite flows separated by hatched area 1.15', 'Priešingus srautus skiria užbrūkšniuotas plotas 1.15'), t('The centre line is approach line 1.6', 'Ašinė linija – artėjimo linija 1.6'), t('The centre line is 1.5 and you pass a tractor', 'Ašinė linija 1.5, o lenkiate traktorių')],
      c: [0, 1],
      why: t('Overtaking is forbidden where opposite flows are separated by markings 1.1, 1.3, 1.4, 1.10 (from the solid side) and 1.15 (p.140.7). Approach line 1.6 and line 1.5 may be crossed from both sides – but with 1.6 make sure you can finish before the solid line starts. The type of vehicle overtaken does not matter.',
        'Lenkti draudžiama, kur priešingų krypčių srautus skiria 1.1, 1.3, 1.4, 1.10 (iš ištisinės pusės) ir 1.15 ženklinimas (140.7 p.). Artėjimo liniją 1.6 ir liniją 1.5 leidžiama kirsti iš abiejų pusių – tik prie 1.6 įsitikinkite, kad spėsite baigti iki ištisinės linijos. Lenkiamos transporto priemonės rūšis nesvarbi.'),
      ref: 'KET p.140.7; Annex 3, markings 1.5, 1.6, 1.10, 1.15'
    },
    {
      id: 'mrk-106', topic: 'markings',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'side', x: 270, y: 220, w: 70, h: 22, fill: '#2a6dd3' }, { type: 'text', x: 305, y: 300, text: '1.24 · asmens su negalia vieta', w: 210 }], v: [{ id: 'A', x: 120, to: 'stop', stopX: 260, you: true, signal: 'R' }] },
      q: t('A parking space is marked with the symbol of a person in a wheelchair (1.24). Who may stop or park there?', 'Stovėjimo vieta pažymėta asmens vežimėlyje simboliu (1.24). Kas joje gali sustoti ar stovėti?'),
      a: [t('A car showing the “Person with a disability” sign', 'Automobilis su skiriamuoju ženklu „Asmuo su negalia“'), t('A car with a disabled person’s parking card', 'Automobilis su asmens su negalia statymo kortele'), t('Any car, as long as it only stops to let a passenger out', 'Bet kuris automobilis, jei tik trumpam išlaipina keleivį'), t('A taxi waiting with the taximeter switched on', 'Taksi, laukiantis su įjungtu taksometru')],
      c: [0, 1],
      why: t('Marking 1.24 marks a place where only vehicles with the “Person with a disability” sign or a disabled person’s parking card may stop or park (Annex 3, 1.24; p.150.16). Other vehicles – even for a short stop, and taxis too – may not use it. (The taxi exception exists for sign 333, not for this place.)',
        '1.24 ženklinimas žymi vietą, kurioje sustoti ar stovėti gali tik transporto priemonės su skiriamuoju ženklu „Asmuo su negalia“ arba asmens su negalia automobilio statymo kortele (3 priedas, 1.24; 150.16 p.). Kitoms – net trumpam sustoti, taip pat ir taksi – negalima. (Išimtis taksi yra ženklui Nr. 333, o ne šiai vietai.)'),
      ref: 'KET p.150.16; Annex 3, marking 1.24'
    }
  ]);
})();
