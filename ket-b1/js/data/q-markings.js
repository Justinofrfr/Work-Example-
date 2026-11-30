KET.addQuestions([
  {
    "id": "mrk-001",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "solid",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "ov",
          "you": true
        },
        {
          "id": "B",
          "x": 270,
          "kind": "truck",
          "color": "grey"
        }
      ]
    },
    "explainScene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "solid",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "S",
          "you": true,
          "n": 1
        },
        {
          "id": "B",
          "x": 270,
          "kind": "truck",
          "color": "grey",
          "to": "S",
          "n": 1
        }
      ]
    },
    "q": {
      "en": "The centre line is a single solid line. May you overtake the lorry?",
      "lt": "Ašinė linija – vienguba ištisinė. Ar galite lenkti sunkvežimį?"
    },
    "a": [
      {
        "en": "No, line 1.1 must not be crossed to drive in the oncoming lane",
        "lt": "Ne, 1.1 linijos kirsti ir važiuoti priešpriešinio eismo juosta negalima"
      },
      {
        "en": "Yes, if the oncoming lane is clear",
        "lt": "Taip, jei priešpriešinė juosta laisva"
      },
      {
        "en": "Yes, if the lorry is slower than 60 km/h",
        "lt": "Taip, jei sunkvežimis važiuoja lėčiau nei 60 km/h"
      }
    ],
    "c": 0,
    "why": {
      "en": "The narrow solid line 1.1 separates opposite flows and forbids driving in the oncoming lane on that section. Overtaking is forbidden where markings 1.1, 1.3, 1.4, 1.10 (from the solid side) or 1.15 separate the directions (p.140).",
      "lt": "Siaura ištisinė linija 1.1 skiria priešingų krypčių srautus ir draudžia tame ruože važiuoti priešpriešinio eismo juosta. Lenkti draudžiama, kai priešingų krypčių srautus skiria 1.1, 1.3, 1.4, 1.10 (iš ištisinės linijos pusės) ar 1.15 ženklinimas (140.7 p.)."
    },
    "ref": "KET p.140; Annex 3, marking 1.1"
  },
  {
    "id": "mrk-002",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "ov",
          "you": true
        },
        {
          "id": "B",
          "x": 270,
          "kind": "truck",
          "color": "grey"
        }
      ]
    },
    "explainScene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "ov",
          "you": true,
          "n": 1
        },
        {
          "id": "B",
          "x": 270,
          "kind": "truck",
          "color": "grey",
          "to": "S",
          "n": 1
        }
      ]
    },
    "q": {
      "en": "The centre line is broken with short dashes and the oncoming lane is clear and visible. May you overtake?",
      "lt": "Ašinė linija brūkšninė (trumpi brūkšniai), priešpriešinė juosta laisva ir gerai matoma. Ar galite lenkti?"
    },
    "a": [
      {
        "en": "No, overtaking a lorry is forbidden outside settlements",
        "lt": "Ne, ne gyvenvietėje lenkti sunkvežimių draudžiama"
      },
      {
        "en": "Yes, line 1.5 may be crossed from both sides",
        "lt": "Taip, 1.5 liniją leidžiama kirsti iš abiejų pusių"
      },
      {
        "en": "Only with the horn sounded continuously",
        "lt": "Tik nuolat duodant garso signalą"
      }
    ],
    "c": 1,
    "why": {
      "en": "Broken line 1.5 (dashes three times shorter than gaps) may be crossed from both sides. Before overtaking, still check that nobody behind has started to overtake you, the vehicle ahead is not signalling left, and you can return safely (p.136).",
      "lt": "Brūkšninę liniją 1.5 (brūkšniai tris kartus trumpesni už tarpus) leidžiama kirsti iš abiejų pusių. Prieš lenkdami vis tiek įsitikinkite, kad jūsų niekas nepradėjo lenkti, priekyje važiuojantis nerodo posūkio į kairę signalo ir galėsite saugiai grįžti (136 p.)."
    },
    "ref": "KET p.136; Annex 3, marking 1.5"
  },
  {
    "id": "mrk-003",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "double",
      "items": [
        {
          "type": "side",
          "x": 360,
          "y": 104,
          "w": 70,
          "h": 52,
          "fill": "#4a4f57"
        },
        {
          "type": "text",
          "x": 395,
          "y": 90,
          "text": "Kiemas / Yard",
          "w": 110
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "turnL",
          "turnX": 380,
          "you": true,
          "signal": "L"
        }
      ]
    },
    "q": {
      "en": "May you cross the double solid line to turn left into the yard?",
      "lt": "Ar galite kirsti dvigubą ištisinę liniją, kad įsuktumėte į kiemą kairėje?"
    },
    "a": [
      {
        "en": "Yes, if you give way to oncoming traffic",
        "lt": "Taip, jei praleisite priešpriešinį transportą"
      },
      {
        "en": "Yes, but only in a settlement",
        "lt": "Taip, bet tik gyvenvietėje"
      },
      {
        "en": "No, line 1.3 must not be crossed",
        "lt": "Ne, 1.3 linijos kirsti draudžiama"
      }
    ],
    "c": 2,
    "why": {
      "en": "Double solid line 1.3 separates opposite flows and may not be crossed at all, not even to turn into a yard. Drive on and turn around where it is allowed.",
      "lt": "Dviguba ištisinė linija 1.3 skiria priešingų krypčių srautus ir jos kirsti negalima – net ir įsukant į kiemą. Važiuokite toliau ir apsisukite ten, kur leidžiama."
    },
    "ref": "KET Annex 3, marking 1.3"
  },
  {
    "id": "mrk-004",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "combo",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "ov",
          "you": true
        },
        {
          "id": "B",
          "x": 270,
          "kind": "truck",
          "color": "grey"
        }
      ]
    },
    "explainScene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "combo",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "ov",
          "you": true,
          "n": 1
        },
        {
          "id": "B",
          "x": 270,
          "kind": "truck",
          "color": "grey",
          "to": "S",
          "n": 1
        }
      ]
    },
    "q": {
      "en": "On your side the line is broken, on the oncoming side it is solid. May you overtake?",
      "lt": "Jūsų pusėje linija brūkšninė, priešpriešinėje – ištisinė. Ar galite lenkti?"
    },
    "a": [
      {
        "en": "Yes, line 1.10 may be crossed from the broken side if it is safe",
        "lt": "Taip, 1.10 liniją leidžiama kirsti iš brūkšninės pusės, jei saugu"
      },
      {
        "en": "No, any solid line forbids overtaking",
        "lt": "Ne, bet kokia ištisinė linija draudžia lenkti"
      },
      {
        "en": "Only vehicles on the solid side may cross",
        "lt": "Kirsti gali tik iš ištisinės pusės važiuojantieji"
      }
    ],
    "c": 0,
    "why": {
      "en": "Combined line 1.10 (solid next to broken) may be crossed from the broken side; from the solid side only to finish overtaking or passing an obstacle. The broken line is next to your lane, so you may overtake when it is safe. Oncoming drivers on the solid side may not cross it to start overtaking.",
      "lt": "Dvigubą liniją 1.10 (ištisinė šalia brūkšninės) leidžiama kirsti iš brūkšninės pusės, o iš ištisinės – tik baigiant lenkti arba apvažiuoti. Brūkšninė yra jūsų juostos pusėje, todėl, jei saugu, lenkti galite. Priešpriešiais važiuojantieji iš ištisinės pusės jos kirsti, kad pradėtų lenkti, negali."
    },
    "ref": "KET p.140.7; Annex 3, marking 1.10"
  },
  {
    "id": "mrk-005",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "combo2",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "ov",
          "you": true
        },
        {
          "id": "B",
          "x": 270,
          "kind": "truck",
          "color": "grey"
        }
      ]
    },
    "explainScene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "combo2",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 150,
          "to": "S",
          "you": true,
          "n": 1
        },
        {
          "id": "B",
          "x": 270,
          "kind": "truck",
          "color": "grey",
          "to": "S",
          "n": 1
        }
      ]
    },
    "q": {
      "en": "On your side the line is solid, on the oncoming side it is broken. May you overtake?",
      "lt": "Jūsų pusėje linija ištisinė, priešpriešinėje – brūkšninė. Ar galite lenkti?"
    },
    "a": [
      {
        "en": "Yes, the broken part allows it for everyone",
        "lt": "Taip, brūkšninė dalis tai leidžia visiems"
      },
      {
        "en": "No, you may not cross line 1.10 from the solid side",
        "lt": "Ne, 1.10 linijos iš ištisinės pusės kirsti negalima"
      },
      {
        "en": "Yes, outside settlements",
        "lt": "Taip, ne gyvenvietėje"
      }
    ],
    "c": 1,
    "why": {
      "en": "Line 1.10 may be crossed from the broken side; from the solid side only when finishing overtaking or passing an obstacle. Here the solid line is next to your lane, so overtaking is forbidden (p.140.7). The broken side is meant for oncoming drivers.",
      "lt": "1.10 liniją leidžiama kirsti iš brūkšninės pusės, o iš ištisinės – tik baigiant lenkti ar apvažiuoti. Čia ištisinė linija yra jūsų juostos pusėje, todėl lenkti draudžiama (140.7 p.). Brūkšninė pusė skirta priešpriešiais važiuojantiems."
    },
    "ref": "KET p.140.7; Annex 3, marking 1.10"
  },
  {
    "id": "mrk-006",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "combo2",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 260,
          "y": 178,
          "to": "right",
          "toY": 222,
          "you": true,
          "signal": "R"
        },
        {
          "id": "B",
          "x": 160,
          "kind": "truck",
          "color": "grey"
        }
      ]
    },
    "explainScene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "combo2",
      "town": false,
      "v": [
        {
          "id": "A",
          "x": 260,
          "y": 178,
          "to": "right",
          "toY": 222,
          "you": true,
          "signal": "R",
          "n": 1
        },
        {
          "id": "B",
          "x": 160,
          "kind": "truck",
          "color": "grey",
          "to": "S",
          "n": 2
        }
      ]
    },
    "q": {
      "en": "You have just overtaken the lorry and are still in the oncoming lane. May you cross this line to return to your lane?",
      "lt": "Ką tik baigėte lenkti sunkvežimį ir dar esate priešpriešinio eismo juostoje. Ar galite kirsti šią liniją, kad grįžtumėte į savo juostą?"
    },
    "a": [
      {
        "en": "No, you must stay in the oncoming lane until the line ends",
        "lt": "Ne, turite likti priešpriešinėje juostoje, kol linija baigsis"
      },
      {
        "en": "Only after stopping",
        "lt": "Tik sustojus"
      },
      {
        "en": "Yes, you are on the broken side, so you may cross back",
        "lt": "Taip, esate brūkšninės linijos pusėje, todėl grįžti galite"
      }
    ],
    "c": 2,
    "why": {
      "en": "Line 1.10 may be crossed from its broken side (and from the solid side only when finishing overtaking or passing an obstacle). Seen from the oncoming lane where you are now, the broken line is on your side, so you may and should return to the right lane. Line 1.10 is used exactly so that drivers finishing an overtake can return.",
      "lt": "1.10 liniją leidžiama kirsti iš brūkšninės pusės (iš ištisinės – tik baigiant lenkti ar apvažiuoti). Iš priešpriešinės juostos, kurioje dabar esate, brūkšninė linija yra jūsų pusėje, todėl grįžti į dešiniąją juostą galite ir turite. Būtent tam, kad baigiantys lenkti galėtų grįžti, ši linija ir naudojama."
    },
    "ref": "KET Annex 3, marking 1.10"
  },
  {
    "id": "mrk-007",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "town": false,
      "center": [
        {
          "from": 0,
          "to": 360,
          "kind": "approach"
        },
        {
          "from": 360,
          "to": 600,
          "kind": "solid"
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 140,
          "to": "S",
          "you": true
        }
      ]
    },
    "q": {
      "en": "What does the line with long dashes and short gaps tell you?",
      "lt": "Ką jums praneša linija ilgais brūkšniais ir trumpais tarpais?"
    },
    "a": [
      {
        "en": "A solid line is coming up; it may still be crossed, but finish any overtaking in time",
        "lt": "Artėjate prie ištisinės linijos; ją dar galima kirsti, bet lenkimą reikia laiku užbaigti"
      },
      {
        "en": "It may not be crossed at all",
        "lt": "Jos kirsti išvis negalima"
      },
      {
        "en": "It marks a bus lane",
        "lt": "Ji žymi maršrutinio transporto juostą"
      }
    ],
    "c": 0,
    "why": {
      "en": "Approach line 1.6 has dashes three times longer than the gaps. It warns that a solid line 1.1, 1.3 or 1.10 is ahead. It may be crossed from both sides, but you must not start an overtake you cannot finish before the solid line.",
      "lt": "Artėjimo linija 1.6 – brūkšniai tris kartus ilgesni už tarpus. Ji įspėja, kad artėjama prie ištisinės 1.1, 1.3 ar 1.10 linijos. Ją kirsti leidžiama iš abiejų pusių, tačiau nepradėkite lenkimo, kurio nespėsite užbaigti iki ištisinės linijos."
    },
    "ref": "KET Annex 3, marking 1.6"
  },
  {
    "id": "mrk-008",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "items": [
        {
          "type": "yellowEdge",
          "x": 180,
          "w": 300
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 90,
          "to": "stop",
          "stopX": 300,
          "you": true,
          "signal": "R"
        }
      ]
    },
    "q": {
      "en": "A solid yellow line runs along the edge of the road. May you stop there to let a passenger out?",
      "lt": "Kelio krašte nubrėžta geltona ištisinė linija. Ar galite ten sustoti, kad išlaipintumėte keleivį?"
    },
    "a": [
      {
        "en": "Yes, a short stop is allowed; only parking is forbidden",
        "lt": "Taip, trumpai sustoti galima, draudžiama tik stovėti"
      },
      {
        "en": "No, line 1.4 marks places where stopping and parking are forbidden",
        "lt": "Ne, 1.4 linija žymi vietas, kur draudžiama sustoti ir stovėti"
      },
      {
        "en": "Yes, with the hazard lights on",
        "lt": "Taip, įjungus avarinę šviesos signalizaciją"
      }
    ],
    "c": 1,
    "why": {
      "en": "The solid yellow line 1.4 marks places where stopping and parking are forbidden, so even a short stop for a passenger is not allowed. The broken yellow line 1.9 forbids only parking.",
      "lt": "Geltona ištisinė linija 1.4 žymi vietas, kur uždrausta sustoti ir stovėti, todėl net trumpam sustoti keleiviui išlaipinti negalima. Geltona brūkšninė linija 1.9 draudžia tik stovėti."
    },
    "ref": "KET Annex 3, marking 1.4"
  },
  {
    "id": "mrk-009",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "items": [
        {
          "type": "yellowBroken",
          "x": 180,
          "w": 300
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 90,
          "to": "stop",
          "stopX": 300,
          "you": true,
          "signal": "R"
        }
      ]
    },
    "q": {
      "en": "A broken yellow line runs along the edge. What is allowed here?",
      "lt": "Kelio krašte nubrėžta geltona brūkšninė linija. Kas čia leidžiama?"
    },
    "a": [
      {
        "en": "Parking, but not stopping",
        "lt": "Stovėti, bet ne sustoti"
      },
      {
        "en": "Neither stopping nor parking",
        "lt": "Nei sustoti, nei stovėti"
      },
      {
        "en": "Stopping (e.g. to let a passenger out), but not parking",
        "lt": "Sustoti (pvz., išlaipinti keleivį), bet ne stovėti"
      }
    ],
    "c": 2,
    "why": {
      "en": "The broken yellow line 1.9 marks places where parking is forbidden. A short stop for boarding passengers or loading is allowed. Stopping too is forbidden only by the solid yellow line 1.4.",
      "lt": "Geltona brūkšninė linija 1.9 žymi vietas, kur draudžiama stovėti. Trumpai sustoti keleiviams laipinti ar kroviniui krauti leidžiama. Sustoti draudžia tik geltona ištisinė linija 1.4."
    },
    "ref": "SEAKĮ art. 2.79–2.80; KET Annex 3, marking 1.9"
  },
  {
    "id": "mrk-010",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "items": [
        {
          "type": "zigzag",
          "x": 200,
          "w": 192
        },
        {
          "type": "busstop",
          "x": 300
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 90,
          "to": "stop",
          "stopX": 290,
          "you": true,
          "signal": "R"
        }
      ]
    },
    "q": {
      "en": "What does the yellow zigzag marking at the road edge mean?",
      "lt": "Ką reiškia geltonas zigzagas kelio krašte?"
    },
    "a": [
      {
        "en": "Parking is forbidden along its whole length",
        "lt": "Per visą jo ilgį draudžiama stovėti"
      },
      {
        "en": "Parking only for taxis",
        "lt": "Stovėti gali tik taksi"
      },
      {
        "en": "Parking is allowed for up to 5 minutes",
        "lt": "Leidžiama stovėti iki 5 minučių"
      }
    ],
    "c": 0,
    "why": {
      "en": "Yellow zigzag 1.27 marks the place (side of the road) where parking is forbidden along the whole length of the zigzag. It is often painted at route transport stops.",
      "lt": "Geltonas zigzagas 1.27 žymi kelio vietą (pusę), kur per visą zigzago ilgį uždrausta stovėti. Jis dažnai nubrėžiamas prie maršrutinio transporto stotelių."
    },
    "ref": "KET Annex 3, marking 1.27"
  },
  {
    "id": "mrk-011",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        2,
        0
      ],
      "center": "none",
      "laneLine": "broken",
      "items": [
        {
          "type": "hatch",
          "x": 250,
          "y": 200,
          "w": 140,
          "h": 44
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 120,
          "lane": 0,
          "to": "left",
          "you": true,
          "signal": "L"
        },
        {
          "x": 480,
          "lane": 1,
          "color": "green"
        }
      ]
    },
    "q": {
      "en": "May you drive across the hatched area to change lanes or overtake?",
      "lt": "Ar galite važiuoti per užbrūkšniuotą plotą, kad persirikiuotumėte ar lenktumėte?"
    },
    "a": [
      {
        "en": "Yes, if it is free of traffic",
        "lt": "Taip, jei jis laisvas"
      },
      {
        "en": "No, driving onto marking 1.15 is forbidden",
        "lt": "Ne, ant 1.15 ženklinimo važiuoti draudžiama"
      },
      {
        "en": "Yes, only to overtake",
        "lt": "Taip, tik lenkiant"
      }
    ],
    "c": 1,
    "why": {
      "en": "A hatched or painted area (1.15) marks a traffic island on which driving is forbidden. Stopping on it is also forbidden (p.150.13). Wait until it ends before changing lanes.",
      "lt": "Užbrūkšniuotas ar uždažytas plotas (1.15) žymi nukreipimo saleles, kuriomis važiuoti draudžiama. Sustoti ant jų irgi negalima (150.13 p.). Persirikiuokite tik už salelės."
    },
    "ref": "KET p.150.13; Annex 3, marking 1.15"
  },
  {
    "id": "mrk-012",
    "topic": "markings",
    "scene": {
      "type": "x",
      "lights": [
        {
          "arm": "S",
          "state": "red"
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "d": 100,
          "to": "S",
          "you": true
        }
      ]
    },
    "q": {
      "en": "The traffic light is red. Where must you stop?",
      "lt": "Dega raudonas šviesoforo signalas. Kur privalote sustoti?"
    },
    "a": [
      {
        "en": "Right below the traffic light, even past the line",
        "lt": "Tiesiai po šviesoforu, net ir už linijos"
      },
      {
        "en": "Anywhere before the middle of the intersection",
        "lt": "Bet kur iki sankryžos vidurio"
      },
      {
        "en": "Before the wide transverse line (STOP line)",
        "lt": "Prieš plačią skersinę liniją („Stop“ liniją)"
      }
    ],
    "c": 2,
    "why": {
      "en": "The wide transverse line 1.11 (STOP line) shows where you must stop for a STOP sign at an unregulated junction, or for a prohibiting traffic light or controller signal. With no line you stop before the light, the crossing road or the pedestrian crossing (p.165).",
      "lt": "Plati skersinė linija 1.11 („Stop“ linija) rodo, kur privalote sustoti esant ženklui „Stop“ (nereguliuojamoje sankryžoje) arba draudžiamajam šviesoforo ar reguliuotojo signalui. Kai linijos nėra, sustojama prieš šviesoforą, kertamą važiuojamąją dalį ar perėją (165 p.)."
    },
    "ref": "KET p.165; Annex 3, marking 1.11"
  },
  {
    "id": "mrk-013",
    "topic": "markings",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "giveway"
          ]
        },
        {
          "arm": "E",
          "s": [
            "main"
          ]
        },
        {
          "arm": "W",
          "s": [
            "main"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "S",
          "you": true,
          "n": 2
        },
        {
          "id": "B",
          "arm": "E",
          "to": "S",
          "color": "green",
          "n": 1
        }
      ]
    },
    "q": {
      "en": "What does the line of white triangles across your lane mean?",
      "lt": "Ką reiškia per jūsų juostą nubrėžta baltų trikampių linija?"
    },
    "a": [
      {
        "en": "This is where you must give way to vehicles on the crossing road",
        "lt": "Tai vieta, kur privalote duoti kelią kertamuoju keliu važiuojantiems"
      },
      {
        "en": "A speed bump",
        "lt": "Greičio mažinimo kalnelis"
      },
      {
        "en": "A pedestrian crossing",
        "lt": "Pėsčiųjų perėja"
      }
    ],
    "c": 0,
    "why": {
      "en": "Line 1.12, made of triangles (“teeth”), shows where you must give way to vehicles on the crossing or joining road. It is used together with the “Give way” sign.",
      "lt": "Iš trikampių sudaryta linija 1.12 („dantukai“) rodo vietą, kur privalote duoti kelią kertamuoju ar prisijungiančiuoju keliu važiuojančioms transporto priemonėms. Ji naudojama kartu su ženklu „Duoti kelią“."
    },
    "ref": "KET Annex 3, marking 1.12"
  },
  {
    "id": "mrk-014",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "items": [
        {
          "type": "zebra",
          "x": 400
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 160,
          "to": "stop",
          "stopX": 345,
          "you": true
        }
      ]
    },
    "q": {
      "en": "What does this striped marking (“zebra”) without traffic lights denote?",
      "lt": "Ką žymi šis dryžuotas ženklinimas („zebras“) be šviesoforo?"
    },
    "a": [
      {
        "en": "A place where stopping is allowed",
        "lt": "Vietą, kur leidžiama sustoti"
      },
      {
        "en": "An unregulated pedestrian crossing",
        "lt": "Nereguliuojamą pėsčiųjų perėją"
      },
      {
        "en": "A cycle path",
        "lt": "Dviračių taką"
      }
    ],
    "c": 1,
    "why": {
      "en": "“Zebra” 1.13.1 marks an unregulated pedestrian crossing, where you must give way to pedestrians (p.30). Stopping is forbidden on it and within 5 m before it (p.150.4).",
      "lt": "„Zebras“ 1.13.1 žymi nereguliuojamą pėsčiųjų perėją, kurioje privalote praleisti pėsčiuosius (30 p.). Sustoti ant jos ir arčiau kaip 5 m prieš ją draudžiama (150.4 p.)."
    },
    "ref": "KET p.30, p.150.4; Annex 3, marking 1.13.1"
  },
  {
    "id": "mrk-015",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "items": [
        {
          "type": "side",
          "x": 0,
          "y": 214,
          "w": 600,
          "h": 3,
          "fill": "#f2c200"
        },
        {
          "type": "sign",
          "x": 120,
          "s": [
            "w_works"
          ],
          "key": "wk"
        },
        {
          "type": "text",
          "x": 470,
          "y": 120,
          "text": "Darbai / Works",
          "w": 120
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 200,
          "y": 232,
          "to": "S",
          "you": true
        }
      ]
    },
    "q": {
      "en": "At road works, a yellow line is painted over the white lane markings. Which do you follow?",
      "lt": "Kelio darbų vietoje ant baltų linijų nubrėžta geltona linija. Kuria vadovaujatės?"
    },
    "a": [
      {
        "en": "The white lines",
        "lt": "Baltomis linijomis"
      },
      {
        "en": "Whichever is closer to the centre",
        "lt": "Tomis, kurios arčiau kelio vidurio"
      },
      {
        "en": "The yellow line",
        "lt": "Geltona linija"
      }
    ],
    "c": 2,
    "why": {
      "en": "Yellow lines (1.4 solid, 1.9 broken) can mark lanes at work sites. When they are used together with white lane lines, the yellow lines take precedence.",
      "lt": "Geltonos linijos (1.4 ištisinė, 1.9 brūkšninė) gali žymėti eismo juostas darbų vietoje. Kai jos naudojamos kartu su baltomis eismo juostų linijomis, vadovaujamasi geltonomis."
    },
    "ref": "KET Annex 3, markings 1.4, 1.9"
  },
  {
    "id": "mrk-016",
    "topic": "markings",
    "scene": {
      "type": "road",
      "lanes": [
        2,
        1
      ],
      "center": "solid",
      "laneLine": "solid",
      "v": [
        {
          "id": "A",
          "x": 150,
          "lane": 0,
          "to": "left",
          "you": true,
          "signal": "L"
        },
        {
          "x": 380,
          "lane": 1,
          "color": "green"
        }
      ]
    },
    "explainScene": {
      "type": "road",
      "lanes": [
        2,
        1
      ],
      "center": "solid",
      "laneLine": "solid",
      "v": [
        {
          "id": "A",
          "x": 150,
          "lane": 0,
          "to": "S",
          "you": true,
          "n": 1
        },
        {
          "x": 380,
          "lane": 1,
          "color": "green",
          "to": "S",
          "n": 1
        }
      ]
    },
    "q": {
      "en": "The two lanes in your direction are separated by a solid line. May you change to the left lane?",
      "lt": "Dvi jūsų krypties juostas skiria ištisinė linija. Ar galite persirikiuoti į kairiąją juostą?"
    },
    "a": [
      {
        "en": "No, a solid line may not be crossed to change lanes",
        "lt": "Ne, persirikiuojant ištisinės linijos kirsti negalima"
      },
      {
        "en": "Yes, if you signal in good time",
        "lt": "Taip, jei laiku įjungsite posūkio signalą"
      },
      {
        "en": "Yes, because both lanes go the same way",
        "lt": "Taip, nes abi juostos tos pačios krypties"
      }
    ],
    "c": 0,
    "why": {
      "en": "You may drive onto broken lane lines only when changing lanes. Solid lines (1.1 also marks lane edges) may be crossed only in the cases listed in Annex 3, and changing lanes is not one of them. Wait until the line becomes broken.",
      "lt": "Užvažiuoti ant brūkšninių linijų leidžiama tik persirikiuojant. Ištisines linijas (1.1 žymi ir eismo juostų kraštus) kirsti galima tik 3 priede nurodytais atvejais, o persirikiavimas prie jų nepriskiriamas. Palaukite, kol linija taps brūkšninė."
    },
    "ref": "KET p.117; Annex 3, marking 1.1"
  }
]);
