(() => {
  const t = (en, lt) => ({ en, lt });
  KET.addQuestions([
    {
      id: 'rsk-001', topic: 'risk',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 140, to: 'stop', stopX: 230, n: 1 }, { x: 300, y: 258, color: 'grey' }, { x: 360, y: 258, color: 'green' }, { kind: 'ball', at: [332, 232] }] },
      q: t('In a settlement a ball rolls onto the road from between parked cars. Which actions are correct?', 'Gyvenvietėje iš tarp stovinčių automobilių į kelią išrieda kamuolys. Kurie veiksmai teisingi?'),
      a: [
        t('Expect a child to run out after the ball', 'Tikėtis, kad paskui kamuolį išbėgs vaikas'),
        t('Slow down and be ready to stop at once', 'Sulėtinti greitį ir būti pasiruošusiam sustoti'),
        t('Steer round the ball and keep your speed', 'Apvažiuoti kamuolį nemažinant greičio'),
        t('Sound the horn so the child stays on the pavement', 'Duoti garso signalą, kad vaikas liktų ant šaligatvio')
      ],
      c: [0, 1],
      why: t('Correct: a ball usually means a child nearby – drivers must take extra care when children may be on the road (p.24) and slow down or stop for a foreseeable hazard (p.127, p.128). Wrong: keeping your speed ignores the hazard. Wrong: horns are banned in settlements unless needed to avoid an accident (p.88), and a horn does not stop a running child.', 'Teisinga: kamuolys dažniausiai reiškia netoliese esantį vaiką – kai kelyje gali būti vaikų, būtinos papildomos atsargumo priemonės (p.24), o numatomai kliūčiai reikia sulėtinti greitį ar sustoti (p.127, p.128). Neteisinga: nemažinant greičio ignoruojamas pavojus. Neteisinga: gyvenvietėje garso signalai draudžiami, išskyrus siekiant išvengti eismo įvykio (p.88), o signalas bėgančio vaiko nesustabdys.'),
      ref: 'KET p.24, p.88, p.127, p.128'
    },
    {
      id: 'rsk-002', topic: 'risk',
      scene: { type: 'view', weather: 'night', center: 'broken', objects: [{ t: 0.3, lane: 'oncoming', lights: 'high', color: 'grey' }] },
      q: t('At night an oncoming car dazzles you with its headlights. What must you do?', 'Naktį jus akina priešpriešiais važiuojančio automobilio žibintai. Ką privalote daryti?'),
      a: [
        t('Switch on the hazard warning lights', 'Įjungti avarinę šviesos signalizaciją'),
        t('Slow down, keep direction, stop if needed', 'Nekeičiant krypties lėtinti, prireikus sustoti'),
        t('Answer with your high beams to warn the driver', 'Atsakyti tolimosiomis šviesomis, kad jį perspėtumėte'),
        t('Steer sharply onto the shoulder and stop', 'Staigiai pasukti į kelkraštį ir sustoti')
      ],
      c: [0, 1],
      why: t('Correct: a dazzled driver must switch on the hazard lights and, without changing direction, slow down and stop if necessary (p.96, p.91.6). Wrong: high beams may not be used as a warning if they could dazzle others (p.90). Wrong: changing direction is exactly what p.96 forbids.', 'Teisinga: akinamas vairuotojas privalo įjungti avarinę šviesos signalizaciją ir, nekeisdamas važiavimo krypties, sulėtinti greitį, prireikus – sustoti (p.96, p.91.6). Neteisinga: tolimųjų šviesų kaip įspėjamojo signalo naudoti negalima, jei jos gali akinti (p.90). Neteisinga: keisti kryptį p.96 kaip tik draudžia.'),
      ref: 'KET p.90, p.91.6, p.96'
    },
    {
      id: 'rsk-003', topic: 'risk',
      scene: { type: 'view', weather: 'night', center: 'broken', objects: [{ t: 0.15, lane: 'oncoming', lights: true, color: 'grey' }] },
      q: t('You drive with high beams in the dark. When must you switch them to dipped beams?', 'Tamsiuoju paros metu važiuojate su tolimosiomis šviesomis. Kada privalote jas perjungti į artimąsias?'),
      a: [
        t('Not later than 150 m before an oncoming vehicle', 'Likus ne mažiau kaip 150 m iki priešpriešinės TP'),
        t('On a road that is properly lit by street lamps', 'Kelyje, kuris tinkamai apšviestas žibintais'),
        t('Not later than 50 m before an oncoming vehicle', 'Likus ne mažiau kaip 50 m iki priešpriešinės TP'),
        t('Only after the oncoming driver flashes his lights', 'Tik priešpriešiniam vairuotojui sumirksėjus šviesomis')
      ],
      c: [0, 1],
      why: t('Correct: high beams must be dipped at least 150 m before an oncoming vehicle (p.95.2) and on properly lit roads (p.95.1), and whenever they could dazzle – even drivers ahead (p.95.3). Wrong: 50 m is far too late. Wrong: the duty does not depend on the other driver flashing.', 'Teisinga: tolimąsias reikia perjungti likus ne mažiau kaip 150 m iki priešpriešiais atvažiuojančios transporto priemonės (p.95.2), tinkamai apšviestuose keliuose (p.95.1) ir visada, kai jos gali akinti – net važiuojančius ta pačia kryptimi (p.95.3). Neteisinga: 50 m – per vėlai. Neteisinga: pareiga nepriklauso nuo kito vairuotojo mirksėjimo.'),
      ref: 'KET p.95'
    },
    {
      id: 'rsk-004', topic: 'risk',
      scene: { type: 'view', weather: 'fog', center: 'broken', objects: [{ t: 0.3, color: 'grey' }], caption: t('Fog · visibility about 100 m', 'Rūkas · matomumas apie 100 m') },
      q: t('In daytime you drive in fog with visibility of about 100 m. Which statements are correct?', 'Dieną važiuojate rūke, matomumas – apie 100 m. Kurie teiginiai teisingi?'),
      a: [
        t('Dipped or high beams are compulsory', 'Privalomos artimosios ar tolimosios šviesos'),
        t('You may also switch on the fog lights', 'Kartu galima įjungti ir rūko žibintus'),
        t('Daytime running lights are enough here', 'Čia pakanka vien įjungtų dienos žibintų'),
        t('Fog lights are allowed only in the dark', 'Rūko žibintai leidžiami tik tamsiuoju paros metu')
      ],
      c: [0, 1],
      why: t('Correct: visibility under 300 m counts as bad visibility (SEAKĮ art. 2.6); then dipped or high beams are compulsory (p.94) and fog lights may be used (p.98). In fog high beams reflect back, so dipped beams plus fog lights work best. Wrong: daytime running lights do not meet p.94. Wrong: fog lights depend on visibility, not on the time of day.', 'Teisinga: matomumas, mažesnis kaip 300 m, – blogas matomumas (SEAKĮ 2 str. 6 d.); tada privaloma važiuoti su artimosiomis ar tolimosiomis šviesomis (p.94) ir galima naudoti rūko žibintus (p.98). Rūke tolimosios atsispindi, todėl geriausia artimosios su rūko žibintais. Neteisinga: dienos žibintai p.94 neatitinka. Neteisinga: rūko žibintai priklauso nuo matomumo, o ne nuo paros meto.'),
      ref: 'KET p.94, p.98; SEAKĮ 2 str. 6 d.'
    },
    {
      id: 'rsk-005', topic: 'risk',
      scene: { type: 'illus', name: 'dash', lamp: 'rearfog', caption: t('Clear, dry evening · good visibility', 'Giedras, sausas vakaras · geras matomumas') },
      q: t('It is a clear, dry evening with good visibility. May you drive with the rear fog light on?', 'Giedras, sausas vakaras, matomumas geras. Ar galite važiuoti įjungę galinį rūko žibintą?'),
      a: [
        t('No, fog lights are only for bad visibility', 'Ne, rūko žibintai skirti tik blogam matomumui'),
        t('Yes, it makes your car easier to see', 'Taip, taip jūsų automobilis geriau matomas'),
        t('Yes, but only when outside settlements', 'Taip, bet tik važiuojant ne gyvenvietėje'),
        t('Yes, once it gets completely dark', 'Taip, kai tik lauke visiškai sutemsta')
      ],
      c: 0,
      why: t('Correct: fog lights may be used only in bad visibility (front ones also when the front-left dipped beam has failed) (p.98). Wrong: in clear weather a bright rear fog light dazzles drivers behind. Wrong: neither the road type nor darkness is a reason under p.98.', 'Teisinga: rūko žibintus leidžiama naudoti tik esant blogam matomumui (priekinius – ir sugedus priekiniam kairiajam artimųjų šviesų žibintui) (p.98). Neteisinga: giedru oru ryškus galinis rūko žibintas akina iš paskos važiuojančius. Neteisinga: nei kelio rūšis, nei tamsa nėra p.98 pagrindas.'),
      ref: 'KET p.98'
    },
    {
      id: 'rsk-006', topic: 'risk',
      scene: { type: 'illus', name: 'aquaplane' },
      q: t('At speed on a road with deep water the steering suddenly feels light (aquaplaning). What is the right reaction?', 'Greitai važiuojant per vandeniu apsemtą kelią vairas staiga tapo „lengvas“ (akvaplanavimas). Kaip teisingai reaguoti?'),
      a: [
        t('Ease off the throttle and hold the wheel straight', 'Atleisti akseleratorių ir laikyti vairą tiesiai'),
        t('Brake hard to bring the speed down fast', 'Staigiai stabdyti, kad greitai sumažėtų greitis'),
        t('Steer sharply left and right to find grip', 'Staigiai sukinėti vairą, kad ratai sukibtų'),
        t('Accelerate firmly to push through the water quickly', 'Spausti akseleratorių, kad greičiau pravažiuotumėte vandenį')
      ],
      c: 0,
      why: t('Correct: when tyres ride on water they lose grip; lift off gently and keep straight until grip returns. Wrong: hard braking or sharp steering without grip sends the car into a skid. Wrong: more speed makes aquaplaning worse. KET requires choosing speed for road and weather conditions (p.127) and forbids unnecessary sharp braking (p.135.4).', 'Teisinga: kai padangos slysta vandens sluoksniu, jos nesukimba su danga; švelniai atleiskite akseleratorių ir laikykite vairą tiesiai, kol sukibimas atsistatys. Neteisinga: staigus stabdymas ar vairo sukinėjimas be sukibimo sukelia slydimą. Neteisinga: didesnis greitis akvaplanavimą sustiprina. KET reikalauja greitį rinktis pagal kelio ir oro sąlygas (p.127) ir draudžia be reikalo staigiai stabdyti (p.135.4).'),
      ref: 'KET p.127, p.135.4'
    },
    {
      id: 'rsk-007', topic: 'risk',
      scene: { type: 'view', weather: 'snow', center: 'broken', signs: [{ s: ['w_slippery'], side: 'right', t: 0.4 }, { s: ['speed:70'], side: 'left', t: 0.35 }] },
      q: t('In winter you see a “slippery road” sign and a 70 km/h limit. Which statements are correct?', 'Žiemą matote ženklą „Slidus kelias“ ir 70 km/h greičio apribojimą. Kurie teiginiai teisingi?'),
      a: [
        t('Choose a speed for the conditions, even under 70', 'Greitį rinktis pagal sąlygas, net mažesnį nei 70'),
        t('Avoid unnecessary sharp braking or steering', 'Vengti nebūtino staigaus stabdymo ar posūkių'),
        t('Driving at 70 is fine, as that is the posted limit', 'Važiuoti 70 km/h tinka, nes tai ženklu leistinas greitis'),
        t('Brake hard once to test how slippery it is', 'Vieną kartą staigiai pristabdyti ir patikrinti')
      ],
      c: [0, 1],
      why: t('Correct: the driver must choose speed for road and weather conditions so he can stop before any foreseeable obstacle (p.127) – the limit is a maximum, not a target; sharp braking is forbidden when not needed for safety (p.135.4). Wrong: the limit does not guarantee a safe speed on ice. Wrong: testing grip by sharp braking breaks p.135.4 and can start a skid.', 'Teisinga: greitį vairuotojas renkasi pagal kelio ir oro sąlygas, kad sustotų prieš bet kokią numatomą kliūtį (p.127) – ribą reikia suprasti kaip didžiausią, o ne siektiną greitį; staigiai stabdyti draudžiama, kai to nereikia eismo saugumui (p.135.4). Neteisinga: leistinas greitis negarantuoja saugumo ant ledo. Neteisinga: sukibimo tikrinimas staigiu stabdymu pažeidžia p.135.4 ir gali sukelti slydimą.'),
      ref: 'KET p.127, p.135.4'
    },
    {
      id: 'rsk-008', topic: 'risk',
      scene: { type: 'view', weather: 'night', center: 'broken', signs: [{ s: ['w_deer'], side: 'right', t: 0.42 }] },
      q: t('At dusk you pass this sign near a forest. What is the safest behaviour?', 'Sutemus prie miško pravažiuojate šį ženklą. Koks elgesys saugiausias?'),
      a: [
        t('Slow down, watch the roadsides, be ready to stop', 'Sulėtinti, stebėti pakeles, būti pasiruošusiam sustoti'),
        t('Speed up to get through the forest stretch sooner', 'Pagreitinti, kad greičiau pravažiuotumėte mišką'),
        t('Drive along the centre line with high beams on', 'Važiuoti prie vidurio linijos su tolimosiomis'),
        t('Keep your speed and sound the horn now and then', 'Nekeisti greičio ir retkarčiais duoti garso signalą')
      ],
      c: 0,
      why: t('Correct: animals appear suddenly, especially at dusk; lower speed shortens stopping distance (p.127, p.128). Wrong: speeding up lengthens it. Wrong: hugging the centre line risks oncoming traffic, and high beams must be dipped when they could dazzle (p.95). Wrong: a horn does not reliably scare animals and does not replace slowing down.', 'Teisinga: gyvūnai išbėga netikėtai, ypač sutemus; mažesnis greitis sutrumpina sustojimo kelią (p.127, p.128). Neteisinga: didinant greitį jis ilgėja. Neteisinga: važiuojant prie vidurio linijos kyla pavojus su priešpriešiniais, o tolimąsias reikia perjungti, kai jos gali akinti (p.95). Neteisinga: garso signalas gyvūnų patikimai nenubaido ir greičio mažinimo nepakeičia.'),
      ref: 'KET p.95, p.127, p.128'
    },
    {
      id: 'rsk-009', topic: 'risk',
      scene: { type: 'road', lanes: [2, 1], center: 'solid', v: [{ id: 'A', you: true, x: 300, lane: 0, signal: 'L', to: 'left', n: 2 }, { id: 'B', x: 235, lane: 1, color: 'green', to: 'S', n: 1 }] },
      q: t('You want to change to the left lane. Your mirror looks clear. What else should you do?', 'Norite persirikiuoti į kairiąją juostą. Veidrodėlyje nieko nematyti. Ką dar turite padaryti?'),
      a: [
        t('Check the blind spot over your shoulder first', 'Pirmiau patikrinti „akląją zoną“ per petį'),
        t('Nothing more, a clear mirror is enough', 'Daugiau nieko, tuščio veidrodėlio pakanka'),
        t('Move over quickly before anyone else arrives there', 'Greitai persirikiuoti, kol niekas kitas neatvažiavo'),
        t('Flash your high beams, then move over', 'Sumirksėti tolimosiomis ir persirikiuoti')
      ],
      c: 0,
      why: t('Correct: car B is in the blind spot and not visible in the mirror; before changing lane you must make sure it is safe and give way to vehicles in the target lane (p.101, p.104). Wrong: a mirror alone misses the blind spot. Wrong: a quick move does not give way. Wrong: flashing lights gives no priority (p.87).', 'Teisinga: automobilis B yra „aklojoje zonoje“, veidrodėlyje nematomas; prieš persirikiuodami privalote įsitikinti, kad tai saugu, ir duoti kelią gretima juosta važiuojantiems (p.101, p.104). Neteisinga: vien veidrodėlis „aklosios zonos“ nerodo. Neteisinga: skubus manevras – ne kelio davimas. Neteisinga: šviesų signalas pirmumo nesuteikia (p.87).'),
      ref: 'KET p.87, p.101, p.104'
    },
    {
      id: 'rsk-010', topic: 'risk',
      scene: { type: 'illus', name: 'tired' },
      q: t('On a long night trip you start yawning and your eyes keep closing. Which actions are right?', 'Naktį, ilgos kelionės metu, pradedate žiovauti, merkiasi akys. Kurie veiksmai teisingi?'),
      a: [
        t('Stop in a safe place and rest or sleep', 'Sustoti saugioje vietoje ir pailsėti ar numigti'),
        t('Let a rested passenger with a licence drive', 'Leisti vairuoti pailsėjusiam keleiviui su teise'),
        t('Open the window and turn the music up loud', 'Atidaryti langą ir kuo garsiau įjungti muziką'),
        t('Drive faster to get home sooner', 'Važiuoti greičiau, kad greičiau parvažiuotumėte')
      ],
      c: [0, 1],
      why: t('Correct: driving when tired is not allowed if it can endanger traffic, and you may hand the car only to someone entitled to drive and not affected by such factors (p.14). Wrong: fresh air or music help for minutes only. Wrong: higher speed adds risk.', 'Teisinga: vairuoti pavargus draudžiama, jei dėl to gali kilti pavojus eismo saugumui, o perduoti vairuoti galima tik turinčiam teisę ir tokių veiksnių nepaveiktam asmeniui (p.14). Neteisinga: gaivus oras ar muzika padeda tik kelias minutes. Neteisinga: didesnis greitis pavojų padidina.'),
      ref: 'KET p.14'
    },
    {
      id: 'rsk-011', topic: 'risk',
      scene: { type: 'illus', name: 'stopdist', speed: 100 },
      q: t('If you double your speed (e.g. from 50 to 100 km/h), the braking distance becomes about…', 'Jei greitį padidinsite dvigubai (pvz., nuo 50 iki 100 km/h), stabdymo kelias padidės maždaug…'),
      a: [t('2 times longer', '2 kartus'), t('3 times longer', '3 kartus'), t('4 times longer', '4 kartus'), t('8 times longer', '8 kartus')],
      c: 2,
      why: t('About 4 times: braking distance grows with the square of speed (2² = 4). Twice is the growth of the reaction distance, which is proportional to speed. 3 and 8 times have no physical basis here. This is why KET requires choosing speed for conditions (p.127).', 'Maždaug 4 kartus: stabdymo kelias didėja proporcingai greičio kvadratui (2² = 4). Dvigubai padidėja reakcijos kelias, kuris proporcingas greičiui. 3 ir 8 kartai neturi fizikinio pagrindo. Todėl KET reikalauja greitį rinktis pagal sąlygas (p.127).'),
      ref: 'KET p.127 (fizika)'
    },
    {
      id: 'rsk-012', topic: 'risk',
      scene: { type: 'view', center: 'broken', objects: [{ t: 0.4, color: 'grey' }, { t: 0.12, lane: 'oncoming', color: 'red', lights: true }] },
      q: t('Before starting to overtake, what must you make sure of?', 'Kuo privalote įsitikinti prieš pradėdami lenkti?'),
      a: [
        t('That no one behind has started to overtake you', 'Kad paskui jus važiuojantis nepradėjo jūsų lenkti'),
        t('That the vehicle ahead is not signalling left', 'Kad priekyje važiuojantis nerodo kairiojo signalo'),
        t('That the vehicle ahead is signalling right', 'Kad priekyje važiuojantis rodo dešinįjį signalą'),
        t('That you can finish within 10 km/h over the limit', 'Kad baigsite neviršydami greičio daugiau kaip 10 km/h')
      ],
      c: [0, 1],
      why: t('Correct: before overtaking you must check that nobody behind has started to overtake you (p.136.1) and that the driver ahead is not signalling left (p.136.2); also that the needed part of the lane is free and you can return safely. Wrong: a right signal is not required. Wrong: exceeding the speed limit is never allowed for overtaking (p.127).', 'Teisinga: prieš lenkdami privalote įsitikinti, kad nė vienas paskui važiuojantis nepradėjo jūsų lenkti (p.136.1) ir kad priekyje važiuojantis nerodo kairiojo posūkio signalo (p.136.2); taip pat kad reikiama juostos dalis laisva ir galėsite saugiai grįžti. Neteisinga: dešiniojo signalo nereikalaujama. Neteisinga: lenkiant viršyti leistiną greitį negalima (p.127).'),
      ref: 'KET p.127, p.136'
    },
    {
      id: 'rsk-013', topic: 'risk',
      scene: { type: 'road', center: 'broken', items: [{ type: 'busstop', x: 380 }], v: [{ id: 'A', you: true, x: 160, to: 'stop', stopX: 230, n: 1 }, { kind: 'bus', x: 380, y: 240, hazard: true }, { kind: 'ped', at: [326, 250], color: 'orange', walk: true }] },
      q: t('In town a bus has stopped at a marked stop ahead. Which statements are correct?', 'Gyvenvietėje priekyje pažymėtoje stotelėje sustojo autobusas. Kurie teiginiai teisingi?'),
      a: [
        t('Passengers may step out in front of the bus unseen', 'Keleiviai gali netikėtai išeiti į kelią priešais autobusą'),
        t('You must give way when the bus moves off', 'Autobusui pradedant važiuoti, privalote praleisti'),
        t('The bus must wait for a gap before moving off', 'Autobusas turi laukti tarpo prieš pajudėdamas'),
        t('Overtake it quickly before people get out', 'Greitai jį aplenkti, kol neišlipo keleiviai')
      ],
      c: [0, 1],
      why: t('Correct: passengers often cross in front of or behind the bus, hidden from view – pass slowly (p.127); in a settlement you must give way to a route vehicle moving off from a marked stop (p.179). Wrong: the bus driver only has to make sure he is given way (p.180) – he does not wait for a gap. Wrong: hurrying past increases the risk.', 'Teisinga: keleiviai dažnai eina priešais ar už autobuso, jums nematomi – važiuokite lėtai (p.127); gyvenvietėje privalote duoti kelią maršrutiniam transportui, pradedančiam važiuoti iš pažymėtos stotelės (p.179). Neteisinga: autobuso vairuotojas tik įsitikina, kad jam duodamas kelias (p.180), tarpo nelaukia. Neteisinga: skubus aplenkimas didina pavojų.'),
      ref: 'KET p.127, p.179, p.180'
    },
    {
      id: 'rsk-014', topic: 'risk',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 130, to: 'stop', stopX: 220, n: 1 }, { kind: 'bus', school: true, color: 'yellow', x: 380, y: 240 }, { kind: 'ped', at: [440, 260], color: 'blue' }] },
      q: t('A yellow school bus has stopped with its orange lights flashing. What must you do?', 'Sustojo geltonas mokyklinis autobusas su mirksinčiomis oranžinėmis šviesomis. Ką privalote daryti?'),
      a: [
        t('Slow down and, if needed, stop to let children pass', 'Sulėtinti ir, prireikus sustojus, praleisti vaikus'),
        t('Overtake it quickly before the children come out', 'Greitai aplenkti, kol vaikai dar neišlipo'),
        t('Sound the horn so the children notice your car', 'Duoti garso signalą, kad vaikai pastebėtų'),
        t('Keep your speed if the children are still on the pavement', 'Nemažinti greičio, jei vaikai dar stovi ant šaligatvio')
      ],
      c: 0,
      why: t('Correct: when approaching a stopped school bus with flashing orange lights, slow down and stop if needed to let children pass (p.34; the lights are on while children board or alight, p.93). Wrong: hurrying past, using the horn in town (p.88) or keeping speed ignore that children may run into the road (p.24).', 'Teisinga: artėjant prie sustojusio mokyklinio autobuso su mirksinčiomis oranžinėmis šviesomis, reikia sulėtinti greitį ir, prireikus sustojus, praleisti vaikus (p.34; šviesos įjungiamos įlaipinant ar išlaipinant mokinius, p.93). Neteisinga: skubus aplenkimas, garso signalas gyvenvietėje (p.88) ar greičio išlaikymas ignoruoja, kad vaikai gali išbėgti (p.24).'),
      ref: 'KET p.24, p.34, p.88, p.93'
    },
    {
      id: 'rsk-015', topic: 'risk',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 150, to: 'stop', stopX: 250, n: 1 }, { kind: 'ped', cane: true, at: [330, 214], rot: -90, walk: true }] },
      q: t('A person with a white cane is crossing the road away from any pedestrian crossing. What must you do?', 'Per kelį ne pėsčiųjų perėjoje eina žmogus su balta lazdele. Ką privalote daryti?'),
      a: [
        t('Let him cross, even off a crossing', 'Praleisti jį, net ir ne perėjoje'),
        t('Drive on, he is not on a crossing', 'Važiuoti, nes jis ne perėjoje'),
        t('Sound the horn so that he hears you', 'Duoti garso signalą, kad jus išgirstų'),
        t('Pass behind him at a slow speed', 'Lėtai apvažiuoti jį iš už nugaros')
      ],
      c: 0,
      why: t('Correct: everywhere – not only at crossings – a driver must let through a visually impaired person signalling with a white cane (p.35). Wrong: the location does not matter. Wrong: a horn can frighten him and is banned in settlements except to prevent an accident (p.88). Wrong: driving round him does not give way.', 'Teisinga: visur – ne tik perėjose – vairuotojas privalo praleisti asmenį su regos negalia, signalizuojantį balta lazdele (p.35). Neteisinga: vieta nesvarbi. Neteisinga: garso signalas gali išgąsdinti, o gyvenvietėje jis leidžiamas tik siekiant išvengti eismo įvykio (p.88). Neteisinga: apvažiavimas – ne kelio davimas.'),
      ref: 'KET p.35, p.88'
    },
    {
      id: 'rsk-016', topic: 'risk',
      scene: { type: 'illus', name: 'medical', caption: t('Medicine: “may cause drowsiness”', 'Vaistai: „gali sukelti mieguistumą“') },
      q: t('You took a medicine that makes you drowsy. May you drive?', 'Išgėrėte vaistų, kurie sukelia mieguistumą. Ar galite vairuoti?'),
      a: [
        t('No, not while it affects your safe driving', 'Ne, kol jie veikia jūsų gebėjimą saugiai vairuoti'),
        t('Yes, if a doctor prescribed the medicine', 'Taip, jei vaistus paskyrė gydytojas'),
        t('Yes, but only for short trips in town', 'Taip, bet tik trumpas keliones mieste'),
        t('Yes, if you drink strong coffee first', 'Taip, jei prieš tai išgersite stiprios kavos')
      ],
      c: 0,
      why: t('Correct: driving under psychoactive substances, or ill or tired in a way that could endanger traffic, is forbidden (p.14). Wrong: a prescription does not make it safe; trip length and coffee do not remove the effect.', 'Teisinga: draudžiama vairuoti apsvaigus nuo psichiką veikiančių medžiagų, taip pat sergant ar pavargus, jei tai gali kelti pavojų eismo saugumui (p.14). Neteisinga: gydytojo paskyrimas saugumo nesuteikia; kelionės trukmė ir kava poveikio nepanaikina.'),
      ref: 'KET p.14'
    },
    {
      id: 'rsk-101', topic: 'risk',
      scene: { type: 'view', weather: 'fog', center: 'broken', objects: [{ t: 0.45, color: 'grey' }], caption: t('Visibility about 250 m · daytime', 'Matomumas apie 250 m · diena') },
      q: t('Which statements about bad visibility are correct?', 'Kurie teiginiai apie blogą matomumą teisingi?'),
      a: [
        t('Visibility under 300 m counts as bad visibility', 'Matomumas, mažesnis kaip 300 m, – blogas matomumas'),
        t('In bad visibility dipped or high beams are required', 'Esant blogam matomumui privalomos artimosios ar tolimosios'),
        t('Bad visibility applies only in the dark period', 'Blogas matomumas būna tik tamsiuoju paros metu'),
        t('Visibility under 100 m counts as bad visibility', 'Matomumas, mažesnis kaip 100 m, – blogas matomumas')
      ],
      c: [0, 1],
      why: t('Correct: bad visibility is when, because of weather or other phenomena, the road is visible for less than 300 m (SEAKĮ art. 2.6); then dipped or high beams are compulsory (p.94). Wrong: it can happen by day (fog, snow, rain). Wrong: 100 m is the U-turn visibility limit (p.116.5), not the definition.', 'Teisinga: blogas matomumas – kai dėl meteorologinių ar kitų reiškinių kelio matomumas mažesnis kaip 300 m (SEAKĮ 2 str. 6 d.); tada privaloma važiuoti su artimosiomis ar tolimosiomis šviesomis (p.94). Neteisinga: jis būna ir dieną (rūkas, sniegas, lietus). Neteisinga: 100 m – apsisukimo matomumo riba (p.116.5), o ne sąvokos apibrėžimas.'),
      ref: 'KET p.94, p.116.5; SEAKĮ 2 str. 6 d.'
    },
    {
      id: 'rsk-102', topic: 'risk',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 160, to: 'stop', stopX: 260, n: 1, hazard: true }], items: [{ type: 'side', x: 320, y: 202, w: 16, h: 44, fill: '#6b4226', rx: 6 }, { type: 'text', x: 390, y: 290, text: 'Nuvirtęs medis / fallen tree', w: 200 }] },
      q: t('You notice a fallen tree lying across the road. What are your duties?', 'Pastebėjote ant kelio nuvirtusį medį. Kokios jūsų pareigos?'),
      a: [
        t('Remove it yourself if you are able to', 'Pašalinti kliūtį, jei galite tai padaryti'),
        t('If you cannot, tell police or road owner', 'Negalint – pranešti policijai ar kelio savininkui'),
        t('Mark the place and warn other drivers', 'Pažymėti vietą ir įspėti kitus eismo dalyvius'),
        t('Drive round it carefully, as it is not your problem', 'Atsargiai apvažiuoti, nes tai ne jūsų reikalas')
      ],
      c: [0, 1, 2],
      why: t('Correct: a road user who notices an obstacle or hazard must remove it; if unable, report it to the police or road owner, mark the place and warn other road users in every possible way (p.11). Wrong: simply driving on ignores this duty.', 'Teisinga: pastebėjęs kliūtį ar pavojų kelyje eismo dalyvis privalo jį pašalinti, o negalėdamas – pranešti policijai ar kelio savininkui, pažymėti kliūtį ir visais įmanomais būdais įspėti kitus eismo dalyvius (p.11). Neteisinga: tiesiog nuvažiuoti – šios pareigos nevykdyti.'),
      ref: 'KET p.11'
    },
    {
      id: 'rsk-103', topic: 'risk',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 140, to: 'stop', stopX: 230, n: 2 }, { id: 'B', x: 480, dir: 'W', to: 'S', n: 1, color: 'green' }], items: [{ type: 'sign', x: 90, s: ['w_descent'] }, { type: 'side', x: 290, y: 208, w: 40, h: 30, fill: '#f08a1c', rx: 4 }, { type: 'text', x: 300, y: 40, text: 'A – žemyn / downhill · B – įkalnėn / uphill', w: 300 }] },
      q: t('On a descent marked with a sign, an obstacle stands in your lane (A, going downhill). Car B is coming uphill and passing is difficult. Who must give way?', 'Ženklu pažymėtoje nuokalnėje kliūtis yra jūsų (A, važiuojančio žemyn) juostoje. Įkalnėn važiuoja automobilis B, prasilenkti sunku. Kas privalo duoti kelią?'),
      a: [
        t('You (A), going downhill', 'Jūs (A), važiuojantis žemyn'),
        t('Car B, going uphill', 'Automobilis B, važiuojantis įkalnėn'),
        t('The driver who arrived later', 'Vairuotojas, atvažiavęs vėliau'),
        t('The driver on the right', 'Vairuotojas, esantis dešinėje')
      ],
      c: 0,
      why: t('Correct: when passing is difficult, the driver on whose side the obstacle is gives way; on signed descents the driver going downhill gives way (p.139). Here both rules point to you. Wrong: car B going uphill has priority on a signed descent; arrival order and the right-hand rule do not apply here.', 'Teisinga: kai prasilenkti sunku, kelią duoda vairuotojas, kurio pusėje kliūtis; ženklais pažymėtose nuokalnėse kelią duoda žemyn važiuojantis (p.139). Čia abi taisyklės nurodo jus. Neteisinga: įkalnėn važiuojantis B ženklu pažymėtoje nuokalnėje turi pirmenybę; atvykimo eilė ir dešinės taisyklė čia netaikomos.'),
      ref: 'KET p.139'
    },
    {
      id: 'rsk-104', topic: 'risk',
      scene: { type: 'illus', name: 'dash', lamp: 'frontfog' },
      q: t('Which statements about using lights are correct?', 'Kurie teiginiai apie šviesų naudojimą teisingi?'),
      a: [
        t('The dark period lasts from sunset to sunrise', 'Tamsusis paros metas – nuo saulėlydžio iki saulėtekio'),
        t('Front fog lights may be used if the left dipped beam fails', 'Priekinius rūko žibintus galima įjungti sugedus kairiajam artimųjų'),
        t('Front fog lights may replace dipped beams on a clear, dry night', 'Giedrą, sausą naktį priekiniai rūko žibintai gali pakeisti artimąsias'),
        t('High beams may be flashed as a warning even into mirrors', 'Tolimosiomis galima perspėti, net jei jos akina per veidrodį')
      ],
      c: [0, 1],
      why: t('Correct: the dark period is from sunset to sunrise (SEAKĮ art. 2.70); front fog lights may be used in bad visibility and also when the front-left dipped-beam lamp has failed (p.98). Wrong: on a clear night fog lights are not a substitute for dipped beams (p.94, p.98). Wrong: high beams may not be used as a warning if they could dazzle, even via the mirror (p.90).', 'Teisinga: tamsusis paros metas – nuo saulėlydžio iki saulėtekio (SEAKĮ 2 str. 70 d.); priekinius rūko žibintus galima naudoti esant blogam matomumui ir sugedus priekiniam kairiajam artimųjų šviesų žibintui (p.98). Neteisinga: giedrą naktį rūko žibintai artimųjų nepakeičia (p.94, p.98). Neteisinga: tolimųjų kaip įspėjamojo signalo naudoti negalima, jei jos gali akinti net per veidrodį (p.90).'),
      ref: 'KET p.90, p.94, p.98; SEAKĮ 2 str. 70 d.'
    }
  ]);
})();
