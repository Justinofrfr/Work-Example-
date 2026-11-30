(() => {
  const t = (en, lt) => ({ en, lt });
  KET.addQuestions([
    {
      id: 'saf-001', topic: 'safety',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, x: 450, y: 232 }], items: [{ type: 'triangle', x: 230, y: 232 }, { type: 'dim', x1: 245, x2: 420, y: 300, text: '? m' }, { type: 'text', x: 300, y: 40, text: 'Gyvenvietė / settlement', w: 180 }], hl: ['triangle'], caption: t('Hazard lights do not work', 'Avarinė šviesos signalizacija neveikia') },
      q: t('In a settlement your car broke down where stopping is forbidden, and the hazard lights do not work. How far behind the car must the warning triangle be placed at the least?', 'Gyvenvietėje automobilis sugedo ten, kur sustoti draudžiama, o avarinė šviesos signalizacija neveikia. Kokiu mažiausiu atstumu už automobilio reikia pastatyti avarinio sustojimo ženklą?'),
      a: [t('Not closer than 10 m', 'Ne arčiau kaip 10 m'), t('Not closer than 25 m', 'Ne arčiau kaip 25 m'), t('Not closer than 50 m', 'Ne arčiau kaip 50 m'), t('Not closer than 100 m', 'Ne arčiau kaip 100 m')],
      c: 1,
      why: t('25 m is correct: in settlements the triangle is placed on the same side of the road, facing approaching traffic, not closer than 25 m (p.92). 50 m is the minimum outside settlements. 10 m is too close; 100 m is the visibility distance mentioned in p.92, not the triangle distance.', '25 m – teisinga: gyvenvietėse avarinio sustojimo ženklas statomas toje pačioje važiuojamosios dalies pusėje prieš važiavimo kryptį ne arčiau kaip 25 m (p.92). 50 m – minimumas ne gyvenvietėse. 10 m – per arti; 100 m – p.92 minimas matomumo atstumas, o ne ženklo atstumas.'),
      ref: 'KET p.92'
    },
    {
      id: 'saf-002', topic: 'safety',
      scene: { type: 'road', center: 'broken', town: false, v: [{ id: 'A', you: true, kind: 'quad', x: 440, y: 226, hazard: true }, { x: 510, y: 226, color: 'green', hazard: true }], items: [{ type: 'triangle', x: 150, y: 226 }, { type: 'dim', x1: 165, x2: 450, y: 300, text: '? m' }], hl: ['triangle'] },
      q: t('Outside a settlement your quadricycle was involved in a minor accident. Which statements about marking the scene are correct?', 'Ne gyvenvietėje jūsų keturratis pateko į nedidelį eismo įvykį. Kurie teiginiai apie įvykio vietos žymėjimą teisingi?'),
      a: [
        t('Hazard warning lights must be switched on', 'Privaloma įjungti avarinę šviesos signalizaciją'),
        t('If they fail, a triangle goes not closer than 50 m', 'Jai neveikiant, ženklas statomas ne arčiau kaip 50 m atstumu'),
        t('If they fail, a triangle goes at least 25 m away', 'Jai neveikiant, ženklas statomas ne arčiau kaip 25 m'),
        t('A quadricycle driver need not use a triangle', 'Keturračio vairuotojui ženklo statyti nereikia')
      ],
      c: [0, 1],
      why: t('Correct: after an accident hazard lights must be on (p.91.2); if they are missing or broken, a triangle is placed not closer than 50 m outside settlements (p.92). Wrong: 25 m is the settlement distance. Wrong: p.92 exempts only mopeds and motorcycles without a sidecar – quadricycle drivers must use the triangle too.', 'Teisinga: įvykus eismo įvykiui privaloma įjungti avarinę šviesos signalizaciją (p.91.2); jei jos nėra ar ji sugedusi, ne gyvenvietėje ženklas statomas ne arčiau kaip 50 m (p.92). Neteisinga: 25 m – atstumas gyvenvietėje. Neteisinga: p.92 išimtis taikoma tik mopedams ir motociklams be priekabos – keturračio vairuotojas ženklą statyti privalo.'),
      ref: 'KET p.91.2, p.92, p.219.1'
    },
    {
      id: 'saf-003', topic: 'safety',
      scene: { type: 'illus', name: 'accident', caption: t('A person is injured', 'Sužeistas žmogus') },
      q: t('You were involved in an accident in which a person was injured. What must you do?', 'Patekote į eismo įvykį, kuriame sužeistas žmogus. Ką privalote daryti?'),
      a: [
        t('Stop at once and mark the scene of the accident', 'Nedelsiant sustoti ir pažymėti eismo įvykio vietą'),
        t('Arrange first aid and call an ambulance', 'Pasirūpinti pirmąja pagalba ir iškviesti greitąją'),
        t('Inform the police and stay or come back to wait', 'Pranešti policijai ir likti ar sugrįžti jos laukti'),
        t('Fill in the declaration and then leave the scene', 'Užpildyti deklaraciją ir tada išvažiuoti iš įvykio vietos')
      ],
      c: [0, 1, 2],
      why: t('Correct: you must stop immediately and mark the scene (p.219.1), make sure first aid is given and call an ambulance (p.219.5), report to the police and stay or return to wait for them (p.219.4). Wrong: the accident declaration is only for accidents where nobody was killed or injured (p.220).', 'Teisinga: privalote nedelsdami sustoti ir pažymėti įvykio vietą (p.219.1), imtis priemonių pirmajai pagalbai suteikti ir iškviesti greitąją medicinos pagalbą (p.219.5), pranešti policijai ir likti vietoje ar sugrįžti jos laukti (p.219.4). Neteisinga: eismo įvykio deklaracija pildoma tik kai niekas nežuvo ir nebuvo sužeistas (p.220).'),
      ref: 'KET p.219, p.220'
    },
    {
      id: 'saf-004', topic: 'safety',
      scene: { type: 'illus', name: 'documents', caption: t('Minor accident, nobody injured', 'Nedidelis įvykis, sužeistųjų nėra') },
      q: t('Nobody was injured in an accident and the police were not called. Which statements are correct?', 'Per eismo įvykį niekas nenukentėjo, policija nekviesta. Kurie teiginiai teisingi?'),
      a: [
        t('If both agree, they draw and sign a declaration', 'Jei sutaria, nubraižo schemą deklaracijoje ir pasirašo'),
        t('Without a form, a clean sheet of paper can be used', 'Neturint blanko, galima naudoti švarų popieriaus lapą'),
        t('If they disagree, each writes his own declaration form', 'Jei nesutaria, kiekvienas pildo atskirą savo deklaraciją'),
        t('If they agree, they may just swap phone numbers', 'Jei sutaria, užtenka apsikeisti telefonų numeriais')
      ],
      c: [0, 1],
      why: t('Correct: when the parties agree, they draw the scheme in the declaration, describe the circumstances and all sign; if nobody has the form, a clean sheet of paper may be used (p.220). Wrong: if they disagree, they must call the police (p.220). Wrong: swapping phone numbers does not fulfil the p.220 duty.', 'Teisinga: sutardami dalyviai deklaracijoje nubraižo schemą, aprašo aplinkybes ir visi pasirašo; jei deklaracijos niekas neturi, galima naudoti švarų popieriaus lapą (p.220). Neteisinga: nesutardami jie kviečia policiją (p.220). Neteisinga: apsikeitimas telefonų numeriais p.220 pareigos neatitinka.'),
      ref: 'KET p.220'
    },
    {
      id: 'saf-005', topic: 'safety',
      scene: { type: 'illus', name: 'alcohol', val: '— ‰', label: t('After the accident', 'Po eismo įvykio') },
      q: t('After an accident you are shaken and someone offers you a drink “to calm down”. What is correct?', 'Po eismo įvykio esate sukrėstas, kažkas siūlo išgerti „nusiraminti“. Kas teisinga?'),
      a: [
        t('You may drink, as you are not driving any more', 'Gerti galima, nes daugiau nebevairuojate'),
        t('Not until you are tested or have refused the test', 'Negalima, kol nepatikrintas blaivumas ar neatsisakyta'),
        t('You may drink if the police are not called', 'Gerti galima, jei policija nekviečiama'),
        t('You may drink if the other driver agrees', 'Gerti galima, jei kitas vairuotojas sutinka')
      ],
      c: 1,
      why: t('Correct: road users involved in an accident must not consume alcohol, medicines, drugs or other intoxicants until they are tested for intoxication or refuse the test (p.221). The other options invent conditions – stopping driving, police not called or the other driver’s consent do not lift this duty.', 'Teisinga: su eismo įvykiu susiję eismo dalyviai privalo nevartoti alkoholio, vaistų, narkotinių ar kitų svaigiųjų medžiagų, kol bus patikrintas jų neblaivumas ar apsvaigimas arba bus atsisakyta tai atlikti (p.221). Kiti variantai išgalvoja sąlygas – nei baigtas vairavimas, nei nekviesta policija, nei kito vairuotojo sutikimas šios pareigos nepanaikina.'),
      ref: 'KET p.221'
    },
    {
      id: 'saf-006', topic: 'safety',
      scene: { type: 'road', center: 'broken', v: [{ id: 'A', you: true, kind: 'quad', x: 260, y: 232 }, { x: 330, y: 290, color: 'green' }], items: [{ type: 'text', x: 300, y: 330, text: 'Įbrėžimas, savininko nėra / scratch, owner absent', w: 310 }] },
      q: t('While parking your quadricycle you scratched an empty parked car. The owner is not around. What must you do?', 'Statydami keturratį įbrėžėte stovintį automobilį, savininko nėra. Ką privalote daryti?'),
      a: [
        t('Inform the owner at once, or the police if impossible', 'Nedelsiant pranešti savininkui, o negalint – policijai'),
        t('Leave a note on the windscreen and drive away', 'Palikti raštelį už stiklo ir išvažiuoti'),
        t('Wait one hour, and leave if no one turns up', 'Palaukti valandą ir, niekam neatėjus, išvažiuoti'),
        t('Report it to your insurer within a week', 'Per savaitę apie tai pranešti savo draudikui')
      ],
      c: 0,
      why: t('Correct: if only property was damaged and the injured party is not at the scene, you must immediately inform him, or the police if that is impossible (p.222). A note, an hour’s wait or a later report to the insurer do not meet this duty.', 'Teisinga: jei padaryta tik turtinė žala ir nukentėjusiojo vietoje nėra, privalu nedelsiant jam pranešti, o jei tai neįmanoma, – policijai (p.222). Raštelis, valandos laukimas ar vėlesnis pranešimas draudikui šios pareigos neatitinka.'),
      ref: 'KET p.222'
    },
    {
      id: 'saf-007', topic: 'safety',
      scene: { type: 'illus', name: 'vest' },
      q: t('In which situations must a car driver who gets out wear a high-visibility vest with reflective elements?', 'Kuriais atvejais iš automobilio išlipęs vairuotojas privalo vilkėti ryškiaspalvę liemenę su šviesą atspindinčiais elementais?'),
      a: [
        t('Stopped at night on an unlit road outside a car park', 'Sustojęs naktį neapšviestame kelyje ne stovėjimo vietoje'),
        t('Stopped in thick fog on the shoulder of a road', 'Sustojęs tirštame rūke kelio kelkraštyje'),
        t('Stopped at night in a marked car park next to that road', 'Sustojęs naktį pažymėtoje stovėjimo aikštelėje prie to kelio'),
        t('Stopped in daylight on a lit street to buy bread', 'Sustojęs dieną apšviestoje gatvėje nusipirkti duonos')
      ],
      c: [0, 1],
      why: t('Correct: the vest is required when the driver gets out after stopping in the dark on an unlit road or in bad visibility, except in places meant for parking (p.22). Wrong: a marked car park is exactly that exception. Wrong: in daylight with good visibility the rule does not apply. Every motor vehicle must carry a vest (p.231).', 'Teisinga: liemenę privaloma vilkėti išlipus sustojus tamsiuoju paros metu neapšviestame kelyje arba esant blogam matomumui, išskyrus stovėti skirtas vietas (p.22). Neteisinga: pažymėta stovėjimo aikštelė – būtent ta išimtis. Neteisinga: dieną, esant geram matomumui, reikalavimas netaikomas. Liemenė turi būti kiekvienoje motorinėje transporto priemonėje (p.231).'),
      ref: 'KET p.22, p.231'
    },
    {
      id: 'saf-008', topic: 'safety',
      scene: { type: 'illus', name: 'kit', items: ['triangle', 'kit', 'ext', 'vest'] },
      q: t('Which equipment must a car taking part in traffic carry?', 'Kokia įranga privalo būti eisme dalyvaujančiame automobilyje?'),
      a: [
        t('A red reflective warning triangle', 'Avarinio sustojimo ženklas (trikampis)'),
        t('A high-visibility reflective vest', 'Ryškiaspalvė liemenė su atšvaitais'),
        t('Fire extinguisher and first-aid kit', 'Gesintuvas ir pirmosios pagalbos rinkinys'),
        t('A spare wheel and a wheel jack with tools', 'Atsarginis ratas ir automobilio kėliklis su įrankiais')
      ],
      c: [0, 1, 2],
      why: t('Correct: a motor vehicle (except mopeds and motorcycles without a sidecar) must have a warning triangle, as many fire extinguishers and first-aid kits as the technical requirements set, and a high-visibility vest with reflective elements (p.231). Wrong: KET does not require a spare wheel or jack.', 'Teisinga: motorinėje transporto priemonėje (išskyrus mopedus ir motociklus be priekabos) turi būti avarinio sustojimo ženklas, tiek gesintuvų ir pirmosios pagalbos rinkinių, kiek nustato techniniai reikalavimai, ir ryškiaspalvė liemenė su šviesą atspindinčiais elementais (p.231). Neteisinga: KET nereikalauja atsarginio rato ar kėliklio.'),
      ref: 'KET p.15, p.231'
    },
    {
      id: 'saf-009', topic: 'safety',
      scene: { type: 'illus', name: 'belt' },
      q: t('Which statements about seat belts are correct?', 'Kurie teiginiai apie saugos diržus teisingi?'),
      a: [
        t('The driver and all passengers must wear them', 'Juos privalo segėti vairuotojas ir visi keleiviai'),
        t('They go over the shoulder and waist (or as designed)', 'Segami per petį ir juosmenį (arba kaip numatė gamintojas)'),
        t('Rear passengers need not wear them in town', 'Galiniams keleiviams gyvenvietėje jų segėti nereikia'),
        t('They need not be worn below 30 km/h in town', 'Gyvenvietėje lėčiau kaip 30 km/h jų segėti nereikia')
      ],
      c: [0, 1],
      why: t('Correct: in a vehicle fitted with belts the driver and passengers must wear them (p.196), over the shoulder and waist or as the manufacturer intended (p.197). Wrong: there is no exemption for rear passengers in town. Wrong: speed is not an exemption – only the driver may be unbelted when reversing or in car parks in settlements (p.198), or with a medical certificate (p.205).', 'Teisinga: transporto priemonėje su įrengtais diržais juos privalo segėti vairuotojas ir keleiviai (p.196), juosiant per petį ir juosmenį arba kaip numatė gamintojas (p.197). Neteisinga: galiniams keleiviams gyvenvietėje išimties nėra. Neteisinga: greitis – ne išimtis; tik vairuotojas gyvenvietėse gali nesisegti važiuodamas atbulomis ar stovėjimo aikštelėse (p.198), arba turėdamas medicininį pažymėjimą (p.205).'),
      ref: 'KET p.196–198, p.205'
    },
    {
      id: 'saf-010', topic: 'safety',
      scene: { type: 'illus', name: 'childseat', label: t('? cm', '? cm') },
      explainScene: { type: 'illus', name: 'childseat', label: t('< 135 cm', '< 135 cm') },
      q: t('Children below what height must travel in a car in a child restraint suited to their height and weight?', 'Žemesni kaip kokio ūgio vaikai automobiliu vežami prisegti jų ūgiui ir masei pritaikyta vaikų prisegimo sistema?'),
      a: [t('Below 120 cm', 'Žemesni kaip 120 cm'), t('Below 135 cm', 'Žemesni kaip 135 cm'), t('Below 140 cm', 'Žemesni kaip 140 cm'), t('Below 150 cm', 'Žemesni kaip 150 cm')],
      c: 1,
      why: t('135 cm is correct (p.199): such children travel in a restraint matching the manufacturer’s size range and maximum weight, or groups 0, 0+, I, II, III. 120, 140 and 150 cm are not KET values.', '135 cm – teisinga (p.199): tokie vaikai vežami prisegti sistema pagal gamintojo nurodytą dydžio intervalą ir didžiausią masę arba pagal 0, 0+, I, II, III grupes. 120, 140 ir 150 cm – ne KET reikšmės.'),
      ref: 'KET p.199'
    },
    {
      id: 'saf-011', topic: 'safety',
      scene: { type: 'illus', name: 'childseat', rear: true, airbag: 'on' },
      q: t('Which statements about a rear-facing child seat are correct?', 'Kurie teiginiai apie atgal atsuktą vaiko kėdutę teisingi?'),
      a: [
        t('Not allowed in front if the front airbag is active', 'Draudžiama priekyje, jei veikia priekinė saugos pagalvė'),
        t('Allowed in front once that airbag is switched off', 'Leidžiama priekyje, kai ta saugos pagalvė išjungta'),
        t('Allowed in front with an active airbag on short trips', 'Leidžiama priekyje su veikiančia pagalve trumpai kelionei'),
        t('Recommended to swap to forward-facing as early as possible', 'Rekomenduojama kuo anksčiau pakeisti į atsuktą į priekį')
      ],
      c: [0, 1],
      why: t('Correct: a child may not be carried in a rear-facing seat on a front seat protected by an airbag; this does not apply if the airbag is deactivated (p.201). Wrong: trip length gives no exception. Wrong: KET recommends the opposite – keep the child rear-facing as long as possible, as the seat maker allows (p.201).', 'Teisinga: draudžiama vežti vaiką atgal atsuktoje kėdutėje ant priekinės sėdynės, jei ją saugo saugos pagalvė; draudimas netaikomas, jei pagalvė išjungta (p.201). Neteisinga: kelionės trukmė išimties nesuteikia. Neteisinga: KET rekomenduoja priešingai – atgal atsuktoje kėdutėje vežti kuo ilgiau, kaip nurodo gamintojas (p.201).'),
      ref: 'KET p.201'
    },
    {
      id: 'saf-012', topic: 'safety',
      scene: { type: 'illus', name: 'dash', lamp: 'hazard' },
      q: t('When must the hazard warning lights be switched on?', 'Kada privaloma įjungti avarinę šviesos signalizaciją?'),
      a: [
        t('When your vehicle is being towed', 'Kai jūsų transporto priemonė velkama'),
        t('When you are dazzled by headlights', 'Kai jus akina kitos transporto priemonės žibintai'),
        t('When stopped by an officer checking vehicles', 'Kai sustabdo tikrinantis pareigūnas'),
        t('When parked legally on a lit street at night', 'Kai naktį teisėtai stovite apšviestoje gatvėje')
      ],
      c: [0, 1, 2],
      why: t('Correct: hazard lights must be on when the vehicle is towed (p.91.5), when the driver is dazzled (p.91.6) and when stopped by an officer (p.91.3). Wrong: p.91.4 requires them when stopped on unlit roads in the dark – not when legally parked on a lit street.', 'Teisinga: avarinė šviesos signalizacija privalo būti įjungta, kai transporto priemonė velkama (p.91.5), kai vairuotojas akinamas (p.91.6) ir kai sustabdo tikrinantis pareigūnas (p.91.3). Neteisinga: p.91.4 to reikalauja sustojus neapšviestuose ruožuose tamsiuoju paros metu, o ne teisėtai stovint apšviestoje gatvėje.'),
      ref: 'KET p.91'
    },
    {
      id: 'saf-013', topic: 'safety',
      scene: { type: 'road', center: 'none', edge: false, items: [{ type: 'sign', x: 90, s: ['parking'] }, { type: 'text', x: 300, y: 40, text: 'Gyvenvietė / settlement', w: 180 }], v: [{ id: 'A', you: true, x: 300, dir: 'E', signal: 'H' }] },
      q: t('In a settlement, when may the driver go without a seat belt (no medical certificate)?', 'Kada gyvenvietėje vairuotojui (neturinčiam medicininio pažymėjimo) leidžiama neužsisegti saugos diržo?'),
      a: [
        t('While reversing out of a parking space', 'Važiuojant atbulomis iš stovėjimo vietos'),
        t('While driving around inside a car park', 'Važiuojant stovėjimo aikštelės teritorijoje'),
        t('While driving slower than 30 km/h on a street', 'Važiuojant gatve lėčiau kaip 30 km/h greičiu'),
        t('While on a short trip of under one kilometre', 'Važiuojant trumpą, iki vieno kilometro, atstumą')
      ],
      c: [0, 1],
      why: t('Correct: in settlements the driver may be unbelted while reversing or in car parks (p.198). Wrong: low speed and short distance are not exemptions; the only other exemption is a medical certificate (p.205).', 'Teisinga: gyvenvietėse vairuotojui leidžiama nesisegti diržo važiuojant atbulomis arba stovėjimo aikštelėse (p.198). Neteisinga: mažas greitis ar trumpas atstumas – ne išimtys; kita išimtis – tik medicininis pažymėjimas (p.205).'),
      ref: 'KET p.198, p.205'
    },
    {
      id: 'saf-101', topic: 'safety',
      scene: { type: 'view', center: 'broken', signs: [{ s: ['w_curveR'], side: 'right', t: 0.3 }], objects: [{ t: 0.55, color: 'grey', hazard: true }], caption: t('Outside a settlement · just after a bend', 'Ne gyvenvietė · iškart už posūkio') },
      q: t('Outside a settlement your car stops after a bend where others would see it from less than 100 m. It is daytime and the hazard lights work. What must you do?', 'Ne gyvenvietėje automobilis priverstinai sustojo už posūkio, kur kiti jį pamatytų likus mažiau kaip 100 m. Diena, avarinė signalizacija veikia. Ką privalote daryti?'),
      a: [
        t('Switch on the hazard warning lights', 'Įjungti avarinę šviesos signalizaciją'),
        t('Set the triangle not closer than 50 m away', 'Pastatyti ženklą ne arčiau kaip 50 m atstumu'),
        t('Set the triangle not closer than 25 m', 'Pastatyti ženklą ne arčiau kaip 25 m'),
        t('Rely on the hazard lights, no triangle', 'Pasikliauti avarine, ženklo nestatyti')
      ],
      c: [0, 1],
      why: t('Correct: hazard lights are needed to warn of the hazard (p.91.7); and when others would see the stopped vehicle from less than 100 m, the triangle must be placed even if the hazard lights work – outside settlements not closer than 50 m (p.92). Wrong: 25 m is the settlement distance. Wrong: working hazard lights do not replace the triangle in this case.', 'Teisinga: avarinę šviesos signalizaciją reikia įjungti įspėjant apie kliūtį (p.91.7); o kai sustojusią transporto priemonę kiti pamatytų likus mažiau kaip 100 m, ženklą statyti privaloma net ir veikiant avarinei signalizacijai – ne gyvenvietėje ne arčiau kaip 50 m (p.92). Neteisinga: 25 m – gyvenvietės atstumas. Neteisinga: veikianti avarinė signalizacija šiuo atveju ženklo nepakeičia.'),
      ref: 'KET p.91.7, p.92'
    },
    {
      id: 'saf-102', topic: 'safety',
      scene: { type: 'illus', name: 'childseat', label: t('14 kg', '14 kg') },
      q: t('A child weighs 14 kg. Which child restraint group in KET covers this weight?', 'Vaikas sveria 14 kg. Kuri KET nurodyta vaikų prisegimo sistemų grupė apima šią masę?'),
      a: [t('Group 0+', '0+ grupė'), t('Group I', 'I grupė'), t('Group II', 'II grupė'), t('Group III', 'III grupė')],
      c: 1,
      why: t('Group I (9–18 kg) is correct (p.199.3). Group 0+ is for children under 13 kg, group II for 15–25 kg, group III for 22–36 kg (p.199.2, 199.4, 199.5).', 'I grupė (nuo 9 iki 18 kg) – teisinga (p.199.3). 0+ grupė skirta vaikams, sveriantiems mažiau kaip 13 kg, II grupė – 15–25 kg, III grupė – 22–36 kg (p.199.2, 199.4, 199.5).'),
      ref: 'KET p.199'
    },
    {
      id: 'saf-103', topic: 'safety',
      scene: { type: 'rail', center: 'broken', items: [{ type: 'rail', x: 330, lights: 'flash' }], v: [{ id: 'A', you: true, x: 330, y: 240, hazard: true }] },
      q: t('Your car has stalled on a level crossing and will not start. What must you do?', 'Jūsų automobilis užgeso geležinkelio pervažoje ir neužsiveda. Ką privalote daryti?'),
      a: [
        t('Get the passengers out immediately', 'Nedelsiant išlaipinti keleivius'),
        t('Try every way to move the car off', 'Imtis visų veiksmų automobiliui patraukti'),
        t('If that fails, signal the train driver', 'Nepavykus – duoti signalus mašinistui'),
        t('Keep everyone inside with belts fastened', 'Likti viduje su prisegtais saugos diržais')
      ],
      c: [0, 1, 2],
      why: t('Correct: after a forced stop on a level crossing the driver must immediately get passengers out, try to move the vehicle off, and if that fails, signal the approaching train driver – a stop signal is a circular arm movement with a bright object by day, a torch or lamp at night (p.171). Wrong: staying inside is the most dangerous choice.', 'Teisinga: priverstinai sustojus pervažoje vairuotojas privalo nedelsdamas išlaipinti keleivius, imtis visų veiksmų transporto priemonei patraukti, o nepavykus – duoti signalus artėjančio traukinio mašinistui; stabdymo signalas – rankos sukimas ratu dieną su ryškiaspalviu daiktu, tamsiuoju paros metu – su fakelu ar žibintu (p.171). Neteisinga: likti viduje – pavojingiausias pasirinkimas.'),
      ref: 'KET p.171'
    },
    {
      id: 'saf-104', topic: 'safety',
      scene: { type: 'illus', name: 'accident', caption: t('Accident · nobody injured', 'Eismo įvykis · nukentėjusių nėra') },
      q: t('You had an accident in which nobody was hurt. Which duties do you have?', 'Patekote į eismo įvykį, kuriame niekas nenukentėjo. Kokias pareigas turite?'),
      a: [
        t('Stop and mark the scene with hazard lights', 'Sustoti ir pažymėti vietą avarine signalizacija'),
        t('On request show ID or licence and insurer data', 'Paprašius pateikti dokumentą ir draudiko duomenis'),
        t('Not drink alcohol until tested or refusing a test', 'Nevartoti alkoholio, kol nepatikrintas ar neatsisakė tikrintis'),
        t('Drive on if the damage is small, settle it later', 'Važiuoti toliau, jei žala maža, ir susitarti vėliau')
      ],
      c: [0, 1, 2],
      why: t('Correct: stop at once and mark the scene (p.219.1, p.91.2), show a valid ID document or licence and the data needed to identify your insurer if other parties ask (p.219.3), and consume no alcohol until tested or a test is refused (p.221). Wrong: you must stop whatever the damage.', 'Teisinga: nedelsiant sustoti ir pažymėti įvykio vietą (p.219.1, p.91.2), kitiems dalyviams paprašius pateikti asmens tapatybės dokumentą ar vairuotojo pažymėjimą ir informaciją draudimo įmonei nustatyti (p.219.3), nevartoti alkoholio, kol nebus patikrinta ar atsisakyta tikrintis (p.221). Neteisinga: sustoti privaloma nepriklausomai nuo žalos dydžio.'),
      ref: 'KET p.91.2, p.219, p.221'
    },
    {
      id: 'saf-105', topic: 'safety',
      scene: { type: 'road', center: 'broken', town: false, weather: 'night', v: [{ id: 'A', you: true, x: 300, y: 236, hazard: true }, { kind: 'ped', at: [345, 262], color: 'yellow' }], items: [{ type: 'text', x: 300, y: 40, text: 'Neapšviestas kelias / unlit road', w: 220 }] },
      q: t('At night you stop on an unlit stretch of road outside a car park and get out. Which statements are correct?', 'Naktį sustojote neapšviestame kelio ruože ne stovėjimo aikštelėje ir išlipate. Kurie teiginiai teisingi?'),
      a: [
        t('The hazard warning lights must be on', 'Privaloma įjungti avarinę šviesos signalizaciją'),
        t('You must wear a high-visibility reflective vest', 'Privaloma vilkėti ryškiaspalvę liemenę su atšvaitais'),
        t('With parking lights on you may park here long', 'Su gabaritais čia galima ilgai stovėti'),
        t('A vest is needed only if you have a passenger', 'Liemenė privaloma tik vežant keleivį')
      ],
      c: [0, 1],
      why: t('Correct: on unlit roads in the dark you may stop only with hazard lights on (p.91.4, p.143) and, once out of the vehicle, you must wear a vest (p.22). Wrong: on such stretches parking is allowed only in car parks or off the road, parking lights do not change that (p.143). Wrong: the vest duty does not depend on passengers.', 'Teisinga: neapšviestuose ruožuose tamsiuoju paros metu sustoti leidžiama tik įjungus avarinę šviesos signalizaciją (p.91.4, p.143), o išlipus privaloma vilkėti liemenę (p.22). Neteisinga: tokiuose ruožuose stovėti leidžiama tik stovėjimo aikštelėse ar už kelio ribų, gabaritiniai žibintai to nekeičia (p.143). Neteisinga: liemenės reikalavimas nepriklauso nuo keleivių.'),
      ref: 'KET p.22, p.91.4, p.143'
    }
  ]);
})();
