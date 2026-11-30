KET.define('Config', [], () => Object.freeze({
  appName: 'KET B1',
  storageKey: 'ketb1.v1',
  defaultLang: 'en',
  languages: ['en', 'lt'],

  exam: Object.freeze({
    questionCount: 30,
    secondsPerQuestion: 60,
    passRatio: 0.8,
    allowSkip: true,
    showResultImmediately: true,
    topicQuota: Object.freeze({
      priority: 6,
      signs: 6,
      lights: 2,
      markings: 2,
      rules: 5,
      speed: 2,
      stopping: 2,
      risk: 3,
      safety: 1,
      vehicle: 1
    })
  }),

  learn: Object.freeze({
    defaultCount: 20,
    countOptions: Object.freeze([10, 20, 30, 50]),
    autoAdvanceMs: 0,
    mistakeWeight: 4
  }),

  readiness: Object.freeze({
    recentExams: 5,
    readyPassStreak: 3
  }),

  tutor: Object.freeze({
    endpoint: '/api/tutor',
    maxRounds: 4,
    maxTurns: 20
  }),

  scene: Object.freeze({
    playExplainAnimation: true,
    loopSeconds: 7
  }),

  topics: Object.freeze([
    { id: 'priority', icon: '⇄', en: 'Priority & intersections', lt: 'Pirmenybė ir sankryžos' },
    { id: 'signs', icon: '⚠', en: 'Road signs', lt: 'Kelio ženklai' },
    { id: 'lights', icon: '🚦', en: 'Traffic lights & controller', lt: 'Šviesoforai ir reguliuotojas' },
    { id: 'markings', icon: '═', en: 'Road markings', lt: 'Kelio ženklinimas' },
    { id: 'rules', icon: '⛐', en: 'Driving rules & manoeuvres', lt: 'Važiavimo taisyklės ir manevrai' },
    { id: 'speed', icon: '⏱', en: 'Speed & distance', lt: 'Greitis ir atstumas' },
    { id: 'stopping', icon: 'P', en: 'Stopping & parking', lt: 'Sustojimas ir stovėjimas' },
    { id: 'risk', icon: '⚡', en: 'Hazards & risk awareness', lt: 'Pavojai ir rizikos suvokimas' },
    { id: 'safety', icon: '✚', en: 'Safety, accidents & first aid', lt: 'Sauga, eismo įvykiai' },
    { id: 'vehicle', icon: '⚙', en: 'Vehicle, documents & law', lt: 'Transporto priemonė ir dokumentai' }
  ])
}));
