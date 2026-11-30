(() => {
  const t = (en, lt) => ({ en, lt });
  KET.addQuestions([
    {
      id: 'saf-001', topic: 'safety',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 450, y: 232, hazard: true }], items: [{ type: 'triangle', x: 230, y: 232 }, { type: 'dim', x1: 245, x2: 420, y: 300, text: '? m' }, { type: 'text', x: 300, y: 40, text: 'Gyvenvietė / settlement', w: 180 }], hl: ['triangle'] },
      q: t('In a settlement your car broke down where stopping is forbidden and the hazard lights do not work. How far behind the car must the warning triangle be placed?', 'Gyvenvietėje automobilis sugedo ten, kur sustoti draudžiama, o avarinė šviesos signalizacija neveikia. Kokiu atstumu už automobilio reikia pastatyti avarinio sustojimo ženklą?'),
      a: [t('At least 10 m', 'Ne mažiau kaip 10 m'), t('At least 25 m', 'Ne mažiau kaip 25 m'), t('At least 50 m', 'Ne mažiau kaip 50 m'), t('At least 100 m', 'Ne mažiau kaip 100 m')],
      c: 1,
      why: t('The triangle is placed facing approaching traffic, on the same side of the road: at least 25 m from the vehicle in settlements and at least 50 m outside settlements.', 'Avarinio sustojimo ženklas statomas toje pačioje kelio pusėje, prieš transporto priemonių važiavimo kryptį: gyvenvietėse – ne arčiau kaip 25 m, ne gyvenvietėse – ne arčiau kaip 50 m.'),
      ref: 'KET p.92'
    },
    {
      id: 'saf-002', topic: 'safety',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, x: 480, y: 232, hazard: true }], items: [{ type: 'triangle', x: 150, y: 232 }, { type: 'dim', x1: 165, x2: 450, y: 300, text: '? m' }], hl: ['triangle'] },
      q: t('Outside a settlement you had a minor accident and set up the warning triangle. At least how far from the car?', 'Ne gyvenvietėje įvyko nedidelis eismo įvykis, statote avarinio sustojimo ženklą. Kokiu mažiausiu atstumu nuo automobilio jį reikia pastatyti?'),
      a: [t('25 m', '25 m'), t('50 m', '50 m'), t('100 m', '100 m'), t('150 m', '150 m')],
      c: 1,
      why: t('Outside settlements the triangle goes at least 50 m from the vehicle (in settlements at least 25 m), on the same side, facing approaching traffic.', 'Ne gyvenvietėse ženklas statomas ne arčiau kaip 50 m (gyvenvietėse – 25 m) nuo transporto priemonės toje pačioje pusėje.'),
      ref: 'KET p.92'
    },
    {
      id: 'saf-003', topic: 'safety',
      scene: { type: 'illus', name: 'accident' },
      q: t('There has been an accident and a person is injured. What must you do?', 'Įvyko eismo įvykis, sužeistas žmogus. Ką privalote daryti?'),
      a: [t('Mark the scene, give first aid, call an ambulance and the police, and stay at the scene', 'Pažymėti įvykio vietą, suteikti pirmąją pagalbą, iškviesti greitąją pagalbą ir policiją, likti vietoje'), t('Move the cars to the side and drive home if your car is fine', 'Patraukti automobilius ir važiuoti namo, jei jūsų automobilis tvarkingas'), t('Just fill in the accident declaration with the other driver', 'Tik su kitu vairuotoju užpildyti eismo įvykio deklaraciją')],
      c: 0,
      why: t('After an accident you must stop, switch on the hazard lights / set up the triangle, help the injured, call an ambulance, report to the police and stay (or return) until they arrive. The declaration is only for accidents without injured people.', 'Įvykus eismo įvykiui reikia sustoti, pažymėti vietą, suteikti pirmąją pagalbą, iškviesti greitąją pagalbą, pranešti policijai ir likti vietoje. Deklaracija pildoma tik tada, kai nėra nukentėjusių žmonių.'),
      ref: 'KET p.219'
    },
    {
      id: 'saf-004', topic: 'safety',
      scene: { type: 'illus', name: 'documents', caption: t('Minor accident, nobody injured', 'Nedidelis įvykis, sužeistųjų nėra') },
      q: t('Nobody was injured and both drivers agree how the accident happened. What may they do without calling the police?', 'Niekas nenukentėjo, abu vairuotojai sutaria dėl įvykio aplinkybių. Ką jie gali daryti nekviesdami policijos?'),
      a: [t('Fill in the accident declaration (draw the scheme, describe it, both sign)', 'Užpildyti eismo įvykio deklaraciją (nubraižyti schemą, aprašyti aplinkybes ir pasirašyti)'), t('Just exchange phone numbers', 'Tik apsikeisti telefonų numeriais'), t('Nothing – without police there is no accident', 'Nieko – be policijos įvykio nėra')],
      c: 0,
      why: t('If nobody was killed or injured and the parties agree, they fill in the accident declaration (eismo įvykio deklaracija): draw the scheme, describe the circumstances and all sign. If they disagree – call the police.', 'Jei niekas nežuvo ir nebuvo sužeistas, o dalyviai sutaria, jie pildo eismo įvykio deklaraciją: nubraižo schemą, aprašo aplinkybes ir pasirašo. Nesutariant – kviečiama policija.'),
      ref: 'KET p.220'
    },
    {
      id: 'saf-005', topic: 'safety',
      scene: { type: 'illus', name: 'alcohol', val: '— ‰', label: t('After the accident', 'Po eismo įvykio') },
      q: t('After an accident you are shaken and someone offers you a drink "to calm down". What is right?', 'Po eismo įvykio esate sukrėstas, kažkas siūlo išgerti „nusiraminti“. Kas teisinga?'),
      a: [t('You may – you are no longer driving', 'Galima – jūs jau nevairuojate'), t('You must not consume alcohol, medicines or drugs until tested (or the test is refused)', 'Draudžiama vartoti alkoholį, vaistus ar narkotines medžiagas, kol nebus patikrintas blaivumas (arba nebus atsisakyta tikrintis)'), t('Only a small amount is allowed', 'Leidžiama tik nedaug')],
      c: 1,
      why: t('Road users involved in an accident must not consume alcohol, medicines, narcotics or other intoxicants until they have been tested for intoxication (or have refused the test).', 'Su eismo įvykiu susiję eismo dalyviai privalo nevartoti alkoholio, vaistų, narkotinių ar kitų svaigiųjų medžiagų, kol nebus patikrintas jų girtumas ar apsvaigimas (arba nebus atsisakyta tikrintis).'),
      ref: 'KET p.221'
    },
    {
      id: 'saf-006', topic: 'safety',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, kind: 'quad', x: 260, y: 232 }, { x: 330, y: 290, color: 'green' }], items: [{ type: 'text', x: 300, y: 330, text: 'Įbrėžimas, savininko nėra / scratch, owner absent', w: 310 }] },
      q: t('While parking your quadricycle you scratched an empty parked car. The owner is not around. What must you do?', 'Statydami keturratį įbrėžėte stovintį automobilį, savininko nėra. Ką privalote daryti?'),
      a: [t('Inform the owner immediately, or the police if that is impossible', 'Nedelsiant pranešti savininkui, o jei to padaryti neįmanoma, – policijai'), t('Leave – the damage is small', 'Išvažiuoti – žala nedidelė'), t('Wait one hour, then leave', 'Palaukti valandą ir išvažiuoti')],
      c: 0,
      why: t('If an accident causes only property damage and the injured party is not at the scene, you must immediately inform them, or the police if that is impossible.', 'Jei padaryta tik turtinė žala ir nukentėjusiojo vietoje nėra, privalu nedelsiant jam pranešti, o jei to padaryti neįmanoma, – policijai.'),
      ref: 'KET p.222'
    },
    {
      id: 'saf-007', topic: 'safety',
      scene: { type: 'illus', name: 'vest' },
      q: t('At night your car stops on an unlit road outside a parking area and you get out. What must you wear?', 'Naktį sustojote neapšviestame kelyje ne stovėjimo vietoje ir išlipate iš automobilio. Ką privalote vilkėti?'),
      a: [t('A bright reflective vest', 'Ryškiaspalvę liemenę su šviesą atspindinčiais elementais'), t('Nothing special', 'Nieko ypatingo'), t('Only a reflector on your arm', 'Tik atšvaitą ant rankos')],
      c: 0,
      why: t('A driver who stops on an unlit road at night or in bad visibility (except in parking places) and gets out must wear a bright vest with reflective elements. Every motor vehicle must carry one.', 'Vairuotojas, sustojęs tamsiuoju paros metu neapšviestame kelyje ar esant blogam matomumui (išskyrus stovėjimo vietas) ir išlipęs, privalo vilkėti ryškiaspalvę liemenę su šviesą atspindinčiais elementais. Ji turi būti kiekvienoje motorinėje transporto priemonėje.'),
      ref: 'KET p.22, p.231'
    },
    {
      id: 'saf-008', topic: 'safety',
      scene: { type: 'illus', name: 'kit', items: ['triangle', 'kit', 'ext', 'vest'] },
      q: t('Which equipment must be in a car taking part in traffic?', 'Kokia įranga privalo būti eisme dalyvaujančiame automobilyje?'),
      a: [t('Warning triangle, fire extinguisher, first-aid kit and reflective vest', 'Avarinio sustojimo ženklas, gesintuvas, pirmosios pagalbos rinkinys ir ryškiaspalvė liemenė su šviesą atspindinčiais elementais'), t('Only a first-aid kit', 'Tik pirmosios pagalbos rinkinys'), t('A spare wheel and a jack only', 'Tik atsarginis ratas ir domkratas')],
      c: 0,
      why: t('Every motor vehicle (except mopeds and motorcycles without a sidecar) must have a warning triangle and as many extinguishers and first-aid kits as the technical requirements say, plus a reflective vest.', 'Motorinėje transporto priemonėje (išskyrus mopedus ir motociklus be priekabos) turi būti avarinio sustojimo ženklas, gesintuvai ir pirmosios pagalbos rinkiniai pagal techninius reikalavimus, taip pat ryškiaspalvė liemenė su šviesą atspindinčiais elementais.'),
      ref: 'KET p.231'
    },
    {
      id: 'saf-009', topic: 'safety',
      scene: { type: 'illus', name: 'belt' },
      q: t('Who must wear a seat belt in a car fitted with belts?', 'Kas privalo segėti saugos diržą automobilyje su įrengtais diržais?'),
      a: [t('Only the driver and front passenger', 'Tik vairuotojas ir priekyje sėdintis keleivis'), t('The driver and all passengers', 'Vairuotojas ir visi keleiviai'), t('Only outside settlements', 'Tik ne gyvenvietėje')],
      c: 1,
      why: t('The driver and all passengers must wear seat belts. The only driver exceptions in settlements are reversing and driving in a car park (and a medical exemption).', 'Vairuotojas ir visi keleiviai privalo segėti saugos diržus. Gyvenvietėje vairuotojui leidžiama nesisegti tik važiuojant atbulomis ar stovėjimo aikštelėse.'),
      ref: 'KET p.196, p.198'
    },
    {
      id: 'saf-010', topic: 'safety',
      scene: { type: 'illus', name: 'childseat', label: t('< 135 cm', '< 135 cm') },
      q: t('Up to what height must a child travel in a car in a child restraint suited to height and weight?', 'Kokio ūgio vaikas automobiliu turi būti vežamas prisegtas jo ūgiui ir masei pritaikyta vaikų prisegimo sistema?'),
      a: [t('Shorter than 120 cm', 'Žemesnis kaip 120 cm'), t('Shorter than 135 cm', 'Žemesnis kaip 135 cm'), t('Shorter than 150 cm', 'Žemesnis kaip 150 cm')],
      c: 1,
      why: t('Children shorter than 135 cm must be carried in a child restraint suited to their height and weight (groups 0, 0+, I, II, III or the manufacturer’s size range).', 'Žemesni kaip 135 cm ūgio vaikai vežami prisegti jų ūgiui ir masei pritaikytomis vaikų prisegimo sistemomis.'),
      ref: 'KET p.199'
    },
    {
      id: 'saf-011', topic: 'safety',
      scene: { type: 'illus', name: 'childseat', rear: true, airbag: 'on' },
      q: t('May a rear-facing child seat be placed on the front passenger seat if the front airbag is switched on?', 'Ar galima atgal atsuktą vaiko kėdutę statyti ant priekinės sėdynės, jei priekinė saugos pagalvė įjungta?'),
      a: [t('Yes, if the seat is fastened well', 'Taip, jei kėdutė gerai pritvirtinta'), t('No – it is forbidden while the airbag is active', 'Ne – draudžiama, kol pagalvė veikia'), t('Yes, for short trips', 'Taip, trumpoms kelionėms')],
      c: 1,
      why: t('A deploying airbag hits a rear-facing seat with huge force. It is forbidden to carry a child in a rear-facing seat on a front seat protected by an active airbag.', 'Išsiskleidusi pagalvė didele jėga smogia į atgal atsuktą kėdutę. Draudžiama tokioje kėdutėje vežti vaiką priekinėje sėdynėje, jei ją saugo veikianti saugos pagalvė.'),
      ref: 'KET p.201'
    },
    {
      id: 'saf-012', topic: 'safety',
      scene: { type: 'road', center: 'solid', town: false, v: [{ id: 'A', you: true, x: 300, y: 232, hazard: true }], items: [{ type: 'text', x: 300, y: 40, text: 'Sugedo / breakdown', w: 140 }] },
      q: t('When must the hazard warning lights be switched on?', 'Kada privaloma įjungti avarinę šviesos signalizaciją?'),
      a: [t('After a forced stop where stopping is forbidden, after an accident, when dazzled or when being towed', 'Priverstinai sustojus ten, kur sustoti draudžiama, įvykus eismo įvykiui, kai vairuotojas akinamas ar transporto priemonė velkama'), t('Whenever you park in town', 'Visada stovint mieste'), t('When driving in rain', 'Važiuojant per lietų')],
      c: 0,
      why: t('Hazard lights are mandatory e.g. after a forced stop where stopping is banned, after an accident, when stopped by an officer, when stopped on an unlit road at night, when towed, when dazzled and to warn of a hazard.', 'Avarinė šviesos signalizacija privalo būti įjungta priverstinai sustojus ten, kur sustoti draudžiama, įvykus eismo įvykiui, tikrinančiam pareigūnui sustabdžius, tamsiuoju paros metu sustojus neapšviestame kelyje, kai transporto priemonė velkama, kai vairuotojas akinamas, taip pat norint įspėti kitus apie kliūtį ar pavojų.'),
      ref: 'KET p.91'
    },
    {
      id: 'saf-013', topic: 'safety',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 300, dir: 'E', signal: 'H' }], items: [{ type: 'text', x: 300, y: 40, text: 'Atbulomis kieme / reversing in a car park', w: 270 }] },
      q: t('In a settlement, when may the driver go without a seat belt?', 'Kada gyvenvietėje vairuotojui leidžiama neužsisegti saugos diržo?'),
      a: [t('When driving slower than 30 km/h', 'Važiuojant lėčiau nei 30 km/h'), t('When reversing or driving in a car park', 'Važiuojant atbulomis arba stovėjimo aikštelėse'), t('On short trips under 1 km', 'Trumpose kelionėse iki 1 km')],
      c: 1,
      why: t('In settlements the driver may be unbelted only while reversing or in parking areas (or with a medical exemption). Speed or trip length gives no exception.', 'Gyvenvietėse vairuotojui leidžiama neužsisegti diržo tik važiuojant atbulomis arba stovėjimo aikštelėse (arba turint specialų medicininį pažymėjimą).'),
      ref: 'KET p.198'
    }
  ]);
})();
