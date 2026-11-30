(() => {
  const t = (en, lt) => ({ en, lt });
  const opts = (...xs) => xs.map((x) => t(x + ' km/h', x + ' km/h'));
  KET.addQuestions([
    {
      id: 'spd-001', topic: 'speed',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['plate:KAUNAS'], side: 'right', t: 0.45, size: 90 }] },
      q: t('You have just passed the sign at the start of a settlement. No speed limit sign is shown. What is the maximum speed?', 'Ką tik pravažiavote gyvenvietės pradžios ženklą. Greičio ribojimo ženklo nėra. Koks didžiausias leistinas greitis?'),
      a: opts(40, 50, 60, 70), c: 1,
      why: t('In settlements the maximum speed for all vehicles is 50 km/h unless signs say otherwise.', 'Gyvenvietėse visoms transporto priemonėms leidžiama važiuoti ne didesniu kaip 50 km/h greičiu, jei ženklai nenurodo kitaip.'),
      ref: 'KET p.129'
    },
    {
      id: 'spd-002', topic: 'speed',
      scene: { type: 'view', center: 'broken', objects: [{ t: 0.3, color: 'green' }] },
      q: t('An experienced driver (more than 2 years) drives a car outside a settlement on an asphalt road. What is the maximum speed (no signs)?', 'Patyręs vairuotojas (vairavimo stažas – daugiau kaip 2 metai) vairuoja automobilį ne gyvenvietėje asfaltuotu keliu. Koks didžiausias leistinas greitis (ženklų nėra)?'),
      a: opts(70, 80, 90, 110), c: 2,
      why: t('Outside settlements, cars may go up to 90 km/h on asphalt or concrete roads and up to 70 km/h on other (gravel) roads. Novice drivers have lower limits.', 'Ne gyvenvietėse automobiliais asfaltuotais ar betonuotais keliais leidžiama važiuoti ne didesniu kaip 90 km/h greičiu, kitais keliais – ne didesniu kaip 70 km/h. Pradedantiesiems vairuotojams taikomi mažesni greičio apribojimai.'),
      ref: 'KET p.131.1'
    },
    {
      id: 'spd-003', topic: 'speed',
      scene: { type: 'view', gravel: true },
      q: t('What is the maximum speed of a car on a gravel road outside a settlement?', 'Koks didžiausias leistinas automobilio greitis žvyrkeliu ne gyvenvietėje?'),
      a: opts(50, 70, 80, 90), c: 1,
      why: t('On roads other than asphalt/concrete (e.g. gravel) the limit outside settlements is 70 km/h – for experienced and novice drivers alike.', 'Ne asfaltuotais ir ne betonuotais (pvz., žvyrkeliais) ne gyvenvietėse leidžiama važiuoti ne didesniu kaip 70 km/h greičiu – tiek patyrusiems, tiek pradedantiesiems.'),
      ref: 'KET p.131.1, p.131.2'
    },
    {
      id: 'spd-004', topic: 'speed',
      scene: { type: 'illus', name: 'novice' },
      q: t('You drive a car and have had your licence for 6 months. What is your maximum speed on an asphalt road outside a settlement?', 'Vairuojate automobilį, vairuotojo pažymėjimą turite 6 mėnesius. Kokiu didžiausiu greičiu galite važiuoti asfaltuotu keliu ne gyvenvietėje?'),
      a: opts(70, 80, 90, 100), c: 1,
      why: t('Novice drivers (less than 2 years’ experience) may drive at most 80 km/h on asphalt/concrete roads, 70 km/h on other roads, 90 km/h on expressways and 100 km/h on motorways.', 'Pradedantieji vairuotojai (kurių vairavimo stažas mažesnis kaip 2 metai) asfaltuotais ir betonuotais keliais gali važiuoti ne greičiau kaip 80 km/h, kitais keliais – 70 km/h, greitkeliais – 90 km/h, automagistralėmis – 100 km/h.'),
      ref: 'KET p.131.2'
    },
    {
      id: 'spd-005', topic: 'speed',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, v: [{ id: 'A', you: true, x: 260, lane: 0, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Automagistralė / motorway · 1 m. stažas', w: 290 }] },
      q: t('A novice car driver (1 year experience) on a motorway in July. Maximum speed?', 'Pradedantysis vairuotojas (1 metų stažas) automobiliu važiuoja automagistrale liepos mėnesį. Koks didžiausias leistinas greitis?'),
      a: opts(90, 100, 110, 130), c: 1,
      why: t('Novice drivers may drive at most 100 km/h on motorways, all year round. The seasonal 130/110 km/h limits apply to experienced drivers.', 'Pradedantieji vairuotojai automagistralėmis gali važiuoti ne didesniu kaip 100 km/h greičiu visus metus. Sezoniniai 130/110 km/h greičiai taikomi patyrusiems vairuotojams.'),
      ref: 'KET p.131.2'
    },
    {
      id: 'spd-006', topic: 'speed',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 260, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Keturratis ne gyvenvietėje / quadricycle outside town', w: 330 }] },
      q: t('What is the maximum speed of a quadricycle outside a settlement?', 'Kokiu didžiausiu greičiu ne gyvenvietėje galima važiuoti keturračiu?'),
      a: opts(50, 70, 80, 90), c: 1,
      why: t('Quadricycles and heavy quadricycles may drive at most 70 km/h outside settlements (and of course not faster than their design speed).', 'Keturračiais ir galingaisiais keturračiais ne gyvenvietėse leidžiama važiuoti ne didesniu kaip 70 km/h greičiu (ir ne didesniu už jų didžiausiąjį projektinį greitį).'),
      ref: 'KET p.131.6, p.135'
    },
    {
      id: 'spd-007', topic: 'speed',
      scene: { type: 'road', lanes: [2, 2], center: 'double', town: false, weather: 'snow', v: [{ id: 'A', you: true, x: 260, lane: 0, to: 'S' }, { x: 400, lane: 1, color: 'grey', to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Automagistralė · sausis / motorway · January', w: 310 }] },
      q: t('An experienced car driver on a motorway in January. Maximum speed?', 'Patyręs vairuotojas automobiliu važiuoja automagistrale sausio mėnesį. Koks didžiausias leistinas greitis?'),
      a: opts(100, 110, 120, 130), c: 1,
      why: t('On motorways cars may go 130 km/h from April to October and 110 km/h from November to March. On expressways: 120 / 110 km/h.', 'Automagistralėse automobiliams leidžiama 130 km/h nuo balandžio iki spalio ir 110 km/h nuo lapkričio iki kovo. Greitkeliuose – 120 / 110 km/h.'),
      ref: 'KET p.131.1'
    },
    {
      id: 'spd-008', topic: 'speed',
      scene: { type: 'illus', name: 'tow', kind: 'rope', val: '? km/h' },
      q: t('What is the maximum speed when towing with a flexible tow rope?', 'Kokiu didžiausiu greičiu leidžiama vilkti lanksčia vilktimi?'),
      a: opts(30, 50, 70, 90), c: 1,
      why: t('When towing, the limit is 50 km/h with a flexible rope and 70 km/h with a rigid tow bar.', 'Velkant lanksčia vilktimi leidžiama važiuoti ne greičiau kaip 50 km/h, standžia vilktimi – 70 km/h.'),
      ref: 'KET p.131.5'
    },
    {
      id: 'spd-009', topic: 'speed',
      scene: { type: 'signs', signs: [['residential']] },
      q: t('What is the maximum speed after this sign?', 'Kokiu didžiausiu greičiu leidžiama važiuoti už šio ženklo?'),
      a: opts(10, 20, 30, 50), c: 1,
      why: t('In a residential zone (and in courtyards and car parks) the speed limit is 20 km/h. Pedestrians have priority and overtaking is forbidden.', 'Gyvenamojoje zonoje (taip pat kiemuose ir stovėjimo aikštelėse) leidžiama važiuoti ne greičiau kaip 20 km/h. Pėstieji turi pirmenybę, lenkti draudžiama.'),
      ref: 'KET p.176.1, p.130'
    },
    {
      id: 'spd-010', topic: 'speed',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 150, to: 'S' }, { id: 'B', x: 330, to: 'S', color: 'green' }], items: [{ type: 'dim', x1: 178, x2: 305, y: 280, text: '70 km/h' }] },
      q: t('You drive at 70 km/h. What minimum distance to the car ahead does KET recommend?', 'Važiuojate 70 km/h greičiu. Kokį mažiausią atstumą iki priekyje važiuojančio automobilio rekomenduoja KET?'),
      a: [t('10 m', '10 m'), t('20 m', '20 m'), t('35 m (about 2 seconds)', '35 m (apie 2 sekundes)'), t('70 m', '70 m')],
      c: 2,
      why: t('KET recommends at least the distance covered in 2 seconds, or at least half the speedometer reading in metres: at 70 km/h that is 35 m. In bad conditions keep even more.', 'KET rekomenduoja laikytis ne mažesnio kaip per 2 sekundes nuvažiuojamo atstumo arba ne mažesnio kaip pusė spidometro rodmens, paversto metrais: važiuojant 70 km/h – 35 m. Blogomis sąlygomis atstumas turi būti dar didesnis.'),
      ref: 'KET p.126'
    },
    {
      id: 'spd-011', topic: 'speed',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 160, to: 'S', y: 212, n: 1 }, { id: 'C', kind: 'bike', x: 330, y: 237, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: '60 km/h', w: 90 }] },
      q: t('You are overtaking a cyclist at 60 km/h. What minimum side distance must you leave?', 'Lenkiate dviratininką važiuodami 60 km/h greičiu. Kokį mažiausią šoninį atstumą privalote palikti?'),
      a: [t('0.5 m', '0,5 m'), t('1.0 m', '1,0 m'), t('1.5 m', '1,5 m'), t('2.0 m', '2,0 m')],
      c: 2,
      why: t('When passing pedestrians, cyclists or e-scooter riders you must leave at least 1.0 m at speeds up to 50 km/h and at least 1.5 m above 50 km/h.', 'Apvažiuojant pėsčiuosius, apvažiuojant ar lenkiant dviratininkus ar elektrinių mikrojudumo priemonių vairuotojus, reikia palikti ne mažesnį kaip 1,0 m šoninį atstumą, kai greitis ne didesnis kaip 50 km/h, ir ne mažesnį kaip 1,5 m, kai greitis didesnis kaip 50 km/h.'),
      ref: 'KET p.126'
    },
    {
      id: 'spd-012', topic: 'speed',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['speed:90'], side: 'right', t: 0.45 }] },
      q: t('You are a novice driver (1 year) driving a car. This sign stands on an asphalt road outside a settlement. How fast may you drive?', 'Esate pradedantysis vairuotojas (vairavimo stažas – 1 metai) ir vairuojate automobilį. Šis ženklas stovi asfaltuotame kelyje ne gyvenvietėje. Kokiu greičiu galite važiuoti?'),
      a: opts(70, 80, 90), c: 1,
      why: t('A sign may allow a higher speed, but a driver may never exceed the maximum set for him in KET. For a novice on an asphalt road that is 80 km/h.', 'Ženklai gali leisti didesnį greitį, tačiau vairuotojas negali viršyti jam KET nustatyto didžiausio greičio. Pradedančiajam vairuotojui asfaltuotame kelyje tai – 80 km/h.'),
      ref: 'KET p.131.2, p.132'
    },
    {
      id: 'spd-013', topic: 'speed',
      scene: { type: 'illus', name: 'tow', kind: 'bar', val: '? km/h' },
      q: t('What is the maximum speed when towing with a rigid tow bar?', 'Kokiu didžiausiu greičiu leidžiama vilkti standžia vilktimi?'),
      a: opts(50, 60, 70, 90), c: 2,
      why: t('With a rigid tow bar the limit is 70 km/h; with a flexible rope 50 km/h. A rigid bar may be at most 4 m long.', 'Velkant standžia vilktimi leidžiama ne greičiau kaip 70 km/h, lanksčia – 50 km/h. Standžios vilkties ilgis – ne didesnis kaip 4 m.'),
      ref: 'KET p.131.5, p.215'
    },
    {
      id: 'spd-014', topic: 'speed',
      scene: { type: 'road', center: 'none', edge: false, items: [{ type: 'sign', x: 90, s: ['parking'] }, { type: 'text', x: 300, y: 40, text: 'Stovėjimo aikštelė / car park', w: 210 }], v: [{ id: 'A', you: true, x: 170, to: 'S', n: 1 }, { x: 300, y: 170, rot: 90, color: 'grey' }, { x: 340, y: 170, rot: 90, color: 'green' }, { x: 420, y: 170, rot: 90, color: 'blue' }, { kind: 'ped', at: [380, 225], rot: 90, walk: true }] },
      q: t('What is the maximum speed in a car park (parking area)?', 'Kokiu didžiausiu greičiu leidžiama važiuoti stovėjimo aikštelėje?'),
      a: opts(10, 20, 30, 50), c: 1,
      why: t('In parking areas the speed limit is 20 km/h; overtaking there is forbidden and pedestrians have priority.', 'Stovėjimo aikštelėse leidžiama važiuoti ne didesniu kaip 20 km/h greičiu; lenkti draudžiama, pėstieji turi pirmenybę.'),
      ref: 'KET p.130, p.178'
    }
  ]);
})();
