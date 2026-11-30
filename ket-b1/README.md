# KET B1 Trainer

A study website for the Lithuanian driving theory exam (Regitra), category B1 (quadricycles, from age 16).

Open `index.html` in a browser. It needs no build step and no server, and progress is saved in the browser.

## Modes
- **Learning test**: pick topics and a question count. After each answer you see whether it was right, the correct answer, an animated explanation (vehicles drive in the correct order, and the relevant sign or light pulses) and the KET rule point. Skipped questions get an explanation too.
- **Real exam simulation**: follows the Regitra format.
  - 30 questions in 30 minutes; you pass with at least 80 % correct (at most 6 mistakes).
  - You can skip questions and come back to them using the navigator.
  - The exam finishes automatically when time runs out, and unanswered questions count as wrong.
  - At the end you get a PASS/FAIL result, a breakdown by topic, and a full review with explanations, including for blank questions.
- **Mistake bank**: questions you got wrong come back until you answer them right twice in a row.
- **What you need**: a checklist of the exam requirements, sourced from regitra.lt, plus how the exam works and links to official resources.

## Structure
```
index.html
css/style.css
js/config.js            exam/learn settings (question count, time, pass ratio, topic quota)
js/core/loader.js       tiny module system (KET.define / KET.require)
js/core/signs.js        SVG road sign library
js/core/vehicles.js     SVG vehicles (car, B1 quadricycle, bus, emergency, …)
js/core/scene.js        scene renderer (intersections, roundabouts, roads, rail crossings, driver view, lights)
js/core/illus.js        illustrations (breathalyzer, tyres, dashboard lamps, …)
js/core/session.js      exam / learning session logic
js/core/store.js        progress storage (localStorage)
js/app.js               UI
js/data/q-*.js          question bank (EN + LT)
js/data/guide.js        requirements checklist content
```

## Adding questions
Add an entry to any `js/data/q-*.js` file:
```js
{ id: 'pri-099', topic: 'priority', scene: { type: 'x', v: [ { id: 'A', arm: 'S', to: 'L', you: true, n: 2 } ] },
  q: { en: '…', lt: '…' }, a: [ { en: '…', lt: '…' }, … ], c: 0, why: { en: '…', lt: '…' }, ref: 'KET p.157' }
```

## Note on question wording
Regitra's real question bank is not published. All questions here are original and were written from the current KET text (e-seimas, TAIS.203613). They teach the same rules and situations the exam covers, but the wording of the real exam questions will differ. Also practise with Regitra's official free mock exam: https://www.eregitra.lt/public-egzis/
