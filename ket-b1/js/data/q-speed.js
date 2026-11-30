(() => {
  const t = (en, lt) => ({ en, lt });
  const opts = (...xs) => xs.map((x) => t(x + ' km/h', x + ' km/h'));
  KET.addQuestions([
    {
      id: 'spd-001', topic: 'speed',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['plate:KAUNAS'], side: 'right', t: 0.45, size: 90 }], caption: t('Settlement start · no speed sign', 'Gyvenvietės pradžia · greičio ženklo nėra') },
      q: t('You have just entered a settlement. There are no speed limit signs. Which statements are correct?', 'Ką tik įvažiavote į gyvenvietę. Greičio ribojimo ženklų nėra. Kurie teiginiai teisingi?'),
      a: [
        t('All vehicles here may go at most 50 km/h, novices too', 'Visoms transporto priemonėms čia – ne daugiau kaip 50 km/h'),
        t('A novice driver here may go at most 40 km/h', 'Pradedančiajam vairuotojui čia – ne daugiau kaip 40 km/h'),
        t('In a car park here the limit is 20 km/h', 'Stovėjimo aikštelėje čia – ne daugiau kaip 20 km/h'),
        t('On a two-lane street here the limit is 60 km/h', 'Gatvėje su dviem juostomis – ne daugiau kaip 60 km/h')
      ],
      c: [0, 2],
      why: t('Correct: in settlements every vehicle is limited to 50 km/h (p.129), and in car parks to 20 km/h (p.130). Wrong: KET has no separate 40 km/h settlement limit for novices – their reduced limits (p.131.2) apply only outside settlements. Wrong: the number of lanes does not raise the 50 km/h limit; only a sign can.', 'Teisinga: gyvenvietėse visoms transporto priemonėms leidžiama ne daugiau kaip 50 km/h (p.129), o stovėjimo aikštelėse – ne daugiau kaip 20 km/h (p.130). Neteisinga: KET nenustato pradedantiesiems atskiro 40 km/h greičio gyvenvietėje – jų sumažinti greičiai (p.131.2) taikomi tik ne gyvenvietėse. Neteisinga: juostų skaičius 50 km/h ribos nepadidina, ją pakeisti gali tik kelio ženklas.'),
      ref: 'KET p.129, p.130, p.131.2'
    },
    {
      id: 'spd-002', topic: 'speed',
      scene: { type: 'view', center: 'broken', objects: [{ t: 0.3, color: 'green' }], caption: t('Car · 5 years experience · asphalt · outside settlement', 'Automobilis · 5 m. stažas · asfaltas · ne gyvenvietė') },
      q: t('A driver with 5 years’ experience drives a car (no trailer) on an asphalt road outside a settlement. There are no signs. What is the maximum speed?', 'Vairuotojas, turintis 5 metų stažą, vairuoja automobilį (be priekabos) asfaltuotu keliu ne gyvenvietėje. Ženklų nėra. Koks didžiausias leistinas greitis?'),
      a: opts(70, 80, 90, 110), c: 2,
      why: t('90 km/h is correct: p.131.1 allows cars 90 km/h on asphalt or concrete roads outside settlements. 70 km/h is the limit on other (e.g. gravel) roads. 80 km/h is the novice limit on asphalt (p.131.2). 110 km/h applies only on motorways and expressways in November–March.', '90 km/h – teisinga: p.131.1 automobiliams ne gyvenvietėse keliais su asfalto ar betono danga leidžia 90 km/h. 70 km/h – riba kituose (pvz., žvyro) keliuose. 80 km/h – pradedančiųjų riba asfaltuotame kelyje (p.131.2). 110 km/h taikoma tik automagistralėse ir greitkeliuose lapkričio–kovo mėn.'),
      ref: 'KET p.131.1'
    },
    {
      id: 'spd-003', topic: 'speed',
      scene: { type: 'view', gravel: true, caption: t('Gravel road outside a settlement', 'Žvyrkelis ne gyvenvietėje') },
      q: t('Which drivers may drive at 70 km/h on this gravel road outside a settlement (no signs)?', 'Kurie vairuotojai šiuo žvyrkeliu ne gyvenvietėje (ženklų nėra) gali važiuoti 70 km/h greičiu?'),
      a: [
        t('An experienced driver in a car', 'Patyręs vairuotojas automobiliu'),
        t('A novice driver in a car', 'Pradedantysis vairuotojas automobiliu'),
        t('A driver towing a car on a rope', 'Vairuotojas, velkantis lanksčia vilktimi'),
        t('A driver in a farm tractor', 'Vairuotojas ratiniu traktoriumi')
      ],
      c: [0, 1],
      why: t('Correct: on roads other than asphalt/concrete cars are limited to 70 km/h for experienced (p.131.1) and novice drivers alike (p.131.2). Wrong: towing with a flexible tow rope is limited to 50 km/h (p.131.5). Wrong: tractors and self-propelled machines may go at most 50 km/h (p.131.7).', 'Teisinga: ne asfaltuotais ir ne betonuotais keliais automobiliais leidžiama 70 km/h tiek patyrusiems (p.131.1), tiek pradedantiesiems vairuotojams (p.131.2). Neteisinga: velkant lanksčia vilktimi leidžiama ne daugiau kaip 50 km/h (p.131.5). Neteisinga: traktoriais ir savaeigėmis mašinomis – ne daugiau kaip 50 km/h (p.131.7).'),
      ref: 'KET p.131.1, p.131.2, p.131.5, p.131.7'
    },
    {
      id: 'spd-004', topic: 'speed',
      scene: { type: 'illus', name: 'novice', caption: t('Car · licence for 6 months · asphalt road', 'Automobilis · pažymėjimas 6 mėn. · asfaltas') },
      q: t('You drive a car and have had your licence for 6 months. What is your maximum speed on an asphalt road outside a settlement?', 'Vairuojate automobilį, vairuotojo pažymėjimą turite 6 mėnesius. Kokiu didžiausiu greičiu galite važiuoti asfaltuotu keliu ne gyvenvietėje?'),
      a: opts(70, 80, 90, 100), c: 1,
      why: t('80 km/h is correct: a novice driving a category B vehicle may go 80 km/h on asphalt/concrete roads (p.131.2). 70 km/h is the novice limit on other roads, 90 km/h is the novice limit on expressways (and the regular limit on asphalt), 100 km/h is the novice limit on motorways.', '80 km/h – teisinga: pradedantysis, vairuojantis B kategorijos transporto priemonę, asfaltuotais ar betonuotais keliais gali važiuoti 80 km/h (p.131.2). 70 km/h – pradedančiųjų riba kituose keliuose, 90 km/h – pradedančiųjų riba greitkeliuose (ir patyrusių – asfaltuotame kelyje), 100 km/h – pradedančiųjų riba automagistralėse.'),
      ref: 'KET p.131.2'
    },
    {
      id: 'spd-005', topic: 'speed',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, v: [{ id: 'A', you: true, x: 260, lane: 0, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Automagistralė / motorway · 1 m. stažas', w: 290 }], caption: t('July · novice driver · car', 'Liepa · pradedantysis vairuotojas · automobilis') },
      q: t('A novice driver (1 year experience) drives a car on a motorway in July. What is the maximum speed?', 'Pradedantysis vairuotojas (1 metų stažas) automobiliu važiuoja automagistrale liepos mėnesį. Koks didžiausias leistinas greitis?'),
      a: opts(90, 100, 110, 130), c: 1,
      why: t('100 km/h is correct: novices may drive at most 100 km/h on motorways all year round (p.131.2). 130 km/h (April–October) and 110 km/h (November–March) are the seasonal limits for experienced drivers (p.131.1). 90 km/h is the novice limit on expressways.', '100 km/h – teisinga: pradedantieji automagistralėmis visus metus gali važiuoti ne daugiau kaip 100 km/h (p.131.2). 130 km/h (balandžio–spalio mėn.) ir 110 km/h (lapkričio–kovo mėn.) – sezoniniai greičiai patyrusiems vairuotojams (p.131.1). 90 km/h – pradedančiųjų riba greitkeliuose.'),
      ref: 'KET p.131.1, p.131.2'
    },
    {
      id: 'spd-006', topic: 'speed',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['speed:90'], side: 'right', t: 0.45 }], caption: t('Quadricycle (not light) · 5 years · asphalt', 'Keturratis (ne lengvasis) · 5 m. stažas · asfaltas') },
      q: t('You have 5 years’ experience and drive a quadricycle (not a light one) on an asphalt road outside a settlement. A 90 km/h sign is posted. How fast may you go?', 'Turite 5 metų stažą ir vairuojate keturratį (ne lengvąjį) asfaltuotu keliu ne gyvenvietėje. Pastatytas 90 km/h ženklas. Kokiu didžiausiu greičiu galite važiuoti?'),
      a: opts(50, 70, 80, 90), c: 1,
      why: t('70 km/h is correct: quadricycles and heavy-duty quadricycles may go at most 70 km/h outside settlements (p.131.6), and a sign may not raise a driver above the limit set for his vehicle (p.132). 90 km/h is the sign and the car limit, 80 km/h is the novice car limit, 50 km/h is the flexible-tow and tractor limit.', '70 km/h – teisinga: keturračiais ir galingaisiais keturračiais ne gyvenvietėse leidžiama ne daugiau kaip 70 km/h (p.131.6), o ženklas negali leisti viršyti transporto priemonei nustatyto didžiausio greičio (p.132). 90 km/h – ženklo ir automobilio riba, 80 km/h – pradedančiojo automobiliu riba, 50 km/h – vilkimo lanksčia vilktimi ir traktorių riba.'),
      ref: 'KET p.131.6, p.132'
    },
    {
      id: 'spd-007', topic: 'speed',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, weather: 'snow', v: [{ id: 'A', you: true, x: 260, lane: 0, to: 'S' }, { x: 400, lane: 1, color: 'grey', to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Automagistralė · sausis / motorway · January', w: 310 }] },
      q: t('A driver with 10 years’ experience drives a car on a motorway in January. What is the maximum speed?', 'Vairuotojas, turintis 10 metų stažą, automobiliu važiuoja automagistrale sausio mėnesį. Koks didžiausias leistinas greitis?'),
      a: opts(100, 110, 120, 130), c: 1,
      why: t('110 km/h is correct: on motorways cars may go 130 km/h in April–October but only 110 km/h in November–March (p.131.1). 120 km/h is the expressway limit in April–October. 100 km/h is the novice motorway limit (p.131.2).', '110 km/h – teisinga: automagistralėse automobiliais balandžio–spalio mėn. leidžiama 130 km/h, o lapkričio–kovo mėn. – tik 110 km/h (p.131.1). 120 km/h – greitkelių riba balandžio–spalio mėn. 100 km/h – pradedančiųjų riba automagistralėse (p.131.2).'),
      ref: 'KET p.131.1, p.131.2'
    },
    {
      id: 'spd-008', topic: 'speed',
      scene: { type: 'illus', name: 'tow', kind: 'rope', val: '? km/h' },
      explainScene: { type: 'illus', name: 'tow', kind: 'rope', val: '4–6 m · 50 km/h' },
      q: t('You are towing a broken-down car with a flexible tow rope outside a settlement. Which statements are correct?', 'Ne gyvenvietėje velkate sugedusį automobilį lanksčia vilktimi. Kurie teiginiai teisingi?'),
      a: [
        t('Speed must not exceed 50 km/h', 'Greitis – ne didesnis kaip 50 km/h'),
        t('Speed must not exceed 70 km/h', 'Greitis – ne didesnis kaip 70 km/h'),
        t('The rope must be 4–6 m long', 'Vilkties ilgis – nuo 4 iki 6 m'),
        t('The rope may be up to 8 m long', 'Vilkties ilgis – iki 8 m')
      ],
      c: [0, 2],
      why: t('Correct: with a flexible connection the limit is 50 km/h (p.131.5) and the rope must be 4–6 m long, marked with bright flags or brightly coloured (p.215). Wrong: 70 km/h is the limit for a rigid tow bar. Wrong: a rope longer than 6 m is not allowed.', 'Teisinga: velkant lanksčia vilktimi leidžiama ne daugiau kaip 50 km/h (p.131.5), o lanksčios vilkties ilgis turi būti 4–6 m, ji žymima ryškiaspalvėmis vėliavėlėmis arba yra ryškios spalvos (p.215). Neteisinga: 70 km/h – riba velkant standžia vilktimi. Neteisinga: ilgesnė kaip 6 m lanksti vilktis neleidžiama.'),
      ref: 'KET p.131.5, p.215'
    },
    {
      id: 'spd-009', topic: 'speed',
      scene: { type: 'signs', signs: [['residential'], ['parking']] },
      q: t('In which places is the maximum speed 20 km/h for all vehicles?', 'Kuriose vietose visoms transporto priemonėms leidžiama važiuoti ne didesniu kaip 20 km/h greičiu?'),
      a: [
        t('In a residential zone', 'Pažymėtoje gyvenamojoje zonoje'),
        t('In a car park (parking area)', 'Automobilių stovėjimo aikštelėje'),
        t('In the yard of a block of flats', 'Daugiabučių gyvenamųjų namų kieme'),
        t('On a street with a bus lane', 'Gatvėje su autobusų juosta')
      ],
      c: [0, 1, 2],
      why: t('Correct: residential zones are limited to 20 km/h (p.176.1); the residential-zone chapter also applies in yards of apartment blocks (p.178); car parks have a 20 km/h limit (p.130). Wrong: a bus lane does not change the general 50 km/h settlement limit (p.129).', 'Teisinga: gyvenamojoje zonoje – ne daugiau kaip 20 km/h (p.176.1); šio skyriaus reikalavimai taikomi ir daugiabučių namų kiemuose (p.178); stovėjimo aikštelėse – 20 km/h (p.130). Neteisinga: maršrutinio transporto juosta nepakeičia bendros 50 km/h ribos gyvenvietėje (p.129).'),
      ref: 'KET p.130, p.176.1, p.178'
    },
    {
      id: 'spd-010', topic: 'speed',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 150, to: 'S' }, { id: 'B', x: 330, to: 'S', color: 'green' }], items: [{ type: 'dim', x1: 178, x2: 305, y: 280, text: '? m' }, { type: 'text', x: 300, y: 40, text: 'A: 70 km/h', w: 110 }] },
      q: t('You drive at 70 km/h behind car B. Which statements about the distance match KET?', 'Važiuojate 70 km/h greičiu paskui automobilį B. Kurie teiginiai apie atstumą atitinka KET?'),
      a: [
        t('Keep at least the distance covered in two seconds', 'Laikytis bent per dvi sekundes nuvažiuojamo atstumo'),
        t('At 70 km/h keep at least about 35 m', 'Važiuojant 70 km/h – ne mažiau kaip apie 35 m'),
        t('At 70 km/h keep at least about 70 m', 'Važiuojant 70 km/h – ne mažiau kaip apie 70 m'),
        t('Keep at least the distance covered in 1 second', 'Laikytis bent per 1 sekundę nuvažiuojamo atstumo')
      ],
      c: [0, 1],
      why: t('Correct: KET recommends at least the distance covered in two seconds, or at least half the speedometer reading in metres – at 70 km/h that is 35 m (p.126). Wrong: 70 m would be the full speedometer reading, not half. Wrong: one second is too short and is not the KET recommendation.', 'Teisinga: KET rekomenduoja ne mažesnį kaip per dvi sekundes nuvažiuojamą atstumą arba ne mažesnį kaip pusė spidometro rodmens, paversto metrais, – važiuojant 70 km/h tai 35 m (p.126). Neteisinga: 70 m – visas spidometro rodmuo, o ne pusė. Neteisinga: viena sekundė – per mažai, tai ne KET rekomendacija.'),
      ref: 'KET p.126'
    },
    {
      id: 'spd-011', topic: 'speed',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 160, to: 'S', y: 212, n: 1 }, { id: 'C', kind: 'bike', x: 330, y: 237, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: '60 km/h', w: 90 }] },
      q: t('Which statements about the side distance when passing cyclists or pedestrians are correct?', 'Kurie teiginiai apie šoninį atstumą lenkiant dviratininkus ar apvažiuojant pėsčiuosius teisingi?'),
      a: [
        t('At 60 km/h, at least 1.5 m from a cyclist', 'Važiuojant 60 km/h – ne mažiau kaip 1,5 m nuo dviratininko'),
        t('At 40 km/h, at least 1.0 m from a pedestrian', 'Važiuojant 40 km/h – ne mažiau kaip 1,0 m nuo pėsčiojo'),
        t('At 60 km/h, at least 1.0 m from a cyclist', 'Važiuojant 60 km/h – ne mažiau kaip 1,0 m nuo dviratininko'),
        t('Also required if the cyclist uses a separate lane', 'Taikoma ir dviratininkui važiuojant atskira juosta')
      ],
      c: [0, 1],
      why: t('Correct: the minimum side gap is 1.0 m at speeds up to 50 km/h and 1.5 m above 50 km/h (p.126). Wrong: 1.0 m is too little at 60 km/h. Wrong: the side-distance requirement does not apply when driving in a separate lane.', 'Teisinga: šoninis atstumas turi būti ne mažesnis kaip 1,0 m, kai greitis ne didesnis kaip 50 km/h, ir 1,5 m, kai greitis didesnis kaip 50 km/h (p.126). Neteisinga: važiuojant 60 km/h 1,0 m nepakanka. Neteisinga: reikalavimas netaikomas važiuojant atskira eismo juosta.'),
      ref: 'KET p.126'
    },
    {
      id: 'spd-012', topic: 'speed',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['speed:90'], side: 'right', t: 0.45 }], caption: t('Novice (1 year) · car · asphalt', 'Pradedantysis (1 m.) · automobilis · asfaltas') },
      q: t('You are a novice driver (1 year) driving a car. This sign stands on an asphalt road outside a settlement. How fast may you drive?', 'Esate pradedantysis vairuotojas (stažas – 1 metai) ir vairuojate automobilį. Šis ženklas stovi asfaltuotame kelyje ne gyvenvietėje. Kokiu didžiausiu greičiu galite važiuoti?'),
      a: opts(70, 80, 90, 100), c: 1,
      why: t('80 km/h is correct: a sign may allow more, but a driver may not exceed the limit KET sets for him (p.132); for a novice in a car on asphalt that is 80 km/h (p.131.2). 90 km/h is only the sign value, 70 km/h applies on other roads, 100 km/h on motorways.', '80 km/h – teisinga: ženklas gali leisti daugiau, bet vairuotojas negali viršyti jam KET nustatyto greičio (p.132); pradedančiajam automobiliu asfaltuotame kelyje tai 80 km/h (p.131.2). 90 km/h – tik ženklo reikšmė, 70 km/h taikoma kituose keliuose, 100 km/h – automagistralėse.'),
      ref: 'KET p.131.2, p.132'
    },
    {
      id: 'spd-013', topic: 'speed',
      scene: { type: 'illus', name: 'tow', kind: 'bar', val: '? km/h' },
      explainScene: { type: 'illus', name: 'tow', kind: 'bar', val: '≤ 4 m · 70 km/h' },
      q: t('You are towing a car with a rigid tow bar. Which statements are correct?', 'Velkate automobilį standžia vilktimi. Kurie teiginiai teisingi?'),
      a: [
        t('Speed must not exceed 70 km/h', 'Greitis – ne didesnis kaip 70 km/h'),
        t('The bar must not be longer than 4 m', 'Vilkties ilgis – ne didesnis kaip 4 m'),
        t('The towed car may have no one at the wheel', 'Velkamame automobilyje vairuotojo gali nebūti'),
        t('Hazard lights are needed only in the dark', 'Avarinė signalizacija būtina tik tamsoje')
      ],
      c: [0, 1],
      why: t('Correct: with a rigid tow bar the limit is 70 km/h (p.131.5) and the bar may be at most 4 m long (p.215). Wrong: towing without a driver in the towed vehicle is forbidden with any tow connection (p.217.3). Wrong: the towed vehicle must have its hazard lights on at any time of day (p.216).', 'Teisinga: velkant standžia vilktimi leidžiama ne daugiau kaip 70 km/h (p.131.5), o standi vilktis turi būti ne ilgesnė kaip 4 m (p.215). Neteisinga: vilkti be vairuotojo velkamoje transporto priemonėje draudžiama tiek standžia, tiek lanksčia vilktimi (p.217.3). Neteisinga: velkama transporto priemonė bet kuriuo paros metu važiuoja su įjungta avarine šviesos signalizacija (p.216).'),
      ref: 'KET p.131.5, p.215, p.216, p.217.3'
    },
    {
      id: 'spd-014', topic: 'speed',
      scene: { type: 'road', center: 'none', edge: false, items: [{ type: 'sign', x: 90, s: ['parking'] }, { type: 'text', x: 300, y: 40, text: 'Stovėjimo aikštelė / car park', w: 210 }], v: [{ id: 'A', you: true, x: 170, to: 'S', n: 1 }, { x: 300, y: 170, rot: 90, color: 'grey' }, { x: 340, y: 170, rot: 90, color: 'green' }, { x: 420, y: 170, rot: 90, color: 'blue' }, { kind: 'ped', at: [380, 225], rot: 90, walk: true }] },
      q: t('You are driving through a car park. Which statements are correct?', 'Važiuojate per stovėjimo aikštelę. Kurie teiginiai teisingi?'),
      a: [
        t('The maximum speed is 20 km/h', 'Leidžiama važiuoti ne greičiau kaip 20 km/h'),
        t('Overtaking other vehicles is forbidden', 'Lenkti kitas transporto priemones draudžiama'),
        t('Pedestrians must give way to moving cars', 'Pėstieji privalo praleisti važiuojančius automobilius'),
        t('The maximum speed is 30 km/h', 'Leidžiama važiuoti ne greičiau kaip 30 km/h')
      ],
      c: [0, 1],
      why: t('Correct: car parks have a 20 km/h limit (p.130) and overtaking is forbidden there (p.140.8, p.178 with p.176.4). Wrong: in car parks pedestrians have priority over vehicles (p.178 applies p.175). Wrong: 30 km/h is not a KET limit for car parks.', 'Teisinga: stovėjimo aikštelėse leidžiama ne daugiau kaip 20 km/h (p.130), lenkti draudžiama (p.140.8, p.178 kartu su p.176.4). Neteisinga: stovėjimo aikštelėse pėstieji turi pirmumo teisę prieš transporto priemones (p.178 taiko p.175). Neteisinga: 30 km/h – ne KET nustatyta riba stovėjimo aikštelėms.'),
      ref: 'KET p.130, p.140.8, p.175, p.178'
    },
    {
      id: 'spd-101', topic: 'speed',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 260, to: 'S' }], items: [{ type: 'sign', x: 420, s: ['speed:90'] }, { type: 'text', x: 300, y: 40, text: 'B1 · 1 m. stažas / 1 year · keturratis', w: 270 }], caption: t('Novice · quadricycle (not light) · asphalt', 'Pradedantysis · keturratis (ne lengvasis) · asfaltas') },
      q: t('You obtained a B1 licence a year ago and drive a quadricycle (not a light one) on an asphalt road outside a settlement. A 90 km/h sign is posted. What is your maximum speed?', 'B1 kategoriją įgijote prieš metus ir vairuojate keturratį (ne lengvąjį) asfaltuotu keliu ne gyvenvietėje. Pastatytas 90 km/h ženklas. Koks jūsų didžiausias leistinas greitis?'),
      a: opts(45, 70, 80, 90), c: 1,
      why: t('70 km/h is correct: quadricycles are limited to 70 km/h outside settlements (p.131.6) and a sign cannot raise this (p.132). 80 km/h is the novice limit in a category B vehicle (p.131.2 covers A1, A2, A and B – not quadricycles). 90 km/h is only the sign. 45 km/h is the design-speed ceiling of light quadricycles, not of this vehicle.', '70 km/h – teisinga: keturračiais ne gyvenvietėse leidžiama ne daugiau kaip 70 km/h (p.131.6), ženklas šios ribos nepadidina (p.132). 80 km/h – pradedančiojo riba vairuojant B kategorijos transporto priemonę (p.131.2 taikomas A1, A2, A ir B kategorijoms, ne keturračiams). 90 km/h – tik ženklo reikšmė. 45 km/h – lengvojo keturračio projektinio greičio riba, o ne šios transporto priemonės.'),
      ref: 'KET p.131.2, p.131.6, p.132'
    },
    {
      id: 'spd-102', topic: 'speed',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, v: [{ id: 'A', you: true, x: 260, lane: 0, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Automagistralė / motorway · liepa / July', w: 290 }], caption: t('Experienced driver · car + trailer', 'Patyręs vairuotojas · automobilis su priekaba') },
      q: t('An experienced driver drives a car with a trailer on a motorway in July. What is the maximum speed?', 'Patyręs vairuotojas automobiliu su priekaba važiuoja automagistrale liepos mėnesį. Koks didžiausias leistinas greitis?'),
      a: opts(80, 90, 110, 130), c: 1,
      why: t('90 km/h is correct: cars with trailers may go at most 90 km/h on motorways, expressways and asphalt roads (p.131.4). 130 km/h is the summer motorway limit for a car without a trailer (p.131.1), 110 km/h the winter one. 80 km/h is the novice limit on asphalt roads.', '90 km/h – teisinga: lengvaisiais automobiliais su priekabomis automagistralėse, greitkeliuose ir asfaltuotuose keliuose leidžiama ne daugiau kaip 90 km/h (p.131.4). 130 km/h – vasaros riba automagistralėje automobiliui be priekabos (p.131.1), 110 km/h – žiemos. 80 km/h – pradedančiųjų riba asfaltuotame kelyje.'),
      ref: 'KET p.131.1, p.131.4'
    },
    {
      id: 'spd-103', topic: 'speed',
      scene: { type: 'illus', name: 'calendar', from: 'XI|1', to: 'XI|30', label: t('Motorway · 110 km/h?', 'Automagistralė · 110 km/h?') },
      q: t('It is November. Which drivers may drive at 110 km/h on a motorway?', 'Lapkričio mėnuo. Kurie vairuotojai automagistrale gali važiuoti 110 km/h greičiu?'),
      a: [
        t('An experienced driver in a car', 'Patyręs vairuotojas lengvuoju automobiliu'),
        t('An experienced motorcyclist', 'Patyręs vairuotojas motociklu'),
        t('A novice driver in a car', 'Pradedantysis vairuotojas automobiliu'),
        t('An experienced driver with a trailer', 'Patyręs vairuotojas automobiliu su priekaba')
      ],
      c: [0, 1],
      why: t('Correct: in November–March cars and motorcycles may go 110 km/h on motorways (p.131.1). Wrong: a novice is limited to 100 km/h on motorways all year (p.131.2). Wrong: a car with a trailer is limited to 90 km/h (p.131.4).', 'Teisinga: lapkričio–kovo mėn. automagistralėse lengvaisiais automobiliais ir motociklais leidžiama 110 km/h (p.131.1). Neteisinga: pradedančiajam automagistralėje visus metus – ne daugiau kaip 100 km/h (p.131.2). Neteisinga: automobiliui su priekaba – ne daugiau kaip 90 km/h (p.131.4).'),
      ref: 'KET p.131.1, p.131.2, p.131.4'
    },
    {
      id: 'spd-104', topic: 'speed',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, v: [{ id: 'A', x: 330, lane: 1, to: 'S', color: 'green' }, { id: 'B', x: 200, lane: 0, to: 'S', color: 'blue' }], items: [{ type: 'text', x: 300, y: 40, text: 'Greitkelis / expressway · gegužė / May', w: 290 }], caption: t('A – experienced · B – novice (both in cars)', 'A – patyręs · B – pradedantysis (abu automobiliais)') },
      q: t('In May, an experienced driver (A) and a novice driver (B) drive cars on an expressway. What are their maximum speeds?', 'Gegužės mėnesį greitkeliu automobiliais važiuoja patyręs vairuotojas (A) ir pradedantysis vairuotojas (B). Kokie jų didžiausi leistini greičiai?'),
      a: [t('A – 120 km/h, B – 90 km/h', 'A – 120 km/h, B – 90 km/h'), t('A – 130 km/h, B – 100 km/h', 'A – 130 km/h, B – 100 km/h'), t('A – 110 km/h, B – 90 km/h', 'A – 110 km/h, B – 90 km/h'), t('A – 120 km/h, B – 80 km/h', 'A – 120 km/h, B – 80 km/h')],
      c: 0,
      why: t('“A – 120, B – 90” is correct: on expressways cars may go 120 km/h in April–October (p.131.1) and novices 90 km/h (p.131.2). 130/100 km/h are motorway limits, not expressway ones. 110 km/h is the expressway limit only in November–March. 100 km/h is the novice motorway limit, 80 km/h the novice limit on ordinary asphalt roads.', '„A – 120, B – 90“ – teisinga: greitkeliuose balandžio–spalio mėn. automobiliais leidžiama 120 km/h (p.131.1), pradedantiesiems – 90 km/h (p.131.2). 130/100 km/h – automagistralių, o ne greitkelių ribos. 110 km/h greitkelyje taikoma tik lapkričio–kovo mėn. 100 km/h – pradedančiųjų riba automagistralėje, 80 km/h – pradedančiųjų riba įprastame asfaltuotame kelyje.'),
      ref: 'KET p.131.1, p.131.2'
    },
    {
      id: 'spd-105', topic: 'speed',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['speed:70'], side: 'right', t: 0.45 }], caption: t('Light quadricycle · maker’s max speed 45 km/h', 'Lengvasis keturratis · gamintojo nustatytas greitis 45 km/h') },
      q: t('You drive a light quadricycle whose manufacturer’s maximum speed is 45 km/h. Outside a settlement you pass this sign. How fast may you drive?', 'Vairuojate lengvąjį keturratį, kurio gamintojo nustatytas didžiausias greitis – 45 km/h. Ne gyvenvietėje pravažiuojate šį ženklą. Kokiu didžiausiu greičiu galite važiuoti?'),
      a: opts(45, 50, 70, 90), c: 0,
      why: t('45 km/h is correct: a driver may not exceed the manufacturer’s maximum speed even if a sign allows more (p.135.1); a light quadricycle’s design speed is at most 45 km/h (SEAKĮ art. 2.30). 70 km/h is the sign and the quadricycle limit (p.131.6), 50 km/h the settlement limit, 90 km/h the car limit on asphalt.', '45 km/h – teisinga: draudžiama viršyti gamintojo nustatytą maksimalų greitį, net jei ženklas leidžia daugiau (p.135.1); lengvojo keturračio projektinis greitis – ne didesnis kaip 45 km/h (SEAKĮ 2 str. 30 d.). 70 km/h – ženklo ir keturračio riba (p.131.6), 50 km/h – gyvenvietės riba, 90 km/h – automobilio riba asfaltuotame kelyje.'),
      ref: 'KET p.131.6, p.135.1; SEAKĮ 2 str. 30 d.'
    }
  ]);
})();
