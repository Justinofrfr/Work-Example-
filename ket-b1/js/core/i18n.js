KET.define('I18n', ['Config'], (Config) => {
  const S = {
    brand: ['KET B1 Trainer', 'KET B1 treniruoklis'],
    tagline: ['Lithuanian theory exam prep · category B1 (from 16)', 'Teorijos egzamino pasiruošimas · B1 kategorija (nuo 16 m.)'],
    navHome: ['Home', 'Pradžia'], navLearn: ['Learn', 'Mokytis'], navExam: ['Exam', 'Egzaminas'], navGuide: ['What you need', 'Ko reikia'], navStats: ['Progress', 'Progresas'],
    learnTitle: ['Learning test', 'Mokomasis testas'],
    learnDesc: ['Instant feedback after every answer with an animated explanation. Pick topics, train weak spots, repeat mistakes.', 'Iškart po kiekvieno atsakymo – animuotas paaiškinimas. Rinkitės temas, treniruokite silpnas vietas, kartokite klaidas.'],
    examTitle: ['Real exam simulation', 'Tikro egzamino simuliacija'],
    examDesc: ['Same format as Regitra: 30 questions, 30 minutes, pass with at least 80% (max 6 mistakes). Results and full review at the end.', 'Toks pat formatas kaip „Regitroje“: 30 klausimų, 30 minučių, išlaikyta surinkus ne mažiau kaip 80 % (iki 6 klaidų). Rezultatas ir peržiūra pabaigoje.'],
    start: ['Start', 'Pradėti'], startExam: ['Start exam', 'Pradėti egzaminą'], startLearn: ['Start learning', 'Pradėti mokytis'],
    topics: ['Topics', 'Temos'], allTopics: ['All topics', 'Visos temos'], questions: ['Questions', 'Klausimai'], count: ['Number of questions', 'Klausimų skaičius'],
    onlyMistakes: ['Only my mistakes', 'Tik mano klaidos'], smart: ['Smart mix (weak spots first)', 'Išmanus derinys (pirmiausia silpnos vietos)'],
    question: ['Question', 'Klausimas'], of: ['of', 'iš'], next: ['Next', 'Toliau'], prev: ['Back', 'Atgal'], skip: ['Skip', 'Praleisti'],
    check: ['Check', 'Tikrinti'], finish: ['Finish exam', 'Baigti egzaminą'], finishLearn: ['Finish', 'Baigti'],
    confirmFinish: ['Finish the exam now?', 'Baigti egzaminą dabar?'], unanswered: ['unanswered', 'neatsakyta'],
    yes: ['Yes, finish', 'Taip, baigti'], no: ['Keep going', 'Tęsti'],
    timeLeft: ['Time left', 'Liko laiko'], timeUp: ['Time is up', 'Laikas baigėsi'],
    correct: ['Correct', 'Teisingai'], wrong: ['Wrong', 'Neteisingai'], blank: ['Not answered', 'Neatsakyta'],
    whyTitle: ['Explanation', 'Paaiškinimas'], yourAnswer: ['Your answer', 'Jūsų atsakymas'], rightAnswer: ['Correct answer', 'Teisingas atsakymas'],
    passed: ['PASSED', 'IŠLAIKYTA'], failed: ['FAILED', 'NEIŠLAIKYTA'],
    passNote: ['You would pass the Regitra theory exam.', 'Šį „Regitros“ teorijos egzaminą išlaikytumėte.'],
    failNote: ['Over 6 mistakes — review the explanations below and try again.', 'Daugiau nei 6 klaidos – peržiūrėkite paaiškinimus ir bandykite dar kartą.'],
    mistakes: ['Mistakes', 'Klaidos'], score: ['Score', 'Rezultatas'], timeUsed: ['Time used', 'Sugaišta laiko'],
    review: ['Review', 'Peržiūra'], fAll: ['All', 'Visi'], fWrong: ['Wrong', 'Klaidingi'], fBlank: ['Blank', 'Neatsakyti'], fRight: ['Correct', 'Teisingi'],
    again: ['Try again', 'Bandyti dar kartą'], home: ['Home', 'Pradžia'],
    statExams: ['Exams taken', 'Laikyta egzaminų'], statPass: ['Pass rate', 'Išlaikymo dalis'], statBest: ['Best score', 'Geriausias'], statSeen: ['Questions seen', 'Matyta klausimų'],
    readiness: ['Exam readiness', 'Pasirengimas egzaminui'],
    readyHint: ['Pass 3 simulations in a row with ≤ 6 mistakes to be exam-ready.', 'Išlaikykite 3 simuliacijas iš eilės (≤ 6 klaidos) – tada esate pasiruošę.'],
    mastery: ['Topic mastery', 'Temų įvaldymas'], recent: ['Recent exams', 'Paskutiniai egzaminai'], none: ['No exams yet', 'Egzaminų dar nėra'],
    mistakeBank: ['Mistake bank', 'Klaidų bankas'], mistakeBankDesc: ['Questions you got wrong come back until you answer them right twice.', 'Klaidingai atsakyti klausimai grįžta, kol du kartus atsakysite teisingai.'],
    practiseMistakes: ['Practise mistakes', 'Kartoti klaidas'], noMistakes: ['No mistakes saved — great!', 'Klaidų nėra – puiku!'],
    reset: ['Reset progress', 'Ištrinti progresą'], resetConfirm: ['Delete all saved progress?', 'Ištrinti visą išsaugotą progresą?'],
    keys: ['Keys: 1–4 answer · ← → move · Enter next', 'Klavišai: 1–4 atsakyti · ← → judėti · Enter toliau'],
    bankSize: ['questions in the bank', 'klausimų banke'],
    disclaimer: ['Original practice questions written from the current Lithuanian Road Traffic Rules (KET). The real Regitra question bank is not public, so the wording of real questions will differ.', 'Originalūs mokomieji klausimai, parengti pagal galiojančias Kelių eismo taisykles (KET). Tikrasis „Regitros“ klausimynas neskelbiamas, todėl tikrų klausimų formuluotės skirsis.'],
    officialMock: ['Also try Regitra’s official free mock exam', 'Išbandykite ir oficialų nemokamą „Regitros“ bandomąjį egzaminą'],
    ref: ['Rule', 'Taisyklė'], replay: ['Replay', 'Kartoti'],
    learnDone: ['Session complete', 'Sesija baigta'],
    pickTopic: ['Select at least one topic', 'Pasirinkite bent vieną temą'],
    askAi: ['Ask the AI tutor to explain or show it', 'Paklauskite AI mokytojo – paaiškins ar parodys'],
    navigator: ['Questions', 'Klausimai'], answered: ['answered', 'atsakyta']
  };

  let lang = Config.defaultLang;

  function t(key) {
    const v = S[key];
    if (!v) return key;
    return lang === 'lt' ? v[1] : v[0];
  }

  function pick(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || '';
  }

  function setLang(l) {
    lang = Config.languages.includes(l) ? l : Config.defaultLang;
    document.documentElement.lang = lang;
  }

  return Object.freeze({ t, pick, setLang, get lang() { return lang; } });
});
