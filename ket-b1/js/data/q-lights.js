(() => {
  const t = (en, lt) => ({ en, lt });
  const allLights = (state, extra = {}) => ['S', 'W', 'N', 'E'].map((arm) => Object.assign({ arm, state }, extra[arm] || {}));
  const TRUE = t('Which statements are correct?', 'Kurie teiginiai teisingi?');
  const WHERE = t('In which directions may you drive at this signal of the traffic controller?', 'Kuriomis kryptimis galite važiuoti esant tokiam reguliuotojo signalui?');
  const DIR = {
    S: t('Straight on', 'Tiesiai'),
    R: t('To the right', 'Į dešinę'),
    L: t('To the left', 'Į kairę'),
    U: t('Make a U-turn', 'Apsisukti')
  };

  KET.addQuestions([
    {
      id: 'lig-001', topic: 'lights', ref: 'KET p.73.8, 167',
      scene: { type: 'view', light: { state: 'redyellow', t: 0.25 }, objects: [{ t: 0.3, color: 'green', brake: true }] },
      q: t('Red and yellow are lit together. Which statements are correct?', 'Kartu dega raudonas ir geltonas signalai. Kurie teiginiai teisingi?'),
      a: [
        t('Moving off is still forbidden now', 'Pradėti važiuoti dar draudžiama'),
        t('The green light will come on soon', 'Netrukus užsidegs žalias signalas'),
        t('You may move off if the junction is empty', 'Galima pajudėti, jei sankryža tuščia'),
        t('The light is faulty, so follow the signs', 'Šviesoforas sugedęs – vadovautis ženklais')
      ],
      c: [0, 1],
      why: t('Correct: red and yellow together forbid movement and inform that the green signal will come on soon (p.73.8). Wrong: an empty junction does not allow moving off on a prohibiting signal; you switch to the signs only when the lights are off or flash yellow (p.167).',
        'Teisinga: kartu įjungti raudonas ir geltonas signalai draudžia eismą ir informuoja, kad netrukus bus įjungtas žalias (73.8 p.). Neteisinga: tuščia sankryža neleidžia pajudėti degant draudžiamajam signalui; ženklais vadovaujamasi tik kai šviesoforas išjungtas ar mirksi geltonai (167 p.).')
    },
    {
      id: 'lig-002', topic: 'lights', ref: 'KET p.73.9, 154, 167',
      scene: { type: 'x', lights: allLights('flash'), signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'N', s: ['giveway'] }, { arm: 'E', s: ['main'] }, { arm: 'W', s: ['main'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 1 }], hl: ['sign:S'] },
      q: t('All the lights flash yellow. Which statements are correct?', 'Visi šviesoforai mirksi geltonai. Kurie teiginiai teisingi?'),
      a: [
        t('B goes first – it is on the main road', 'B važiuoja pirmas – jis pagrindiniame kelyje'),
        t('The junction counts as unregulated now', 'Sankryža dabar laikoma nereguliuojama'),
        t('You go first – B comes from your left', 'Jūs važiuojate pirmas – B atvažiuoja iš kairės'),
        t('Flashing yellow forbids everyone to drive', 'Mirksintis geltonas draudžia važiuoti visiems')
      ],
      c: [0, 1],
      why: t('Correct: flashing yellow allows movement and means the junction is unregulated (p.73.9), so the signs apply (p.167): you have Give way and B is on the main road (p.154). Wrong: the right-hand rule does not apply where priority signs stand; flashing yellow does not forbid driving.',
        'Teisinga: mirksintis geltonas leidžia eismą ir informuoja, kad sankryža nereguliuojama (73.9 p.), todėl galioja ženklai (167 p.): jums – „Duoti kelią“, o B važiuoja pagrindiniu keliu (154 p.). Neteisinga: kur yra pirmumo ženklai, dešinės rankos taisyklė netaikoma; mirksintis geltonas važiuoti nedraudžia.')
    },
    {
      id: 'lig-003', topic: 'lights', ref: 'KET p.29, 166',
      scene: { type: 'view', light: { state: 'yellow', t: 0.55 } },
      q: t('The light turns yellow when you could stop at the stop line only by braking sharply. Which statements are correct?', 'Užsidega geltonas, kai prie „Stop“ linijos sustoti galėtumėte tik staigiai stabdydami. Kurie teiginiai teisingi?'),
      a: [
        t('You may continue through the junction', 'Galite važiuoti per sankryžą toliau'),
        t('The same applies when a controller raises his arm', 'Tas pats galioja reguliuotojui pakėlus ranką'),
        t('The same exception applies when red comes on', 'Ta pati išimtis galioja užsidegus raudonam'),
        t('You must brake sharply and stop at the line', 'Privalote staigiai stabdyti ir sustoti prie linijos')
      ],
      c: [0, 1],
      why: t('Correct: a driver who could stop only by sharp braking when yellow comes on – or when the controller raises his arm – may continue (p.29, 166). Wrong: there is no such exception for red; KET does not require emergency braking at yellow.',
        'Teisinga: vairuotojas, kuris užsidegus geltonam signalui ar reguliuotojui pakėlus ranką aukštyn galėtų sustoti tik staigiai stabdydamas, gali važiuoti toliau (29, 166 p.). Neteisinga: raudonam signalui tokios išimties nėra; staigiai stabdyti degant geltonam KET nereikalauja.')
    },
    {
      id: 'lig-004', topic: 'lights', ref: 'KET p.73.7, 165, 166',
      scene: { type: 'light', lights: [{ state: 'yellow' }] },
      q: t('You are still far from the junction when steady yellow comes on. What must you do?', 'Esate dar toli nuo sankryžos, kai užsidega nemirksintis geltonas. Ką privalote daryti?'),
      a: [
        t('Stop in front of the stop line', 'Sustoti prieš „Stop“ liniją'),
        t('Speed up and get through in time', 'Padidinti greitį ir spėti pravažiuoti'),
        t('Go on – yellow is only a warning', 'Važiuoti – geltonas tik įspėja'),
        t('Go on if the junction looks empty', 'Važiuoti, jei sankryža atrodo tuščia')
      ],
      c: 0,
      why: t('Stop at the line: steady yellow forbids movement and warns that the signals will change (p.73.7); only drivers who could stop solely by sharp braking may continue (p.166) – you are far away. Wrong: speeding up breaks the rule; yellow is a prohibiting signal, not just a warning; an empty junction is no exception.',
        'Sustoti prie linijos: nemirksintis geltonas draudžia eismą ir įspėja, kad signalai keisis (73.7 p.); važiuoti toliau gali tik tie, kurie galėtų sustoti tik staigiai stabdydami (166 p.) – jūs dar toli. Neteisinga: greičio didinimas – pažeidimas; geltonas yra draudžiamasis signalas, ne vien įspėjimas; tuščia sankryža išimties nesudaro.')
    },
    {
      id: 'lig-005', topic: 'lights', ref: 'KET p.73.3, 73.9',
      scene: { type: 'light', lights: [{ state: 'greenflash' }] },
      q: t('What does a flashing green light mean?', 'Ką reiškia mirksintis žalias signalas?'),
      a: [
        t('You may go, but the signals will change soon', 'Važiuoti galima, bet signalai netrukus keisis'),
        t('You must stop at once at the stop line', 'Privalote nedelsiant sustoti prie linijos'),
        t('The junction is unregulated – follow signs', 'Sankryža nereguliuojama – vadovautis ženklais'),
        t('You may go, but only straight on', 'Važiuoti galima, bet tik tiesiai')
      ],
      c: 0,
      why: t('Flashing green permits movement and warns that its time is ending and the signals will soon change (p.73.3). Wrong: it does not order an immediate stop; “unregulated” is the meaning of flashing YELLOW (p.73.9); it does not limit the directions.',
        'Mirksintis žalias leidžia eismą ir informuoja, kad jo laikas baigiasi ir netrukus signalai pasikeis (73.3 p.). Neteisinga: jis nereikalauja nedelsiant sustoti; „nereguliuojama“ reiškia mirksintis GELTONAS (73.9 p.); kryptys juo neribojamos.')
    },
    {
      id: 'lig-006', topic: 'lights', ref: 'KET p.76',
      scene: { type: 'x', lights: allLights('red', { S: { plate: 'greenArrow' }, W: { state: 'green' }, E: { state: 'green' } }), v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 1 }], hl: ['light:S'] },
      q: t('Your light is red with a green-arrow plate. You want to turn right. What must you do?', 'Jums dega raudonas, šalia – lentelė su žalia rodykle. Norite sukti į dešinę. Ką privalote daryti?'),
      a: [
        t('Stop at the stop line before turning', 'Prieš sukdami sustoti prie „Stop“ linijos'),
        t('Let B, driving on green, pass first', 'Praleisti pagal žalią važiuojantį B'),
        t('Turn without stopping, as the plate allows it', 'Sukti nesustojus, nes lentelė tai leidžia'),
        t('Wait for green, as the plate is for buses', 'Laukti žalio, nes lentelė skirta autobusams')
      ],
      c: [0, 1],
      why: t('Correct: the green-arrow plate allows a right turn on red only after stopping at the stop line, and only without hindering vehicles and pedestrians whose path you cross – here B (p.76). Wrong: turning without stopping is a violation; the plate applies to all drivers, not only buses.',
        'Teisinga: lentelė su žalia rodykle leidžia sukti į dešinę degant raudonam tik sustojus prie „Stop“ linijos ir netrukdant transporto priemonėms bei pėstiesiems, kurių kryptį kertate – čia B (76 p.). Neteisinga: sukti nesustojus – pažeidimas; lentelė galioja visiems vairuotojams, ne tik autobusams.')
    },
    {
      id: 'lig-007', topic: 'lights', ref: 'KET p.73.2, 76, 163',
      scene: { type: 'x', lights: allLights('red', { S: { arrow: 'R' }, W: { state: 'green' }, E: { state: 'green' } }), v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'green', n: 1 }], hl: ['light:S'] },
      q: t('The green arrow in the additional section is on, the main light is red. Which statements are correct?', 'Dega žalia papildomos sekcijos rodyklė, pagrindinis signalas – raudonas. Kurie teiginiai teisingi?'),
      a: [
        t('You may turn right in the arrow’s direction', 'Galite sukti į dešinę rodyklės kryptimi'),
        t('You must give way to B moving on green', 'Privalote praleisti pagal žalią važiuojantį B'),
        t('Driving on the arrow, you have priority over B', 'Važiuodami pagal rodyklę turite pirmumą prieš B'),
        t('You must first stop as at a green-arrow plate', 'Privalote sustoti kaip prie lentelės su rodykle')
      ],
      c: [0, 1],
      why: t('Correct: a green arrow in the additional section allows movement in its direction (p.73.2), but with red on you give way to road users moving on green from other directions (p.163). Wrong: the arrow gives no priority; the compulsory stop applies to the green-arrow PLATE (p.76), not to a lit additional section.',
        'Teisinga: žalia rodyklė papildomoje sekcijoje leidžia važiuoti jos kryptimi (73.2 p.), tačiau kai kartu dega raudonas, privalote duoti kelią iš kitų krypčių pagal leidžiamąjį signalą judantiems (163 p.). Neteisinga: rodyklė pirmumo nesuteikia; privalomas sustojimas taikomas LENTELEI su žalia rodykle (76 p.), o ne degančiai papildomai sekcijai.')
    },
    {
      id: 'lig-008', topic: 'lights', ref: 'KET p.73.2, 73.11, 76',
      scene: { type: 'light', lights: [{ state: 'red', arrowOff: 'R' }] },
      q: t('The main light is red and the arrow section is not lit. You want to turn right. What do you do?', 'Pagrindinis signalas raudonas, papildoma sekcija nedega. Norite sukti į dešinę. Ką darote?'),
      a: [
        t('Wait – an unlit section permits nothing', 'Laukiate – nedeganti sekcija nieko neleidžia'),
        t('Turn right carefully if nobody is coming', 'Atsargiai sukate, jei niekas neatvažiuoja'),
        t('Stop at the line, then turn as at a plate', 'Sustojate prie linijos ir sukate kaip ties lentele'),
        t('Turn right, giving way to pedestrians only', 'Sukate, praleisdami tik pėsčiuosius')
      ],
      c: 0,
      why: t('Wait: only a LIT green arrow permits movement (p.73.2); red forbids movement (p.73.11). Wrong: an empty road does not change a red signal; the stop-and-turn rule belongs to the green-arrow plate (p.76), which is not here; giving way to pedestrians does not make a turn on red legal.',
        'Laukiate: eismą leidžia tik DEGANTI žalia rodyklė (73.2 p.), o raudonas draudžia eismą (73.11 p.). Neteisinga: tuščias kelias raudono signalo nekeičia; „sustok ir suk“ taisyklė taikoma lentelei su žalia rodykle (76 p.), kurios čia nėra; pėsčiųjų praleidimas posūkio degant raudonam neįteisina.')
    },
    {
      id: 'lig-009', topic: 'lights', ref: 'KET p.150.4, 165',
      scene: { type: 'view', light: { state: 'red', t: 0.3 }, caption: t('No stop line, no “Stop line” sign', 'Nėra „Stop“ linijos nei ją nurodančio ženklo') },
      q: t('Where must you stop on red here?', 'Kur čia privalote sustoti degant raudonam?'),
      a: [
        t('In front of the traffic light itself', 'Prieš patį šviesoforą, jo neprivažiavę'),
        t('In front of a pedestrian crossing there', 'Prieš ten esančią pėsčiųjų perėją'),
        t('On the pedestrian crossing, if it is empty', 'Pėsčiųjų perėjoje, jei ji tuščia'),
        t('Just past the light, to see it better', 'Už šviesoforo, kad geriau matytumėte')
      ],
      c: [0, 1],
      why: t('Correct: without a stop line or a “Stop line” sign you stop in front of the traffic light, the crossing or adjoining carriageway, the pedestrian crossing or cycle crossing, without hindering others (p.165). Wrong: stopping on a pedestrian crossing is forbidden (p.150.4); stopping beyond the light means you have already passed a red signal.',
        'Teisinga: nesant „Stop“ linijos ar ją nurodančio kelio ženklo, sustojama prieš šviesoforą, kertamą ar prisijungiančią važiuojamąją dalį, pėsčiųjų perėją ar dviračių pervažą, netrukdant kitiems (165 p.). Neteisinga: sustoti pėsčiųjų perėjoje draudžiama (150.4 p.); sustoję už šviesoforo jau būtumėte pravažiavę raudoną signalą.')
    },
    {
      id: 'lig-010', topic: 'lights', ref: 'KET p.161, 162',
      scene: { type: 'x', lights: allLights('red', { W: { state: 'green' }, E: { state: 'green' } }), v: [{ id: 'A', at: [318, 192], rot: -110, you: true, signal: 'L', path: 'M318,192 Q312,176 288,176 L-120,176', n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }], hl: ['v:A'] },
      q: t('You entered on green and stopped in the middle to turn left. Now your light is red. Which statements are correct?', 'Įvažiavote degant žaliam ir sustojote sankryžos viduryje sukti į kairę. Dabar jums dega raudonas. Kurie teiginiai teisingi?'),
      a: [
        t('You may leave in your intended direction', 'Galite išvažiuoti numatyta kryptimi'),
        t('B, now on green, must let you finish first', 'B, kuriam žalias, privalo leisti jums baigti'),
        t('You must stay put until your next green', 'Privalote stovėti iki kito žalio signalo'),
        t('You must reverse back behind the stop line', 'Privalote grįžti atbulomis už linijos')
      ],
      c: [0, 1],
      why: t('Correct: a driver who entered on a permitting signal may leave in the intended direction whatever the light shows (p.162), and drivers who now get green must give way to such vehicles (p.161). Wrong: waiting in the middle blocks the junction; reversing in a junction is dangerous and not required. (Exception: if a stop line stands before further lights inside the junction, each light must be obeyed.)',
        'Teisinga: įvažiavęs pagal leidžiamąjį signalą vairuotojas gali išvažiuoti numatyta kryptimi, kad ir koks būtų signalas (162 p.), o tie, kuriems užsidegė žalias, privalo jį praleisti (161 p.). Neteisinga: stovėdami viduryje užblokuotumėte sankryžą; važiuoti atbulomis sankryžoje pavojinga ir nereikalaujama. (Išimtis: jei sankryžoje prieš kitus šviesoforus yra „Stop“ linija, reikia paisyti kiekvieno šviesoforo.)')
    },
    {
      id: 'lig-011', topic: 'lights', ref: 'KET p.73.1, 157',
      scene: { type: 'x', lights: allLights('red', { S: { state: 'green' }, N: { state: 'green' } }), v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L', n: 2 }, { id: 'B', arm: 'N', to: 'S', color: 'blue', n: 1 }], hl: ['v:B'] },
      q: t('You and B both have a green circle. You turn left. Which statements are correct?', 'Jums ir B dega žalias skritulio signalas. Jūs sukate į kairę. Kurie teiginiai teisingi?'),
      a: [
        t('B goes first, then you turn', 'B važiuoja pirmas, jūs sukate po jo'),
        t('Green also lets you turn left here', 'Žalias leidžia čia sukti ir į kairę'),
        t('You go first, as you both have green', 'Važiuojate pirmas, nes abiem žalias'),
        t('A left turn needs a separate green arrow', 'Sukti į kairę galima tik pagal rodyklę')
      ],
      c: [0, 1],
      why: t('Correct: a green circle allows all directions, including left and a U-turn (p.73.1), but turning left you must give way to oncoming traffic going straight or right (p.157). Wrong: having green does not cancel p.157; no separate arrow is needed for a left turn on a green circle.',
        'Teisinga: žalias skritulio signalas leidžia važiuoti visomis kryptimis, taip pat į kairę ir apsisukti (73.1 p.), tačiau sukdami į kairę praleidžiate priešpriešiais tiesiai ar į dešinę važiuojančius (157 p.). Neteisinga: žalias signalas 157 p. nepanaikina; sukant į kairę degant žaliam skrituliui atskiros rodyklės nereikia.')
    },
    {
      id: 'lig-012', topic: 'lights', ref: 'KET p.28, 88, 161',
      scene: { type: 'x', zebra: ['N'], lights: allLights('red', { S: { state: 'green' }, N: { state: 'green' } }), v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { at: [262, 134], rot: 0, kind: 'ped', walk: true, path: 'M262,134 L380,134', n: 1 }] },
      q: t('Your light has just turned green; a pedestrian is still finishing crossing ahead. Which statements are correct?', 'Jums ką tik užsidegė žalias, o pėsčiasis dar baigia pereiti kelią priekyje. Kurie teiginiai teisingi?'),
      a: [
        t('You must let the pedestrian finish crossing', 'Privalote leisti pėsčiajam baigti pereiti'),
        t('You must also let vehicles finish leaving', 'Taip pat praleidžiate baigiančius išvažiuoti'),
        t('He broke the rules, so you may drive on', 'Jis pažeidė taisykles, todėl galite važiuoti'),
        t('A short horn signal to hurry him is allowed', 'Galima paskubinti jį trumpu garso signalu')
      ],
      c: [0, 1],
      why: t('Correct: when your light turns green you must let pedestrians finish crossing and let vehicles leave the junction in their intended direction (p.28, 161). Wrong: a pedestrian who stepped out on his green is not breaking the rules; in a settlement the horn may be used only to prevent an accident (p.88).',
        'Teisinga: užsidegus leidžiamajam signalui privalote praleisti baigiančius pereiti pėsčiuosius ir iš sankryžos numatyta kryptimi išvažiuojančias transporto priemones (28, 161 p.). Neteisinga: pėsčiasis, įžengęs degant jam žaliam, taisyklių nepažeidė; gyvenvietėje garso signalą galima naudoti tik eismo įvykiui išvengti (88 p.).')
    },
    {
      id: 'lig-013', topic: 'lights', ref: 'KET p.73.11, 170',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400, lights: 'flash' }], v: [{ id: 'A', x: 230, you: true }], hl: ['raillights'] },
      q: t('Two red lights flash alternately at a level crossing without a barrier. Which statements are correct?', 'Prie pervažos be užtvaro pakaitomis mirksi du raudoni žibintai. Kurie teiginiai teisingi?'),
      a: [
        t('Crossing is forbidden now', 'Važiuoti per pervažą dabar draudžiama'),
        t('You must stop in front of the signal', 'Privalote sustoti prieš šviesoforą'),
        t('You may cross if no train is in sight', 'Galite važiuoti, jei traukinio nematyti'),
        t('With no barrier, slowing down is enough', 'Kai užtvaro nėra, pakanka sulėtinti')
      ],
      c: [0, 1],
      why: t('Correct: two alternately flashing red lights forbid movement (p.73.11); you stop in front of the traffic light (p.170). Wrong: a train may be fast or hidden – the signal applies even if you see none; the absence of a barrier changes nothing.',
        'Teisinga: du pakaitomis mirksintys raudoni signalai draudžia eismą (73.11 p.); sustojama prieš šviesoforą (170 p.). Neteisinga: traukinys gali būti greitas ar užstotas – signalas galioja, net jei jo nematote; užtvaro nebuvimas nieko nekeičia.')
    },
    {
      id: 'lig-014', topic: 'lights', ref: 'KET p.73.10, 169, 170',
      scene: { type: 'rail', lanes: [1, 1], items: [{ type: 'rail', x: 400, lights: 'white' }], v: [{ id: 'A', x: 230, you: true, to: 'S' }], hl: ['raillights'] },
      q: t('A white light flashes at the level crossing. Which statements are correct?', 'Prie pervažos mirksi baltas žibintas. Kurie teiginiai teisingi?'),
      a: [
        t('You may cross once sure no train is coming', 'Galite važiuoti įsitikinę, kad neartėja traukinys'),
        t('With a STOP sign there, you would stop anyway', 'Esant ženklui „Stop“ vis tiek reikėtų sustoti'),
        t('A flashing white light warns of a train', 'Mirksintis baltas įspėja apie traukinį'),
        t('While it flashes, a train must give way to you', 'Kol jis mirksi, traukinys turi jus praleisti')
      ],
      c: [0, 1],
      why: t('Correct: flashing white permits crossing after making sure no train is approaching (p.73.10); if there is a STOP sign, you must stop at its line or sign even while white flashes (p.170). Wrong: a train is signalled by red lights, not white; at a crossing you always give way to a train (p.169).',
        'Teisinga: baltas mirksintis signalas leidžia eismą įsitikinus, kad neartėja bėginė transporto priemonė (73.10 p.); jei yra ženklas „Stop“, sustoti privaloma net mirksint baltam (170 p.). Neteisinga: apie traukinį įspėja raudoni, o ne balti signalai; pervažoje visada duodate kelią traukiniui (169 p.).')
    },
    {
      id: 'lig-015', topic: 'lights', ref: 'KET p.77.1',
      scene: { type: 'x', controller: { face: 'S', pose: 'side' }, v: [{ id: 'A', arm: 'S', to: 'S', you: true }], hl: ['controller'], caption: t('Arms stretched out to the sides · you face his chest', 'Rankos ištiestos į šalis · esate priešais krūtinę') },
      q: t('What must you do at this signal?', 'Ką privalote daryti esant šiam signalui?'),
      a: [
        t('Stop before the junction', 'Sustoti prieš sankryžą'),
        t('Go straight on or turn right', 'Važiuoti tiesiai arba į dešinę'),
        t('Turn to the right only', 'Važiuoti tik į dešinę'),
        t('Drive in any direction', 'Važiuoti bet kuria kryptimi')
      ],
      c: 0,
      why: t('Stop: with arms stretched to the sides (or lowered), all traffic and pedestrians from the controller’s chest and back are stopped (p.77.1.2). Wrong: straight and right are for traffic from his left and right sides; “right only” is the chest-side meaning of the right-arm-forward signal; “any direction” is the left-side meaning of that signal.',
        'Sustoti: kai rankos ištiestos į šalis (ar nuleistos), iš krūtinės ir nugaros pusės visų transporto priemonių ir pėsčiųjų eismas draudžiamas (77.1.2 p.). Neteisinga: tiesiai ir į dešinę – iš kairiojo ir dešiniojo šono; „tik į dešinę“ – krūtinės pusei esant dešinei rankai ištiestai į priekį; „visomis kryptimis“ – kairiajam šonui esant tam pačiam signalui.')
    },
    {
      id: 'lig-016', topic: 'lights', ref: 'KET p.77.1.1',
      scene: { type: 'x', controller: { face: 'S', pose: 'side' }, v: [{ id: 'A', arm: 'W', to: 'S', you: true, n: 1 }], hl: ['controller'], caption: t('Arms stretched out to the sides · you are at his side', 'Rankos ištiestos į šalis · esate jo šone') },
      q: WHERE,
      a: [DIR.S, DIR.R, DIR.L, DIR.U],
      c: [0, 1],
      why: t('Straight on and right – yes: with arms to the sides, vehicles from the controller’s left and right sides may go straight and turn right (p.77.1.1). Left and U-turn – no: these are not included in this signal.',
        'Tiesiai ir į dešinę – taip: kai rankos ištiestos į šalis, iš kairiojo ir dešiniojo reguliuotojo šono leidžiama važiuoti tiesiai ir į dešinę (77.1.1 p.). Į kairę ir apsisukti – ne: šis signalas to neleidžia.')
    },
    {
      id: 'lig-017', topic: 'lights', ref: 'KET p.77.2',
      scene: { type: 'x', controller: { face: 'S', pose: 'forward' }, v: [{ id: 'A', arm: 'E', to: 'L', you: true, signal: 'L', n: 1 }], hl: ['controller'], caption: t('Right arm stretched forward · you are at his left side', 'Dešinė ranka ištiesta į priekį · esate jo kairiajame šone') },
      q: WHERE,
      a: [DIR.S, DIR.R, DIR.L, t('Nowhere at all', 'Niekur')],
      c: [0, 1, 2],
      why: t('Straight, right and left – yes: with the right arm stretched forward, vehicles from the controller’s left side may drive in all directions (p.77.2.1). Stopping – no: traffic is stopped from his back and right side (p.77.2.3), not from his left.',
        'Tiesiai, į dešinę ir į kairę – taip: kai dešinė ranka ištiesta į priekį, iš kairiojo reguliuotojo šono transporto priemonėms leidžiama važiuoti visomis kryptimis (77.2.1 p.). Sustoti – ne: eismas draudžiamas iš nugaros pusės ir dešiniojo šono (77.2.3 p.), o ne iš kairiojo.')
    },
    {
      id: 'lig-018', topic: 'lights', ref: 'KET p.77.2.2',
      scene: { type: 'x', controller: { face: 'S', pose: 'forward' }, v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 1 }], hl: ['controller'], caption: t('Right arm stretched forward · you face his chest', 'Dešinė ranka ištiesta į priekį · esate priešais krūtinę') },
      q: WHERE,
      a: [DIR.S, DIR.R, DIR.L, DIR.U],
      c: 1,
      why: t('Only right: with the right arm forward, vehicles from the chest side may only turn right (p.77.2.2). Straight, left and U-turn are not allowed from the chest side.',
        'Tik į dešinę: kai dešinė ranka ištiesta į priekį, iš krūtinės pusės leidžiama važiuoti tik į dešinę (77.2.2 p.). Tiesiai, į kairę ir apsisukti iš krūtinės pusės negalima.')
    },
    {
      id: 'lig-019', topic: 'lights', ref: 'KET p.77.2',
      scene: { type: 'x', controller: { face: 'S', pose: 'forward' }, v: [{ id: 'A', arm: 'N', to: 'S', you: true }], hl: ['controller'], caption: t('Right arm stretched forward · you are behind his back', 'Dešinė ranka ištiesta į priekį · esate už nugaros') },
      q: t('What must you do at this signal?', 'Ką privalote daryti esant šiam signalui?'),
      a: [
        t('Stop before the junction', 'Sustoti prieš sankryžą'),
        t('Turn to the right only', 'Važiuoti tik į dešinę'),
        t('Drive in any direction', 'Važiuoti bet kuria kryptimi'),
        t('Go straight or turn right', 'Važiuoti tiesiai ar į dešinę')
      ],
      c: 0,
      why: t('Stop: with the right arm forward, all traffic from the controller’s back and right side is stopped (p.77.2.3); pedestrians may cross behind his back (p.77.2.4). Wrong: “right only” is for the chest side, “any direction” for the left side; “straight or right” belongs to the arms-to-the-sides signal.',
        'Sustoti: kai dešinė ranka ištiesta į priekį, iš nugaros pusės ir dešiniojo šono visų transporto priemonių eismas draudžiamas (77.2.3 p.); už nugaros leidžiama eiti pėstiesiems (77.2.4 p.). Neteisinga: „tik į dešinę“ – krūtinės pusei, „visomis kryptimis“ – kairiajam šonui; „tiesiai arba į dešinę“ – rankų, ištiestų į šalis, signalas.')
    },
    {
      id: 'lig-020', topic: 'lights', ref: 'KET p.77.3, 166',
      scene: { type: 'x', controller: { face: 'S', pose: 'up' }, v: [{ id: 'A', arm: 'W', to: 'S', you: true }], hl: ['controller'], caption: t('The controller raises his arm', 'Reguliuotojas pakėlė ranką aukštyn') },
      q: TRUE,
      a: [
        t('No road user may move in any direction', 'Visiems draudžiama judėti bet kuria kryptimi'),
        t('Drivers must stop without changing lanes', 'Vairuotojai sustoja nekeisdami eismo juostos'),
        t('If only sharp braking would stop you, go on', 'Jei sustotumėte tik staigiai stabdydami – važiuokite'),
        t('From his sides you may still turn right', 'Iš jo šonų dar galima sukti į dešinę')
      ],
      c: [0, 1, 2],
      why: t('Correct: a raised arm forbids all road users to move in any direction, and drivers stop without changing lanes (p.77.3); a driver who could stop only by sharp braking may continue (p.166). Wrong: the raised arm has no permitted direction for anyone.',
        'Teisinga: aukštyn pakelta ranka draudžia visiems eismo dalyviams judėti bet kuria kryptimi, o vairuotojai sustoja nekeisdami eismo juostos (77.3 p.); galintis sustoti tik staigiai stabdydamas vairuotojas gali važiuoti toliau (166 p.). Neteisinga: pakelta ranka jokios leidžiamos krypties niekam nepalieka.')
    },
    {
      id: 'lig-021', topic: 'lights', ref: 'KET p.3.14, 167',
      scene: { type: 'x', lights: allLights('red', { S: { state: 'green' }, N: { state: 'green' } }), signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'E', s: ['main'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'blue', brake: true }], hl: ['light:S'] },
      q: t('You have green, but there is also a Give way sign. B has red. Which statements are correct?', 'Jums dega žalias, bet yra ir ženklas „Duoti kelią“. B dega raudonas. Kurie teiginiai teisingi?'),
      a: [
        t('You follow the lights and may drive on', 'Vadovaujatės šviesoforu ir galite važiuoti'),
        t('The sign would apply if the lights were off', 'Ženklas galiotų, jei šviesoforas būtų išjungtas'),
        t('You must let B go, as signs override lights', 'Turite praleisti B, nes ženklai svarbesni'),
        t('At a regulated junction B’s road is main', 'Reguliuojamoje sankryžoje B kelias – pagrindinis')
      ],
      c: [0, 1],
      why: t('Correct: when traffic is regulated by lights, you follow the lights whatever the priority signs say; the signs apply only when the lights are off or flash yellow (p.167). Wrong: it is the lights that override the signs; there is no main road at a regulated junction (p.3.14).',
        'Teisinga: kai eismas reguliuojamas šviesoforu, vadovaujamasi jo signalais, kad ir kokie būtų pirmumo ženklai; ženklai galioja tik šviesoforui esant išjungtam ar mirksint geltonai (167 p.). Neteisinga: būtent šviesoforas svarbesnis už ženklus; reguliuojamose sankryžose pagrindinio kelio nėra (3.14 p.).')
    },

    /* ---------- new hard questions ---------- */
    {
      id: 'lig-101', topic: 'lights', ref: 'KET p.7, 77.1',
      scene: { type: 'x', lights: [{ arm: 'S', state: 'green' }], controller: { face: 'S', pose: 'side' }, v: [{ id: 'A', arm: 'S', to: 'S', you: true }], hl: ['controller', 'light:S'], caption: t('Your light is green · controller: arms to the sides', 'Jums dega žalias · reguliuotojo rankos ištiestos į šalis') },
      q: TRUE,
      a: [
        t('You must stop – you are at his chest side', 'Privalote sustoti – esate jo krūtinės pusėje'),
        t('Drivers must obey the controller’s signals', 'Vairuotojai privalo vykdyti reguliuotojo nurodymus'),
        t('You may go straight on, as your light is green', 'Galite važiuoti tiesiai, nes jums dega žalias'),
        t('You may turn right only, giving way to others', 'Galite sukti tik į dešinę, praleidę kitus')
      ],
      c: [0, 1],
      why: t('Correct: road users must obey the traffic controller (p.7); with arms to the sides, traffic from his chest and back is stopped (p.77.1.2). Wrong: you may not drive on the green light against the controller’s signal; “right only” is the chest-side meaning of the right-arm-forward signal, not this one.',
        'Teisinga: eismo dalyviai privalo paklusti reguliuotojo reikalavimams (7 p.); kai rankos ištiestos į šalis, iš krūtinės ir nugaros pusės eismas draudžiamas (77.1.2 p.). Neteisinga: važiuoti pagal žalią šviesoforo signalą prieš reguliuotojo signalą negalima; „tik į dešinę“ – krūtinės pusei esant dešinei rankai ištiestai į priekį, ne šiam signalui.')
    },
    {
      id: 'lig-102', topic: 'lights', ref: 'KET p.27, 76',
      scene: {
        type: 'x', zebra: ['E'],
        lights: [{ arm: 'S', state: 'red', plate: 'greenArrow' }, { arm: 'W', state: 'green' }],
        v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { at: [366, 140], rot: 90, kind: 'ped', walk: true, path: 'M366,140 L366,262', n: 1 }],
        hl: ['light:S', 'zebra']
      },
      q: t('Red with a green-arrow plate; a pedestrian crosses the road you turn into. What must you do?', 'Dega raudonas su lentele „žalia rodyklė“; pėsčiasis eina per kelią, į kurį sukate. Ką privalote daryti?'),
      a: [
        t('Stop at the stop line first', 'Pirmiausia sustoti prie „Stop“ linijos'),
        t('Let the pedestrian cross, then turn', 'Praleisti pėsčiąjį ir tik tada sukti'),
        t('Turn without stopping while he is far', 'Sukti nesustojus, kol jis dar toli'),
        t('Wait for green – the plate is off now', 'Laukti žalio – lentelė dabar negalioja')
      ],
      c: [0, 1],
      why: t('Correct: at the plate you must stop at the stop line and move only when you will not hinder vehicles and pedestrians whose path you cross (p.76); turning, you let through pedestrians on the road you turn into (p.27). Wrong: the stop is compulsory regardless of distance; the plate works exactly while red is on.',
        'Teisinga: ties lentele privalote sustoti prie „Stop“ linijos ir važiuoti tik netrukdydami transporto priemonėms ir pėstiesiems, kurių kryptį kertate (76 p.); sukdami praleidžiate pėsčiuosius kelio, į kurį sukate (27 p.). Neteisinga: sustoti privaloma nepriklausomai nuo atstumo; lentelė galioja būtent degant raudonam.')
    },
    {
      id: 'lig-103', topic: 'lights', ref: 'KET p.162',
      scene: { type: 'x', lights: allLights('red', { W: { state: 'green' }, E: { state: 'green' } }), v: [{ id: 'A', at: [318, 192], rot: -110, you: true, signal: 'L', path: 'M318,192 Q312,176 288,176 L-120,176', n: 1 }], hl: ['v:A'], caption: t('You entered on green; now red is on', 'Įvažiavote degant žaliam; dabar dega raudonas') },
      q: TRUE,
      a: [
        t('Without inner stop lines you may finish your turn', 'Be vidinių „Stop“ linijų galite baigti posūkį'),
        t('With a stop line before an inner light, obey it', 'Esant linijai prieš vidinį šviesoforą – jo paisote'),
        t('Inner lights never apply once you are inside', 'Įvažiavus vidiniai šviesoforai negalioja niekada'),
        t('On red you must stop where you are and wait', 'Degant raudonam privalote stovėti ten, kur esate')
      ],
      c: [0, 1],
      why: t('Correct: a driver who entered on a permitting signal may continue in the intended direction whatever the signal; but if there is a “Stop line” sign and/or stop line in front of further lights inside the junction, each light must be obeyed (p.162). Wrong: inner lights do apply when they have a stop line; stopping in the middle is not required.',
        'Teisinga: įvažiavęs pagal leidžiamąjį signalą vairuotojas gali važiuoti numatyta kryptimi, kad ir koks būtų signalas; tačiau jei sankryžoje prieš kitus šviesoforus yra „Stop“ linija ar ją nurodantis kelio ženklas, reikia paisyti kiekvieno šviesoforo (162 p.). Neteisinga: vidiniai šviesoforai su „Stop“ linija galioja; stovėti viduryje nereikalaujama.')
    },
    {
      id: 'lig-104', topic: 'lights', ref: 'KET p.155, 167',
      scene: {
        type: 'x',
        lights: allLights('off'),
        v: [
          { id: 'A', arm: 'S', to: 'S', you: true, n: 2 },
          { id: 'B', arm: 'E', to: 'L', signal: 'L', color: 'green', n: 1 },
          { id: 'C', arm: 'W', to: 'S', color: 'blue', n: 3 }
        ],
        caption: t('Traffic lights switched off · no signs', 'Šviesoforai išjungti · ženklų nėra')
      },
      q: TRUE,
      a: [
        t('It is now a junction of equal roads', 'Sankryža dabar – lygiareikšmių kelių'),
        t('You must give way to B on your right', 'Privalote praleisti dešinėje esantį B'),
        t('C must give way to you, the car on its right', 'C privalo praleisti jus, esantį dešinėje'),
        t('Nobody may go until lights work', 'Važiuoti negalima, kol neveiks šviesoforas')
      ],
      c: [0, 1, 2],
      why: t('Correct: with the lights off you follow the signs (p.167); there are none, so equal-road rules apply – give way to the right when paths cross (p.155). B is on your right, you are on C’s right. Wrong: switched-off lights do not close the junction.',
        'Teisinga: kai šviesoforas išjungtas, vadovaujamasi ženklais (167 p.); jų nėra, todėl taikomos lygiareikšmių kelių taisyklės – kelią duodate iš dešinės, jei trajektorijos kertasi (155 p.). B yra jūsų dešinėje, o jūs – C dešinėje. Neteisinga: išjungtas šviesoforas sankryžos neuždaro.')
    },
    {
      id: 'lig-105', topic: 'lights', ref: 'KET p.12, 186',
      scene: {
        type: 'x',
        lights: allLights('red', { S: { state: 'green' }, N: { state: 'green' } }),
        v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', kind: 'ambulance', siren: true, n: 1 }],
        hl: ['v:B'], caption: t('You: green · B: red, blue lights and siren on', 'Jums žalias · B: raudonas, švyturėliai ir garso signalas')
      },
      q: TRUE,
      a: [
        t('You must give way to the ambulance', 'Privalote praleisti greitosios pagalbos automobilį'),
        t('B may pass on red once sure it is let through', 'B gali važiuoti per raudoną, kai įsitikina, kad praleidžiamas'),
        t('You go first, as your own light is green', 'Važiuojate pirmas, nes jums šiuo metu dega žalias'),
        t('B must wait, as its own light is red', 'B privalo laukti, nes jam šiuo metu dega raudonas')
      ],
      c: [0, 1],
      why: t('Correct: everyone must immediately give way to a special vehicle with blue lights and a siren (p.12); such a driver may disregard traffic signals only if it does not endanger safety and only once sure he is given way (p.186). Wrong: your green does not override p.12; red does not bind B while it uses lights and siren.',
        'Teisinga: visi privalo nedelsdami praleisti specialiąją transporto priemonę su mėlynais švyturėliais ir garso signalu (12 p.); jos vairuotojas gali nepaisyti signalų tik nepakenkdamas eismo saugumui ir įsitikinęs, kad jam duodamas kelias (186 p.). Neteisinga: jūsų žalias 12 p. nepanaikina; raudonas B nesaisto, kol jis naudojasi švyturėliais ir garso signalu.')
    },
    {
      id: 'lig-106', topic: 'lights', ref: 'KET p.73.2, 76, 163',
      scene: { type: 'light', lights: [{ state: 'red', plate: 'greenArrow' }, { state: 'red', arrow: 'R' }], caption: t('Left: green-arrow plate · right: lit additional section', 'Kairėje – lentelė su žalia rodykle · dešinėje – deganti papildoma sekcija') },
      q: TRUE,
      a: [
        t('At the plate you must stop before turning right', 'Ties lentele prieš sukdami privalote sustoti'),
        t('With the lit arrow you yield to traffic on green', 'Su degančia rodykle praleidžiate važiuojančius pagal žalią'),
        t('With both you must wait until red goes out', 'Abiem atvejais laukiate, kol užges raudonas'),
        t('The lit arrow gives you priority over everyone', 'Deganti rodyklė suteikia pirmumą prieš visus')
      ],
      c: [0, 1],
      why: t('Correct: the green-arrow plate allows a right turn on red only after stopping at the stop line (p.76); a lit green arrow in the additional section permits its direction (p.73.2), but with red on you give way to those moving on green from other directions (p.163). Wrong: both allow turning while red is on; neither gives priority.',
        'Teisinga: lentelė su žalia rodykle leidžia sukti į dešinę degant raudonam tik sustojus prie „Stop“ linijos (76 p.); deganti žalia papildomos sekcijos rodyklė leidžia važiuoti jos kryptimi (73.2 p.), bet degant raudonam praleidžiate pagal leidžiamąjį signalą judančius iš kitų krypčių (163 p.). Neteisinga: abiem atvejais sukti galima degant raudonam; nė vienas pirmumo nesuteikia.')
    }
  ]);
})();