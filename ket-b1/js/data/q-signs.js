KET.addQuestions([
  {
    "id": "sig-001",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "giveway"
        ]
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "What does this sign require of you?",
      "lt": "Ko reikalauja šis kelio ženklas?"
    },
    "a": [
      {
        "en": "Give way to vehicles travelling on the road you are crossing or joining",
        "lt": "Duoti kelią transporto priemonėms, važiuojančioms kertamuoju ar prisijungiančiuoju keliu"
      },
      {
        "en": "Always stop at the stop line, even if the road is clear",
        "lt": "Visada sustoti prie „Stop“ linijos, net jei kelias laisvas"
      },
      {
        "en": "Give way only to vehicles coming from the right",
        "lt": "Duoti kelią tik iš dešinės važiuojančioms transporto priemonėms"
      }
    ],
    "c": 0,
    "why": {
      "en": "Sign 203 “Give way” obliges you to let through all vehicles on the crossing or joining road. You do not have to stop if the road is clear. Stopping every time is what the STOP sign (204) requires.",
      "lt": "Ženklas Nr. 203 „Duoti kelią“ įpareigoja praleisti visas kertamuoju ar prisijungiančiuoju keliu važiuojančias transporto priemones. Jei kelias laisvas, sustoti nebūtina. Privalomai sustoti reikalauja ženklas „Stop“ (Nr. 204)."
    },
    "ref": "KET Annex 1, sign 203"
  },
  {
    "id": "sig-002",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "stop"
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
          "kind": "quad"
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "The crossing road is completely empty. What must you do?",
      "lt": "Kertamasis kelias visiškai tuščias. Ką privalote daryti?"
    },
    "a": [
      {
        "en": "Slow down and drive through without stopping, because nobody is coming",
        "lt": "Sulėtinti greitį ir pravažiuoti nesustojus, nes niekas neatvažiuoja"
      },
      {
        "en": "Stop at the stop line, then continue when it is safe",
        "lt": "Sustoti prie „Stop“ linijos ir tik tada, įsitikinus, kad saugu, važiuoti toliau"
      },
      {
        "en": "Stop only if a vehicle approaches on the main road",
        "lt": "Sustoti tik tada, jei pagrindiniu keliu artėja transporto priemonė"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 204 “STOP” forbids driving on without stopping before the STOP line (or before the sign if there is no line). This applies even when the road is empty. After stopping you must also give way to traffic on the crossing road.",
      "lt": "Ženklas Nr. 204 „Stop“ draudžia važiuoti nesustojus prieš „Stop“ liniją, o jei jos nėra, – prieš ženklą. Taip reikia daryti net ir tuščiame kelyje. Sustojus dar reikia duoti kelią kertamuoju keliu važiuojantiems."
    },
    "ref": "KET Annex 1, sign 204; Annex 3, marking 1.11"
  },
  {
    "id": "sig-003",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "main"
          ]
        },
        {
          "arm": "N",
          "s": [
            "main"
          ]
        },
        {
          "arm": "E",
          "s": [
            "giveway"
          ]
        },
        {
          "arm": "W",
          "s": [
            "giveway"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "S",
          "you": true,
          "n": 1
        },
        {
          "id": "B",
          "arm": "E",
          "to": "S",
          "color": "green",
          "n": 2
        }
      ],
      "hl": [
        "sign:S",
        "sign:E"
      ]
    },
    "q": {
      "en": "You (A) want to drive straight on. Who goes first?",
      "lt": "Jūs (A) norite važiuoti tiesiai. Kas važiuoja pirmas?"
    },
    "a": [
      {
        "en": "Car B, because it is coming from your right",
        "lt": "Automobilis B, nes jis artėja iš dešinės"
      },
      {
        "en": "Whoever reaches the intersection first",
        "lt": "Tas, kuris pirmas privažiuoja sankryžą"
      },
      {
        "en": "You (A), because you are on the main road",
        "lt": "Jūs (A), nes važiuojate pagrindiniu keliu"
      }
    ],
    "c": 2,
    "why": {
      "en": "The “Main road” sign gives you priority at this unregulated intersection, and car B has a “Give way” sign. The right-hand rule only applies at intersections of equal roads, so it does not help B here.",
      "lt": "Ženklas „Pagrindinis kelias“ suteikia jums pirmenybę šioje nereguliuojamoje sankryžoje, o automobiliui B pastatytas ženklas „Duoti kelią“. Dešinės rankos taisyklė taikoma tik lygiareikšmių kelių sankryžose, todėl čia B pirmenybės neturi."
    },
    "ref": "KET p.154; Annex 1, signs 201, 203"
  },
  {
    "id": "sig-004",
    "topic": "signs",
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
          "arm": "N",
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
          "arm": "W",
          "to": "S",
          "color": "blue",
          "n": 1
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "Car B approaches from your left. Who goes first?",
      "lt": "Automobilis B artėja iš kairės. Kas važiuoja pirmas?"
    },
    "a": [
      {
        "en": "Car B, because it is on the main road",
        "lt": "Automobilis B, nes jis važiuoja pagrindiniu keliu"
      },
      {
        "en": "You (A), because B is on your left",
        "lt": "Jūs (A), nes B yra kairėje"
      },
      {
        "en": "Both may go at the same time",
        "lt": "Abu gali važiuoti vienu metu"
      }
    ],
    "c": 0,
    "why": {
      "en": "You face a “Give way” sign, so you must let through every vehicle on the main road, from the left as well as from the right. “Vehicles from the left wait” is only true at equal intersections without priority signs.",
      "lt": "Jums pastatytas ženklas „Duoti kelią“, todėl privalote praleisti visas pagrindiniu keliu važiuojančias transporto priemones – ir iš kairės, ir iš dešinės. Taisyklė, kad iš kairės artėjantis praleidžia esantį dešinėje, galioja tik lygiareikšmių kelių sankryžoje be pirmumo ženklų."
    },
    "ref": "KET p.154; Annex 1, sign 203"
  },
  {
    "id": "sig-005",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "mainEnd"
          ],
          "side": "right",
          "t": 0.45
        }
      ],
      "center": "broken",
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "What does this sign tell you?",
      "lt": "Ką jums nurodo šis kelio ženklas?"
    },
    "a": [
      {
        "en": "All speed and overtaking restrictions end here",
        "lt": "Čia baigiasi visi greičio ir lenkimo apribojimai"
      },
      {
        "en": "The road marked as the main road ends here; you no longer have priority because of it",
        "lt": "Čia baigiasi kelias, pažymėtas kaip pagrindinis; pirmenybė jums nebegalioja"
      },
      {
        "en": "You are entering a main road and must give way",
        "lt": "Įvažiuojate į pagrindinį kelią ir privalote duoti kelią"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 202 “End of main road” marks the end of the road where sign 201 gave you priority. At the next intersections priority is decided by other signs or the general rules. The sign that ends speed and overtaking restrictions is “End of all restrictions” (336), a white circle with diagonal stripes.",
      "lt": "Ženklas Nr. 202 „Pagrindinio kelio pabaiga“ žymi kelio, kuriame ženklas Nr. 201 jums suteikė pirmenybę, pabaigą. Kitose sankryžose pirmenybę lems kiti ženklai arba bendrosios taisyklės. Greičio ir lenkimo apribojimus panaikina ženklas „Apribojimų pabaiga“ (Nr. 336) – baltas skritulys su įstrižomis juostomis."
    },
    "ref": "KET Annex 1, sign 202"
  },
  {
    "id": "sig-006",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "oncomingPriority"
          ],
          "side": "right",
          "t": 0.5
        },
        {
          "s": [
            "w_narrow"
          ],
          "side": "left",
          "t": 0.2
        }
      ],
      "objects": [
        {
          "lane": "oncoming",
          "t": 0.18,
          "color": "green"
        }
      ],
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "A car is approaching the narrow section from the other end. What should you do?",
      "lt": "Iš kito siauro ruožo galo artėja automobilis. Ką turėtumėte daryti?"
    },
    "a": [
      {
        "en": "Drive in first, because you are closer to the narrow section",
        "lt": "Įvažiuoti pirmam, nes esate arčiau siauro ruožo"
      },
      {
        "en": "Flash your headlights and drive in together",
        "lt": "Mirktelėti žibintais ir važiuoti kartu"
      },
      {
        "en": "Give way: let the oncoming car pass through the narrow section first",
        "lt": "Duoti kelią – leisti priešpriešiniam automobiliui pirmam pravažiuoti siaurą ruožą"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 205 “Priority for oncoming traffic” (the red arrow is your direction) forbids entering the narrow section if it would hinder oncoming traffic. You must give way to vehicles already in it or approaching it from the other end.",
      "lt": "Ženklas Nr. 205 „Priešpriešinio eismo pirmenybė“ (raudona rodyklė – jūsų kryptis) draudžia įvažiuoti į siaurą ruožą, jei tai apsunkintų priešpriešinį eismą. Privalote duoti kelią jame esančioms ar iš kito galo artėjančioms transporto priemonėms."
    },
    "ref": "KET Annex 1, sign 205"
  },
  {
    "id": "sig-007",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "priorityOverOncoming"
        ]
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "What does this sign mean?",
      "lt": "Ką reiškia šis kelio ženklas?"
    },
    "a": [
      {
        "en": "In the narrow section ahead you have priority over oncoming vehicles",
        "lt": "Siaurame kelio ruože jūs turite pirmenybę prieš priešpriešiais artėjančias transporto priemones"
      },
      {
        "en": "Two-way traffic begins; give way to oncoming vehicles",
        "lt": "Prasideda dvipusis eismas – duokite kelią priešpriešiais važiuojantiems"
      },
      {
        "en": "One-way road; oncoming traffic is prohibited",
        "lt": "Vienpusio eismo kelias – priešpriešinis eismas draudžiamas"
      }
    ],
    "c": 0,
    "why": {
      "en": "Sign 206 is a blue square with a white arrow up (you) and a red arrow down (oncoming). In the narrow section you have priority and oncoming drivers must wait. “Two-way traffic” is a red-bordered warning triangle (126).",
      "lt": "Ženklas Nr. 206 – mėlynas kvadratas su balta rodykle aukštyn (jūs) ir raudona žemyn (priešpriešinis eismas). Siaurame ruože turite pirmenybę, o priešpriešiais važiuojantieji privalo palaukti. „Dvipusis eismas“ – įspėjamasis trikampis (Nr. 126)."
    },
    "ref": "KET Annex 1, sign 206"
  },
  {
    "id": "sig-008",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "noVehicles"
        ],
        [
          "noEntry"
        ],
        [
          "noStop"
        ]
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "hl": [
        "sign:1"
      ]
    },
    "q": {
      "en": "Which sign means “No entry”?",
      "lt": "Kuris kelio ženklas reiškia „Įvažiuoti draudžiama“?"
    },
    "a": [
      {
        "en": "A",
        "lt": "A"
      },
      {
        "en": "B",
        "lt": "B"
      },
      {
        "en": "C",
        "lt": "C"
      }
    ],
    "c": 1,
    "why": {
      "en": "B, the red disc with a white horizontal bar, is sign 301 “No entry”. A (white disc with a red border) is 302 “Road closed to all vehicles”. C (blue disc with a red X) is 332 “No stopping”.",
      "lt": "B – raudonas skritulys su balta horizontalia juosta – ženklas Nr. 301 „Įvažiuoti draudžiama“. A (baltas skritulys raudonu apvadu) – Nr. 302 „Eismas draudžiamas“. C (mėlynas skritulys su raudonu X) – Nr. 332 „Sustoti draudžiama“."
    },
    "ref": "KET Annex 1, signs 301, 302, 332"
  },
  {
    "id": "sig-009",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "noEntry"
          ],
          "side": "right",
          "t": 0.5
        }
      ],
      "center": "none",
      "objects": [
        {
          "lane": "oncoming",
          "t": 0.25,
          "color": "grey"
        }
      ],
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "Which vehicles may drive past this sign?",
      "lt": "Kurios transporto priemonės gali važiuoti pro šį ženklą?"
    },
    "a": [
      {
        "en": "Residents of the street",
        "lt": "Gatvės gyventojai"
      },
      {
        "en": "Quadricycles and mopeds",
        "lt": "Keturračiai ir mopedai"
      },
      {
        "en": "Only route (public) transport",
        "lt": "Tik maršrutinis transportas"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 301 “No entry” forbids entry to all vehicles except route transport. It is usually placed at the exit end of a one-way road. Residents and quadricycles get no exception.",
      "lt": "Ženklas Nr. 301 „Įvažiuoti draudžiama“ draudžia įvažiuoti visoms transporto priemonėms, išskyrus maršrutinį transportą. Jis dažniausiai statomas vienpusio eismo kelio išvažiavime. Gyventojams ir keturračiams išimties nėra."
    },
    "ref": "KET Annex 1, sign 301"
  },
  {
    "id": "sig-010",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "noVehicles"
        ]
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "What does this sign prohibit?",
      "lt": "Ką draudžia šis kelio ženklas?"
    },
    "a": [
      {
        "en": "Traffic of all vehicles (except route transport and vehicles of persons with disabilities)",
        "lt": "Visų transporto priemonių eismą (išskyrus maršrutinį transportą ir asmenų su negalia transporto priemones)"
      },
      {
        "en": "Only parking",
        "lt": "Tik stovėjimą"
      },
      {
        "en": "Only lorries over 3.5 t",
        "lt": "Tik didesnių kaip 3,5 t krovininių automobilių eismą"
      }
    ],
    "c": 0,
    "why": {
      "en": "Sign 302 “Road closed to all vehicles” (a white disc with a red border) bans all vehicle traffic. The exceptions are route transport and vehicles marked with the disability badge or card. Parking is regulated by sign 333, and lorries by sign 304.",
      "lt": "Ženklas Nr. 302 „Eismas draudžiamas“ (baltas skritulys raudonu apvadu) draudžia visų transporto priemonių eismą. Išimtis – maršrutinis transportas ir skiriamuoju ženklu „Asmuo su negalia“ ar kortele pažymėtos transporto priemonės. Stovėjimą reguliuoja ženklas Nr. 333, krovininius automobilius – Nr. 304."
    },
    "ref": "KET Annex 1, sign 302"
  },
  {
    "id": "sig-011",
    "topic": "signs",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "town": false,
      "items": [
        {
          "type": "sign",
          "x": 90,
          "s": [
            "noOvertake"
          ],
          "key": "no"
        },
        {
          "type": "text",
          "x": 300,
          "y": 270,
          "text": "25 km/h",
          "w": 80
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 180,
          "to": "ov",
          "you": true,
          "kind": "quad"
        },
        {
          "id": "B",
          "x": 300,
          "kind": "truck",
          "color": "grey"
        }
      ],
      "hl": [
        "sign:no"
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
      "items": [
        {
          "type": "sign",
          "x": 90,
          "s": [
            "noOvertake"
          ],
          "key": "no"
        },
        {
          "type": "text",
          "x": 300,
          "y": 270,
          "text": "25 km/h",
          "w": 80
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 180,
          "to": "ov",
          "you": true,
          "kind": "quad",
          "n": 1
        },
        {
          "id": "B",
          "x": 300,
          "kind": "truck",
          "color": "grey",
          "to": "S",
          "n": 1
        }
      ],
      "hl": [
        "sign:no"
      ]
    },
    "q": {
      "en": "A single slow vehicle ahead is moving at 25 km/h and the centre line is broken. May you overtake it?",
      "lt": "Priekyje važiuoja pavienė lėta transporto priemonė 25 km/h greičiu, ašinė linija brūkšninė. Ar galite ją lenkti?"
    },
    "a": [
      {
        "en": "No, the sign prohibits overtaking any vehicle",
        "lt": "Ne, ženklas draudžia lenkti bet kokią transporto priemonę"
      },
      {
        "en": "Yes, if it is safe: the sign does not prohibit overtaking single vehicles slower than 30 km/h",
        "lt": "Taip, jei saugu: ženklas nedraudžia lenkti pavienių, lėčiau nei 30 km/h važiuojančių transporto priemonių"
      },
      {
        "en": "Only if you sound the horn first",
        "lt": "Tik prieš tai davus garso signalą"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 325 “No overtaking” bans overtaking, but it makes an exception for single vehicles (or single combinations) moving slower than 30 km/h. You still need a clear oncoming lane and a line you are allowed to cross.",
      "lt": "Ženklas Nr. 325 „Lenkti draudžiama“ draudžia lenkti, išskyrus pavienes transporto priemones (junginius), važiuojančias lėčiau nei 30 km/h. Vis tiek turite įsitikinti, kad priešpriešinio eismo juosta laisva ir kad ženklinimas leidžia ją kirsti."
    },
    "ref": "KET Annex 1, sign 325"
  },
  {
    "id": "sig-012",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "noOvertake"
          ],
          "side": "right",
          "t": 0.45
        }
      ],
      "center": "broken",
      "objects": [
        {
          "t": 0.3,
          "color": "grey"
        }
      ],
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "If no other sign is placed, how far does this prohibition apply?",
      "lt": "Jei nepastatyta kitų ženklų, iki kur galioja šis draudimas?"
    },
    "a": [
      {
        "en": "Exactly 1 km from the sign",
        "lt": "Lygiai 1 km nuo ženklo"
      },
      {
        "en": "Only for the next 100 m",
        "lt": "Tik 100 m už ženklo"
      },
      {
        "en": "Up to the nearest intersection beyond the sign that is marked with priority (or intersection) signs; in a settlement without such an intersection, up to the end of the settlement",
        "lt": "Iki artimiausios už ženklo esančios sankryžos, pažymėtos pirmumo (ar sankryžos) ženklais; gyvenvietėje, jei tokios sankryžos nėra, – iki gyvenvietės pabaigos"
      }
    ],
    "c": 2,
    "why": {
      "en": "Signs with a zone of validity (325, 329, 332–335 and others) apply from the sign to the nearest intersection beyond it that is marked with priority signs or intersection warning signs, including the intersection area. In a settlement without such an intersection the zone runs to the end-of-settlement sign. Signs 326 or 336 can end it earlier.",
      "lt": "Galiojimo zoną turintys ženklai (Nr. 325, 329, 332–335 ir kt.) galioja nuo ženklo iki artimiausios už jo esančios sankryžos, pažymėtos pirmumo ar sankryžų įspėjamaisiais ženklais (įskaitant sankryžos plotą). Gyvenvietėje, kai tokios sankryžos nėra, – iki ženklo „Gyvenvietės pabaiga“. Anksčiau zoną gali baigti ženklai Nr. 326 ar 336."
    },
    "ref": "KET Annex 1, III ch., p.5"
  },
  {
    "id": "sig-013",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "main"
          ]
        },
        {
          "arm": "N",
          "s": [
            "main"
          ]
        },
        {
          "arm": "E",
          "s": [
            "giveway"
          ]
        },
        {
          "arm": "W",
          "s": [
            "giveway"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "S",
          "you": true
        }
      ],
      "caption": {
        "en": "400 m before this intersection you passed a “70 km/h” sign",
        "lt": "400 m iki šios sankryžos pravažiavote ženklą „70 km/h“"
      },
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "Does the 70 km/h limit still apply after you drive through this intersection?",
      "lt": "Ar pravažiavus šią sankryžą 70 km/h apribojimas vis dar galioja?"
    },
    "a": [
      {
        "en": "No. The zone ends at this intersection marked with priority signs; the general speed limits apply after it",
        "lt": "Ne. Zona baigiasi šioje pirmumo ženklais pažymėtoje sankryžoje; už jos galioja bendrieji greičio apribojimai"
      },
      {
        "en": "Yes, until you see an “End of speed limit” sign",
        "lt": "Taip, kol pamatysite ženklą „Greičio ribojimo pabaiga“"
      },
      {
        "en": "Yes, for the next 5 km",
        "lt": "Taip, dar 5 km"
      }
    ],
    "c": 0,
    "why": {
      "en": "The “Speed limit” sign (329) has a zone of validity that ends at the nearest intersection behind it marked with priority signs, including the intersection area. You do not need an “End of speed limit” sign to end it. After the intersection the general limits of p.131 apply to your vehicle.",
      "lt": "Ženklo „Ribotas greitis“ (Nr. 329) galiojimo zona baigiasi artimiausioje už jo esančioje pirmumo ženklais pažymėtoje sankryžoje (įskaitant jos plotą). Ženklo „Greičio ribojimo pabaiga“ tam nereikia. Už sankryžos jūsų transporto priemonei galioja bendrieji greičio apribojimai."
    },
    "ref": "KET Annex 1, III ch., p.5; sign 329"
  },
  {
    "id": "sig-014",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "speed:70"
          ],
          "side": "right",
          "t": 0.45
        }
      ],
      "center": "broken",
      "caption": {
        "en": "Further ahead: “Start of settlement” sign",
        "lt": "Toliau – ženklas „Gyvenvietės pradžia“"
      },
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "This sign stands before a settlement. Until where is it valid?",
      "lt": "Šis ženklas pastatytas prieš gyvenvietę. Iki kur jis galioja?"
    },
    "a": [
      {
        "en": "Until the end of the settlement",
        "lt": "Iki gyvenvietės pabaigos"
      },
      {
        "en": "Until the “Start of settlement” sign",
        "lt": "Iki ženklo „Gyvenvietės pradžia“"
      },
      {
        "en": "Through the whole settlement up to the first traffic light",
        "lt": "Per visą gyvenvietę iki pirmojo šviesoforo"
      }
    ],
    "c": 1,
    "why": {
      "en": "A “Speed limit” sign placed before a settlement applies up to the “Start of settlement” sign. Inside the settlement the settlement limit (50 km/h) applies. The zone can be shortened by another speed limit sign.",
      "lt": "Prieš gyvenvietę pastatytas ženklas „Ribotas greitis“ galioja iki ženklo „Gyvenvietės pradžia“. Gyvenvietėje taikomas gyvenvietės greitis (50 km/h). Zoną gali sutrumpinti kitas greičio apribojimo ženklas."
    },
    "ref": "KET Annex 1, III ch., p.6; p.129"
  },
  {
    "id": "sig-015",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "speedEnd:50"
        ]
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "What does this sign mean?",
      "lt": "Ką reiškia šis kelio ženklas?"
    },
    "a": [
      {
        "en": "Recommended speed 50 km/h",
        "lt": "Rekomenduojamas 50 km/h greitis"
      },
      {
        "en": "Minimum speed 50 km/h",
        "lt": "Mažiausias leidžiamas greitis 50 km/h"
      },
      {
        "en": "End of the 50 km/h speed limit zone",
        "lt": "50 km/h greičio ribojimo zonos pabaiga"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 330 “End of speed limit” (grey number crossed by diagonal lines) ends the zone of the earlier 50 km/h limit sign. A minimum speed would be shown by a blue round sign (414).",
      "lt": "Ženklas Nr. 330 „Greičio ribojimo pabaiga“ (pilkas skaičius, perbrauktas įstrižomis linijomis) baigia ankstesnio 50 km/h apribojimo zoną. Minimalus greitis žymimas mėlynu apvaliu ženklu (Nr. 414)."
    },
    "ref": "KET Annex 1, signs 329, 330"
  },
  {
    "id": "sig-016",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "endAll"
        ]
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "What does this sign cancel?",
      "lt": "Ką panaikina šis kelio ženklas?"
    },
    "a": [
      {
        "en": "The zones of earlier prohibitory signs such as speed limit, no overtaking, no stopping/parking and no horn",
        "lt": "Anksčiau pastatytų draudžiamųjų ženklų zonas: riboto greičio, draudimo lenkti, sustoti ar stovėti, naudoti garso signalą"
      },
      {
        "en": "All priority signs, so the next intersection is equal",
        "lt": "Visus pirmumo ženklus, todėl kita sankryža tampa lygiareikšmė"
      },
      {
        "en": "All traffic rules on this road",
        "lt": "Visas eismo taisykles šiame kelyje"
      }
    ],
    "c": 0,
    "why": {
      "en": "Sign 336 “End of all restrictions” marks the end of the zones of signs 319, 325, 327, 329 and 331–335. It does not affect priority signs, and the general traffic rules still apply.",
      "lt": "Ženklas Nr. 336 „Apribojimų pabaiga“ žymi ženklų Nr. 319, 325, 327, 329, 331–335 galiojimo zonų pabaigą. Pirmumo ženklų jis nepanaikina, o bendrosios eismo taisyklės galioja toliau."
    },
    "ref": "KET Annex 1, sign 336"
  },
  {
    "id": "sig-017",
    "topic": "signs",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "items": [
        {
          "type": "sign",
          "x": 150,
          "s": [
            "noStop"
          ],
          "key": "ns"
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 80,
          "to": "stop",
          "stopX": 320,
          "you": true
        }
      ],
      "hl": [
        "sign:ns"
      ]
    },
    "q": {
      "en": "Where does this sign prohibit stopping?",
      "lt": "Kur šis ženklas draudžia sustoti?"
    },
    "a": [
      {
        "en": "On both sides of the road",
        "lt": "Abiejose kelio pusėse"
      },
      {
        "en": "On the side of the road where the sign is placed",
        "lt": "Toje kelio pusėje, kurioje pastatytas ženklas"
      },
      {
        "en": "Only within 5 m of the sign",
        "lt": "Tik 5 m atstumu nuo ženklo"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 332 “No stopping” forbids stopping and parking on the side of the road where it stands. The exception is route transport at its stops. The ban runs to the end of its zone, usually the nearest intersection, or to the end of the yellow line 1.4 if it is used with one.",
      "lt": "Ženklas Nr. 332 „Sustoti draudžiama“ draudžia sustoti ir stovėti toje kelio pusėje, kurioje jis pastatytas. Išimtis – maršrutinis transportas stotelėse. Draudimas galioja iki zonos pabaigos (dažniausiai artimiausios sankryžos), o su geltona linija 1.4 – iki jos pabaigos."
    },
    "ref": "KET Annex 1, sign 332"
  },
  {
    "id": "sig-018",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "noStop"
        ],
        [
          "noPark"
        ]
      ],
      "labels": [
        "A",
        "B"
      ],
      "hl": [
        "sign:1"
      ]
    },
    "q": {
      "en": "Under which sign may you briefly stop to let a passenger out?",
      "lt": "Ties kuriuo ženklu galite trumpam sustoti, kad išlaipintumėte keleivį?"
    },
    "a": [
      {
        "en": "Only under A",
        "lt": "Tik ties A"
      },
      {
        "en": "Under both A and B",
        "lt": "Ties abiem – A ir B"
      },
      {
        "en": "Only under B",
        "lt": "Tik ties B"
      }
    ],
    "c": 2,
    "why": {
      "en": "B is sign 333 “No parking”: it bans parking but allows stopping, i.e. stopping only for as long as needed to load or let out passengers. A is sign 332 “No stopping” (a red X): it bans even a short stop.",
      "lt": "B – ženklas Nr. 333 „Stovėti draudžiama“: draudžia stovėti, bet leidžia sustoti (sustojimas – tik tiek, kiek reikia keleiviams laipinti ar kroviniui krauti). A – ženklas Nr. 332 „Sustoti draudžiama“ (raudonas X): draudžia net trumpam sustoti."
    },
    "ref": "SEAKĮ art. 2.79–2.80; KET Annex 1, signs 332, 333"
  },
  {
    "id": "sig-019",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "noLeft"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "U",
          "you": true,
          "signal": "L"
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "May you make a U-turn at this intersection?",
      "lt": "Ar galite šioje sankryžoje apsisukti?"
    },
    "a": [
      {
        "en": "Yes, this sign does not prohibit U-turns",
        "lt": "Taip, šis ženklas apsisukti nedraudžia"
      },
      {
        "en": "No, a U-turn is also a left turn",
        "lt": "Ne, apsisukimas – tai irgi posūkis į kairę"
      },
      {
        "en": "Only route transport may",
        "lt": "Gali tik maršrutinis transportas"
      }
    ],
    "c": 0,
    "why": {
      "en": "Sign 323 “No left turn” applies at the intersection where it stands, and the KET expressly states that it does not prohibit U-turns. You may turn around if nothing else forbids it.",
      "lt": "Ženklas Nr. 323 „Sukti į kairę draudžiama“ galioja toje važiuojamųjų dalių sankirtoje, prieš kurią pastatytas, ir KET aiškiai nurodo, kad jis nedraudžia apsisukti. Jei to nedraudžia kiti ženklai ar taisyklės, apsisukti galite."
    },
    "ref": "KET Annex 1, sign 323"
  },
  {
    "id": "sig-020",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "noU"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "L",
          "you": true,
          "signal": "L"
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "May you turn left here?",
      "lt": "Ar galite čia sukti į kairę?"
    },
    "a": [
      {
        "en": "No, the sign also prohibits left turns",
        "lt": "Ne, ženklas draudžia ir sukti į kairę"
      },
      {
        "en": "Yes, the “No U-turn” sign does not prohibit turning left",
        "lt": "Taip, ženklas „Apsisukti draudžiama“ nedraudžia sukti į kairę"
      },
      {
        "en": "Only after stopping",
        "lt": "Tik sustojus"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 324 “No U-turn” forbids only turning around. The KET states that it does not prohibit turning left.",
      "lt": "Ženklas Nr. 324 „Apsisukti draudžiama“ draudžia tik apsisukti. KET nurodo, kad jis nedraudžia sukti į kairę."
    },
    "ref": "KET Annex 1, sign 324"
  },
  {
    "id": "sig-021",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "aheadOnly"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "S",
          "you": true,
          "kind": "quad"
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "This sign stands just before the intersection. Where may you drive?",
      "lt": "Ženklas pastatytas prieš pat sankryžą. Kur galite važiuoti?"
    },
    "a": [
      {
        "en": "Straight on or right",
        "lt": "Tiesiai arba į dešinę"
      },
      {
        "en": "Straight on until the end of the town",
        "lt": "Tiesiai iki miesto pabaigos"
      },
      {
        "en": "Only straight on through this intersection",
        "lt": "Per šią sankryžą – tik tiesiai"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 401 “Ahead only” placed before an intersection allows only straight travel and applies to that intersection. Route transport is exempt.",
      "lt": "Prieš sankryžą pastatytas ženklas Nr. 401 „Važiuoti tiesiai“ leidžia važiuoti tik tiesiai ir galioja toje važiuojamųjų dalių sankirtoje, prieš kurią pastatytas. Maršrutiniam transportui jis netaikomas."
    },
    "ref": "KET Annex 1, sign 401"
  },
  {
    "id": "sig-022",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "aheadOrRight"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "U",
          "you": true,
          "signal": "L"
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "May you make a U-turn at this intersection?",
      "lt": "Ar galite šioje sankryžoje apsisukti?"
    },
    "a": [
      {
        "en": "No, only straight on or right is allowed",
        "lt": "Ne, leidžiama važiuoti tik tiesiai arba į dešinę"
      },
      {
        "en": "Yes, U-turns are always allowed",
        "lt": "Taip, apsisukti leidžiama visada"
      },
      {
        "en": "Yes, if there is no oncoming traffic",
        "lt": "Taip, jei nėra priešpriešinio eismo"
      }
    ],
    "c": 0,
    "why": {
      "en": "Sign 404 “Ahead or right” allows travel only in the directions of its arrows. A U-turn is allowed only with the mandatory signs that permit a left turn (403, 405, 406).",
      "lt": "Ženklas Nr. 404 „Važiuoti tiesiai arba į dešinę“ leidžia važiuoti tik rodyklių kryptimis. Apsisukti leidžia tik tie nukreipiamieji ženklai, kurie leidžia sukti į kairę (Nr. 403, 405, 406)."
    },
    "ref": "KET Annex 1, signs 404, 405"
  },
  {
    "id": "sig-023",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "aheadOrLeft"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "U",
          "you": true,
          "signal": "L"
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "What does this sign allow at the intersection?",
      "lt": "Ką šis ženklas leidžia sankryžoje?"
    },
    "a": [
      {
        "en": "Only straight on or left; no U-turn",
        "lt": "Tik tiesiai arba į kairę, apsisukti negalima"
      },
      {
        "en": "Straight on, left, and also a U-turn",
        "lt": "Važiuoti tiesiai, į kairę ir apsisukti"
      },
      {
        "en": "Only a left turn",
        "lt": "Tik sukti į kairę"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 405 “Ahead or left” allows travel in the arrow directions, and the KET adds that U-turns are allowed too. The same applies to signs 403 and 406, which also include a left turn.",
      "lt": "Ženklas Nr. 405 „Važiuoti tiesiai arba į kairę“ leidžia važiuoti rodyklių kryptimis ir, kaip nurodo KET, apsisukti. Tas pats taikoma ženklams Nr. 403 ir 406, kurie taip pat leidžia sukti į kairę."
    },
    "ref": "KET Annex 1, sign 405"
  },
  {
    "id": "sig-024",
    "topic": "signs",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "items": [
        {
          "type": "hatch",
          "x": 330,
          "y": 186,
          "w": 90,
          "h": 28
        },
        {
          "type": "sign",
          "x": 330,
          "side": "top",
          "s": [
            "keepRight"
          ],
          "key": "kr",
          "size": 32
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 140,
          "to": "S",
          "you": true
        }
      ],
      "hl": [
        "sign:kr"
      ]
    },
    "q": {
      "en": "A traffic island with this sign is ahead. How must you pass it?",
      "lt": "Priekyje saugumo salelė su šiuo ženklu. Kaip privalote ją apvažiuoti?"
    },
    "a": [
      {
        "en": "On either side",
        "lt": "Iš bet kurios pusės"
      },
      {
        "en": "Only on the left side",
        "lt": "Tik iš kairės pusės"
      },
      {
        "en": "Only on the right side",
        "lt": "Tik iš dešinės pusės"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 407 “Pass on the right” (an arrow pointing down to the right) allows you to pass the obstacle only on its right. Sign 409 would allow either side.",
      "lt": "Ženklas Nr. 407 „Apvažiuoti iš dešinės“ (rodyklė įstrižai žemyn į dešinę) leidžia kliūtį apvažiuoti tik iš dešinės. Iš abiejų pusių leistų ženklas Nr. 409."
    },
    "ref": "KET Annex 1, sign 407"
  },
  {
    "id": "sig-025",
    "topic": "signs",
    "scene": {
      "type": "round",
      "signs": [
        {
          "arm": "S",
          "s": [
            "roundabout"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "W",
          "you": true,
          "n": 1
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "What does this blue round sign require?",
      "lt": "Ko reikalauja šis mėlynas apvalus ženklas?"
    },
    "a": [
      {
        "en": "Drive around only in the direction of the arrows (anticlockwise)",
        "lt": "Važiuoti ratu tik rodyklių kryptimi (prieš laikrodžio rodyklę)"
      },
      {
        "en": "Give way to everyone on the roundabout",
        "lt": "Duoti kelią visiems, važiuojantiems žiedu"
      },
      {
        "en": "Turn around at this place",
        "lt": "Šioje vietoje apsisukti"
      }
    ],
    "c": 0,
    "why": {
      "en": "Sign 410 “Roundabout” is a mandatory sign: you may move only in the direction of its arrows. By itself it does not decide priority. Priority comes from the priority signs placed with it (for example “Give way”).",
      "lt": "Ženklas Nr. 410 „Eismas ratu“ – nukreipiamasis: leidžiama važiuoti tik rodyklių kryptimi. Pats savaime jis pirmenybės nenustato – ją lemia kartu pastatyti pirmumo ženklai (pvz., „Duoti kelią“)."
    },
    "ref": "KET Annex 1, sign 410"
  },
  {
    "id": "sig-026",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "w_round"
        ],
        [
          "roundabout"
        ]
      ],
      "labels": [
        "A",
        "B"
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "Which sign warns that you are approaching a roundabout?",
      "lt": "Kuris ženklas įspėja, kad artėjate prie žiedinės sankryžos?"
    },
    "a": [
      {
        "en": "A",
        "lt": "A"
      },
      {
        "en": "B",
        "lt": "B"
      },
      {
        "en": "Neither",
        "lt": "Nė vienas"
      }
    ],
    "c": 0,
    "why": {
      "en": "A is warning sign 111 “Roundabout”, placed in advance of the junction. B is mandatory sign 410, which stands at the junction and orders you to drive in the arrows’ direction.",
      "lt": "A – įspėjamasis ženklas Nr. 111 „Žiedinė sankryža“, statomas iš anksto. B – nukreipiamasis ženklas Nr. 410 „Eismas ratu“, statomas prie pat sankryžos ir liepiantis važiuoti rodyklių kryptimi."
    },
    "ref": "KET Annex 1, signs 111, 410"
  },
  {
    "id": "sig-027",
    "topic": "signs",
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
          "type": "sign",
          "x": 120,
          "s": [
            "oneWay"
          ],
          "key": "ow"
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 170,
          "lane": 1,
          "to": "stop",
          "stopX": 400,
          "you": true,
          "signal": "L"
        },
        {
          "x": 60,
          "lane": 0,
          "color": "green"
        }
      ],
      "caption": {
        "en": "In a settlement",
        "lt": "Gyvenvietėje"
      },
      "hl": [
        "sign:ow"
      ]
    },
    "q": {
      "en": "In a settlement, may you stop on the left side of this road?",
      "lt": "Ar gyvenvietėje galite sustoti kairėje šio kelio pusėje?"
    },
    "a": [
      {
        "en": "No, you may always stop only on the right",
        "lt": "Ne, sustoti visada galima tik dešinėje"
      },
      {
        "en": "Only taxis may",
        "lt": "Sustoti gali tik taksi"
      },
      {
        "en": "Yes, on one-way roads in settlements stopping on the left is allowed",
        "lt": "Taip, gyvenvietėse vienos krypties keliuose leidžiama sustoti kairėje pusėje"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 503 “One-way road” means traffic uses the whole width in one direction. KET p.142 allows stopping and parking on the left side in settlements on one-way roads, and on roads with one lane in each direction.",
      "lt": "Ženklas Nr. 503 „Vienpusis eismas“ reiškia, kad eismas visu pločiu vyksta viena kryptimi. KET 142 p. gyvenvietėse leidžia sustoti ir stovėti kairėje pusėje vienos krypties keliuose bei keliuose su viena eismo juosta kiekviena kryptimi."
    },
    "ref": "KET p.142; Annex 1, sign 503"
  },
  {
    "id": "sig-028",
    "topic": "signs",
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
        },
        {
          "type": "sign",
          "x": 372,
          "s": [
            "pedCrossing"
          ],
          "key": "pc",
          "size": 30
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 170,
          "to": "stop",
          "stopX": 345,
          "you": true,
          "n": 1
        },
        {
          "kind": "ped",
          "at": [
            400,
            256
          ],
          "rot": -90,
          "walk": true
        }
      ],
      "hl": [
        "sign:pc",
        "zebra"
      ]
    },
    "q": {
      "en": "A pedestrian is standing at the kerb waiting to cross. What must you do?",
      "lt": "Pėsčiasis stovi prie važiuojamosios dalies krašto ir laukia galimybės pereiti. Ką privalote daryti?"
    },
    "a": [
      {
        "en": "Slow down or stop and let the pedestrian cross",
        "lt": "Sulėtinti greitį arba sustoti ir praleisti pėsčiąjį"
      },
      {
        "en": "Continue: the pedestrian has not stepped onto the road yet",
        "lt": "Važiuoti toliau – pėsčiasis dar neįžengė į kelią"
      },
      {
        "en": "Sound the horn to warn the pedestrian",
        "lt": "Duoti garso signalą, kad įspėtumėte pėsčiąjį"
      }
    ],
    "c": 0,
    "why": {
      "en": "Sign 533 “Pedestrian crossing” and the zebra mark an unregulated crossing. You must slow down or stop for a pedestrian who has entered, is stepping onto, or is standing right at the edge waiting to cross. Using the horn in a settlement is allowed only to prevent an accident.",
      "lt": "Ženklas Nr. 533 „Pėsčiųjų perėja“ ir „zebras“ žymi nereguliuojamą perėją. Privalote sulėtinti greitį ar sustoti ir praleisti pėsčiąjį, kuris įžengė, žengia arba stovi prie pat krašto laukdamas galimybės įžengti. Garso signalą gyvenvietėje leidžiama naudoti tik siekiant išvengti eismo įvykio."
    },
    "ref": "KET p.30, p.88; Annex 1, sign 533"
  },
  {
    "id": "sig-029",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "w_ped"
        ],
        [
          "pedCrossing"
        ]
      ],
      "labels": [
        "A",
        "B"
      ],
      "hl": [
        "sign:1"
      ]
    },
    "q": {
      "en": "Which sign is placed directly at the pedestrian crossing itself?",
      "lt": "Kuris ženklas statomas prie pačios pėsčiųjų perėjos?"
    },
    "a": [
      {
        "en": "A",
        "lt": "A"
      },
      {
        "en": "B",
        "lt": "B"
      },
      {
        "en": "Both, side by side",
        "lt": "Abu kartu"
      }
    ],
    "c": 1,
    "why": {
      "en": "B (blue square, sign 533) marks the crossing place itself. A (red triangle, warning sign 127) warns in advance that a crossing is ahead: 50–100 m before it in a settlement and 150–300 m outside one.",
      "lt": "B (mėlynas kvadratas, ženklas Nr. 533) žymi pačią perėjimo vietą. A (raudonas trikampis, įspėjamasis Nr. 127) iš anksto įspėja apie perėją: gyvenvietėje už 50–100 m, ne gyvenvietėje – už 150–300 m."
    },
    "ref": "KET Annex 1, signs 127, 533; I ch., p.2"
  },
  {
    "id": "sig-030",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "w_children"
          ],
          "side": "right",
          "t": 0.45
        }
      ],
      "center": "broken",
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "What does this sign warn you about?",
      "lt": "Apie ką įspėja šis kelio ženklas?"
    },
    "a": [
      {
        "en": "A pedestrian crossing regulated by a traffic light",
        "lt": "Šviesoforu reguliuojama pėsčiųjų perėja"
      },
      {
        "en": "Pedestrians are prohibited",
        "lt": "Pėsčiųjų eismas draudžiamas"
      },
      {
        "en": "Children may be on the carriageway (near schools, kindergartens, playgrounds)",
        "lt": "Važiuojamojoje dalyje gali būti vaikų (prie mokyklų, darželių, žaidimų aikštelių)"
      }
    ],
    "c": 2,
    "why": {
      "en": "Warning sign 105 “Children” marks a road section where children may appear on the carriageway, for example near kindergartens, schools and playgrounds. Slow down and be ready to stop.",
      "lt": "Įspėjamasis ženklas Nr. 105 „Vaikai“ žymi ruožą, kur važiuojamojoje dalyje gali būti vaikų (prie darželių, mokyklų, žaidimų aikštelių). Sulėtinkite greitį ir būkite pasirengę sustoti."
    },
    "ref": "KET Annex 1, sign 105"
  },
  {
    "id": "sig-031",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "w_slippery"
          ],
          "side": "right",
          "t": 0.5
        }
      ],
      "center": "broken",
      "caption": {
        "en": "In a settlement",
        "lt": "Gyvenvietėje"
      },
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "In a settlement, at what distance after this sign does the dangerous section usually begin?",
      "lt": "Kokiu atstumu už šio ženklo gyvenvietėje paprastai prasideda pavojingas ruožas?"
    },
    "a": [
      {
        "en": "50–100 m",
        "lt": "50–100 m"
      },
      {
        "en": "150–300 m",
        "lt": "150–300 m"
      },
      {
        "en": "Right at the sign",
        "lt": "Iškart ties ženklu"
      }
    ],
    "c": 0,
    "why": {
      "en": "Warning signs 101–137, 150 and 151 are placed 50–100 m before the hazard in settlements and 150–300 m before it outside settlements. A “Distance to object” plate gives the exact distance instead.",
      "lt": "Įspėjamieji ženklai Nr. 101–137, 150, 151 gyvenvietėje statomi už 50–100 m, ne gyvenvietėje – už 150–300 m iki pavojingo ruožo. Jei yra lentelė „Atstumas iki objekto“, ruožas prasideda už lentelėje nurodyto atstumo."
    },
    "ref": "KET Annex 1, I ch., p.2; sign 119"
  },
  {
    "id": "sig-032",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "w_curveR"
          ],
          "side": "right",
          "t": 0.5
        }
      ],
      "center": "solid",
      "caption": {
        "en": "Outside a settlement",
        "lt": "Ne gyvenvietėje"
      },
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "Outside a settlement, how far ahead is the bend this sign warns about?",
      "lt": "Kokiu atstumu ne gyvenvietėje yra vingis, apie kurį įspėja šis ženklas?"
    },
    "a": [
      {
        "en": "50–100 m",
        "lt": "50–100 m"
      },
      {
        "en": "150–300 m",
        "lt": "150–300 m"
      },
      {
        "en": "500–1000 m",
        "lt": "500–1000 m"
      }
    ],
    "c": 1,
    "why": {
      "en": "Outside settlements, warning signs are placed 150–300 m before the dangerous section. Sign 113 warns of a sharp or poorly visible bend to the right. Adjust your speed before entering it.",
      "lt": "Ne gyvenvietėje įspėjamieji ženklai statomi 150–300 m iki pavojingo ruožo. Ženklas Nr. 113 įspėja apie mažo spindulio ar riboto matomumo vingį į dešinę. Greitį sumažinkite prieš įvažiuodami į jį."
    },
    "ref": "KET Annex 1, I ch., p.2; sign 113"
  },
  {
    "id": "sig-033",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "w_works",
            "plate:150 m"
          ],
          "side": "right",
          "t": 0.5
        }
      ],
      "center": "broken",
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "Where does the road works section begin?",
      "lt": "Kur prasideda kelio darbų ruožas?"
    },
    "a": [
      {
        "en": "Right at the sign",
        "lt": "Iškart ties ženklu"
      },
      {
        "en": "The plate shows the length of the works zone",
        "lt": "Ties ženklu; lentelė rodo darbų zonos ilgį"
      },
      {
        "en": "150 m after the sign, as shown on the plate",
        "lt": "Už 150 m nuo ženklo, kaip nurodyta lentelėje"
      }
    ],
    "c": 2,
    "why": {
      "en": "When a warning sign has the additional plate “Distance to object” (801), the dangerous section begins at the distance shown on the plate. Sign 106 warns of road works.",
      "lt": "Kai įspėjamasis ženklas naudojamas su papildoma lentele „Atstumas iki objekto“ (Nr. 801), pavojingas ruožas prasideda už lentelėje nurodyto atstumo. Ženklas Nr. 106 įspėja apie kelio darbus."
    },
    "ref": "KET Annex 1, I ch., p.2; signs 106, 801"
  },
  {
    "id": "sig-034",
    "topic": "signs",
    "scene": {
      "type": "x",
      "signs": [
        {
          "arm": "S",
          "s": [
            "w_minor"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "d": 150,
          "to": "S",
          "you": true
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "What does this warning sign tell you?",
      "lt": "Ką jums praneša šis įspėjamasis ženklas?"
    },
    "a": [
      {
        "en": "You are on the main road and it is crossed by a minor road",
        "lt": "Važiuojate pagrindiniu keliu, kurį kerta šalutinis kelias"
      },
      {
        "en": "You are approaching an equal intersection; give way to the right",
        "lt": "Artėjate prie lygiareikšmių kelių sankryžos – duokite kelią iš dešinės"
      },
      {
        "en": "Hospital ahead",
        "lt": "Priekyje ligoninė"
      }
    ],
    "c": 0,
    "why": {
      "en": "Warning sign 108 “Crossroads with a minor road” shows a thick line (your main road) crossed by a thin one (the minor road). Vehicles on the minor road must give way to you.",
      "lt": "Įspėjamasis ženklas Nr. 108 „Sankryža su šalutiniu keliu“ vaizduoja storą liniją (jūsų pagrindinį kelią), kurią kerta plona (šalutinis kelias). Šalutiniu keliu važiuojantieji privalo jums duoti kelią."
    },
    "ref": "KET Annex 1, sign 108"
  },
  {
    "id": "sig-035",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "w_minorR"
        ],
        [
          "w_minorL"
        ],
        [
          "w_minor"
        ]
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "Which sign warns that a minor road joins your main road from the right?",
      "lt": "Kuris ženklas įspėja, kad prie jūsų pagrindinio kelio iš dešinės prisijungia šalutinis kelias?"
    },
    "a": [
      {
        "en": "A",
        "lt": "A"
      },
      {
        "en": "B",
        "lt": "B"
      },
      {
        "en": "C",
        "lt": "C"
      }
    ],
    "c": 0,
    "why": {
      "en": "A is sign 109 “Side road on the right”: the thin line joins from the right. B (110) shows a side road on the left. C (108) shows a crossroads where the minor road crosses on both sides.",
      "lt": "A – ženklas Nr. 109 „Šalutinis kelias iš dešinės“: plona linija prisijungia iš dešinės. B (Nr. 110) – šalutinis kelias iš kairės. C (Nr. 108) – sankryža su šalutiniu keliu, kuris kerta pagrindinį kelią."
    },
    "ref": "KET Annex 1, signs 108–110"
  },
  {
    "id": "sig-036",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "w_rail_barrier"
        ],
        [
          "w_rail"
        ]
      ],
      "labels": [
        "A",
        "B"
      ],
      "hl": [
        "sign:1"
      ]
    },
    "q": {
      "en": "Which sign warns of a level crossing WITHOUT a barrier?",
      "lt": "Kuris ženklas įspėja apie geležinkelio pervažą BE užtvaro?"
    },
    "a": [
      {
        "en": "A",
        "lt": "A"
      },
      {
        "en": "B",
        "lt": "B"
      },
      {
        "en": "Both",
        "lt": "Abu"
      }
    ],
    "c": 1,
    "why": {
      "en": "B (a locomotive, sign 102) warns of a level crossing without a barrier. A (a fence, sign 101) warns of a crossing with a lifting barrier. At either crossing the train always has priority.",
      "lt": "B (garvežys, ženklas Nr. 102) įspėja apie pervažą be pakeliamojo užtvaro. A (tvorelė, Nr. 101) – apie pervažą su užtvaru. Abiem atvejais traukinys visada turi pirmenybę."
    },
    "ref": "KET Annex 1, signs 101, 102; p.168"
  },
  {
    "id": "sig-037",
    "topic": "signs",
    "scene": {
      "type": "rail",
      "lanes": [
        1,
        1
      ],
      "town": false,
      "items": [
        {
          "type": "rail",
          "x": 380
        },
        {
          "type": "sign",
          "x": 300,
          "s": [
            "railCross"
          ],
          "key": "rc",
          "size": 40
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 120,
          "to": "stop",
          "stopX": 255,
          "you": true,
          "kind": "quad",
          "n": 1
        }
      ],
      "hl": [
        "sign:rc"
      ]
    },
    "q": {
      "en": "There is no stop line or barrier at this crossing and a train is approaching. Where must you stop?",
      "lt": "Prie šios pervažos nėra nei „Stop“ linijos, nei užtvaro, o artėja traukinys. Kur privalote sustoti?"
    },
    "a": [
      {
        "en": "No closer than 10 m to the nearest rail",
        "lt": "Ne arčiau kaip 10 m nuo pirmojo bėgio"
      },
      {
        "en": "Right before the first rail",
        "lt": "Prieš pat pirmąjį bėgį"
      },
      {
        "en": "No closer than 2 m to the rail",
        "lt": "Ne arčiau kaip 2 m nuo bėgio"
      }
    ],
    "c": 0,
    "why": {
      "en": "The St Andrew’s cross (sign 138) marks a crossing without a barrier over a single-track railway. When giving way to a train you must stop before the STOP line, sign, light or barrier; if there are none, no closer than 10 m to the nearest rail.",
      "lt": "Andriejaus kryžius (ženklas Nr. 138) žymi pervažą be užtvaro per vienkelį geležinkelį. Praleisdami traukinį privalote sustoti prieš „Stop“ liniją, ženklą, šviesoforą ar užtvarą, o jei jų nėra, – ne arčiau kaip 10 m nuo pirmojo bėgio."
    },
    "ref": "KET p.170; Annex 1, sign 138"
  },
  {
    "id": "sig-038",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "residential"
        ]
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "After passing this sign, what is the maximum speed?",
      "lt": "Koks didžiausias leidžiamas greitis pravažiavus šį ženklą?"
    },
    "a": [
      {
        "en": "30 km/h",
        "lt": "30 km/h"
      },
      {
        "en": "20 km/h",
        "lt": "20 km/h"
      },
      {
        "en": "50 km/h",
        "lt": "50 km/h"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 552 “Residential zone” starts a zone where you may not drive faster than 20 km/h and overtaking is forbidden. Pedestrians may walk anywhere on the carriageway and have priority over vehicles.",
      "lt": "Ženklas Nr. 552 „Gyvenamoji zona“ žymi zoną, kurioje draudžiama važiuoti greičiau kaip 20 km/h ir lenkti. Pėstieji gali eiti visa važiuojamąja dalimi ir turi pirmumo teisę prieš transporto priemones."
    },
    "ref": "KET p.175–176; Annex 1, sign 552"
  },
  {
    "id": "sig-039",
    "topic": "signs",
    "scene": {
      "type": "t",
      "missing": "N",
      "walk": true,
      "signs": [
        {
          "arm": "S",
          "s": [
            "residentialEnd"
          ]
        }
      ],
      "v": [
        {
          "id": "A",
          "arm": "S",
          "to": "R",
          "you": true,
          "signal": "R",
          "n": 2
        },
        {
          "id": "B",
          "arm": "W",
          "to": "S",
          "color": "blue",
          "n": 1
        }
      ],
      "hl": [
        "sign:S"
      ]
    },
    "q": {
      "en": "You are leaving a residential zone. Car B is on the road you are entering. Who goes first?",
      "lt": "Išvažiuojate iš gyvenamosios zonos. Automobilis B važiuoja keliu, į kurį įsukate. Kas važiuoja pirmas?"
    },
    "a": [
      {
        "en": "You, because B is on your left",
        "lt": "Jūs, nes B yra kairėje"
      },
      {
        "en": "You, because you are turning right",
        "lt": "Jūs, nes sukate į dešinę"
      },
      {
        "en": "Car B; when leaving a residential zone you must give way",
        "lt": "Automobilis B – išvažiuodami iš gyvenamosios zonos privalote duoti kelią"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 553 marks the end of the residential zone. When you enter a road from a residential zone you must give way to vehicles on that road and to pedestrians whose path you cross. The right-hand rule does not apply here.",
      "lt": "Ženklas Nr. 553 žymi gyvenamosios zonos pabaigą. Įvažiuodami į kelią iš gyvenamosios zonos privalote duoti kelią juo artėjančioms transporto priemonėms ir pėstiesiems, kurių kryptį kertate. Dešinės rankos taisyklė čia netaikoma."
    },
    "ref": "KET p.177; Annex 1, sign 553"
  },
  {
    "id": "sig-040",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "motorway"
          ],
          "side": "right",
          "t": 0.5
        }
      ],
      "center": "solid",
      "objects": [
        {
          "t": 0.3,
          "color": "grey"
        }
      ],
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "You drive a B1 quadricycle. May you enter the road that starts at this “Motorway” sign?",
      "lt": "Vairuojate B1 kategorijos keturratį. Ar galite įvažiuoti į kelią, prasidedantį ženklu „Automagistralė“?"
    },
    "a": [
      {
        "en": "No, all kinds of quadricycles are banned from motorways and expressways",
        "lt": "Ne, visų rūšių keturračiams važiuoti automagistralėmis ir greitkeliais draudžiama"
      },
      {
        "en": "Yes, if it can reach at least 60 km/h",
        "lt": "Taip, jei jis gali važiuoti bent 60 km/h greičiu"
      },
      {
        "en": "Yes, but only in the right-hand lane",
        "lt": "Taip, bet tik dešiniąja juosta"
      }
    ],
    "c": 0,
    "why": {
      "en": "KET p.174.1 allows only cars, motorcycles and tricycles (with or without trailers) able to do at least 60 km/h on roads marked “Motorway” (501) or “Expressway” (555). Pedestrians, bicycles, mopeds and all kinds of quadricycles are banned, whatever their speed.",
      "lt": "KET 174.1 p. keliais, pažymėtais ženklais „Automagistralė“ (Nr. 501) ar „Automobilių kelias“ (Nr. 555), leidžia važiuoti tik automobiliams, motociklams ir triračiams (su priekabomis ar be jų), galintiems važiuoti ne mažesniu kaip 60 km/h greičiu. Pėstiesiems, dviračiams, mopedams ir visų rūšių keturračiams čia judėti draudžiama, nesvarbu, kokiu greičiu jie gali važiuoti."
    },
    "ref": "KET p.174.1; Annex 1, sign 501"
  },
  {
    "id": "sig-041",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "motorway"
          ],
          "side": "right",
          "t": 0.5
        }
      ],
      "center": "solid",
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "Which manoeuvre is forbidden on the road starting at this sign?",
      "lt": "Kuris manevras draudžiamas kelyje, prasidedančiame šiuo ženklu?"
    },
    "a": [
      {
        "en": "Changing lanes",
        "lt": "Persirikiuoti"
      },
      {
        "en": "Reversing",
        "lt": "Važiuoti atbuline eiga"
      },
      {
        "en": "Using dipped headlights in daytime",
        "lt": "Dieną važiuoti įjungus artimąsias šviesas"
      }
    ],
    "c": 1,
    "why": {
      "en": "On motorways and expressways it is forbidden to reverse and to make U-turns, except at specially marked turning places. Stopping or parking outside designated areas and towing with a flexible rope are also banned. Lane changes are allowed when safe.",
      "lt": "Automagistralėse ir greitkeliuose draudžiama važiuoti atbuline eiga ir apsisukti, išskyrus specialiai pažymėtas apsisukimo vietas. Taip pat draudžiama sustoti ar stovėti ne tam skirtose vietose ir vilkti lanksčia vilktimi. Persirikiuoti, kai saugu, leidžiama."
    },
    "ref": "KET p.174.2–174.5"
  },
  {
    "id": "sig-042",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "main"
        ]
      ],
      "caption": {
        "en": "The painted line on your lane shows a STOP line, but the sign at the junction is this one",
        "lt": "Jūsų juostoje nubrėžta „Stop“ linija, tačiau sankryžoje pastatytas šis ženklas"
      },
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "The road marking and the sign contradict each other. Which do you follow?",
      "lt": "Kelio ženklinimas ir kelio ženklas prieštarauja vienas kitam. Kuo vadovaujatės?"
    },
    "a": [
      {
        "en": "The road marking",
        "lt": "Kelio ženklinimu"
      },
      {
        "en": "Whichever is stricter",
        "lt": "Tuo, kuris griežtesnis"
      },
      {
        "en": "The road sign",
        "lt": "Kelio ženklu"
      }
    ],
    "c": 2,
    "why": {
      "en": "KET p.8: if the requirements of a road sign and road marking differ, you must follow the road sign. A traffic controller’s instructions override both, and variable-message signs take precedence where they are installed.",
      "lt": "KET 8 p.: jeigu kelio ženklo ir kelio ženklinimo reikalavimai skiriasi, reikia vadovautis kelio ženklu. Reguliuotojo nurodymai turi pirmenybę prieš abu, o kintamos informacijos ženklai – ten, kur jie įrengti."
    },
    "ref": "KET p.8"
  },
  {
    "id": "sig-043",
    "topic": "signs",
    "scene": {
      "type": "road",
      "lanes": [
        2,
        1
      ],
      "center": "solid",
      "laneLine": "broken",
      "items": [
        {
          "type": "sign",
          "x": 110,
          "s": [
            "busLane"
          ],
          "key": "bl"
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 170,
          "lane": 1,
          "to": "S",
          "you": true
        },
        {
          "x": 330,
          "lane": 0,
          "kind": "bus"
        }
      ],
      "hl": [
        "sign:bl"
      ]
    },
    "q": {
      "en": "The right lane is a bus lane marked “A”. May you drive straight on along it in your car?",
      "lt": "Dešinioji juosta – maršrutinio transporto juosta, pažymėta „A“. Ar galite ja važiuoti tiesiai lengvuoju automobiliu?"
    },
    "a": [
      {
        "en": "No; you may enter it only to turn right where it is not separated by a solid line",
        "lt": "Ne; į ją galima persirikiuoti tik prieš posūkį į dešinę, kai ji neatskirta ištisine linija"
      },
      {
        "en": "Yes, when there is no bus behind you",
        "lt": "Taip, kai už jūsų nėra autobuso"
      },
      {
        "en": "Yes, at night",
        "lt": "Taip, naktį"
      }
    ],
    "c": 0,
    "why": {
      "en": "Vehicles other than route transport may not drive in an “A” lane. The exception is when the lane is at the right edge and not separated by a solid line: before turning right you must move into it, and you may use it to pass a vehicle that has stopped to turn left.",
      "lt": "Ne maršrutinėms transporto priemonėms juosta „A“ važiuoti draudžiama. Kai ji yra dešiniajame krašte ir neatskirta ištisine linija, prieš posūkį į dešinę į ją privalote persirikiuoti, o apvažiuodami į kairę sukti sustojusią transporto priemonę – galite."
    },
    "ref": "KET p.181, p.182; Annex 1, sign 523"
  },
  {
    "id": "sig-044",
    "topic": "signs",
    "scene": {
      "type": "road",
      "lanes": [
        1,
        1
      ],
      "center": "broken",
      "items": [
        {
          "type": "busstop",
          "x": 380
        },
        {
          "type": "sign",
          "x": 340,
          "s": [
            "busStop"
          ],
          "key": "bs",
          "size": 30
        },
        {
          "type": "dim",
          "x1": 300,
          "x2": 340,
          "text": "15 m",
          "y": 262
        }
      ],
      "v": [
        {
          "id": "A",
          "x": 120,
          "to": "stop",
          "stopX": 300,
          "you": true
        }
      ],
      "hl": [
        "sign:bs"
      ]
    },
    "q": {
      "en": "Near this stop sign, where is it forbidden to stop if it would obstruct buses?",
      "lt": "Kur prie šio stotelės ženklo draudžiama sustoti, jei tai kliudytų maršrutiniam transportui?"
    },
    "a": [
      {
        "en": "Only within 5 m of the sign",
        "lt": "Tik arčiau kaip 5 m nuo ženklo"
      },
      {
        "en": "In the stop bay and closer than 15 m to it (or to the sign if there is no bay)",
        "lt": "Stotelės aikštelėje ir arčiau kaip 15 m nuo jos (jei aikštelės nėra – nuo ženklo „Stotelė“)"
      },
      {
        "en": "Stopping near bus stops is always allowed",
        "lt": "Prie stotelių sustoti visada leidžiama"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 548 “Stop” marks a route transport stop. KET p.150.9 forbids stopping in the stop bay and closer than 15 m to it (or to the sign if there is no bay) if it would obstruct route transport.",
      "lt": "Ženklas Nr. 548 „Stotelė“ žymi maršrutinio transporto sustojimo vietą. KET 150.9 p. draudžia sustoti stotelės aikštelėje ir arčiau kaip 15 m nuo jos (kai aikštelės nėra, – nuo ženklo), jeigu tai kliudytų maršrutiniam transportui."
    },
    "ref": "KET p.150.9; Annex 1, sign 548"
  },
  {
    "id": "sig-045",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "noHorn"
          ],
          "side": "right",
          "t": 0.45
        }
      ],
      "center": "broken",
      "objects": [
        {
          "t": 0.28,
          "color": "green"
        }
      ],
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "When may you use the horn in the zone of this sign?",
      "lt": "Kada šio ženklo zonoje galima naudoti garso signalą?"
    },
    "a": [
      {
        "en": "Never, even in danger",
        "lt": "Niekada, net ir pavojaus atveju"
      },
      {
        "en": "When overtaking",
        "lt": "Lenkiant"
      },
      {
        "en": "Only to avoid a road accident",
        "lt": "Tik siekiant išvengti eismo įvykio"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 331 “No sound signals” bans the horn except when it is needed to avoid an accident. A horn to warn the driver you are overtaking is allowed only outside settlements, and not where this sign applies.",
      "lt": "Ženklas Nr. 331 „Naudoti garso signalą draudžiama“ draudžia garso signalus, išskyrus atvejus, kai siekiama išvengti eismo įvykio. Įspėti lenkiamą vairuotoją garso signalu galima tik ne gyvenvietėje ir ne šio ženklo zonoje."
    },
    "ref": "KET Annex 1, sign 331; p.88–89"
  },
  {
    "id": "sig-046",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "w_deer"
        ],
        [
          "w_bumps"
        ],
        [
          "w_twoway"
        ]
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "hl": [
        "sign:2"
      ]
    },
    "q": {
      "en": "Which sign warns that two-way traffic begins?",
      "lt": "Kuris ženklas įspėja apie dvipusio eismo pradžią?"
    },
    "a": [
      {
        "en": "A",
        "lt": "A"
      },
      {
        "en": "B",
        "lt": "B"
      },
      {
        "en": "C",
        "lt": "C"
      }
    ],
    "c": 2,
    "why": {
      "en": "C (two opposite arrows, sign 126) warns of the start of a section with oncoming traffic, for example after a one-way section. A (131) warns of wild animals and B (120) of an uneven road.",
      "lt": "C (dvi priešingų krypčių rodyklės, ženklas Nr. 126) įspėja apie ruožo su priešpriešiniu eismu pradžią, pvz., pasibaigus vienpusiam eismui. A (Nr. 131) – laukiniai gyvūnai, B (Nr. 120) – nelygus kelias."
    },
    "ref": "KET Annex 1, signs 120, 126, 131"
  },
  {
    "id": "sig-047",
    "topic": "signs",
    "scene": {
      "type": "view",
      "signs": [
        {
          "s": [
            "w_lights"
          ],
          "side": "right",
          "t": 0.5
        }
      ],
      "center": "broken",
      "light": {
        "state": "off",
        "t": 0.1
      },
      "hl": [
        "sign:right"
      ]
    },
    "q": {
      "en": "What does this warning sign indicate?",
      "lt": "Ką nurodo šis įspėjamasis ženklas?"
    },
    "a": [
      {
        "en": "A level crossing with flashing lights",
        "lt": "Geležinkelio pervaža su švyturiais"
      },
      {
        "en": "An intersection, crossing or section regulated by traffic lights ahead",
        "lt": "Priekyje šviesoforais reguliuojama sankryža, perėja ar kelio ruožas"
      },
      {
        "en": "Road works with temporary lights only",
        "lt": "Tik kelio darbai su laikinais šviesoforais"
      }
    ],
    "c": 1,
    "why": {
      "en": "Sign 112 “Traffic lights” warns of an intersection, pedestrian crossing or road section where traffic is regulated by lights. It is especially useful where the lights are hard to see, for example behind a bend.",
      "lt": "Ženklas Nr. 112 „Šviesoforas“ įspėja apie sankryžą, pėsčiųjų perėją ar kelio ruožą, kuriame eismas reguliuojamas šviesoforais. Jis ypač naudingas, kai šviesoforas sunkiai matomas, pvz., už vingio."
    },
    "ref": "KET Annex 1, sign 112"
  },
  {
    "id": "sig-048",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "parking"
        ]
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "What does this sign indicate?",
      "lt": "Ką nurodo šis ženklas?"
    },
    "a": [
      {
        "en": "A police station",
        "lt": "Policijos nuovadą"
      },
      {
        "en": "A place where parking is prohibited",
        "lt": "Vietą, kur stovėti draudžiama"
      },
      {
        "en": "A parking place",
        "lt": "Stovėjimo vietą"
      }
    ],
    "c": 2,
    "why": {
      "en": "Sign 528 “Parking place” (a white P on blue) marks a place where vehicles may park. Parking is forbidden by sign 333 (a blue disc with a red border and one diagonal stripe).",
      "lt": "Ženklas Nr. 528 „Stovėjimo vieta“ (balta P raidė mėlyname fone) žymi transporto priemonių stovėjimo vietą. Stovėti draudžia ženklas Nr. 333 (mėlynas skritulys raudonu apvadu su viena įstriža juosta)."
    },
    "ref": "KET Annex 1, sign 528"
  },
  {
    "id": "sig-049",
    "topic": "signs",
    "scene": {
      "type": "signs",
      "signs": [
        [
          "noOvertakeEnd"
        ],
        [
          "endAll"
        ],
        [
          "speedEnd:70"
        ]
      ],
      "labels": [
        "A",
        "B",
        "C"
      ],
      "hl": [
        "sign:0"
      ]
    },
    "q": {
      "en": "Which sign ends ONLY the no-overtaking zone?",
      "lt": "Kuris ženklas panaikina TIK draudimą lenkti?"
    },
    "a": [
      {
        "en": "A",
        "lt": "A"
      },
      {
        "en": "B",
        "lt": "B"
      },
      {
        "en": "C",
        "lt": "C"
      }
    ],
    "c": 0,
    "why": {
      "en": "A is sign 326 “End of no-overtaking zone”. B (336) ends all zone restrictions, overtaking and speed included. C (330) ends only the 70 km/h speed limit.",
      "lt": "A – ženklas Nr. 326 „Lenkimo draudimo pabaiga“. B (Nr. 336) panaikina visų galiojimo zoną turinčių ženklų apribojimus, tarp jų lenkimo ir greičio. C (Nr. 330) baigia tik 70 km/h greičio apribojimą."
    },
    "ref": "KET Annex 1, signs 326, 330, 336"
  }
]);
