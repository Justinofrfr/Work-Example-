(() => {
  const t = (en, lt) => ({ en, lt });
  KET.addQuestions([
    {
      id: 'rsk-001', topic: 'risk',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 140, to: 'stop', stopX: 230, n: 1 }, { x: 300, y: 258, color: 'grey' }, { x: 360, y: 258, color: 'green' }, { kind: 'ball', at: [332, 232] }] },
      q: t('A ball rolls onto the road from between parked cars. What should you expect and do?', 'Iš tarp stovinčių automobilių į kelią išrieda kamuolys. Ko tikėtis ir kaip elgtis?'),
      a: [t('A child may run after it – slow down and be ready to stop', 'Paskui jį gali išbėgti vaikas – mažinu greitį ir esu pasiruošęs sustoti'), t('Swerve round the ball and keep going', 'Apvažiuoju kamuolį ir važiuoju toliau'), t('Sound the horn and keep the speed', 'Duodu garso signalą ir nemažinu greičio')],
      c: 0,
      why: t('A ball almost always means a child nearby, who will run out without looking. Slow down immediately and be ready to stop. KET requires choosing speed so you can stop for any visible hazard.', 'Kamuolys beveik visada reiškia, kad netoli yra vaikas, kuris išbėgs nesidairydamas. Iškart sumažinkite greitį ir būkite pasiruošę sustoti.'),
      ref: 'KET p.127'
    },
    {
      id: 'rsk-002', topic: 'risk',
      scene: { type: 'view', weather: 'night', center: 'broken', objects: [{ t: 0.3, lane: 'oncoming', lights: 'high', color: 'grey' }] },
      q: t('At night an oncoming car dazzles you with its headlights. What must you do?', 'Naktį jus akina priešpriešiais važiuojančio automobilio žibintai. Ką privalote daryti?'),
      a: [t('Turn on the hazard lights, slow down without changing direction, stop if needed', 'Įjungti avarinę šviesos signalizaciją, nekeičiant važiavimo krypties sulėtinti greitį, prireikus – sustoti'), t('Switch on your high beams to dazzle back', 'Atsakyti įjungiant tolimąsias šviesas'), t('Steer onto the shoulder at once', 'Iškart pasukti į kelkraštį')],
      c: 0,
      why: t('A dazzled driver must switch on the hazard lights and, without changing direction, slow down and stop if necessary. Flashing back blinds the other driver too; sudden steering can take you off the road.', 'Akinamas vairuotojas privalo įjungti avarinę šviesos signalizaciją ir, nekeisdamas važiavimo krypties, sulėtinti greitį, prireikus – sustoti.'),
      ref: 'KET p.96, p.91.6'
    },
    {
      id: 'rsk-003', topic: 'risk',
      scene: { type: 'view', weather: 'night', center: 'broken', objects: [{ t: 0.15, lane: 'oncoming', lights: true, color: 'grey' }] },
      q: t('You drive with high beams at night. At what distance before an oncoming vehicle must you switch to dipped beams at the latest?', 'Naktį važiuojate su tolimosiomis šviesomis. Likus kokiam mažiausiam atstumui iki priešpriešiais atvažiuojančios transporto priemonės jas turite perjungti į artimąsias?'),
      a: [t('50 m', '50 m'), t('100 m', '100 m'), t('150 m', '150 m'), t('300 m', '300 m')],
      c: 2,
      why: t('High beams must be switched to dipped beams at least 150 m before an oncoming vehicle, on well-lit roads, and whenever they could dazzle others (also drivers ahead of you).', 'Tolimosios šviesos perjungiamos į artimąsias likus ne mažiau kaip 150 m iki priešpriešiais atvažiuojančios transporto priemonės, taip pat tinkamai apšviestuose keliuose ir visada, kai jos gali akinti kitus vairuotojus.'),
      ref: 'KET p.95'
    },
    {
      id: 'rsk-004', topic: 'risk',
      scene: { type: 'view', weather: 'fog', center: 'broken', objects: [{ t: 0.3, color: 'grey' }] },
      q: t('You drive in thick fog. Which lights are the best choice?', 'Važiuojate tirštame rūke. Kokias šviesas geriausia naudoti?'),
      a: [t('Dipped beams together with front and rear fog lights', 'Artimąsias šviesas kartu su priekiniais ir galiniais rūko žibintais'), t('Only parking lights so as not to dazzle', 'Tik gabaritinius žibintus, kad neakintų'), t('High beams – they reach further', 'Tolimąsias – jos šviečia toliau')],
      c: 0,
      why: t('In bad visibility you must drive with dipped (or high) beams, and fog lights may be used. In fog high beams reflect back from the droplets and blind you, so dipped beams + fog lights work best.', 'Esant blogam matomumui privaloma važiuoti su artimosiomis (ar tolimosiomis) šviesomis, galima naudoti rūko žibintus. Rūke tolimosios atsispindi ir akina patį vairuotoją.'),
      ref: 'KET p.94, p.98'
    },
    {
      id: 'rsk-005', topic: 'risk',
      scene: { type: 'illus', name: 'dash', lamp: 'rearfog' },
      q: t('It is a clear, dry evening with good visibility. May you drive with the rear fog light on?', 'Giedras, sausas vakaras, matomumas geras. Ar galite važiuoti įjungę galinį rūko žibintą?'),
      a: [t('Yes, it makes you more visible', 'Taip, taip jus geriau matys'), t('No – fog lights may be used only in bad visibility', 'Ne – rūko žibintus leidžiama naudoti tik esant blogam matomumui'), t('Yes, outside settlements', 'Taip, ne gyvenvietėje')],
      c: 1,
      why: t('Fog lights may be used only when visibility is bad (front fog lights also when the front-left dipped beam has failed). A bright rear fog light in clear weather dazzles drivers behind you.', 'Rūko žibintus leidžiama naudoti tik esant blogam matomumui (priekinius – ir sugedus priekiniam kairiajam artimųjų šviesų žibintui). Geru oru galinis rūko žibintas akina iš paskos važiuojančius.'),
      ref: 'KET p.98'
    },
    {
      id: 'rsk-006', topic: 'risk',
      scene: { type: 'illus', name: 'aquaplane' },
      q: t('At speed on a road with deep water the steering suddenly feels light (aquaplaning). What is the right reaction?', 'Greitai važiuojant per vandeniu apsemtą kelią vairas staiga tapo „lengvas“ (akvaplanavimas). Kaip teisingai reaguoti?'),
      a: [t('Brake hard', 'Staigiai stabdyti'), t('Ease off the accelerator and hold the steering straight until grip returns', 'Atleisti akseleratoriaus pedalą ir laikyti vairą tiesiai, kol ratai vėl sukibs su danga'), t('Steer sharply to find grip', 'Staigiai pasukti vairą')],
      c: 1,
      why: t('When tyres ride on a film of water they lose grip; hard braking or steering then makes the car slide. Lift off gently, keep straight and let the speed drop. Prevention: slower speed in rain and good tyre tread.', 'Kai padangos slysta vandens sluoksniu, jos nesukimba su keliu; staigus stabdymas ar vairo pasukimas tada sukelia slydimą. Švelniai atleiskite akseleratoriaus pedalą, išlaikykite kryptį. Lyjant važiuokite lėčiau.'),
      ref: 'KET p.127 (speed for conditions)'
    },
    {
      id: 'rsk-007', topic: 'risk',
      scene: { type: 'view', weather: 'snow', center: 'broken', signs: [{ s: ['w_slippery'], side: 'right', t: 0.4 }] },
      q: t('You see this sign on a winter day. What should you do?', 'Žiemą matote šį ženklą. Kaip elgsitės?'),
      a: [t('Slow down early and avoid sudden braking or steering', 'Iš anksto sumažinsiu greitį ir vengsiu staigių stabdymų ar posūkių'), t('Keep the speed – the limit is not lowered', 'Nemažinsiu greičio – greičio apribojimas nepakeistas'), t('Brake hard to test the grip', 'Staigiai pristabdysiu, kad patikrinčiau sukibimą')],
      c: 0,
      why: t('"Slippery road" warns that braking distances will be much longer. KET requires you to choose a speed suitable for the road and weather, even if it is below the limit.', 'Ženklas „Slidus kelias“ įspėja, kad stabdymo kelias bus daug ilgesnis. Pagal KET greitį reikia pasirinkti atsižvelgiant į kelio ir oro sąlygas, net jei jis bus mažesnis už leidžiamąjį.'),
      ref: 'KET p.127, sign 119'
    },
    {
      id: 'rsk-008', topic: 'risk',
      scene: { type: 'view', weather: 'night', center: 'broken', signs: [{ s: ['w_deer'], side: 'right', t: 0.42 }] },
      q: t('At dusk you pass this sign near a forest. What is the safest behaviour?', 'Sutemus prie miško pravažiuojate šį ženklą. Koks elgesys saugiausias?'),
      a: [t('Slow down, watch the roadsides and be ready to stop', 'Sumažinti greitį, stebėti pakeles ir būti pasiruošusiam sustoti'), t('Drive faster to pass the area quickly', 'Važiuoti greičiau, kad greičiau pravažiuotumėte'), t('Drive in the middle of the road with high beams all the time', 'Važiuoti kelio viduriu su tolimosiomis šviesomis')],
      c: 0,
      why: t('Wild animals appear suddenly, especially at dusk and at night, and often in groups. Lower speed shortens your stopping distance. Use high beams only when they do not dazzle anyone, and keep to your lane.', 'Laukiniai gyvūnai išbėga netikėtai, ypač sutemus, ir dažnai ne po vieną. Mažesnis greitis sutrumpina sustojimo kelią.'),
      ref: 'KET p.127, sign 131'
    },
    {
      id: 'rsk-009', topic: 'risk',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', v: [{ id: 'A', you: true, x: 300, lane: 0, signal: 'L', to: 'left', n: 2 }, { id: 'B', x: 235, lane: 1, color: 'green', to: 'S', n: 1 }] },
      q: t('You want to change to the left lane. Your mirror looks clear. What else should you do?', 'Norite persirikiuoti į kairiąją juostą. Veidrodėlyje nieko nematyti. Ką dar turite padaryti?'),
      a: [t('Nothing – the mirror is enough', 'Nieko – veidrodėlio pakanka'), t('Glance over your shoulder to check the blind spot, then change lane if clear', 'Žvilgtelėti per petį į „akląją zoną“ ir tik tada persirikiuoti'), t('Change lane quickly so nobody has time to come', 'Greitai persirikiuoti, kad niekas nespėtų atvažiuoti')],
      c: 1,
      why: t('Car B is in the blind spot – not visible in the mirror. When changing lanes you must give way to vehicles in the target lane, so check over your shoulder first.', 'Automobilis B yra „aklojoje zonoje“ – veidrodėlyje jo nesimato. Persirikiuodami privalote duoti kelią gretima juosta važiuojantiems, todėl pažvelkite per petį.'),
      ref: 'KET p.104'
    },
    {
      id: 'rsk-010', topic: 'risk',
      scene: { type: 'illus', name: 'tired' },
      q: t('On a long night trip you start yawning and your eyes close. What should you do?', 'Naktį, ilgos kelionės metu, pradedate žiovauti, merkiasi akys. Kaip elgsitės?'),
      a: [t('Open the window and turn up the music', 'Atidarysiu langą ir garsiau įjungsiu muziką'), t('Stop in a safe place and rest', 'Sustosiu saugioje vietoje ir pailsėsiu'), t('Drive faster to get home sooner', 'Važiuosiu greičiau, kad greičiau parvažiuočiau')],
      c: 1,
      why: t('KET forbids driving when tired or ill if it could endanger traffic safety. Fresh air or music help only for minutes; the only real cure is to stop and rest (or sleep).', 'KET draudžia vairuoti pavargus ar sergant, jei tai gali kelti pavojų eismo saugumui. Gaivus oras ar muzika padeda tik kelias minutes – reikia sustoti ir pailsėti.'),
      ref: 'KET p.14'
    },
    {
      id: 'rsk-011', topic: 'risk',
      scene: { type: 'illus', name: 'stopdist', speed: 100 },
      q: t('If you double your speed (e.g. from 50 to 100 km/h), the braking distance becomes about…', 'Jei greitį padidinsite dvigubai (pvz., nuo 50 iki 100 km/h), stabdymo kelias padidės maždaug…'),
      a: [t('the same', 'nepakis'), t('2 times longer', '2 kartus'), t('4 times longer', '4 kartus')],
      c: 2,
      why: t('Braking distance grows with the square of speed: double speed ≈ four times the braking distance. Reaction distance (before you even press the brake) grows in proportion to speed as well.', 'Stabdymo kelias didėja proporcingai greičio kvadratui: dvigubai didesnis greitis – maždaug 4 kartus ilgesnis stabdymo kelias. Reakcijos kelias taip pat didėja kartu su greičiu.'),
      ref: 'KET p.126–127 (physics)'
    },
    {
      id: 'rsk-012', topic: 'risk',
      scene: { type: 'view', center: 'broken', objects: [{ t: 0.4, color: 'grey' }, { t: 0.12, lane: 'oncoming', color: 'red', lights: true }] },
      q: t('You want to overtake. An oncoming car is visible far away and you are not sure how fast it is. What should you do?', 'Norite lenkti. Toli matosi priešpriešiais važiuojantis automobilis, negalite tiksliai įvertinti jo greičio. Kaip elgsitės?'),
      a: [t('Overtake – there is probably enough room', 'Lenksiu – greičiausiai užteks vietos'), t('Do not start overtaking until you are sure the manoeuvre is safe', 'Nepradėsiu lenkti, kol nebūsiu tikras, kad manevras saugus'), t('Overtake with high beams to warn it', 'Lenksiu įjungęs tolimąsias, kad jį įspėčiau')],
      c: 1,
      why: t('Before overtaking you must make sure the oncoming lane is free for a distance large enough to finish and return safely. The speed of oncoming cars is very hard to judge; if in doubt – don’t.', 'Prieš lenkdamas vairuotojas privalo įsitikinti, kad priešpriešinio eismo juosta pakankamu atstumu laisva. Priešpriešinio automobilio greitį įvertinti labai sunku – abejodami nelenkite.'),
      ref: 'KET p.136'
    },
    {
      id: 'rsk-013', topic: 'risk',
      scene: { type: 'road', center: 'broken', items: [{ type: 'busstop', x: 380 }], v: [{ id: 'A', you: true, x: 160, to: 'stop', stopX: 230, n: 1 }, { kind: 'bus', x: 380, y: 240, hazard: true }, { kind: 'ped', at: [326, 250], color: 'orange', walk: true }] },
      q: t('A bus has stopped at a stop ahead. What is the main danger?', 'Priekyje stotelėje sustojo autobusas. Koks didžiausias pavojus?'),
      a: [t('Passengers may step out in front of or behind the bus without looking', 'Keleiviai gali išeiti priešais ar už autobuso nesidairydami'), t('The bus may reverse', 'Autobusas gali važiuoti atbulas'), t('There is no danger', 'Pavojaus nėra')],
      c: 0,
      why: t('People leaving a bus often cross right in front of or behind it, hidden from you. Pass slowly and be ready to stop; in a settlement also give way when the bus moves off.', 'Išlipę keleiviai dažnai eina per kelią tiesiai priešais ar už autobuso, jums nematomi. Važiuokite lėtai, būkite pasiruošę sustoti.'),
      ref: 'KET p.127, p.179'
    },
    {
      id: 'rsk-014', topic: 'risk',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 130, to: 'stop', stopX: 220, n: 1 }, { kind: 'bus', school: true, color: 'yellow', x: 380, y: 240 }, { kind: 'ped', at: [440, 260], color: 'blue' }] },
      q: t('A yellow school bus has stopped with its orange lights flashing. What must you do?', 'Sustojo geltonas mokyklinis autobusas su mirksinčiomis oranžinėmis šviesomis. Ką privalote daryti?'),
      a: [t('Slow down and, if necessary, stop to let the children pass', 'Sulėtinti greitį, prireikus sustoti ir praleisti vaikus'), t('Overtake quickly before children come out', 'Greitai aplenkti, kol vaikai neišėjo'), t('Sound the horn to warn the children', 'Duoti garso signalą, kad vaikai saugotųsi')],
      c: 0,
      why: t('When approaching a stopped school bus with flashing orange lights (or a vehicle with child-transport signs and hazard lights on), you must slow down and, if needed, stop to let the children and their escort pass.', 'Artėdamas prie sustojusio mokyklinio autobuso su mirksinčiomis oranžinėmis šviesomis (ar transporto priemonės su vaikų vežimo ženklais ir įjungta avarine šviesos signalizacija) vairuotojas privalo sulėtinti greitį, prireikus sustoti ir praleisti vaikus.'),
      ref: 'KET p.34'
    },
    {
      id: 'rsk-015', topic: 'risk',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 150, to: 'stop', stopX: 250, n: 1 }, { kind: 'ped', cane: true, at: [330, 214], rot: -90, walk: true }] },
      q: t('A person with a white cane is crossing the road away from any pedestrian crossing. What must you do?', 'Per kelį ne pėsčiųjų perėjoje eina žmogus su balta lazdele. Ką privalote daryti?'),
      a: [t('Give way – everywhere, not only at crossings', 'Praleisti – visur, ne tik perėjoje'), t('Nothing – he is not on a crossing', 'Nieko – jis ne perėjoje'), t('Sound the horn so he hears you', 'Duoti garso signalą, kad jus išgirstų')],
      c: 0,
      why: t('Everywhere (even outside pedestrian crossings) a driver must let through a visually impaired person signalling with a white cane, and a person in a wheelchair crossing the road.', 'Visur (net ir ne pėsčiųjų perėjoje) vairuotojas privalo praleisti asmenį su regos negalia, signalizuojantį balta lazdele, ar asmenį su negalia, važiuojantį per kelią vežimėliu.'),
      ref: 'KET p.35'
    },
    {
      id: 'rsk-016', topic: 'risk',
      scene: { type: 'illus', name: 'medical', caption: t('Medicine: “may cause drowsiness”', 'Vaistai: „gali sukelti mieguistumą“') },
      q: t('You took a medicine that makes you drowsy. May you drive?', 'Išgėrėte vaistų, kurie sukelia mieguistumą. Ar galite vairuoti?'),
      a: [t('Yes, if it was prescribed by a doctor', 'Taip, jei juos paskyrė gydytojas'), t('No, not while it affects your ability to drive safely', 'Ne, kol jie veikia gebėjimą saugiai vairuoti'), t('Yes, but only short trips', 'Taip, bet tik trumpas keliones')],
      c: 1,
      why: t('Driving under psychoactive substances, or when ill or tired in a way that could endanger traffic, is forbidden. A prescription does not make it safe – read the leaflet and wait until the effect wears off.', 'Draudžiama vairuoti apsvaigus nuo psichiką veikiančių medžiagų, taip pat sergant ar pavargus, jei tai gali kelti pavojų eismo saugumui. Gydytojo paskyrimas to nepakeičia.'),
      ref: 'KET p.14'
    }
  ]);
})();
