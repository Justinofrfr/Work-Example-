(() => {
  const t = (en, lt) => ({ en, lt });
  const pm = (...xs) => xs.map((x) => t(x + ' ‰', x.replace('.', ',') + ' ‰'));
  KET.addQuestions([
    {
      id: 'veh-001', topic: 'vehicle',
      scene: { type: 'illus', name: 'alcohol', val: '? ‰', label: t('Car · 5 years experience', 'Automobilis · 5 m. stažas') },
      q: t('A driver with 5 years’ experience drives his own car (not a taxi). What is the highest alcohol concentration allowed while driving?', 'Vairuotojas, turintis 5 metų stažą, vairuoja savo lengvąjį automobilį (ne taksi). Kokia didžiausia leidžiama alkoholio koncentracija vairuojant?'),
      a: pm('0.0', '0.2', '0.4', '0.5'), c: 2,
      why: t('0.4 ‰ is correct: SEAKĮ sets 0.4 ‰ as the general maximum while driving. 0.0 ‰ applies to novices, taxi drivers, drivers of mopeds, motorcycles, tricycles and quadricycles etc. – not to this driver. 0.2 ‰ and 0.5 ‰ are limits used in other countries, not in Lithuania.', '0,4 ‰ – teisinga: SEAKĮ nustato 0,4 ‰ bendrą didžiausią leidžiamą koncentraciją vairuojant. 0,0 ‰ taikoma pradedantiesiems, taksi, mopedų, motociklų, triračių, keturračių ir kt. vairuotojams – ne šiam vairuotojui. 0,2 ‰ ir 0,5 ‰ – kitose šalyse taikomos ribos, Lietuvoje jų nėra.'),
      ref: 'SEAKĮ 2 str. 43 d.'
    },
    {
      id: 'veh-002', topic: 'vehicle',
      scene: { type: 'illus', name: 'alcohol', val: '0.00 ‰', label: t('Who must have 0 ‰?', 'Kam leistina tik 0 ‰?') },
      q: t('For which drivers is the allowed alcohol concentration 0 ‰ (any amount above zero counts as drunk)?', 'Kuriems vairuotojams leistina alkoholio koncentracija – 0 ‰ (bet koks didesnis kiekis laikomas neblaivumu)?'),
      a: [
        t('A novice driver driving a car', 'Pradedančiajam vairuotojui, vairuojančiam automobilį'),
        t('A quadricycle driver with 10 years’ experience', 'Keturračio vairuotojui, turinčiam 10 metų stažą'),
        t('A taxi driver with 15 years’ experience', 'Taksi vairuotojui, turinčiam 15 metų stažą'),
        t('A car driver with 3 years’ driving experience', 'Automobilio vairuotojui, turinčiam 3 metų vairavimo stažą')
      ],
      c: [0, 1, 2],
      why: t('Correct: SEAKĮ treats novice drivers, taxi drivers, and drivers of mopeds, motorcycles, tricycles, light quadricycles, quadricycles and heavy-duty quadricycles as drunk above 0 ‰ – experience does not matter for quadricycles or taxis. Wrong: a car driver with 3 years’ experience is no longer a novice (novice = under 2 years), so the 0.4 ‰ limit applies.', 'Teisinga: pagal SEAKĮ pradedantieji, taksi, mopedų, motociklų, triračių, lengvųjų keturračių, keturračių ir galingųjų keturračių vairuotojai laikomi neblaiviais, kai koncentracija didesnė kaip 0 ‰; keturračio ar taksi vairuotojo stažas nesvarbus. Neteisinga: automobilio vairuotojas, turintis 3 metų stažą, jau nėra pradedantysis (pradedantysis – stažas iki 2 metų), jam taikoma 0,4 ‰ riba.'),
      ref: 'SEAKĮ 2 str. 43 d., 2 str. 53 d.'
    },
    {
      id: 'veh-003', topic: 'vehicle',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 300, to: 'S' }, { id: 'B', x: 150, to: 'S', color: 'grey' }], items: [{ type: 'text', x: 300, y: 40, text: '5 m. stažas / 5 years experience', w: 240 }], caption: t('Morning – car · evening – light quadricycle', 'Rytą – automobilis · vakare – lengvasis keturratis') },
      q: t('A driver with 5 years’ experience drives his car in the morning and a light quadricycle in the evening. What alcohol limits apply to him?', 'Vairuotojas, turintis 5 metų stažą, rytą vairuoja automobilį, o vakare – lengvąjį keturratį. Kokios alkoholio koncentracijos ribos jam taikomos?'),
      a: [t('Car – 0.4 ‰, quadricycle – 0.0 ‰', 'Automobiliu – 0,4 ‰, keturračiu – 0,0 ‰'), t('Car – 0.4 ‰, quadricycle – 0.4 ‰', 'Automobiliu – 0,4 ‰, keturračiu – 0,4 ‰'), t('Car – 0.0 ‰, quadricycle – 0.0 ‰', 'Automobiliu – 0,0 ‰, keturračiu – 0,0 ‰'), t('Car – 0.2 ‰, quadricycle – 0.0 ‰', 'Automobiliu – 0,2 ‰, keturračiu – 0,0 ‰')],
      c: 0,
      why: t('“Car 0.4, quadricycle 0.0” is correct: the limit depends on the vehicle. An experienced car driver may have up to 0.4 ‰, but light-quadricycle drivers are drunk above 0 ‰ regardless of experience (SEAKĮ art. 2.43). 0.4 for both ignores the quadricycle rule; 0.0 for both treats him as a novice; 0.2 ‰ is not a Lithuanian limit.', '„Automobiliu 0,4, keturračiu 0,0“ – teisinga: riba priklauso nuo transporto priemonės. Patyręs automobilio vairuotojas gali turėti iki 0,4 ‰, o lengvojo keturračio vairuotojas laikomas neblaiviu, kai koncentracija didesnė kaip 0 ‰, nepriklausomai nuo stažo (SEAKĮ 2 str. 43 d.). 0,4 abiem atvejais – ignoruojama keturračių taisyklė; 0,0 abiem – jis laikomas pradedančiuoju; 0,2 ‰ Lietuvoje nėra.'),
      ref: 'SEAKĮ 2 str. 43 d.'
    },
    {
      id: 'veh-004', topic: 'vehicle',
      scene: { type: 'illus', name: 'novice' },
      q: t('Which statements about a novice driver are correct?', 'Kurie teiginiai apie pradedantįjį vairuotoją teisingi?'),
      a: [
        t('Has A, A1, A2, B or B1 and under 2 years’ experience', 'Turi A, A1, A2, B ar B1 kategoriją ir stažą iki 2 metų'),
        t('May not drive a vehicle with the steering wheel on the right', 'Negali vairuoti transporto priemonės su vairu dešinėje pusėje'),
        t('First receives a licence valid for 3 years', 'Pirmiausia gauna 3 metus galiojantį vairuotojo pažymėjimą'),
        t('Is any driver under 21 years of age, whatever his experience', 'Yra bet kuris jaunesnis nei 21 metų vairuotojas, nesvarbu koks stažas')
      ],
      c: [0, 1, 2],
      why: t('Correct: a novice is a person entitled to drive A, A1, A2, B or B1 vehicles with under two years’ experience (SEAKĮ art. 2.53); novices may not drive vehicles adapted for left-hand traffic or with right-hand steering (SEAKĮ art. 25.9); they get a licence valid for 3 years (SEAKĮ art. 22.5). Wrong: the definition depends on experience, not on age.', 'Teisinga: pradedantysis – asmuo, įgijęs teisę vairuoti A, A1, A2, B, B1 kategorijos transporto priemonę ir turintis stažą iki dvejų metų (SEAKĮ 2 str. 53 d.); jam draudžiama vairuoti transporto priemones, pritaikytas eismui kairiąja puse ir (ar) su vairu dešinėje (SEAKĮ 25 str. 9 d.); jam išduodamas 3 metus galiojantis pažymėjimas (SEAKĮ 22 str. 5 d.). Neteisinga: sąvoka priklauso nuo stažo, o ne nuo amžiaus.'),
      ref: 'SEAKĮ 2 str. 53 d., 22 str. 5 d., 25 str. 9 d.'
    },
    {
      id: 'veh-005', topic: 'vehicle',
      scene: { type: 'illus', name: 'novice' },
      q: t('What does the novice-driver sign on a car look like and where is it placed?', 'Kaip atrodo pradedančiojo vairuotojo skiriamasis ženklas automobilyje ir kur jis tvirtinamas?'),
      a: [
        t('White square, green border and maple leaf – rear, left side', 'Baltas kvadratas, žalias apvadas ir klevo lapas – gale kairėje'),
        t('White square, green border and maple leaf – rear, right side', 'Baltas kvadratas, žalias apvadas ir klevo lapas – gale dešinėje'),
        t('Green square, white border and maple leaf – rear, left side', 'Žalias kvadratas, baltas apvadas ir klevo lapas – gale kairėje'),
        t('White square, green border and maple leaf – on the windscreen', 'Baltas kvadratas, žalias apvadas ir klevo lapas – ant priekinio stiklo')
      ],
      c: 0,
      why: t('Correct: a white square (100–150 mm side) with a green border and a green maple leaf in the middle, on the left side of the rear of the car (Annex 4, p.18). Wrong: the right side and the windscreen are the wrong places; the colours are not reversed (the background is white).', 'Teisinga: baltas kvadratas (kraštinė 100–150 mm) su žaliu apvadu ir žaliu klevo lapu viduryje, automobilio galinės dalies kairėje pusėje (4 priedo 18 p.). Neteisinga: dešinė pusė ir priekinis stiklas – netinkamos vietos; spalvos nesukeistos (fonas baltas).'),
      ref: 'KET Annex 4 p.18'
    },
    {
      id: 'veh-006', topic: 'vehicle',
      scene: { type: 'illus', name: 'calendar', from: '?|?', to: '?|?', label: t('Studded tyres?', 'Dygliuotos padangos?') },
      explainScene: { type: 'illus', name: 'calendar', from: 'IV|10', to: 'X|31', label: t('Studded tyres banned', 'Dygliuotos – draudžiama') },
      q: t('During which period is it forbidden to use vehicles with studded tyres?', 'Kuriuo laikotarpiu draudžiama eksploatuoti transporto priemones su dygliuotomis padangomis?'),
      a: [t('From 10 April until 31 October', 'Nuo balandžio 10 d. iki spalio 31 d. imtinai'), t('From 1 April to 10 November', 'Nuo balandžio 1 d. iki lapkričio 10 d.'), t('From 1 May to 30 September', 'Nuo gegužės 1 d. iki rugsėjo 30 d.'), t('From 31 March to 10 November', 'Nuo kovo 31 d. iki lapkričio 10 d.')],
      c: 0,
      why: t('10 April – 31 October is correct (p.229); the ban may be extended only by an order of the minister if winter lasts. The other periods mix up the summer-tyre dates (10 November – 31 March, p.230) or are invented.', 'Balandžio 10 d. – spalio 31 d. – teisinga (p.229); užsitęsus žiemai, dygliuotų padangų naudojimas gali būti pratęstas susisiekimo ministro įsakymu. Kiti laikotarpiai painioja vasarinių padangų datas (lapkričio 10 d. – kovo 31 d., p.230) arba yra išgalvoti.'),
      ref: 'KET p.229'
    },
    {
      id: 'veh-007', topic: 'vehicle',
      scene: { type: 'illus', name: 'calendar', from: '?|?', to: '?|?', label: t('Summer tyres on a car?', 'Vasarinės padangos automobiliui?') },
      explainScene: { type: 'illus', name: 'calendar', from: 'XI|10', to: 'III|31', label: t('Summer tyres banned', 'Vasarinės – draudžiama') },
      q: t('When is it forbidden to use a car with summer tyres?', 'Kada draudžiama eksploatuoti automobilį su vasarinėmis padangomis?'),
      a: [t('From 10 November to 31 March', 'Nuo lapkričio 10 d. iki kovo 31 d.'), t('From 1 November to 10 April', 'Nuo lapkričio 1 d. iki balandžio 10 d.'), t('From 1 December to 28 February', 'Nuo gruodžio 1 d. iki vasario 28 d.'), t('From 1 October to 30 April', 'Nuo spalio 1 d. iki balandžio 30 d.')],
      c: 0,
      why: t('10 November – 31 March is correct for cars and trailers (p.230). 1 December – 28 February is the unconditional ban period for quadricycles, mopeds, motorcycles and tricycles. The other dates mix in the studded-tyre ban (from 10 April) or are invented.', 'Lapkričio 10 d. – kovo 31 d. – teisinga automobiliams ir priekaboms (p.230). Gruodžio–vasario mėn. – besąlyginis draudimas keturračiams, mopedams, motociklams ir triračiams. Kitos datos painioja dygliuotų padangų draudimą (nuo balandžio 10 d.) arba yra išgalvotos.'),
      ref: 'KET p.230'
    },
    {
      id: 'veh-008', topic: 'vehicle',
      scene: { type: 'illus', name: 'calendar', from: '?|?', to: '?|?', label: t('Quadricycle · summer tyres?', 'Keturratis · vasarinės padangos?') },
      explainScene: { type: 'illus', name: 'calendar', from: 'XII|1', to: 'II|28', label: t('+ Mar–Nov if snow/ice', '+ kovo–lapkr., jei sniegas/ledas') },
      q: t('In which situations is it forbidden to ride a quadricycle with summer tyres?', 'Kuriais atvejais draudžiama eksploatuoti keturratį su vasarinėmis padangomis?'),
      a: [
        t('On 15 January on a dry, clear road', '15 sausio d. sausu, švariu keliu'),
        t('On 20 March when part of the road is icy', '20 kovo d., kai dalis kelio apledėjusi'),
        t('On 20 March on a dry and completely clear road', '20 kovo d. sausu ir visiškai švariu keliu'),
        t('On 15 November on a dry, clear road', '15 lapkričio d. sausu, švariu keliu')
      ],
      c: [0, 1],
      why: t('Correct: quadricycles may not use summer tyres in December–February at all, and in March–November whenever at least part of the carriageway is snowy or icy (p.230). Wrong: on 20 March and 15 November with a dry, clear road summer tyres are allowed on a quadricycle – the 10 November – 31 March ban applies to cars, not to quadricycles.', 'Teisinga: keturračių su vasarinėmis padangomis eksploatuoti draudžiama gruodžio–vasario mėn. visada, o kovo–lapkričio mėn. – jei bent dalis važiuojamosios dalies apsnigta ar apledėjusi (p.230). Neteisinga: kovo 20 d. ir lapkričio 15 d. sausu, švariu keliu keturračiui vasarinės padangos leidžiamos – lapkričio 10 d. – kovo 31 d. draudimas taikomas automobiliams, o ne keturračiams.'),
      ref: 'KET p.230'
    },
    {
      id: 'veh-009', topic: 'vehicle',
      scene: { type: 'illus', name: 'tyre', val: '? mm', depth: 1.6 },
      q: t('What minimum tread depth do the technical requirements set for passenger-car tyres in summer?', 'Kokį mažiausią lengvojo automobilio padangų protektoriaus gylį vasarą nustato techniniai reikalavimai?'),
      a: [t('1.0 mm', '1,0 mm'), t('1.6 mm', '1,6 mm'), t('3.0 mm', '3,0 mm'), t('4.0 mm', '4,0 mm')],
      c: 1,
      why: t('1.6 mm is the commonly cited minimum for passenger cars outside the winter period; 3.0 mm is the winter (10 November – 31 March) value. 1.0 mm and 4.0 mm are not the required values. Note: tread depths come from the technical requirements for vehicles, not from KET itself.', '1,6 mm – dažniausiai nurodomas mažiausias lengvųjų automobilių protektoriaus gylis ne žiemos laikotarpiu; 3,0 mm – žiemos (lapkričio 10 d. – kovo 31 d.) reikšmė. 1,0 mm ir 4,0 mm – ne reikalaujamos reikšmės. Pastaba: protektoriaus gylis nustatytas transporto priemonių techniniuose reikalavimuose, ne pačiose KET.'),
      ref: 'Techniniai reikalavimai (antrinis šaltinis); KET p.223'
    },
    {
      id: 'veh-010', topic: 'vehicle',
      scene: { type: 'illus', name: 'tyre', val: '? mm', depth: 3 },
      q: t('What minimum tread depth do car tyres need from 10 November to 31 March, according to the technical requirements?', 'Kokio mažiausio gylio, pagal techninius reikalavimus, turi būti automobilio padangų protektorius nuo lapkričio 10 d. iki kovo 31 d.?'),
      a: [t('1.6 mm', '1,6 mm'), t('2.0 mm', '2,0 mm'), t('3.0 mm', '3,0 mm'), t('4.0 mm', '4,0 mm')],
      c: 2,
      why: t('3.0 mm is the commonly cited winter minimum (10 November – 31 March), the same period as the summer-tyre ban for cars (p.230). 1.6 mm applies the rest of the year; 2.0 mm and 4.0 mm are not the required values. Tread depths come from the technical requirements, not from KET itself.', '3,0 mm – dažniausiai nurodomas žiemos (lapkričio 10 d. – kovo 31 d.) minimumas; tai tas pats laikotarpis kaip ir vasarinių padangų draudimas automobiliams (p.230). 1,6 mm taikoma likusiu metų laiku; 2,0 mm ir 4,0 mm – ne reikalaujamos reikšmės. Protektoriaus gylis nustatytas techniniuose reikalavimuose, ne pačiose KET.'),
      ref: 'Techniniai reikalavimai (antrinis šaltinis); KET p.230'
    },
    {
      id: 'veh-011', topic: 'vehicle',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 300, y: 232, hazard: true }, { kind: 'police', x: 400, y: 232, lights: true }] },
      q: t('An officer checking vehicles has stopped you. What must you do?', 'Jus sustabdė transporto priemones tikrinantis pareigūnas. Ką privalote daryti?'),
      a: [
        t('Switch on the hazard warning lights', 'Įjungti avarinę šviesos signalizaciją'),
        t('Hand over documents without getting out', 'Paduoti dokumentus neišlipant iš automobilio'),
        t('Get out and take the documents to the officer', 'Išlipti ir nunešti dokumentus pareigūnui į automobilį'),
        t('Switch on the rear fog light and wait', 'Įjungti galinį rūko žibintą ir laukti')
      ],
      c: [0, 1],
      why: t('Correct: hazard lights must be on when stopped by an officer (p.91.3), and documents are handed over without getting out – you may get out only with the officer’s permission (p.16). Wrong: getting out on your own initiative is not allowed. Wrong: fog lights are only for bad visibility (p.98).', 'Teisinga: tikrinančiam pareigūnui sustabdžius, privaloma įjungti avarinę šviesos signalizaciją (p.91.3), o dokumentai paduodami neišlipant – išlipti leidžiama tik pareigūnui leidus (p.16). Neteisinga: savavališkai išlipti negalima. Neteisinga: rūko žibintai naudojami tik esant blogam matomumui (p.98).'),
      ref: 'KET p.16, p.91.3, p.98'
    },
    {
      id: 'veh-012', topic: 'vehicle',
      scene: { type: 'illus', name: 'dash', lamp: 'highbeam' },
      q: t('What does this blue lamp on the dashboard mean?', 'Ką reiškia ši mėlyna kontrolinė lemputė prietaisų skydelyje?'),
      a: [t('High beams are switched on', 'Įjungtos tolimosios šviesos'), t('Dipped beams are switched on', 'Įjungtos artimosios šviesos'), t('Front fog lights are switched on', 'Įjungti priekiniai rūko žibintai'), t('Rear fog light is switched on', 'Įjungtas galinis rūko žibintas')],
      c: 0,
      why: t('Blue lamp with straight horizontal rays = high beams. Dipped beams use a green lamp with downward rays, front fog lights a green lamp with a wavy line across the rays, the rear fog light an amber lamp. High beams must be dipped at least 150 m before oncoming traffic (p.95.2).', 'Mėlyna lemputė su tiesiais spinduliais – tolimosios šviesos. Artimąsias rodo žalia lemputė su žemyn pakreiptais spinduliais, priekinius rūko žibintus – žalia su banguota linija, galinį rūko žibintą – oranžinė lemputė. Tolimąsias reikia perjungti į artimąsias likus ne mažiau kaip 150 m iki priešpriešinės transporto priemonės (p.95.2).'),
      ref: 'KET p.95'
    },
    {
      id: 'veh-013', topic: 'vehicle',
      scene: { type: 'illus', name: 'dash', lamp: 'lowbeam' },
      q: t('This green lamp is on. Which lights are switched on?', 'Dega ši žalia lemputė. Kokios šviesos įjungtos?'),
      a: [t('Dipped beams', 'Artimosios šviesos'), t('High beams', 'Tolimosios šviesos'), t('Rear fog light', 'Galinis rūko žibintas'), t('Front fog lights', 'Priekiniai rūko žibintai')],
      c: 0,
      why: t('A green lamp with rays slanting down = dipped beams. High beams are shown in blue with horizontal rays; fog lights have a wavy line across the rays (front – green, rear – amber). In the dark you must drive with dipped or high beams (p.94).', 'Žalia lemputė su žemyn pakreiptais spinduliais – artimosios šviesos. Tolimosios rodomos mėlyna lempute su horizontaliais spinduliais; rūko žibintų simbolyje spindulius kerta banguota linija (priekinių – žalia, galinio – oranžinė). Tamsiuoju paros metu privaloma važiuoti su artimosiomis arba tolimosiomis šviesomis (p.94).'),
      ref: 'KET p.94'
    },
    {
      id: 'veh-014', topic: 'vehicle',
      scene: { type: 'view', center: 'broken', objects: [{ t: 0.25, lane: 'oncoming', color: 'grey', lights: true }], caption: t('Sunny day · good visibility', 'Saulėta diena · geras matomumas') },
      q: t('It is a sunny day with good visibility. Which lights may you drive with to comply with KET?', 'Saulėta diena, matomumas geras. Su kokiomis šviesomis galite važiuoti, kad laikytumėtės KET?'),
      a: [t('With dipped-beam headlamps', 'Su artimųjų šviesų žibintais'), t('With the daytime running lamps on', 'Su įjungtais dienos šviesų žibintais'), t('With front fog lamps only', 'Tik su priekiniais rūko žibintais'), t('With parking lamps only', 'Tik su gabaritiniais žibintais')],
      c: [0, 1],
      why: t('Correct: in daylight motor vehicles must drive with dipped beams or special daytime running lights (p.97). Wrong: fog lights may be used only in bad visibility (p.98). Wrong: parking (side) lamps alone do not meet p.97.', 'Teisinga: šviesiuoju paros metu privaloma važiuoti su artimosiomis šviesomis arba dienos žibintais (p.97). Neteisinga: rūko žibintus leidžiama naudoti tik esant blogam matomumui (p.98). Neteisinga: vien gabaritiniai žibintai p.97 reikalavimo neatitinka.'),
      ref: 'KET p.97, p.98'
    },
    {
      id: 'veh-015', topic: 'vehicle',
      scene: { type: 'illus', name: 'documents', caption: t('Own LT-registered car · valid LT licence · ID card', 'Savas LT registruotas automobilis · LT pažymėjimas · ATK') },
      q: t('A driver with a valid Lithuanian licence drives his own Lithuanian-registered car and carries his ID card. Which documents does he NOT have to carry?', 'Vairuotojas, turintis galiojantį Lietuvoje išduotą vairuotojo pažymėjimą, vairuoja savo Lietuvoje registruotą automobilį ir turi asmens tapatybės kortelę. Kurių dokumentų jis NEPRIVALO turėti su savimi?'),
      a: [
        t('His national driving licence', 'Savo vairuotojo pažymėjimo kortelės'),
        t('The vehicle registration document', 'Transporto priemonės registravimo dokumento'),
        t('The compulsory insurance certificate', 'Privalomojo draudimo liudijimo (poliso)'),
        t('His identity document (e.g. ID card)', 'Asmens tapatybę patvirtinančio dokumento (ATK)')
      ],
      c: [0, 1, 2],
      why: t('Correct: a holder of a valid LT licence need not carry it if he shows a valid ID document (SEAKĮ art. 13.6); in an LT-registered vehicle he need not carry the technical-inspection document and insurance certificate (art. 13.7); in his own LT-registered vehicle also the registration document (art. 13.8). Wrong: the ID document is exactly what makes these exemptions work – he must show it.', 'Teisinga: galiojantį LT pažymėjimą turintis vairuotojas jo neprivalo turėti, jei pateikia asmens tapatybę patvirtinantį dokumentą (SEAKĮ 13 str. 6 d.); vairuodamas LT registruotą transporto priemonę – techninės apžiūros dokumento ir draudimo liudijimo (13 str. 7 d.); vairuodamas savo LT registruotą transporto priemonę – ir registravimo dokumento (13 str. 8 d.). Neteisinga: būtent asmens dokumentas leidžia taikyti šias išimtis – jį pateikti privaloma.'),
      ref: 'SEAKĮ 13 str. 5–8 d.; KET p.16'
    },
    {
      id: 'veh-016', topic: 'vehicle',
      scene: { type: 'illus', name: 'documents', caption: t('Friend’s LT-registered car · valid LT licence', 'Draugo LT registruotas automobilis · LT pažymėjimas') },
      q: t('You have a valid Lithuanian licence and borrow a friend’s Lithuanian-registered car. Your licence is at home. Which documents must you have with you?', 'Turite galiojantį Lietuvoje išduotą pažymėjimą ir vairuojate draugo Lietuvoje registruotą automobilį. Pažymėjimą palikote namuose. Kuriuos dokumentus privalote turėti su savimi?'),
      a: [
        t('A valid identity document', 'Asmens tapatybę patvirtinantį dokumentą'),
        t('The vehicle’s registration document', 'Transporto priemonės registravimo dokumentą'),
        t('The compulsory insurance certificate', 'Privalomojo draudimo liudijimą (polisą)'),
        t('The technical inspection document', 'Privalomosios techninės apžiūros dokumentą')
      ],
      c: [0, 1],
      why: t('Correct: without the licence you must show an ID document (SEAKĮ art. 13.6); the registration document may be left at home only when driving your own vehicle (art. 13.8), so here you need it. Wrong: in an LT-registered vehicle the insurance certificate and technical-inspection document need not be carried (art. 13.7).', 'Teisinga: neturėdami pažymėjimo, privalote pateikti asmens tapatybę patvirtinantį dokumentą (SEAKĮ 13 str. 6 d.); registravimo dokumento galima neturėti tik vairuojant savo transporto priemonę (13 str. 8 d.), todėl čia jis būtinas. Neteisinga: vairuojant LT registruotą transporto priemonę draudimo liudijimo ir techninės apžiūros dokumento turėti neprivaloma (13 str. 7 d.).'),
      ref: 'SEAKĮ 13 str. 5–8 d.; KET p.16'
    },
    {
      id: 'veh-101', topic: 'vehicle',
      scene: { type: 'view', weather: 'rain', center: 'broken', objects: [{ t: 0.3, color: 'grey' }], caption: t('Rain · what has failed?', 'Lyja · kas sugedo?') },
      q: t('In which cases is it forbidden to drive a motor vehicle?', 'Kuriais atvejais motorine transporto priemone važiuoti draudžiama?'),
      a: [
        t('The main brake does not stop the car', 'Pagrindiniu stabdžiu negalima sustabdyti automobilio'),
        t('It is raining and the driver’s wiper fails', 'Lyja, o vairuotojo pusėje neveikia valytuvas'),
        t('It is sunny and the rear fog light does not work', 'Saulėta diena, o neveikia galinis rūko žibintas'),
        t('It is daytime and the radio has stopped', 'Dienos metas, o neveikia automobilio radijas')
      ],
      c: [0, 1],
      why: t('Correct: driving is forbidden if the main brake does not work (p.234.1) and if the driver-side wiper does not work in rain, snow or fog (p.234.4). Wrong: a broken rear fog light in good visibility and a broken radio are not among the p.234 bans.', 'Teisinga: važiuoti draudžiama, jei neveikia pagrindinis stabdys (p.234.1) ir jei lyjant, sningant ar esant rūkui vairuotojo pusėje neveikia valytuvas (p.234.4). Neteisinga: sugedęs galinis rūko žibintas geru matomumu ir sugedęs radijas nėra p.234 draudimų sąraše.'),
      ref: 'KET p.234'
    },
    {
      id: 'veh-102', topic: 'vehicle',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, kind: 'quad', x: 260, to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Kėbulas + saugos diržai / body + seat belts', w: 290 }] },
      q: t('Your quadricycle has a closed body (cab) and seat belts. Must you and your passenger wear motorcycle helmets?', 'Jūsų keturratis turi uždarą kėbulą (kabiną) ir saugos diržus. Ar jūs ir keleivis privalote dėvėti motociklininkų šalmus?'),
      a: [
        t('No, with a closed body and seat belts helmets are not required', 'Ne, kai yra uždaras kėbulas ir saugos diržai, šalmai nebūtini'),
        t('Yes, helmets are required on every quadricycle', 'Taip, šalmai privalomi važiuojant bet kuriuo keturračiu'),
        t('Only the passenger, as the driver holds the steering wheel', 'Tik keleivis, nes vairuotojas laikosi už vairo rankenos'),
        t('Only outside settlements, where speeds are higher', 'Tik ne gyvenvietėje, nes ten didesnis greitis')
      ],
      c: 0,
      why: t('Correct: drivers and passengers of quadricycles must use motorcyclist protection, except when the vehicle has a body (cab) or built-in roll bars protecting them, and seat belts (p.204). Wrong: a helmet is not always required. Wrong: the rule does not separate driver and passenger, nor settlement and open road.', 'Teisinga: keturračiais važiuojantys vairuotojas ir keleiviai privalo naudoti motociklininkų apsaugas, išskyrus atvejus, kai keturratis turi kėbulą (kabiną) ar įmontuotus stogo saugos lankus ir įrengtus saugos diržus (p.204). Neteisinga: šalmas privalomas ne visada. Neteisinga: taisyklė neskiria vairuotojo ir keleivio, gyvenvietės ir užmiesčio.'),
      ref: 'KET p.204'
    },
    {
      id: 'veh-103', topic: 'vehicle',
      scene: { type: 'illus', name: 'calendar', from: 'XI|5', to: 'XI|5', label: t('Today: 5 November · car', 'Šiandien lapkričio 5 d. · automobilis') },
      q: t('Today is 5 November. Which statements about the tyres of a car are correct?', 'Šiandien lapkričio 5 d. Kurie teiginiai apie automobilio padangas teisingi?'),
      a: [
        t('Studded tyres may already be used', 'Dygliuotas padangas jau galima naudoti'),
        t('Summer tyres may still be used', 'Vasarines padangas dar galima naudoti'),
        t('Summer tyres are already banned', 'Vasarinės padangos jau draudžiamos'),
        t('Studded tyres are banned until 10 November', 'Dygliuotos padangos draudžiamos iki lapkričio 10 d.')
      ],
      c: [0, 1],
      why: t('Correct: the studded-tyre ban ends on 31 October (p.229), and the summer-tyre ban for cars starts only on 10 November (p.230), so on 5 November both kinds are allowed. Wrong: summer tyres are not yet banned. Wrong: 10 November is the summer-tyre date, not the studded-tyre one.', 'Teisinga: dygliuotų padangų draudimas baigiasi spalio 31 d. (p.229), o vasarinių padangų draudimas automobiliams prasideda tik lapkričio 10 d. (p.230), todėl lapkričio 5 d. leidžiamos abiejų rūšių padangos. Neteisinga: vasarinės dar nedraudžiamos. Neteisinga: lapkričio 10 d. – vasarinių, o ne dygliuotų padangų data.'),
      ref: 'KET p.229, p.230'
    },
    {
      id: 'veh-104', topic: 'vehicle',
      scene: { type: 'illus', name: 'calendar', from: 'IV|20', to: 'IV|20', label: t('Today: 20 April · icy patches', 'Šiandien balandžio 20 d. · plikledis') },
      q: t('Today is 20 April and some stretches of the road are icy. Which statements are correct?', 'Šiandien balandžio 20 d., kai kurios kelio atkarpos apledėjusios. Kurie teiginiai teisingi?'),
      a: [
        t('A car with studded tyres may not be used', 'Automobilio su dygliuotomis padangomis naudoti negalima'),
        t('A quadricycle on summer tyres may not ride here', 'Keturračiu su vasarinėmis padangomis čia važiuoti negalima'),
        t('Studded tyres are allowed on cars until 30 April', 'Dygliuotos padangos automobiliams leidžiamos iki balandžio 30 d.'),
        t('A car on summer tyres may not drive here', 'Automobiliu su vasarinėmis padangomis čia važiuoti negalima')
      ],
      c: [0, 1],
      why: t('Correct: studded tyres are banned from 10 April (p.229) – icy patches do not change this unless the minister extends the period; quadricycles may not use summer tyres in March–November when part of the carriageway is icy (p.230). Wrong: there is no “until 30 April” rule. Wrong: for cars the summer-tyre ban ended on 31 March, whatever the weather.', 'Teisinga: dygliuotos padangos draudžiamos nuo balandžio 10 d. (p.229) – plikledis to nekeičia, nebent laikotarpį pratęstų ministras; keturračiams vasarinės padangos kovo–lapkričio mėn. draudžiamos, jei dalis važiuojamosios dalies apledėjusi (p.230). Neteisinga: taisyklės „iki balandžio 30 d.“ nėra. Neteisinga: automobiliams vasarinių padangų draudimas baigėsi kovo 31 d., nepriklausomai nuo oro.'),
      ref: 'KET p.229, p.230'
    },
    {
      id: 'veh-105', topic: 'vehicle',
      scene: { type: 'illus', name: 'tow', kind: 'bar', val: '?' },
      q: t('In which cases is towing forbidden?', 'Kuriais atvejais vilkti draudžiama?'),
      a: [
        t('The towed car’s steering has failed', 'Velkamo automobilio vairo mechanizmas sugedęs'),
        t('Two broken cars are towed at once', 'Velkami du sugedę automobiliai vienu metu'),
        t('A car is towed on a rigid bar on a snowy road', 'Automobilis velkamas standžia vilktimi apsnigtu keliu'),
        t('A car is towed on a 5 m rope on a dry road', 'Automobilis velkamas 5 m lanksčia vilktimi sausu keliu')
      ],
      c: [0, 1],
      why: t('Correct: a vehicle with failed steering may not be towed on any tow connection – it must be carried on a platform or lifted (p.217.1, p.214); towing more than one motor vehicle is forbidden (p.217.6). Wrong: a snowy road bans only flexible towing (p.217.2), not a rigid bar. Wrong: a 5 m rope on a dry road meets p.215.', 'Teisinga: transporto priemonės su sugedusiu vairo mechanizmu negalima vilkti jokia vilktimi – ji vežama ant platformos arba užkėlus (p.217.1, p.214); draudžiama vilkti daugiau kaip vieną motorinę transporto priemonę (p.217.6). Neteisinga: apsnigtas kelias draudžia tik vilkimą lanksčia vilktimi (p.217.2), o ne standžia. Neteisinga: 5 m lanksti vilktis sausu keliu atitinka p.215.'),
      ref: 'KET p.214, p.215, p.217'
    },
    {
      id: 'veh-106', topic: 'vehicle',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', v: [{ id: 'A', you: true, kind: 'quad', x: 260, lane: 0, to: 'S' }, { x: 360, lane: 1, color: 'grey', to: 'S' }], items: [{ type: 'text', x: 300, y: 40, text: 'Lengvasis keturratis / light quadricycle', w: 280 }] },
      q: t('Which statements about a light quadricycle are correct?', 'Kurie teiginiai apie lengvąjį keturratį teisingi?'),
      a: [
        t('Its maximum design speed is not over 45 km/h', 'Jo didžiausiasis projektinis greitis – ne didesnis kaip 45 km/h'),
        t('It must normally use only the first lane from the right edge', 'Juo paprastai važiuojama tik pirmąja nuo dešiniojo krašto juosta'),
        t('Its driver may have up to 0.4 ‰ of alcohol', 'Jo vairuotojui leidžiama iki 0,4 ‰ alkoholio koncentracija'),
        t('It may use an expressway if it is in the right lane', 'Juo galima važiuoti greitkeliu, jei laikomasi dešinės juostos')
      ],
      c: [0, 1],
      why: t('Correct: a light quadricycle has a design speed of at most 45 km/h (SEAKĮ art. 2.30) and must use only the first lane from the right, with listed exceptions (p.123). Wrong: light-quadricycle drivers have a 0 ‰ limit (SEAKĮ art. 2.43). Wrong: all kinds of quadricycles are banned from motorways and expressways (p.174.1).', 'Teisinga: lengvojo keturračio projektinis greitis – ne didesnis kaip 45 km/h (SEAKĮ 2 str. 30 d.), juo važiuojama tik pirmąja nuo dešiniojo krašto juosta, išskyrus nurodytas išimtis (p.123). Neteisinga: lengvojo keturračio vairuotojui leidžiama 0 ‰ (SEAKĮ 2 str. 43 d.). Neteisinga: visų rūšių keturračiams automagistralėse ir greitkeliuose važiuoti draudžiama (p.174.1).'),
      ref: 'KET p.123, p.174.1; SEAKĮ 2 str. 30 d., 2 str. 43 d.'
    }
  ]);
})();
