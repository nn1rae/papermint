import type { CaseDefinition } from '../src/engine/types';

export const CASE_10: CaseDefinition = {
  "id": "haverthwick-bellglass-2027",
  "title": "She Opens When She Likes",
  "clientOrganisation": "Haverthwick Glasshouses",
  "clientSector": "Victorian glasshouse garden",
  "supplierName": "Quillfrond Controls Ltd",
  "proposedService": "Bellglass: glasshouse climate, plant records and timed night entry",
  "dataHeldSummary": "Names and addresses of night visitors, records of 4,100 plants, and control of heat, vents, mist and the gate",
  "contractValueSummary": "£84,000 over three years",
  "decisionDeadlineSummary": "Friday 10 September 2027, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "In a glasshouse in Hull a plant called Boadicea is about to open for the first time. She will flower for two nights and smell of something dead. The head grower trusts a stick. The supplier trusts a camera. Her old apprentice is sitting outside in a van, the night keeper is losing his job, and the queue in the yard cannot agree about the smell. The garden has to decide by Friday who will look after her.",
  "managerName": "Theodora Keelby",
  "managerRole": "Director",
  "schedule": {
    "days": [
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY"
    ],
    "slotsPerDay": 3,
    "slotLabels": [
      "08:00 STICK",
      "13:00 MIST",
      "19:00 QUEUE"
    ],
    "finalDayLabels": ["08:00 STICK", "13:00 MIST", "16:30 QUEUE"]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Tropic House",
      "kindLabel": "GLASS · TWO TITANS",
      "city": "Hull",
      "summary": "Banana leaves the size of doors, a narrow path and a green bud taller than the Director.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Boiler Room",
      "kindLabel": "ONE CHAIR · ONE THERMOMETER",
      "city": "Hull",
      "summary": "Warm pipes, a night book and a shelf of poetry behind the grease.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "The Yard",
      "kindLabel": "THE QUEUE",
      "city": "Hull",
      "summary": "Folding chairs along a brick wall. Everybody has an opinion.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Quillfrond",
      "kindLabel": "SUPPLIER",
      "city": "Selby",
      "summary": "A big screen with a plant on it and a van that is usually somewhere else.",
      "tileAccent": "ultraviolet"
    }
  ],
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04",
    "doc-05",
    "doc-06",
    "doc-07",
    "doc-08",
    "doc-09",
    "doc-10"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Before She Opens",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "06 Sep 2027",
      "author": "Theodora Keelby",
      "fromRole": "Theodora Keelby, Director",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Quillfrond Controls Ltd, Selby"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Bellglass: glasshouse climate, plant records and timed night entry"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£84,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 10 September 2027, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The plant",
          "text": "We have a titan arum in bud for the first time in the garden’s 158 years. She is called Boadicea. When she opens she will be taller than I am, she will smell of something dead, and it will all be over in two nights. There are people at the gate already. Some have brought chairs."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The proposal",
          "text": "Quillfrond wants to run the houses for us with a system called Bellglass. It has kept our plant records since January, the heat, vents and mist since 1 July, and the evening gate since 3 August, all on trial. If we sign on Friday it will run the night opening too, from Saturday."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The two heights",
          "text": "Rosalia Hebblewick, our head grower, measures the bud each morning with a stick. Quillfrond measures it with a camera. This morning she said 2.04 metres and they said 3.09. She measures from the soil and they measure from the floor, so I am told that both are right."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The people",
          "text": "You should know how we stand with each other. Jude Ollerenshaw was Rosalia’s apprentice for five years, and then he went to work for Quillfrond. She has not said his name since. Zbigniew Torbicz has kept the boilers at night for twenty-one years, and his post ends this month if we sign. Constance Plimsaul has drawn the plants here every day since January. She sees most things and mentions about half."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The smell",
          "text": "Everybody asks me about the smell. I have had eggs, cabbage, old drains and an uncle in Goole. Adaeze has a box of cards from visitors. I have a cold and cannot help."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The question",
          "text": "Should we sign with Quillfrond on Friday? Tell us yes, no, or yes with conditions. This is about three years and not one flower. Yes means that they start on Saturday. Yes with conditions means that we can rely on what they tell us, and that they start when the faults are mended. No means that we cannot rely on it, and we go on without them. If something cannot wait until Friday, put it at the top of your report and I will act on it the same hour. Ask for any paper you like and speak to anybody. You will not have time for all of it, and nor will she."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Bellglass",
      "subtitle": "Answers from Quillfrond Controls Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "27 Aug 2027",
      "author": "Ivo Lonsborough",
      "respondentOrg": "Quillfrond Controls Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Ivo Lonsborough, managing director, 27 August 2027. True to the best of my knowledge."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "CLI-01",
          "domain": "Climate",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · CLI-01 question",
            "text": "How do you know that the houses are at the right temperature?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · CLI-01 response",
            "text": "Our probes are right to within half a degree."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · CLI-01 notes",
            "text": "We compared them with your keeper’s thermometer in July."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "CLI-02",
          "domain": "Climate",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · CLI-02 question",
            "text": "Why has the Tropic House been cooler on some evenings in August?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · CLI-02 response",
            "text": "Warm air leaves when the Yard door is opened for evening visitors."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · CLI-02 notes",
            "text": "It comes back to 25 degrees within the hour or so."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "CLI-03",
          "domain": "Climate",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · CLI-03 question",
            "text": "Why is the garden burning more gas than last summer?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · CLI-03 response",
            "text": "The night keeper continues to light the existing boiler as a routine measure."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · CLI-03 notes",
            "text": "The heat pumps do not need it."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "WAT-01",
          "domain": "Water",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · WAT-01 question",
            "text": "How is the mist made safe for people to breathe?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · WAT-01 response",
            "text": "All mist water passes under an ultraviolet lamp first."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · WAT-01 notes",
            "text": "The lamp has run without a fault since 1 July."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "PLA-01",
          "domain": "The plant",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · PLA-01 question",
            "text": "When will the titan arum open?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · PLA-01 response",
            "text": "On the night of Saturday 11 September."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · PLA-01 notes",
            "text": "The camera records plant height to the nearest centimetre each morning."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "PLA-02",
          "domain": "Plant records",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · PLA-02 question",
            "text": "How do you know which plant is which?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · PLA-02 response",
            "text": "Every plant has its own tag, so its history goes wherever the plant goes."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · PLA-02 notes",
            "text": "The records were loaded in January from the garden’s own ledger."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "SYS-01",
          "domain": "System",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · SYS-01 question",
            "text": "What happens when you update the system?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · SYS-01 response",
            "text": "Updates are kept away from events. September’s will be finished two nights before the plant opens."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · SYS-01 notes",
            "text": "The August update went in as planned."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "SYS-02",
          "domain": "Alerts",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · SYS-02 question",
            "text": "Will a smelly plant set off the alarms?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · SYS-02 response",
            "text": "No. Bloom mode quiets the smell alerts from the plant and leaves every safety alert on."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · SYS-02 notes",
            "text": "It will be on from 30 August. The engineer’s handbook explains the settings."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "ENT-01",
          "domain": "Night entry",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · ENT-01 question",
            "text": "How many people will be in the Tropic House at once?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · ENT-01 response",
            "text": "Never more than 60. Each visit lasts 20 minutes."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · ENT-01 notes",
            "text": "Parties of 60 go in every 20 minutes."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "ENT-02",
          "domain": "Night entry",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · ENT-02 question",
            "text": "Could one ticket be used twice?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · ENT-02 response",
            "text": "No. The gate refuses a ticket that has been used."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · ENT-02 notes",
            "text": "Card payments are taken by the garden’s own till, so we never see a card number."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "DAT-01",
          "domain": "Visitors",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · DAT-01 question",
            "text": "What do you do with visitors’ names and addresses?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · DAT-01 response",
            "text": "They are used for entry and for nothing else."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · DAT-01 notes",
            "text": "They are kept in the United Kingdom."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "OWN-01",
          "domain": "Ownership",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns you, and do they take part in the service?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "Ambermoor Heat holds a majority of the shares."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "Ambermoor Heat has no role in the operation of the houses."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "Water, Heat, Air and Gate",
      "subtitle": "How Bellglass is joined to the houses",
      "categoryLabel": "SYSTEM PLAN",
      "date": "02 Aug 2027",
      "author": "Jude Ollerenshaw",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Haverthwick Glasshouses with Bellglass, as fitted. Drawn by J. Ollerenshaw, 2 August 2027."
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 552,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone COMING IN",
          "label": "COMING IN",
          "sublabel": "Water, power and air",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 512
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone PLANT ROOM",
          "label": "PLANT ROOM",
          "sublabel": "Behind the Tropic House",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 512
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone GOING OUT",
          "label": "GOING OUT",
          "sublabel": "To the houses and beyond",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 512
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Town water",
          "label": "Town water",
          "sublabel": "Hull mains, chalk",
          "nodeType": "external",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Rain tank",
          "label": "Rain tank",
          "sublabel": "6,000 litres, in the warm",
          "nodeType": "data",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Heat pumps",
          "label": "Heat pumps",
          "sublabel": "Electric, 96 kW",
          "nodeType": "external",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Air heads 1, 2 and 3",
          "label": "Air heads 1, 2 and 3",
          "sublabel": "Smell and damp, indoors",
          "nodeType": "edge",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Air head 4",
          "label": "Air head 4",
          "sublabel": "Natural gas, boiler lobby",
          "nodeType": "edge",
          "x": 30,
          "y": 440,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b1",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Ultraviolet lamp",
          "label": "Ultraviolet lamp",
          "sublabel": "On at all hours",
          "nodeType": "compute",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b2",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Rain pump",
          "label": "Rain pump",
          "sublabel": "Runs on demand",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b3",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box House controller",
          "label": "House controller",
          "sublabel": "10.60.1.10",
          "nodeType": "compute",
          "x": 386,
          "y": 256,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Alert box",
          "label": "Alert box",
          "sublabel": "10.60.1.14",
          "nodeType": "ops",
          "x": 386,
          "y": 348,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b5",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Exit lamps",
          "label": "Exit lamps",
          "sublabel": "On their own batteries",
          "nodeType": "ops",
          "x": 386,
          "y": 440,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Mist valve, side A",
          "label": "Mist valve, side A",
          "sublabel": "To the mist nozzles",
          "nodeType": "edge",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Mist valve, side B",
          "label": "Mist valve, side B",
          "sublabel": "To the mist nozzles",
          "nodeType": "edge",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c3",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Bellglass office",
          "label": "Bellglass office",
          "sublabel": "Selby, 203.0.113.60",
          "nodeType": "external",
          "x": 756,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c4",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Duty phone",
          "label": "Duty phone",
          "sublabel": "Quillfrond, all hours",
          "nodeType": "client",
          "x": 756,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c5",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Yard gate",
          "label": "Yard gate",
          "sublabel": "Tickets read here",
          "nodeType": "client",
          "x": 756,
          "y": 440,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link To the lamp",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "To the lamp",
          "protocol": "Pipe"
        },
        {
          "id": "e-02",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link From the lamp",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "From the lamp",
          "protocol": "Pipe"
        },
        {
          "id": "e-03",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Link From the tank",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "From the tank",
          "protocol": "Pipe"
        },
        {
          "id": "e-04",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link From the pump",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "From the pump",
          "protocol": "Pipe"
        },
        {
          "id": "e-05",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link Heat asked for",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Heat asked for",
          "protocol": "Cable"
        },
        {
          "id": "e-06",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link House log",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "House log",
          "protocol": "Internet"
        },
        {
          "id": "e-07",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Link Readings",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Readings",
          "protocol": "Cable"
        },
        {
          "id": "e-08",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Link Alerts",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Alerts",
          "protocol": "Phone"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p28",
          "contextLabel": "Plan · Note on mist",
          "text": "The mist valve takes from one side at a time. The rain side was fitted for the ferns, which dislike hard water."
        },
        {
          "pinId": "d03-p29",
          "contextLabel": "Plan · Note on heads",
          "text": "All four air heads report through the alert box."
        },
        {
          "pinId": "d03-p30",
          "contextLabel": "Plan · Note on power",
          "text": "The exit lamps have batteries. The pool fountain, the pumps and the gate have none and stop when the mains stops."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "policy",
      "code": "RULE-04",
      "title": "Rules of the Houses",
      "subtitle": "What is kept, what is shut and who may touch it",
      "categoryLabel": "GARDEN RULES",
      "date": "02 Mar 2026",
      "author": "Theodora Keelby",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "contextLabel": "Rules · Edition",
          "text": "Nineteenth edition, 2 March 2026"
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "contextLabel": "Rules · Keeper",
          "text": "The Director"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "contextLabel": "Rules · Review",
          "text": "Every spring, before the hoses come out"
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "contextLabel": "Rules · Posted",
          "text": "On the potting shed door, under the calendar"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "People",
          "clauses": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Rules · Opening days",
              "text": "The garden is closed to visitors on Mondays."
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Rules · Tropic House limit",
              "text": "Not more than 90 people may be in the Tropic House at one time. The path is narrow and there are two ways out. Fire assessment, 2 March 2026."
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Rules · Night keeper",
              "text": "A keeper is on site from sunset to sunrise."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Plants",
          "clauses": [
            {
              "pinId": "d04-p08",
              "contextLabel": "Rules · Titan warmth",
              "text": "A titan arum in bud is kept at 22 degrees or above, night and day. A cold night can stop her opening at all."
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Rules · Lent plants",
              "text": "Some of our plants are lent to us. The lender’s terms come first, in all things."
            },
            {
              "pinId": "d04-p10",
              "contextLabel": "Rules · Labels",
              "text": "The label goes in the pot."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Heat",
          "clauses": [
            {
              "pinId": "d04-p11",
              "contextLabel": "Rules · Old boiler",
              "text": "The old boiler is there in case the heat pumps fall short. Only the night keeper lights it."
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Rules · Gas",
              "text": "If you smell gas, shut the red valve, clear the building and ring the gas emergency service from the street."
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Rules · Roof gear",
              "text": "Each roof vent has a brass wheel. The wheels are to be greased at Easter."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Animals",
          "clauses": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Rules · Mulch",
              "text": "The cat may go anywhere except the Lily House. He knows why."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "certificate",
      "code": "TEST-05",
      "title": "Night Opening Test Statement",
      "subtitle": "With descriptions of the pictures for screen readers",
      "categoryLabel": "TEST STATEMENT",
      "date": "20 Aug 2027",
      "author": "Quillfrond Controls Ltd",
      "issuerName": "Quillfrond Controls Ltd",
      "standardTitle": "Exit lamps and gate with the mains switched off",
      "certificateNumberPin": {
        "pinId": "d05-p01",
        "contextLabel": "Test · Number",
        "text": "QC-NOT-0817"
      },
      "registeredEntityPin": {
        "pinId": "d05-p02",
        "contextLabel": "Test · Place",
        "text": "Haverthwick Glasshouses, Hull. Lily House and Tropic House."
      },
      "scopeStatementPin": {
        "pinId": "d05-p03",
        "contextLabel": "Test · Result",
        "text": "On Tuesday 17 August 2027 the mains was switched off at 22:30 with eleven people on the night route. The exit lamps stayed lit for the full 60 minutes. The gate opened by hand."
      },
      "coveredLocationsPin": {
        "pinId": "d05-p04",
        "contextLabel": "Test · Pictures 1 to 3",
        "text": "Picture 1: eleven people in coats at the Yard gate. Picture 2: the main switch, in the off position, with a thumb. Picture 3: the exit sign over the Tropic House door."
      },
      "validityDatesPin": {
        "pinId": "d05-p05",
        "contextLabel": "Test · Picture 4",
        "text": "Picture 4, given as 23:20 on 17 August: the Lily House with its exit lamps lit. In the pool is one giant lily flower, open, deep pink all through. The fountain beside it is playing."
      },
      "accreditationNotePin": {
        "pinId": "d05-p06",
        "contextLabel": "Test · Sign-off",
        "text": "Tested by our own staff, with the garden’s night keeper present."
      },
      "signatory": "Ivo Lonsborough, managing director"
    },
    {
      "id": "doc-06",
      "kind": "notes",
      "code": "QUEUE-06",
      "title": "Queue Marshal’s Notes",
      "subtitle": "The preview and the first five days of the queue",
      "categoryLabel": "QUEUE NOTES",
      "date": "05 Sep 2027",
      "author": "Gulliver Stainthorpe",
      "meetingLocation": "The Yard gate, on an upturned pot",
      "attendeesPin": {
        "pinId": "d06-p01",
        "contextLabel": "Queue · Title line",
        "text": "G. Stainthorpe, marshal, second-year student of English. Whistle, clicker, umbrella."
      },
      "agendaItems": [
        {
          "heading": "Friends’ preview, Saturday 28 August",
          "entries": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Queue · Ribbons",
              "text": "Parties of 15, a ribbon for each. I counted them in and out at the Tropic House door. Nobody was asked to leave."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Queue · Red ribbons",
              "text": "Red in at 18:00. The last one out at 18:50."
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Queue · Blue ribbons",
              "text": "Blue in at 18:20. The last one out at 19:12. A lady had stopped to sing to the plant."
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Queue · Yellow ribbons",
              "text": "Yellow in at 18:40. The last one out at 19:28."
            }
          ]
        },
        {
          "heading": "The queue, from Wednesday 1 September",
          "entries": [
            {
              "pinId": "d06-p06",
              "contextLabel": "Queue · Hours",
              "text": "The queue may look at the bud from 18:00 to 21:00 each evening. It waits in the yard, along the boiler lobby wall, and goes in by the Yard door."
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Queue · Smells in the yard",
              "text": "Thursday. I asked the queue what it could smell. Eggs, eggs, cabbage, eggs, and “my first flat”. The eggs were all standing at the lobby end. It is the most anybody has got out of a wall."
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Queue · Smells inside",
              "text": "Friday. I asked nine people who were standing right beside her. Not one could smell anything. A boy cried."
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Queue · Old ticket",
              "text": "Sunday, 20:15. I tried ticket 0212 a second time to see what the gate would do. It said USED and would not open. I had to go round."
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Queue · Marriage",
              "text": "Two people who disagreed about cabbage on Thursday came back on Sunday together."
            }
          ]
        },
        {
          "heading": "Things people ask",
          "entries": [
            {
              "pinId": "d06-p11",
              "contextLabel": "Queue · Commonest question",
              "text": "“Is it open yet?” I have started keeping a tally. 611."
            },
            {
              "pinId": "d06-p12",
              "contextLabel": "Queue · Mulch in the queue",
              "text": "Mulch goes in and out through the bars of the gate. Children ask if he has a ticket. I say that he has a season."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d06-p13",
          "contextLabel": "Queue · To do",
          "text": "More pots to sit on. A better whistle. Ask Mrs Broadribb what I say when it does open."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "email",
      "code": "POST-07",
      "title": "Letters to the Director",
      "subtitle": "Late August and early September",
      "categoryLabel": "DIRECTOR’S POST",
      "date": "05 Sep 2027",
      "author": "Theodora Keelby",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Dr Iolanthe Wraxby, Brackenthorpe Botanic Garden, Sheffield",
          "to": "Theodora Keelby",
          "sentAt": "30 August 2027",
          "subject": "Two matters",
          "headerPin": {
            "pinId": "d07-p01",
            "contextLabel": "Post · Wraxby heading",
            "text": "From Dr Iolanthe Wraxby, Brackenthorpe Botanic Garden, Sheffield, 30 August 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Post · Wraxby on pollen",
              "text": "First. In June 2025 our titan flowered and we took six packets of pollen from her. I went to the freezer on Friday for packet 4 and it is not there. One person from outside our staff was in that house during the flowering, and that was Jude Ollerenshaw, on the Thursday evening. He now works for a firm that would like a titan of its own to show people. I make no accusation. I ask you to look in his bag."
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Post · Wraxby on Grizelda",
              "text": "Secondly. How is Grizelda? I have not had a word about her since Easter. She was lent to you and not given. I should like to hear that she is well, and I should like to hear it from Rosalia."
            }
          ],
          "signature": "Iolanthe Wraxby, Curator"
        },
        {
          "messageId": "m-02",
          "from": "Zbigniew Torbicz, night keeper",
          "to": "Theodora Keelby",
          "sentAt": "2 September 2027",
          "subject": "Letter for wrong man",
          "headerPin": {
            "pinId": "d07-p04",
            "contextLabel": "Post · Torbicz heading",
            "text": "From Zbigniew Torbicz, night keeper, 2 September 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p05",
              "contextLabel": "Post · Torbicz on the letter",
              "text": "Director, a letter came to the potting shed for a Mr M. Ulch. There is no Mr Ulch here. I asked everybody. It is from Ambermoor Heat of Selby. They say that he visited a warm garden and now he can have a warm home, with a heat pump, for £89 a month. I have put it on the nail."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Post · Torbicz on the gas",
              "text": "I read in the supplier’s paper that I burn gas from habit. I have habits. This is not one. Look in my book."
            }
          ],
          "signature": "Z. Torbicz"
        },
        {
          "messageId": "m-03",
          "from": "Montague Skeffling, trustee",
          "to": "Theodora Keelby",
          "sentAt": "3 September 2027",
          "subject": "The world is coming",
          "headerPin": {
            "pinId": "d07-p07",
            "contextLabel": "Post · Skeffling heading",
            "text": "From Montague Skeffling, trustee, 3 September 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p08",
              "contextLabel": "Post · Skeffling on publicity",
              "text": "Theodora! Two newspapers and a man from Rotterdam. Saturday is perfect, Saturday is a gift, do not let her go off on a weekday. I have told everybody Saturday. We must sign with Quillfrond before then or who will work the gate? I dream about her now. Last night she had my mother’s voice."
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "Post · Skeffling on pictures",
              "text": "My daughter has the cameras ready. As I have said before, the garden will own every picture we take of Boadicea and may sell them how it likes."
            }
          ],
          "signature": "Monty"
        },
        {
          "messageId": "m-04",
          "from": "Constance Plimsaul, volunteer",
          "to": "Theodora Keelby",
          "sentAt": "5 September 2027",
          "subject": "My stool",
          "headerPin": {
            "pinId": "d07-p10",
            "contextLabel": "Post · Plimsaul heading",
            "text": "From Constance Plimsaul, volunteer, 5 September 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p11",
              "contextLabel": "Post · Plimsaul on the stool",
              "text": "Dear Theodora, would you ask the young man with the whistle not to give my stool to the queue? I am seventy-nine and I need it for the bud. I have one page left in this book and I had thought that it would be enough."
            }
          ],
          "signature": "C. Plimsaul"
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "orgchart",
      "code": "WHO-08",
      "title": "Who Is Who",
      "subtitle": "The garden and Quillfrond",
      "categoryLabel": "PEOPLE",
      "date": "06 Sep 2027",
      "author": "Theodora Keelby",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "Who · Heading",
        "text": "Two organisations and nine people."
      },
      "nodes": [
        {
          "id": "n-01",
          "pinId": "d08-p02",
          "contextLabel": "Who · Theodora Keelby",
          "roleTitle": "Director",
          "holderName": "Theodora Keelby",
          "department": "Haverthwick",
          "meta": "Since 2021. Signs things",
          "tier": 0
        },
        {
          "id": "n-02",
          "pinId": "d08-p03",
          "contextLabel": "Who · Rosalia Hebblewick",
          "roleTitle": "Head Grower",
          "holderName": "Rosalia Hebblewick",
          "department": "Haverthwick",
          "meta": "Since 1998. Off work with her knee from 22 January to 2 May this year",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-03",
          "pinId": "d08-p04",
          "contextLabel": "Who · Zbigniew Torbicz",
          "roleTitle": "Night Keeper",
          "holderName": "Zbigniew Torbicz",
          "department": "Haverthwick",
          "meta": "Since 2006. Boilers, vents, locks, foxes",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-04",
          "pinId": "d08-p05",
          "contextLabel": "Who · Adaeze Broadribb",
          "roleTitle": "Front of House Manager",
          "holderName": "Adaeze Broadribb",
          "department": "Haverthwick",
          "meta": "Since 2023. Tickets, tea, tempers. Tried out the new gate before anybody else",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-05",
          "pinId": "d08-p06",
          "contextLabel": "Who · Constance Plimsaul",
          "roleTitle": "Volunteer",
          "holderName": "Constance Plimsaul",
          "department": "Haverthwick",
          "meta": "Draws the plants. Was a tracer in a shipyard for thirty-one years",
          "parentId": "n-02",
          "tier": 2
        },
        {
          "id": "n-06",
          "pinId": "d08-p07",
          "contextLabel": "Who · Gulliver Stainthorpe",
          "roleTitle": "Marshal",
          "holderName": "Gulliver Stainthorpe",
          "department": "Haverthwick",
          "meta": "Until term starts",
          "parentId": "n-04",
          "tier": 2
        },
        {
          "id": "n-07",
          "pinId": "d08-p08",
          "contextLabel": "Who · Montague Skeffling",
          "roleTitle": "Trustee",
          "holderName": "Montague Skeffling",
          "department": "Haverthwick",
          "meta": "Runs Skeffling & Daughter, photographers",
          "tier": 0
        },
        {
          "id": "n-08",
          "pinId": "d08-p09",
          "contextLabel": "Who · Ivo Lonsborough",
          "roleTitle": "Managing Director",
          "holderName": "Ivo Lonsborough",
          "department": "Quillfrond, Selby",
          "meta": "Started the firm in 2019",
          "tier": 0
        },
        {
          "id": "n-09",
          "pinId": "d08-p10",
          "contextLabel": "Who · Jude Ollerenshaw",
          "roleTitle": "Installations Engineer",
          "holderName": "Jude Ollerenshaw",
          "department": "Quillfrond, Selby",
          "meta": "Since September 2024. Apprentice at Haverthwick, 2019 to 2024",
          "parentId": "n-08",
          "tier": 1
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p11",
          "contextLabel": "Who · Note on Ambermoor",
          "text": "Ambermoor Heat of Selby has owned 70 per cent of Quillfrond since February 2026. It sells heat pumps, and it pays some of its customers to use less electricity in the evening."
        },
        {
          "pinId": "d08-p12",
          "contextLabel": "Who · Note on Mr Skeffling",
          "text": "Quillfrond paid Mr Skeffling’s firm £4,800 in May for pictures of the trial. I am told that he voted for the trial in June. The trustees’ minutes are with the Secretary."
        },
        {
          "pinId": "d08-p13",
          "contextLabel": "Who · Note on the lodging",
          "text": "Rosalia Hebblewick and Dr Wraxby of Brackenthorpe trained together and shared a room and a motorbike from 1986 to 1988. Rosalia kept the motorbike."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "register",
      "code": "BLOOM-09",
      "title": "Bloom Bulletin",
      "subtitle": "Boadicea by camera, issued every morning",
      "categoryLabel": "SUPPLIER BULLETIN",
      "date": "06 Sep 2027",
      "author": "Quillfrond Controls Ltd",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Bulletin · Forecast",
        "text": "She is still putting on nine or ten centimetres a day. Our curve has her stopping at about 3.5 metres and opening on the night of Saturday 11 September. The smell in the yard is hers already. 312 tickets are reserved."
      },
      "columns": [
        "Morning",
        "Tip above the floor",
        "Gain in a day",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Bulletin · 30 Aug · Morning",
              "text": "Mon 30 Aug"
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Bulletin · 30 Aug · Tip above the floor",
              "text": "237 cm"
            },
            {
              "pinId": "d09-p04",
              "contextLabel": "Bulletin · 30 Aug · Gain in a day",
              "text": "12 cm"
            },
            {
              "pinId": "d09-p05",
              "contextLabel": "Bulletin · 30 Aug · Remark",
              "text": "Bloom mode on"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d09-p06",
              "contextLabel": "Bulletin · 31 Aug · Morning",
              "text": "Tue 31 Aug"
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Bulletin · 31 Aug · Tip above the floor",
              "text": "249 cm"
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "Bulletin · 31 Aug · Gain in a day",
              "text": "12 cm"
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Bulletin · 31 Aug · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d09-p10",
              "contextLabel": "Bulletin · 01 Sep · Morning",
              "text": "Wed 1 Sep"
            },
            {
              "pinId": "d09-p11",
              "contextLabel": "Bulletin · 01 Sep · Tip above the floor",
              "text": "260 cm"
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "Bulletin · 01 Sep · Gain in a day",
              "text": "11 cm"
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Bulletin · 01 Sep · Remark",
              "text": "Queue opens"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d09-p14",
              "contextLabel": "Bulletin · 02 Sep · Morning",
              "text": "Thu 2 Sep"
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "Bulletin · 02 Sep · Tip above the floor",
              "text": "270 cm"
            },
            {
              "pinId": "d09-p16",
              "contextLabel": "Bulletin · 02 Sep · Gain in a day",
              "text": "10 cm"
            },
            {
              "pinId": "d09-p17",
              "contextLabel": "Bulletin · 02 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d09-p18",
              "contextLabel": "Bulletin · 03 Sep · Morning",
              "text": "Fri 3 Sep"
            },
            {
              "pinId": "d09-p19",
              "contextLabel": "Bulletin · 03 Sep · Tip above the floor",
              "text": "278 cm"
            },
            {
              "pinId": "d09-p20",
              "contextLabel": "Bulletin · 03 Sep · Gain in a day",
              "text": "8 cm"
            },
            {
              "pinId": "d09-p21",
              "contextLabel": "Bulletin · 03 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d09-p22",
              "contextLabel": "Bulletin · 04 Sep · Morning",
              "text": "Sat 4 Sep"
            },
            {
              "pinId": "d09-p23",
              "contextLabel": "Bulletin · 04 Sep · Tip above the floor",
              "text": "290 cm"
            },
            {
              "pinId": "d09-p24",
              "contextLabel": "Bulletin · 04 Sep · Gain in a day",
              "text": "12 cm"
            },
            {
              "pinId": "d09-p25",
              "contextLabel": "Bulletin · 04 Sep · Remark",
              "text": "Strong day"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d09-p26",
              "contextLabel": "Bulletin · 05 Sep · Morning",
              "text": "Sun 5 Sep"
            },
            {
              "pinId": "d09-p27",
              "contextLabel": "Bulletin · 05 Sep · Tip above the floor",
              "text": "300 cm"
            },
            {
              "pinId": "d09-p28",
              "contextLabel": "Bulletin · 05 Sep · Gain in a day",
              "text": "10 cm"
            },
            {
              "pinId": "d09-p29",
              "contextLabel": "Bulletin · 05 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d09-p30",
              "contextLabel": "Bulletin · 06 Sep · Morning",
              "text": "Mon 6 Sep"
            },
            {
              "pinId": "d09-p31",
              "contextLabel": "Bulletin · 06 Sep · Tip above the floor",
              "text": "309 cm"
            },
            {
              "pinId": "d09-p32",
              "contextLabel": "Bulletin · 06 Sep · Gain in a day",
              "text": "9 cm"
            },
            {
              "pinId": "d09-p33",
              "contextLabel": "Bulletin · 06 Sep · Remark",
              "text": "On course for Saturday"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "policy",
      "code": "CON-10",
      "title": "Bellglass Contract: Draft for Signature",
      "subtitle": "Night opening schedules",
      "categoryLabel": "SUPPLIER CONTRACT",
      "date": "25 Aug 2027",
      "author": "Quillfrond Controls Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d10-p01",
          "contextLabel": "Contract · Draft",
          "text": "Draft 4, for signature on 10 September 2027"
        },
        "ownerPin": {
          "pinId": "d10-p02",
          "contextLabel": "Contract · Parties",
          "text": "The Haverthwick Trust and Quillfrond Controls Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d10-p03",
          "contextLabel": "Contract · Term",
          "text": "Three years from signature, £84,000 in all"
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "Contract · Marking",
          "text": "Confidential to the parties"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Climate",
          "clauses": [
            {
              "pinId": "d10-p05",
              "contextLabel": "Contract · Clause 1.1",
              "text": "Quillfrond shall control heating, ventilation and misting in all houses at all times."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Contract · Clause 1.2",
              "text": "Quillfrond may vary settings for energy conservation for periods of up to two hours."
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Contract · Clause 1.3",
              "text": "From signature the Trust has no obligation to retain staff on site overnight."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Updates",
          "clauses": [
            {
              "pinId": "d10-p08",
              "contextLabel": "Contract · Clause 2.1",
              "text": "The monthly Bellglass maintenance window runs from 22:00 on the second Thursday to 02:00 the following day."
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Contract · Clause 2.2",
              "text": "The Trust may reschedule an update on at least seven days’ notice."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Night entry",
          "clauses": [
            {
              "pinId": "d10-p10",
              "contextLabel": "Contract · Clause 3.1",
              "text": "Night opening hours are 20:00 to 04:00 for the duration of flowering."
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Contract · Clause 3.2",
              "text": "Admission to the Tropic House shall be in groups of 60 at fixed intervals of 20 minutes. The gate operates on a timer."
            },
            {
              "pinId": "d10-p12",
              "contextLabel": "Contract · Clause 3.3",
              "text": "Quillfrond shall retain £1.50 per ticket."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Leaving",
          "clauses": [
            {
              "pinId": "d10-p13",
              "contextLabel": "Contract · Clause 4.1",
              "text": "Either party may terminate on 60 days’ notice. The Trust shall receive all plant records in spreadsheet format."
            },
            {
              "pinId": "d10-p14",
              "contextLabel": "Contract · Clause 4.2",
              "text": "The brass handwheels on the roof vents shall remain in situ."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "register",
      "code": "CHART-11",
      "title": "Bud Chart",
      "subtitle": "A stick, a pencil and a clean pair of knees",
      "categoryLabel": "GROWER’S CHART",
      "date": "06 Sep 2027",
      "author": "Rosalia Hebblewick",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Chart · Heading",
        "text": "Measured from the soil to the tip, with the same stick, by me. The pot is 84 cm from the floor to the soil and I have not counted it."
      },
      "columns": [
        "8 in the morning",
        "Tip above the soil",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Chart · 30 Aug · 8 in the morning",
              "text": "Mon 30 Aug"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Chart · 30 Aug · Tip above the soil",
              "text": "153 cm"
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Chart · 30 Aug · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p05",
              "contextLabel": "Chart · 31 Aug · 8 in the morning",
              "text": "Tue 31 Aug"
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Chart · 31 Aug · Tip above the soil",
              "text": "165 cm"
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Chart · 31 Aug · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p08",
              "contextLabel": "Chart · 01 Sep · 8 in the morning",
              "text": "Wed 1 Sep"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Chart · 01 Sep · Tip above the soil",
              "text": "176 cm"
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Chart · 01 Sep · Remark",
              "text": "Cold last night at supper time, right by ten"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p11",
              "contextLabel": "Chart · 02 Sep · 8 in the morning",
              "text": "Thu 2 Sep"
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Chart · 02 Sep · Tip above the soil",
              "text": "186 cm"
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Chart · 02 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p14",
              "contextLabel": "Chart · 03 Sep · 8 in the morning",
              "text": "Fri 3 Sep"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Chart · 03 Sep · Tip above the soil",
              "text": "194 cm"
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Chart · 03 Sep · Remark",
              "text": "Colour coming in the frill"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d11-p17",
              "contextLabel": "Chart · 04 Sep · 8 in the morning",
              "text": "Sat 4 Sep"
            },
            {
              "pinId": "d11-p18",
              "contextLabel": "Chart · 04 Sep · Tip above the soil",
              "text": "199 cm"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Chart · 04 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d11-p20",
              "contextLabel": "Chart · 05 Sep · 8 in the morning",
              "text": "Sun 5 Sep"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Chart · 05 Sep · Tip above the soil",
              "text": "202 cm"
            },
            {
              "pinId": "d11-p22",
              "contextLabel": "Chart · 05 Sep · Remark",
              "text": "Outer leaf papery at the edge"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d11-p23",
              "contextLabel": "Chart · 06 Sep · 8 in the morning",
              "text": "Mon 6 Sep"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Chart · 06 Sep · Tip above the soil",
              "text": "204 cm"
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Chart · 06 Sep · Remark",
              "text": "First bract hanging loose"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "LOG-12",
      "title": "House Log",
      "subtitle": "What Bellglass did and what it noticed",
      "categoryLabel": "SYSTEM LOG",
      "date": "06 Sep 2027",
      "author": "Bellglass house controller",
      "systemName": "Bellglass house controller, 10.60.1.10",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Log · Range",
        "text": "12 August to 6 September 2027, 07:00. Selected lines. Any setting not mentioned again has not been changed since. An air head reads as a percentage of its own danger level."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Log · Line 01",
          "timestamp": "12 Aug 22:00:04",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Update 5.2",
          "target": "Bellglass",
          "outcome": "STARTED",
          "detail": "Tropic House at 25.1"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Log · Line 02",
          "timestamp": "12 Aug 22:01:10",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Start-up position",
          "target": "Roof vents",
          "outcome": "OPEN",
          "detail": "All twelve"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Log · Line 03",
          "timestamp": "12 Aug 22:01:12",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Start-up position",
          "target": "Air fans",
          "outcome": "OFF",
          "detail": "–"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Log · Line 04",
          "timestamp": "12 Aug 22:01:15",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Start-up position",
          "target": "Mist valve",
          "outcome": "SIDE B",
          "detail": "–"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Log · Line 05",
          "timestamp": "12 Aug 23:40:00",
          "actor": "Probe 1",
          "sourceIp": "10.60.1.21",
          "action": "Reading",
          "target": "Tropic House",
          "outcome": "17.8",
          "detail": "Outside 13.0. Vents shut by hand gear"
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Log · Line 06",
          "timestamp": "13 Aug 01:52:30",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Update 5.2",
          "target": "Bellglass",
          "outcome": "FINISHED",
          "detail": "Vents and fans returned to plan"
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Log · Line 07",
          "timestamp": "17 Aug 22:30:04",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Mains",
          "target": "Lily House and Tropic House",
          "outcome": "LOST",
          "detail": "Controller on its own battery"
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Log · Line 08",
          "timestamp": "17 Aug 22:55:31",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Mains",
          "target": "Lily House and Tropic House",
          "outcome": "BACK",
          "detail": "–"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Log · Line 09",
          "timestamp": "19 Aug 17:30:00",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Set point",
          "target": "Heat pumps",
          "outcome": "25 TO 20",
          "detail": "Source P2. Back to 25 at 19:00"
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Log · Line 10",
          "timestamp": "19 Aug 18:40:00",
          "actor": "Probe 1",
          "sourceIp": "10.60.1.21",
          "action": "Reading",
          "target": "Tropic House",
          "outcome": "21.1",
          "detail": "–"
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Log · Line 11",
          "timestamp": "23 Aug 18:00:00",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Set point",
          "target": "Heat pumps",
          "outcome": "25 TO 20",
          "detail": "Source P2. Back to 25 at 19:30"
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "Log · Line 12",
          "timestamp": "26 Aug 17:30:00",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Set point",
          "target": "Heat pumps",
          "outcome": "25 TO 20",
          "detail": "Source P2. Back to 25 at 19:00"
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "Log · Line 13",
          "timestamp": "30 Aug 09:00:12",
          "actor": "Bellglass office",
          "sourceIp": "203.0.113.60",
          "action": "Bloom mode",
          "target": "Alert box",
          "outcome": "ON",
          "detail": "Until 12 Sep"
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "Log · Line 14",
          "timestamp": "31 Aug 18:00:00",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Set point",
          "target": "Heat pumps",
          "outcome": "25 TO 20",
          "detail": "Source P2. Back to 25 at 19:30"
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "Log · Line 15",
          "timestamp": "31 Aug 19:00:00",
          "actor": "Probe 1",
          "sourceIp": "10.60.1.21",
          "action": "Reading",
          "target": "Tropic House",
          "outcome": "20.8",
          "detail": "–"
        },
        {
          "pinId": "d12-p17",
          "contextLabel": "Log · Line 16",
          "timestamp": "01 Sep 06:10:44",
          "actor": "Air head 4",
          "sourceIp": "10.60.1.34",
          "action": "Reading 12, limit 10",
          "target": "Alert box",
          "outcome": "HELD",
          "detail": "Bloom mode"
        },
        {
          "pinId": "d12-p18",
          "contextLabel": "Log · Line 17",
          "timestamp": "02 Sep 19:45:09",
          "actor": "Air head 4",
          "sourceIp": "10.60.1.34",
          "action": "Reading 14, limit 10",
          "target": "Alert box",
          "outcome": "HELD",
          "detail": "Bloom mode"
        },
        {
          "pinId": "d12-p19",
          "contextLabel": "Log · Line 18",
          "timestamp": "03 Sep 20:05:00",
          "actor": "Air head 1",
          "sourceIp": "10.60.1.31",
          "action": "Reading 2, limit 10",
          "target": "Alert box",
          "outcome": "NORMAL",
          "detail": "–"
        },
        {
          "pinId": "d12-p20",
          "contextLabel": "Log · Line 19",
          "timestamp": "04 Sep 02:38:20",
          "actor": "Yard door",
          "sourceIp": "10.60.1.41",
          "action": "Card 11",
          "target": "Yard door",
          "outcome": "OPENED",
          "detail": "Card 11 is the spare"
        },
        {
          "pinId": "d12-p21",
          "contextLabel": "Log · Line 20",
          "timestamp": "05 Sep 20:15:37",
          "actor": "Yard gate",
          "sourceIp": "10.60.1.40",
          "action": "Ticket 0212",
          "target": "Gate",
          "outcome": "REFUSED",
          "detail": "Used at 18:22"
        },
        {
          "pinId": "d12-p22",
          "contextLabel": "Log · Line 21",
          "timestamp": "06 Sep 07:00:00",
          "actor": "Air head 4",
          "sourceIp": "10.60.1.34",
          "action": "Reading 18, limit 10",
          "target": "Alert box",
          "outcome": "HELD",
          "detail": "Bloom mode"
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "notes",
      "code": "NIGHT-13",
      "title": "Boiler-Room Night Book",
      "subtitle": "Pages from August and September",
      "categoryLabel": "NIGHT BOOK",
      "date": "06 Sep 2027",
      "author": "Zbigniew Torbicz",
      "meetingLocation": "The boiler room, by the good chair",
      "attendeesPin": {
        "pinId": "d13-p01",
        "contextLabel": "Night book · Cover",
        "text": "Z. Torbicz. Temperatures are from my mercury glass in the Tropic House. The gas meter in the lobby is in cubic metres. It feeds the old boiler and nothing else."
      },
      "agendaItems": [
        {
          "heading": "August",
          "entries": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Night book · Thu 12 Aug",
              "text": "Thu 12 Aug. 25 at ten. Then the roof opened by itself, all twelve, and the screen went black. I wound them shut by hand. Finished at 23:40 with 18 on the glass. My shoulder is not twelve vents young."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Night book · Tue 17 Aug",
              "text": "Tue 17 Aug. Company here for its test. Main switch pulled 22:30. At 22:42 I am holding my torch over my head like a lighthouse. Eleven people out by the gate. Switch back on 22:55. Everybody very cheerful outside."
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Night book · Wed 18 Aug",
              "text": "Wed 18 Aug. Quiet. J. came for the Lily House key at 22:50. Key back 23:40. After that he went to look at his seedlings. He thinks nobody knows."
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Night book · Thu 19 Aug",
              "text": "Thu 19 Aug. House falling at supper time, nobody near the doors. 21 on the glass at 18:40. Lit old boiler 18:45, out 20:10."
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Night book · Mon 23 Aug",
              "text": "Mon 23 Aug. Falling again from six. Only me and the cat. Lit 19:00, out 20:30."
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Night book · Thu 26 Aug",
              "text": "Thu 26 Aug. Again. Lit 18:40, out 20:00. I wrote to Selby. They say it is doors."
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Night book · Tue 31 Aug",
              "text": "Tue 31 Aug. Again. 21 on the glass at 19:00. Lit 19:05, out 20:40. Red valve on boiler turned off, stiff as always."
            }
          ]
        },
        {
          "heading": "September",
          "entries": [
            {
              "pinId": "d13-p09",
              "contextLabel": "Night book · Wed 1 Sep",
              "text": "Wed 1 Sep. Six in the morning. Gas meter 48,211. Boiler cold."
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Night book · Fri 3 Sep",
              "text": "Fri 3 Sep. Queue gone at nine. Twenty minutes on a small job for Mrs Broadribb, with Mrs P. watching. Boiler not lit."
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Night book · Sat 4 Sep",
              "text": "Sat 4 Sep. 02:38 a knock. Mrs P. in her nightdress and good coat. Could not sleep in case it opened without her. Let her in with the spare card. Tea, two sugars. She drew until five. Mrs Broadribb’s job again tonight."
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Night book · Sun 5 Sep",
              "text": "Sun 5 Sep. Mrs Broadribb’s job, third time. Boiler not lit all week."
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Night book · Mon 6 Sep",
              "text": "Mon 6 Sep. Six in the morning. Gas meter 48,224. Boiler cold. Grease for the wheels has run out."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d13-p14",
          "contextLabel": "Night book · To do",
          "text": "Grease. New bulb for torch. My last night is 30 September if they sign. Who will wind?"
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "notes",
      "code": "SKETCH-14",
      "title": "Summer Sketchbook",
      "subtitle": "What is written under the drawings, August and September",
      "categoryLabel": "SKETCHBOOK",
      "date": "06 Sep 2027",
      "author": "Constance Plimsaul",
      "meetingLocation": "A stool, wherever there is light",
      "attendeesPin": {
        "pinId": "d14-p01",
        "contextLabel": "Summer book · Flyleaf",
        "text": "C. Plimsaul. Everything is drawn from life and dated on the day. If I did not see it I have not drawn it."
      },
      "agendaItems": [
        {
          "heading": "Summer: water",
          "entries": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Summer book · 9 August",
              "text": "9 August. White freckles on every leaf in the Tropic House, as always. It is the Hull water drying. I put in ninety-one on one banana leaf and then had a bun."
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Summer book · 16 August",
              "text": "16 August. A new banana leaf unrolled this morning, the size of a door."
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Summer book · 17 August",
              "text": "17 August. Stayed for the dusk. The giant lily’s third flower opened, white as a plate, with a smell of pineapple. Zbigniew put me out before the company came at ten."
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Summer book · 18 August",
              "text": "18 August. The third flower again at dusk, now pink all through. That is her second night and her last. No other bud is up."
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Summer book · 19 August",
              "text": "19 August. The third flower has gone under the water. Drew the ring she left."
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "Summer book · 24 August",
              "text": "24 August. The new banana leaf has been misted twice a day for a week. Not one freckle. I looked with a glass and drew it plain."
            }
          ]
        },
        {
          "heading": "September: the bud",
          "entries": [
            {
              "pinId": "d14-p08",
              "contextLabel": "Summer book · Fri 3 September",
              "text": "Fri 3 September. The queue at the back cannot see, so Zbigniew put a layer of staging blocks under her pot at nine."
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Summer book · Sat 4 September",
              "text": "Sat 4 September. Drew her before dawn. In the evening, a second layer of blocks."
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Summer book · Sun 5 September",
              "text": "Sun 5 September. A third layer. I measured a block, seven centimetres. I have had to raise my stool. No smell at all, even with my nose in the frill."
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Summer book · Mon 6 September",
              "text": "Mon 6 September. One bract has come away at the bottom like a loose page. Jude’s seedlings on the back shelf have been watered again. I know who does that too."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d14-p12",
          "contextLabel": "Summer book · Inside back cover",
          "text": "Pencils, 2B. One more book?"
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "PLANT-15",
      "title": "Two Stands in the Tropic House",
      "subtitle": "Bellglass plant records for the two titans",
      "categoryLabel": "PLANT RECORDS",
      "date": "06 Sep 2027",
      "author": "Bellglass plant records",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Records · Heading",
        "text": "Read by camera every Monday. Tags fitted to the stands on 18 January 2027 by J. Ollerenshaw. Remarks are written by the system. Ten Mondays are shown."
      },
      "columns": [
        "Monday",
        "Stand 1, window: Boadicea",
        "Stand 2, door: Grizelda"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Records · 18 Jan · Monday",
              "text": "18 Jan"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Records · 18 Jan · Stand 1, window: Boadicea",
              "text": "Leaf, 3.10 m"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Records · 18 Jan · Stand 2, door: Grizelda",
              "text": "Leaf, 2.86 m"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p05",
              "contextLabel": "Records · 01 Feb · Monday",
              "text": "1 Feb"
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Records · 01 Feb · Stand 1, window: Boadicea",
              "text": "Leaf, 3.12 m"
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Records · 01 Feb · Stand 2, door: Grizelda",
              "text": "Leaf, 2.86 m"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p08",
              "contextLabel": "Records · 08 Feb · Monday",
              "text": "8 Feb"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Records · 08 Feb · Stand 1, window: Boadicea",
              "text": "Leaf, 3.12 m"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Records · 08 Feb · Stand 2, door: Grizelda",
              "text": "No leaf. Leaf has died down"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p11",
              "contextLabel": "Records · 01 Mar · Monday",
              "text": "1 Mar"
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Records · 01 Mar · Stand 1, window: Boadicea",
              "text": "Leaf, 3.12 m"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Records · 01 Mar · Stand 2, door: Grizelda",
              "text": "No leaf"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Records · 08 Mar · Monday",
              "text": "8 Mar"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Records · 08 Mar · Stand 1, window: Boadicea",
              "text": "Leaf, 3.12 m"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Records · 08 Mar · Stand 2, door: Grizelda",
              "text": "No leaf. New soil, 52 kg"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p17",
              "contextLabel": "Records · 15 Mar · Monday",
              "text": "15 Mar"
            },
            {
              "pinId": "d15-p18",
              "contextLabel": "Records · 15 Mar · Stand 1, window: Boadicea",
              "text": "No leaf. Leaf has died down"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Records · 15 Mar · Stand 2, door: Grizelda",
              "text": "Leaf, 3.12 m. New leaf is up"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p20",
              "contextLabel": "Records · 03 May · Monday",
              "text": "3 May"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Records · 03 May · Stand 1, window: Boadicea",
              "text": "No leaf"
            },
            {
              "pinId": "d15-p22",
              "contextLabel": "Records · 03 May · Stand 2, door: Grizelda",
              "text": "Leaf, 3.12 m"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p23",
              "contextLabel": "Records · 14 Jun · Monday",
              "text": "14 Jun"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Records · 14 Jun · Stand 1, window: Boadicea",
              "text": "No leaf"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Records · 14 Jun · Stand 2, door: Grizelda",
              "text": "Leaf, 3.12 m"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p26",
              "contextLabel": "Records · 19 Jul · Monday",
              "text": "19 Jul"
            },
            {
              "pinId": "d15-p27",
              "contextLabel": "Records · 19 Jul · Stand 1, window: Boadicea",
              "text": "Bud, 6 cm"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Records · 19 Jul · Stand 2, door: Grizelda",
              "text": "Leaf, 3.11 m"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p29",
              "contextLabel": "Records · 30 Aug · Monday",
              "text": "30 Aug"
            },
            {
              "pinId": "d15-p30",
              "contextLabel": "Records · 30 Aug · Stand 1, window: Boadicea",
              "text": "Bud, in flower soon"
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Records · 30 Aug · Stand 2, door: Grizelda",
              "text": "Leaf, 3.09 m. Yellowing"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "email",
      "code": "LETTERS-16",
      "title": "Letters Between Two Growers",
      "subtitle": "Rosalia Hebblewick and Iolanthe Wraxby, 2022 to 2027",
      "categoryLabel": "PRIVATE LETTERS",
      "date": "14 Mar 2027",
      "author": "Rosalia Hebblewick",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Iolanthe Wraxby",
          "to": "Rosalia Hebblewick",
          "sentAt": "11 April 2022",
          "subject": "Grizelda",
          "headerPin": {
            "pinId": "d16-p01",
            "contextLabel": "Letters · 2022 heading",
            "text": "From Iolanthe Wraxby, 11 April 2022"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Letters · 2022 the loan",
              "text": "Dear Ros, she comes on Thursday in the van, asleep, in a black pot, with her papers. You lost yours to the cold in 2018 and you never told me, I heard it from a man selling hoses. So borrow mine. I mean borrow. She is the best thing that I have grown."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Letters · 2022 the bike",
              "text": "You may keep the motorbike."
            }
          ],
          "signature": "Io"
        },
        {
          "messageId": "m-02",
          "from": "Rosalia Hebblewick",
          "to": "Iolanthe Wraxby",
          "sentAt": "20 April 2022",
          "subject": "Re: Grizelda",
          "headerPin": {
            "pinId": "d16-p04",
            "contextLabel": "Letters · 2022 answer from Ros",
            "text": "From Rosalia Hebblewick, 20 April 2022"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Letters · 2022 she is in",
              "text": "Io. She’s in. She’s next to my Boadicea, who I raised from a seed the size of an olive, so don’t think I’ve been idle. They look like sisters. Ta for the plant. I was going to tell you about 2018."
            }
          ],
          "signature": "R."
        },
        {
          "messageId": "m-03",
          "from": "Iolanthe Wraxby",
          "to": "Rosalia Hebblewick",
          "sentAt": "16 June 2025",
          "subject": "You did not come",
          "headerPin": {
            "pinId": "d16-p06",
            "contextLabel": "Letters · 2025 heading",
            "text": "From Iolanthe Wraxby, 16 June 2025"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p07",
              "contextLabel": "Letters · 2025 the invitation",
              "text": "Dear Ros, our other one flowered and you did not come. You sent the boy. He was very good. He stood on Thursday evening from seven until the last train at 22:40 and hardly spoke."
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Letters · 2025 the gains",
              "text": "You asked for figures and here they are. Her daily gains at the end were 12, 11, 8, 5, 3 and 2 centimetres. The 2 was on the Monday, and she opened on the Thursday evening, three days after. They nearly always do. They stop, and then they think about it."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Letters · 2025 the pollen",
              "text": "The first night she is all female and sheds nothing. The pollen came on the Friday night and we took six packets. If you want some, ask me nicely."
            }
          ],
          "signature": "Io"
        },
        {
          "messageId": "m-04",
          "from": "Rosalia Hebblewick",
          "to": "Iolanthe Wraxby",
          "sentAt": "14 March 2027",
          "subject": "Knee",
          "headerPin": {
            "pinId": "d16-p10",
            "contextLabel": "Letters · 2027 heading",
            "text": "From Rosalia Hebblewick, 14 March 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p11",
              "contextLabel": "Letters · 2027 the card",
              "text": "Io. Card received. Knee mending. I’ve been thinking about that room in Cottingham and the rain coming in on your bed. Will write properly when I’m back on my feet. R."
            }
          ],
          "signature": "R."
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "LEDGER-17",
      "title": "Propagation and Pollen Ledger",
      "subtitle": "Pages from 2025 to 2027",
      "categoryLabel": "GROWER’S LEDGER",
      "date": "30 Aug 2027",
      "author": "Rosalia Hebblewick",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Ledger · Heading",
        "text": "What came in, what went out and what died. R.H."
      },
      "columns": [
        "Date",
        "What",
        "From or to",
        "Count",
        "Note"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Ledger · Entry 1 · Date",
              "text": "12 May 2025"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Ledger · Entry 1 · What",
              "text": "Banana offsets"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Ledger · Entry 1 · From or to",
              "text": "Potting shed"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Ledger · Entry 1 · Count",
              "text": "6"
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Ledger · Entry 1 · Note",
              "text": "Two for the school"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p07",
              "contextLabel": "Ledger · Entry 2 · Date",
              "text": "17 Jun 2025"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Ledger · Entry 2 · What",
              "text": "Titan pollen, packet 4"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Ledger · Entry 2 · From or to",
              "text": "From Brackenthorpe, by post"
            },
            {
              "pinId": "d17-p10",
              "contextLabel": "Ledger · Entry 2 · Count",
              "text": "1"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Ledger · Entry 2 · Note",
              "text": "Taken Fri 13 June, 23:10. Sent by their deputy, H. Lum. Freezer, drawer 2. Must thank Io"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p12",
              "contextLabel": "Ledger · Entry 3 · Date",
              "text": "9 Sep 2025"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Ledger · Entry 3 · What",
              "text": "Fern spores"
            },
            {
              "pinId": "d17-p14",
              "contextLabel": "Ledger · Entry 3 · From or to",
              "text": "To Dundee"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Ledger · Entry 3 · Count",
              "text": "3"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Ledger · Entry 3 · Note",
              "text": "No reply"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p17",
              "contextLabel": "Ledger · Entry 4 · Date",
              "text": "2 Mar 2026"
            },
            {
              "pinId": "d17-p18",
              "contextLabel": "Ledger · Entry 4 · What",
              "text": "Pepper vine cuttings"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Ledger · Entry 4 · From or to",
              "text": "Bench 4"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Ledger · Entry 4 · Count",
              "text": "20"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Ledger · Entry 4 · Note",
              "text": "14 took"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Ledger · Entry 5 · Date",
              "text": "14 May 2026"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Ledger · Entry 5 · What",
              "text": "Orchid seedlings, J.O.’s"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Ledger · Entry 5 · From or to",
              "text": "Back shelf"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Ledger · Entry 5 · Count",
              "text": "31"
            },
            {
              "pinId": "d17-p26",
              "contextLabel": "Ledger · Entry 5 · Note",
              "text": "He left them. Watered"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p27",
              "contextLabel": "Ledger · Entry 6 · Date",
              "text": "30 Nov 2026"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Ledger · Entry 6 · What",
              "text": "Orchid seedlings, J.O.’s"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Ledger · Entry 6 · From or to",
              "text": "Back shelf"
            },
            {
              "pinId": "d17-p30",
              "contextLabel": "Ledger · Entry 6 · Count",
              "text": "29"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Ledger · Entry 6 · Note",
              "text": "Watered. Two lost to a slug"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p32",
              "contextLabel": "Ledger · Entry 7 · Date",
              "text": "21 May 2027"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "Ledger · Entry 7 · What",
              "text": "Orchid seedlings, J.O.’s"
            },
            {
              "pinId": "d17-p34",
              "contextLabel": "Ledger · Entry 7 · From or to",
              "text": "Back shelf"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "Ledger · Entry 7 · Count",
              "text": "29"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "Ledger · Entry 7 · Note",
              "text": "Watered. First flower spike. Not telling him"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p37",
              "contextLabel": "Ledger · Entry 8 · Date",
              "text": "30 Aug 2027"
            },
            {
              "pinId": "d17-p38",
              "contextLabel": "Ledger · Entry 8 · What",
              "text": "Titan pollen, packet 4"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "Ledger · Entry 8 · From or to",
              "text": "Freezer, drawer 2"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "Ledger · Entry 8 · Count",
              "text": "1"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "Ledger · Entry 8 · Note",
              "text": "Still sealed. For the first night, while she’s female"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "register",
      "code": "ENTRY-18",
      "title": "Entry List, First Eight Names",
      "subtitle": "From the evening gate",
      "categoryLabel": "ENTRY LIST",
      "date": "31 Aug 2027",
      "author": "Bellglass entry",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Entry · Heading",
        "text": "Names typed into Bellglass since 3 August. The list of Friends is kept on paper in the lobby and has not been loaded."
      },
      "columns": [
        "Number",
        "Name",
        "Address given",
        "Added"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Entry · 0001 · Number",
              "text": "0001"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Entry · 0001 · Name",
              "text": "T. Keelby"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Entry · 0001 · Address given",
              "text": "Director’s office"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Entry · 0001 · Added",
              "text": "3 Aug, by A. Broadribb"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Entry · 0002 · Number",
              "text": "0002"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Entry · 0002 · Name",
              "text": "A. Broadribb"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Entry · 0002 · Address given",
              "text": "Front lobby"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Entry · 0002 · Added",
              "text": "3 Aug, by A. Broadribb"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p10",
              "contextLabel": "Entry · 0003 · Number",
              "text": "0003"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Entry · 0003 · Name",
              "text": "M. Ulch"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Entry · 0003 · Address given",
              "text": "Potting shed"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Entry · 0003 · Added",
              "text": "3 Aug, by A. Broadribb"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Entry · 0004 · Number",
              "text": "0004"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Entry · 0004 · Name",
              "text": "G. Stainthorpe"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Entry · 0004 · Address given",
              "text": "Yard gate"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Entry · 0004 · Added",
              "text": "20 Aug, by A. Broadribb"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p18",
              "contextLabel": "Entry · 0005 · Number",
              "text": "0005"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Entry · 0005 · Name",
              "text": "P. Dunnaway"
            },
            {
              "pinId": "d18-p20",
              "contextLabel": "Entry · 0005 · Address given",
              "text": "Hessle"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Entry · 0005 · Added",
              "text": "28 Aug, at the gate"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p22",
              "contextLabel": "Entry · 0006 · Number",
              "text": "0006"
            },
            {
              "pinId": "d18-p23",
              "contextLabel": "Entry · 0006 · Name",
              "text": "S. Okonjo-Reed"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Entry · 0006 · Address given",
              "text": "Beverley"
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Entry · 0006 · Added",
              "text": "28 Aug, at the gate"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d18-p26",
              "contextLabel": "Entry · 0007 · Number",
              "text": "0007"
            },
            {
              "pinId": "d18-p27",
              "contextLabel": "Entry · 0007 · Name",
              "text": "Mrs E. Fennimore"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Entry · 0007 · Address given",
              "text": "Hull"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Entry · 0007 · Added",
              "text": "28 Aug, at the gate"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d18-p30",
              "contextLabel": "Entry · 0008 · Number",
              "text": "0008"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Entry · 0008 · Name",
              "text": "C. Plimsaul"
            },
            {
              "pinId": "d18-p32",
              "contextLabel": "Entry · 0008 · Address given",
              "text": "“Here, mostly”"
            },
            {
              "pinId": "d18-p33",
              "contextLabel": "Entry · 0008 · Added",
              "text": "28 Aug, at the gate"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "register",
      "code": "TURN-19",
      "title": "Evening Turn-Down Statement",
      "subtitle": "August 2027",
      "categoryLabel": "ENERGY STATEMENT",
      "date": "03 Sep 2027",
      "author": "Ambermoor Heat",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "Turn-down · Heading",
        "text": "Sites in the Quillfrond group that used less electricity when asked. 50p for each kilowatt-hour. Total for August £389.00, paid to Quillfrond Controls Ltd."
      },
      "columns": [
        "Site",
        "Place",
        "Evening",
        "Hours",
        "Turned down by",
        "Paid"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Turn-down · Row 1 · Site",
              "text": "02"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Turn-down · Row 1 · Place",
              "text": "Goole, cold store"
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Turn-down · Row 1 · Evening",
              "text": "Tue 17 Aug"
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Turn-down · Row 1 · Hours",
              "text": "17:30 to 19:00"
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Turn-down · Row 1 · Turned down by",
              "text": "60 kW"
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Turn-down · Row 1 · Paid",
              "text": "£45.00"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p08",
              "contextLabel": "Turn-down · Row 2 · Site",
              "text": "07"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Turn-down · Row 2 · Place",
              "text": "Hull, heat pumps"
            },
            {
              "pinId": "d19-p10",
              "contextLabel": "Turn-down · Row 2 · Evening",
              "text": "Thu 19 Aug"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Turn-down · Row 2 · Hours",
              "text": "17:30 to 19:00"
            },
            {
              "pinId": "d19-p12",
              "contextLabel": "Turn-down · Row 2 · Turned down by",
              "text": "96 kW"
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Turn-down · Row 2 · Paid",
              "text": "£72.00"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Turn-down · Row 3 · Site",
              "text": "07"
            },
            {
              "pinId": "d19-p15",
              "contextLabel": "Turn-down · Row 3 · Place",
              "text": "Hull, heat pumps"
            },
            {
              "pinId": "d19-p16",
              "contextLabel": "Turn-down · Row 3 · Evening",
              "text": "Mon 23 Aug"
            },
            {
              "pinId": "d19-p17",
              "contextLabel": "Turn-down · Row 3 · Hours",
              "text": "18:00 to 19:30"
            },
            {
              "pinId": "d19-p18",
              "contextLabel": "Turn-down · Row 3 · Turned down by",
              "text": "96 kW"
            },
            {
              "pinId": "d19-p19",
              "contextLabel": "Turn-down · Row 3 · Paid",
              "text": "£72.00"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p20",
              "contextLabel": "Turn-down · Row 4 · Site",
              "text": "02"
            },
            {
              "pinId": "d19-p21",
              "contextLabel": "Turn-down · Row 4 · Place",
              "text": "Goole, cold store"
            },
            {
              "pinId": "d19-p22",
              "contextLabel": "Turn-down · Row 4 · Evening",
              "text": "Tue 24 Aug"
            },
            {
              "pinId": "d19-p23",
              "contextLabel": "Turn-down · Row 4 · Hours",
              "text": "18:00 to 19:30"
            },
            {
              "pinId": "d19-p24",
              "contextLabel": "Turn-down · Row 4 · Turned down by",
              "text": "60 kW"
            },
            {
              "pinId": "d19-p25",
              "contextLabel": "Turn-down · Row 4 · Paid",
              "text": "£45.00"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p26",
              "contextLabel": "Turn-down · Row 5 · Site",
              "text": "07"
            },
            {
              "pinId": "d19-p27",
              "contextLabel": "Turn-down · Row 5 · Place",
              "text": "Hull, heat pumps"
            },
            {
              "pinId": "d19-p28",
              "contextLabel": "Turn-down · Row 5 · Evening",
              "text": "Thu 26 Aug"
            },
            {
              "pinId": "d19-p29",
              "contextLabel": "Turn-down · Row 5 · Hours",
              "text": "17:30 to 19:00"
            },
            {
              "pinId": "d19-p30",
              "contextLabel": "Turn-down · Row 5 · Turned down by",
              "text": "96 kW"
            },
            {
              "pinId": "d19-p31",
              "contextLabel": "Turn-down · Row 5 · Paid",
              "text": "£72.00"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d19-p32",
              "contextLabel": "Turn-down · Row 6 · Site",
              "text": "11"
            },
            {
              "pinId": "d19-p33",
              "contextLabel": "Turn-down · Row 6 · Place",
              "text": "Selby, offices"
            },
            {
              "pinId": "d19-p34",
              "contextLabel": "Turn-down · Row 6 · Evening",
              "text": "Fri 27 Aug"
            },
            {
              "pinId": "d19-p35",
              "contextLabel": "Turn-down · Row 6 · Hours",
              "text": "17:00 to 18:00"
            },
            {
              "pinId": "d19-p36",
              "contextLabel": "Turn-down · Row 6 · Turned down by",
              "text": "22 kW"
            },
            {
              "pinId": "d19-p37",
              "contextLabel": "Turn-down · Row 6 · Paid",
              "text": "£11.00"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d19-p38",
              "contextLabel": "Turn-down · Row 7 · Site",
              "text": "07"
            },
            {
              "pinId": "d19-p39",
              "contextLabel": "Turn-down · Row 7 · Place",
              "text": "Hull, heat pumps"
            },
            {
              "pinId": "d19-p40",
              "contextLabel": "Turn-down · Row 7 · Evening",
              "text": "Tue 31 Aug"
            },
            {
              "pinId": "d19-p41",
              "contextLabel": "Turn-down · Row 7 · Hours",
              "text": "18:00 to 19:30"
            },
            {
              "pinId": "d19-p42",
              "contextLabel": "Turn-down · Row 7 · Turned down by",
              "text": "96 kW"
            },
            {
              "pinId": "d19-p43",
              "contextLabel": "Turn-down · Row 7 · Paid",
              "text": "£72.00"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "notes",
      "code": "MIN-20",
      "title": "Trustees’ Minutes",
      "subtitle": "Two meetings, May and June",
      "categoryLabel": "MINUTES",
      "date": "09 Jun 2027",
      "author": "Secretary to the Trustees",
      "meetingLocation": "The Lily House, because of the roof",
      "attendeesPin": {
        "pinId": "d20-p01",
        "contextLabel": "Minutes · Present",
        "text": "Five trustees, the Director and the Secretary. The cat was asked to leave the Lily House and declined."
      },
      "agendaItems": [
        {
          "heading": "Wednesday 12 May 2027",
          "entries": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Minutes · Declaration",
              "text": "Mr Skeffling told the meeting that Quillfrond had asked his firm to photograph the trial for £4,800. He said that he would give the whole of it to the Roof Appeal."
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Minutes · Two panes",
              "text": "Two panes came down in the Fern House. Nobody was under them. There is £61,300 in the Appeal and the roof will cost £240,000."
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Minutes · Tea",
              "text": "The price of a scone was discussed for fifty minutes."
            }
          ]
        },
        {
          "heading": "Wednesday 9 June 2027",
          "entries": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Minutes · The trial",
              "text": "The trustees agreed to try Bellglass for heat, vents and mist from 1 July. Mr Skeffling left the room and did not vote. Four in favour."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Minutes · Roof Appeal gifts",
              "text": "Received since the last meeting: £4,800 from Skeffling & Daughter, £250 from a bride, £3 in a sock."
            },
            {
              "pinId": "d20-p07",
              "contextLabel": "Minutes · Night post",
              "text": "If the contract is signed, the night keeper’s post will end on 30 September. The Director asked for it to be recorded that she did not like it."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d20-p08",
          "contextLabel": "Minutes · Action",
          "text": "Correct the note on the staff chart, which says that Mr Skeffling voted."
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "email",
      "code": "SELBY-21",
      "title": "Selby Emails",
      "subtitle": "Ivo Lonsborough and Jude Ollerenshaw, August",
      "categoryLabel": "SUPPLIER EMAILS",
      "date": "30 Aug 2027",
      "author": "Quillfrond Controls Ltd",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Jude Ollerenshaw",
          "to": "Ivo Lonsborough",
          "sentAt": "13 August 2027, 09:15",
          "subject": "Last night",
          "headerPin": {
            "pinId": "d21-p01",
            "contextLabel": "Selby · Update heading",
            "text": "From Jude Ollerenshaw, 13 August 2027, 09:15"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Selby · Jude on the update",
              "text": "Finished at ten to two. I’ve checked that the vents and fans are back on the plan. I’ll go through the other settings when I’m next in Hull. Zbigniew hung up on me, and he was right to."
            }
          ],
          "signature": "Jude"
        },
        {
          "messageId": "m-02",
          "from": "Ivo Lonsborough",
          "to": "Jude Ollerenshaw",
          "sentAt": "18 August 2027, 10:02",
          "subject": "Statement",
          "headerPin": {
            "pinId": "d21-p03",
            "contextLabel": "Selby · Statement heading",
            "text": "From Ivo Lonsborough, 18 August 2027, 10:02"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p04",
              "contextLabel": "Selby · Ivo on the picture",
              "text": "Good effort last night, all things considered. I still need a picture of the Lily House with the lamps on for the statement. Can you get me a nice one?"
            }
          ],
          "signature": "I."
        },
        {
          "messageId": "m-03",
          "from": "Jude Ollerenshaw",
          "to": "Ivo Lonsborough",
          "sentAt": "19 August 2027, 08:10",
          "subject": "Re: Statement",
          "headerPin": {
            "pinId": "d21-p05",
            "contextLabel": "Selby · Picture heading",
            "text": "From Jude Ollerenshaw, 19 August 2027, 08:10"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p06",
              "contextLabel": "Selby · Jude on the picture",
              "text": "Picture attached. The new batteries are six weeks away."
            }
          ],
          "signature": "Jude"
        },
        {
          "messageId": "m-04",
          "from": "Ivo Lonsborough",
          "to": "Jude Ollerenshaw",
          "sentAt": "26 August 2027, 19:20",
          "subject": "Hull evenings",
          "headerPin": {
            "pinId": "d21-p07",
            "contextLabel": "Selby · Evenings heading",
            "text": "From Ivo Lonsborough, 26 August 2027, 19:20"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p08",
              "contextLabel": "Selby · Ivo on the evenings",
              "text": "The keeper has written again. I’ve told him that it’s the doors, which is fair, doors do let heat out. Leave the settings as they are, please. I’ll explain when you’re next in, and it’ll cost me a pint."
            }
          ],
          "signature": "I."
        },
        {
          "messageId": "m-05",
          "from": "Jude Ollerenshaw",
          "to": "Ivo Lonsborough",
          "sentAt": "30 August 2027, 08:40",
          "subject": "Bloom mode",
          "headerPin": {
            "pinId": "d21-p09",
            "contextLabel": "Selby · Bloom mode heading",
            "text": "From Jude Ollerenshaw, 30 August 2027, 08:40"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p10",
              "contextLabel": "Selby · Jude on bloom mode",
              "text": "I’d rather go to Hull and set the heads one at a time. It’s an hour each way."
            }
          ],
          "signature": "Jude"
        },
        {
          "messageId": "m-06",
          "from": "Ivo Lonsborough",
          "to": "Jude Ollerenshaw",
          "sentAt": "30 August 2027, 08:52",
          "subject": "Re: Bloom mode",
          "headerPin": {
            "pinId": "d21-p11",
            "contextLabel": "Selby · Bloom mode reply heading",
            "text": "From Ivo Lonsborough, 30 August 2027, 08:52"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p12",
              "contextLabel": "Selby · Ivo on bloom mode",
              "text": "No time. I’ll switch it on from here. It’s a flower."
            }
          ],
          "signature": "I."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "policy",
      "code": "BOOK-22",
      "title": "Bellglass Engineer’s Handbook",
      "subtitle": "Eight pages out of ninety",
      "categoryLabel": "SUPPLIER HANDBOOK",
      "date": "01 Jun 2027",
      "author": "Quillfrond Controls Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d22-p01",
          "contextLabel": "Handbook · Version",
          "text": "Version 5, June 2027"
        },
        "ownerPin": {
          "pinId": "d22-p02",
          "contextLabel": "Handbook · Owner",
          "text": "Quillfrond Controls Ltd, Selby"
        },
        "reviewCyclePin": {
          "pinId": "d22-p03",
          "contextLabel": "Handbook · Renewed",
          "text": "With each main version"
        },
        "classificationPin": {
          "pinId": "d22-p04",
          "contextLabel": "Handbook · Readers",
          "text": "For engineers. Not usually sent to customers"
        }
      },
      "sections": [
        {
          "number": "12",
          "heading": "Set points",
          "clauses": [
            {
              "pinId": "d22-p05",
              "contextLabel": "Handbook · Page 31",
              "text": "Set point priority: P2 (group plan) takes precedence over P1 (grower’s plan)."
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Handbook · Page 32",
              "text": "Check each probe against a mercury thermometer at installation."
            }
          ]
        },
        {
          "number": "19",
          "heading": "Starting up",
          "clauses": [
            {
              "pinId": "d22-p07",
              "contextLabel": "Handbook · Page 47",
              "text": "During restart or update, vents open, fans stop and the mist valve selects side B until the controller is ready."
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Handbook · Page 48",
              "text": "Vents and fans return to plan automatically. Check all remaining settings manually."
            }
          ]
        },
        {
          "number": "24",
          "heading": "Alerts",
          "clauses": [
            {
              "pinId": "d22-p09",
              "contextLabel": "Handbook · Page 60",
              "text": "Bloom mode suppresses alerts until the specified date. Intended use: flower shows where scent triggers the heads."
            },
            {
              "pinId": "d22-p10",
              "contextLabel": "Handbook · Page 61",
              "text": "Suppressed alerts remain in the log."
            }
          ]
        },
        {
          "number": "30",
          "heading": "Tags",
          "clauses": [
            {
              "pinId": "d22-p11",
              "contextLabel": "Handbook · Page 74",
              "text": "Fit the tag to the stand, at eye level, where the camera can read it."
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "Handbook · Page 75",
              "text": "Do not laminate."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "certificate",
      "code": "LOAN-23",
      "title": "Loan Receipt and Plant Passport",
      "subtitle": "Grizelda, April 2022",
      "categoryLabel": "LOAN PAPERS",
      "date": "14 Apr 2022",
      "author": "Brackenthorpe Botanic Garden",
      "issuerName": "Brackenthorpe Botanic Garden",
      "standardTitle": "Loan of a living plant",
      "certificateNumberPin": {
        "pinId": "d23-p01",
        "contextLabel": "Loan · Passport",
        "text": "UK Plant Passport. A: Amorphophallus titanum. B: GB-00000. C: BBG-2009-114. D: GB."
      },
      "registeredEntityPin": {
        "pinId": "d23-p02",
        "contextLabel": "Loan · Plant",
        "text": "One titan arum, known as Grizelda. At rest, 31 kilograms, in a black pot. Lent to the Haverthwick Trust for ten years."
      },
      "scopeStatementPin": {
        "pinId": "d23-p03",
        "contextLabel": "Loan · Terms",
        "text": "The plant, her flower, her pollen, her seed and all pictures of her in flower belong to Brackenthorpe. Nothing is to be sold without a letter from the Curator."
      },
      "coveredLocationsPin": {
        "pinId": "d23-p04",
        "contextLabel": "Loan · Where kept",
        "text": "Tropic House, Haverthwick Glasshouses, Hull. She may be moved within the house."
      },
      "validityDatesPin": {
        "pinId": "d23-p05",
        "contextLabel": "Loan · Notice",
        "text": "The Curator is to be told on the day that a bud is seen."
      },
      "accreditationNotePin": {
        "pinId": "d23-p06",
        "contextLabel": "Loan · Received",
        "text": "Received 14 April 2022, R. Hebblewick."
      },
      "signatory": "Dr Iolanthe Wraxby, Curator"
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "CARDS-24",
      "title": "What Does She Smell Of?",
      "subtitle": "Cards left in the box by the gate, 1 to 5 September",
      "categoryLabel": "VISITOR CARDS",
      "date": "05 Sep 2027",
      "author": "Adaeze Broadribb",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Cards · Heading",
        "text": "Nine cards out of 140. Copied by A.B. The rest say “eggs” or have a drawing of a bottom."
      },
      "columns": [
        "Card",
        "Evening",
        "Where they stood",
        "What it smells of",
        "Age"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Cards · Card 1 · Card",
              "text": "1"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Cards · Card 1 · Evening",
              "text": "Wed 1 Sep"
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Cards · Card 1 · Where they stood",
              "text": "Yard, by the lobby wall"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "Cards · Card 1 · What it smells of",
              "text": "Bad eggs"
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Cards · Card 1 · Age",
              "text": "44"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p07",
              "contextLabel": "Cards · Card 2 · Card",
              "text": "2"
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "Cards · Card 2 · Evening",
              "text": "Wed 1 Sep"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Cards · Card 2 · Where they stood",
              "text": "Beside the plant"
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "Cards · Card 2 · What it smells of",
              "text": "Nothing. Warm soil"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "Cards · Card 2 · Age",
              "text": "31"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p12",
              "contextLabel": "Cards · Card 3 · Card",
              "text": "3"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Cards · Card 3 · Evening",
              "text": "Thu 2 Sep"
            },
            {
              "pinId": "d24-p14",
              "contextLabel": "Cards · Card 3 · Where they stood",
              "text": "Yard, by the lobby wall"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Cards · Card 3 · What it smells of",
              "text": "Eggs. My husband says cabbage. It is eggs"
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Cards · Card 3 · Age",
              "text": "58"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p17",
              "contextLabel": "Cards · Card 4 · Card",
              "text": "4"
            },
            {
              "pinId": "d24-p18",
              "contextLabel": "Cards · Card 4 · Evening",
              "text": "Thu 2 Sep"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Cards · Card 4 · Where they stood",
              "text": "Street end of the queue"
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "Cards · Card 4 · What it smells of",
              "text": "Chips"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Cards · Card 4 · Age",
              "text": "9"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p22",
              "contextLabel": "Cards · Card 5 · Card",
              "text": "5"
            },
            {
              "pinId": "d24-p23",
              "contextLabel": "Cards · Card 5 · Evening",
              "text": "Fri 3 Sep"
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "Cards · Card 5 · Where they stood",
              "text": "Beside the plant"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "Cards · Card 5 · What it smells of",
              "text": "A wet cat. There was a wet cat"
            },
            {
              "pinId": "d24-p26",
              "contextLabel": "Cards · Card 5 · Age",
              "text": "37"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p27",
              "contextLabel": "Cards · Card 6 · Card",
              "text": "6"
            },
            {
              "pinId": "d24-p28",
              "contextLabel": "Cards · Card 6 · Evening",
              "text": "Sat 4 Sep"
            },
            {
              "pinId": "d24-p29",
              "contextLabel": "Cards · Card 6 · Where they stood",
              "text": "Yard, by the lobby wall"
            },
            {
              "pinId": "d24-p30",
              "contextLabel": "Cards · Card 6 · What it smells of",
              "text": "Like when the cooker will not light"
            },
            {
              "pinId": "d24-p31",
              "contextLabel": "Cards · Card 6 · Age",
              "text": "66"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d24-p32",
              "contextLabel": "Cards · Card 7 · Card",
              "text": "7"
            },
            {
              "pinId": "d24-p33",
              "contextLabel": "Cards · Card 7 · Evening",
              "text": "Sat 4 Sep"
            },
            {
              "pinId": "d24-p34",
              "contextLabel": "Cards · Card 7 · Where they stood",
              "text": "Beside the plant"
            },
            {
              "pinId": "d24-p35",
              "contextLabel": "Cards · Card 7 · What it smells of",
              "text": "I wanted it to be worse"
            },
            {
              "pinId": "d24-p36",
              "contextLabel": "Cards · Card 7 · Age",
              "text": "12"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d24-p37",
              "contextLabel": "Cards · Card 8 · Card",
              "text": "8"
            },
            {
              "pinId": "d24-p38",
              "contextLabel": "Cards · Card 8 · Evening",
              "text": "Sun 5 Sep"
            },
            {
              "pinId": "d24-p39",
              "contextLabel": "Cards · Card 8 · Where they stood",
              "text": "Yard, by the lobby wall"
            },
            {
              "pinId": "d24-p40",
              "contextLabel": "Cards · Card 8 · What it smells of",
              "text": "Eggs, stronger than Thursday"
            },
            {
              "pinId": "d24-p41",
              "contextLabel": "Cards · Card 8 · Age",
              "text": "58"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d24-p42",
              "contextLabel": "Cards · Card 9 · Card",
              "text": "9"
            },
            {
              "pinId": "d24-p43",
              "contextLabel": "Cards · Card 9 · Evening",
              "text": "Sun 5 Sep"
            },
            {
              "pinId": "d24-p44",
              "contextLabel": "Cards · Card 9 · Where they stood",
              "text": "Beside the plant"
            },
            {
              "pinId": "d24-p45",
              "contextLabel": "Cards · Card 9 · What it smells of",
              "text": "Disappointment"
            },
            {
              "pinId": "d24-p46",
              "contextLabel": "Cards · Card 9 · Age",
              "text": "19"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-25",
      "kind": "notes",
      "code": "SKETCH-25",
      "title": "Winter Sketchbook",
      "subtitle": "What is written under the drawings, January to May",
      "categoryLabel": "SKETCHBOOK",
      "date": "03 May 2027",
      "author": "Constance Plimsaul",
      "meetingLocation": "A stool, near the heat",
      "attendeesPin": {
        "pinId": "d25-p01",
        "contextLabel": "Winter book · Flyleaf",
        "text": "C. Plimsaul. The book before this one was mostly ferns."
      },
      "agendaItems": [
        {
          "heading": "Winter: the two titans",
          "entries": [
            {
              "pinId": "d25-p02",
              "contextLabel": "Winter book · 19 January",
              "text": "19 January. Boadicea and Grizelda side by side, both in leaf. You cannot tell one from the other unless you draw them. Boadicea’s leaf has a notch like a bitten biscuit."
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Winter book · 2 February",
              "text": "2 February. Grizelda’s leaf came down in the night, right across the path. Nobody hurt. Rosalia would have cried, but she is at home with her knee."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Winter book · 8 March",
              "text": "8 March. Zbigniew, Jude and I lifted Grizelda out and weighed her, 52 kilos. New soil, same black pot. Nothing to draw but earth, so I drew the earth."
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "Winter book · 11 March",
              "text": "11 March. The floor painters want the window side. We walked the leaf across to the door side on a trolley, three metres of it swaying over our heads, and stood it there. Zbigniew said that he would see to the other pot after his tea. Drew the painters."
            },
            {
              "pinId": "d25-p06",
              "contextLabel": "Winter book · 3 May",
              "text": "3 May. Rosalia is back, with a stick. She read both labels on the stands and patted both pots. I drew the notch in the leaf by the door. It is wearing well."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d25-p07",
          "contextLabel": "Winter book · Inside back cover",
          "text": "Ask Rosalia how the knee is. Take her the drawing of the painters."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "The bud chart",
      "providerName": "Rosalia Hebblewick",
      "description": "Eight mornings with the measuring stick. She says that the camera can see it if it asks.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "House log",
      "providerName": "Quillfrond, Selby",
      "description": "What Bellglass did in the houses since 12 August: heat, vents, mist, alerts and doors.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The night keeper’s book",
      "providerName": "Zbigniew Torbicz",
      "description": "His own record of August and September. He would like it back by dark.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "Constance’s summer sketchbook",
      "providerName": "Constance Plimsaul",
      "description": "The words under the drawings, August and September: leaves, the lily pool and the bud.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Records of the two titans",
      "providerName": "Quillfrond, Selby",
      "description": "What the plant records say about Boadicea and Grizelda this year.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Letters between Hull and Sheffield",
      "providerName": "Rosalia Hebblewick",
      "description": "Five years of Rosalia and Dr Wraxby. An old quarrel, and the figures from the Sheffield flower of 2025.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Propagation ledger",
      "providerName": "Rosalia Hebblewick",
      "description": "Seeds, cuttings and pollen, in and out.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "Names on the evening gate",
      "providerName": "Quillfrond, Selby",
      "description": "The first eight names on the entry list.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Turn-down statement",
      "providerName": "Ambermoor Heat",
      "description": "Which sites used less electricity in August, when and for how much.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Minutes of the trustees",
      "providerName": "Secretary to the Trustees",
      "description": "The two meetings that led to the trial.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "Emails from Selby",
      "providerName": "Quillfrond, Selby",
      "description": "Six messages between the managing director and his engineer.",
      "slotCost": 2
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Engineer’s handbook",
      "providerName": "Quillfrond, Selby",
      "description": "The pages on set points, starting up, alerts and tags.",
      "slotCost": 2
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Loan papers",
      "providerName": "Brackenthorpe Botanic Garden",
      "description": "The receipt for Grizelda and the terms on which she was lent.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Box of smell cards",
      "providerName": "Adaeze Broadribb",
      "description": "What visitors wrote, and where they were standing when they wrote it.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "Constance’s winter sketchbook",
      "providerName": "Constance Plimsaul",
      "description": "January to May, in the cold months: the two titans, side by side.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Rosalia Hebblewick",
      "role": "Head Grower",
      "organisation": "Haverthwick Glasshouses",
      "location": "The potting bench",
      "look": { "skin": 3, "hair": "bun", "tone": "grey", "top": "apron", "colour": "green", "hat": "straw", "lines": true },
      "slotCost": 2,
      "bio": "Sixty-one. Has grown things here for twenty-nine years. Owns a stick, a hand lens and somebody else’s motorbike.",
      "openingLine": "Wipe your feet. Other way.",
      "defaultPinReaction": "I’ve not got my glasses and I’m not going to go and get them.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11",
          "d16-p04",
          "d16-p05",
          "d16-p10",
          "d16-p11",
          "doc-17"
        ],
        "reaction": "That’s my writing. If I’d wanted to say more I’d have bought a bigger book."
      },
      "questions": [
        {
          "id": "q01-1",
          "prompt": "How do you think she is doing?",
          "response": "She’s slowed right down. Nine centimetres! They can say what they like, I’ve got the stick. She wants keeping warm and she wants leaving alone, and she’ll get one of them.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Hebblewick · How she is doing"
        },
        {
          "id": "q01-2",
          "prompt": "What did you find when you came back in May?",
          "response": "One in leaf, one resting. Boadicea was the one resting, it said so on the stand. I’d left her in full leaf in January, and I thought, well, you’ve had a hard winter and all. Then in July there’s a bud. I sat on that upturned bucket and I cried like a tap.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Hebblewick · Back in May"
        },
        {
          "id": "q01-3",
          "prompt": "What do you make of the leaves in the Tropic House?",
          "response": "Cleanest they’ve been in years. I used to go round with a rag and vinegar for the lime. I’ve not had the rag out since the middle of August. I thought somebody was doing it for me.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Hebblewick · The clean leaves"
        }
      ],
      "pinReactions": [
        {
          "id": "x01-1",
          "triggerPinIds": [
            "d07-p02",
            "d17-p07",
            "d17-p08",
            "d17-p09",
            "d17-p10",
            "d17-p11",
            "d17-p37",
            "d17-p38",
            "d17-p39",
            "d17-p40",
            "d17-p41"
          ],
          "reaction": "Packet 4? It’s in my freezer, under the peas. Her deputy posted it. I never wrote to say thank you, because I was waiting till I could say it properly. Has she been blaming the lad? Oh, for heaven’s sake, Io.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Hebblewick · Shown packet 4"
        },
        {
          "id": "x01-2",
          "triggerPinIds": [
            "d25-p05",
            "d25-p06",
            "d15-p15",
            "d15-p17",
            "d15-p18",
            "d15-p19"
          ],
          "reaction": "Give me that. The leaf went to the door. So what was under the window was . . . I raised Boadicea from a seed. I know her. I’d have said that I knew her. That’s Io’s plant in bud, isn’t it? And I’ve had my picture took with it.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Hebblewick · Shown the move in March",
          "early": {
            "questionId": "q01-2",
            "reaction": "I was off with my knee. Other folk kept the books, and I dare say they did their best. I know what’s in my own house, thank you. I don’t need it reading out to me.",
            "reactionPinId": "i01-p06",
            "reactionContextLabel": "Hebblewick · Shown the winter papers"
          }
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Jude Ollerenshaw",
      "role": "Installations Engineer",
      "organisation": "Quillfrond Controls Ltd",
      "location": "His van, outside the yard",
      "look": { "skin": 2, "hair": "curls", "tone": "blond", "top": "polo", "colour": "blue" },
      "slotCost": 2,
      "bio": "Twenty-seven. Five years with Rosalia, three with Quillfrond. Still wipes his feet the right way.",
      "openingLine": "Is she in there? No, I’ll wait here. It’s fine.",
      "defaultPinReaction": "I’d have to look at that on the laptop, and the laptop’s having a day.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "d21-p01",
          "d21-p02",
          "d21-p05",
          "d21-p06",
          "d21-p09",
          "d21-p10"
        ],
        "reaction": "Yeah, that’s mine. I’ve nothing to add to it."
      },
      "questions": [
        {
          "id": "q02-1",
          "prompt": "How does the camera measure the bud?",
          "response": "It finds the tip and counts down to a mark on the floor. It’s good, it’s never more than a centimetre out. It doesn’t know what’s in between. I’ve only seen the numbers this week, I’ve not been let in.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Ollerenshaw · The camera"
        },
        {
          "id": "q02-2",
          "prompt": "What happened on the night of the lamp test?",
          "response": "The switch went off at half past ten and Zbigniew was brilliant. Those lamps are older than I am. Ivo rang the next day, he wanted a picture of the pool. I took him one. It’s a good picture.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Ollerenshaw · The lamp test"
        },
        {
          "id": "q02-3",
          "prompt": "Why did you leave the garden?",
          "response": "They could pay me nineteen thousand and Selby could pay me thirty. My mum had just stopped work. I wrote Ros a letter and she never answered it. I left thirty-one orchids on the back shelf. I expect they’re dead.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Ollerenshaw · Leaving"
        }
      ],
      "pinReactions": [
        {
          "id": "x02-1",
          "triggerPinIds": [
            "d12-p05",
            "d12-p01",
            "d14-p07",
            "d03-p16",
            "d03-p11",
            "d22-p07",
            "d22-p08"
          ],
          "reaction": "Side B? It’s only meant to sit there while the thing wakes up. I put the vents and the fans right and then I never went back to check the rest. That’s nearly four weeks.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Ollerenshaw · Shown side B"
        },
        {
          "id": "x02-2",
          "triggerPinIds": [
            "d12-p17",
            "d12-p18",
            "d12-p22",
            "d06-p07",
            "d24-p05",
            "d24-p15",
            "d24-p30",
            "d24-p40"
          ],
          "reaction": "That’s head 4. That isn’t a smell head. Who’s next to that wall? Is anybody standing there now? Give me your phone.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Ollerenshaw · Shown the lobby wall"
        },
        {
          "id": "x02-3",
          "triggerPinIds": [
            "d07-p02",
            "d16-p07",
            "d16-p09"
          ],
          "reaction": "I was there for the first night. There isn’t any pollen on the first night. She knows that better than anybody. I held the torch and got the last train.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Ollerenshaw · Shown Dr Wraxby’s letter"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Zbigniew Torbicz",
      "role": "Night Keeper",
      "organisation": "Haverthwick Glasshouses",
      "location": "The boiler room",
      "look": { "skin": 1, "hair": "crop", "tone": "grey", "top": "jumper", "colour": "navy", "hat": "beanie", "beard": "full", "lines": true },
      "slotCost": 2,
      "bio": "Sixty-three. Came to Hull on a ship to mend its engine and stayed for the boilers. Reads poetry between two and four.",
      "openingLine": "Sit. Not on the pipe.",
      "defaultPinReaction": "I have nothing to add to this. I am better at night.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p04",
          "d07-p05",
          "d07-p06",
          "doc-13"
        ],
        "reaction": "This I wrote. At night one writes only what is needed."
      },
      "questions": [
        {
          "id": "q03-1",
          "prompt": "Why have you been lighting the old boiler?",
          "response": "Because the house was falling. Four evenings, always near supper. I look at the glass, I see 21, I light. When it is good I do not light. Habit! I have a habit of reading the thermometer.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Torbicz · The old boiler"
        },
        {
          "id": "q03-2",
          "prompt": "What happened when they tested the lamps?",
          "response": "I read a long poem in my head, it takes twelve minutes. When I came to the end I needed the torch. We were eleven people by the water. The gate was honest, it opened by hand.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Torbicz · The dark"
        },
        {
          "id": "q03-3",
          "prompt": "Can the roof be shut without the computer?",
          "response": "Yes. Twelve wheels, one man, one hour and a half. The wheels are good, they are from 1869. The man is until 30 September.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Torbicz · The wheels"
        }
      ],
      "pinReactions": [
        {
          "id": "x03-1",
          "triggerPinIds": [
            "d19-p10",
            "d19-p16",
            "d19-p28",
            "d19-p40",
            "d19-p11",
            "d19-p17",
            "d19-p29",
            "d19-p41"
          ],
          "reaction": "These are my evenings. Look, the same hours. I lit the fire against them and they were paid to put it out? I would like to say something in Polish.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Torbicz · Shown the hours"
        },
        {
          "id": "x03-2",
          "triggerPinIds": [
            "d13-p09",
            "d13-p13",
            "d12-p17",
            "d12-p18",
            "d12-p22"
          ],
          "reaction": "Thirteen on the meter and I have lit nothing since the Tuesday. I wrote both numbers down and I did not subtract. I shut one valve, the stiff one. I shut it now properly, and you ring them.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Torbicz · Shown the meter"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Constance Plimsaul",
      "role": "Volunteer",
      "organisation": "Haverthwick Glasshouses",
      "location": "Her stool, Tropic House",
      "look": { "skin": 1, "hair": "bob", "tone": "white", "top": "cardigan", "colour": "pink", "specs": "round", "extra": "pencil", "lines": true },
      "slotCost": 1,
      "bio": "Seventy-nine. Traced ships’ plans from 1964 to 1995 and never once was asked what she thought of them.",
      "openingLine": "You may look over my shoulder, but not in my light.",
      "defaultPinReaction": "I’ve nothing to add to that, dear. I could draw it for you.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p10",
          "d07-p11",
          "doc-14",
          "doc-25"
        ],
        "reaction": "That’s one of mine, dear. I’ve nothing to add, unless you want it shaded."
      },
      "questions": [
        {
          "id": "q04-1",
          "prompt": "Do you see anything the others miss?",
          "response": "Only what is there. People look at a thing until they have the name of it, and then they stop.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Plimsaul · What is there"
        },
        {
          "id": "q04-2",
          "prompt": "How do you know one flower from another in the lily pool?",
          "response": "You count. There has been one at a time all summer. They come up white, the next evening they are pink, and then they go under. I have never seen one go back.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Plimsaul · The lily pool"
        },
        {
          "id": "q04-3",
          "prompt": "What is it like to sit beside the bud?",
          "response": "Very quiet. It is like waiting for somebody to come out of an operation. She smells of nothing. It is a little stronger by the yard, but that is not her.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Plimsaul · Beside the bud"
        }
      ],
      "pinReactions": [
        {
          "id": "x04-1",
          "triggerPinIds": [
            "d05-p05"
          ],
          "reaction": "Pink. Then it’s the second evening. And that fountain is going, look. I can hear it.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Plimsaul · Shown picture 4"
        },
        {
          "id": "x04-2",
          "triggerPinIds": ["d15-p18", "d15-p19", "d15-p15", "d15-p16"],
          "reaction": "It says that a leaf died and another one came up in a week. I drew that leaf in January and I drew it in May, and it is one leaf with a notch in it. We only walked it across the room.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Plimsaul · Shown the records"
        },
        {
          "id": "x04-3",
          "triggerPinIds": [
            "d12-p20"
          ],
          "reaction": "That was me. I thought that she might go early and there would be nobody with her.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Plimsaul · Shown card 11"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Adaeze Broadribb",
      "role": "Front of House Manager",
      "organisation": "Haverthwick Glasshouses",
      "location": "The front lobby",
      "look": { "skin": 6, "hair": "afro", "tone": "black", "top": "apron", "colour": "mustard", "extra": "earrings" },
      "slotCost": 1,
      "bio": "Thirty-four. Has sold tea at a zoo, a cathedral and a prison. Says that this is the first one with weather indoors.",
      "openingLine": "Two minutes. If the phone rings it’s one minute.",
      "defaultPinReaction": "Lovely. I’ve nothing to add to it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-24"
        ],
        "reaction": "Lovely. I wrote that. I’ve nothing to add to it."
      },
      "questions": [
        {
          "id": "q05-1",
          "prompt": "How long do people stay with the plant?",
          "response": "They won’t shift! You’d think, it’s a green stick, you’d look, you’d go. Three quarters of an hour, some of them. One man proposed. Ivo says 20 minutes, and I said, Ivo, have you met people?",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Broadribb · How long they stay"
        },
        {
          "id": "q05-2",
          "prompt": "Who was put on the entry list first?",
          "response": "Me and Theodora. And I wanted a name that wasn’t a person, just to try the thing. Then the phone rang, and I never went back to him.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Broadribb · The first names"
        },
        {
          "id": "q05-3",
          "prompt": "Who asked for the blocks under the pot?",
          "response": "Me. The back row was seeing nothing but other people’s hats. Zbigniew’s been putting a layer in every night since Friday. Did nobody say?",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Broadribb · The blocks"
        }
      ],
      "pinReactions": [
        {
          "id": "x05-1",
          "triggerPinIds": ["d07-p05"],
          "reaction": "M. Ulch! That’s Mulch. That’s the cat. I typed him in on the third of August for a test. That’s the only place in the world where he’s got an initial. How has somebody sold him a heat pump?",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Broadribb · Shown Mr Ulch"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Iolanthe Wraxby",
      "role": "Curator",
      "organisation": "Brackenthorpe Botanic Garden, Sheffield",
      "location": "By telephone",
      "look": { "skin": 2, "hair": "waves", "tone": "grey", "top": "blazer", "colour": "violet", "specs": "half", "extra": "flower", "lines": true },
      "slotCost": 1,
      "bio": "Sixty-two. Three books on arums and one on forgiveness, which did not sell.",
      "openingLine": "You have until my kettle boils. It is a slow kettle.",
      "defaultPinReaction": "I cannot see it from here, and I do not care to have it described.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p01",
          "d07-p02",
          "d07-p03",
          "d16-p01",
          "d16-p02",
          "d16-p03",
          "d16-p06",
          "d16-p07",
          "d16-p08",
          "d16-p09"
        ],
        "reaction": "I wrote that, and I do not repeat myself for company."
      },
      "questions": [
        {
          "id": "q06-1",
          "prompt": "What are the terms of the loan?",
          "response": "That she is mine. That I am told if she buds. That nobody sells so much as a postcard without a letter from me. Rosalia signed it. She drew a small dog on it.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Wraxby · Terms of the loan"
        },
        {
          "id": "q06-2",
          "prompt": "How quickly does a titan put up a leaf?",
          "response": "Ours made ten centimetres on a good day. So three metres is a month at the very least, and more often three. Anybody who tells you that it can be done in a week is selling something.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Wraxby · A titan leaf"
        },
        {
          "id": "q06-3",
          "prompt": "When will the plant in Hull open?",
          "response": "How would I know? Nobody has written to me. Tell me when she gains two centimetres in a day and I will count three evenings from there.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Wraxby · When she will open"
        }
      ],
      "pinReactions": [
        {
          "id": "x06-1",
          "triggerPinIds": [
            "d17-p07",
            "d17-p08",
            "d17-p09",
            "d17-p10",
            "d17-p11",
            "d17-p37",
            "d17-p38",
            "d17-p39",
            "d17-p40",
            "d17-p41"
          ],
          "reaction": "Posted by my own deputy. Then I owe that boy an apology, and Rosalia owes me a thank-you letter. We shall see who is quicker.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Wraxby · Shown the ledger entry"
        },
        {
          "id": "x06-2",
          "triggerPinIds": [
            "d25-p05",
            "d15-p18",
            "d15-p19"
          ],
          "reaction": "Read me that again. Then it is Grizelda who is in bud. In Hull. And I have been told nothing. Is she beautiful? No, do not tell me. I shall look up the trains.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Wraxby · Shown the two pots"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Ivo Lonsborough",
      "role": "Managing Director",
      "organisation": "Quillfrond Controls Ltd",
      "location": "The office, Selby",
      "look": { "skin": 1, "hair": "side", "tone": "brown", "top": "suit", "colour": "grey" },
      "slotCost": 1,
      "bio": "Forty-five. Mortgaged his house for the first Bellglass and nearly got it back.",
      "openingLine": "Come in, come in. Isn’t she fantastic? I’ve got her on the big screen.",
      "defaultPinReaction": "Good question. I’ll get somebody to come back to you on that.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "d21-p03",
          "d21-p04",
          "d21-p07",
          "d21-p08",
          "d21-p11",
          "d21-p12"
        ],
        "reaction": "That one came from me, yes. I think it says it all, really."
      },
      "questions": [
        {
          "id": "q07-1",
          "prompt": "What part does Ambermoor play?",
          "response": "They own most of us. They’re an energy company, so they like us to be flexible now and then. It’s a few evenings. A plant doesn’t know what time it is.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Lonsborough · Ambermoor"
        },
        {
          "id": "q07-2",
          "prompt": "Why is the September update on that Thursday?",
          "response": "Because it’s the second one. It’s always the second one. She opens on Saturday, so it’s done and dusted by then. If it were the same night I’d move it, of course I would.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Lonsborough · The Thursday"
        },
        {
          "id": "q07-3",
          "prompt": "What does bloom mode do?",
          "response": "It stops the plant ringing everybody up at three in the morning. The safety things are separate. I’m almost sure that they’re separate. I’ll ask Jude.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Lonsborough · Bloom mode"
        }
      ],
      "pinReactions": [
        {
          "id": "x07-1",
          "triggerPinIds": [
            "d14-p05",
            "d13-p03",
            "d21-p06"
          ],
          "reaction": "All right. The lamps went out. It was twelve minutes and the new batteries take six weeks, and you were all deciding in three. I thought that nobody would ever need them.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Lonsborough · Shown the lamp test",
          "early": {
            "questionId": "q07-3",
            "reaction": "Oh, that’s a lovely thing to have kept. We were over there half of August, I hardly saw my own bed. Now, have you seen her on the big screen? Stand here. No, here. You get the whole of the frill.",
            "reactionPinId": "i07-p07",
            "reactionContextLabel": "Lonsborough · Shown papers from August"
          }
        },
        {
          "id": "x07-2",
          "triggerPinIds": [
            "d07-p05"
          ],
          "reaction": "Ambermoor write to all sorts of people. I don’t see the letters. Eighty-nine a month is quite good, actually.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Lonsborough · Shown Mr Ulch’s letter"
        },
        {
          "id": "x07-3",
          "triggerPinIds": [
            "d18-p10",
            "d18-p11",
            "d18-p12",
            "d18-p13"
          ],
          "reaction": "We share a customer list across the group. Everybody does that, don’t they? He’s a what?",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Lonsborough · Shown the third name"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "Dr Wraxby says a packet of pollen is missing and points to Jude Ollerenshaw."
      },
      {
        "id": "c-02",
        "text": "The staff chart says Mr Skeffling was paid by the supplier and then voted for the trial."
      },
      {
        "id": "c-03",
        "text": "The supplier says a plant’s history goes wherever the plant goes."
      },
      {
        "id": "c-04",
        "text": "The supplier says all mist water passes under an ultraviolet lamp."
      },
      {
        "id": "c-05",
        "text": "The supplier says an update can be moved if the garden asks seven days before."
      },
      {
        "id": "c-06",
        "text": "The supplier says bloom mode leaves every safety alert on."
      },
      {
        "id": "c-07",
        "text": "The supplier says either side may leave with 60 days’ notice."
      },
      {
        "id": "c-08",
        "text": "The supplier says it keeps £1.50 of every ticket."
      },
      {
        "id": "c-09",
        "text": "The supplier says it never sees a card number."
      },
      {
        "id": "c-10",
        "text": "The supplier says its probes are right to within half a degree."
      },
      {
        "id": "c-11",
        "text": "The supplier says the August update went in as planned."
      },
      {
        "id": "c-12",
        "text": "The supplier says the exit lamps stayed lit for 60 minutes with the mains off."
      },
      {
        "id": "c-13",
        "text": "The supplier says the garden can take all its plant records away as a spreadsheet."
      },
      {
        "id": "c-14",
        "text": "The supplier says the gate opened by hand when the mains was off."
      },
      {
        "id": "c-15",
        "text": "The supplier says the gate refuses a ticket that has been used."
      },
      {
        "id": "c-16",
        "text": "The supplier says the plant will open on the night of Saturday 11 September."
      },
      {
        "id": "c-17",
        "text": "The supplier says the Tropic House cools on some evenings because the Yard door is opened for visitors."
      },
      {
        "id": "c-18",
        "text": "The supplier says there will never be more than 60 people in the Tropic House."
      },
      {
        "id": "c-19",
        "text": "The supplier says visitors’ details are kept in the United Kingdom."
      },
      {
        "id": "c-20",
        "text": "The supplier says visitors’ names and addresses are used for entry and for nothing else."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A name taken from the letters to the Director reached the supplier’s owner."
      },
      {
        "id": "e-02",
        "text": "A name typed in at the evening gate reached the supplier’s owner."
      },
      {
        "id": "e-03",
        "text": "A name written on the paper list of Friends reached the supplier’s owner."
      },
      {
        "id": "e-04",
        "text": "Mr Skeffling gave away the supplier’s fee and did not vote."
      },
      {
        "id": "e-05",
        "text": "Mr Skeffling kept the supplier’s fee and did not vote."
      },
      {
        "id": "e-06",
        "text": "Mr Skeffling kept the supplier’s fee and voted for the trial."
      },
      {
        "id": "e-07",
        "text": "Packet 4 was carried to Hull by Jude Ollerenshaw."
      },
      {
        "id": "e-08",
        "text": "Packet 4 was given to the supplier by Jude Ollerenshaw."
      },
      {
        "id": "e-09",
        "text": "Packet 4 was posted to Hull by Brackenthorpe."
      },
      {
        "id": "e-10",
        "text": "The alerts held since 1 September are for gas that escapes while the boiler is cold."
      },
      {
        "id": "e-11",
        "text": "The alerts held since 1 September are for gas that escapes while the boiler is lit."
      },
      {
        "id": "e-12",
        "text": "The alerts held since 1 September are for scent that comes from the bud."
      },
      {
        "id": "e-13",
        "text": "The August update let the Tropic House go cold until the night keeper shut the roof by hand."
      },
      {
        "id": "e-14",
        "text": "The August update let the Tropic House go cold until the roof shut itself at the end of the update."
      },
      {
        "id": "e-15",
        "text": "The August update let the Tropic House go cold until the supplier shut the roof from Selby."
      },
      {
        "id": "e-16",
        "text": "The four cool evenings in August were caused by an open door, and nobody was paid for them."
      },
      {
        "id": "e-17",
        "text": "The four cool evenings in August were chosen by the grower, and the garden was paid for them."
      },
      {
        "id": "e-18",
        "text": "The four cool evenings in August were chosen by the supplier’s owner, and the supplier was paid for them."
      },
      {
        "id": "e-19",
        "text": "The lamps lasted 12 minutes, and picture 4 was taken on 17 August."
      },
      {
        "id": "e-20",
        "text": "The lamps lasted 12 minutes, and picture 4 was taken on 18 August."
      },
      {
        "id": "e-21",
        "text": "The lamps lasted 25 minutes, and picture 4 was taken on 18 August."
      },
      {
        "id": "e-22",
        "text": "The mist since 12 August has been treated rain water."
      },
      {
        "id": "e-23",
        "text": "The mist since 12 August has been untreated rain water."
      },
      {
        "id": "e-24",
        "text": "The mist since 12 August has been untreated town water."
      },
      {
        "id": "e-25",
        "text": "The night plan would put up to 120 people in the Tropic House at once."
      },
      {
        "id": "e-26",
        "text": "The night plan would put up to 180 people in the Tropic House at once."
      },
      {
        "id": "e-27",
        "text": "The night plan would put up to 60 people in the Tropic House at once."
      },
      {
        "id": "e-28",
        "text": "The plant in bud was bought by Haverthwick after the cold of 2018."
      },
      {
        "id": "e-29",
        "text": "The plant in bud was lent by Brackenthorpe."
      },
      {
        "id": "e-30",
        "text": "The plant in bud was raised from seed at Haverthwick."
      },
      {
        "id": "e-31",
        "text": "The plant’s own growth has almost stopped, which points to an opening on Monday 13 September."
      },
      {
        "id": "e-32",
        "text": "The plant’s own growth has almost stopped, which points to an opening on Thursday 9 September."
      },
      {
        "id": "e-33",
        "text": "The plant’s own growth is steady, which points to an opening on Saturday 11 September."
      },
      {
        "id": "e-34",
        "text": "The probes read higher than the night keeper’s mercury glass."
      },
      {
        "id": "e-35",
        "text": "The probes read lower than the night keeper’s mercury glass."
      },
      {
        "id": "e-36",
        "text": "The probes read the same as the night keeper’s mercury glass, to within half a degree."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A cold night could stop the plant from opening at all."
      },
      {
        "id": "m-02",
        "text": "A fire or an explosion could follow from a warning that nobody received."
      },
      {
        "id": "m-03",
        "text": "A former member of staff could be passing plant material to a competitor."
      },
      {
        "id": "m-04",
        "text": "A house could be too full to empty safely in a fire."
      },
      {
        "id": "m-05",
        "text": "A trustee could be putting his own income before the garden’s."
      },
      {
        "id": "m-06",
        "text": "Fuel could be burned night after night for no reason."
      },
      {
        "id": "m-07",
        "text": "Leaves could be harmed by lime in the water."
      },
      {
        "id": "m-08",
        "text": "People’s personal data could be used for a purpose that they were never told about."
      },
      {
        "id": "m-09",
        "text": "Plant records could be lost if the garden leaves the supplier."
      },
      {
        "id": "m-10",
        "text": "Several people could get in on one ticket."
      },
      {
        "id": "m-11",
        "text": "Staff and visitors could breathe in harmful bacteria."
      },
      {
        "id": "m-12",
        "text": "Strangers could be walking through the houses at night."
      },
      {
        "id": "m-13",
        "text": "The garden could break an agreement about a plant that is not its own."
      },
      {
        "id": "m-14",
        "text": "The garden’s plants could be put second to somebody else’s income."
      },
      {
        "id": "m-15",
        "text": "The heat could be set by a thermometer that reads wrong."
      },
      {
        "id": "m-16",
        "text": "Ticket holders could arrive on the wrong night."
      },
      {
        "id": "m-17",
        "text": "Visitors could be left in the dark on a route that the trustees believe is safe."
      },
      {
        "id": "m-18",
        "text": "Visitors’ bank cards could be used by a thief."
      },
      {
        "id": "m-19",
        "text": "Visitors’ details could be sent abroad without safeguards."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every alert that has been held back is released and checked today by a gas engineer, and none can be held again without our agreement."
    },
    {
      "id": "k-02",
      "text": "No update runs while the plant is in bud, and each later one waits for the head grower’s written agreement and somebody at the wheels."
    },
    {
      "id": "k-03",
      "text": "Quillfrond shares visitors’ details only with carefully selected partners."
    },
    {
      "id": "k-04",
      "text": "Quillfrond tries to balance savings on heat with the needs of the plants."
    },
    {
      "id": "k-05",
      "text": "The exit lamps get new batteries and pass a full test, timed by the garden with the power off, before anybody visits after dark."
    },
    {
      "id": "k-06",
      "text": "The gate counts people out as well as in, and closes at the number in the fire assessment, tested by us before the first night opening."
    },
    {
      "id": "k-07",
      "text": "The gate is changed so that no ticket works twice, and we try one hundred used tickets before the first night opening."
    },
    {
      "id": "k-08",
      "text": "The temperature probes are replaced, and checked against mercury glass for a week before signature."
    }
  ],
  "midweek": {
    "kind": "late_file",
    "requestId": "req-15",
    "email": {
      "subject": "Constance has found her winter sketchbook",
      "body": [
        "Constance’s winter sketchbook has turned up. The tea table in the lobby has one short leg, and somebody had put the book under it. She has wiped the cover and says that no harm was done.",
        "It is on the request list with everything else. It costs the same as any paper of its size, and whether you have time for it is for you to judge."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
