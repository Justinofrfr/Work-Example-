(() => {
  const t = (en, lt) => ({ en, lt });
  const L = (...xs) => xs.map((x) => t('Sign ' + x, 'Ženklas ' + x));
  const TRUE = t('Which statements are correct?', 'Kurie teiginiai teisingi?');
  const MEAN = t('What does this sign mean?', 'Ką reiškia šis kelio ženklas?');
  const dist = (a, b, c, d) => [t(a[0], a[1]), t(b[0], b[1]), t(c[0], c[1]), t(d[0], d[1])];
  KET.addQuestions([
    {
      id: 'sig-001', topic: 'signs',
      scene: { type: 'signs', signs: [['giveway']], hl: ['sign:0'] },
      q: t('What does this sign require of you?', 'Ko reikalauja šis kelio ženklas?'),
      a: [t('Give way to vehicles on the crossing or joining road', 'Duoti kelią kertamuoju ar prisijungiančiuoju keliu važiuojantiems'), t('With plate 843 – give way to those on the main road', 'Esant lentelei Nr. 843 – duoti kelią važiuojantiems pagrindiniu keliu'), t('Stop before the junction even if the road is clear', 'Sustoti prieš sankryžą net tada, kai kelias laisvas'), t('Give way only to vehicles approaching from the right', 'Duoti kelią tik iš dešinės artėjančioms transporto priemonėms')],
      c: [0, 1],
      why: t('Sign 203 “Give way” obliges you to give way to vehicles on the crossing or joining road, and with plate 843 “Direction of the main road” – to those on the main road. You need not stop if the road is clear; compulsory stopping is required by sign 204 “Stop”. “Only from the right” is the rule of an equal intersection (p.155), not of this sign.',
        'Ženklas Nr. 203 „Duoti kelią“ įpareigoja duoti kelią kertamuoju ar prisijungiančiuoju keliu važiuojančioms transporto priemonėms, o esant lentelei Nr. 843 „Pagrindinio kelio kryptis“ – važiuojančioms pagrindiniu keliu. Jei kelias laisvas, sustoti nebūtina – privalomai sustoti reikalauja ženklas Nr. 204 „Stop“. „Tik iš dešinės“ – lygiareikšmių kelių sankryžos taisyklė (155 p.), ne šio ženklo.'),
      ref: 'KET p.155; Annex 1, signs 203, 204, 843'
    },
    {
      id: 'sig-002', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['stop'] }, { arm: 'E', s: ['main'] }, { arm: 'W', s: ['main'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, kind: 'quad' }], hl: ['sign:S'], caption: t('The crossing road is completely empty', 'Kertamasis kelias visiškai tuščias') },
      q: TRUE,
      a: [t('You must stop before the STOP line, or the sign if no line', 'Privalote sustoti prieš „Stop“ liniją, o jos nesant – prieš ženklą'), t('You may drive on without stopping, because nobody is coming from either side', 'Galite važiuoti nesustoję, nes kertamuoju keliu iš niekur neatvažiuojama'), t('After stopping you must give way to crossing traffic', 'Sustoję privalote duoti kelią kertamuoju keliu važiuojantiems'), t('You must stop only when a vehicle is approaching', 'Sustoti privalote tik tada, kai artėja kita transporto priemonė')],
      c: [0, 2],
      why: t('Sign 204 “Stop” forbids driving on without stopping before the STOP line, or before the sign if there is no line – even on an empty road. After stopping you must give way to vehicles on the crossing or joining road. An empty road or the absence of approaching vehicles does not cancel the duty to stop.',
        'Ženklas Nr. 204 „Stop“ draudžia važiuoti nesustojus prieš „Stop“ liniją, o jei jos nėra – prieš ženklą, net ir tuščiame kelyje. Sustojęs vairuotojas privalo duoti kelią kertamuoju ar prisijungiančiuoju keliu važiuojančioms transporto priemonėms. Tuščias kelias ar artėjančių transporto priemonių nebuvimas pareigos sustoti nepanaikina.'),
      ref: 'KET Annex 1, sign 204; Annex 3, marking 1.11'
    },
    {
      id: 'sig-003', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['main'] }, { arm: 'N', s: ['main'] }, { arm: 'E', s: ['giveway'] }, { arm: 'W', s: ['giveway'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 1 }, { id: 'B', arm: 'E', to: 'S', color: 'green', n: 2 }], hl: ['sign:S', 'sign:E'] },
      q: t('You (A) drive straight on; car B comes from your right. Who goes first?', 'Jūs (A) važiuojate tiesiai, automobilis B artėja iš dešinės. Kas važiuoja pirmas?'),
      a: [t('You (A) – you are on the main road', 'Jūs (A) – važiuojate pagrindiniu keliu'), t('Car B – it is coming from your right', 'Automobilis B – jis artėja iš dešinės'), t('Whoever reaches the junction first', 'Tas, kuris pirmas privažiavo sankryžą'), t('Both together – your paths do not cross', 'Abu kartu – jūsų trajektorijos nesikerta')],
      c: 0,
      why: t('You have sign 201 “Main road”, B has 203 “Give way”. At an unequal intersection the driver on the secondary road gives way to those on the main road (p.154). The “from the right” rule applies only at equal intersections (p.155); arrival order does not matter; your paths do cross (B goes straight across yours).',
        'Jūs turite ženklą Nr. 201 „Pagrindinis kelias“, B – Nr. 203 „Duoti kelią“. Nelygiareikšmių kelių sankryžoje šalutiniu keliu važiuojantis duoda kelią pagrindiniu keliu važiuojantiems (154 p.). Taisyklė „iš dešinės“ taikoma tik lygiareikšmių kelių sankryžoje (155 p.); atvykimo eilė nesvarbi; jūsų trajektorijos kertasi (B kerta jūsų kelią).'),
      ref: 'KET p.154, p.155; Annex 1, signs 201, 203'
    },
    {
      id: 'sig-004', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['giveway'] }, { arm: 'N', s: ['giveway'] }, { arm: 'E', s: ['main'] }, { arm: 'W', s: ['main'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 1 }], hl: ['sign:S'] },
      q: t('Car B approaches from your left. Who goes first?', 'Automobilis B artėja iš kairės. Kas važiuoja pirmas?'),
      a: [t('Car B – it is on the main road', 'Automobilis B – jis važiuoja pagrindiniu keliu'), t('You (A) – car B is on your left', 'Jūs (A) – automobilis B yra jūsų kairėje'), t('You (A) – you are going straight on', 'Jūs (A) – jūs važiuojate tiesiai'), t('Both – this is an equal intersection', 'Abu kartu – sankryža lygiareikšmė')],
      c: 0,
      why: t('You face sign 203 “Give way”, B is on the main road (201). On the secondary road you give way to every vehicle on the main road, whichever side it comes from (p.154). “Left/right” matters only at equal intersections (p.155), and going straight on gives no priority here.',
        'Jums pastatytas ženklas Nr. 203 „Duoti kelią“, B važiuoja pagrindiniu keliu (Nr. 201). Šalutiniu keliu važiuodami duodate kelią visiems pagrindiniu keliu važiuojantiems, nesvarbu, iš kurios pusės (154 p.). Kairė ar dešinė svarbi tik lygiareikšmių kelių sankryžoje (155 p.), o važiavimas tiesiai pirmenybės čia nesuteikia.'),
      ref: 'KET p.154; Annex 1, signs 201, 203'
    },
    {
      id: 'sig-005', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['mainEnd'], side: 'right', t: 0.45 }], center: 'broken', hl: ['sign:right'] },
      q: TRUE,
      a: [t('The road marked as the main road ends here', 'Čia baigiasi kelias, pažymėtas kaip pagrindinis'), t('Priority at the next junctions follows other signs or rules', 'Pirmumą kitose sankryžose lems kiti ženklai ar taisyklės'), t('All speed and overtaking restrictions end here', 'Čia baigiasi visi greičio ir lenkimo apribojimai'), t('You are about to join a main road and must give way to it', 'Įvažiuojate į pagrindinį kelią ir privalote duoti kelią juo važiuojantiems')],
      c: [0, 1],
      why: t('Sign 202 “End of main road” marks the end of the road marked with sign 201; from here your priority comes from other priority signs or the general intersection rules. It does not cancel speed or overtaking bans – that is sign 336 “End of restrictions”. Giving way to a main road is required by 203/204, not by this sign.',
        'Ženklas Nr. 202 „Pagrindinio kelio pabaiga“ žymi ženklu Nr. 201 pažymėto kelio pabaigą; toliau pirmumą lems kiti pirmumo ženklai ar bendrosios važiavimo per sankryžas taisyklės. Greičio ar lenkimo draudimų jis nepanaikina – tai daro ženklas Nr. 336 „Apribojimų pabaiga“. Duoti kelią pagrindiniam keliui reikalauja ženklai Nr. 203/204, ne šis.'),
      ref: 'KET Annex 1, signs 201, 202, 336'
    },
    {
      id: 'sig-006', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['oncomingPriority'], side: 'right', t: 0.5 }, { s: ['w_narrow'], side: 'left', t: 0.2 }], objects: [{ lane: 'oncoming', t: 0.18, color: 'green' }], hl: ['sign:right'] },
      q: t('A car is approaching the narrow section from the other end. What must you do?', 'Iš kito siauro ruožo galo artėja automobilis. Ką privalote daryti?'),
      a: [t('Not enter if it would hinder oncoming traffic', 'Neįvažiuoti, jei tai apsunkintų priešpriešinį eismą'), t('Let the car approaching from the other end pass', 'Praleisti iš kito galo artėjantį automobilį'), t('Enter first, because you are closer to the narrow section', 'Įvažiuoti pirmam, nes esate arčiau siauro ruožo pradžios'), t('Flash your lights and enter at the same time', 'Mirktelėti šviesomis ir įvažiuoti kartu')],
      c: [0, 1],
      why: t('Sign 205 “Priority for oncoming traffic” forbids entering the narrow section if this would hinder oncoming traffic, and obliges you to give way to vehicles already in it or approaching it from the other end. Being closer gives no priority; flashing lights do not create a right of way.',
        'Ženklas Nr. 205 „Priešpriešinio eismo pirmenybė“ draudžia įvažiuoti į siaurą ruožą, jei tai apsunkintų priešpriešinį eismą, ir įpareigoja duoti kelią jame esančioms arba iš kito galo artėjančioms transporto priemonėms. Tai, kad esate arčiau, pirmenybės nesuteikia; mirktelėjimas šviesomis pirmumo nesukuria.'),
      ref: 'KET Annex 1, signs 123, 205'
    },
    {
      id: 'sig-007', topic: 'signs',
      scene: { type: 'signs', signs: [['priorityOverOncoming']], hl: ['sign:0'] },
      q: MEAN,
      a: [t('In the narrow section you have priority over oncoming traffic', 'Siaurame ruože turite pirmenybę prieš priešpriešinį transportą'), t('In the narrow section you must give way to oncoming traffic', 'Siaurame ruože privalote duoti kelią priešpriešiniam transportui'), t('Two-way traffic begins – watch for oncoming vehicles', 'Prasideda dvipusis eismas – saugokitės priešpriešinių'), t('One-way road – oncoming vehicles are not expected', 'Vienpusio eismo kelias – priešpriešinių nebus')],
      c: 0,
      why: t('Sign 206 “Priority over oncoming traffic” (rectangular, blue): in the narrow section you have priority. The round sign 205 is the opposite – you give way. Two-way traffic is announced by warning sign 126; a one-way road by sign 503.',
        'Ženklas Nr. 206 „Pirmenybė priešpriešinio eismo atžvilgiu“ (stačiakampis, mėlynas): siaurame ruože pirmenybę turite jūs. Apvalus ženklas Nr. 205 – priešingas: kelią duodate jūs. Dvipusį eismą skelbia įspėjamasis ženklas Nr. 126, vienpusį – ženklas Nr. 503.'),
      ref: 'KET Annex 1, signs 126, 205, 206, 503'
    },
    {
      id: 'sig-008', topic: 'signs',
      scene: { type: 'signs', signs: [['noVehicles'], ['noEntry'], ['noStop'], ['noPark']], labels: ['A', 'B', 'C', 'D'], hl: ['sign:0', 'sign:1'] },
      q: t('Which signs forbid you to drive your car past them?', 'Kurie ženklai draudžia pro juos važiuoti jūsų automobiliu?'),
      a: L('A', 'B', 'C', 'D'),
      c: [0, 1],
      why: t('A – 302 “No vehicles” forbids traffic of all vehicles (except route transport and vehicles marked for persons with disabilities). B – 301 “No entry” forbids entry to all vehicles except route transport. C – 332 “No stopping” and D – 333 “No parking” only forbid stopping/parking; driving past is allowed.',
        'A – Nr. 302 „Eismas draudžiamas“ draudžia transporto priemonių eismą (išskyrus maršrutinį transportą ir „Asmuo su negalia“ pažymėtas). B – Nr. 301 „Įvažiuoti draudžiama“ draudžia įvažiuoti visoms, išskyrus maršrutinį transportą. C – Nr. 332 „Sustoti draudžiama“ ir D – Nr. 333 „Stovėti draudžiama“ draudžia tik sustoti / stovėti, važiuoti pro juos galima.'),
      ref: 'KET Annex 1, signs 301, 302, 332, 333'
    },
    {
      id: 'sig-009', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['noEntry'], side: 'right', t: 0.5 }], center: 'none', objects: [{ lane: 'oncoming', t: 0.25, color: 'grey' }], hl: ['sign:right'] },
      q: t('Which vehicles may drive past this sign?', 'Kurios transporto priemonės gali važiuoti pro šį ženklą?'),
      a: [t('A route bus carrying passengers', 'Maršrutinis autobusas, vežantis keleivius'), t('A car marked “Person with a disability”', 'Automobilis su ženklu „Asmuo su negalia“'), t('A car of a resident of the street', 'Šios gatvės gyventojo automobilis'), t('A moped or a light quadricycle', 'Mopedas ar lengvasis keturratis')],
      c: 0,
      why: t('Sign 301 “No entry” forbids entry to ALL vehicles except route transport. The exception for vehicles marked “Person with a disability” belongs to the similar sign 302 “No vehicles”, not to 301. Residents, mopeds and quadricycles are not exempt.',
        'Ženklas Nr. 301 „Įvažiuoti draudžiama“ draudžia įvažiuoti VISOMS transporto priemonėms, išskyrus maršrutinį transportą. Išimtis „Asmuo su negalia“ pažymėtoms transporto priemonėms priklauso panašiam ženklui Nr. 302 „Eismas draudžiamas“, o ne Nr. 301. Gyventojams, mopedams ir keturračiams išimties nėra.'),
      ref: 'KET Annex 1, signs 301, 302'
    },
    {
      id: 'sig-010', topic: 'signs',
      scene: { type: 'signs', signs: [['noVehicles']], hl: ['sign:0'] },
      q: t('Which vehicles may drive past this sign?', 'Kurios transporto priemonės gali važiuoti pro šį ženklą?'),
      a: [t('A route bus carrying passengers', 'Maršrutinis autobusas, vežantis keleivius'), t('A car with a disabled person’s parking card', 'Automobilis su asmens su negalia kortele'), t('A car of a resident of the street', 'Šios gatvės gyventojo automobilis'), t('A heavy quadricycle carrying only its driver', 'Sunkusis keturratis su vienu vairuotoju')],
      c: [0, 1],
      why: t('Sign 302 “No vehicles” forbids vehicle traffic except route transport and vehicles marked with the “Person with a disability” sign or a disabled person’s parking card. Residents and quadricycles have no exception (a residents’ exception would need a separate plate).',
        'Ženklas Nr. 302 „Eismas draudžiamas“ draudžia transporto priemonių eismą, išskyrus maršrutinį transportą ir skiriamuoju ženklu „Asmuo su negalia“ arba asmens su negalia automobilio statymo kortele pažymėtas transporto priemones. Gyventojams ir keturračiams išimties nėra.'),
      ref: 'KET Annex 1, sign 302'
    },
    {
      id: 'sig-011', topic: 'signs',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', town: false, items: [{ type: 'sign', x: 90, s: ['noOvertake'], key: 'no' }, { type: 'text', x: 300, y: 270, text: '25 km/h', w: 80 }], v: [{ id: 'A', x: 180, to: 'ov', you: true, kind: 'quad' }, { id: 'B', x: 300, kind: 'truck', color: 'grey' }], hl: ['sign:no'] },
      explainScene: { type: 'road', lanes: [1, 1], center: 'broken', town: false, items: [{ type: 'sign', x: 90, s: ['noOvertake'], key: 'no' }, { type: 'text', x: 300, y: 270, text: '25 km/h', w: 80 }], v: [{ id: 'A', x: 180, to: 'ov', you: true, kind: 'quad', n: 1 }, { id: 'B', x: 300, kind: 'truck', color: 'grey', to: 'S', n: 1 }], hl: ['sign:no'] },
      q: t('In the zone of this sign (broken centre line, it is safe), whom may you overtake?', 'Šio ženklo zonoje (ašinė brūkšninė, saugu) kurias transporto priemones galite lenkti?'),
      a: [t('A single lorry moving at 25 km/h', 'Pavienį sunkvežimį, važiuojantį 25 km/h'), t('Two tractors in a row, both moving at 25 km/h', 'Dviejų traktorių koloną, kartu važiuojančią 25 km/h greičiu'), t('A single lorry moving at 40 km/h', 'Pavienį sunkvežimį, važiuojantį 40 km/h'), t('A single car with a trailer at 20 km/h', 'Pavienį automobilį su priekaba, važiuojantį 20 km/h')],
      c: [0, 3],
      why: t('Sign 325 “No overtaking” forbids overtaking except single vehicles (single vehicle combinations) moving slower than 30 km/h. A single lorry at 25 km/h and a single car with a trailer at 20 km/h may be overtaken. Two tractors are not a single vehicle, and 40 km/h is above the 30 km/h limit.',
        'Ženklas Nr. 325 „Lenkti draudžiama“ draudžia lenkti, išskyrus pavienes transporto priemones (pavienius junginius), važiuojančias lėčiau kaip 30 km/h. Pavienį sunkvežimį 25 km/h ir pavienį automobilį su priekaba 20 km/h lenkti galima. Du traktoriai – ne pavienė transporto priemonė, o 40 km/h – greičiau nei 30 km/h.'),
      ref: 'KET p.140.6; Annex 1, sign 325'
    },
    {
      id: 'sig-012', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['noOvertake'], side: 'right', t: 0.45 }], center: 'broken', objects: [{ t: 0.3, color: 'grey' }], hl: ['sign:right'] },
      q: t('No end sign follows. Where can the zone of this sign end?', 'Pabaigos ženklo nėra. Kur gali baigtis šio ženklo zona?'),
      a: [t('At the nearest junction marked with priority signs', 'Artimiausioje pirmumo ženklais pažymėtoje sankryžoje'), t('In a town without such junctions – at the town end', 'Gyvenvietėje be tokių sankryžų – ties gyvenvietės pabaiga'), t('Exactly 1 km beyond the sign, wherever it is', 'Lygiai už 1 km nuo ženklo, kad ir kur tai būtų'), t('At the first exit to a yard or a petrol station', 'Ties pirmu įvažiavimu į kiemą ar degalinę')],
      c: [0, 1],
      why: t('Zones of signs 319, 325, 327, 329, 331–335 end at the nearest intersection beyond the sign marked with priority signs or signs 107–110/410; in settlements without such an intersection – at the “End of settlement” sign 551 (Annex 1, III ch., p.5). There is no fixed 1 km, and an exit to a yard is not such an intersection.',
        'Ženklų Nr. 319, 325, 327, 329, 331–335 zona baigiasi artimiausioje už ženklo sankryžoje, pažymėtoje pirmumo ženklais ar ženklais Nr. 107–110/410, o gyvenvietėse, kai tokios sankryžos nėra, – ties ženklu Nr. 551 „Gyvenvietės pabaiga“ (1 priedo III sk. 5 p.). Fiksuoto 1 km nėra, o įvažiavimas į kiemą – ne tokia sankryža.'),
      ref: 'KET Annex 1, III ch. p.5; signs 325, 551'
    },
    {
      id: 'sig-013', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['main'] }, { arm: 'N', s: ['main'] }, { arm: 'E', s: ['giveway'] }, { arm: 'W', s: ['giveway'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true }], caption: t('400 m before this intersection you passed a “70 km/h” sign', '400 m iki šios sankryžos pravažiavote ženklą „70 km/h“'), hl: ['sign:S'] },
      q: t('Does the 70 km/h limit still apply after you drive through this intersection?', 'Ar pravažiavus šią sankryžą 70 km/h apribojimas vis dar galioja?'),
      a: [t('No – its zone ended at this intersection', 'Ne – jo zona baigėsi šioje sankryžoje'), t('Yes – until an “End of speed limit” sign', 'Taip – iki ženklo „Greičio ribojimo pabaiga“'), t('Yes – for another 5 km beyond the junction', 'Taip – dar 5 km už šios sankryžos'), t('Yes – until an “End of restrictions” sign', 'Taip – iki ženklo „Apribojimų pabaiga“')],
      c: 0,
      why: t('The zone of sign 329 ends at the nearest intersection marked with priority signs (Annex 1, III ch., p.5) – here 201/203. After it the general speed limits apply. Signs 330 and 336 can end the zone earlier, but you do not have to wait for them; there is no 5 km rule.',
        'Ženklo Nr. 329 zona baigiasi artimiausioje pirmumo ženklais pažymėtoje sankryžoje (1 priedo III sk. 5 p.) – čia Nr. 201/203. Už jos galioja bendrieji greičio apribojimai. Ženklai Nr. 330 ir 336 gali zoną baigti anksčiau, bet jų laukti nereikia; „5 km“ taisyklės nėra.'),
      ref: 'KET Annex 1, III ch. p.5; signs 329, 330, 336'
    },
    {
      id: 'sig-014', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['speed:70'], side: 'right', t: 0.45 }], center: 'broken', caption: t('Further ahead: “Start of settlement” sign', 'Toliau – ženklas „Gyvenvietės pradžia“'), hl: ['sign:right'] },
      q: t('This sign stands before a settlement. Which statements are correct?', 'Šis ženklas pastatytas prieš gyvenvietę. Kurie teiginiai teisingi?'),
      a: [t('It applies up to the “Start of settlement” sign', 'Jis galioja iki ženklo „Gyvenvietės pradžia“'), t('In the town 50 km/h applies unless signs say otherwise', 'Gyvenvietėje galioja 50 km/h, jei ženklai nenurodo kitaip'), t('It applies through the town up to its end', 'Jis galioja per visą gyvenvietę iki jos pabaigos'), t('In the town it still allows 70 km/h up to the first junction', 'Gyvenvietėje jis leidžia važiuoti 70 km/h iki pirmos sankryžos')],
      c: [0, 1],
      why: t('A “Speed limit” sign placed before a settlement marked with sign 550 applies only up to that sign (Annex 1, III ch., p.6). In the settlement the general 50 km/h limit applies (p.129) unless other signs change it. It does not carry 70 km/h into the town.',
        'Prieš gyvenvietę, pažymėtą ženklu Nr. 550, pastatytas ženklas „Ribotas greitis“ galioja iki šio ženklo (1 priedo III sk. 6 p.). Gyvenvietėje galioja bendrasis 50 km/h apribojimas (129 p.), jei kiti ženklai jo nekeičia. 70 km/h į gyvenvietę neperkeliamas.'),
      ref: 'KET p.129; Annex 1, III ch. p.6; signs 329, 550'
    },
    {
      id: 'sig-015', topic: 'signs',
      scene: { type: 'signs', signs: [['speedEnd:50'], ['endAll'], ['noOvertakeEnd']], labels: ['A', 'B', 'C'], hl: ['sign:0', 'sign:1'] },
      q: t('You are in a 50 km/h zone of sign 329. Which signs end this limit?', 'Važiuojate ženklo Nr. 329 „50 km/h“ zonoje. Kurie ženklai panaikina šį apribojimą?'),
      a: L('A', 'B', 'C'),
      c: [0, 1],
      why: t('A – 330 “End of speed limit”. B – 336 “End of restrictions” ends the zones of signs 319, 325, 327, 329, 331–335, so also the speed limit. C – 326 “End of no-overtaking zone” ends only the overtaking ban.',
        'A – Nr. 330 „Greičio ribojimo pabaiga“. B – Nr. 336 „Apribojimų pabaiga“ panaikina ženklų Nr. 319, 325, 327, 329, 331–335 zonas, taigi ir greičio ribojimą. C – Nr. 326 „Lenkimo draudimo pabaiga“ panaikina tik draudimą lenkti.'),
      ref: 'KET Annex 1, signs 326, 329, 330, 336'
    },
    {
      id: 'sig-016', topic: 'signs',
      scene: { type: 'signs', signs: [['endAll']], hl: ['sign:0'] },
      q: t('The zones of which signs end at this sign?', 'Kurių ženklų zonos baigiasi ties šiuo ženklu?'),
      a: [t('No. 325 “No overtaking”', 'Nr. 325 „Lenkti draudžiama“'), t('No. 332 “No stopping”', 'Nr. 332 „Sustoti draudžiama“'), t('No. 201 “Main road”', 'Nr. 201 „Pagrindinis kelias“'), t('No. 301 “No entry”', 'Nr. 301 „Įvažiuoti draudžiama“')],
      c: [0, 1],
      why: t('Sign 336 “End of restrictions” ends the zones of signs 319, 325, 327, 329, 331–335 – so the overtaking and stopping bans end. It does not affect priority signs (201 is ended by 202) and sign 301 has no zone – it forbids entering at that place.',
        'Ženklas Nr. 336 „Apribojimų pabaiga“ panaikina ženklų Nr. 319, 325, 327, 329, 331–335 galiojimo zonas – baigiasi draudimai lenkti ir sustoti. Pirmumo ženklams jis netaikomas (Nr. 201 baigia Nr. 202), o ženklas Nr. 301 zonos neturi – jis draudžia įvažiuoti toje vietoje.'),
      ref: 'KET Annex 1, signs 202, 301, 325, 332, 336'
    },
    {
      id: 'sig-017', topic: 'signs',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'sign', x: 150, s: ['noStop'], key: 'ns' }], v: [{ id: 'A', x: 80, to: 'stop', stopX: 320, you: true }], hl: ['sign:ns'] },
      q: TRUE,
      a: [t('It forbids stopping on the side where it stands', 'Draudžia sustoti toje kelio pusėje, kur jis pastatytas'), t('It does not apply to cars marked for the disabled', 'Negalioja automobiliams su ženklu „Asmuo su negalia“'), t('It forbids stopping on both sides of the road', 'Draudžia sustoti abiejose kelio pusėse'), t('It does not apply to taxis with the meter running', 'Negalioja taksi su įjungtu taksometru')],
      c: [0, 1],
      why: t('Sign 332 “No stopping” forbids stopping and parking on the side of the road where it stands (except at route-transport stops), and does not apply to vehicles with the “Person with a disability” sign or parking card. It does not cover the other side. The taxi exception belongs to sign 333 “No parking”.',
        'Ženklas Nr. 332 „Sustoti draudžiama“ draudžia sustoti ir stovėti toje kelio pusėje, kurioje jis pastatytas (išskyrus maršrutinio transporto stoteles), ir negalioja „Asmuo su negalia“ ženklu ar kortele pažymėtoms transporto priemonėms. Kitai pusei jis negalioja. Išimtis taksi priklauso ženklui Nr. 333 „Stovėti draudžiama“.'),
      ref: 'KET Annex 1, signs 332, 333'
    },
    {
      id: 'sig-018', topic: 'signs',
      scene: { type: 'signs', signs: [['noStop'], ['noPark']], labels: ['A', 'B'], hl: ['sign:1'] },
      q: t('At which sign may you briefly stop to let a passenger out?', 'Ties kuriuo ženklu galite trumpam sustoti išlaipinti keleivį?'),
      a: [t('Only at sign B', 'Tik ties ženklu B'), t('Only at sign A', 'Tik ties ženklu A'), t('At both signs', 'Ties abiem ženklais'), t('At neither sign', 'Nė ties vienu ženklu')],
      c: 0,
      why: t('Stopping = halting no longer than needed to let passengers in/out or load; parking = longer (SEAKĮ 2.79–2.80). B – 333 “No parking” forbids only parking, so a short stop is allowed. A – 332 “No stopping” forbids both stopping and parking.',
        'Sustojimas – sustabdymas ne ilgesniam laikui, negu reikia keleiviams laipinti ar kroviniui krauti; stovėjimas – ilgiau (SEAKĮ 2.79–2.80). B – Nr. 333 „Stovėti draudžiama“ draudžia tik stovėti, trumpai sustoti galima. A – Nr. 332 „Sustoti draudžiama“ draudžia ir sustoti, ir stovėti.'),
      ref: 'SEAKĮ art. 2.79–2.80; KET Annex 1, signs 332, 333'
    },
    {
      id: 'sig-019', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['noLeft'] }], v: [{ id: 'A', arm: 'S', to: 'U', you: true, signal: 'L' }], hl: ['sign:S'] },
      q: TRUE,
      a: [t('You may make a U-turn at this junction', 'Šioje sankryžoje apsisukti leidžiama'), t('You may turn left if nobody is coming', 'Sukti į kairę galima, jei niekas neatvažiuoja'), t('The sign does not apply to route transport', 'Ženklas negalioja maršrutiniam transportui'), t('The sign applies up to the next junction too', 'Ženklas galioja ir iki kitos sankryžos')],
      c: [0, 2],
      why: t('Sign 323 “No left turn” applies at the intersection before which it stands, does not apply to route transport and does not forbid U-turns. Turning left is forbidden regardless of traffic, and the sign has no zone up to the next junction.',
        'Ženklas Nr. 323 „Sukti į kairę draudžiama“ galioja toje sankirtoje, prieš kurią pastatytas, negalioja maršrutiniam transportui ir nedraudžia apsisukti. Sukti į kairę draudžiama nepriklausomai nuo eismo, o zonos iki kitos sankryžos ženklas neturi.'),
      ref: 'KET Annex 1, sign 323'
    },
    {
      id: 'sig-020', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['noU'] }], v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L' }], hl: ['sign:S'] },
      q: t('May you turn left here?', 'Ar galite čia sukti į kairę?'),
      a: [t('Yes – this sign does not forbid turning left', 'Taip – šis ženklas sukti į kairę nedraudžia'), t('No – it forbids turning left as well', 'Ne – jis draudžia ir sukti į kairę'), t('Only route transport may turn left here', 'Į kairę čia gali sukti tik maršrutinis transportas'), t('Only if the junction has traffic lights', 'Tik jei sankryžoje veikia šviesoforas')],
      c: 0,
      why: t('Sign 324 “No U-turn” does not forbid turning left and does not apply to route transport. Its counterpart 323 “No left turn” works the other way round – it forbids turning left but allows U-turns. Traffic lights are irrelevant.',
        'Ženklas Nr. 324 „Apsisukti draudžiama“ nedraudžia sukti į kairę ir negalioja maršrutiniam transportui. Jo „porininkas“ Nr. 323 „Sukti į kairę draudžiama“ – atvirkščiai: draudžia sukti į kairę, bet leidžia apsisukti. Šviesoforas čia nesvarbus.'),
      ref: 'KET Annex 1, signs 323, 324'
    },
    {
      id: 'sig-021', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['aheadOnly'] }], v: [{ id: 'A', arm: 'S', to: 'S', you: true, kind: 'quad' }], hl: ['sign:S'] },
      q: t('This sign stands just before the intersection. Which statements are correct?', 'Ženklas pastatytas prieš pat sankryžą. Kurie teiginiai teisingi?'),
      a: [t('Through this junction you may drive only straight on', 'Per šią sankryžą galite važiuoti tik tiesiai'), t('The sign does not apply to route transport', 'Ženklas negalioja maršrutiniam transportui'), t('It applies straight on until the end of the town', 'Jis galioja tiesiai iki gyvenvietės pabaigos'), t('You may also make a U-turn here if it is safe', 'Čia taip pat galite apsisukti, jei saugu')],
      c: [0, 1],
      why: t('Sign 401 “Ahead only” placed before an intersection applies only at that intersection; you may only go straight on (no U-turn). Its requirements do not apply to route transport. It has no zone to the end of the town.',
        'Prieš sankryžą pastatytas ženklas Nr. 401 „Važiuoti tiesiai“ galioja tik toje sankirtoje; leidžiama važiuoti tik tiesiai (apsisukti – ne). Jo reikalavimai netaikomi maršrutiniam transportui. Zonos iki gyvenvietės pabaigos jis neturi.'),
      ref: 'KET Annex 1, sign 401'
    },
    {
      id: 'sig-022', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['aheadOrRight'] }], v: [{ id: 'A', arm: 'S', to: 'U', you: true, signal: 'L' }], hl: ['sign:S'] },
      q: t('May you make a U-turn at this intersection?', 'Ar galite šioje sankryžoje apsisukti?'),
      a: [t('No – only straight on or right is allowed', 'Ne – leidžiama tik tiesiai arba į dešinę'), t('Yes – a U-turn is not the same as a left turn', 'Taip – apsisukimas nėra tas pats, kas posūkis į kairę'), t('Yes – if there is no oncoming traffic', 'Taip – jei nėra priešpriešinio eismo'), t('Yes – from the leftmost lane only', 'Taip – tik iš kairės kraštinės juostos')],
      c: 0,
      why: t('Sign 404 “Ahead or right” allows driving only in the directions of its arrows – no U-turn. Only the signs that include a left arrow (403, 405, 406) also allow a U-turn. Oncoming traffic or lane choice does not change that.',
        'Ženklas Nr. 404 „Važiuoti tiesiai arba į dešinę“ leidžia važiuoti tik rodyklių kryptimis – apsisukti negalima. Apsisukti leidžia tik ženklai su kairės rodykle (Nr. 403, 405, 406). Priešpriešinis eismas ar juostos pasirinkimas to nekeičia.'),
      ref: 'KET Annex 1, signs 403–406'
    },
    {
      id: 'sig-023', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['aheadOrLeft'] }], v: [{ id: 'A', arm: 'S', to: 'U', you: true, signal: 'L' }], hl: ['sign:S'] },
      q: t('What may you do at this intersection?', 'Ką galite daryti šioje sankryžoje?'),
      a: [t('Go straight on', 'Važiuoti tiesiai'), t('Turn left here', 'Sukti į kairę'), t('Make a U-turn', 'Apsisukti čia'), t('Turn right here', 'Sukti į dešinę')],
      c: [0, 1, 2],
      why: t('Sign 405 “Ahead or left” allows driving only in the directions of its arrows AND making a U-turn. Turning right is not allowed.',
        'Ženklas Nr. 405 „Važiuoti tiesiai arba į kairę“ leidžia važiuoti tik rodyklių kryptimis IR apsisukti. Sukti į dešinę negalima.'),
      ref: 'KET Annex 1, sign 405'
    },
    {
      id: 'sig-024', topic: 'signs',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'hatch', x: 330, y: 186, w: 90, h: 28 }, { type: 'sign', x: 330, side: 'top', s: ['keepRight'], key: 'kr', size: 32 }], v: [{ id: 'A', x: 140, to: 'S', you: true }], hl: ['sign:kr'] },
      q: t('A traffic island with this sign is ahead. How must you pass it?', 'Priekyje saugumo salelė su šiuo ženklu. Kaip privalote ją apvažiuoti?'),
      a: [t('Only on the right side of it', 'Tik iš dešinės pusės'), t('Only on the left side of it', 'Tik iš kairės pusės'), t('On either side as you wish', 'Iš bet kurios pusės'), t('On the left if no one is coming', 'Iš kairės, kai kelias laisvas')],
      c: 0,
      why: t('Sign 407 “Pass on the right” allows passing the obstacle only on its right side. Passing on the left only is sign 408; on either side – sign 409. Oncoming traffic does not change sign 407.',
        'Ženklas Nr. 407 „Apvažiuoti iš dešinės“ leidžia kliūtį apvažiuoti tik iš dešinės pusės. Tik iš kairės – ženklas Nr. 408, iš abiejų pusių – Nr. 409. Priešpriešinis eismas ženklo Nr. 407 reikalavimo nekeičia.'),
      ref: 'KET Annex 1, signs 407–409'
    },
    {
      id: 'sig-025', topic: 'signs',
      scene: { type: 'round', signs: [{ arm: 'S', s: ['roundabout'] }], v: [{ id: 'A', arm: 'S', to: 'W', you: true, n: 1 }], hl: ['sign:S'] },
      q: t('What does this blue round sign mean?', 'Ką reiškia šis mėlynas apvalus ženklas?'),
      a: [t('Drive only in the direction of the arrows', 'Važiuoti leidžiama tik rodyklių kryptimi'), t('A roundabout is ahead – be careful', 'Įspėja, kad artėja žiedinė sankryža'), t('This is a place for making a U-turn', 'Tai vieta, kur leidžiama apsisukti'), t('Give way to all vehicles on the ring', 'Duokite kelią visiems važiuojantiems ratu')],
      c: 0,
      why: t('Sign 410 “Roundabout” (mandatory) allows driving only in the direction of the arrows. The triangular warning sign 111 announces a roundabout ahead; a U-turn place is sign 527. Sign 410 alone does not oblige you to give way – that would be shown by sign 203 placed with it.',
        'Ženklas Nr. 410 „Eismas ratu“ (nukreipiamasis) leidžia važiuoti tik rodyklių kryptimi. Trikampis įspėjamasis ženklas Nr. 111 įspėja apie artėjančią žiedinę sankryžą; apsisukimo vieta – ženklas Nr. 527. Pats Nr. 410 duoti kelią neįpareigoja – tai nurodytų kartu pastatytas ženklas Nr. 203.'),
      ref: 'KET Annex 1, signs 111, 203, 410, 527'
    },
    {
      id: 'sig-026', topic: 'signs',
      scene: { type: 'signs', signs: [['w_round'], ['roundabout']], labels: ['A', 'B'], hl: ['sign:0'] },
      q: t('Which of these signs is a warning sign?', 'Kuris iš šių ženklų yra įspėjamasis?'),
      a: [t('Only sign A', 'Tik ženklas A'), t('Only sign B', 'Tik ženklas B'), t('Both signs', 'Abu ženklai'), t('Neither sign', 'Nė vienas iš jų')],
      c: 0,
      why: t('A – 111 “Roundabout” is a warning sign (triangle): it warns that a roundabout is ahead. B – 410 “Roundabout” is a mandatory (direction) sign: drive only in the direction of the arrows.',
        'A – Nr. 111 „Žiedinė sankryža“ yra įspėjamasis (trikampis) ženklas: įspėja apie artėjančią žiedinę sankryžą. B – Nr. 410 „Eismas ratu“ yra nukreipiamasis ženklas: važiuoti tik rodyklių kryptimi.'),
      ref: 'KET Annex 1, signs 111, 410'
    },
    {
      id: 'sig-027', topic: 'signs',
      scene: { type: 'road', lanes: [2, 0], center: 'none', laneLine: 'broken', items: [{ type: 'sign', x: 120, s: ['oneWay'], key: 'ow' }], v: [{ id: 'A', x: 170, lane: 1, to: 'stop', stopX: 400, you: true, signal: 'L' }, { x: 60, lane: 0, color: 'green' }], caption: t('In a settlement', 'Gyvenvietėje'), hl: ['sign:ow'] },
      q: t('In a settlement, may you stop on the left side of this road?', 'Ar gyvenvietėje galite sustoti kairėje šio kelio pusėje?'),
      a: [t('Yes – allowed on one-way roads in towns', 'Taip – gyvenvietėse vienpusio eismo keliuose leidžiama'), t('No – you may stop only on the right side', 'Ne – sustoti galima tik dešinėje kelio pusėje'), t('Only taxis and route transport may', 'Tai gali tik taksi ir maršrutinis transportas'), t('Only if the road has a single lane', 'Tik jei kelyje yra viena eismo juosta')],
      c: 0,
      why: t('Sign 503 “One-way road”. In settlements stopping and parking on the left side is allowed on one-way roads and on roads with one lane in each direction (p.142) – the number of lanes on a one-way road does not matter. There is no taxi-only rule.',
        'Ženklas Nr. 503 „Vienpusis eismas“. Gyvenvietėse sustoti ir stovėti kairėje pusėje leidžiama vienos krypties eismo keliuose ir keliuose su viena kiekvienos krypties juosta (142 p.) – juostų skaičius vienpusio eismo kelyje nesvarbus. Taisyklės „tik taksi“ nėra.'),
      ref: 'KET p.141, p.142; Annex 1, sign 503'
    },
    {
      id: 'sig-028', topic: 'signs',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'zebra', x: 400 }, { type: 'sign', x: 372, s: ['pedCrossing'], key: 'pc', size: 30 }], v: [{ id: 'A', x: 170, to: 'stop', stopX: 345, you: true, n: 1 }, { kind: 'ped', at: [400, 256], rot: -90, walk: true }], hl: ['sign:pc', 'zebra'] },
      q: t('A pedestrian stands at the kerb waiting to cross. What must you do?', 'Pėsčiasis stovi prie važiuojamosios dalies krašto ir laukia galimybės pereiti. Ką privalote daryti?'),
      a: [t('Slow down or stop and let the pedestrian cross', 'Sulėtinti greitį ar sustoti ir praleisti pėsčiąjį'), t('Drive on – the pedestrian is not on the road yet', 'Važiuoti – pėsčiasis dar neįžengė į kelią'), t('Sound the horn and drive on carefully', 'Duoti garso signalą ir atsargiai važiuoti'), t('Give way only once he steps into your lane', 'Praleisti, tik kai jis įžengs į jūsų juostą')],
      c: 0,
      why: t('At an unregulated crossing (sign 533, zebra) you must slow down or stop to let a pedestrian who has stepped, is stepping, or – on roads with one lane each way – is standing at the kerb waiting to cross (p.30). So waiting for him to step into your lane is too late. In settlements the horn may be used only to avoid an accident (p.88).',
        'Prie nereguliuojamos perėjos (ženklas Nr. 533, „zebras“) privalote sulėtinti greitį ar sustoti ir praleisti įžengusį, žengiantį, o keliuose su viena kiekvienos krypties juosta – ir prieš pat važiuojamosios dalies kraštą stovintį bei laukiantį pėsčiąjį (30 p.). Laukti, kol jis įžengs į jūsų juostą, per vėlu. Gyvenvietėse garso signalą galima naudoti tik siekiant išvengti eismo įvykio (88 p.).'),
      ref: 'KET p.30, p.88; Annex 1, sign 533'
    },
    {
      id: 'sig-029', topic: 'signs',
      scene: { type: 'signs', signs: [['w_ped'], ['pedCrossing']], labels: ['A', 'B'], hl: ['sign:0', 'sign:1'] },
      q: TRUE,
      a: [t('A is a warning sign placed before the crossing', 'A – įspėjamasis ženklas, statomas prieš perėją'), t('B is placed at the pedestrian crossing itself', 'B – statomas prie pačios pėsčiųjų perėjos'), t('A is placed at the pedestrian crossing itself', 'A – statomas prie pačios pėsčiųjų perėjos'), t('Both signs are warning signs of the same group', 'Abu ženklai – tos pačios grupės įspėjamieji')],
      c: [0, 1],
      why: t('A – 127 “Pedestrian crossing” is a triangular warning sign placed in advance (in settlements 50–100 m, outside 150–300 m before the crossing, Annex 1, I ch., p.2). B – 533 “Pedestrian crossing” is a blue square sign from the group of informative-regulatory signs (V) and marks the crossing itself.',
        'A – Nr. 127 „Pėsčiųjų perėja“ – trikampis įspėjamasis ženklas, statomas iš anksto (gyvenvietėje 50–100 m, ne gyvenvietėje 150–300 m iki perėjos, 1 priedo I sk. 2 p.). B – Nr. 533 „Pėsčiųjų perėja“ – mėlynas kvadratinis nurodomasis (V grupė) ženklas, žymintis pačią perėją.'),
      ref: 'KET Annex 1, I ch. p.2; signs 127, 533'
    },
    {
      id: 'sig-030', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['w_children'], side: 'right', t: 0.45 }], center: 'broken', caption: t('In a settlement', 'Gyvenvietėje'), hl: ['sign:right'] },
      q: TRUE,
      a: [t('Children may be on the carriageway ahead', 'Važiuojamojoje dalyje gali būti vaikų'), t('The danger starts 50–100 m after the sign', 'Pavojus prasideda už 50–100 m nuo ženklo'), t('It limits speed to 30 km/h on the whole section', 'Jis riboja greitį iki 30 km/h visame ruože'), t('It marks a crossing for pupils only', 'Jis žymi perėją, skirtą tik moksleiviams')],
      c: [0, 1],
      why: t('Sign 105 “Children” warns of a section where children may be on the carriageway (near kindergartens, schools, playgrounds). In settlements the dangerous section begins 50–100 m after a warning sign (Annex 1, I ch., p.2). A warning sign sets no speed limit and does not mark a crossing.',
        'Ženklas Nr. 105 „Vaikai“ įspėja apie ruožą, kur važiuojamojoje dalyje gali būti vaikų (prie darželių, mokyklų, žaidimų aikštelių). Gyvenvietėje pavojingas ruožas prasideda už 50–100 m nuo įspėjamojo ženklo (1 priedo I sk. 2 p.). Įspėjamasis ženklas greičio neriboja ir perėjos nežymi.'),
      ref: 'KET Annex 1, I ch. p.2; sign 105'
    },
    {
      id: 'sig-031', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['w_slippery'], side: 'right', t: 0.5 }], center: 'broken', caption: t('In a settlement', 'Gyvenvietėje'), hl: ['sign:right'] },
      q: t('In a settlement, where does the section this sign warns about begin?', 'Kur gyvenvietėje prasideda ruožas, apie kurį įspėja šis ženklas?'),
      a: dist(['50–100 m after the sign', 'Už 50–100 m nuo ženklo'], ['150–300 m after the sign', 'Už 150–300 m nuo ženklo'], ['Right at the sign itself', 'Iškart ties pačiu ženklu'], ['300–500 m after the sign', 'Už 300–500 m nuo ženklo']),
      c: 0,
      why: t('Dangerous sections marked with warning signs 101–137, 150, 151 begin 50–100 m after the sign in settlements and 150–300 m outside settlements (Annex 1, I ch., p.2). With plate 801 they begin at the distance shown. 300–500 m is not used; the section does not start right at the sign.',
        'Įspėjamaisiais ženklais Nr. 101–137, 150, 151 žymimas pavojingas ruožas prasideda gyvenvietėje už 50–100 m, ne gyvenvietėje – už 150–300 m nuo ženklo (1 priedo I sk. 2 p.). Su lentele Nr. 801 – už joje nurodyto atstumo. 300–500 m nenumatyta; ruožas neprasideda iškart ties ženklu.'),
      ref: 'KET Annex 1, I ch. p.2; sign 119'
    },
    {
      id: 'sig-032', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['w_curveR'], side: 'right', t: 0.5 }], center: 'solid', caption: t('Outside a settlement', 'Ne gyvenvietėje'), hl: ['sign:right'] },
      q: t('Outside a settlement, where does the bend this sign warns about begin?', 'Kur ne gyvenvietėje prasideda vingis, apie kurį įspėja šis ženklas?'),
      a: dist(['50–100 m after the sign', 'Už 50–100 m nuo ženklo'], ['150–300 m after the sign', 'Už 150–300 m nuo ženklo'], ['500–1000 m after the sign', 'Už 500–1000 m nuo ženklo'], ['Right at the sign itself', 'Iškart ties pačiu ženklu']),
      c: 1,
      why: t('Outside settlements the section marked by a warning sign begins 150–300 m after it (Annex 1, I ch., p.2); 50–100 m applies in settlements. 500–1000 m is not used. Note also: in a bend marked with signs 113–118 stopping is forbidden (p.150.11).',
        'Ne gyvenvietėje įspėjamuoju ženklu pažymėtas ruožas prasideda už 150–300 m (1 priedo I sk. 2 p.); 50–100 m – gyvenvietėse. 500–1000 m nenumatyta. Be to, vingyje, pažymėtame ženklais Nr. 113–118, sustoti draudžiama (150.11 p.).'),
      ref: 'KET Annex 1, I ch. p.2; sign 113; p.150.11'
    },
    {
      id: 'sig-033', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['w_works', 'plate:150 m'], side: 'right', t: 0.5 }], center: 'broken', hl: ['sign:right'] },
      q: t('The plate is “Distance to object” (801). Where does the road works section begin?', 'Lentelė – „Atstumas iki objekto“ (Nr. 801). Kur prasideda kelio darbų ruožas?'),
      a: [t('150 m after the sign, as on the plate', 'Už 150 m nuo ženklo, kaip nurodyta lentelėje'), t('At the sign; the works are 150 m long', 'Ties ženklu; darbų ruožas yra 150 m ilgio'), t('After 50–100 m; the works are 150 m long', 'Už 50–100 m; darbų ruožas yra 150 m ilgio'), t('150–300 m after the sign, as usual', 'Už 150–300 m nuo ženklo, kaip įprasta')],
      c: 0,
      why: t('With plate 801 “Distance to object” the dangerous section begins at the distance on the plate (Annex 1, I ch., p.2). A plate showing the LENGTH of the section is 805/806 “Zone ahead”: then the section starts after the usual 50–100 m (150–300 m outside towns) and lasts as long as shown. The usual distances do not apply when 801 is used.',
        'Su lentele Nr. 801 „Atstumas iki objekto“ pavojingas ruožas prasideda už lentelėje nurodyto atstumo (1 priedo I sk. 2 p.). Ruožo ILGĮ rodo lentelės Nr. 805/806 „Galiojimo zona į priekį“: tada ruožas prasideda už įprastų 50–100 m (ne gyvenvietėje 150–300 m) ir tęsiasi nurodytą ilgį. Esant Nr. 801, įprasti atstumai netaikomi.'),
      ref: 'KET Annex 1, I ch. p.2; signs 106, 801, 805'
    },
    {
      id: 'sig-034', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['w_minor'] }], v: [{ id: 'A', arm: 'S', d: 150, to: 'S', you: true }], hl: ['sign:S'] },
      q: TRUE,
      a: [t('You are driving on the main road', 'Jūs važiuojate pagrindiniu keliu'), t('A minor road crosses yours ahead', 'Priekyje jūsų kelią kerta šalutinis kelias'), t('An equal intersection: give way to the right', 'Lygiareikšmė sankryža – duokite kelią iš dešinės'), t('A minor road joins only from the right', 'Šalutinis kelias prisijungia tik iš dešinės')],
      c: [0, 1],
      why: t('Sign 108 “Crossroads with a minor road” warns that the main road is crossed by a minor road; a road marked with sign 108 is the main road (p.3.14). An equal intersection is sign 107; a minor road joining from the right only is sign 109.',
        'Ženklas Nr. 108 „Sankryža su šalutiniu keliu“ įspėja, kad pagrindinį kelią kerta šalutinis kelias; ženklu Nr. 108 pažymėtas kelias yra pagrindinis (3.14 p.). Lygiareikšmių kelių sankryža – ženklas Nr. 107; šalutinis kelias tik iš dešinės – ženklas Nr. 109.'),
      ref: 'KET p.3.14; Annex 1, signs 107–109'
    },
    {
      id: 'sig-035', topic: 'signs',
      scene: { type: 'signs', signs: [['w_minorR'], ['w_minorL'], ['w_minor']], labels: ['A', 'B', 'C'], hl: ['sign:0'] },
      q: t('Which sign means that a minor road joins your main road ONLY from the right?', 'Kuris ženklas reiškia, kad šalutinis kelias prie jūsų pagrindinio kelio prisijungia TIK iš dešinės?'),
      a: L('A', 'B', 'C'),
      c: 0,
      why: t('A – 109 “Side road on the right”. B – 110 “Side road on the left”. C – 108 “Crossroads with a minor road”: minor roads on both sides. All three mark your road as the main road.',
        'A – Nr. 109 „Šalutinis kelias iš dešinės“. B – Nr. 110 „Šalutinis kelias iš kairės“. C – Nr. 108 „Sankryža su šalutiniu keliu“: šalutinis kelias kerta iš abiejų pusių. Visi trys žymi, kad jūsų kelias – pagrindinis.'),
      ref: 'KET Annex 1, signs 108–110'
    },
    {
      id: 'sig-036', topic: 'signs',
      scene: { type: 'signs', signs: [['w_rail_barrier'], ['w_rail'], ['railCross']], labels: ['A', 'B', 'C'], hl: ['sign:1', 'sign:2'] },
      q: t('Which signs indicate a level crossing WITHOUT a barrier?', 'Kurie ženklai žymi geležinkelio pervažą BE užtvaro?'),
      a: L('A', 'B', 'C'),
      c: [1, 2],
      why: t('A – 101 “Level crossing with barrier” (fence symbol). B – 102 “Level crossing without barrier” (locomotive). C – the St Andrew’s cross 138 “Single-track railway” marks a crossing without a barrier over a single track (139 – multi-track).',
        'A – Nr. 101 „Pervaža su užtvaru“ (tvorelės simbolis). B – Nr. 102 „Pervaža be užtvaro“ (garvežys). C – Andriejaus kryžius Nr. 138 „Vienkelis geležinkelis“ žymi pervažą be pakeliamojo užtvaro per vienkelį geležinkelį (Nr. 139 – daugiakelis).'),
      ref: 'KET Annex 1, signs 101, 102, 138, 139'
    },
    {
      id: 'sig-037', topic: 'signs',
      scene: { type: 'rail', lanes: [1, 1], town: false, items: [{ type: 'rail', x: 380 }, { type: 'sign', x: 300, s: ['railCross'], key: 'rc', size: 40 }], v: [{ id: 'A', x: 120, to: 'stop', stopX: 255, you: true, kind: 'quad', n: 1 }], hl: ['sign:rc'] },
      q: t('No STOP line, sign 204, light or barrier here; a train is approaching. Where must you stop?', 'Čia nėra nei „Stop“ linijos, nei ženklo Nr. 204, nei šviesoforo ar užtvaro; artėja traukinys. Kur privalote sustoti?'),
      a: [t('No closer than 10 m to the first rail', 'Ne arčiau kaip 10 m nuo pirmojo bėgio'), t('Right in front of the first rail', 'Prieš pat pirmąjį pervažos bėgį'), t('No closer than 5 m to the first rail', 'Ne arčiau kaip 5 m nuo pirmojo bėgio'), t('No closer than 50 m to the level crossing', 'Ne arčiau kaip 50 m nuo geležinkelio pervažos')],
      c: 0,
      why: t('Giving way to a train you stop before the STOP line, sign 204, a light or a barrier; if there are none – no closer than 10 m from the first rail (p.170). 50 m is the zone where stopping and parking are forbidden (p.150.1), not the place to wait for a train; 5 m is the crossing/junction distance.',
        'Duodamas kelią traukiniui vairuotojas sustoja prieš „Stop“ liniją, ženklą Nr. 204, šviesoforą ar užtvarą, o jei jų nėra, – ne arčiau kaip 10 m nuo pirmojo bėgio (170 p.). 50 m – zona, kurioje draudžiama sustoti ir stovėti (150.1 p.), o ne traukinio laukimo vieta; 5 m – perėjų ir sankryžų atstumas.'),
      ref: 'KET p.170, p.150.1; Annex 1, sign 138'
    },
    {
      id: 'sig-038', topic: 'signs',
      scene: { type: 'signs', signs: [['residential']], hl: ['sign:0'] },
      q: t('Which statements about the zone beginning with this sign are correct?', 'Kurie teiginiai apie zoną, prasidedančią šiuo ženklu, teisingi?'),
      a: [t('The speed limit here is 20 km/h', 'Didžiausias leidžiamas greitis – 20 km/h'), t('Pedestrians may walk on the whole carriageway', 'Pėstieji gali eiti visa važiuojamąja dalimi'), t('The speed limit here is 30 km/h', 'Didžiausias leidžiamas greitis – 30 km/h'), t('Overtaking slow vehicles is allowed', 'Lėtas transporto priemones lenkti leidžiama')],
      c: [0, 1],
      why: t('In a residential zone (sign 552) the speed limit is 20 km/h and overtaking is forbidden (p.176). Pedestrians may move along the whole carriageway and have priority, but must not hinder traffic without need (p.175). 30 km/h is the limit in a cycle street (p.178.3).',
        'Gyvenamojoje zonoje (ženklas Nr. 552) leidžiama važiuoti ne greičiau kaip 20 km/h, lenkti draudžiama (176 p.). Pėstieji gali judėti visa važiuojamąja dalimi ir turi pirmumo teisę, tačiau neturi trukdyti eismui (175 p.). 30 km/h – riba dviračių gatvėje (178.3 p.).'),
      ref: 'KET p.175, p.176; Annex 1, sign 552'
    },
    {
      id: 'sig-039', topic: 'signs',
      scene: { type: 't', missing: 'N', walk: true, signs: [{ arm: 'S', s: ['residentialEnd'] }], v: [{ id: 'A', arm: 'S', to: 'R', you: true, signal: 'R', n: 2 }, { id: 'B', arm: 'W', to: 'S', color: 'blue', n: 1 }], hl: ['sign:S'] },
      q: t('You are leaving a residential zone. Car B is on the road you are entering. Who goes first?', 'Išvažiuojate iš gyvenamosios zonos. Automobilis B važiuoja keliu, į kurį įsukate. Kas važiuoja pirmas?'),
      a: [t('Car B – leaving the zone you must give way', 'Automobilis B – išvažiuodami iš zonos duodate kelią'), t('You – because car B is on your left side', 'Jūs – nes automobilis B yra jūsų kairėje pusėje'), t('You – a vehicle turning right has priority over B', 'Jūs – sukančiam į dešinę čia suteikiama pirmenybė prieš B'), t('Whoever reaches the junction first goes first', 'Tas, kuris pirmas privažiuoja sankryžą, važiuoja pirmas')],
      c: 0,
      why: t('A driver entering a road from a residential zone must give way to vehicles on that road and to pedestrians whose path he crosses (p.177); a road is the main road in relation to a road marked with sign 553 (p.3.14). Left/right and arrival order do not matter here.',
        'Įvažiuodamas į kelią iš gyvenamosios zonos vairuotojas privalo duoti kelią juo artėjančioms transporto priemonėms ir pėstiesiems, kurių kryptį kerta (177 p.); kelias yra pagrindinis kelio, pažymėto ženklu Nr. 553, atžvilgiu (3.14 p.). Kairė ar dešinė ir atvykimo eilė čia nesvarbi.'),
      ref: 'KET p.3.14, p.177; Annex 1, sign 553'
    },
    {
      id: 'sig-040', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['motorway'], side: 'right', t: 0.5 }], center: 'solid', objects: [{ t: 0.3, color: 'grey' }], hl: ['sign:right'] },
      q: t('Which of these may NOT drive on the road starting at this sign?', 'Kurioms iš šių transporto priemonių draudžiama važiuoti keliu, prasidedančiu šiuo ženklu?'),
      a: [t('A B1 quadricycle that can reach 90 km/h', 'B1 keturračiui, galinčiam važiuoti 90 km/h'), t('A moped with an experienced rider', 'Mopedui, kurį vairuoja patyręs vairuotojas'), t('A car with a trailer, max 100 km/h', 'Automobiliui su priekaba, galinčiam 100 km/h'), t('A motorcycle that can reach 120 km/h', 'Motociklui, galinčiam važiuoti 120 km/h')],
      c: [0, 1],
      why: t('On motorways (501) and expressways (555) it is forbidden to ride mopeds, ALL kinds of quadricycles and other vehicles except cars, motorcycles, tricycles and cars/motorcycles with trailers able to reach at least 60 km/h (p.174.1). A quadricycle is banned regardless of its speed.',
        'Automagistralėse (Nr. 501) ir greitkeliuose (Nr. 555) draudžiama važiuoti mopedais, VISŲ rūšių keturračiais ir kitomis transporto priemonėmis, išskyrus automobilius, motociklus, triračius, automobilius ir motociklus su priekabomis, galinčius važiuoti ne mažesniu kaip 60 km/h greičiu (174.1 p.). Keturratis draudžiamas nepriklausomai nuo greičio.'),
      ref: 'KET p.174.1; Annex 1, signs 501, 555'
    },
    {
      id: 'sig-041', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['motorway'], side: 'right', t: 0.5 }], center: 'solid', hl: ['sign:right'] },
      q: t('What is forbidden on the road starting at this sign?', 'Kas draudžiama kelyje, prasidedančiame šiuo ženklu?'),
      a: [t('Reversing to reach an exit you have missed', 'Važiuoti atbulam iki praleisto išvažiavimo'), t('Stopping outside specially designated areas', 'Sustoti ne tam specialiai skirtose aikštelėse'), t('Changing lanes after signalling and checking mirrors', 'Persirikiuoti, įjungus posūkio signalą ir apsidairius'), t('Towing a broken-down car with a rigid tow bar', 'Vilkti sugedusį automobilį standžia vilktimi')],
      c: [0, 1],
      why: t('On motorways it is forbidden to stop or park except in special areas, to make U-turns or reverse, to enter/leave at non-designated places and to tow with a FLEXIBLE tow rope (p.174.2–174.5). Changing lanes properly is allowed, and towing with a rigid bar is not forbidden there.',
        'Automagistralėse draudžiama sustoti ar stovėti, išskyrus specialias aikšteles, apsisukti ar važiuoti atbulam, įvažiuoti ar išvažiuoti tam neskirtose vietose ir vilkti LANKSČIA vilktimi (174.2–174.5 p.). Tvarkingai persirikiuoti leidžiama, o vilkti standžia vilktimi ten nedraudžiama.'),
      ref: 'KET p.174.2–174.5; Annex 1, sign 501'
    },
    {
      id: 'sig-042', topic: 'signs',
      scene: { type: 'signs', signs: [['main']], caption: t('A STOP line is painted in your lane, but this sign stands at the junction', 'Jūsų juostoje nubrėžta „Stop“ linija, tačiau sankryžoje pastatytas šis ženklas'), hl: ['sign:0'] },
      q: t('The road marking and the sign contradict each other. Which do you follow?', 'Kelio ženklinimas ir kelio ženklas prieštarauja vienas kitam. Kuo vadovaujatės?'),
      a: [t('The road sign at the junction', 'Sankryžoje pastatytu kelio ženklu'), t('The road marking in your lane', 'Jūsų juostoje nubrėžtu ženklinimu'), t('Whichever of the two is stricter', 'Tuo iš jų, kuris griežtesnis'), t('Whichever was installed later', 'Tuo, kuris įrengtas vėliau')],
      c: 0,
      why: t('If the requirements of a road sign and road marking differ, you follow the road sign (p.8). Variable-message signs and a traffic controller would take precedence even over that, but there is no “stricter” or “newer” rule.',
        'Jeigu kelio ženklo ir kelio ženklinimo reikalavimai skiriasi, reikia vadovautis kelio ženklu (8 p.). Kintamos informacijos ženklai ir reguliuotojas turėtų dar didesnę pirmenybę, bet taisyklės „griežtesnis“ ar „naujesnis“ nėra.'),
      ref: 'KET p.8'
    },
    {
      id: 'sig-043', topic: 'signs',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', laneLine: 'broken', items: [{ type: 'sign', x: 110, s: ['busLane'], key: 'bl' }, { type: 'text', x: 470, y: 266, text: 'A', w: 30 }], v: [{ id: 'A', x: 170, lane: 1, to: 'S', you: true }, { x: 330, lane: 0, kind: 'bus' }], hl: ['sign:bl'] },
      q: t('The right lane is a route-transport lane marked “A”. May you drive straight along it?', 'Dešinioji juosta – maršrutiniam transportui, pažymėta „A“. Ar galite ja važiuoti tiesiai?'),
      a: [t('No – only enter it just before a right turn', 'Ne – į ją galima tik prieš posūkį į dešinę'), t('Yes – when no bus is behind you', 'Taip – kai už jūsų nevažiuoja autobusas'), t('Yes – at night when buses do not run', 'Taip – naktį, kai autobusai nevažiuoja'), t('Yes – if you have four or more people', 'Taip – jei automobilyje 4 ar daugiau žmonių')],
      c: 0,
      why: t('In a lane marked with sign 523 and “A”, non-route vehicles may not drive (p.181). Drivers turning right must move into it if it is at the right edge and not separated by a solid line (p.182). Time limits apply only if shown by plates; the “4+” exception exists only for lanes marked “A+” and “4+” (p.181.1.4).',
        'Ženklu Nr. 523 ir raide „A“ pažymėta juosta ne maršrutinėms transporto priemonėms važiuoti draudžiama (181 p.). Sukantys į dešinę privalo į ją persirikiuoti, jei ji dešiniajame krašte ir neatskirta ištisine linija (182 p.). Laiko apribojimai galioja tik esant lentelėms; išimtis „4+“ – tik „A+“ ir „4+“ pažymėtoms juostoms (181.1.4 p.).'),
      ref: 'KET p.181, p.181.1, p.182; Annex 1, sign 523'
    },
    {
      id: 'sig-044', topic: 'signs',
      scene: { type: 'road', lanes: [1, 1], center: 'broken', items: [{ type: 'busstop', x: 380 }, { type: 'sign', x: 340, s: ['busStop'], key: 'bs', size: 30 }], v: [{ id: 'A', x: 120, to: 'S', you: true }, { x: 400, y: 232, kind: 'bus', signal: 'L' }], caption: t('In a settlement', 'Gyvenvietėje'), hl: ['sign:bs'] },
      q: TRUE,
      a: [t('No stopping within 15 m of the stop if it hinders buses', 'Arčiau kaip 15 m nuo stotelės sustoti draudžiama, jei trukdytumėte'), t('You must give way to a bus pulling out of the stop', 'Privalote duoti kelią autobusui, pradedančiam važiuoti iš stotelės'), t('Only stopping within 5 m of the sign is forbidden', 'Draudžiama sustoti tik arčiau kaip 5 m nuo ženklo'), t('A bus leaving the stop must give way to you', 'Iš stotelės išvažiuojantis autobusas turi duoti kelią jums')],
      c: [0, 1],
      why: t('Stopping in a stop bay and within 15 m of it (or of sign 548) is forbidden if it would hinder route transport (p.150.9). In settlements drivers must give way to route vehicles starting from a marked stop (p.179); the bus driver must make sure he is given way (p.180). 5 m is not the right distance.',
        'Sustoti stotelės aikštelėje ir arčiau kaip 15 m nuo jos (ar nuo ženklo Nr. 548) draudžiama, jei tai kliudytų maršrutiniam transportui (150.9 p.). Gyvenvietėje vairuotojai privalo duoti kelią maršrutiniam transportui, pradedančiam važiuoti iš pažymėtos stotelės (179 p.); autobuso vairuotojas turi įsitikinti, kad jam duodamas kelias (180 p.). 5 m – netinkamas atstumas.'),
      ref: 'KET p.150.9, p.179, p.180; Annex 1, sign 548'
    },
    {
      id: 'sig-045', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['noHorn'], side: 'right', t: 0.45 }], center: 'broken', objects: [{ t: 0.28, color: 'green' }], hl: ['sign:right'] },
      q: t('When may you use the horn in the zone of this sign?', 'Kada šio ženklo zonoje galima naudoti garso signalą?'),
      a: [t('Only to avoid a road accident', 'Tik siekiant išvengti eismo įvykio'), t('To warn a driver you are overtaking', 'Įspėjant lenkiamą transporto priemonę'), t('To warn a pedestrian at a crossing', 'Įspėjant pėsčiąjį prie perėjos'), t('To alert a driver who missed a green light', 'Paraginant žaliojo signalo nepastebėjusį')],
      c: 0,
      why: t('Sign 331 “No sound signals” forbids the horn except to avoid a road accident. Warning an overtaken driver by horn is possible only outside settlements and not in this zone (p.89); warning pedestrians or “waking up” drivers is not an exception.',
        'Ženklas Nr. 331 „Naudoti garso signalą draudžiama“ draudžia garso signalus, išskyrus atvejus, kai siekiama išvengti eismo įvykio. Lenkiamą vairuotoją garsu įspėti galima tik ne gyvenvietėse ir ne šio ženklo zonoje (89 p.); pėsčiųjų įspėjimas ar vairuotojų „žadinimas“ – ne išimtis.'),
      ref: 'KET p.88, p.89; Annex 1, sign 331'
    },
    {
      id: 'sig-046', topic: 'signs',
      scene: { type: 'signs', signs: [['w_deer'], ['w_bumps'], ['w_twoway']], labels: ['A', 'B', 'C'], hl: ['sign:2'] },
      q: t('Which sign warns that two-way traffic begins?', 'Kuris ženklas įspėja apie dvipusio eismo pradžią?'),
      a: L('A', 'B', 'C'),
      c: 2,
      why: t('C – 126 “Two-way traffic”: start of a section with oncoming traffic. A – 131 “Wild animals”. B – 120 “Uneven road”.',
        'C – Nr. 126 „Dvipusis eismas“: prasideda ruožas su priešpriešiniu eismu. A – Nr. 131 „Laukiniai gyvūnai“. B – Nr. 120 „Nelygus kelias“.'),
      ref: 'KET Annex 1, signs 120, 126, 131'
    },
    {
      id: 'sig-047', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['w_lights'], side: 'right', t: 0.5 }], center: 'broken', light: { state: 'off', t: 0.1 }, hl: ['sign:right'] },
      q: t('What does this warning sign indicate?', 'Ką nurodo šis įspėjamasis ženklas?'),
      a: [t('Traffic-light control ahead (junction, crossing or section)', 'Priekyje šviesoforais reguliuojama sankryža, perėja ar ruožas'), t('A level crossing with flashing lights and a lifting barrier ahead', 'Priekyje geležinkelio pervaža su šviesoforu ir pakeliamuoju užtvaru'), t('Only road works with temporary traffic lights', 'Tik kelio darbai su laikinais šviesoforais'), t('The lights are off: the junction is now equal', 'Šviesoforai išjungti, todėl sankryža lygiareikšmė')],
      c: 0,
      why: t('Sign 112 “Traffic lights” warns of an intersection, pedestrian crossing or road section regulated by traffic lights. Level crossings have their own signs 101/102; road works – 106. Whether a junction without working lights is equal depends on priority signs, not on sign 112.',
        'Ženklas Nr. 112 „Šviesoforas“ įspėja apie šviesoforais reguliuojamą sankryžą, pėsčiųjų perėją ar kelio ruožą. Pervažoms skirti ženklai Nr. 101/102, kelio darbams – Nr. 106. Ar sankryža be veikiančių šviesoforų lygiareikšmė, lemia pirmumo ženklai, o ne ženklas Nr. 112.'),
      ref: 'KET Annex 1, signs 101, 102, 106, 112'
    },
    {
      id: 'sig-048', topic: 'signs',
      scene: { type: 'signs', signs: [['parking']], hl: ['sign:0'] },
      q: t('Where can the zone of this “Parking place” sign end?', 'Kur gali baigtis šio ženklo „Stovėjimo vieta“ zona?'),
      a: [t('At the next junction with priority signs', 'Kitoje pirmumo ženklais pažymėtoje sankryžoje'), t('At the next sign 332–335 or 528–532', 'Ties kitu ženklu Nr. 332–335 arba Nr. 528–532'), t('Exactly 20 m beyond the sign itself', 'Lygiai už 20 m nuo paties ženklo'), t('At the next “End of restrictions” sign', 'Ties kitu ženklu „Apribojimų pabaiga“')],
      c: [0, 1],
      why: t('The parking rules of signs 528–532 apply up to the nearest intersection marked with priority signs (or 107–110/410), in settlements without one – to the settlement end, and also only up to the next sign 528–532 or 332–335 (Annex 1, V ch., p.8.1–8.2). There is no 20 m rule, and sign 336 ends prohibitory zones, not sign 528.',
        'Ženklų Nr. 528–532 stovėjimo tvarka galioja iki artimiausios pirmumo ženklais (ar Nr. 107–110/410) pažymėtos sankryžos, gyvenvietėje be jos – iki gyvenvietės pabaigos, taip pat tik iki kito ženklo Nr. 528–532 arba Nr. 332–335 (1 priedo V sk. 8.1–8.2 p.). 20 m taisyklės nėra, o ženklas Nr. 336 baigia draudžiamųjų ženklų zonas, ne Nr. 528.'),
      ref: 'KET Annex 1, V ch. p.8.1–8.2; signs 528, 336'
    },
    {
      id: 'sig-049', topic: 'signs',
      scene: { type: 'signs', signs: [['noOvertakeEnd'], ['endAll'], ['speedEnd:70']], labels: ['A', 'B', 'C'], hl: ['sign:0', 'sign:1'] },
      q: t('Which signs end the overtaking ban of sign 325?', 'Kurie ženklai panaikina ženklo Nr. 325 draudimą lenkti?'),
      a: L('A', 'B', 'C'),
      c: [0, 1],
      why: t('A – 326 “End of no-overtaking zone”. B – 336 “End of restrictions” ends the zones of 319, 325, 327, 329, 331–335, so also the overtaking ban. C – 330 “End of speed limit” ends only the 70 km/h limit.',
        'A – Nr. 326 „Lenkimo draudimo pabaiga“. B – Nr. 336 „Apribojimų pabaiga“ panaikina Nr. 319, 325, 327, 329, 331–335 zonas, taigi ir draudimą lenkti. C – Nr. 330 „Greičio ribojimo pabaiga“ panaikina tik 70 km/h ribojimą.'),
      ref: 'KET Annex 1, signs 325, 326, 330, 336'
    },
    {
      id: 'sig-101', topic: 'signs',
      scene: { type: 'signs', signs: [['noPark', 'plate:8–17']], hl: ['sign:0'] },
      q: t('The plate shows the time of validity (826). When may you leave your car parked here?', 'Lentelė rodo galiojimo laiką (Nr. 826). Kada čia galite palikti automobilį stovėti?'),
      a: [t('On a Tuesday at 18.30', 'Antradienį 18.30 val.'), t('On a Sunday at 7.00', 'Sekmadienį 7.00 val.'), t('On a Saturday at 12.00', 'Šeštadienį 12.00 val.'), t('On a Monday at 9.00', 'Pirmadienį 9.00 val.')],
      c: [0, 1],
      why: t('Plate 826 “Time of validity” means the sign applies EVERY day in the hours shown – here 8–17. So parking is forbidden from 8 to 17 also on Saturday, and on Monday at 9. Outside these hours (18.30, 7.00) parking is allowed. Validity only on working days would need plate 823 or 828.',
        'Lentelė Nr. 826 „Galiojimo laikas“ reiškia, kad ženklas galioja KASDIEN nurodytomis valandomis – čia 8–17. Todėl stovėti draudžiama nuo 8 iki 17 val. ir šeštadienį, ir pirmadienį 9 val. Už šių valandų ribų (18.30, 7.00) stovėti galima. Galiojimą tik darbo dienomis nurodytų lentelės Nr. 823 ar 828.'),
      ref: 'KET Annex 1, signs 333, 823, 826, 828'
    },
    {
      id: 'sig-102', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['noPark'], side: 'right', t: 0.45 }], center: 'broken', objects: [{ t: 0.35, color: 'yellow' }], hl: ['sign:right'] },
      q: t('For whom does this sign NOT apply?', 'Kam šis ženklas NEGALIOJA?'),
      a: [t('A taxi with the taximeter switched on', 'Taksi automobiliui su įjungtu taksometru'), t('A car marked “Person with a disability”', 'Automobiliui su ženklu „Asmuo su negalia“'), t('An electric car while it is charging', 'Elektromobiliui jo įkrovimo metu'), t('A car with the hazard lights switched on', 'Automobiliui su įjungta avarine signalizacija')],
      c: [0, 1],
      why: t('Sign 333 “No parking” does not apply to vehicles with the “Person with a disability” sign or parking card, nor to taxis with the taximeter on. There is no exception for electric cars (that would need plate 855) or for hazard lights.',
        'Ženklas Nr. 333 „Stovėti draudžiama“ negalioja „Asmuo su negalia“ ženklu ar kortele pažymėtoms transporto priemonėms ir taksi su įjungtu taksometru. Išimties elektromobiliams nėra (tam reikėtų lentelės Nr. 855), avarinė signalizacija – taip pat ne išimtis.'),
      ref: 'KET Annex 1, signs 333, 855'
    },
    {
      id: 'sig-103', topic: 'signs',
      scene: { type: 'signs', signs: [['priorityOverOncoming'], ['oncomingPriority']], labels: ['A', 'B'], hl: ['sign:1'] },
      q: t('Which sign obliges you to give way to oncoming traffic in a narrow section?', 'Kuris ženklas įpareigoja siaurame ruože duoti kelią priešpriešiniam eismui?'),
      a: [t('Only sign A', 'Tik ženklas A'), t('Only sign B', 'Tik ženklas B'), t('Both signs', 'Abu ženklai'), t('Neither sign', 'Nė vienas iš jų')],
      c: 1,
      why: t('B – round sign 205 “Priority for oncoming traffic”: you give way to vehicles in the section or approaching from the other end. A – square sign 206 “Priority over oncoming traffic”: you have priority.',
        'B – apvalus ženklas Nr. 205 „Priešpriešinio eismo pirmenybė“: duodate kelią siaurame ruože esančioms ar iš kito galo artėjančioms transporto priemonėms. A – kvadratinis ženklas Nr. 206 „Pirmenybė priešpriešinio eismo atžvilgiu“: pirmenybę turite jūs.'),
      ref: 'KET Annex 1, signs 205, 206'
    },
    {
      id: 'sig-104', topic: 'signs',
      scene: { type: 'view', signs: [{ s: ['speed:90'], side: 'right', t: 0.45 }], center: 'broken', caption: t('Outside a settlement, asphalt road', 'Ne gyvenvietėje, asfaltuotas kelias'), hl: ['sign:right'] },
      q: t('You drive a quadricycle. What is the highest speed you may drive here?', 'Vairuojate keturratį. Kokiu didžiausiu greičiu čia galite važiuoti?'),
      a: dist(['70 km/h', '70 km/h'], ['90 km/h', '90 km/h'], ['80 km/h', '80 km/h'], ['60 km/h', '60 km/h']),
      c: 0,
      why: t('Outside settlements quadricycles may drive no faster than 70 km/h (p.131.6). Where signs raise the limit, your speed still may not exceed the maximum set in p.131 for your vehicle (p.132) – so 90 km/h on the sign does not apply to you. 80 km/h is the limit for e.g. novice drivers on asphalt roads (p.131.2).',
        'Ne gyvenvietėse keturračiais leidžiama važiuoti ne greičiau kaip 70 km/h (131.6 p.). Kai ženklai leidžia daugiau, vairuotojo greitis vis tiek negali viršyti 131 p. tai transporto priemonei nustatyto (132 p.) – todėl ženkle nurodyti 90 km/h jums netaikomi. 80 km/h – pvz., pradedančiųjų riba asfaltuotuose keliuose (131.2 p.).'),
      ref: 'KET p.131.6, p.132; Annex 1, sign 329'
    },
    {
      id: 'sig-105', topic: 'signs',
      scene: { type: 'signs', signs: [['noStop', 'plate:Darbo dienos']], hl: ['sign:0'] },
      q: t('When does this sign (with plate 823 “Working days”) forbid stopping?', 'Kada šis ženklas (su lentele Nr. 823 „Darbo dienos“) draudžia sustoti?'),
      a: [t('On an ordinary Tuesday morning', 'Įprastą antradienio rytą'), t('On an ordinary Friday evening', 'Įprastą penktadienio vakarą'), t('On an ordinary Saturday morning', 'Įprastą šeštadienio rytą'), t('On a public holiday, a Wednesday', 'Švenčių dieną trečiadienį')],
      c: [0, 1],
      why: t('Plate 823 “Working days” means Monday to Friday inclusive, EXCEPT public holidays set in the Labour Code and days off declared by the Government. So Tuesday and Friday – yes; Saturday and a holiday falling on a Wednesday – no (those are “non-working days”, plate 822).',
        'Lentelė Nr. 823 „Darbo dienos“ – nuo pirmadienio iki penktadienio imtinai, IŠSKYRUS Darbo kodekse nustatytas švenčių dienas ir Vyriausybės paskelbtas ne darbo dienas. Todėl antradienį ir penktadienį – draudžia; šeštadienį ir trečiadienį pasitaikiusią švenčių dieną – ne (tai „ne darbo dienos“, lentelė Nr. 822).'),
      ref: 'KET Annex 1, signs 332, 822, 823'
    },
    {
      id: 'sig-106', topic: 'signs',
      scene: { type: 'road', lanes: [1, 1], center: 'solid', items: [{ type: 'sign', x: 100, s: ['aheadOnly'], key: 'ao' }, { type: 'side', x: 380, y: 244, w: 90, h: 60, fill: '#8d9198' }, { type: 'text', x: 425, y: 320, text: 'Degalinė', w: 90 }, { type: 'side', x: 300, y: 96, w: 70, h: 60, fill: '#8d9198' }, { type: 'text', x: 335, y: 80, text: 'Kiemas', w: 70 }], v: [{ id: 'A', x: 170, to: 'S', you: true }], hl: ['sign:ao'] },
      q: t('This sign stands at the start of a road section, not before a junction. What may you do before the next junction?', 'Šis ženklas pastatytas kelio ruožo pradžioje, ne prieš sankryžą. Ką galite daryti iki kitos sankryžos?'),
      a: [t('Turn right into the petrol station', 'Sukti į dešinę į degalinę'), t('Continue straight on the road', 'Važiuoti toliau tiesiai keliu'), t('Turn left into the yard on the opposite side', 'Sukti į kairę į priešais esantį kiemą'), t('Make a U-turn on the section', 'Apsisukti šiame kelio ruože')],
      c: [0, 1],
      why: t('Sign 401 “Ahead only” at the start of a section applies up to the nearest intersection and does not forbid turning right into adjacent territories (Annex 1, sign 401). Turning left into the yard or a U-turn are not allowed – and here a solid line 1.1 would also forbid crossing.',
        'Ruožo pradžioje pastatytas ženklas Nr. 401 „Važiuoti tiesiai“ galioja iki artimiausios sankryžos ir nedraudžia sukti į dešinę, kai norima įvažiuoti į šalia kelio esančias teritorijas (1 priedas, ženklas Nr. 401). Sukti į kairę į kiemą ar apsisukti negalima – be to, čia ištisinės 1.1 linijos kirsti draudžiama.'),
      ref: 'KET Annex 1, sign 401; Annex 3, marking 1.1'
    },
    {
      id: 'sig-107', topic: 'signs',
      scene: { type: 'signs', signs: [['w_children'], ['w_ped'], ['pedCrossing'], ['parking']], labels: ['A', 'B', 'C', 'D'], hl: ['sign:0', 'sign:1'] },
      q: t('Which of these are warning signs?', 'Kurie iš šių ženklų yra įspėjamieji?'),
      a: L('A', 'B', 'C', 'D'),
      c: [0, 1],
      why: t('Warning signs are triangles: A – 105 “Children”, B – 127 “Pedestrian crossing”. C – 533 “Pedestrian crossing” and D – 528 “Parking place” are square blue signs of group V (informative-regulatory), even though C shows a similar picture.',
        'Įspėjamieji ženklai – trikampiai: A – Nr. 105 „Vaikai“, B – Nr. 127 „Pėsčiųjų perėja“. C – Nr. 533 „Pėsčiųjų perėja“ ir D – Nr. 528 „Stovėjimo vieta“ – mėlyni kvadratiniai V grupės (nurodomieji) ženklai, nors C atvaizdas panašus.'),
      ref: 'KET Annex 1, signs 105, 127, 528, 533'
    },
    {
      id: 'sig-108', topic: 'signs',
      scene: { type: 'x', signs: [{ arm: 'S', s: ['turnLeft'] }], v: [{ id: 'A', arm: 'S', to: 'L', you: true, signal: 'L' }], hl: ['sign:S'] },
      q: t('What may you do at this intersection?', 'Ką galite daryti šioje sankryžoje?'),
      a: [t('Turn left here', 'Sukti į kairę'), t('Make a U-turn', 'Apsisukti čia'), t('Go straight on', 'Važiuoti tiesiai'), t('Turn right here', 'Sukti į dešinę')],
      c: [0, 1],
      why: t('Sign 403 “Turn left” allows driving only in the direction of the arrow and also making a U-turn; it applies at the intersection before which it stands and not to route transport. Straight on and right are forbidden. (Sign 402 “Turn right” does not allow a U-turn.)',
        'Ženklas Nr. 403 „Važiuoti į kairę“ leidžia važiuoti tik rodyklės kryptimi ir apsisukti; galioja toje sankirtoje, prieš kurią pastatytas, ir netaikomas maršrutiniam transportui. Tiesiai ir į dešinę – negalima. (Ženklas Nr. 402 „Važiuoti į dešinę“ apsisukti neleidžia.)'),
      ref: 'KET Annex 1, signs 402, 403'
    }
  ]);
})();
