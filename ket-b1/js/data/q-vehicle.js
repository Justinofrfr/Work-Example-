(() => {
  const t = (en, lt) => ({ en, lt });
  const pm = (...xs) => xs.map((x) => t(x + ' ‰', x.replace('.', ',') + ' ‰'));
  KET.addQuestions([
    {
      id: 'veh-001', topic: 'vehicle',
      scene: { type: 'illus', name: 'alcohol', val: '? ‰', label: t('Experienced car driver', 'Patyręs automobilio vairuotojas') },
      q: t('What is the highest alcohol concentration allowed for an experienced car driver (more than 2 years)?', 'Kokia didžiausia leidžiama alkoholio koncentracija patyrusiam automobilio vairuotojui (vairavimo stažas – daugiau kaip 2 metai)?'),
      a: pm('0.2', '0.4', '0.5', '0.8'), c: 1,
      why: t('The general limit is 0.4 ‰: more than that counts as drunk driving. Novice drivers, drivers of all quadricycles, mopeds and motorcycles and professional drivers have a 0 ‰ limit.', 'Bendra riba – 0,4 ‰. Pradedantiesiems ir profesionaliems vairuotojams, taip pat mopedų, motociklų, triračių ir visų rūšių keturračių vairuotojams leidžiama 0 ‰.'),
      ref: 'SEAKĮ art. 2 (neblaivumas)'
    },
    {
      id: 'veh-002', topic: 'vehicle',
      scene: { type: 'illus', name: 'alcohol', val: '? ‰', label: t('Novice driver', 'Pradedantysis vairuotojas') },
      q: t('What blood alcohol level is allowed for a novice driver?', 'Koks didžiausias girtumas leidžiamas pradedančiajam vairuotojui?'),
      a: pm('0', '0.2', '0.4'), c: 0,
      why: t('For novice drivers any level above 0 ‰ counts as drunk. Not a single drink before driving.', 'Pradedantiesiems vairuotojams bet koks didesnis kaip 0 ‰ girtumas laikomas neblaivumu.'),
      ref: 'SEAKĮ art. 2 (neblaivumas)'
    },
    {
      id: 'veh-003', topic: 'vehicle',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 260, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'B1 · 5 m. stažas / 5 years experience', w: 260 }] },
      q: t('You have driven quadricycles for 5 years. What is your alcohol limit when driving a quadricycle?', 'Keturračius vairuojate jau 5 metus. Kokia jums leidžiama alkoholio koncentracija vairuojant keturratį?'),
      a: pm('0', '0.2', '0.4'), c: 0,
      why: t('Drivers of mopeds, motorcycles, tricycles and all kinds of quadricycles are considered drunk at more than 0 ‰ – regardless of experience.', 'Mopedų, motociklų, triračių ir visų rūšių keturračių vairuotojai laikomi neblaiviais, kai girtumas didesnis kaip 0 ‰, – nesvarbu, koks jų vairavimo stažas.'),
      ref: 'SEAKĮ art. 2 (neblaivumas)'
    },
    {
      id: 'veh-004', topic: 'vehicle',
      scene: { type: 'illus', name: 'novice' },
      q: t('Who is a "novice driver"?', 'Kas yra pradedantysis vairuotojas?'),
      a: [t('A driver of A, A1, A2, B or B1 vehicles with less than 2 years’ driving experience', 'A, A1, A2, B, B1 kategorijų vairuotojas, kurio vairavimo stažas iki 2 metų'), t('Any driver under 21', 'Bet kuris jaunesnis kaip 21 metų vairuotojas'), t('A driver with less than 1 year’s experience', 'Vairuotojas, kurio vairavimo stažas iki 1 metų')],
      c: 0,
      why: t('A novice driver is someone who has the right to drive A, A1, A2, B or B1 vehicles and has less than two years of driving experience. Lower speeds and a 0 ‰ alcohol limit apply.', 'Pradedantysis vairuotojas – asmuo, įgijęs teisę vairuoti A, A1, A2, B, B1 kategorijos motorinę transporto priemonę ir turintis vairavimo stažą iki dvejų metų.'),
      ref: 'SEAKĮ art. 2.53'
    },
    {
      id: 'veh-005', topic: 'vehicle',
      scene: { type: 'illus', name: 'novice' },
      q: t('What does the novice-driver sign look like and where is it placed?', 'Kaip atrodo pradedančiojo vairuotojo skiriamasis ženklas ir kur jis tvirtinamas?'),
      a: [t('White square, green border, green maple leaf – at the left rear', 'Baltas kvadratas, žalias kraštas, žalias klevo lapas – gale kairėje'), t('Yellow triangle with "!" – at the front', 'Geltonas trikampis su „!“ – priekyje'), t('Red letter "N" – on the roof', 'Raudona raidė „N“ – ant stogo')],
      c: 0,
      why: t('The novice sign is a white square with a green border and a green maple leaf (100–150 mm), fixed at the left rear of the vehicle.', 'Pradedančiojo vairuotojo ženklas – baltas kvadratas su žaliu kraštu ir žaliu klevo lapu (100–150 mm), tvirtinamas transporto priemonės gale kairėje.'),
      ref: 'KET Annex 4 p.18'
    },
    {
      id: 'veh-006', topic: 'vehicle',
      scene: { type: 'illus', name: 'calendar', from: '?|?', to: '?|?', label: t('Studded tyres?', 'Dygliuotos padangos?') },
      explainScene: { type: 'illus', name: 'calendar', from: 'IV|10', to: 'X|31', label: t('Studded tyres?', 'Dygliuotos padangos?') },
      q: t('During which period is it forbidden to drive with studded tyres?', 'Kuriuo laikotarpiu draudžiama eksploatuoti transporto priemones su dygliuotomis padangomis?'),
      a: [t('From 10 April to 31 October', 'Nuo balandžio 10 d. iki spalio 31 d.'), t('From 1 March to 30 November', 'Nuo kovo 1 d. iki lapkričio 30 d.'), t('From 1 May to 30 September', 'Nuo gegužės 1 d. iki rugsėjo 30 d.')],
      c: 0,
      why: t('Studded tyres are banned from 10 April to 31 October. If winter conditions last longer the minister may extend their use.', 'Nuo balandžio 10 d. iki spalio 31 d. draudžiama eksploatuoti transporto priemones su dygliuotomis padangomis. Užsitęsus žiemos sąlygoms, dygliuotų padangų naudojimas gali būti pratęstas susisiekimo ministro įsakymu.'),
      ref: 'KET p.229'
    },
    {
      id: 'veh-007', topic: 'vehicle',
      scene: { type: 'illus', name: 'calendar', from: '?|?', to: '?|?', label: t('Summer tyres on a car?', 'Vasarinės padangos automobiliui?') },
      explainScene: { type: 'illus', name: 'calendar', from: 'XI|10', to: 'III|31', label: t('Summer tyres on a car?', 'Vasarinės padangos automobiliui?') },
      q: t('When is it forbidden to drive a car with summer tyres?', 'Kada draudžiama eksploatuoti automobilį su vasarinėmis padangomis?'),
      a: [t('From 10 November to 31 March', 'Nuo lapkričio 10 d. iki kovo 31 d.'), t('From 1 December to 28 February', 'Nuo gruodžio 1 d. iki vasario 28 d.'), t('From 1 October to 30 April', 'Nuo spalio 1 d. iki balandžio 30 d.')],
      c: 0,
      why: t('Cars and their trailers may not use summer tyres from 10 November to 31 March. (Quadricycles have a different rule – see the next question.)', 'Nuo lapkričio 10 d. iki kovo 31 d. draudžiama eksploatuoti automobilius ir priekabas su vasarinėmis padangomis. Keturračiams taikoma kita taisyklė.'),
      ref: 'KET p.230'
    },
    {
      id: 'veh-008', topic: 'vehicle',
      scene: { type: 'illus', name: 'calendar', from: '?|?', to: '?|?', label: t('Quadricycle · summer tyres?', 'Keturratis · vasarinės padangos?') },
      explainScene: { type: 'illus', name: 'calendar', from: 'XII|1', to: 'II|28', label: t('Quadricycle · summer tyres?', 'Keturratis · vasarinės padangos?') },
      q: t('When is it forbidden to ride a quadricycle with summer tyres?', 'Kada draudžiama eksploatuoti keturratį su vasarinėmis padangomis?'),
      a: [t('Never – the tyre rule applies only to cars', 'Niekada – padangų taisyklė taikoma tik automobiliams'), t('In December–February, and in March–November when the road is even partly snowy or icy', 'Gruodžio–vasario mėn., o kovo–lapkričio mėn. – kai kelias bent iš dalies apsnigtas ar apledėjęs'), t('Only from 10 November to 31 March', 'Tik nuo lapkričio 10 d. iki kovo 31 d.')],
      c: 1,
      why: t('Mopeds, motorcycles, tricycles and all kinds of quadricycles may not use summer tyres in December–February, nor in March–November if at least part of the carriageway is snowy or icy.', 'Mopedus, motociklus, triračius ir visų rūšių keturračius su vasarinėmis padangomis eksploatuoti draudžiama gruodžio–vasario mėn., o kovo–lapkričio mėn. – jeigu bent dalis važiuojamosios dalies apsnigta ar apledėjusi.'),
      ref: 'KET p.230'
    },
    {
      id: 'veh-009', topic: 'vehicle',
      scene: { type: 'illus', name: 'tyre', val: '? mm', depth: 1.6 },
      q: t('What is the minimum tyre tread depth of a passenger car in summer?', 'Koks mažiausias leistinas lengvojo automobilio padangų protektoriaus gylis vasarą?'),
      a: [t('1.0 mm', '1,0 mm'), t('1.6 mm', '1,6 mm'), t('3.0 mm', '3,0 mm'), t('4.0 mm', '4,0 mm')],
      c: 1,
      why: t('For cars (M1/N1) the minimum tread depth is 1.6 mm, and 3.0 mm from 10 November to 31 March. Worn tyres greatly lengthen braking on wet roads.', 'Lengviesiems automobiliams mažiausias protektoriaus gylis – 1,6 mm, o nuo lapkričio 10 d. iki kovo 31 d. – 3,0 mm.'),
      ref: 'Techniniai reikalavimai p.5.7.1'
    },
    {
      id: 'veh-010', topic: 'vehicle',
      scene: { type: 'illus', name: 'tyre', val: '? mm', depth: 3 },
      q: t('What minimum tread depth must car tyres have from 10 November to 31 March?', 'Kokio mažiausio gylio turi būti automobilio padangų protektorius nuo lapkričio 10 d. iki kovo 31 d.?'),
      a: [t('1.6 mm', '1,6 mm'), t('2.0 mm', '2,0 mm'), t('3.0 mm', '3,0 mm'), t('5.0 mm', '5,0 mm')],
      c: 2,
      why: t('In the winter period (10 November – 31 March) tyre tread must be at least 3.0 mm; the rest of the year at least 1.6 mm.', 'Žiemos laikotarpiu (lapkričio 10 d. – kovo 31 d.) protektorius turi būti ne mažesnis kaip 3,0 mm, kitu metu – 1,6 mm.'),
      ref: 'Techniniai reikalavimai p.5.7.1'
    },
    {
      id: 'veh-011', topic: 'vehicle',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 300, y: 232, hazard: true }, { kind: 'police', x: 400, y: 232, lights: true }] },
      q: t('A police officer stops you and asks for your documents. What must you do?', 'Policijos pareigūnas jus sustabdo ir prašo dokumentų. Ką privalote daryti?'),
      a: [t('Stop and hand them over without getting out of the vehicle', 'Sustoti ir pateikti juos neišlipdamas iš transporto priemonės'), t('Get out and bring them to the police car', 'Išlipti ir nunešti juos į policijos automobilį'), t('Only show them through the closed window', 'Tik parodyti juos pro uždarytą langą')],
      c: 0,
      why: t('A driver stopped by an officer must stop and, on request, hand over the documents without getting out of the vehicle (unless asked to). Hazard lights must be on when stopped by an officer.', 'Tikrinančio pareigūno stabdomas vairuotojas privalo sustoti ir, pareigūnui pareikalavus, pateikti dokumentus neišlipdamas iš transporto priemonės. Tikrinančiam pareigūnui sustabdžius, įjungiama avarinė šviesos signalizacija.'),
      ref: 'KET p.16, p.91.3'
    },
    {
      id: 'veh-012', topic: 'vehicle',
      scene: { type: 'illus', name: 'dash', lamp: 'highbeam' },
      q: t('What does this blue lamp on the dashboard mean?', 'Ką reiškia ši mėlyna kontrolinė lemputė prietaisų skydelyje?'),
      a: [t('High beams (main beams) are on', 'Įjungtos tolimosios šviesos'), t('Dipped beams are on', 'Įjungtos artimosios šviesos'), t('Front fog lights are on', 'Įjungti priekiniai rūko žibintai')],
      c: 0,
      why: t('The blue headlamp with straight horizontal rays shows high beams. Dipped beams are shown in green with downward-slanting rays. Remember to dip at least 150 m before oncoming traffic.', 'Mėlyna lemputė su tiesiais spinduliais – tolimosios šviesos. Artimosios rodomos žalia lempute su žemyn pakreiptais spinduliais.'),
      ref: 'KET p.95'
    },
    {
      id: 'veh-013', topic: 'vehicle',
      scene: { type: 'illus', name: 'dash', lamp: 'lowbeam' },
      q: t('This green lamp is on. Which lights are switched on?', 'Dega ši žalia lemputė. Kokios šviesos įjungtos?'),
      a: [t('Dipped beams', 'Artimosios šviesos'), t('High beams', 'Tolimosios šviesos'), t('Rear fog light', 'Galinis rūko žibintas')],
      c: 0,
      why: t('Green lamp with rays slanting down = dipped beams. In daytime you must drive with dipped beams or daytime running lights; in the dark with dipped or high beams.', 'Žalia lemputė su žemyn pakreiptais spinduliais – artimosios šviesos. Šviesiuoju paros metu privaloma važiuoti su artimosiomis šviesomis arba dienos žibintais, tamsiuoju paros metu – su artimosiomis arba tolimosiomis šviesomis.'),
      ref: 'KET p.94, p.97'
    },
    {
      id: 'veh-014', topic: 'vehicle',
      scene: { type: 'view', center: 'broken', objects: [{ t: 0.25, lane: 'oncoming', color: 'grey', lights: true }] },
      q: t('It is a sunny day. Which lights must be on while driving?', 'Saulėta diena. Kokios šviesos turi būti įjungtos važiuojant?'),
      a: [t('Dipped beams or daytime running lights', 'Artimosios šviesos arba dienos žibintai'), t('None – it is light enough', 'Jokių – pakankamai šviesu'), t('Front fog lights', 'Priekiniai rūko žibintai')],
      c: 0,
      why: t('In daytime motor vehicles must drive with dipped beams or special daytime running lights switched on. Fog lights are only for bad visibility.', 'Šviesiuoju paros metu motorinių transporto priemonių vairuotojai privalo važiuoti su įjungtomis artimosiomis šviesomis arba dienos žibintais. Rūko žibintai – tik esant blogam matomumui.'),
      ref: 'KET p.97, p.98'
    },
    {
      id: 'veh-015', topic: 'vehicle',
      scene: { type: 'illus', name: 'documents' },
      q: t('A new passenger car (category M1) must have its first compulsory technical inspection after how long?', 'Po kiek laiko naujam lengvajam automobiliui (M1 klasės) reikia pirmosios privalomosios techninės apžiūros?'),
      a: [t('1 year', '1 metų'), t('2 years', '2 metų'), t('3 years, then every 2 years', '3 metų, vėliau kas 2 metus')],
      c: 2,
      why: t('For M1 cars the first technical inspection is due 3 years after first registration, then every 24 months.', 'M1 klasės automobiliams pirmoji techninė apžiūra – po 3 metų nuo pirmosios registracijos, vėliau – kas 24 mėnesius.'),
      ref: 'LTSA (privalomoji techninė apžiūra)'
    },
    {
      id: 'veh-016', topic: 'vehicle',
      scene: { type: 'illus', name: 'medical' },
      q: t('Before the Regitra theory exam you must have…', 'Prieš „Regitros“ teorijos egzaminą privalote turėti…'),
      a: [t('ID document, valid driver medical certificate and first-aid training certificate', 'Asmens dokumentą, galiojančią vairuotojo medicininę pažymą ir pirmosios pagalbos mokymo pažymėjimą'), t('Only an ID document', 'Tik asmens dokumentą'), t('A car registration certificate', 'Automobilio registracijos liudijimą')],
      c: 0,
      why: t('Regitra requires an ID document, an electronic driver medical certificate valid for the category, and a compulsory first-aid training certificate. The driving school also sends data about completed training.', '„Regitra“ reikalauja asmens dokumento, kategorijai tinkamos elektroninės vairuotojo medicininės pažymos ir privalomojo pirmosios pagalbos mokymo pažymėjimo.'),
      ref: 'regitra.lt – teorijos egzaminas'
    }
  ]);
})();
