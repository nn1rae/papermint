import type { CaseDefinition } from '../src/engine/types';

export const CASE_22: CaseDefinition = {
  "id": "pellowby-homeward-2029",
  "title": "The Brigadier Goes Dancing on Saturdays",
  "clientOrganisation": "Pellowby’s Steam Laundry",
  "clientSector": "Laundry to a cathedral city, by steam, since 1871",
  "supplierName": "Hemsmark Ltd",
  "proposedService": "Homeward: a tag in every garment, gates that read it, washing by recipe, and a night line",
  "dataHeldSummary": "Customers’ names and addresses, what they wear, and where it was last seen",
  "contractValueSummary": "£34,000 over three years",
  "decisionDeadlineSummary": "Friday 23 November 2029, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Brigadier Thirkettle died in March. Every Saturday night since September, his dress shirts have been out at a ballroom until twenty to eleven. They come in to be washed on Wednesday, worn, and they go home to his widow on Friday, with a bill. He never danced. The laundry’s new tags know where every garment has been, and the supplier says that a tag cannot be wrong. On Saturday the city gets a new Bishop, and nearly everything that he will wear is in the building.",
  "managerName": "Ruby Pellowby",
  "managerRole": "Owner",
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
      "08:00 STEAM UP",
      "12:00 STARCH",
      "15:30 THE VAN"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The press room",
      "kindLabel": "STEAM LAUNDRY · 1871",
      "city": "Skelminster",
      "summary": "Eleven irons, one long rail and a red cord. The rules are painted on the wall.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "The counter",
      "kindLabel": "COUNTER AND HATCH",
      "city": "Tenter Lane",
      "summary": "A bell, a hook with the keys on it, and a gold basket.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "The Palais",
      "kindLabel": "BALLROOM",
      "city": "Station Road",
      "summary": "A new floor on 4,000 springs. The cloakroom has a gate, for the tablecloths.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-04",
      "name": "Hemsmark Ltd",
      "kindLabel": "SUPPLIER",
      "city": "Harrogate",
      "summary": "Nineteen people and a recipe book. Everybody goes home at eleven.",
      "tileAccent": "mint"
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
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Gone Dancing",
      "subtitle": "Please wipe your feet. The floor is clean, and so is everything else",
      "categoryLabel": "INTERNAL MEMO",
      "date": "19 Nov 2029",
      "author": "Ruby Pellowby",
      "fromRole": "Ruby Pellowby, owner",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Hemsmark Ltd, Harrogate"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Homeward: a tag in every garment, gates that read it, washing by recipe, and a night line"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£34,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 23 November 2029, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The laundry",
          "text": "My great-great-grandfather opened this laundry in 1871, to wash for the Minster. We still do. We also wash for a judge, a bell-foundry, a bakehouse, an undertaker and anybody who comes to the counter. It is all done by steam."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The trial",
          "text": "Since Monday 1 October we have had Homeward on trial. Hemsmark sewed a tag the size of a grain of rice into 6,140 garments. One gate reads them when they come in and another reads them when they go out. Before that we used safety pins, and Vesta Ainscough."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The basket",
          "text": "It has been a very good seven weeks. Nothing has been lost, and that has never happened to us before. Hemsmark gave me a gold basket at the end of the first week. I keep it on the counter."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The Brigadier",
          "text": "Then Mrs Thirkettle wrote. Her husband, the Brigadier, died in March. We have washed five of his dress shirts every week since October, and every week they have been worn. I looked them up. On Saturday nights they are at the Palais, which is a ballroom."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · What I was told",
          "text": "I asked Hemsmark, who told me that a tag cannot be wrong. I asked Vesta, who told me that he was always hard on collars. I asked Mr Ruddock, who feeds the boiler. He said that it was cold weather for it."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The other letters",
          "text": "There have been other letters. The bell-founder says that his coat smells of flowers. The baker is upset about a tart. The Dean’s wife has asked me whether the Palais has a chapel. I have put them all in."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · The deadline",
          "text": "On Saturday the Minster enthrones a new Bishop, and we have 212 pieces to get ready for it. One of them is a cope that is older than the railway. The trial ends on Friday at five. If I have not signed by then, Homeward is switched off, and we go back to pins on the busiest night of my life."
        },
        {
          "pinId": "d01-p12",
          "contextLabel": "Memo · What I want",
          "text": "Find out who is dancing. Then tell me whether I should sign."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Homeward",
      "subtitle": "Answers from Hemsmark Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "12 Nov 2029",
      "author": "Felix Penrose",
      "respondentOrg": "Hemsmark Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Felix Penrose, managing director, on 12 November 2029."
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "TAG-01",
          "domain": "Tags",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · TAG-01 question",
            "text": "What is inside a tag?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · TAG-01 response",
            "text": "A number, and nothing else. Nobody can read a name off it."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · TAG-01 notes",
            "text": "Rice-grain size. Tested under boiling and starching conditions."
          }
        },
        {
          "rowId": "q-02",
          "refCode": "TAG-02",
          "domain": "Tags",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · TAG-02 question",
            "text": "How does a garment find its way home?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · TAG-02 response",
            "text": "All garments are returned to their owners using the sewn-in tag."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · TAG-02 notes",
            "text": "One tag remains in service for the life of the garment."
          }
        },
        {
          "rowId": "q-03",
          "refCode": "GATE-01",
          "domain": "Gates",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · GATE-01 question",
            "text": "Where are the tags read?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · GATE-01 response",
            "text": "Only at Homeward gates. No tracking between gates."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · GATE-01 notes",
            "text": "186 gates in northern England."
          }
        },
        {
          "rowId": "q-04",
          "refCode": "COUNT-01",
          "domain": "Counting",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · COUNT-01 question",
            "text": "How do we know that nothing is lost?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · COUNT-01 response",
            "text": "Every evening the gates count what came in against what went home. At Pellowby’s nothing has been lost on any night of the trial."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · COUNT-01 notes",
            "text": "Pellowby’s received one of four gold basket awards issued to date."
          }
        },
        {
          "rowId": "q-05",
          "refCode": "WASH-01",
          "domain": "Washing",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · WASH-01 question",
            "text": "Who decides how a thing is washed?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · WASH-01 response",
            "text": "You do. You choose a programme for every garment, and the washer follows it to the letter."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · WASH-01 notes",
            "text": "Hemsmark maintains the common book of 22 wash programmes."
          }
        },
        {
          "rowId": "q-06",
          "refCode": "WASH-02",
          "domain": "Washing",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · WASH-02 question",
            "text": "How do we know that a load has been washed?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · WASH-02 response",
            "text": "It comes back with a ribbon that gives the heat and the time. If it has a ribbon, it has been washed."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · WASH-02 notes",
            "text": "The customer retains the ribbon."
          }
        },
        {
          "rowId": "q-07",
          "refCode": "NIGHT-01",
          "domain": "Nights",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · NIGHT-01 question",
            "text": "What happens if something goes wrong at night?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · NIGHT-01 response",
            "text": "Every alarm is answered within twenty seconds, at any hour. In October we did not miss one."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · NIGHT-01 notes",
            "text": "Typical response time was four seconds."
          }
        },
        {
          "rowId": "q-08",
          "refCode": "STOP-01",
          "domain": "Safety",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · STOP-01 question",
            "text": "Can we stop the machinery ourselves?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · STOP-01 response",
            "text": "Yes. Pull the red cord, and the rail, the presses and the washers all stop."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · STOP-01 notes",
            "text": "It was pulled four times in October. Everything stopped inside two seconds, each time."
          }
        },
        {
          "rowId": "q-09",
          "refCode": "DATA-01",
          "domain": "Accounts",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · DATA-01 question",
            "text": "Who can open a customer’s page?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · DATA-01 response",
            "text": "The customer, with a password, and your own counter."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · DATA-01 notes",
            "text": "Passwords are stored in a form that cannot be read back."
          }
        },
        {
          "rowId": "q-10",
          "refCode": "MONEY-01",
          "domain": "Leaving",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · MONEY-01 question",
            "text": "What does it cost us to leave?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · MONEY-01 response",
            "text": "Nothing, on 60 days’ notice. The tags stay in the clothes."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · MONEY-01 notes",
            "text": "Tags are excluded from equipment returns."
          }
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-03",
      "code": "PLAN-03",
      "title": "From the Hatch to the Van",
      "subtitle": "Homeward at Pellowby’s",
      "categoryLabel": "SYSTEM PLAN",
      "date": "28 Sep 2029",
      "author": "Orla Moxon",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Homeward at Pellowby’s, Tenter Lane, Skelminster. Drawn by O. Moxon, 28 September 2029, on an ironing board."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 628,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone THE LAUNDRY",
          "label": "THE LAUNDRY",
          "sublabel": "Steam, starch and people",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 592
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone HOMEWARD",
          "label": "HOMEWARD",
          "sublabel": "Hemsmark’s computer, 10.50.0.14",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 592
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone OUTSIDE",
          "label": "OUTSIDE",
          "sublabel": "Everybody else",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 592
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Drop-off hatch",
          "label": "Drop-off hatch",
          "sublabel": "Reads the tag, day or night",
          "nodeType": "client",
          "x": 30,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Counter telephone",
          "label": "Counter telephone",
          "sublabel": "Zadie, until six",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Washers 1 to 6",
          "label": "Washers 1 to 6",
          "sublabel": "Steam, with a pen chart each",
          "nodeType": "ops",
          "x": 30,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Starch kettles",
          "label": "Starch kettles",
          "sublabel": "An alarm if they boil",
          "nodeType": "ops",
          "x": 30,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Press room shelf",
          "label": "Press room shelf",
          "sublabel": "A small gate, reads at midnight",
          "nodeType": "edge",
          "x": 30,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a6",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Last gate",
          "label": "Last gate",
          "sublabel": "By the back door, for the van",
          "nodeType": "edge",
          "x": 30,
          "y": 524,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-b1",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Tag list",
          "label": "Tag list",
          "sublabel": "Number, name, home address",
          "nodeType": "data",
          "x": 386,
          "y": 74,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b2",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Night line",
          "label": "Night line",
          "sublabel": "Takes calls and alarms",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b3",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Recipe book",
          "label": "Recipe book",
          "sublabel": "22 programmes",
          "nodeType": "data",
          "x": 386,
          "y": 254,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b4",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Alarm desk",
          "label": "Alarm desk",
          "sublabel": "Passes them to the night line",
          "nodeType": "compute",
          "x": 386,
          "y": 344,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b5",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Daily count",
          "label": "Daily count",
          "sublabel": "In against out",
          "nodeType": "compute",
          "x": 386,
          "y": 434,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b6",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Customer’s page",
          "label": "Customer’s page",
          "sublabel": "One for each customer",
          "nodeType": "compute",
          "x": 386,
          "y": 524,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-c1",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box The van",
          "label": "The van",
          "sublabel": "Goes where the list says",
          "nodeType": "external",
          "x": 756,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c2",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Keyholder",
          "label": "Keyholder",
          "sublabel": "Whoever is on the form",
          "nodeType": "external",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c3",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box 40 other laundries",
          "label": "40 other laundries",
          "sublabel": "The same recipe book",
          "nodeType": "external",
          "x": 756,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c4",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Box Hemsmark’s office",
          "label": "Hemsmark’s office",
          "sublabel": "Harrogate, nine to five",
          "nodeType": "external",
          "x": 756,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c5",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Box Mr Penrose",
          "label": "Mr Penrose",
          "sublabel": "Sends baskets",
          "nodeType": "external",
          "x": 756,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c6",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Box Customers at home",
          "label": "Customers at home",
          "sublabel": "With a password",
          "nodeType": "external",
          "x": 756,
          "y": 524,
          "width": 194,
          "height": 70
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Line Tag number",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Tag number",
          "protocol": "Radio"
        },
        {
          "id": "e-02",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Line Address",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Address",
          "protocol": "Printed list"
        },
        {
          "id": "e-03",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Line Calls after six",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "Calls after six",
          "protocol": "Telephone"
        },
        {
          "id": "e-04",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Line Alarms",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "Alarms",
          "protocol": "Telephone"
        },
        {
          "id": "e-05",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Line Programme",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Programme",
          "protocol": "Network"
        },
        {
          "id": "e-06",
          "pinId": "d03-p28",
          "contextLabel": "Plan · Line Changes",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "Changes",
          "protocol": "Internet"
        },
        {
          "id": "e-07",
          "pinId": "d03-p29",
          "contextLabel": "Plan · Line Heat",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Heat",
          "protocol": "Network"
        },
        {
          "id": "e-08",
          "pinId": "d03-p30",
          "contextLabel": "Plan · Line Morning report",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Morning report",
          "protocol": "Internet"
        },
        {
          "id": "e-09",
          "pinId": "d03-p31",
          "contextLabel": "Plan · Line Still here",
          "fromNodeId": "n-a5",
          "toNodeId": "n-b5",
          "label": "Still here",
          "protocol": "Network"
        },
        {
          "id": "e-10",
          "pinId": "d03-p32",
          "contextLabel": "Plan · Line Good news",
          "fromNodeId": "n-b5",
          "toNodeId": "n-c5",
          "label": "Good news",
          "protocol": "Internet"
        },
        {
          "id": "e-11",
          "pinId": "d03-p33",
          "contextLabel": "Plan · Line Gone home",
          "fromNodeId": "n-a6",
          "toNodeId": "n-b6",
          "label": "Gone home",
          "protocol": "Network"
        },
        {
          "id": "e-12",
          "pinId": "d03-p34",
          "contextLabel": "Plan · Line News of clothes",
          "fromNodeId": "n-b6",
          "toNodeId": "n-c6",
          "label": "News of clothes",
          "protocol": "Internet"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p35",
          "contextLabel": "Plan · Note on the ribbons",
          "text": "The ribbon printers are bolted to the washer doors, because that is where there was somewhere to put a bolt."
        },
        {
          "pinId": "d03-p36",
          "contextLabel": "Plan · Note on the cord",
          "text": "The red cord runs the length of the building. It is a wire. It does not ask the computer."
        },
        {
          "pinId": "d03-p37",
          "contextLabel": "Plan · Note on names",
          "text": "Only the tag list knows names. A gate sees a number go by."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "TAGS-04",
      "title": "The Brigadier’s Shirts",
      "subtitle": "Where five tags have been",
      "categoryLabel": "GARMENT RECORD",
      "date": "19 Nov 2029",
      "author": "Printed by Zadie Birkin",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Shirts · Heading",
        "text": "Tags 0311 to 0315. Five dress shirts, white, stiff front, “R.T.” in the collar. Name on the tag list: Brig. R. Thirkettle, 4 Chantry Close. Lines from 13 October to 12 November are left out. They are all the same."
      },
      "columns": [
        "Read",
        "Where",
        "Shirts",
        "What Homeward did"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Shirts · Row 01, Read",
              "text": "Fri 28 Sep, 11:20"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Shirts · Row 01, Where",
              "text": "Pellowby’s, last gate"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "Shirts · Row 01, Shirts",
              "text": "5"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "Shirts · Row 01, What Homeward did",
              "text": "Sent home to 4 Chantry Close"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p06",
              "contextLabel": "Shirts · Row 02, Read",
              "text": "Sat 29 Sep, 19:04"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Shirts · Row 02, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Shirts · Row 02, Shirts",
              "text": "2"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Shirts · Row 02, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Shirts · Row 03, Read",
              "text": "Sat 29 Sep, 22:39"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Shirts · Row 03, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Shirts · Row 03, Shirts",
              "text": "2"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Shirts · Row 03, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Shirts · Row 04, Read",
              "text": "Tue 2 Oct, 14:04"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Shirts · Row 04, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Shirts · Row 04, Shirts",
              "text": "1"
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "Shirts · Row 04, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p18",
              "contextLabel": "Shirts · Row 05, Read",
              "text": "Wed 3 Oct, 07:49"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Shirts · Row 05, Where",
              "text": "Pellowby’s, drop-off hatch"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "Shirts · Row 05, Shirts",
              "text": "5"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Shirts · Row 05, What Homeward did",
              "text": "Said “Good morning, Brigadier Thirkettle”"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "Shirts · Row 06, Read",
              "text": "Fri 5 Oct, 11:14"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "Shirts · Row 06, Where",
              "text": "Pellowby’s, last gate"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "Shirts · Row 06, Shirts",
              "text": "5"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Shirts · Row 06, What Homeward did",
              "text": "Sent home to 4 Chantry Close"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p26",
              "contextLabel": "Shirts · Row 07, Read",
              "text": "Sat 6 Oct, 19:02"
            },
            {
              "pinId": "d04-p27",
              "contextLabel": "Shirts · Row 07, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "Shirts · Row 07, Shirts",
              "text": "2"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "Shirts · Row 07, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p30",
              "contextLabel": "Shirts · Row 08, Read",
              "text": "Sat 6 Oct, 22:41"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "Shirts · Row 08, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p32",
              "contextLabel": "Shirts · Row 08, Shirts",
              "text": "2"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "Shirts · Row 08, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p34",
              "contextLabel": "Shirts · Row 09, Read",
              "text": "Tue 9 Oct, 14:05"
            },
            {
              "pinId": "d04-p35",
              "contextLabel": "Shirts · Row 09, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p36",
              "contextLabel": "Shirts · Row 09, Shirts",
              "text": "1"
            },
            {
              "pinId": "d04-p37",
              "contextLabel": "Shirts · Row 09, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d04-p38",
              "contextLabel": "Shirts · Row 10, Read",
              "text": "Wed 10 Oct, 07:51"
            },
            {
              "pinId": "d04-p39",
              "contextLabel": "Shirts · Row 10, Where",
              "text": "Pellowby’s, drop-off hatch"
            },
            {
              "pinId": "d04-p40",
              "contextLabel": "Shirts · Row 10, Shirts",
              "text": "5"
            },
            {
              "pinId": "d04-p41",
              "contextLabel": "Shirts · Row 10, What Homeward did",
              "text": "Said “Good morning, Brigadier Thirkettle”"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d04-p42",
              "contextLabel": "Shirts · Row 11, Read",
              "text": "Fri 12 Oct, 11:16"
            },
            {
              "pinId": "d04-p43",
              "contextLabel": "Shirts · Row 11, Where",
              "text": "Pellowby’s, last gate"
            },
            {
              "pinId": "d04-p44",
              "contextLabel": "Shirts · Row 11, Shirts",
              "text": "5"
            },
            {
              "pinId": "d04-p45",
              "contextLabel": "Shirts · Row 11, What Homeward did",
              "text": "Sent home to 4 Chantry Close"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d04-p46",
              "contextLabel": "Shirts · Row 12, Read",
              "text": "Tue 13 Nov, 14:03"
            },
            {
              "pinId": "d04-p47",
              "contextLabel": "Shirts · Row 12, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p48",
              "contextLabel": "Shirts · Row 12, Shirts",
              "text": "1"
            },
            {
              "pinId": "d04-p49",
              "contextLabel": "Shirts · Row 12, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d04-p50",
              "contextLabel": "Shirts · Row 13, Read",
              "text": "Wed 14 Nov, 07:52"
            },
            {
              "pinId": "d04-p51",
              "contextLabel": "Shirts · Row 13, Where",
              "text": "Pellowby’s, drop-off hatch"
            },
            {
              "pinId": "d04-p52",
              "contextLabel": "Shirts · Row 13, Shirts",
              "text": "5"
            },
            {
              "pinId": "d04-p53",
              "contextLabel": "Shirts · Row 13, What Homeward did",
              "text": "Said “Good morning, Brigadier Thirkettle”"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d04-p54",
              "contextLabel": "Shirts · Row 14, Read",
              "text": "Fri 16 Nov, 11:15"
            },
            {
              "pinId": "d04-p55",
              "contextLabel": "Shirts · Row 14, Where",
              "text": "Pellowby’s, last gate"
            },
            {
              "pinId": "d04-p56",
              "contextLabel": "Shirts · Row 14, Shirts",
              "text": "5"
            },
            {
              "pinId": "d04-p57",
              "contextLabel": "Shirts · Row 14, What Homeward did",
              "text": "Sent home to 4 Chantry Close"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d04-p58",
              "contextLabel": "Shirts · Row 15, Read",
              "text": "Sat 17 Nov, 19:03"
            },
            {
              "pinId": "d04-p59",
              "contextLabel": "Shirts · Row 15, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p60",
              "contextLabel": "Shirts · Row 15, Shirts",
              "text": "2"
            },
            {
              "pinId": "d04-p61",
              "contextLabel": "Shirts · Row 15, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d04-p62",
              "contextLabel": "Shirts · Row 16, Read",
              "text": "Sat 17 Nov, 22:40"
            },
            {
              "pinId": "d04-p63",
              "contextLabel": "Shirts · Row 16, Where",
              "text": "The Palais, cloakroom gate"
            },
            {
              "pinId": "d04-p64",
              "contextLabel": "Shirts · Row 16, Shirts",
              "text": "2"
            },
            {
              "pinId": "d04-p65",
              "contextLabel": "Shirts · Row 16, What Homeward did",
              "text": "Wrote it down"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-05",
      "code": "LIST-05",
      "title": "Work for Saturday",
      "subtitle": "212 pieces, of which these are the awkward ones",
      "categoryLabel": "WORK LIST",
      "date": "19 Nov 2029",
      "author": "Vesta Ainscough",
      "headerNotePin": {
        "pinId": "d05-p01",
        "contextLabel": "Work list · Heading",
        "text": "For the enthronement on Saturday 24 November. Everything goes out at five on Friday, to the address on the tag list. I have put in what else is on the rail this week, so that nobody presses it by mistake."
      },
      "columns": [
        "Piece",
        "Name on the tag",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Work list · Row 01, Piece",
              "text": "Cope, gold thread, 1838"
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Work list · Row 01, Name on the tag",
              "text": "Bp. A. Bartle"
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Work list · Row 01, Remark",
              "text": "Back from the embroiderer on Friday at noon. Tagged in September. He retired on 30 September"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d05-p05",
              "contextLabel": "Work list · Row 02, Piece",
              "text": "Mitre"
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Work list · Row 02, Name on the tag",
              "text": "The new Bishop"
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Work list · Row 02, Remark",
              "text": "NOT to be starched. It was done once, in 1954"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d05-p08",
              "contextLabel": "Work list · Row 03, Piece",
              "text": "Ruffs, choir, 64"
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Work list · Row 03, Name on the tag",
              "text": "Minster Choir"
            },
            {
              "pinId": "d05-p10",
              "contextLabel": "Work list · Row 03, Remark",
              "text": "Second try. The first 64 are in the yard, and we are using them to keep the door open"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d05-p11",
              "contextLabel": "Work list · Row 04, Piece",
              "text": "Surplices, 71"
            },
            {
              "pinId": "d05-p12",
              "contextLabel": "Work list · Row 04, Name on the tag",
              "text": "Minster Choir"
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Work list · Row 04, Remark",
              "text": "Trebles at the front of the rail"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d05-p14",
              "contextLabel": "Work list · Row 05, Piece",
              "text": "Tablecloths, damask, 24"
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Work list · Row 05, Name on the tag",
              "text": "The Palace kitchen"
            },
            {
              "pinId": "d05-p16",
              "contextLabel": "Work list · Row 05, Remark",
              "text": "Gravy, historic"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d05-p17",
              "contextLabel": "Work list · Row 06, Piece",
              "text": "Robes, one set"
            },
            {
              "pinId": "d05-p18",
              "contextLabel": "Work list · Row 06, Name on the tag",
              "text": "Judge Stott"
            },
            {
              "pinId": "d05-p19",
              "contextLabel": "Work list · Row 06, Remark",
              "text": "Blood, up to the elbow. First Thursday, as usual"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d05-p20",
              "contextLabel": "Work list · Row 07, Piece",
              "text": "Dressing gown, tartan"
            },
            {
              "pinId": "d05-p21",
              "contextLabel": "Work list · Row 07, Name on the tag",
              "text": "Nobody. Left here in 1988"
            },
            {
              "pinId": "d05-p22",
              "contextLabel": "Work list · Row 07, Remark",
              "text": "I do not know why Homeward says that this is out every night"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d05-p23",
              "contextLabel": "Work list · Row 08, Piece",
              "text": "Dress shirts, 5"
            },
            {
              "pinId": "d05-p24",
              "contextLabel": "Work list · Row 08, Name on the tag",
              "text": "Brig. Thirkettle"
            },
            {
              "pinId": "d05-p25",
              "contextLabel": "Work list · Row 08, Remark",
              "text": "In on Wednesday, I suppose"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d05-p26",
              "contextLabel": "Work list · Row 09, Piece",
              "text": "Linen, plain, 6"
            },
            {
              "pinId": "d05-p27",
              "contextLabel": "Work list · Row 09, Name on the tag",
              "text": "Loam and Daughter"
            },
            {
              "pinId": "d05-p28",
              "contextLabel": "Work list · Row 09, Remark",
              "text": "NOT COMING BACK"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-06",
      "code": "NOTE-06",
      "title": "Homeward trial correspondence",
      "subtitle": "Hemsmark to Pellowby’s",
      "categoryLabel": "LETTERS",
      "date": "16 Nov 2029",
      "author": "Felix Penrose",
      "messages": [
        {
          "messageId": "m-01",
          "sentAt": "12 November 2029",
          "from": "Felix Penrose, Hemsmark Ltd",
          "to": "Ruby Pellowby",
          "subject": "Tag enquiry",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Hemsmark letters · First letter, Heading",
            "text": "From Felix Penrose, Hemsmark Ltd, 12 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Hemsmark letters · First letter, The tag",
              "text": "We exclude tag error. The Saturday record places the Brigadier at the Palais."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Hemsmark letters · First letter, Recorded times",
              "text": "Please advise Mrs Thirkettle that the recorded times follow a regular pattern."
            }
          ]
        },
        {
          "messageId": "m-02",
          "sentAt": "16 November 2029",
          "from": "Felix Penrose, Hemsmark Ltd",
          "to": "Ruby Pellowby",
          "subject": "Trial figures",
          "headerPin": {
            "pinId": "d06-p04",
            "contextLabel": "Hemsmark letters · Second letter, Heading",
            "text": "From Felix Penrose, Hemsmark Ltd, 16 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Hemsmark letters · Second letter, The weeks",
              "text": "No garment losses were recorded in 35 working days."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Hemsmark letters · Second letter, The company",
              "text": "Corrieshaw Hotels operates 31 sites. Approved changes to its towel programmes are applied to the common recipe book for all customers."
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Hemsmark letters · Second letter, Signature",
              "text": "I will attend at 17:00 on Friday for signature."
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-07",
      "code": "RULE-07",
      "title": "Rules of the House",
      "subtitle": "Painted on the press room wall",
      "categoryLabel": "HOUSE RULES",
      "date": "2 Mar 1931",
      "author": "Augustus Pellowby",
      "docControl": {
        "versionPin": {
          "pinId": "d07-p01",
          "contextLabel": "House rules · Version",
          "text": "Second coat, 2 March 1931. Rule 1.1 repainted in 1996"
        },
        "ownerPin": {
          "pinId": "d07-p02",
          "contextLabel": "House rules · Owner",
          "text": "The owner, whoever that is"
        },
        "reviewCyclePin": {
          "pinId": "d07-p03",
          "contextLabel": "House rules · Review",
          "text": "When the paint comes off"
        },
        "classificationPin": {
          "pinId": "d07-p04",
          "contextLabel": "House rules · Readers",
          "text": "Everybody, every morning"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "The wash",
          "clauses": [
            {
              "pinId": "d07-p05",
              "contextLabel": "House rules · 1.1",
              "text": "Bakers’ coats and sickroom linen: 71 degrees, held for three minutes. The pen chart is the proof of it. A washer’s word is not."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "House rules · 1.2",
              "text": "Nothing goes in the starch but linen. There is to be no conversation near the kettles."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "What people send us",
          "clauses": [
            {
              "pinId": "d07-p07",
              "contextLabel": "House rules · 2.1",
              "text": "Whatever is found in a pocket is washed, pressed and given back. Nobody remarks on it."
            },
            {
              "pinId": "d07-p08",
              "contextLabel": "House rules · 2.2",
              "text": "A stain is written down as the customer explains it. We do not ask for more explanation."
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "House rules · 2.3",
              "text": "Undertakers’ linen is folded once and marked. Nobody is to ask when it is wanted back."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "What we do to it",
          "clauses": [
            {
              "pinId": "d07-p10",
              "contextLabel": "House rules · 3.1",
              "text": "If a thing is lost or spoiled, its owner is told that same day, by the person who did it."
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "House rules · 3.2",
              "text": "Whoever pulls the red cord is not to be shouted at until we know why."
            }
          ]
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-08",
      "code": "WHO-08",
      "title": "Who Is Where",
      "subtitle": "For visitors, and for anybody who has lost somebody",
      "categoryLabel": "STAFF CHART",
      "date": "1 Oct 2029",
      "author": "Zadie Birkin",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "Who is where · Heading",
        "text": "Pellowby’s Steam Laundry, Tenter Lane, Skelminster. Open at eight, shut at six. The boiler is always on."
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d08-p02",
          "contextLabel": "Who is where · Post Owner",
          "roleTitle": "Owner",
          "holderName": "Ruby Pellowby",
          "department": "Everywhere",
          "meta": "Has the basket",
          "tier": 0
        },
        {
          "id": "o-2",
          "pinId": "d08-p03",
          "contextLabel": "Who is where · Post Head presser",
          "roleTitle": "Head presser",
          "holderName": "Vesta Ainscough",
          "department": "Press room",
          "meta": "Forty years. Do not touch her iron",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-3",
          "pinId": "d08-p04",
          "contextLabel": "Who is where · Post Stoker",
          "roleTitle": "Stoker",
          "holderName": "Ignatius Ruddock",
          "department": "Boiler house",
          "meta": "Nights. Come to him, he will not come to you",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-4",
          "pinId": "d08-p05",
          "contextLabel": "Who is where · Post Counter and telephone",
          "roleTitle": "Counter and telephone",
          "holderName": "Zadie Birkin",
          "department": "The front",
          "meta": "Me",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-5",
          "pinId": "d08-p06",
          "contextLabel": "Who is where · Post Washers",
          "roleTitle": "Washers",
          "holderName": "Two, in turns",
          "department": "Wash house",
          "meta": "Shout, they cannot hear you",
          "parentId": "o-2",
          "tier": 2
        },
        {
          "id": "o-6",
          "pinId": "d08-p07",
          "contextLabel": "Who is where · Post Van",
          "roleTitle": "Van",
          "holderName": "Kester Dobb",
          "department": "Out",
          "meta": "Fridays, mostly",
          "parentId": "o-4",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p08",
          "contextLabel": "Who is where · Footnote 1",
          "text": "The counter telephone is 01632 960417. At six I send it to Hemsmark’s night line, as the card says, and I take it back when I come in. So if you ring us at night you will get them."
        },
        {
          "pinId": "d08-p09",
          "contextLabel": "Who is where · Footnote 2",
          "text": "The boiler house is across the yard. There is no telephone in it. There is a whistle."
        },
        {
          "pinId": "d08-p10",
          "contextLabel": "Who is where · Footnote 3",
          "text": "Vesta closes the day, at two minutes to six. Please do not talk to her while she is doing it."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-09",
      "code": "POST-09",
      "title": "Letters to the Laundry",
      "subtitle": "Five, from under the basket",
      "categoryLabel": "LETTERS",
      "date": "19 Nov 2029",
      "author": "Several hands",
      "messages": [
        {
          "messageId": "m-01",
          "sentAt": "17 November 2029",
          "from": "Mrs Linnet Thirkettle, 4 Chantry Close",
          "to": "Miss Pellowby",
          "subject": "My husband’s shirts",
          "headerPin": {
            "pinId": "d09-p01",
            "contextLabel": "Post · Mrs Thirkettle, Heading",
            "text": "From Mrs Linnet Thirkettle, 4 Chantry Close, 17 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Post · Mrs Thirkettle, The bill",
              "text": "My husband died on the ninth of March. I was with him, so there is no doubt about it. On seven Fridays since then you have sent me five of his dress shirts, beautifully done, with a bill for £12. That is £84."
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Post · Mrs Thirkettle, The page",
              "text": "Your page tells me that on Saturday nights they are at the Palais, until twenty to eleven. In forty-nine years I could not get him to a dance. I should like to know who has managed it."
            }
          ]
        },
        {
          "messageId": "m-02",
          "sentAt": "16 November 2029",
          "from": "Amos Gaunt, bell-founder, Gaunt and Sons",
          "to": "The Laundry",
          "subject": "My foundry coat",
          "headerPin": {
            "pinId": "d09-p04",
            "contextLabel": "Post · Mr Gaunt, Heading",
            "text": "From Amos Gaunt, bell-founder, Gaunt and Sons, 16 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Post · Mr Gaunt, The coat",
              "text": "My coat has come back from you soft. It has never been soft. It smells of lavender. On Thursday we were pouring, and a splash the size of a pea landed on the sleeve. It should roll off. It went up like a curtain."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Post · Mr Gaunt, The label",
              "text": "I put my arm in the trough, so I am here to write to you. The label in it says NO SOFTENER, IT WILL BURN. You have washed that coat for eleven years and I never had cause to read it."
            }
          ]
        },
        {
          "messageId": "m-03",
          "sentAt": "8 November 2029",
          "from": "Esme Lally, Lally’s Bakehouse",
          "to": "The Laundry",
          "subject": "A tart",
          "headerPin": {
            "pinId": "d09-p07",
            "contextLabel": "Post · Miss Lally, Heading",
            "text": "From Esme Lally, Lally’s Bakehouse, 8 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p08",
              "contextLabel": "Post · Miss Lally, The tart",
              "text": "Twelve coats came back yesterday with your ribbon on them: WASHED 71°C 3 MIN, 6 NOV. I put mine on, and my custard tart was still in the pocket. I had put it there on the Monday, and I am not proud of it. There was not a mark on it. It still had its nutmeg."
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Post · Miss Lally, The question",
              "text": "I have been a baker for twenty years, and I know what three minutes does to a custard. My question is not about the tart, although I did eat it."
            }
          ]
        },
        {
          "messageId": "m-04",
          "sentAt": "14 November 2029",
          "from": "Mrs Cressida Tabor, The Deanery",
          "to": "Miss Pellowby",
          "subject": "A question about the Palais",
          "headerPin": {
            "pinId": "d09-p10",
            "contextLabel": "Post · Mrs Tabor, Heading",
            "text": "From Mrs Cressida Tabor, The Deanery, 14 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p11",
              "contextLabel": "Post · Mrs Tabor, The socks",
              "text": "Your page says that two pairs of my husband’s black socks were at the Palais last night, from seven until nine. He told me that the Dean and Chapter were meeting about the roof."
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "Post · Mrs Tabor, The chapel",
              "text": "Has the Palais a chapel? I ask only because he came home humming."
            }
          ]
        },
        {
          "messageId": "m-05",
          "sentAt": "9 November 2029",
          "from": "Canon Barnabas Frew, Precentor",
          "to": "Miss Pellowby",
          "subject": "The ruffs",
          "headerPin": {
            "pinId": "d09-p13",
            "contextLabel": "Post · Canon Frew, Heading",
            "text": "From Canon Barnabas Frew, Precentor, 9 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p14",
              "contextLabel": "Post · Canon Frew, The state of them",
              "text": "I have been to look at our ruffs. You could roof a shed with them. One of the trebles threw his across the Close, and it has gone through the Archdeacon’s window without slowing down."
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-10",
      "code": "TERMS-10",
      "title": "Draft Agreement",
      "subtitle": "Three years of Homeward",
      "categoryLabel": "DRAFT AGREEMENT",
      "date": "12 Nov 2029",
      "author": "Hemsmark Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d10-p01",
          "contextLabel": "Draft · Version",
          "text": "Draft 2, 12 November 2029"
        },
        "ownerPin": {
          "pinId": "d10-p02",
          "contextLabel": "Draft · Owner",
          "text": "Hemsmark Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d10-p03",
          "contextLabel": "Draft · Review",
          "text": "Annual"
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "Draft · Readers",
          "text": "Parties and legal advisers"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Tags",
          "clauses": [
            {
              "pinId": "d10-p05",
              "contextLabel": "Draft · 1.1",
              "text": "Tags shall remain in place for the service life of the garment."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Draft · 1.2",
              "text": "The Laundry shall notify Hemsmark of changes to customer names and addresses."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "The recipe book",
          "clauses": [
            {
              "pinId": "d10-p07",
              "contextLabel": "Draft · 2.1",
              "text": "Hemsmark shall maintain a common recipe book for all laundries. Changes take effect at all sites on the same day."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Draft · 2.2",
              "text": "Hemsmark shall notify the Laundry of changes in its quarterly newsletter."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "The night line",
          "clauses": [
            {
              "pinId": "d10-p09",
              "contextLabel": "Draft · 3.1",
              "text": "Hemsmark shall answer all alarms within 20 seconds. Response time ends on call pickup."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Changes",
          "clauses": [
            {
              "pinId": "d10-p10",
              "contextLabel": "Draft · 4.1",
              "text": "Hemsmark shall implement site-specific settings within one working day of written request."
            }
          ]
        },
        {
          "number": "5.",
          "heading": "Customers’ pages",
          "clauses": [
            {
              "pinId": "d10-p11",
              "contextLabel": "Draft · 5.1",
              "text": "The Laundry determines the information displayed to its customers. Hemsmark shall implement its instructions."
            }
          ]
        },
        {
          "number": "6.",
          "heading": "Money and leaving",
          "clauses": [
            {
              "pinId": "d10-p12",
              "contextLabel": "Draft · 6.1",
              "text": "£34,000 over three years, payable quarterly. Either party may terminate on 60 days’ notice."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-11",
      "code": "SHOP-11",
      "title": "Twice Round: The Day Book",
      "subtitle": "Saturdays, autumn 2029",
      "categoryLabel": "SHOP DAY BOOK",
      "date": "19 Nov 2029",
      "author": "Hattie Marrable",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Day book · Heading",
        "text": "Twice Round, Butter Row. Second-hand clothes, and no shame in it. L.V. has asked me not to write his name down, so I have not. H. Marrable."
      },
      "columns": [
        "Saturday",
        "Came in",
        "Went out",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Day book · Row 01, Saturday",
              "text": "29 September"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Day book · Row 01, Came in",
              "text": "5 dress shirts, stiff front, “R.T.” in the collar. From Mrs T., who would not take anything for them"
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Day book · Row 01, Went out",
              "text": "L.V., all 5, £15"
            },
            {
              "pinId": "d11-p05",
              "contextLabel": "Day book · Row 01, Remark",
              "text": "He asked whether there would be more"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p06",
              "contextLabel": "Day book · Row 02, Saturday",
              "text": "6 October"
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Day book · Row 02, Came in",
              "text": "5 dress shirts, stiff front, “R.T.” in the collar. From Mrs T., who would not take anything for them"
            },
            {
              "pinId": "d11-p08",
              "contextLabel": "Day book · Row 02, Went out",
              "text": "L.V., all 5, £15"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Day book · Row 02, Remark",
              "text": "The same man. There were more"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p10",
              "contextLabel": "Day book · Row 03, Saturday",
              "text": "6 October"
            },
            {
              "pinId": "d11-p11",
              "contextLabel": "Day book · Row 03, Came in",
              "text": "1 tuba"
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Day book · Row 03, Went out",
              "text": "Nobody"
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Day book · Row 03, Remark",
              "text": "It is in the window. It frightens the dogs"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p14",
              "contextLabel": "Day book · Row 04, Saturday",
              "text": "13 October"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Day book · Row 04, Came in",
              "text": "5 dress shirts, stiff front, “R.T.” in the collar. From Mrs T., who would not take anything for them"
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Day book · Row 04, Went out",
              "text": "L.V., all 5, £15"
            },
            {
              "pinId": "d11-p17",
              "contextLabel": "Day book · Row 04, Remark",
              "text": "The same man. His size again. He could not believe his luck"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p18",
              "contextLabel": "Day book · Row 05, Saturday",
              "text": "20 October"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Day book · Row 05, Came in",
              "text": "5 dress shirts, stiff front, “R.T.” in the collar. From Mrs T., who would not take anything for them"
            },
            {
              "pinId": "d11-p20",
              "contextLabel": "Day book · Row 05, Went out",
              "text": "L.V., all 5, £15"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Day book · Row 05, Remark",
              "text": "The same man again. I said nothing"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d11-p22",
              "contextLabel": "Day book · Row 06, Saturday",
              "text": "20 October"
            },
            {
              "pinId": "d11-p23",
              "contextLabel": "Day book · Row 06, Came in",
              "text": "1 wedding dress, not worn"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Day book · Row 06, Went out",
              "text": "A lady for a play"
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Day book · Row 06, Remark",
              "text": "I did not ask"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d11-p26",
              "contextLabel": "Day book · Row 07, Saturday",
              "text": "27 October"
            },
            {
              "pinId": "d11-p27",
              "contextLabel": "Day book · Row 07, Came in",
              "text": "5 dress shirts, stiff front, “R.T.” in the collar. From Mrs T., who would not take anything for them"
            },
            {
              "pinId": "d11-p28",
              "contextLabel": "Day book · Row 07, Went out",
              "text": "L.V., all 5, £15"
            },
            {
              "pinId": "d11-p29",
              "contextLabel": "Day book · Row 07, Remark",
              "text": "Again. He told me that they were for a friend"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d11-p30",
              "contextLabel": "Day book · Row 08, Saturday",
              "text": "3 November"
            },
            {
              "pinId": "d11-p31",
              "contextLabel": "Day book · Row 08, Came in",
              "text": "5 dress shirts, stiff front, “R.T.” in the collar. From Mrs T., who would not take anything for them"
            },
            {
              "pinId": "d11-p32",
              "contextLabel": "Day book · Row 08, Went out",
              "text": "L.V., all 5, £15"
            },
            {
              "pinId": "d11-p33",
              "contextLabel": "Day book · Row 08, Remark",
              "text": "Again. She came in at ten and he came in at eleven. They have never met"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d11-p34",
              "contextLabel": "Day book · Row 09, Saturday",
              "text": "10 November"
            },
            {
              "pinId": "d11-p35",
              "contextLabel": "Day book · Row 09, Came in",
              "text": "5 dress shirts, stiff front, “R.T.” in the collar. From Mrs T., who would not take anything for them"
            },
            {
              "pinId": "d11-p36",
              "contextLabel": "Day book · Row 09, Went out",
              "text": "L.V., all 5, £15"
            },
            {
              "pinId": "d11-p37",
              "contextLabel": "Day book · Row 09, Remark",
              "text": "Again. He no longer looks at the rail. I have started to put them by the door"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d11-p38",
              "contextLabel": "Day book · Row 10, Saturday",
              "text": "17 November"
            },
            {
              "pinId": "d11-p39",
              "contextLabel": "Day book · Row 10, Came in",
              "text": "5 dress shirts, stiff front, “R.T.” in the collar. From Mrs T., who would not take anything for them"
            },
            {
              "pinId": "d11-p40",
              "contextLabel": "Day book · Row 10, Went out",
              "text": "L.V., all 5, £15"
            },
            {
              "pinId": "d11-p41",
              "contextLabel": "Day book · Row 10, Remark",
              "text": "That is £120. I do not like to say anything to either of them"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-12",
      "code": "VAN-12",
      "title": "The Friday Van",
      "subtitle": "16 November, in the order that he drove it",
      "categoryLabel": "DELIVERY LIST",
      "date": "16 Nov 2029",
      "author": "Kester Dobb",
      "headerNotePin": {
        "pinId": "d12-p01",
        "contextLabel": "Van · Heading",
        "text": "Printed by Homeward, from the tag list. Remarks are mine. I go where it says. K. Dobb."
      },
      "columns": [
        "Stop",
        "Name and address",
        "What",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d12-p02",
              "contextLabel": "Van · Row 01, Stop",
              "text": "1"
            },
            {
              "pinId": "d12-p03",
              "contextLabel": "Van · Row 01, Name and address",
              "text": "Dean Tabor, The Deanery"
            },
            {
              "pinId": "d12-p04",
              "contextLabel": "Van · Row 01, What",
              "text": "14 pieces and 2 pairs of black socks"
            },
            {
              "pinId": "d12-p05",
              "contextLabel": "Van · Row 01, Remark",
              "text": "Mrs Tabor asked me about the Palais. I said that I only drive"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d12-p06",
              "contextLabel": "Van · Row 02, Stop",
              "text": "2"
            },
            {
              "pinId": "d12-p07",
              "contextLabel": "Van · Row 02, Name and address",
              "text": "Brig. Thirkettle, 4 Chantry Close"
            },
            {
              "pinId": "d12-p08",
              "contextLabel": "Van · Row 02, What",
              "text": "5 dress shirts"
            },
            {
              "pinId": "d12-p09",
              "contextLabel": "Van · Row 02, Remark",
              "text": "She signs for them. She says thank you, and I do not think that it is to me"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d12-p10",
              "contextLabel": "Van · Row 03, Stop",
              "text": "3"
            },
            {
              "pinId": "d12-p11",
              "contextLabel": "Van · Row 03, Name and address",
              "text": "Lally’s Bakehouse, Corn Street"
            },
            {
              "pinId": "d12-p12",
              "contextLabel": "Van · Row 03, What",
              "text": "12 coats"
            },
            {
              "pinId": "d12-p13",
              "contextLabel": "Van · Row 03, Remark",
              "text": "She went through all the pockets in front of me"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d12-p14",
              "contextLabel": "Van · Row 04, Stop",
              "text": "4"
            },
            {
              "pinId": "d12-p15",
              "contextLabel": "Van · Row 04, Name and address",
              "text": "Loam and Daughter, Tenter Lane"
            },
            {
              "pinId": "d12-p16",
              "contextLabel": "Van · Row 04, What",
              "text": "6 plain linen, marked NOT COMING BACK"
            },
            {
              "pinId": "d12-p17",
              "contextLabel": "Van · Row 04, Remark",
              "text": "Quiet house. They gave me a biscuit"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d12-p18",
              "contextLabel": "Van · Row 05, Stop",
              "text": "5"
            },
            {
              "pinId": "d12-p19",
              "contextLabel": "Van · Row 05, Name and address",
              "text": "Gaunt and Sons, The Foundry"
            },
            {
              "pinId": "d12-p20",
              "contextLabel": "Van · Row 05, What",
              "text": "1 coat"
            },
            {
              "pinId": "d12-p21",
              "contextLabel": "Van · Row 05, Remark",
              "text": "It smells like my nan"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d12-p22",
              "contextLabel": "Van · Row 06, Stop",
              "text": "6"
            },
            {
              "pinId": "d12-p23",
              "contextLabel": "Van · Row 06, Name and address",
              "text": "The Palais, Station Road"
            },
            {
              "pinId": "d12-p24",
              "contextLabel": "Van · Row 06, What",
              "text": "40 tablecloths"
            },
            {
              "pinId": "d12-p25",
              "contextLabel": "Van · Row 06, Remark",
              "text": "Somebody was shouting “Shoulders!”"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d12-p26",
              "contextLabel": "Van · Row 07, Stop",
              "text": "7"
            },
            {
              "pinId": "d12-p27",
              "contextLabel": "Van · Row 07, Name and address",
              "text": "Judge Stott, The Lodgings"
            },
            {
              "pinId": "d12-p28",
              "contextLabel": "Van · Row 07, What",
              "text": "1 set of robes"
            },
            {
              "pinId": "d12-p29",
              "contextLabel": "Van · Row 07, Remark",
              "text": "He asked whether they had got it all out"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d12-p30",
              "contextLabel": "Van · Row 08, Stop",
              "text": "8"
            },
            {
              "pinId": "d12-p31",
              "contextLabel": "Van · Row 08, Name and address",
              "text": "Bp. Bartle, by post to Frinton-on-Sea"
            },
            {
              "pinId": "d12-p32",
              "contextLabel": "Van · Row 08, What",
              "text": "4 nightshirts and 1 purple stole"
            },
            {
              "pinId": "d12-p33",
              "contextLabel": "Van · Row 08, Remark",
              "text": "Vesta says that the stole belongs to the Minster and not to him. The list says Frinton"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-13",
      "code": "GATE-13",
      "title": "The Last Gate",
      "subtitle": "Last gate and press room shelf reads",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Nov 2029",
      "author": "Hemsmark Ltd",
      "systemName": "PELLOWBY’S · LAST GATE",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "contextLabel": "Gate log · Range",
        "text": "5 October–16 November 2029. Gate reads while the van was out and shelf reads in the press room. Repeated events grouped."
      },
      "sourceHeading": "Reader",
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Gate log · Line 01",
          "timestamp": "Fri 5 Oct 2029 17:58:04",
          "actor": "1 tag",
          "sourceIp": "Last gate",
          "action": "Went out",
          "target": "Home",
          "outcome": "GONE HOME",
          "detail": "Tag 2207, sock, grey"
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Gate log · Line 02",
          "timestamp": "Fri 5 Oct 2029 23:59:00",
          "actor": "1 tag",
          "sourceIp": "Press room shelf",
          "action": "Read",
          "target": "Shelf",
          "outcome": "STILL HERE",
          "detail": "Tag 2207. Came back past the gate at 17:59, after the day had closed"
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Gate log · Line 03",
          "timestamp": "Mon 8 Oct 2029 17:58:11",
          "actor": "1 tag",
          "sourceIp": "Last gate",
          "action": "Went out",
          "target": "Home",
          "outcome": "GONE HOME",
          "detail": "Tag 2207, sock, grey. Exit count 2"
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Gate log · Line 04",
          "timestamp": "Tue 9 Oct 2029 04:20:31",
          "actor": "1 tag",
          "sourceIp": "Last gate",
          "action": "Went out",
          "target": "Home",
          "outcome": "NO ADDRESS",
          "detail": "Tag 0417, dressing gown"
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Gate log · Line 05",
          "timestamp": "Tue 9 Oct 2029 04:36:02",
          "actor": "1 tag",
          "sourceIp": "Last gate",
          "action": "Came in",
          "target": "Laundry",
          "outcome": "OK",
          "detail": "Tag 0417, dressing gown"
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Gate log · Line 06",
          "timestamp": "Fri 26 Oct 2029 17:58:06",
          "actor": "11 tags",
          "sourceIp": "Last gate",
          "action": "Went out",
          "target": "Home",
          "outcome": "GONE HOME",
          "detail": "All in one second"
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Gate log · Line 07",
          "timestamp": "Fri 26 Oct 2029 23:59:00",
          "actor": "11 tags",
          "sourceIp": "Press room shelf",
          "action": "Read",
          "target": "Shelf",
          "outcome": "STILL HERE",
          "detail": "The same 11. Back at 17:59, after the day had closed"
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Gate log · Line 08",
          "timestamp": "Thu 8 Nov 2029 04:19:47",
          "actor": "1 tag",
          "sourceIp": "Last gate",
          "action": "Went out",
          "target": "Home",
          "outcome": "NO ADDRESS",
          "detail": "Tag 0417, dressing gown. Back at 04:35"
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Gate log · Line 09",
          "timestamp": "Fri 9 Nov 2029 17:58:03",
          "actor": "17 tags",
          "sourceIp": "Last gate",
          "action": "Went out",
          "target": "Home",
          "outcome": "GONE HOME",
          "detail": "All in one second"
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Gate log · Line 10",
          "timestamp": "Fri 16 Nov 2029 17:58:02",
          "actor": "19 tags",
          "sourceIp": "Last gate",
          "action": "Went out",
          "target": "Home",
          "outcome": "GONE HOME",
          "detail": "All in one second. Tag 2207, sock, grey. Exit count 31"
        },
        {
          "pinId": "d13-p12",
          "contextLabel": "Gate log · Line 11",
          "timestamp": "Fri 16 Nov 2029 17:58:30",
          "actor": "Daily count",
          "sourceIp": "Last gate",
          "action": "Closed",
          "target": "The day",
          "outcome": "NOTHING LOST",
          "detail": "Pellowby’s, 35 days out of 35"
        },
        {
          "pinId": "d13-p13",
          "contextLabel": "Gate log · Line 12",
          "timestamp": "Fri 16 Nov 2029 23:59:00",
          "actor": "19 tags",
          "sourceIp": "Press room shelf",
          "action": "Read",
          "target": "Shelf",
          "outcome": "STILL HERE",
          "detail": "The same 19. Back at 17:59, after the day had closed"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-14",
      "code": "SORRY-14",
      "title": "The Apologies Book",
      "subtitle": "Since 1 October",
      "categoryLabel": "LOSSES BOOK",
      "date": "16 Nov 2029",
      "author": "Zadie Birkin",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Apologies · Heading",
        "text": "Things that we have lost or spoiled since 1 October. Nineteen so far. I write them down, and Vesta keeps the tag, if there is one left to keep, and says that she will see to it. There are six here, and the other thirteen are the same but with buttons."
      },
      "columns": [
        "Day",
        "Thing and tag",
        "What happened",
        "Owner told?"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Apologies · Row 01, Day",
              "text": "Fri 5 Oct"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Apologies · Row 01, Thing and tag",
              "text": "Sock, grey, tag 2207. Canon Frew"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Apologies · Row 01, What happened",
              "text": "Scorched right through"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Apologies · Row 01, Owner told?",
              "text": "Vesta has the tag, and is seeing to it"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p06",
              "contextLabel": "Apologies · Row 02, Day",
              "text": "Fri 12 Oct"
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "Apologies · Row 02, Thing and tag",
              "text": "Pyjama trousers, tag 3302. Mr Gaunt"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Apologies · Row 02, What happened",
              "text": "Went into the big roller as trousers. Did not come out as trousers"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Apologies · Row 02, Owner told?",
              "text": "Vesta has the tag, and is seeing to it"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p10",
              "contextLabel": "Apologies · Row 03, Day",
              "text": "Wed 17 Oct"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Apologies · Row 03, Thing and tag",
              "text": "Cardigan, wool, tag 0964. Mrs Tabor"
            },
            {
              "pinId": "d14-p12",
              "contextLabel": "Apologies · Row 03, What happened",
              "text": "Would now fit a doll"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Apologies · Row 03, Owner told?",
              "text": "Vesta has the tag, and is seeing to it"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p14",
              "contextLabel": "Apologies · Row 04, Day",
              "text": "Thu 25 Oct"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Apologies · Row 04, Thing and tag",
              "text": "Bonnet, christening, tag 1180"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Apologies · Row 04, What happened",
              "text": "Gone. We had the drains up"
            },
            {
              "pinId": "d14-p17",
              "contextLabel": "Apologies · Row 04, Owner told?",
              "text": "Vesta is seeing to it. It was only the tag that came out"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p18",
              "contextLabel": "Apologies · Row 05, Day",
              "text": "Fri 2 Nov"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Apologies · Row 05, Thing and tag",
              "text": "Gaiters, one pair, tag 4471. The Archdeacon"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Apologies · Row 05, What happened",
              "text": "Gone. It is the second pair this year"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Apologies · Row 05, Owner told?",
              "text": "Vesta has the tag, and is seeing to it"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "Apologies · Row 06, Day",
              "text": "Wed 14 Nov"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Apologies · Row 06, Thing and tag",
              "text": "Tea towel, “A Present from Whitby”, tag 5018"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Apologies · Row 06, What happened",
              "text": "Now a present from nobody"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Apologies · Row 06, Owner told?",
              "text": "Vesta has the tag, and is seeing to it"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-15",
      "code": "NIGHT-15",
      "title": "One Night on the Night Line",
      "subtitle": "Thursday 8 to Friday 9 November",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Nov 2029",
      "author": "Hemsmark Ltd",
      "systemName": "HEMSMARK · NIGHT LINE, 01632 960580",
      "queryWindowPin": {
        "pinId": "d15-p01",
        "contextLabel": "Night line · Range",
        "text": "Pellowby’s call register, 8 November 2029 18:00 to 9 November 2029 08:00. All calls included in totals. Repeated exchanges between the same numbers abbreviated."
      },
      "sourceHeading": "Calling from",
      "entries": [
        {
          "pinId": "d15-p02",
          "contextLabel": "Night line · Line 01",
          "timestamp": "Thu 8 Nov 2029 21:14:10",
          "actor": "Night line",
          "sourceIp": "A mobile telephone",
          "action": "Call",
          "target": "Two people on duty",
          "outcome": "ANSWERED IN 11 S",
          "detail": "A man asked whether we do curtains"
        },
        {
          "pinId": "d15-p03",
          "contextLabel": "Night line · Line 02",
          "timestamp": "Thu 8 Nov 2029 23:00:00",
          "actor": "Night line",
          "sourceIp": "Night line",
          "action": "Staff go home",
          "target": "The recording takes over",
          "outcome": "OK",
          "detail": "From now on, each alarm is passed to the keyholder’s number"
        },
        {
          "pinId": "d15-p04",
          "contextLabel": "Night line · Line 03",
          "timestamp": "Fri 9 Nov 2029 01:40:00",
          "actor": "Starch kettle 2",
          "sourceIp": "10.50.3.22",
          "action": "Alarm",
          "target": "The recording",
          "outcome": "ANSWERED IN 4 S",
          "detail": "“Boiling. 64 pieces in it.”"
        },
        {
          "pinId": "d15-p05",
          "contextLabel": "Night line · Line 04",
          "timestamp": "Fri 9 Nov 2029 01:40:20",
          "actor": "The recording",
          "sourceIp": "Night line",
          "action": "Rang keyholder",
          "target": "01632 960417",
          "outcome": "PICKED UP",
          "detail": "“This is Hemsmark. You have an alarm. Thank you.”"
        },
        {
          "pinId": "d15-p06",
          "contextLabel": "Night line · Line 05",
          "timestamp": "Fri 9 Nov 2029 01:40:48",
          "actor": "The recording",
          "sourceIp": "01632 960417",
          "action": "New call",
          "target": "The recording",
          "outcome": "ANSWERED IN 4 S",
          "detail": "“This is Hemsmark. You have an alarm. Thank you.”"
        },
        {
          "pinId": "d15-p07",
          "contextLabel": "Night line · Line 06",
          "timestamp": "Fri 9 Nov 2029 01:41:08",
          "actor": "The recording",
          "sourceIp": "Night line",
          "action": "Rang keyholder",
          "target": "01632 960417",
          "outcome": "PICKED UP",
          "detail": "“This is Hemsmark. You have an alarm. Thank you.”"
        },
        {
          "pinId": "d15-p08",
          "contextLabel": "Night line · Line 07",
          "timestamp": "Fri 9 Nov 2029 05:51:12",
          "actor": "The recording",
          "sourceIp": "01632 960417",
          "action": "New call",
          "target": "The recording",
          "outcome": "ANSWERED IN 4 S",
          "detail": "Overnight recording pickup count: 315"
        },
        {
          "pinId": "d15-p09",
          "contextLabel": "Night line · Line 08",
          "timestamp": "Fri 9 Nov 2029 05:52:00",
          "actor": "The recording",
          "sourceIp": "Night line",
          "action": "Rang keyholder",
          "target": "01632 960417",
          "outcome": "PICKED UP",
          "detail": "Female voice. “Pellowby’s?” Remainder untranscribed."
        },
        {
          "pinId": "d15-p10",
          "contextLabel": "Night line · Line 09",
          "timestamp": "Fri 9 Nov 2029 08:00:00",
          "actor": "Night report",
          "sourceIp": "Night line",
          "action": "Sent",
          "target": "Mr Penrose",
          "outcome": "100 IN 100",
          "detail": "Alarms answered within twenty seconds: all of them"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-16",
      "code": "CARD-16",
      "title": "The Welcome Box",
      "subtitle": "Five cards and a mint",
      "categoryLabel": "SET-UP CARDS",
      "date": "1 Oct 2029",
      "author": "Hemsmark Ltd, filled in by Zadie Birkin",
      "headerNotePin": {
        "pinId": "d16-p01",
        "contextLabel": "Welcome card · Heading",
        "text": "Welcome to Homeward! Fill in the cards, send them back, and eat the mint."
      },
      "columns": [
        "Card",
        "What it says",
        "What was written on it"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Welcome card · Row 01, Card",
              "text": "1. Your telephone"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Welcome card · Row 01, What it says",
              "text": "When you go home, send your telephone to our night line, 01632 960580."
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Welcome card · Row 01, What was written on it",
              "text": "Done. Every night at six. Z.B."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Welcome card · Row 02, Card",
              "text": "2. Your keyholder"
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Welcome card · Row 02, What it says",
              "text": "Who holds the keys at night? Write a number for us to ring."
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Welcome card · Row 02, What was written on it",
              "text": "01632 960417. That is the counter. The keys are on a hook behind it"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d16-p08",
              "contextLabel": "Welcome card · Row 03, Card",
              "text": "3. Your washing"
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Welcome card · Row 03, What it says",
              "text": "Choose a programme for each kind of garment. We will look after the rest."
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Welcome card · Row 03, What was written on it",
              "text": "Foundry coats: 14, Protective. As before"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d16-p11",
              "contextLabel": "Welcome card · Row 04, Card",
              "text": "4. Your customers"
            },
            {
              "pinId": "d16-p12",
              "contextLabel": "Welcome card · Row 04, What it says",
              "text": "Every page starts with “Last seen” switched on. People love it! There is a box to switch it off."
            },
            {
              "pinId": "d16-p13",
              "contextLabel": "Welcome card · Row 04, What was written on it",
              "text": "Did not find the box"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d16-p14",
              "contextLabel": "Welcome card · Row 05, Card",
              "text": "5. Your ribbons"
            },
            {
              "pinId": "d16-p15",
              "contextLabel": "Welcome card · Row 05, What it says",
              "text": "The printer is loaded. There is nothing for you to do."
            },
            {
              "pinId": "d16-p16",
              "contextLabel": "Welcome card · Row 05, What was written on it",
              "text": "Good"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-17",
      "code": "BOOK-17",
      "title": "Changes to the Recipe Book",
      "subtitle": "September to November",
      "categoryLabel": "CHANGE LIST",
      "date": "19 Nov 2029",
      "author": "Hemsmark Ltd",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Recipe book · Heading",
        "text": "Every change since 1 September. The next newsletter comes out in January."
      },
      "columns": [
        "Day",
        "Programme",
        "What was changed",
        "Asked for by",
        "Goes to"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Recipe book · Row 01, Day",
              "text": "3 Sep"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Recipe book · Row 01, Programme",
              "text": "3, Wool"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Recipe book · Row 01, What was changed",
              "text": "Two minutes shorter"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Recipe book · Row 01, Asked for by",
              "text": "Our own tests"
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Recipe book · Row 01, Goes to",
              "text": "All 41 laundries"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p07",
              "contextLabel": "Recipe book · Row 02, Day",
              "text": "9 Oct"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Recipe book · Row 02, Programme",
              "text": "14, Protective. Kitchens, foundries, welders"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Recipe book · Row 02, What was changed",
              "text": "Softener added, “Lavender Field”"
            },
            {
              "pinId": "d17-p10",
              "contextLabel": "Recipe book · Row 02, Asked for by",
              "text": "C.H., for all 31 hotels. “Our chefs itch.”"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Recipe book · Row 02, Goes to",
              "text": "All 41 laundries"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p12",
              "contextLabel": "Recipe book · Row 03, Day",
              "text": "22 Oct"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Recipe book · Row 03, Programme",
              "text": "7, Towels"
            },
            {
              "pinId": "d17-p14",
              "contextLabel": "Recipe book · Row 03, What was changed",
              "text": "A second dose of softener"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Recipe book · Row 03, Asked for by",
              "text": "C.H., for all 31 hotels. “Fluffier.”"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Recipe book · Row 03, Goes to",
              "text": "All 41 laundries"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p17",
              "contextLabel": "Recipe book · Row 04, Day",
              "text": "30 Oct"
            },
            {
              "pinId": "d17-p18",
              "contextLabel": "Recipe book · Row 04, Programme",
              "text": "2, Bed linen"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Recipe book · Row 04, What was changed",
              "text": "Colder rinse"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Recipe book · Row 04, Asked for by",
              "text": "Our own tests"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Recipe book · Row 04, Goes to",
              "text": "All 41 laundries"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Recipe book · Row 05, Day",
              "text": "5 Nov"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Recipe book · Row 05, Programme",
              "text": "19, Horsehair"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Recipe book · Row 05, What was changed",
              "text": "Slower spin"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Recipe book · Row 05, Asked for by",
              "text": "A judge, who telephoned"
            },
            {
              "pinId": "d17-p26",
              "contextLabel": "Recipe book · Row 05, Goes to",
              "text": "All 41 laundries"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "FILE-18",
      "title": "Company File: Hemsmark Ltd",
      "subtitle": "A copy from the public register",
      "categoryLabel": "PUBLIC REGISTER",
      "date": "19 Nov 2029",
      "author": "Public register of companies",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Company file · Heading",
        "text": "Everything on file for Hemsmark Ltd, Harrogate, that has not been replaced by something newer."
      },
      "columns": [
        "Entry",
        "What it says",
        "Filed"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Company file · Row 01, Entry",
              "text": "Directors"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Company file · Row 01, What it says",
              "text": "Felix Penrose. He gives his occupation as “optimist”"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Company file · Row 01, Filed",
              "text": "4 Apr 2023"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p05",
              "contextLabel": "Company file · Row 02, Entry",
              "text": "Shares"
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "Company file · Row 02, What it says",
              "text": "100 in all. Corrieshaw Hotels Ltd, 60. Felix Penrose, 40"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Company file · Row 02, Filed",
              "text": "17 Jan 2028"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p08",
              "contextLabel": "Company file · Row 03, Entry",
              "text": "Special rule"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Company file · Row 03, What it says",
              "text": "Whoever holds the most shares may settle what goes into the recipe book"
            },
            {
              "pinId": "d18-p10",
              "contextLabel": "Company file · Row 03, Filed",
              "text": "17 Jan 2028"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p11",
              "contextLabel": "Company file · Row 04, Entry",
              "text": "Accounts"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Company file · Row 04, What it says",
              "text": "Filed on time, with a small profit and a large picture of a towel"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Company file · Row 04, Filed",
              "text": "30 Jun 2029"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Company file · Row 05, Entry",
              "text": "Loans"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Company file · Row 05, What it says",
              "text": "None"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Company file · Row 05, Filed",
              "text": "30 Jun 2029"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p17",
              "contextLabel": "Company file · Row 06, Entry",
              "text": "Old name"
            },
            {
              "pinId": "d18-p18",
              "contextLabel": "Company file · Row 06, What it says",
              "text": "Tag and Rag Ltd"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Company file · Row 06, Filed",
              "text": "4 Apr 2023"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-19",
      "code": "RIBBON-19",
      "title": "Doors and Ribbons",
      "subtitle": "Tuesday 6 November",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Nov 2029",
      "author": "Hemsmark Ltd",
      "systemName": "PELLOWBY’S · RIBBON PRINTERS",
      "queryWindowPin": {
        "pinId": "d19-p01",
        "contextLabel": "Ribbon log · Range",
        "text": "6 November 2029 16:00–7 November 2029 08:00. All washer door transitions and ribbon issues, with printer status."
      },
      "sourceHeading": "Washer",
      "entries": [
        {
          "pinId": "d19-p08",
          "contextLabel": "RIBBON-19 · Row 01",
          "timestamp": "Tue 6 Nov 2029 16:00:00",
          "actor": "Printer",
          "sourceIp": "Washer 1",
          "action": "Self-test",
          "target": "Roll feed",
          "outcome": "READY",
          "detail": "Stock 84%"
        },
        {
          "pinId": "d19-p02",
          "contextLabel": "RIBBON-19 · Row 02",
          "timestamp": "Tue 6 Nov 2029 17:01:10",
          "actor": "Door",
          "sourceIp": "Washer 1",
          "action": "Shut",
          "target": "Tablecloths",
          "outcome": "RIBBON 17:01:11",
          "detail": "WASHED 60°C 5 MIN"
        },
        {
          "pinId": "d19-p03",
          "contextLabel": "RIBBON-19 · Row 03",
          "timestamp": "Tue 6 Nov 2029 17:58:40",
          "actor": "Door",
          "sourceIp": "Washer 1",
          "action": "Opened",
          "target": "Tablecloths",
          "outcome": "NO RIBBON",
          "detail": "Ribbon previously issued"
        },
        {
          "pinId": "d19-p09",
          "contextLabel": "RIBBON-19 · Row 04",
          "timestamp": "Tue 6 Nov 2029 18:00:00",
          "actor": "Printer",
          "sourceIp": "Washer 1",
          "action": "Stock check",
          "target": "Roll feed",
          "outcome": "READY",
          "detail": "Stock 83%"
        },
        {
          "pinId": "d19-p04",
          "contextLabel": "RIBBON-19 · Row 05",
          "timestamp": "Tue 6 Nov 2029 18:20:32",
          "actor": "Door",
          "sourceIp": "Washer 5",
          "action": "Shut",
          "target": "Surplices",
          "outcome": "RIBBON 18:20:33",
          "detail": "WASHED 71°C 3 MIN"
        },
        {
          "pinId": "d19-p05",
          "contextLabel": "RIBBON-19 · Row 06",
          "timestamp": "Tue 6 Nov 2029 18:52:04",
          "actor": "Door",
          "sourceIp": "Washer 3",
          "action": "Shut",
          "target": "Bakers’ coats, 12",
          "outcome": "RIBBON 18:52:05",
          "detail": "WASHED 71°C 3 MIN"
        },
        {
          "pinId": "d19-p10",
          "contextLabel": "RIBBON-19 · Row 07",
          "timestamp": "Tue 6 Nov 2029 19:00:00",
          "actor": "Printer",
          "sourceIp": "Washer 3",
          "action": "Stock check",
          "target": "Roll feed",
          "outcome": "READY",
          "detail": "Stock 62%"
        },
        {
          "pinId": "d19-p06",
          "contextLabel": "RIBBON-19 · Row 08",
          "timestamp": "Tue 6 Nov 2029 19:21:15",
          "actor": "Door",
          "sourceIp": "Washer 5",
          "action": "Opened",
          "target": "Surplices",
          "outcome": "NO RIBBON",
          "detail": "Ribbon previously issued"
        },
        {
          "pinId": "d19-p11",
          "contextLabel": "RIBBON-19 · Row 09",
          "timestamp": "Wed 7 Nov 2029 07:00:00",
          "actor": "Printer",
          "sourceIp": "Washer 3",
          "action": "Stock check",
          "target": "Roll feed",
          "outcome": "READY",
          "detail": "Stock 62%"
        },
        {
          "pinId": "d19-p07",
          "contextLabel": "RIBBON-19 · Row 10",
          "timestamp": "Wed 7 Nov 2029 07:10:26",
          "actor": "Door",
          "sourceIp": "Washer 3",
          "action": "Opened",
          "target": "Bakers’ coats, 12",
          "outcome": "NO RIBBON",
          "detail": "Ribbon previously issued"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-20",
      "code": "PEN-20",
      "title": "The Pen Charts",
      "subtitle": "One line for each load, drawn by the washer itself",
      "categoryLabel": "WASH HOUSE BOOK",
      "date": "7 Nov 2029",
      "author": "The washers, in turns",
      "meetingLocation": "Wash house",
      "attendeesPin": {
        "pinId": "d20-p01",
        "contextLabel": "Pen charts · Heading",
        "text": "Each washer has a pen that draws its heat on a paper wheel. We copy out what the wheels say. Nobody has asked for this since October."
      },
      "agendaItems": [
        {
          "heading": "Tuesday 6 November",
          "entries": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Pen charts · 6 Nov, washer 1",
              "text": "Tablecloths, in at 17:01. Up to 60 by 17:24. Held five minutes. A nice line."
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Pen charts · 6 Nov, washer 5",
              "text": "Surplices, in at 18:20. Up to 71 by 18:44, and stopped by the cord at 18:53 with its three minutes done. Finished off after."
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Pen charts · 6 Nov, washer 3",
              "text": "Bakers’ coats, in at 18:52. No water and no heat. The pen drew a flat line at 14 degrees until morning, and then it ran off the edge."
            },
            {
              "pinId": "d20-p05",
              "contextLabel": "Pen charts · 6 Nov, the cord",
              "text": "Vesta pulled the red cord at 18:53. It was her scarf. Everything stopped. We went round and started them again by hand, all except the ones we forgot."
            }
          ]
        },
        {
          "heading": "Wednesday 7 November",
          "entries": [
            {
              "pinId": "d20-p06",
              "contextLabel": "Pen charts · 7 Nov, washer 2",
              "text": "Pillowcases, in at 08:05. Up to 71 by 08:31. Held four minutes."
            },
            {
              "pinId": "d20-p07",
              "contextLabel": "Pen charts · 7 Nov, washer 3",
              "text": "Emptied at ten past seven. Dry. We thought that it had spun well."
            }
          ]
        }
      ],
      "actionItems": []
    },
    {
      "kind": "register",
      "id": "doc-21",
      "code": "GATES-21",
      "title": "Every Place with a Gate",
      "subtitle": "186 gates in 78 places",
      "categoryLabel": "LIST OF SITES",
      "date": "19 Nov 2029",
      "author": "Hemsmark Ltd",
      "headerNotePin": {
        "pinId": "d21-p01",
        "contextLabel": "Gate list · Heading",
        "text": "A gate reads any Homeward tag that comes within two metres of it, whoever the garment belongs to. These are the places in and around Skelminster, and the largest one."
      },
      "columns": [
        "Place",
        "Bought it to count",
        "Gates"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Gate list · Row 01, Place",
              "text": "Pellowby’s Steam Laundry"
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Gate list · Row 01, Bought it to count",
              "text": "Everything"
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Gate list · Row 01, Gates",
              "text": "4"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d21-p05",
              "contextLabel": "Gate list · Row 02, Place",
              "text": "The Palais, Station Road"
            },
            {
              "pinId": "d21-p06",
              "contextLabel": "Gate list · Row 02, Bought it to count",
              "text": "Tablecloths"
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "Gate list · Row 02, Gates",
              "text": "2"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d21-p08",
              "contextLabel": "Gate list · Row 03, Place",
              "text": "Skelminster Baths"
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "Gate list · Row 03, Bought it to count",
              "text": "Towels"
            },
            {
              "pinId": "d21-p10",
              "contextLabel": "Gate list · Row 03, Gates",
              "text": "2"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d21-p11",
              "contextLabel": "Gate list · Row 04, Place",
              "text": "The County Court, robing room"
            },
            {
              "pinId": "d21-p12",
              "contextLabel": "Gate list · Row 04, Bought it to count",
              "text": "Gowns"
            },
            {
              "pinId": "d21-p13",
              "contextLabel": "Gate list · Row 04, Gates",
              "text": "1"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d21-p14",
              "contextLabel": "Gate list · Row 05, Place",
              "text": "The Bridge Street Clinic, back entrance"
            },
            {
              "pinId": "d21-p15",
              "contextLabel": "Gate list · Row 05, Bought it to count",
              "text": "Bed linen"
            },
            {
              "pinId": "d21-p16",
              "contextLabel": "Gate list · Row 05, Gates",
              "text": "1"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d21-p17",
              "contextLabel": "Gate list · Row 06, Place",
              "text": "St Ebb’s School"
            },
            {
              "pinId": "d21-p18",
              "contextLabel": "Gate list · Row 06, Bought it to count",
              "text": "Lost property"
            },
            {
              "pinId": "d21-p19",
              "contextLabel": "Gate list · Row 06, Gates",
              "text": "1"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d21-p20",
              "contextLabel": "Gate list · Row 07, Place",
              "text": "Corrieshaw Hotels, 31 hotels"
            },
            {
              "pinId": "d21-p21",
              "contextLabel": "Gate list · Row 07, Bought it to count",
              "text": "Towels"
            },
            {
              "pinId": "d21-p22",
              "contextLabel": "Gate list · Row 07, Gates",
              "text": "88"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-22",
      "code": "PAGE-22",
      "title": "What the Page Shows",
      "subtitle": "Settings for all of Pellowby’s customers",
      "categoryLabel": "SETTINGS",
      "date": "19 Nov 2029",
      "author": "Hemsmark Ltd",
      "headerNotePin": {
        "pinId": "d22-p01",
        "contextLabel": "Page settings · Heading",
        "text": "Pellowby’s has 1,204 customers. This is what each of them can see when they sign in."
      },
      "columns": [
        "Item",
        "Setting",
        "Who has changed it"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Page settings · Row 01, Item",
              "text": "What we have of yours"
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Page settings · Row 01, Setting",
              "text": "ON"
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "Page settings · Row 01, Who has changed it",
              "text": "Nobody"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p05",
              "contextLabel": "Page settings · Row 02, Item",
              "text": "“Last seen”: the place and the time that any gate last read it"
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Page settings · Row 02, Setting",
              "text": "ON for everybody, from the first day"
            },
            {
              "pinId": "d22-p07",
              "contextLabel": "Page settings · Row 02, Who has changed it",
              "text": "3 customers have found the box and switched it off"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p08",
              "contextLabel": "Page settings · Row 03, Item",
              "text": "What you owe"
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Page settings · Row 03, Setting",
              "text": "ON"
            },
            {
              "pinId": "d22-p10",
              "contextLabel": "Page settings · Row 03, Who has changed it",
              "text": "Nobody. Two have asked"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p11",
              "contextLabel": "Page settings · Row 04, Item",
              "text": "Good morning, by name, at the hatch"
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "Page settings · Row 04, Setting",
              "text": "ON"
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "Page settings · Row 04, Who has changed it",
              "text": "Nobody"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p14",
              "contextLabel": "Page settings · Row 05, Item",
              "text": "A picture of your ribbon"
            },
            {
              "pinId": "d22-p15",
              "contextLabel": "Page settings · Row 05, Setting",
              "text": "ON"
            },
            {
              "pinId": "d22-p16",
              "contextLabel": "Page settings · Row 05, Who has changed it",
              "text": "Nobody"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-23",
      "code": "WEB-23",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Hemsmark”, “Pellowby” and “Palais”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "19 Nov 2029",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "Public search · Heading",
        "text": "Newest first. Somebody at the library helped."
      },
      "columns": [
        "Headline",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Public search · Row 01, Headline",
              "text": "Small advertisements"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Public search · Row 01, Extract",
              "text": "GENTLEMAN’S DRESS SHIRTS, five, stiff front, little danced in. Again. Twice Round, Butter Row."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Public search · Row 01, Source",
              "text": "The Skelminster Packet"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Public search · Row 01, Published",
              "text": "16 Nov 2029"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "Public search · Row 02, Headline",
              "text": "Judge to judge again"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Public search · Row 02, Extract",
              "text": "His Honour Judge Ezra Stott will again judge the black puddings at the Butter Market, on the first Thursday of each month. He insists on testing the mixture by hand. “It is all in the elbow,” he said."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Public search · Row 02, Source",
              "text": "The Skelminster Packet"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Public search · Row 02, Published",
              "text": "1 Nov 2029"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Public search · Row 03, Headline",
              "text": "Bishop Bartle bows out"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "Public search · Row 03, Extract",
              "text": "Bishop Bartle left the Palace on 30 September for a bungalow in Frinton. He is looking forward to wearing a jumper."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Public search · Row 03, Source",
              "text": "The Skelminster Packet"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "Public search · Row 03, Published",
              "text": "1 Oct 2029"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Public search · Row 04, Headline",
              "text": "Hemsmark sinks at regatta"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "Public search · Row 04, Extract",
              "text": "The rowing boat Hemsmark, which belongs to a dentist in Whitby, went down in a flat calm. The dentist was not hurt."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "Public search · Row 04, Source",
              "text": "Coast and Oar"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "Public search · Row 04, Published",
              "text": "12 Aug 2029"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "Public search · Row 05, Headline",
              "text": "Hotels buy into laundry tags"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "Public search · Row 05, Extract",
              "text": "Corrieshaw Hotels has taken 60 of the 100 shares in Hemsmark Ltd. “We think about towels all the time,” said its chairman."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "Public search · Row 05, Source",
              "text": "Hotel Linen Monthly"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "Public search · Row 05, Published",
              "text": "19 Jan 2028"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "Public search · Row 06, Headline",
              "text": "Palais floor is sprung"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "Public search · Row 06, Extract",
              "text": "The Palais has a new floor, on 4,000 springs. Dancing master Mr Lorne Vassaly called it “forgiving”."
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "Public search · Row 06, Source",
              "text": "The Skelminster Packet"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "Public search · Row 06, Published",
              "text": "6 Sep 2027"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-24",
      "code": "MONEY-24",
      "title": "The Money Laundering Book",
      "subtitle": "What we found in pockets",
      "categoryLabel": "CASH BOOK",
      "date": "16 Nov 2029",
      "author": "Zadie Birkin",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Money book · Heading",
        "text": "Since 1 October: £112.50 and one set of teeth. All of it washed, pressed and given back. Z.B."
      },
      "columns": [
        "Day",
        "Found in",
        "What",
        "Given back"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Money book · Row 01, Day",
              "text": "4 Oct"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Money book · Row 01, Found in",
              "text": "Flat cap, Mr Ruddock"
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Money book · Row 01, What",
              "text": "£10 note"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "Money book · Row 01, Given back",
              "text": "Pressed. He had been looking for it since Whitsun"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p06",
              "contextLabel": "Money book · Row 02, Day",
              "text": "15 Oct"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "Money book · Row 02, Found in",
              "text": "Judge Stott’s robes"
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "Money book · Row 02, What",
              "text": "£80, folded very small"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Money book · Row 02, Given back",
              "text": "Pressed. He said that it was for the raffle"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p10",
              "contextLabel": "Money book · Row 03, Day",
              "text": "23 Oct"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "Money book · Row 03, Found in",
              "text": "Choir cassock, small"
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "Money book · Row 03, What",
              "text": "£2.50, in coins, and a toffee"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Money book · Row 03, Given back",
              "text": "The coins only"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "Money book · Row 04, Day",
              "text": "31 Oct"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Money book · Row 04, Found in",
              "text": "Dressing gown, silk"
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Money book · Row 04, What",
              "text": "A set of teeth, upper"
            },
            {
              "pinId": "d24-p17",
              "contextLabel": "Money book · Row 04, Given back",
              "text": "Boiled. Sent back in a box, first class"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p18",
              "contextLabel": "Money book · Row 05, Day",
              "text": "12 Nov"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Money book · Row 05, Found in",
              "text": "Waistcoat, Mr Loam"
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "Money book · Row 05, What",
              "text": "£20 note"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Money book · Row 05, Given back",
              "text": "Pressed. He never smiled, but he nodded"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-25",
      "code": "BOILER-25",
      "title": "The Boiler Book",
      "subtitle": "Two nights",
      "categoryLabel": "NIGHT BOOK",
      "date": "16 Nov 2029",
      "author": "Ignatius Ruddock",
      "meetingLocation": "Boiler house",
      "attendeesPin": {
        "pinId": "d25-p01",
        "contextLabel": "Boiler book · Heading",
        "text": "I. Ruddock. What she burned, what she did, and anything else."
      },
      "agendaItems": [
        {
          "heading": "Tuesday 6 November",
          "entries": [
            {
              "pinId": "d25-p02",
              "contextLabel": "Boiler book · 6 Nov, 17:58",
              "text": "Came on early. Vesta went out by the back gate and came straight back in. Her handbag rattles."
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Boiler book · 6 Nov, 18:53",
              "text": "Cord pulled. Everything stopped, and quick. Vesta sat on a hamper for ten minutes. I gave her a mint."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Boiler book · 7 Nov, 04:20",
              "text": "Over the yard for coke. Eleven barrows. Perishing cold. Managed."
            }
          ]
        },
        {
          "heading": "Thursday 8 November",
          "entries": [
            {
              "pinId": "d25-p05",
              "contextLabel": "Boiler book · 9 Nov, 01:00",
              "text": "Looked in at the kettles. Both simmering, as they should."
            },
            {
              "pinId": "d25-p06",
              "contextLabel": "Boiler book · 9 Nov, 01:40",
              "text": "Telephone in the counter went “ting”. Only the once. Then again. Every three quarters of a minute. Pipes, I dare say."
            },
            {
              "pinId": "d25-p07",
              "contextLabel": "Boiler book · 9 Nov, 04:20",
              "text": "Coke. Nine barrows. Warm enough, considering what I had on."
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "Boiler book · 9 Nov, 05:52",
              "text": "Zadie in. Ting stopped. Shouting started."
            }
          ]
        }
      ],
      "actionItems": []
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "The shop day book",
      "providerName": "Hattie Marrable",
      "description": "What Twice Round has bought and sold on Saturdays.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "The Friday van list",
      "providerName": "Kester Dobb",
      "description": "Eight stops, with remarks.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The last gate",
      "providerName": "Hemsmark Ltd",
      "description": "What went out of the back door when the van was not there.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "The apologies book",
      "providerName": "Zadie Birkin",
      "description": "She keeps it on the counter, under something.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "One night on the night line",
      "providerName": "Hemsmark Ltd",
      "description": "The calls on the night that the ruffs were spoiled.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "The welcome box",
      "providerName": "Zadie Birkin",
      "description": "Five cards. The mint has been eaten.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Changes to the recipe book",
      "providerName": "Hemsmark Ltd",
      "description": "What was changed this autumn. It has not been in the newsletter yet.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "The company file",
      "providerName": "Public register of companies",
      "description": "What Hemsmark has had to tell the public about itself.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Doors and ribbons",
      "providerName": "Hemsmark Ltd",
      "description": "One evening of washer doors.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "The pen charts",
      "providerName": "The washers",
      "description": "What each washer drew that week.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "The list of gates",
      "providerName": "Hemsmark Ltd",
      "description": "Who else has one, and what they bought it for.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "The page settings",
      "providerName": "Hemsmark Ltd",
      "description": "What a customer sees after signing in.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Search: news and notices",
      "providerName": "Public sources",
      "description": "Whatever has been printed about anybody.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "The Money Laundering Book",
      "providerName": "Zadie Birkin",
      "description": "She says that it is not what it sounds like.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "The boiler book",
      "providerName": "Ignatius Ruddock",
      "description": "Two nights, in pencil.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Ruby Pellowby",
      "role": "Owner",
      "organisation": "Pellowby’s Steam Laundry",
      "location": "The counter",
      "look": {
        "skin": 3,
        "hair": "curls",
        "tone": "auburn",
        "top": "blazer",
        "colour": "green",
        "extra": "earrings"
      },
      "slotCost": 2,
      "bio": "Forty-four. The fifth Pellowby to run the laundry, and the first to ask what it costs. Carries a gold basket from room to room.",
      "openingLine": "Come in, it’s warm. It’s always warm. Would you like to see the basket?",
      "defaultPinReaction": "I don’t know about that. I’ve been told that it’s all going very well.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01"
        ],
        "reaction": "I wrote that. I’d had four letters before breakfast, and it’s everything I know."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "What would you get if you signed?",
          "response": "Evenings. With pins, somebody stayed until nine to match everything up, and it was generally me. And the Minster wants tags. We lost a pair of the Archdeacon’s gaiters in the spring, and they have not let it go.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Ruby · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "What happens when a customer changes?",
          "response": "Changes what? If they move, Zadie puts in the new address. If they die, well, the family generally stops sending washing.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Ruby · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "Why do you carry that basket about?",
          "response": "It shuts people up. It means that I haven’t lost anything. My father kept a list of every single thing that he ever lost, and he had it read out at his funeral. It took a while. People wanted to know about the gloves.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Ruby · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d14-p01",
            "d14-p02",
            "d14-p06",
            "d14-p10",
            "d14-p14",
            "d14-p18",
            "d14-p22"
          ],
          "reaction": "Nineteen? But I’ve been showing people the basket. I showed it to the Archdeacon. He asked me whether I was well.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Ruby · Reply 01"
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d05-p02",
            "d12-p30",
            "d23-p10"
          ],
          "reaction": "Frinton? That cope belongs to the Minster. Bishop Bartle only stood in it. If it goes to Frinton on Friday night, they’ll have to enthrone the new one in his jumper.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Ruby · Reply 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d18-p05",
            "d18-p08",
            "d23-p18",
            "d17-p07",
            "d17-p12"
          ],
          "reaction": "So it’s a hotel’s recipe book. I’ve sent Mr Penrose two tins of shortbread. I’ve been feeding the wrong man.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Ruby · Reply 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d15-p04",
            "d15-p06",
            "d15-p08",
            "d15-p10"
          ],
          "reaction": "Answered 315 times in one night. That’s 315 more than anybody told me about.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Ruby · Reply 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d24-p01",
            "d24-p02",
            "d24-p06"
          ],
          "reaction": "It’s exactly what it says. People leave money in their pockets, and we launder it. Then we press it and give it back. I asked Zadie for a better name for the book, and she came back with “Dirty Money”.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Ruby · Reply 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d12-p14",
            "d05-p26"
          ],
          "reaction": "That’s Loam and Daughter. It’s for burials. It isn’t coming back because they aren’t. Forty years, and nobody has ever complained about the starch.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Ruby · Reply 06"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Vesta Ainscough",
      "role": "Head presser",
      "organisation": "Pellowby’s Steam Laundry",
      "location": "The press room",
      "look": {
        "skin": 2,
        "hair": "bun",
        "tone": "grey",
        "top": "apron",
        "colour": "cream",
        "specs": "half",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Sixty-one. Has pressed for three Bishops, and thought that two of them slouched. Can hear a crease from the next room.",
      "openingLine": "Stand there. Not there, that’s a sleeve. Well, go on. I can talk and iron.",
      "defaultPinReaction": "That isn’t pressing. I’m a presser.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-05"
        ],
        "reaction": "I wrote that list. It’s in the order that it gets done, and it’ll get done."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "How do you close the day?",
          "response": "I turn the irons off, I go past the last gate at two minutes to six, and I go home. The screen says that nothing’s been lost. I like to see it say that before I put my coat on.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Vesta · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "Which was better, pins or tags?",
          "response": "Pins. If a thing went missing you had its pin left over, in your hand, and it pricked you. You didn’t forget about it.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Vesta · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "What do you make of the gold basket?",
          "response": "It’s very gold. Miss Pellowby’s father was here for thirty years and nobody ever gave him a basket. She carried it round to show us, one at a time. She was so pleased that she’d polished it.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Vesta · Answer 3"
        },
        {
          "id": "i02-q4",
          "prompt": "Who reads the ribbons on the bags?",
          "response": "Nobody reads them. They hang on the washer door, and we pin them to the bag. If it’s got a ribbon then it’s been done. That’s what a ribbon’s for.",
          "responsePinId": "i02-p04",
          "responseContextLabel": "Vesta · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d13-p02",
            "d13-p04",
            "d13-p07",
            "d13-p10",
            "d13-p11",
            "d13-p03",
            "d13-p08",
            "d13-p13",
            "d25-p02"
          ],
          "reaction": "All right. It’s a tobacco tin. There are tags in it. Every night I walk it past the gate, so that the day comes out even, and then I put it back on the shelf. It was only the one, the first night. I’d gone to have a word with Miss Pellowby about it, and she turned round and she was holding a basket.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Vesta · Reply 01",
          "early": {
            "questionId": "i02-q1",
            "reaction": "That’ll be me going home. I go home every night. I’m known for it.",
            "reactionPinId": "i02-p06",
            "reactionContextLabel": "Vesta · First reply 01"
          }
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d14-p01",
            "d14-p02",
            "d14-p06",
            "d14-p10",
            "d14-p14",
            "d14-p18",
            "d14-p22",
            "d07-p10"
          ],
          "reaction": "That’s Zadie’s writing. She has a lovely hand. I said that I’d see to it, and I will. It’s finding the moment.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Vesta · Reply 02"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d20-p05",
            "d25-p03"
          ],
          "reaction": "It was my scarf. It went into the rail and I went after it, and I pulled the cord. Everything stopped dead. I had a sit down. I don’t know who started the washers up again. I know that everybody thought somebody had.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Vesta · Reply 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d04-p18",
            "d04-p38",
            "d04-p50",
            "d05-p23",
            "d12-p06"
          ],
          "reaction": "The Brigadier’s fronts. Fourteen minutes each. He sent me a note about them once. It said “Adequate”. I’ve got it at home, in a frame.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "Vesta · Reply 04"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d05-p02",
            "d12-p30"
          ],
          "reaction": "They’re the Minster’s, are those. I was pressing that stole when he was still a curate. But the list says Frinton, and I’ve been told not to argue with the list.",
          "reactionPinId": "i02-p10",
          "reactionContextLabel": "Vesta · Reply 05"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Ignatius Ruddock",
      "role": "Stoker",
      "organisation": "Pellowby’s Steam Laundry",
      "location": "The boiler house",
      "look": {
        "skin": 4,
        "hair": "short",
        "tone": "grey",
        "top": "overalls",
        "colour": "navy",
        "beard": "stubble",
        "hat": "flat",
        "face": "square",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Fifty-nine. Has fed the same boiler for thirty-four years, and calls her Maureen. Works nights and feels the cold.",
      "openingLine": "Mind the coke. Don’t lean on her, she’s working. What do you want to know?",
      "defaultPinReaction": "Couldn’t tell you. If it’s not on fire I don’t generally notice it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-25"
        ],
        "reaction": "That’s my book. I put down what there was. I’m not one for adding to things."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What did you hear that Thursday night?",
          "response": "The telephone in the counter. It doesn’t ring, of a night, not now. It goes “ting”, the once, and then the call’s off somewhere else. It went ting all night. I thought it was pipes.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Ignatius · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "What do you do at four in the morning?",
          "response": "Fetch the coke. If she’s not fed by half past four there’s no steam at six. It’s right across the yard, and there’s a wind in that yard that knows where you live.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Ignatius · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "What happened to the ruffs that night?",
          "response": "They boiled. I’d looked in at one and it was only simmering. If anybody had told me, I’d have walked over and turned a tap. It’s thirty yards.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Ignatius · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d13-p05",
            "d13-p06",
            "d13-p09",
            "d05-p20",
            "d25-p07",
            "d25-p04"
          ],
          "reaction": "It’s only a dressing gown. It’s been on that hook since 1988, and I’ve got a chest. It goes across for the coke and it comes back, and it’s never once been out of the yard. It isn’t the Bishop’s, is it?",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Ignatius · Reply 01",
          "early": {
            "questionId": "i03-q2",
            "reaction": "Out every night, is it? That’s a mystery, is that. I’d put that down as a mystery.",
            "reactionPinId": "i03-p05",
            "reactionContextLabel": "Ignatius · First reply 01"
          }
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d15-p04",
            "d15-p05",
            "d15-p06",
            "d15-p07",
            "d15-p08",
            "d15-p10"
          ],
          "reaction": "Four seconds. They were very quick about it. And I was thirty yards off, wide awake, with a shovel.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Ignatius · Reply 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d20-p04",
            "d20-p07",
            "d19-p05"
          ],
          "reaction": "Number three. Flat as a tray. There was steam going to it, so nobody had pressed the button. After the cord, you’ve to start every one of them again by hand. That one never went round.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Ignatius · Reply 03"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d16-p05",
            "d08-p08",
            "d08-p09"
          ],
          "reaction": "Who holds the keys? I do. I’ve held them since 1995. Nobody asked me for a number. I haven’t got one. I’ve got a whistle.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Ignatius · Reply 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d24-p02",
            "d24-p01"
          ],
          "reaction": "That tenner was mine. I’d been through every coat in the house for it. It came back that flat I didn’t like to spend it.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Ignatius · Reply 05"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Zadie Birkin",
      "role": "Counter and telephone",
      "organisation": "Pellowby’s Steam Laundry",
      "location": "The front",
      "look": {
        "skin": 5,
        "hair": "afro",
        "tone": "black",
        "top": "jumper",
        "colour": "mustard",
        "extra": "pencil"
      },
      "slotCost": 1,
      "bio": "Twenty-three. Runs the counter, the telephone and a sweepstake on the choirboys. Writes everything down, in case it turns out to be her fault.",
      "openingLine": "Hello, Pellowby’s, have you got your ticket? Oh, you’re the analyst. Is it about me?",
      "defaultPinReaction": "I don’t know about that one, honestly. If I did I’d have told you by now, and probably too fast.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-08",
          "doc-14",
          "doc-24"
        ],
        "reaction": "I wrote that. I wrote down everything I knew, and then I checked the spelling."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "What did you write on the welcome cards?",
          "response": "What they asked for. The first one said to send our telephone to the night line, so I do that every night at six. The next one wanted a number for the keys, so I put the counter’s. The keys are on a hook behind it. Is that not right?",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Zadie · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "Who brings in the Brigadier’s shirts?",
          "response": "I’ve never seen. They come through the hatch in a carrier bag, before I’m in. We used to ask people for their name. Now it tells them.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Zadie · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "Does anybody ever look at their page?",
          "response": "They never stop. Mrs Tabor rang and asked me what’s on at the Palais on a Tuesday. I said, it’s the tango. There was quite a long silence.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Zadie · Answer 3"
        },
        {
          "id": "i04-q4",
          "prompt": "Who tells people when a thing is spoiled?",
          "response": "Vesta. She keeps the tag and says, leave it with me. I’ve left nineteen things with her, and not one person has rung up to shout. So I think that she might not have.",
          "responsePinId": "i04-p04",
          "responseContextLabel": "Zadie · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d15-p05",
            "d15-p06",
            "d15-p07",
            "d15-p08",
            "d15-p09"
          ],
          "reaction": "That’s our number. That’s the counter. And every night I send the counter to them. Oh, no. I came in and picked it up and it thanked me.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Zadie · Reply 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d11-p01",
            "d11-p02",
            "d11-p06",
            "d11-p14",
            "d11-p18",
            "d11-p26",
            "d11-p30",
            "d11-p34",
            "d11-p38"
          ],
          "reaction": "L.V.? There’s a Mr Vassaly who teaches at the Palais. He came in once to ask whether we’d lost any shirts. I said, what are they like? He went red, and then he bought a stamp. We don’t sell stamps. I gave him one of mine.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Zadie · Reply 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d13-p07",
            "d13-p10",
            "d13-p11"
          ],
          "reaction": "All in one second? You couldn’t get nineteen things past that gate in one second. You’d need a trolley, and you’d need to be running. Vesta’s only got her handbag.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Zadie · Reply 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d05-p17"
          ],
          "reaction": "It’s every first Thursday. He hands it over himself. I asked him what sort of blood it was, and he said, “Prize-winning.” So I put blood.",
          "reactionPinId": "i04-p08",
          "reactionContextLabel": "Zadie · Reply 04"
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d22-p05",
            "d16-p11",
            "d09-p03",
            "d09-p11"
          ],
          "reaction": "It’s on for everybody. It came like that. There’s meant to be a box to switch it off, but I never found the box. Nobody asked them whether they’d like it.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Zadie · Reply 05"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d15-p10",
            "d02-p21"
          ],
          "reaction": "A hundred in a hundred. I got a certificate for that. It’s in the staff toilet.",
          "reactionPinId": "i04-p10",
          "reactionContextLabel": "Zadie · Reply 06"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Linnet Thirkettle",
      "role": "The Brigadier’s widow",
      "organisation": "Customer of Pellowby’s",
      "location": "4 Chantry Close",
      "look": {
        "skin": 1,
        "hair": "waves",
        "tone": "white",
        "top": "cardigan",
        "colour": "violet",
        "extra": "pearls",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Seventy-eight. Was married to the Army for forty-nine years, by way of a Brigadier. Has a pair of good shoes by the front door.",
      "openingLine": "You’ll have tea. Rupert always said that questions without tea were an interrogation.",
      "defaultPinReaction": "I’m afraid that means nothing to me. Do have some shortbread.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "What do you do with the shirts?",
          "response": "They come on the Friday. By Saturday lunchtime they are not in the house. I would rather leave it there, if you don’t mind.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Linnet · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "Did the Brigadier ever go dancing himself?",
          "response": "At our wedding, for as long as it took to cross the room. He had one leg shorter than the other. He used to say that music took advantage of it.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Linnet · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "Why do you go on paying the bill?",
          "response": "It comes in his name. It is the only post that he gets now. Twelve pounds a week seems very little, to be written to.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Linnet · Answer 3"
        },
        {
          "id": "i05-q4",
          "prompt": "Where does your page say the shirts go?",
          "response": "The Palais. It says “Last seen”, which I thought was tactless, and then it gives the time. I have been past twice, in my good shoes. I didn’t go in.",
          "responsePinId": "i05-p04",
          "responseContextLabel": "Linnet · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d11-p01",
            "d11-p02",
            "d11-p06",
            "d11-p14",
            "d11-p18",
            "d11-p26",
            "d11-p30",
            "d11-p34",
            "d11-p38",
            "d23-p02"
          ],
          "reaction": "I gave them away. It took me six months to do it. On the Friday they were back, starched, with a bill. I have now given away the same five shirts eight times. He always did come back for his hat.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "Linnet · Reply 01",
          "early": {
            "questionId": "i05-q1",
            "reaction": "I don’t know that shop at all. I believe that it has a draughty step.",
            "reactionPinId": "i05-p06",
            "reactionContextLabel": "Linnet · First reply 01"
          }
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d12-p06",
            "d04-p22",
            "d04-p42",
            "d04-p54",
            "d04-p02"
          ],
          "reaction": "That’s right. Every Friday, at about noon. I say thank you to the young man. I may be looking at the shirts when I say it.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "Linnet · Reply 02"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d22-p05",
            "d16-p11"
          ],
          "reaction": "One could switch it off? Nobody told me that there was anything to switch. I should have liked to be asked. I don’t say that I’d have done it.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "Linnet · Reply 03"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d06-p02"
          ],
          "reaction": "Mr Penrose has him at the Palais at twenty to eleven. My husband was in bed by ten. He used to wind his watch at five to.",
          "reactionPinId": "i05-p09",
          "reactionContextLabel": "Linnet · Reply 04"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Lorne Vassaly",
      "role": "Dancing master",
      "organisation": "The Palais",
      "location": "The ballroom floor",
      "look": {
        "skin": 4,
        "hair": "side",
        "tone": "black",
        "top": "waistcoat",
        "colour": "black",
        "face": "long",
        "beard": "moustache",
        "bowTie": true
      },
      "slotCost": 1,
      "bio": "Fifty-two. Teaches the tango on Tuesdays and is a marvel from the knees down. Lets it be known that his shirts are from Jermyn Street.",
      "openingLine": "Shoulders! No, yours. Never mind. Sit, if you must sit like that.",
      "defaultPinReaction": "That is not dancing, and I have no views on anything that is not dancing.",
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "Where do you get your dress shirts?",
          "response": "Jermyn Street. One has a man there. One has had him for years.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Lorne · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "What does the hatch say to you?",
          "response": "It says, “Good morning, Brigadier Thirkettle.” I took it for flattery. I thought that it was my posture.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Lorne · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "Do your shirts come back from the wash?",
          "response": "They do not. I have sent that laundry thirty-five shirts since October, and I have not had one of them back. I haven’t complained. One would have to describe them.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Lorne · Answer 3"
        },
        {
          "id": "i06-q4",
          "prompt": "Who comes to you on Tuesday evenings?",
          "response": "Gentlemen who would rather not say. There are two butchers, a magistrate, and a senior clergyman who is learning the tango for his ruby wedding. It is to be a surprise. He leads like a man moving a wardrobe.",
          "responsePinId": "i06-p04",
          "responseContextLabel": "Lorne · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d11-p01",
            "d11-p02",
            "d11-p06",
            "d11-p14",
            "d11-p18",
            "d11-p26",
            "d11-p30",
            "d11-p34",
            "d11-p38",
            "d23-p02"
          ],
          "reaction": "Very well. Twice Round, three pounds each. Every Saturday there are five more, and they are always my size. I thought that a whole regiment was dying, one man at a time, to my measurements. Do you mean to say that it has been the same five?",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Lorne · Reply 01",
          "early": {
            "questionId": "i06-q1",
            "reaction": "I don’t know that shop. I believe that it has a draughty step.",
            "reactionPinId": "i06-p06",
            "reactionContextLabel": "Lorne · First reply 01"
          }
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d09-p02",
            "d09-p03",
            "d12-p06",
            "d04-p01",
            "d04-p22",
            "d04-p42",
            "d04-p54"
          ],
          "reaction": "There is a widow? I have been bowing to people in that man’s shirts for eight weeks. Somebody ought to have told me. I should have bowed lower.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Lorne · Reply 02"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d21-p01",
            "d21-p05",
            "d04-p26",
            "d04-p30",
            "d04-p34",
            "d04-p46",
            "d04-p62"
          ],
          "reaction": "That thing by the cloakroom? It is for the tablecloths. We were losing sixty a year. Nobody told me that it was reading my shirt as well.",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Lorne · Reply 03"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d09-p11",
            "d09-p12",
            "d12-p02"
          ],
          "reaction": "Humming? Then he has been practising. Please don’t tell her. It is their ruby wedding in February, and he has only just stopped counting aloud.",
          "reactionPinId": "i06-p09",
          "reactionContextLabel": "Lorne · Reply 04"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Orla Moxon",
      "role": "Fitter",
      "organisation": "Hemsmark Ltd",
      "location": "Under the gate in the yard",
      "look": {
        "skin": 2,
        "hair": "plait",
        "tone": "brown",
        "top": "hivis",
        "colour": "orange",
        "extra": "lanyard"
      },
      "slotCost": 2,
      "bio": "Thirty-four. Put in all four of Pellowby’s gates, on her knees. Answers the question that you asked, and then waits to see whether you have a better one.",
      "openingLine": "I’ve a gate to look at, so you’ll have to talk to my feet. Ask it straight and I’ll answer it straight.",
      "defaultPinReaction": "Not one of mine. Try me with something that has a wire in it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03"
        ],
        "reaction": "I drew that. It’s where everything is. It isn’t what anybody does with it."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "When does the washer print its ribbon?",
          "response": "When the door shuts. That’s where the switch is. I said that it wanted to come at the end, and they said that it’d hold up the folding.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Orla · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "What sort of thing will a gate read?",
          "response": "Anything with one of our tags in it. The one at the Palais is there for the tablecloths, but it can’t look away when a shirt goes by. It doesn’t know whose it is. It just sends in the number.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Orla · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "Where does an alarm go after eleven?",
          "response": "Everybody goes home at eleven, and the recording takes it. It rings whatever number’s on the keyholder card and says its piece. If something picks up, that’s down as answered. It can’t tell what picked up.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Orla · Answer 3"
        },
        {
          "id": "i07-q4",
          "prompt": "Who can change the recipe book?",
          "response": "One woman, in our office. She presses a button and it’s changed in all forty-one laundries. That’s the point of it, there’s just the one book. She doesn’t ring round first.",
          "responsePinId": "i07-p04",
          "responseContextLabel": "Orla · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d17-p07",
            "d17-p12",
            "d06-p06",
            "d09-p05",
            "d09-p06"
          ],
          "reaction": "C.H. is Corrieshaw Hotels. They like things soft. Their chefs itched, so they asked for softener in number 14, and it went in for all forty-one laundries the same day. That’s the one your foundry coats go in. I’ve never been told why they get to ask. You’d want to look at who owns what.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Orla · Reply 01"
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d09-p03",
            "d09-p11",
            "d22-p05",
            "d16-p11"
          ],
          "reaction": "That’s on for every account from the first day, unless somebody finds the box and switches it off. The box is on the third screen, under “Delights”. I’ve never met anybody who’s been to the third screen.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Orla · Reply 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d13-p07",
            "d13-p10",
            "d13-p11"
          ],
          "reaction": "That’s never clothes. Nineteen garments take a minute to go past, with a rail. Nineteen in a second is a handful of tags with nothing round them. I did tell the office. They sent a basket.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Orla · Reply 03"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d09-p08",
            "d09-p09",
            "d20-p04"
          ],
          "reaction": "So it never got hot, and it had its ribbon on. Aye. It would have.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "Orla · Reply 04"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d04-p01",
            "d05-p02",
            "d05-p23",
            "d12-p30",
            "d09-p02"
          ],
          "reaction": "The tag doesn’t know the shirt. It’s a number, and back in September somebody typed a name next to it. If he’s died since, or it’s been sold, nobody’s told the number.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "Orla · Reply 05"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d16-p05",
            "d08-p08",
            "d15-p05",
            "d15-p07"
          ],
          "reaction": "I only fit the gates. But I’d ring that number after six, if I were you, and see who you get.",
          "reactionPinId": "i07-p10",
          "reactionContextLabel": "Orla · Reply 06"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The cash book is called the Money Laundering Book."
      },
      {
        "id": "c-02",
        "text": "The cash book says that a set of teeth was found in a pocket."
      },
      {
        "id": "c-03",
        "text": "The Dean’s wife says that his socks were at the Palais on a Tuesday night."
      },
      {
        "id": "c-04",
        "text": "The delivery list says that some linen is not coming back."
      },
      {
        "id": "c-05",
        "text": "The gate log shows a dressing gown leaving at twenty past four in the morning."
      },
      {
        "id": "c-06",
        "text": "The owner says that matching up the pins kept her at work until nine."
      },
      {
        "id": "c-07",
        "text": "The supplier says that a tag is good for the life of a garment, so everything goes home to its owner."
      },
      {
        "id": "c-08",
        "text": "The supplier says that every alarm is answered within twenty seconds, at any hour."
      },
      {
        "id": "c-09",
        "text": "The supplier says that if a load has a ribbon, it has been washed."
      },
      {
        "id": "c-10",
        "text": "The supplier says that it cannot read a customer’s password."
      },
      {
        "id": "c-11",
        "text": "The supplier says that it changes a setting for one laundry within one working day."
      },
      {
        "id": "c-12",
        "text": "The supplier says that it costs nothing to leave."
      },
      {
        "id": "c-13",
        "text": "The supplier says that nobody follows a shirt down the street."
      },
      {
        "id": "c-14",
        "text": "The supplier says that nothing has been lost on any night of the trial."
      },
      {
        "id": "c-15",
        "text": "The supplier says that the laundry chooses how each garment is washed."
      },
      {
        "id": "c-16",
        "text": "The supplier says that the red cord stops all the machinery."
      },
      {
        "id": "c-17",
        "text": "The supplier says that there is only a number inside a tag."
      },
      {
        "id": "c-18",
        "text": "The supplier says that what suits a hotel will suit everybody."
      },
      {
        "id": "c-19",
        "text": "The van driver says that he goes wherever the list tells him."
      },
      {
        "id": "c-20",
        "text": "The work list says that a judge’s robes come in with blood on them."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "At night an alarm goes from the supplier’s recording to the laundry’s own telephone, which sends it straight back."
      },
      {
        "id": "e-02",
        "text": "At night an alarm is answered by somebody in Harrogate, who goes back to sleep."
      },
      {
        "id": "e-03",
        "text": "At night an alarm is lost, because the kettles are not connected to the night line."
      },
      {
        "id": "e-04",
        "text": "At night an alarm rings in the boiler house, where the stoker takes no notice of it."
      },
      {
        "id": "e-05",
        "text": "At night an alarm waits behind other callers, who are asking about curtains."
      },
      {
        "id": "e-06",
        "text": "Every evening somebody carries stolen clothes out past the last gate in a handbag."
      },
      {
        "id": "e-07",
        "text": "Every evening the last gate counts each garment twice, so the lost ones are made up."
      },
      {
        "id": "e-08",
        "text": "Every evening the supplier wipes the lost garments off the list, to protect its basket."
      },
      {
        "id": "e-09",
        "text": "Every evening the tags of lost and spoiled things are carried past the last gate, so they count as gone home."
      },
      {
        "id": "e-10",
        "text": "Every evening the van takes the lost garments away and leaves them at the wrong houses."
      },
      {
        "id": "e-11",
        "text": "Five shirts are misread by the gate at the Palais, which mistakes tablecloths for them."
      },
      {
        "id": "e-12",
        "text": "Five shirts are still sent to the Brigadier’s widow by their tags, although another man has bought them."
      },
      {
        "id": "e-13",
        "text": "Five shirts are taken off the rail on Saturdays and lent to a dancer by somebody at the laundry."
      },
      {
        "id": "e-14",
        "text": "Five shirts are worn by a man who is using the Brigadier’s name to get free washing."
      },
      {
        "id": "e-15",
        "text": "Five shirts carry copies of the Brigadier’s tags, and the real ones never leave the house."
      },
      {
        "id": "e-16",
        "text": "Gates in other places are told the name and address of everybody who walks through them."
      },
      {
        "id": "e-17",
        "text": "Gates in other places can be used by anybody to look up a customer’s page."
      },
      {
        "id": "e-18",
        "text": "Gates in other places guess whose clothes they are from the size of the collar."
      },
      {
        "id": "e-19",
        "text": "Gates in other places read every tag that goes by, and the customer’s page shows where, unless somebody finds the box and switches it off."
      },
      {
        "id": "e-20",
        "text": "Gates in other places read only the things that those places own."
      },
      {
        "id": "e-21",
        "text": "One wash programme, for foundry coats, was changed by the washers, to save time on Fridays."
      },
      {
        "id": "e-22",
        "text": "One wash programme, for foundry coats, was changed in every laundry because the hotel group that owns most of the supplier asked."
      },
      {
        "id": "e-23",
        "text": "One wash programme, for foundry coats, was changed only for Pellowby’s, as part of the trial."
      },
      {
        "id": "e-24",
        "text": "One wash programme, for foundry coats, was chosen wrongly at the counter, because nobody had asked what the coat was for."
      },
      {
        "id": "e-25",
        "text": "One wash programme, for foundry coats, was run too hot, because the stoker decides the heat of the boiler."
      },
      {
        "id": "e-26",
        "text": "Somebody at the Palais has been signing in to customers’ pages."
      },
      {
        "id": "e-27",
        "text": "Somebody has been hurt at the court, and the laundry has been asked to hide it."
      },
      {
        "id": "e-28",
        "text": "Somebody has been teaching the Brigadier to dance."
      },
      {
        "id": "e-29",
        "text": "Somebody has been washing stolen money and putting it back into circulation."
      },
      {
        "id": "e-30",
        "text": "Somebody is selling the undertaker’s linen after it has left the building."
      },
      {
        "id": "e-31",
        "text": "Somebody takes a customer’s dressing gown home every night and brings it back."
      },
      {
        "id": "e-32",
        "text": "The ribbon is kept back when the red cord is pulled, so some loads have none."
      },
      {
        "id": "e-33",
        "text": "The ribbon is printed as the washer door shuts, and one load got its ribbon without being washed."
      },
      {
        "id": "e-34",
        "text": "The ribbon is printed for the wrong washer, so two loads were given each other’s."
      },
      {
        "id": "e-35",
        "text": "The ribbon is typed by the washers, who put down whatever heat they like."
      },
      {
        "id": "e-36",
        "text": "The ribbon shows the heat of the water, and the water does not reach the pockets."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A dancer could be sent to prison for pretending to be a Brigadier."
      },
      {
        "id": "m-02",
        "text": "A husband or wife could find out where somebody spends the evening, without asking them."
      },
      {
        "id": "m-03",
        "text": "A judge could be tried in his own court."
      },
      {
        "id": "m-04",
        "text": "A kettle could boil over all night, with the only person who could stop it thirty yards away."
      },
      {
        "id": "m-05",
        "text": "A man could be burned in a coat that is meant to protect him."
      },
      {
        "id": "m-06",
        "text": "A thief could copy a key from its number and open the laundry."
      },
      {
        "id": "m-07",
        "text": "An old cope could be sent to a Bishop who has retired, on the night before the new one needs it."
      },
      {
        "id": "m-08",
        "text": "Banknotes could shrink, and nobody would accept them."
      },
      {
        "id": "m-09",
        "text": "Customers’ passwords could be read by the supplier and sold."
      },
      {
        "id": "m-10",
        "text": "Dirty coats could go back into a kitchen as clean ones."
      },
      {
        "id": "m-11",
        "text": "The laundry could be charged for tags that it does not own when it leaves."
      },
      {
        "id": "m-12",
        "text": "The machinery could go on running with somebody’s scarf in it."
      },
      {
        "id": "m-13",
        "text": "The owner could go on boasting that nothing is lost, while people wait for clothes that no longer exist."
      },
      {
        "id": "m-14",
        "text": "The Palais could be sent the laundry’s bills."
      },
      {
        "id": "m-15",
        "text": "The stoker could catch a cold and let the boiler go out."
      },
      {
        "id": "m-16",
        "text": "The undertaker could run short of linen in a busy week."
      },
      {
        "id": "m-17",
        "text": "The van could be sent to a street that is not there."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before Friday noon, the Minster and the laundry go through the tag list together and correct whose everything is. From then on, the hatch asks “Is this yours?”, and a new owner’s name goes on the list the same day."
    },
    {
      "id": "k-02",
      "text": "Hemsmark makes every reasonable effort to keep its tags accurate."
    },
    {
      "id": "k-03",
      "text": "Miss Pellowby gets a second gold basket if nothing is lost by Christmas."
    },
    {
      "id": "k-04",
      "text": "No programme is changed for us until Miss Pellowby has agreed to it in writing. Programme 14 goes back to having no softener now, and Mr Gaunt’s coat is not worn until the maker says that it is safe again."
    },
    {
      "id": "k-05",
      "text": "The boiler house is locked at night, and dressing gowns are kept in the office."
    },
    {
      "id": "k-06",
      "text": "The keyholder’s number is changed to a telephone in the boiler house. We set off an alarm at two in the morning on Thursday, and Mr Ruddock has to answer it."
    },
    {
      "id": "k-07",
      "text": "The ribbon is printed only when the washer has held its heat. We prove it by pulling the cord halfway through a load."
    },
    {
      "id": "k-08",
      "text": "“Last seen” is switched off on every page by Thursday, and stays off unless a customer has asked for it."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-06",
    "email": {
      "subject": "Mr Vassaly is off to Morecambe",
      "body": [
        "A note for your diary. The Palais has rung. Mr Vassaly leaves on Thursday for the Northern Old-Time Championships, in Morecambe, and he will be dancing until Friday night.",
        "He can still be booked until the end of Wednesday, on the ballroom floor. If you had not planned to see him, nothing changes."
      ]
    }
  },
  "deskObject": {
    "id": "obj-01",
    "art": "card",
    "code": "STEPS",
    "name": "folded card",
    "note": "“In the pocket of a white waistcoat, from February. It’s been washed and pressed, like it says on the wall. I can’t give it back, because there’s no name on it. Zadie.”",
    "replies": {
      "person-01": "That’s out of a pocket. We give it back, and nobody remarks on it. I’ve read it four times. I’m not remarking.",
      "person-02": "I pressed that. I didn’t read it. I did think that whoever it was could do with turning his toes out.",
      "person-03": "Left, right, and then stop. That’s how I do the coke.",
      "person-04": "I’ve looked for him everywhere. But you can’t put a card in the window that says, “Are you three quarters of an inch short?”",
      "person-05": "That is Rupert’s hand. “Allow for it.” He said that to everybody. The sixteenth of June would have been our fiftieth. … He might have asked me to hold the card. May I keep it? I have some shoes that it would go with.",
      "person-06": "Ha! It is a parade. … No. Wait. He has counted it perfectly, all the way round. Somebody did this every night, in a small room, with the furniture pushed back. I should have liked to teach him.",
      "person-07": "No tag on that. It’s come in on a pin. Somebody had to look at it to know what it was."
    },
    "keptBy": "person-05"
  },
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G4j5CeV6hkebBeBVwQaTB/cchAz5Soo6p3SsJVjvR46ammSwRYULhzKCOFwNpQOPFpMQnC3pJvZ38zTR3H3Kbxon3wzEfRlGthtHSc1YjQvLWtYpyVmhKoJHn1FV2IDa2vrLmmmhUdRLjyrSdbghsT6eB/O41H2hgscCg9F49RxMI98D50TUVb0a5lP3JAA1rZa6J99kdHXtBi56F8QpMWSYZo5vx0yALc1q6lM3NNTpwS6yb+s45OXRQrt+XoxVeMUYO+pP10zoCbFezgOTgMxJLRa6V7sgZFHBO//eD9X4RJi4avp/72j4Rfl6jhaOFZAphWbzPsIs8D2o30OTVnogzC39a9Ny90SsQV1mvguvPLQY8Du+1zZduWBUg1sTx6NgjDHdRv43r8TJTNgOIu6jjBVMkFf7Ft8EpcCAl1YeL78c/HWRJi5fgwnNWI3KmlfbNMwchHKGU8N5BcgIy6OqI7d4mAXFNt9S2wikTd1alh/uSdAxyTfWG+6JSMBZWT/uP+dw3F3pW+IL53i4UeE6tneqUORRsXLDamrpWciRpQqGU98VyUzBUv5rpzSgXaU2srPHMLwZ7AOC0u7lQDFA7S6zS/tEsUnBXoZzkzzoCIk2okf/FaQJnX92zg74qKR4id7GC/903CjoRrY/lnygNalGwlLzBNBE6Itywk8uKOgxhRr6Z8dV4EH5e4YjrhjYHPlysjPnQLFoXNNH+6qSZblp7W6Ce8cwEFG1SrpGkmGo2fUq007XNNDY1It6Ai+KCOQY2VraE/ZYlBGQBqYfsiCoVZlm61eOaVXwAMuSsie3VckcoDOrY4t5sFmlQo5TtzHQZdEz1jvOlRzAERVOowuzaNwQ/W6zW88ktDnFBscjq22NeJRenjJ+3VXlnb3ywl+fGI10oY63T/840DWVHgZq2l34NekH3p8LyG0YackyRluWSZSk6UuDdrNFvVCAE/JC8jWQFMgyUv9KzdXtWcgnm1LydNkknHLzQuZ1qQGwP5cDsm2NANnTXocaJ2mhSOh70lK6DdQYiGOPNvcJzWTNE/sSr6G5YEyvA++Xk2jYRfVjyxbD9PxZkVeGs59Y9DHBMpZq5gjx/BTWXl4Ly0CwBNlW+kfCWJQVsRPPGYCjCJiNo5xcCJxZ6HnehvJ7wwXIVf1O+meSfbC0vaejC6tEhCnRd9Zbys14wFkhG9cDlni1SbF2thPLJCAU9HOCB8MAoDn9cp43Mo1Vld2VV78iklHxdYlG4uOjSY0VdAKHOooAsWSAAh7rRtU8UBnpMuYb/3zFQIhScnqH3PhVxSbKNrdQoESJO3vyFsCw+W3ZQs4Kw3nIKc1aljOTRMkJ/X6fN+NA8DH12x//XzMMoQnVXt4PqwD0bdEK1krGEP0RlFr6T/MchHz83kq2m7tQhVSME8tOwyD8fRUWy3bz5aholH/GZpZR4S19y0pya98M2E2JZsJy6jHM4aUT/kOPGfgBsV6yGottaf1Axrbyeosw9VlNXs5biwzVBQlOpke2SdA95SrSX6bMTZB9BCreL68Z2A35Lq9biw29DYgq5yu3bOA5qUIue1OkSc2tpFvLMsJpyD3tWn5X/g3skJEb4yrndbls3Dvjyw+QaFF4pAPTQ8oBrX2gD5c6tgztWNgWuxLyeFFkgX87jnLYqKw9rV7zUqp0GEHMRjpPo2CcGYVumDxwwJkJ0N97118XEP0J5VrKC+sErVnBepMHwyGIcdlHtiOjSYhYfIMS7pOvVJlhmXrXf/tklBSxGoIvjgjsbekmvyfTONjYVOcGByu/KPQBzELqE/cQoTEdTtoLj0XBWcBCy1/HVQ2ETMo2u2biaNhlzEuLBtJ1uEWhRj4b7nG42Pk3l27emAyJVeQb5h+DCOhFxU6yf/sJjWz1uq5u+wyQYZkLikpegEHVhb1Xii/fYJF9mULPR/8AsGiZRoJfm2S9Jekz65ZamUgpKXVCxlvfJLF44QbiY6YE+RmBBspijnjRZeRjF/IWlJy8yZhro1PnRJh1kR6WE9oU2B3pNu4OxmWBANnTD+ZntzihAImn0ma+HdQYhGePNvc9yXTNE/cur6G5YEyvA++Xk2jYRfVjyxbDrPhQsSaCMpsUhCHFD/IjiwyM2BzjSxJn6zz1ScFmpl7jFOQVzVazG58E5HHkcvZzv30U9Uirosdnx1ycEc1qbnLSLbghvS6OQ/tcxGiZZsJDpuV09RxMI98Do2zg5e0H6zMqOKFEoC7LYp5YQUCtQuoqasl52cGNUrNqolB8Nfln2muLONgwmVqCf4I09SWFDvbaaoxcFSnVXtZDzwn8FcUK5zOCBMQdvTf6A9MwsESJU0+uE9zAlW2tM/tbx0TZYYlmtlaHRKQBnWq3N6Mw5Dml2x/iShMQuD3pXpND+3CECeUWvhrGEPzUyFq6P7+cnGwU83rW+qPImHXxCuZnrlHYTaUKgivXHaB80Q72E8IItdwBwx5Geu8A9AX9UutL91zIEIVW+gaLHMBdoEOmc7JpldgAjoaeZ58p+VnFRttj43i4OZUbmjufRPx48SLOW/6QTZB9FXvuO8cEiUGhavZixzWEGflSvjfDAbR9hVKydk6AQf2VkX7HWsJpyHnFbs4H4xCU8dUTqxM/WfgpmRJzjnbNDDQV1AOLQxuJ9XjpEtI3yzjFEOAqOhuLILBZ2FpbxlbQlPwhnGKae9Z86GWJSpMH13i0Hex61zejIMkJ7JZPghcvFPUJ3VPaH9914H2IMspX+yCYBcFPtiOHQMB9ac9H54KrVJw53RPCe4dMlUXhJpJKogDUjOA+sm/rNPDRJC8zGmfPNLwE0Cv2T9tklBGRT/4vjxn4cbE/pl+3PUXsEd7CinqLLOh9iS6HaupMoCHJcqZTtzC1PJl2nl//6EWIYUV6+kbqIDStEELzHoIExUS0E7sr6hXxReQX02NrxVCY1J0vzzLCachsjCfuBvZljUyRG+c+53W5fNw748sLhGhRZKwD00PKBbl9oBeXOrYM7VzMFrse1nmVXawqAvoDncWgmX2X+1PzaMxw0C+616dpmEWBXppnviTINOj/dsJbQihgKeVyiguaSGxp+X6TB8MhiCT5yv5Xt1DtWVjLe86TowmIrc0KljfbZL1FiSKaX8oI8FnFU/Ijnx3p5BiSXhY36yzZcNna2nPyWPhl1AaiO49x+HGxMuZDsyRZnH3ewop7vmDsYMF23jOHUKQ8vHbvO85wnBXNepsCg9Ed4EgReuoXrkiUEdl601uLJLwU/UqqN85Q5EylBqp/WkUJ+Y2tfq53gVNDmYRihmOjONl0qALqR4dk5GjcYgc2o8lNVWDZS6MS0nH0WKAL8nLOTfUogTO7AoMx9RyAWlPfA42k6TjYaj6u85AlacgH1zPGPdEAkHL3dqYQlUi90n7KelJ92EigF9K2z6XoSIRjska+XYEQ8Xf3LpMVyQ1QO7cqoqNcnGXYU6t3B0DNRf0C4jKbWIB9gDaiB8Nt6dRw90sSI+sEzUmJf/5r9xH9MUkmwkaLfNhV5HKCBotNFMwQ/pb7b8d08EmMfppDz3GwVaVq0h6aceE99TbGH/vQJa1VCWLSPuohnRTMQqpnk2CQSPRyZs8WWJEw8GLLKx/FtO18oX/LMv8ZgTjAU9Ji8lmwPNhvqo8nwIRRIDvj0krNcAxh0V7aWtIoEUHwG5MHxkW1ELgq6xb+ROUYyGJqxmedyZwsyCvDastZiTjtB/NKjk2QLOAv5nayYd044P4Oh2tSabkA0ELLBrp8oRiAOnM291jAHc12+mfqXeCFUN4ClqfqLdFpPGvKb99okGGlHj5700CkKfVu5y6+AF2QAcOOMg+nJPQZiXLrS/98nCXIBq47niC0cZE69hqLOWTMRd7eilPKYPRgwbLOM48MoAHgfq4360D0Dewf1o/T2W38CVgq3g+zXJFBSQPig8N8yAHNf4orrzT5cfV2nl9rzVnh2Kk+qivfTcA99TbiV/4EkHmVK5N71wzhJcUO09ZajFw0EO1awl/uefz12FoaJ5c86FWZJp9Tl2WkRcFXG4NCjLC8WIlG81uTXN1h+ULiC6ZNmFWBXt4W82zADfiWT5J/Bii8Df0H2kfHWeBVwQK2Sv84rBT52v5Xu1CYTEyGet8vkmwQKe1KxhrLMPhQsV6CRptYpFXFe/J39xzc2Bz+XkIL+gjYTe1X/nfaWJQRkAbOP8dxyVGxSrdXx0lMzFj6qroiizDoTfR+9lrbFJAQhTLKH+JB0OXRM9ZH7u1YwEU1cvsLr2j8Ca0H4nvDaJEFxSbXI/NEoEilSq4yTvRB2c2tC4p370TgLMky/nOnSYR5oRuiN+8E4SXBLvf6H8EMNB35R9NLw3y1S2pXg3rGNfwdsTP6H5dlpHWNJluORviBquaEA5tbk0HIQd0epwfXXIw8oSbWe9MwxQnw5wbCfzcd1QlBX9oT33S0ReVjhlffHNkh2Ue2L6MZiFhkg2fnjqs8qEWBCqdL00SAULFKplvTWO1A0frSMtdYyeQY335DK78o5BjZiqoL9xCVMdk6qiuaIMBt5HKuQos5ZfxR55ISe68w6E2IfvZ62xSQEbB+1g+HadAw8XrqQ/vZHf1dQQr7C9NMjHntAodqxziQCflOxjb7RLB9hFa2c1qdYcmkqTKOLstdwE3tMop3pgSAMbkOlm/CDfD19R/rikrcXEwtoAqqb8dgrUn1AtJ74gSsPb03w1MTIaQZjQ8Wzh78rOR4iTLqTsMw6EWRF7JbgzGYNZh6ghfmJMQNjdsf4ltCKMhY4RbeDv8E9AX8MqI+zhiMGehSjk+vaJgNWO9HzpP7TLQ11XqTf89o5BHgBtpfn1mgde0C5mrXDPGIWIpeQgvrWdlJCWLrS2t8iBG5RPWYb234XYkys1erbRTMEP6HqiOPVN1ZkTb2N9N0pTyFsqcLg3ydNfUeswvi3V3cSCAq3jf/bOFBwQPid9NVhFXdHtsjtwCQQZRWgn5q8XnB3Kk+t2OHZPRpwV7KIrNYpECZKqY20wTkPYQz469+rFQ0OORj6tKSSc1BsX6WA5INlRE1drNTu1CwTcRrf55O/ZmZZbFGhgqGMYE5XQ6mAo4VkBGddvc+wizYOez/ewJbW3hIGOgj0k7KDbVQ9DqSX9sInBn1RnZ37wQseVGmS8qm4iWBUMF+9j/PbIiFtU7W24oByXHkA7Ny3jnh3EDPSlJ76wDQXV1yrsfTXOAFRQK2Sy8wtVjdnlNmg21VwFSewq5nu3RMaZHqkkfLUIgJkb6eQ/PcwHj4Tjr+29FJzFEFar4P63jMxc0aRm+HNIhVPR7Cc19A+XjNun9bUv1l8YWZSqpf90nJFMFWzleXULF0qAKGT5Mw/HTcY+P6at19GRjlBq5TQxTERbF++gqObfSFUCvLW7s8vJndY1fKEsiMlCXtxttSqnRUuOGKPzLGKZE4qXaeLz9w3AXsi1veY1tMPB2BG9Mq94D0HZEWzhPLDLBxtFLmTqdQmHgQ2w+Sk6cIgHWBFtZznyj8FdQGzlvXJO159Q/ya4NIqegpw1IyL8swrUndCutL9xSUNY022lerNOlgtTLuc7chfZxktoa7Xotk8EjBWvIzz1j4AdVqiwuHQIAI8SrqM7qRScwNXCrqM/JI5BHdXqtbl1TEEbAatjr7VKg5sUK+fmKdDN3NjT6rY4cMgD35Rs4P/gSARYgKnivzILklnR7bzhbFZEEpvSrGA8pAvE2pCuInyg3NEbkG1keHVIRptXuT2kaQrJFk4Gp+T9NYnFSwRuInozGYSelGzn/3EOAc6PtLj18bPPgw4Ub6R8dU9EjFDr4L6hjEHPlKsjqWVIA8Cc9745uXfO1h6V6Pf5td2EH9K4Yvux2gSdViyjefbenQWNtiWj7vLLFJ/Q/+R8Nc/C2RF/4flyTcaIx7l1+vXRnITI5avmvHXPFQqHZqR8dl2QUxN5qXpyzoZ/qlMkbqlX3USUk/7gfnHMRhrEr6f48lhFndPro2+3ChcflSx2oa8RWVtZFzilffCMRM8GJ6UrMkgGyZD6IrmwikOfQK484C5UwFKc0u13Lb4OlJ1X7aE9YExCXYItpX72WkdY16Ysdz1ITwSZl28lfX4IBdjQb/Du+Q9QHtRoZ//zBwGOGyR9JjHh2pVOh70gPbcERJiDvu6vcJzXzNE/cur6G5YEyvA++Xk2jYRfVjyxbD7eDkiAaCM7ccsXnJCrsnmzTxiFj7SlsryzHgiZF+4gPnbPAkhEOvKos4xBi0P+NXq1UJ2HCTo6prs3HIfZB+lnfjFbBVuH6eO5J5gXDxFtJf0skF5ElcE+Z+0yXQDcEeqlfTlJUMlBKaH/Zl8RCsZ4IqfvXlzdygBmdr2h2hSYgjj09GNYxp+UqSf+swoAHpM+KzRk1gWGHJHq5r3x386d0K0gPKBNwluTK3Uu4xpGmQawvuV93V6SyJLupfi2iFWNEzgmqPMKRd6XbGk+ItvQH450L3Fl4h3QGhbuLn7wXpMSg6l06yLMlkmFpDQq9A6Choy3vbw49QsWigUhJf3mCIDbUWk3/bQLQ1nDayb/Mwucxdw3pDK9cc5AHpJ/4bv2XEVZECtlaLJORsjHrTZ+ZhFfAUlp6+y5ppoVHlRpp3kxyUEdgW2h/rNOwMxGeLAtvRDeRltTqjAoul0GS8F9YahmWM8MwSnkO7YLBJoQauVmPEKNUt4V6PY+dg/CGEYoZnjgQJRTgzol+eBfB59Q662h7hSHUp6UbOX8pA5HWoa8Y3vxX8ObV/+kuzOaRx2GsH2nqNqaAZfFPCG4tA9HjQLl5qjzC4Nf032177dPQc6JsH/kNbLNg99ErCf7ZI+GWRCpZPmhiEHf0C+3P7UMVoVO9H54+/fYhF8FrWJ98ovUWBAtJHi0DFcOA+uhuDWP2VRauy/sbnGaUU7QO/FuppzBTEW8paynXwpUGHl1+7fV3dSbeaTlPeYOhdmWvKZttIjAHUfsorpynQafVr1lfulW3UTBF6zh7jFJB9xVfiB8NVvQVlPrIy+2zgIKUKqn4K7VWUkflOn2P/fIwtzU7PR+8AyX2tDrJu0xTkbcA76+YHwUREYb0q9gLbfORQ2FKzA+oMsDm1frda3niABIk3X4NC0LCsVZV221vLaMRljQqnB9dcjQmBRoIjwiTIQdSPDsJbXwT4GOh70lPbBOxlnSbOYvZw2GmtR4d772jcOEyCSrd/R4GAcIwH9j6KPdF0uSPHIq9J4SzZwgbS5gDZzEjSV3sjIzTUXdF+7i7jBMAJ1RLvG9sA/AC1PppP231h2Anvkq5XmmDsCMEizi7bfIxUhS66HqNwxAXAEs43vuFd1BQoKnYv21nYfakb4gfnDYQBsTaeMvtIiDilcttTUrhxsJnlTrY/hlGpdZlCz0eTONRpqAq+M+9gsSXpVtOXTvVgXHjtNvtLi2DpSa0OhnO3IOhQgBPyG4sk9EHEYjMirjGYuSjoVosalnX5acgP/zPGOfkBVY4nBvsUwA350ibKuy997CXZdodDo2jdWcF+qhPuIYi53Wqnc5sA2WgE7ybfw4t5iC2dGoJP73SRRf0C4jKbbLQ00WbPJ4co/e11yyrnGucA5EX1XrZ3t2DVOO3r9grKRcwQ9CevZoN4GKl0n9PzZrpo2RyASosiuk2BDZQ7wz/iObE8wC7HSrPtDIEEGBvmGqIB7AC4E+tqzxXFQMlby3ryYbxg4B++Kx+sSOyZuCvXV4odiXT4assC0jDFPPgDk3P2da0RlEu603/JTVVo2UujFtO1zUGhEvoHo0joVIBKF1umMe1hyC4OxrftmLh5gSruT9vEzCmRQuIj32mRYKn27n+7AMBFyN8Swv8vePg5rEr6R7JJrRzFErpX6yjFEPlWjmKncNglWMNjy4vmbJhF2Fr6Q5pg6GGdE4Yzl0CkKd0Wlyf/DOX0WJMTKysjNeB14EObS19UlA2NErcZgKMI3I3TnFwInFnIDPKGu2+TXIFZjULSM898pEyFWqMLYzDsKbki4j//2AiRZBGm0kOrbMwN3U6/W/tsvEj8Q8sjx0m0IYVDiiYOjQHttb0kgeAvFcE4iCPaC5MAzGnUO6J/6yXwdfUf69Jq3UAEZbwKwnfrUOgA4RbSY9c06FSJctpGtziwWa0rTs5K4KyFXIku91v7QMBdySOyA89gzB2wQ9L3uxjIQezve9deVnnsLaxK3nOzdeAJ5SeGO8cNiDnFG7ZrmwCweBCqQ9OvrzzFWMnuxlPfKJVFjR+GZ6sMlGzlfuZr80S53HSSXh4b01jBSYVGtnLjXNg1oT6ySotsxEnlZp5DwlhZxFTSlv4jnmDsCMFO3meDUP0FgH6WN6co9A3sJoYr7ohNzFkoKuZfq3HhQS1q91v3NIwRzBquGvvk/XE5Ut5SCMbCOdypYrZnmliMea0v2guOBKBEmQamO/dk9BWYM+t6W8F8FDjtBsJ3l1TFSbF60zPPIOA52CK6G4ts7FG9X07/QtiouW1hZtp/1nzoZchG7k+jLMgdmHrCC68d1FnIzk+Kew8IvQnZHu5L6wHRWcEKlwevOJ0hqXKSS7pUgHx463vOk/tMnWHxDvZ33ynYZbUXhnePHJl53Rb2H8sc+Ngc/l5SG/sMrFzZR/5r3wjQALwGLjueIMhV4Uq2H+5pBfAU7oOqT4843VmJas5y20C4OdEvmi/yePQM8Xb2HupxSfgJFWKLC9tchA3NXrIL03m9BSE6jnL7AJRkpRaOKk6FDN2BlG6yX5pYjF31P9pj/gSkQcQKln/rUfAZhSr/k07NYBR5oAq+X+MR/BnBEvpnmyX82cEe5huzRJBAiC4KzkbEwLwkiTLqX5J82GW8d7JLunzUNZVu2gvjQdQp7JZPkmITLKAk2EpCZ8dZ4GWRY4Zb3yWIHaVq+3OiVMQ8GI9z+4fiXYhl8UvCI+tkiUXhJpN/p1SYbZg2/iPuCOX4SPtCByvnHPh1kVf+T9s8zA2VY/5LnxDIHLUWmgKyYSz8Lda2u2biaFEUyE/CM/8UgBCMF5Lb/0XQAfUq9i/SzQDxXRk+yjP+SJh9zW6yTs4BjD3ZVttmthns9e1Cj2MzxQnJ3Y1ernfzVNV0+GrWd7cgsL2dQvLfwj2ZLdg/qrtH8FQEccka9nPXVDxNqQpiIo5t9Ay8Y79ahniAYclvV56C2Nj4yZhro1P2SYkw0He6A4twjEnxftoH56DkWWTrS+Zr0yykWUVal0qXpBVozTaKC+tY2CXxYqL3lwQcMHzfV+efv6yMKZn+0jLCCDSwgA6Cc5cc4CnVPsIzUzi5fHiDWh57LwyoGX1Ss0KLtDEAjTbaN58Q3HGJTrde4mF56Fz/m5tnr1SIXc0vwwrTZJQZpHerA680yK2lHtpbzuV0yTQZ4iMC0kDUDeWGtlPLNNQR4SbCR19BvRitnkdS1nB0nNigX4Jvh0AMKcFu3henGLg1/dq2G4I9mS1xMrvOBvlYISnpMvNLzyCsXaliwgKHSKwdpTbab4dgsB3Ea1+GV9yolD2teu5P0nz0eNliigujbIwx8TfbBvsU8CX862viYy84JB3lBuZ69iHo+eEup27/PNkhpXaGQqd0jCgY23rfz488qWHdAtY3rmDcdbVOs3+fEPBtmDbmF8NQ/eFMxw8SE8sUwBjoQqpzs3z1MW0C7j+eIPRtgWbrV69QYMVx1raeL49smJHVeoZf4k3ZDSVahirKeIAV1WvWW87tWMB5QCqyD65JgRD9ArZD3329BS06nyPXROQhlULHW1qdYciR6SaeL4dMjX3NWstH4ySRfZE2hkvHffAh5Tvrllr5TRB5zR7GAttI+FjhYtJvygSsOZwitleDZaQJjQ5ix3PUhPBJmXbyV9fggF2NBv8O75D1Ae1Ghn//MHAY4bJH0mMeHalc6HvSA9twREmIO+7q9wnNdM0T9yquZYB5HZp3ntL+Zblp2B+XS4ohhUyADpc6zjzhOLA/wy/GTbzsDYITGt7eAPQpmXL6c+cI4A28D5cTDzioRfxysmefMU31QI6yv2/DdMRliW7uW8ZE8AHJMo5GoyjwIPEi5g+i7E2QYBBrq1KuAdkkpAuzHpoBhAHFC4pz20W0PaFin2pimXXVheBuhmf7aI19hTKSQ5cYpCyZAqZ3/g34UOVn45ZylRQcPUkb6yLTZMQZ9RKeF5NZlFmdarZvjkXlCIBaU45m5DS4IIAKJ1PmPZVVmAf/D3JNkB3BOuIzyyCELdTiRqtXr2DcDOFm4n+jBeAJ5TbXB/sA2DWwUqJDswycUVj3f9evuwmIRYRakl/fKM10sQK+bptYgH2ANqIHwgihzED/FgIP1xXgRd16xneyWJQltTf+R6skqVH1Vqp7n3hZmAHnmt9f5miEZZU2xnd/VblsjW6mBpY5sTzALpYv0n1djVR5x+YaoinsALwr6q72OJBlvSqOG/8AkE2cX+NjG4gYkNioC9Mimh2dfe0v2heTEYRxpV6aK8d9wSXRMvraSpBcXA2MCsYa22SxSa1O/mKHVMEZ2QLvU49UuHXYa2vqesmpoBi5D8IX/yiAbc3iow7udIg1rE+XbvoV3EnM4+vSEhpAAQHwD4N3vgm1UPQ6l0KmLMlgsFpDQq9A6Choy3vbw49QsWigUip720TNRakitk+PGaBd6Db6G4cp6dRIi05fK8802F2VEs4u0ljACZQGrieXNKhxoTumB6t9PMx02r6/b45gxH2Jcvp24kzFNeh21jf3MNwhVTffYuL9dZBJWXLKH74gmFW1Bt5i8nHVDMwSygfD9KQ8rD5nYn+MEOnQ6CuDUsN9gSz9I5sSu/G1dY1q4kvXDPR18TbS0yfJ5Cwh0RqHS4t8zFjhetJ6h1TcHdgiqnOicPQJtGtXygrM3ahNjXPKX/sYmEH9fq8H10GYGZx6jhOjBdQd7NduwmNDCPhA2EKuts5A7BXd+pIDsySxKJBafmfrFLRQSf5D14enaNwt3FqSX95g9FHhVrZqm1SkNNEOznfzBP3JTMcPEhfXBPVJ3XrvS7N40TGBNvpTviCkVfhy6kOzOGDM5I+SknvTdIFZiWrOb/tQoQWAftof6zTsDMgv5wPu1UHUHUE+/oevUdEpESfqV4soHFHFFtoHx2m9GK3GH2NrxQnJleVSs2qiUFBpmXbWFoIEjGmVDvY3xjT1JYkOo+Jq+UEQJdFe2hvPUfxNrFrCC8tY6FGdM/oPl2SdVYxrb8pO/LSQeIlCzkrDPOxt9VKjB6MtmF3gS9IzyzXUMdTTc9I6EyTMHe1mzlL/FMBdlDKmA+4YjBm1DqI7s0WxYCw6ctfT41C0eMAyLhLDLPh57UuPFpMM8XnpEu4Hhgi5+FnDEkZrrzjEXZNJfa+uWIwliTq2C68Y5VH1duobnyRZyHnelpprw1XIZfh+ml7bFJAQhVKOb4NE4CXlbN2IDpRN+AklIvpC6nnQCcEesk+KOezpEfeCMr4FgDDkG4NbUtwEiKXoL99q+lDROJxWmwbuDbV1vEv/T5J1vS0h/h7rRvFIFDjkY+qb+1X8ReVq9zPbALEZjRq2D6M4sESJT2LOWuDE4W3FdsZn+2yFWNnelj+WfKRd8HqOF/d11A3QlxPWFwc57C2we9pHx1ngBeU21wfbSYgx3UO2S7M02VFR/kvbg7t4mWihN8png1ztTNhD006TQJwtgSK/Lr/kBTVE0htHH65JhUEttgo/lmipOckmwkfGKZFZ5VKzV6d9Pex87oK+JYDjLBTBRp5X01D5BaEzmluDbdAF9XLuG6K/RkO5XCrSV9pIiFXNXqJ7+wiRDMwSmge3XIgpsR7vYzKdCYmEmGbCX58I1DDACjarXgyVOMA+4zqGPcEt8Eu67g+AGRjdGDoOptNRuRzVG4dmjjX0CMx3zhL2LayguYZT3wO9pOks6Gv7U+Y9mVWYB+cPc4htOKlKxjPiLb0BOPtawlsjLKQ84RbeDv8I5BWJJpcHwyGIccRSs3OfALxgTIZ63wuPVJlh9Q6Tf5dA5AmkBtZrqxzgWe0O5yeHKO2JTOcTKyLeAORZyVbvQos1zCnNOssS4mWtYL06mgPbfRTFKDJ+R2eaJZ1tgD+vay50XQ2UP/s/4jmxPMAu80q77QyBCBneGv+XPegs9QbCZ5t9jWz1Htsjw3SoUfRW2kpenEGNhZl6ykP3YNV9hXbiV/4EoC3UCq5/4wS9Jd0O5/dOkWEQec0f4nP/XNwY4WriC5INzRHBHq4Doz2tPWWHtsZTnfGcLMgDw2rLbY047QfzTo5NkCzgK+Z2smHdOOD+DpNrUmm5ANBCywaqfKEYnDu3D+5d3RW4E9d7U6B9WVD/V9uCogWArfVu1i/rROBYsUaic7ccsXmFd8Mnw1D9kCnDDjYf+jHg0f1670vfDJUx2Sb6SosA/BH1Zp4aizlkzBD+lvtv23T4TYFe9lvOROwlkUeaH/tsmFH5GsZu6vlJjV0NFtYe42jkdehz6i8yAYwN+RamP7Ns4Em0X+KHUtwEiKXoL9tq+lDROJxWmwbWDbV1iE/3T5JxsSzkAs6bA/UdUWzkO+pumg3ICKAXzwKPIb1UvWO7Cr5BrHDIJm+PA72ZmWWYK59vgj2RaOhOo07SSNlIwHPjP+JlsT2pnh7Lbhs5rVzVC5si9nnoSIBzska+fYEQ8Xf3LpMVzSlQOnLX0+NQvEWFTo92o43QVPBPsj7STaiM4D7iM99AzcxUe1paY+tYxBHMS5dDX2DRMYkCtgqLBMFR5VKzV9d9acB86oeqZ7cByAn9TttjM0CgIZB+yjajNMQN4Cb2H6PZHdRtBWrON9td2BHASrJ70jC8IeE62yPLdIxkpVLbahbpIOSReU6fY/NMoCzJXuJSswDIUY0bolvHffA96UPr3075CCQh+UPiG+ZAtG3ZR8Y31gTEPZUCq2K3dJxEiSd720LAlPB4iTLqT/Z86HWQRuITt2jYKZ1Cxw7z6OkJ7IpOgxp6ea0J5Er2V68Y0EzFOrojzwyZEPlWjmKn9JxcFPtHl72g72wsyRLWc/coyGGJG4Y3nzC9eYEW5yfnDL3gXIs7IyvrMPFJiWLrS9NckAmVTpsbxzTAALUihkKLZV38cd7Cl28rdPwV9XqCTupEtD2UfsortniYIf0anhvO4VDAWSlmsh+rXMl4/ZrCT6Iw2BHFS4ofwlCEVYlDijp6yRDdiZUnilf3ENV9mULefrMcuCnQCoJHh3y9HNWe79ZvwQw0HfgKsmvfEfxtsFqGF4so6AiJdrtit1T1VdVvFs4elLT4PZ1bykv/IPFh3QuyA758nDmlMuc39xyYVfyTW9NfNxHsEd0ek0OzXOxl/SLLNv9EqAX1c7ZX6lSoVAXPJ+PGqyCEXYFPwnrLQIx9oU6SbpssmXnUNtJz7xihzF3DAjZ7zgjYddF+7i7jfP0x1SbrG4N03GGlVp5KsmnthUAWxrp/t2zlWeFqzivKRKRdkTb/C59AxTXNP9ZbysxMjRhEKupG403aSn66sn//Lo+GCCOKg+5Q6HXoVtpKfoURuJHNasJzhljEIc0H2kOLFYQhvRq3e9do9AnAO+vedtBcMDztKuYG22DoefBalhOSBNAN7W/6H5NIqECILj6rF+WQEFGBXto+w1zMcNlC/iuTbZgphU/SL89t1Azo4xv2Vwdh1Qllc9pHz0yobMUSgkr/EJw1wFKyS+sInCBM3kODs79ViC31btZ393C9Rb06smvWMaDB7Qq7J5scuNhwlxZfK9MQ+UndE/4bv2XEFbwGrjueIMxt/UqCb5ZYWZx93t6+eos86GTBIvY361WJBVlaqgP3MdA59RLDOur9dMB9NWfuR9NsmAHpAq9ix+CkEP0euiezZbRpgR6/ahLJecCRrT+KW+9g1UzJMudH/wDhfckqpirTEKEl9Q762krxbRA10TL3S4NUtCzhBtIDtj30bLlP8nemec1dEDpS/0qMtPhdnGujU2N4hWGJZqcHR3ioDYU30jLzKPQNqM9+v1YiINQtrRufDrYQZBHRN49u90isNbEfv0KvWLhsfPuD29v7yJlooFLPSo4t0XS5Et5bixyYdcX29m+HrPjRJctLJ26KAdFB/Xa+T+8IBDXNVloKgknwZIAz7166YV3ATMrS+muDUNzd8S5GU99ghMWBNsqvszXZXR3T5wPu1UHUHUEu5jv3zOgRaRLGS9MIiBE9HsJzX0D5eM26f1tSyU3Rhek+jmv7TERNmcbuB7cI1L2dQvLfw3n5TTn/2tJ+5XAEGckq3nfKSZVBwX7aEo419D29Yv5f5nnNXb1/S+oW6ZmZZYUu0sOXRMQx/XqLDu50BNCoS9o7vzwYXeDXS5JLDxSkbUVb0yr31Dlheb+zRrIRuSn1Hq6/81yEbAjbX+Pbz7ycAZhTq3d7dMRBgDeGN48U9EnVZs5vsjnp3HTSXh4X11ioTdUSqk/SWIwlwVLaU58U7GnlP6Yfn3VdhFD6qrdvhwTATYky3m+PDJRV4HyRiG549A39FoIbzuFQwB1ZDrYP7y3YRcVb4lfjaKA0/SquK+8Y5FWxG4pWUv1lwZX5SrZbhlrL/gRi3g+mBNBFiR7qN4MIzDTVDtPLTvVYKC3xHvNC6kjMbc1O9henOMAJQTb+H4tJrTyBy3/SY7WQjDyJRodbjyDsMdVmphaHQKEJuUabN/cU5Qit6gaDDhMkuEWxdu5XtwXRWcEKlwfDILhE+QKWO7NBiFRBzxP/h55sqGWRT8Jn9zTgVLFWpmqbAJwY6D/DL/M8qdxAk5YGL6M02UCwSkpf83yQBOwGsiaLOPwYtVb3V6ttFMwUnt6+PotlyAXlbvY+20CIFIV7mj+nMJgR9TrDMuoJbdQVBCrKRuNM6A3ASudb2zTUEP0e2yP+ULhBgW6uZ2PEcNWF8Uqad/NU1OGBXo4H/g3skfQC7keHfPwxcRvis0bRYB0cpE/retMA2HFFSos67+n0CMBnzhL2Na1kgXoSi3ad0f1lfFPCT6M8+GXhQuIju0WRYKn/0iv3dMEJoM9L0hITLNRs4ermd+sU5BHUMtYD4hjUBalykkqnBNRVWPtXj9u/IblhlXr+a5N0kUWVV4Z3jzicQc178nfqMekIbNZeLhP6COQY2RLeXuOYwAGBIrMb1yS1Ub1O8kurOFmcfd6eljuzMcgJxXb6d9d0jFWlM6MD1ki9Pb0agkPmzenRVHgiyjOzXJAZ2V6/M4ckzEnBI79iplmFeeVyss5KgEi1fKFLyz7/GYE0wFPSYvJZsDzYU6qO4jzkRZU67+JKkXgsEORj6veTcPlJrV6ifodU3B3YIv9Tq3T0QIlnX/Z64MGoXbVe51vHIMwE6Ea2P5Z8yCmlK9Jn0zHUAdS6T5JiE2SwLbFG+0PbGeBl3SuGI7IYtBj5ApZmpwSoTBDeQ5Of43icWPhalkfbdJFHuoV27484hGXxZrwsVP3Q0DnzMxpn01yoRc3m70KKUOAJ1RK2Q680pTn1Zu4bt1BsjRnXo6Ivr1hsSYx3oo7TYfFcsT/baquN4T3lRpY77uFJkHktE+di6/DkScFah1vDYYRV3Q+K4/9gsFXoVqpuS81JyYWQbtpf+0nALelmi0eXVYQhnUeiM8cw4AHtF+uKbtVpKSGYOo9Dl3yoAe1OYiKObfQJtS/PEtJ5lV3JT2NqUpGZwICBc4s+9z2JLNB3uhbGGaxI5D/awsIswGmo60v6W0MM0DDoI9KTo3XgBeFqkkr/UJwl6FKye5sA2WgI71bfU69cjEWEWv5GyzD4UZVPhj+fFLQ06D6HF7oApeQYi1IGj/4BiUHJfvN+qhHNAI1G2iMvMLVY3Z+uRsIgbY0Bi5pfXoN0qBnxevJni2CMPIwXktuDbdB1wSLaHurdddFdQQr7C7Ns7FT9TqpOxwy9BeUmwyPvCKA5wV62ej/8QcXZlVuKM+tNwGXtKpYWsxSAGKAC10u+PLwZgULnzurQVXkh/Tbvfp4Z9XjpGuILIxSxEOHP8kLyKZAUzC5TO3PUhMgtuWbyX5NY9FjQL7rXp2mYVbVK3gvHMdQF7JNewhMXTKEJsWreEv9cuE2NV4ZH+wSdIbUCsjv3GYhYfONW38OLaNlYwS/yEsMs5BH5CpLbigHJcfUOojOfUM3MEaseBmOjNNl8mBP3eusY4AkhFrMS483wdPQjkhbKDFE5cdaGyi+7ZPBdkVr2WtItuO2Bbr4eo0jsCd0yxwvy5QTADTE/7gPfKdhFxVviY9NokEz9ArZ3w0G0VfRvgh9qoEmRrf0mhndvSckUwUbiF6dM3FmNV8o7x3y8Gew/qo9H8FRQDdWu8gbSKBFBxBuTB8ZFrRF8E/JH1zCUUbFvC+p+5ZnBZS0zygv/TNlhbQ7/B1dcvEGNboJnwzHUVcjPB9duEyzUGOFOi0OjaOQIxWKiM+ohgFTJP74/mwDAZExrUtb6o3y0bPwbk3b6aJhhiaKWMpJgTXHAd6MTlkGw0X3LT1N620mtCNBz9lqiCfBwyFf3KoMxuQCBM/cOglhR3QGPpus2wmg9aMlqqiPrQIgB1VqmMqoR2OXRM9YX7olYwFlAKr4r9kgYRc1OxhbHbMw5rQ+KM8cMjXG9ctJ/WoFh+dn5I4oz61yRfZV2klKzPLgtuS6aZtNkzSXFN+uGapF9EA28M+o/LnH0Ra1CDieDSMAggEvyz4sosB2wWlvGVtCU/CGcYopP/zz4d9LFVkqHSKRRtU7GD6Np1A2gzk+Ofy901Qmxd9p/r2j0EYgyglb/OLQV7GO2d59FiFBkx3/P9qto2WGZetd/+2SMfaFO43+7DLF51XreM8YItfhYk34GYu9YwE2IQqJPrljAAbU6og+aIMQYtS6ib9t9SPVJ75rqJ7dc0VCpkqdrl2SMWch38wO/fIAhvCbyMurlHeBJWCquO+dEzAz9AvZf1jCAPZga2ifmUORRoQeKdmbZDN2ZzGe7a4NklC3dL9MvX+hpdYhD50+SdbUs5ALOmxP1HVFg5DvqbpoZyAigO87HcjQQ9IEzuwKDMe0MgFpT3wONpOkgyGv7U9I9mVWYC+MOtnSJSPBOk2aqLeUB+Zoe9h5KYeT80afSUrYN1BiEZ47zC+25KclGsmKuPYC4eNpDn5e3eYhN8WaeMss8+FH5E4Yvux2gdeEKogfDRemEWItLKyt3LNhY2X6qGuME5DXUBqIfxiCwRbFigm+WaQnsVOuS+k+fKN1owXryctsYkAHUfr5ao1jUJPEuwh/T2Q2UDBF6zh+rXdgRwEruZ5MI1Tz1b7pO8xyUTfkbgwNSnWHIkaU6xjP3bNQ3wuE+CrNEgGGMCu5b72i9JYUq/toO8VgcPOQ76gPnFKxdrFOu32vp9AjIR84S9j2tZIF6Gqt2ndXtZLhq2xKKSIkgjE+DD6I9zT3gO4M/B9AhOODrW8ZOGkHkjOFW3hPqSLBd6SbLB/oYsHXNWqI6nlRESGSSQ4OzlmyUdZkXwi/2YJRRpAbaX49AtXn1Z/J700XpiEjvSisS533QJNEO3ne/Fc1YjSKvG69t+G2McvJvu30VgUCSrp57g1zYPMFm7lvLCbBVpWuaA58Z0DHJN9ZHtv0dzH0FZ+4vskjkWeRD01PXFMgJwUKea55Z3CHtAp9bUoV9icG9I4MLJ7Qtddgrk3PyRdF0qAKzPooAsWCQA9rSa4ABJGisU+t602W9GNUbh1aP8AjsuCrKR7NhrTyBj2ebQtCUkW3Fdt9bk1zMMNli4weneNhJtUKfDvOc6FTow2v6ThMUuFjhFvpXr2j0EMU2vmP3JJhE+V6WT+tBiEwJ9krum698mHXYU6oSw3iQeYQP7zrOOagx7WKiM5oBgTSgLlY3aro8oQi4Sgq/FyywxLQO9h+HDOQZiSaeRoIBtMRRm9ueLsopwWjJb4sG7wX1TIxPki7iKeR0sGvfOuL8DJVpUGuPAtJAyQS8fqMegjm1Dexbwxe6FfV4lF6vKwP5AJzAoF+CRooB9DyIB9N2uxXFMK1L7ybaBfg0nE/fmwuQVSEh/EOnf5oFuUEUa85zzzjIPcU2t1rfnaxEyCJvjwO5mZllmCODb4I9hWksd7pTq+CISehzuz8vBMBB/dtKwm83cMgx/EqaV7cE3GPOsWJK/xS4Halyoj6nCJwgTf5D26u6bIwwyQbie5pgiGGFE7d/v0WgOcV+vhvvDNjYXMcOFyvLEeAF5XbqQ99IoTGJAscb2zTIYLUuhmqLNV2BQPqrqj+rdP1gwapnY0fUcMyFMp5v7niAFfV31hvuiUjAUS0a3h/vGMxQ/VLeEscMvBD9Wt5ru2z4ZKVi3iYLzXnhwKlmn2OfFNRsyUbjR7YE2Hn8CvJb12XwNekeptp2/Q0QMclb4hf/EN1JxQvHEwNMrD2FEu9S4lHhcKlifut73DT5bY1ShmbDMMwFlEbiJ4MtqQmpH9In5zzQXdiKfsJjKxiJCbFqz0PvTLBcxQqSE+8MmSHhbv9zs1CESViPF5fTlyCdYf1ep3/DddgR/RKXfruM6Cn1OsIy1kG8+QXmeysragjQTY167gOGWPwlkRazG9sd+H2NTvtX20ldnUD6w6pPjy3IPf0qg2OXeLwpyEear/J49HjxBtJD+9kd/V1dPvsLv2i9Qdkb4mPTJJRI/Uq3I9doiCylUoJWDpxBjbG8btpn80T9RMmy+lKzjMxZhQ6yX8d98AXxPqfOfthcNGTtMt4a20zAEfUS0iK2BPQNhSauH6JwcPiJ98sOi9zQ4FHZdsYLjnz4RYFiihqHPIw14UrHBvMsgFjoi2/XXycs1QnFc9pj2wXgFeUWzleyGLwlnFK+Zp5UWEhNzwPb078kxWHZZ8JH9zHYCbVjhiO7DPF53WK+d+s8/ZABwwIGY/oIsHXpU/4Xw0z9MdUm6xvbJOQctS6yH55pFdgc55KOVrpghGTBeoZO2xSQAdR+gi/rNIEM+BfeG/7RBeRJCZLqQ6tMiGWlX+syz+CkEP0GjnPuULAgpQaqf1oNRe2VjSOKP88VwD2dM9oXkxDMaJlan3vfCKQdhAq73kbxSBwZ0VrCBuJAWBjhEtI3l0n8DdE2sjfnUIBtlGtP/g7JkPhNjTPKR/9ohWGZQv5Wh3jVCf1u4gbCJNAx+dtrk19fPNQZrEqKY+pI2A3xOpJO/zyxEPlWjmKn9LRcTJNHl4KrLNwxhFqSX95gmHW1CpN/nzCxeYEW5yeHLN3NTP9nEmfTPPRB5VKYQGC8iTHFAuIOi3TAQaE7pFwImenIDI+S5nufWsPaNEfKs/tRsFWBY5orpzXQDcwm7g/ezE3kZBEOvzrjTOBQ/RrCX5YwoEj9SsJ37mG0dZ1Hik4LzVH5gKlWtjLLeNRNiFval5MRhO2NDphwUNC9JYku889OzVgpKeE2tnOKQLB17XaLCoek6Rmtb/pjo3Tsba1TRs4S/IWoPY1a1mbDZPQo2RaSE6M1mEH1crc3rzDEGczjUvNfFxD9CcUb2h/7BeAJ+DKOEv8diG2tGvY7gxidUVgfY8vbvmysLMle+kObQMwMsRqCL44IpCjRZtIy1wDt1GHDSip7pwzYRcxCwlLjXcQ9tSLGP4YR+FWNY6Zrs3xZ6Hnewop6iyj0UeVG12OTeIwwhUKDC/NYxTX9GoJDu+BNeGEZFv5u4xTcDP1OrnfTIb0FLTqea+5QkDylU4piZqxBjaypItZHm1Thfe0z2nurHbV9pTOiK/Mh8HX1LqPLTo1QWD35M9tLC2DpSfESwivWBLAd7W/6A5d09VXZS07OctjEkH3BB8pL13Dscc0LsluneMkJhSqfN/9wmFnU71uKEhMspBzhBvp/o3HRWYkPhlffPMUhxWqjc4MZiHBkhkNrt+chiKHdavJDl2i9ReE7hjOPWPBJxAfyI+8Z6ZRs1l4eL9YI8HTZZq9Lx2HENIUW+n6yIEhtiV+mU9ppBexEj5Kvb7N0lVmNGoYzz3GwSaVCxkajOMQJsRbDC9bgTeQNXCr2L6sEiUHtTodqxziQHcFSnyP/aNB5mUbvanrJDN2JlTqycssI4GjJMvpj+xWEMZVCtm/qDfhQ5Wfj/l/INRiwuAPTQ4tkrHn0U687I1X8VdkGymK3UKBEiU8Lg0LkxPhZnX/DastE7C2IA/9O3/jQHaRzuz+zbOhR/ONL+lMGId0B7XreZ8uI5BGVlpcOlhCFFLg3v0KvQNBMSNt704draMAxbUvLFsN17Qj8D7d3vzzgfd1mMiOfWE3JRapWJx6qSel40UbyR/cYlDWNNuqfu3B0YbFWkpePIQloUJObwoN+UcBdzXLeI4tAuDWR+qpbNyD0JeUe2h8q3QWQ+QFn52MPvelJ+UbuT4dggA3NDg4Tq/SAMaFa2qpehRF5geRn4o8+achN7U7Od5ckuEGIA8tz5yDgAYE/4utG5WhQLeFb6yLTYNhVwFP3O4tI5IHdGvYDk0ydXOBjmwdL7ZikIZGunlPPeJh1xXr6YyNtkWCpuhsPM+nhSK3SfspTXzAgXelG3hPrVNwRoeKSZ64R4Sl1bo5rg0jcIFyfZ+Oqq1iMWc1G1kvfWIlF8U6Cc8ssrG2cNvZvwgj9lBzHViIPoyj0WNlGxlrjXIRxtSLqCoIR8GGRXrJnr0ll8FAWhq4jt1nBMMnK3nP/EIVshVrLC5tsxCW8JtML2uVJ0V1BF+4D9kiUEcEKok/WMLhM/QK2a+ds5CGxb7tqXvVQ3cGJe4pv9xDRfZVml0fzULRNjRuiY+9guSWFLt/OA8F4KSlRBrJ301S1cOhrzhezRPgV2eruV/tMnVzgY/vqXv35qD3VdvoD1nzEXd0W/wfbaKBYoXLWO94k8DG45k/HXxsswB3Bdo4P6ki0YZk2yifrCbkhpXbmUqdRiCB8x0vjqqs8tWGFXqd/m0DcFLFWpmv+CPxtmSPyK+cc7eF1ym8aP7cs8F3hTurXq2SQccgPlvfmKLRt4TqqQy94UKVIzq6nWs4FwWjJPu5bf1T9DO2TkhrmHeR0sHPfOuLICKVpUGunAtJAyQSYfqMaljhxNPUO6mPLVIx19XK2U1OkSUnJvSbvY4N8yHX1W9pLtzCRfaVe83vvDOUlmR7n5nbQXBQxvR6rS4tg6UnxZvp6h1j4VIlu2gfmSawguQZTgn6I2KR5LXPDMstY8DHNDuojkyHwSbUyngvKEZVU4epHgnsrjPxE6CI3S9oJvW2Ec8MPCimANZkShnefUNhMZPZKtpsXJLhkyRbGG4ZgiGW1V4Yvux2gNY0Soiv2CM2VTP9nEnvPHeBZ5X63euNc/CCFVt4f2iC0caByhlOaaQnwcM+S+k+fVfFRtE6na5d45E2Jaj4aqhHYJc0r40qP0HzIHTUSShuuQbCs9VujPvNxxWT177sr7zD0QaFujjp+8XjU+KHari+GWHB5+VK/R/NQ1X2cCq4vn2T0bcQKu94GkFw0EO0q9gLbAMBFzU6XM7s9/EmpN/rni0i0UexSW0Yn3LT4IIkq7lPLQPFh/ReyJ4NtmAG1bus3owScNbzHbsIPM2D4HOF+/nurGPQUxTbXBqJdiDHtTv5nsxmxaPyeQ/+XumywXZhax3//ZJBosTq/f79ZmXGkBp8vmzS9kEDX+gMihgDwddR3twrqacxxoT5aC8YpkLy9Y+8WvygYnUgro6J76yD4Xfl6mkfnfblsjcanC/98gCG4JtIz+9l1/V0xPupa0kjcccxK2n/bENU8/cqqNvsQoEilRsJ+B81E3YmZattj+3z4aMlmi0b2VYRtjRbqb8d5yS2gOobSAv0IWCX5rvNCskjYcbFOjmujEKFxyTayH4tJkRTEYmrGAvioDH3Ea6K2y1mJLO0H81qPiakBtRqSB/cc0FnM53bLNhucpQkpHspTw0TNWekKuluyGNQB/QO2dqdMuGwJz3P7q75svHXNYo9Gy9jkTY0W43+7DLF5kX7ma5sc+Ngc40sSI7tYsHXge/Y/FmnMPckeNg+PbMRovBuul8NVCdhMj6OqZ59szA2Na8oz+1GwRc1aolu3MdBp9WvWR/6ITZQcEXrTC+dwlB3pA+IL+jDUJegamh/HGbR1nUeKUmacQY2sqT6qdst41HmYU9pDixWEQaEfojePEKAp9Aq35hrxTRBpuVvib4pAtG39epcKjjX0HYUu7hPnZLTZxXJSpq6xmKQhkfqeY88s7F3gT9sPF+mROKkyxjO/GO0AgdPf1g8HJL044ULOT/scrEzFYqYS/1icGPlelnfvBYgkePMfy4KraYht9WrTf/tc3FSxVqZ7ygjsfeUj8h/zFMmJfcNaKjrvMNxB5VKbS+9k8HGBTuoKiwSpUelW9naLOXnZQJa2ome3WfFRtYv7a5sMjDmcd/LnznCcFc16mwKD0R3gSBFiygPrdOFB2QfiG48UvFXpC4ontlDkUbBWmlZmhEGRsf0+x2r6UNBZhW7mH6dM4XTxWuovxgX4beleu84DyDT8xQAC8w6+dL0IqFP3O5ZBmS3IY6tahni1EOxfGo8X1aGgSMg//hqCOcCVLbODD7donBioE9rn0zHUQczTR/5mE2TobaxKimP7GeAV+QaSV988sDz5crIz50CwfEn2Q0e3k32IXZ0LwiPrZIlFhQKqa9YI8FnENrJv8zC5zAXDHloP11nZQaxyk0OvePhtyA+XE7cY7VGFTqJGi3VlnUDbkuJLg2j0YMF68nLbGLRIhUamWqMk1HnRMscC29EF/AlBPqMCi6Q0rPVboz7zccVk9e5/Exe9vGDsF74rG5xI7JmML8dXihmddTxSN0+iQeFJ2Ev3cyfABRTdOv/eX8g1GKztQsZD03zFSbF6wmKHCMAtnW/6R7M4lDCJX3/SYo2Q5D2tUvtbz0D8dNkW+lOSRZiRnUriC64k6DH923/+WwIo6DnQSopj6ki8XaAy1ie3JNw92Gu/Qq9QmHhM3kq3/qN0wF38U6s6nlHQDY1S1mvWAciVPdv6Np5J3ZkNnlbnGwIA8Qy8dr8KtlAwxXFyiu66KPBVuV66H7c9Yd1Jtn+ifsot/BiMK8NS01X5RLE/216qSdgkuGfiSquERPFVAG+LP6IJhUjMQvMeogTFRLATuyvqGeFF5BfHY2vFZJzYnS/LAsJpyFiIK+4G8lWNTJEb4ybndbFw3Dvjyw+kaFFoiAPTQ/4BoX2gG6c6tgztXNAWuxbmeFFkgSsT8nb43LwggAonU9I9gVWYA9MPck2QGbVymhPnPGwNoJNLkntLPeVg6Zr6Vv8IqH39YpJPshiMaexSvk+XBJx5WJ9+38OLeYg9zRbia4JgyHmNTstOmwyYaNFm0jOyCKmQaPsPEnfPHNlJiWLrS/Nk+HiFSt5P223BUXlPpgerfFmEZNaallaLcPRNjH7yX4pE/AHgfsorpynQMPEW6g/72W3EEBEi+h/aSIRFsWr2Sv4wIFT9Vo5HtlDkUaEHiiZm+VXVrbkLilffXPgsyTLnR+8AyFyZLvNC04jJJIwKU+YW1WgYPaQKsmvOQPRNzU6OfYyHGRmFHv4D+nD4QbE6W+p6jK2oMY0u6k+KfYVh3RezQuYVzUCQetYP4iSEKf3bB+ZXGxTVCe1O7lb/dLQIxTeGS+sUtBnoUoZ390DBUVhKQ+u3kzjYdMle2i/fKdgVkQLXf0Mc7CnXPXHDmgil1EiLRxJ3+zCxSf16rnbjCOQkhU76P7oR+FWNY6Ybq3xZjBTuor5+izDoTMFy9ivKdbABvW+aH/tsmFGhBvIz99kBkGFRavoa0kjMIflGsmuiMIBI/T7bI7dwiCWVR7Nqiu1VuJH1erIyyxD8KfFz2kOLFYQxyQ7qK8cl8HX1H+uGSo18BGGgCuZX32TFSek/xhODPO0oiSbKYrdkxFmdKwrOEvyFqFGxdodbk1zcBNlejk+bQMkwod7rN6MEwQnc5wf6eys17FnBX9pPw0ywFMVukk/qGJhpnGO2d59FiDh42ybfs699iDHpTuY2yyj8Tbk6v3+nMZF5nQvyd/ccjNgQ12ZDK8801FzgQkpvrxXEgYE2zn2AoxwctSKiH9ppechR3p6WW55gmHmJQp5/+kSUVIUypwv/bOAE8Xb2D7vZAeBIES6+HuNsiXj9msJOxwy0FP1anhr7XJR17QeKSl7cQY2xvG7aK58I4X3tW9pj4gSATagKpkvvDO0U1TbTz07ZbBR47TrGc85A+BjgH5czlxDgUZ02t2K3ePAEiVNnxn7M9ahNjXPKX49Q3HDZFo8Hy2iNCYUr0nvXHNgc6GdDkmMbPKUw6T/qLvds8VCsOh9e9imAcd0ChmauPYC4eNpDk6+nQYgx6V6Tf/t0wBSxVqZb01jFTe0O5yeHLN3MAcpvGhPLRLEMlAumz6tMwTjsDuYn3xjoVeVWmm+PWFD9SNKirku/oMwRkdrbarJMvTDAL5M6q2yIEeEy7gf+GUmIDbU752LrXe0AmEPTU+MExAHxSkonswAQYKw/gl9viAzUoKFqhm/fGJB5wVLOw4NUCE2dLpa713yggcVH4rKiNG0YLeEG9guLRPR59d72YxNc2AmdGvZHd3TsBS17FscqMGWZZY1uxk+DLMxp6VI2N9fYrEmldoL392yErfiWRqqz5hnkOcVmznPbaNxl1DvvD988lADwY75XkxSMZAnGKtenv3ysNfxT83fHLMDd5T6KL780mXC4PmKy3jnh1ADbkkYj4wywXcV+ti9HSc1YjZZrIw+1zRD8e5dfhyVBABTWnq4/n3z0EaWu3gOKTdkNRULKH5so9DHBFrML7skV1BVdP+4fu1zgEbBK5hPSMIA9+SruS+9BtCGYVoJ+Cp1VlJH9Vpp3gxSQefFz2kP/SLhxvQ7yb8I09CmFLrP+HuVIXSDcAtJv91TMbcFm+iNPEPhVtRvzOr/QgEmoAlvqE9ywrCCJQs4bg2jwdchGjj6HaMAd6R/Sa89s+C3Qxk/WBwcQyDH8SpZnx0T1WJAyOguvJIA1sGu/Qq9wvChcwxMXh68gtFjAM8rL33D8EYRvhke/MLQpxSLLJ4cozeBQjl4WY/oI/HXhV89L52DVMdUm6j/CIMQNjWbuGottEdlAksKOX7pglF3lLu5bxkTgOIVejg/qQdkE+TKOL/rNdcxJjWLSX6MF0SkRJ+oX+2TMCem+myqSWKRNqGPPJ1P8SZ21kcqaLsIwLXXYJ5dz8kHBdKgCsz6eALFglAPa0l+EESRorFfretNRuQTVG4dijjX0CMxvzhL2Oa1kgXoeg3ad0eVkuGrbHo5IiSC4T4MPljnVPeA/nz8GFdwdiJt/xmcXeMg12EOzSysJ4An4Mr4jxwzYNe1rtiOjSMVoaNtHh4arSLFhzFqOW/N86FCxSpJzpzCxSNEyyjbXWMnMKcNaWj7vWMBc2Q76f/ZY+AmRS/4PjyzZUeVWkkKyYSz8LdbeljvDbNz90Heja/984BHNJr4f/hCQIblq6jLfmATJbBlqyjNHWJVIlafqfoZ5sES8T4LWyligEeVmjlJenWXhqKAHgrvfFJB4yT7ed59JhHiZWp5z1zj8GNVaz+NOgVhceO1awl7bXPgZ9GPORrdp9FW1drJfo9S1XOBjf/YSyNjwSZ0/ohvXNIRd4HPzWo5NkEmFQnYnvi285OD+Dp9rUmmxARR70lefCNBd/TbWI8MhgUjx7v5DolSkUGSTDt+Wq0yMWdlClk7LXMFF4QKaMptUgG3oNr4HwgilzFiOXi4T+jHgmflWm0uvTPxghQP+E49s1EXkS64iuwRRgHyK2qZ7L3HBMMlu9m7uAeEMtHbaL5vcwHj4TjsD+5wc9BxQY+c661mdEMkLox7OAYwUuEu+YroJvUCtR887bowEnJiYZpsmmmyBOKhr60+iQdVJ2EPrcyYF+DG1StvedsUMNBXUA4tDY2TEXbFO0gqHVNw9sT63YrdAmBnYa2eHQpDQlEm5dttiw6TcLYlDsieDMZhZgW/SZ/c4mTjo33fTXysU5DXxL9pj+wXgUdEmvwevJLgwwFrDQ8pcxFQMh0/LN7pl4WntYpJrgzj8UexuxmvTRJxA5HejLuYAqfx0Z05fIofl6GyYE8oKognNAI0jv0q/YbkMvYeXX58JGfxE5pb6S7dZwTDJls5z/1GwJYEzmju3YIE1yQLuH7rNWfldQQrKM/8F2B3ZGsNbHyTIVfgrin/bbbRdsULKJ1qdYciR+WqWLvJYDF3cYt53/zmEUaE2/jbTZNAhhArT/nbVDAQ91Ar+T5N06HGxF8Y/gzzEJdgiulf7PaRQiXdfnlfctJFttVrfW49oxF3hV4sP84mpAa02yv/nIJg10dImys8HePgFsHvaS+tE5A2JJ4ZX3w2IEcVPtj+HaNR8Sc97+6u/PJx18Free4NUzH3hS4ZPjwz4Xekr8gPuCNXgWcMSBifTMPF42XraV8MJxDWdVupSixjcTZUjl1ePUUjMeOKaln/uYMwV7WrbY/t47TyMT5IPr3TEdaEyxoemwESosXwi4kf70Ix58RrGZ/457Q1Zi4MS8xigdelqs2MzxeXNhZE+rnuuacB13W7eE/8RhC25H6JL12DINZ1v6+JzwWwsEfEeq0v3eOgU4QbmN9YE2EiJAv5ChnCgbZhrB+5GjZCMPIlCzkrDTPQtiEbuA8p8xEGFKoIjyiTwMOjeT8pjLwXsWcFOi0PHdOhl1VeGR6tJiCntHpJjslTYSE3PT+PHkz2xab2v83eLKOR5qA/uk/YA7Fntar8uvgC5+FnDEhYf+giwTcUP/k+rTcQ9gU62P58x+BGxPvdX20lMzHDa3vtvl2SYTMFqkneTIbAR3WqiL5tl2QT5NvJH5uUV1BV0I4ZbqxzNcPUC3g+XJMkMlfZmzvN19TiRF8s/Ujm07X1EZpsmhmyBOIxqL3deDJU41D7jOpo9wS3ET6buD4ANGRjlG6cG7wG9FOhrziLCSchYzGPzYr9h4Ri9KhqDS+2YuSjEVosaonX5acgD/zPGOdUAkHL3dq4QlUi10n7KelJ52EigF9K3C73RUfUmghb2cYCdwUe2Z/9AsExg0kPTr/9cmWHBT8J6y3iMdYAGznu/OZl5YQrOCtcMuNgQ41pDK/M09ATZfqoa41yVMdVawxu/BMAF5WbrV9tUWYBkv5KWVotcmHnVN8p3g1CIIb1i1zqjfOgk8SKHC8rlEMBtLRLzC8cZ2BH5ZvYW/jjxNZASxgPHDPl4zF7aSk6oQdnZvG7aQ95YkHnVL9p7qgTUXb0yvjbTZNAhhAq3zgbUXCAVoVvid5JAsAndfvYnlg3NEcEergOjPa09ZYe2xlOZwZwsyCfDasttjTDtB/NOjk2QGOQr5nayfd044MoKk2tSba0A0ELLBq58oRykO7cP7l3ZFbgb/3qWXK0pCfsCnsKjmHyU+FLya89x0Sy54roqmwSkQNF65jLXWMnNTJNaDmbvFN1J0SfHS3t8/CCFOqpKi3zYVeRyhlPGaVHYTOKmv2+3ecgJ4WvKb+t44CWRM6MD143hPfki2if2kXGUZQAjhubrWZ0MyQunEs4BjCC8U75iuhW9QK1zyyNujACAmJhmryKObIE8mGvrT6JF2UnYT+Ny4jzhZLQ+qp8PyG0YOKxT1gqaFfV46UuHdrNFvUSAE/J29jWQFMgmUv9K+dHhWcgjh1LydNkkiHLzQtZ0bTipOpoLxwCYHaXSJy9XAmmlPaAPk0sKeehJ0TrOI+sAMCWxGrIjgwydYTHH/+aS/mw0bZlmymuCYABR/VaDf9cEnDHdFuY21w3pVEj7YiggbOytSZV+8mbaWAgRkAaiD7Nx+AGIcvZDu1hZeGSS36qvn1D4ZZ12r1LbGJA4hS7OQ5tswTW5GoIz+9lt/G0BDtYW403YXcF681vPNMgp6UuKO8cZtEGZGq5SR8154cGJSrJ+8lgMQMku+lKzCNAsmVqCbtNk9DjVNr+LTsVkASmxDtJnz1H8bbBahjfLVfxJqTf6Y7M89VWVbwvbQvipqGiJMvZTx3DEXNkWlj62fJwxsHqCF+YkxA2N20PGawYo0F2wSs4b63HRWcEKlwezOJ0huQbnc/d0nWgI63rfm69gpWH1Y8Jbmy3YCZEStmaiCHBZxQ/yd/ccoc1Mn1pfK+oI7E2RUtpX52H1MYE+7xuOIPBtjUqyBrJp4fAd3sKKe8N1yF2Ja8pb/3ykVZFqowvzfMx48QLvC7r5WMANNRPXC2cZ2HXZWtp/2xDVBa06nyO3cKBBvFauU1qdYciR6SaeL4ZYiEH1V9pLj1C8LdQK8lvHAfAhmAqnimrxbRAJ+UL3etsMwUn1AtJ74gToQZ0a3muqcPR1nQ5b7kaEhag9tGL6T8ck3WHdWrYjvkWY2YF+gzfXadQp1IZP/mcGKPBB9S/aD8NEzVnJDrITshjYHPlysiuyVJRUYNpD/6+feYgx6X6KL65U5H2kBtZbrxztQNGOzi/rGIzYUMd6Kj/+COVJmVbGc4ZYzFSFIq8qiyTAQLUihkKLVWH8Jd7SvifHXPFZkV7OMtsIkBCFIp5GoziYCaEy2lvO4VDAARVn7iv3AdhVyQrSZ6MkzTz9kt5y+2iQSbEGnn5jzQHJrelen2PrXJhoyVrmFrMMkGmgCvJH4yXBJdEy+toe4UkQMckWtgPOQKxp5QvGh6NIsRlJNspjiyysMIlPFs4ClKz8fZ0um1v/ZchFlEbiJ5J8pDG0eoIX93XUKczKT+YOKig8KfRK1n+rcLFZyQ6yR/tQnDD5ArJv6lTUTAjuQ4+XtyGxYXFmykPbBdhR6RLPf5c0lDnVfuY21yy42BDnDjMrBwzwbc9Jfa+uWMwNuSvPG9cA3F2UcvpTxmll9UCOsr9vh1ycYZFqg1LbEIgVkTeaW4Nt0D31avofu+BNEH0EKuYPr2TMEP0W5hbHNYRFtT7iNvtIiDilZrYmfvVc3amVPqpH80X5fUximg+XbJF9gTbre+9oyAHtF+uOD8EALH3dG+Jr3xjpSe1mimKHNOhVxBvyJ0JBrE2NWxfaxuyU4FnEa6K3rnTscNAvup8COZE4qSr2Z8Mx3WDgC2/XXwsMpEWwSgpjqwCsScFXjzb3UJwR/QKiYytkjExsD0eXww98xWiht8py/imZTUQ3jjePOKQpxSYyA++s+ZVFq7MaOq5d1AicH/d660mNfLFHv0KCEfB09COSFsoIUP1Iz9P3W8ohqVE0T8J3uwSAAb16yi+fQdlc+YKHC86UTYB5DyFt765I0HHBdvNix5jQFeEPiu+rbOQgpX7eekbZDN3BiXuKa/tczFDJIo5XoyC8YdQKpirTZNAw1YK/ih7VFRCd6ULOX4pAwHDhCuYmhxzYUcVz+oOXJOwZmW8+zn7FkLw1nSqvW/dA8DH4d7IDv22YKbR6giO/dJkJuPtawms3SLxdqV/aS5pIwF39I78HLzidIdlu4j+yVMA8aNpD+96rPLVhlRLmL95g3UX9VoJbogiwRY0P8iOaCLn4WcNSRme/NNRdkELqK6NowBW9S/4/2hH4VY1jpneeaXnIUd6Gyi+7ZOxh1W/KR4pEtEiHdRn7YzD0XeQSii/S4Wn4QxqpGzLrPegs9W7zUq44HIC0E7srq3TkQbBf42KK7VTdgeF6xi/vYN191V6GfrNUpHnICr5Hx3nwGYFb694fwWQ0Nc1b63rTCOh55QrSIws0+D294v4b59S0GIADtsZP6dH9ZXxTwhPXTMwxzVZyI7/YiESoEj8/4mGZPamaGstuGzmpRNULmxr2eehIgH+yRr59gRDxQ/cmkxXBKVH+S/rS5ljJIJhT83faKY1x8Efbd245qG2xdsIj7wy5/HD6V3sjS1ngad0P/kP3TP0xuT/+HosAxG2Ycupzs2VMzQW788tei2TwSMHKg2MTEKAVuXK3C4N8nTX0Jtor/pUc+V2xP+5X90yQDP1us1vDPMw5sVeKc9tFtBWhHptqCvBBxYX5Yqtjm3jVfcVe9lKCBIBFiAqCbtM8uAHtFqbaapBcGC3hJ9tLC2DpSdFm2zOnALEZrXP6b+MhpE21IlvLQpjErCXZdoNb/2XIZeBGkjvTNakJ/Vr2O9Ik8ETo30f+C0IovB3YStJHtwDcBYgLjnLPdYAF6Fvfez/RxWFpxxP7w5t5gQjBiuJqy9TkfaVjhs+fXJhpxX7WH8oIYeRw7lcjI6cc0E2JVu7H01zgBUUCtksvMLVY3Z+uWr4oHMVx1p+fLsJoPWjJNt5T3xSkFUVaoq+zNdldHC7HQrvtDIEYGBvmGqoZ7AC8A+tqzyHNVMlby3ryYbxg5Au+KxuQSOyZjC/PV4oZoXU8U9JT00S0eaEO8l/vDflM3a662mqMXCQV1R6HettExFjhCuYn4gTMHd0a6kf+cIAEsGuL7la5kLBJsXPKf5J87FjZBo4Lq2jIRJB6jjO/BdQtuepPghcHZKEJxRvaR8dZ4EXhapMH20mIKf1em0qnvIx4fNpDg5fmbIwt5U7Tf9NckUW0Bo5ry1i0MNEO9hPCOencdNJeXgv6CKwdxV7qB7NM1TOOhQ6Lr2ioNLXGmm+fD1JPteeSek+eYJhN1S7rY4dQ+BCFdqYvk2zBDPlT5mbi/VzJNBmya1rqedAR2RrSTs5ZjL3BS4ovx2SQSbhWgm5W4EjsmeF6umebTNDx+Wb+c3MAzC09Gu9yu9n4KOBLutK78FRYPd0Osl/LgNhxRUqLOu/p9AjMa84S8iGtZIF6Gpt2ndnxZLhq2xqeSIkgvE+DD6I93T3gO7c/BhXcHYibf8ZnF3jINdhDs0tbGeB9iDKOU7c8jBD5YpJLs22xaPyeQ/veq3S0UdlO03/3WNRQsQK+bpss8XnNCuZq1zS9iUz/Zh4+3gjkcchC2nLjQPh51WP+f58ksBy1Sppft3k8zGDa36pjt1SIacVa8nfKRLQNuSrLC/NYxTW9dtJD5vh0yCghR+Yv8kGxSWXPt1L2ONQhrSqfKpJYZFGwVhp+XvdKXnXkblo33xTQea0v03a7TJBNnVq2a18E9AHhyu+SHmVMXSCF5+pG7gGxQRRrznuTNPhJnTI6d4/UtBiAA7bGU531nCzMJ8Nqy22JBO0H906OTZAs4CPmdrJ13Tjg/g6ba1JpiQEUe9JXnwjQXf021iPDIYFI8fKjc4MZiFhMywvnt5NxiDHpT8Ivz1jEeLEeujabKIQ00X6mL7IItcxc03oqNt4I5HHIQtoa4wTAfIVWwxuDNfhUtT7yH8shfYBV55IKeotQ3F3RM8pT/2ilBYB+rg+aeOQJqQLuFurcTZxZWTqmN+td4UEtavdb+wi0YP1KqgfDTbQt7Wqyd1rtVZWEqUrHY5t4xCzJQv4Ks1igZYwKukeHDOEl6V662laJYCUp6ArST4947AGEY85Gt2n0PZgrk1sv9f1cuGML6hLshaEEgbLqTsNAmEHND7Knk0jUPaUy/z7CLJwd2N8f1k+fGOgt1YreC6/s8BTMWmryzhDANclW5me3lKxQ/N8O1vtGZJkohG6DOppoLXS5EuY/qwyYfYESzh7eYeF8HcN6XyvqCKh1hWbGVuNQ+DXUN/4fszH4deRyrkO7VWHQDd7Cl2+OYNhN+S7uL4p9sKHUfr5GoyjwIPEa7juP2e3UaV0e6kPOSIhh+Rvie8N9hBGlDsMj/0CAVfUGnntanXzd3Y1WpkfzRfl1vZfrT+84zFG9Mr737wygbek6ptMmLTEYDfwDi0MHzblA0FKWF9c06RDgKn9T61TsQIk7e8oT3JTkQcRi8mfLQNgE0He6T5NMnFm1ahITy4DEROGzospOUmXYSKwT03L3WaEQ8XPPUvYpgDCwE4Iy5gGBWVDeCoqn6i3FaTxrymurIOhBiQLWW6cxqRDZ7uZrhw3pmBjzbgY671jAXNkK6lrjVPh5lDf+H7Mx+EXtZu4z20l99F3e3vpTyyDcSPh+FkPfFbBZkUbLC/8w7A3sJtITus0FnFlZOqMLv0yVQa1q91uLYIBNrT6yPvtUqHWBb7NiL/0s1bW4Z+NrF9WJdPhqimPjNJF08AIeQ+NR8CDVMr/uRtUVGRjlQvZ73xDoWSF+/peXSfVxZCrrEv5E5RTEYmrGU53dnCzEP8Nqy1mJPO0H806PiakBtRqSB/cc0FnM53bLNhv4zBzhGt5e/1jcTYgyigO3UO0h/FKOJ5NcnCFYy3vOk5NQ2EHtYt9/31CUUIgGVl+OCLx9gSPyH8NQ/ZFM80oWY9dF4EzZevp/9mHEldQG2laLcNhEtUKCG9ppXfRR3sKKeosgzEXUfppD3xWwFbh+yiu2eIAxwQryM/fgRbVtfCLKGuoh0J1wB+tqz2CgVc0Pg0rzgJRkpWq6e1qNVeSYmGbCd/tckGnZov5/FxTJdPHnqmqSacRklF/i60bQFVEdrEuzQy5x9F2BGvY3vwCsPbUb8zq/5KBZqGsHyg78hOFtxTLua/J82CndGv8HoyzVCZ0m6zfTMNBY6Od2wloTaOhJ9QPaH99c9Gj0MoI/7hiscPleskufaNloUNpDj5ebQJxwyRL+K/Nx4UUVV4ZfnxmgKfEj8ivrOPjYfP9aAyv/NLxw2WbHS8dg6QiNc852gwTpWNx6etraYGjEEPrCmnqCCcCxxW7uddDHVEiFdqY3jzXZBPluwjvuiVnQnTUSShuuQbCs9VunCvNxxUD0K4IysgGAMOQTgp9rxVW90ZlqsmebfPxEwAvSr7cUoGiZVupfgyC9JcFS/5IqkXw0EfAK8neHec1JxWPGP4NI6Rmtc/p3+nCEQcBrQ8oW7MGRbS0zynvHNNhRvEamX5M1mC3sS9IzyzXUKfyST8pjLwShCeUCz0OvaPVZ8Q7KVv9QnBHdVr5DslTYSHz3Xt+3kmzYQdxayivvUMhhiRu/d+/9kXGJIro38wS40SSuVlo/4zTUfc167l/yUa05gUa+U7d47K3pVvZ3d2Vl9FD6wo5Tsy3BaMl6gn+PQLg1kfqqW7cw6DGhAo4e47BFiEk5PuJa6nnQTfkG9sP7eEwR8Sa+F+9opGW0X+NizpVVlfSpUrJ2y2TZfZlCzgumBJx5zTryNtMQvSXQCtPeetRcLBDtD+J7/wyteOFfxn/bIKwVqBP6b/5woVWxP2/GVpWQlFSJZ8pXxzTZWNmWkhKHbNANuSvSK9d8wEToe1v2EycspCThduJW/xTcEekWvhr/CIxE+QKLc6t0jFBE2kPak+d42DHtYt9/01yRRY0+k3+rDPRBwX6XFtcM0clM5w8SG/tYrUmJYutL01yQCZVOmxubNPR1pWemC6ttCMxkjt+qY98smGX1aoIu20D4EIUyujf/Qek1PRvWD9roTfxEEQ6/C+9M4UH1X+JL+wiRBfkimyOrGJBltFaCD1pVCfmBrQuKW/dk+UTJsvpSsxi4QYgK4n+bZL0l0UL+2hL9FEAI7SrmE/944XDhiuYmh1T4BIk+3gujPaRttTt76nrBkKwxjQfKU6Z87DGVUoIetnzIKbR6miPiJNg1oMpPnmNbBKE44U7iUv4R0RyUc4Yb+1C8NcEC+3OrULFoUNpDx6//VJlhlX6SX/c0iUW0BsZbojGg8YVn8nf3HenUcINLEnfLONFJxX/+G95YXHmhPq4nsiDEaLXq7nObbTzMFOaiviPGYIRl9WrCX8shsAmleqIXtzXQZdEz1jvOlRzxXRUS/wuzaM1BxV6CCsc0tAG1L4p/32CFce1ysndahX2JqbhurlrLXcBx7SrWd6YE0EWpHu4203jMEcEC18orwVAwLdUW9gbbRfxF5RLXCofU3B3YItpX+nD0aIljTs4OyISRbdlfygf/NOVh0VKqO89pmA2ZHtoL40HURczHd49mGhnkBeUGzsfjTMRhiWJOE/MkvBXtaqZntl3hYN3PT9vbv3TcUMle+nv7BJQUsQq6K6sZoDHFHuYrhjHpCGzWXl5/r0jQbc0L/lfnANExgAb2H8cM7AC1apoei2xZ1ETu3r9vh1ycYZBPyi/XePgRlH6fC4Ms6CW5MscLzuBNxV0xftYbq1zJQeV2q1vDCYQRyVraRvtsrGmBWp9bWsl5zJGZetouy13AXfUyznazCKR5oRa3e/MIrSXQCvPmGvlMWEztBt5PikDYBOEGwn+nEO0gifLaR/9lpFHBflvyeuz1qH2NBodb82jQMOhGtj+WfMgptHrua8swnQnUwk+SfwYopB3tbppW/0DcZegypgOyGLAdqFL2O5tgrCRM3kPbq888qEXxR/t/G0DNRfFOonOOCJxg0Xr2Q/Mw9Nh0/l42Zu8N4HH9Xt4a4wTgYaQGsh+TNKg0tTKCb8ZpXfRR39vvJosg7E3NaodS20CIFIUuuh6jzPQNvXbCQurtSaVdKRa/C79M/BD9Ut4SxzWESekWthvqUIhJsG+KqmrJZeSRrS7KK/cAxEzJbt5/izjVfZEfomvHLOQdxR76607JSBwtuUb3S98N/BnBfv4vygSwSY0a61PnULFV0W9izh74oJlt2WbmTsMs6HTZfqZah/S8RYFGkDxwwJkJ5OcP119DFexZwV/af89Z4NHhfqY7vhi0GPkClmanbKx0eJ5D14ezUMB0yX6Tf+8t2H2lEpZrijGpSNkikmfDBLnMXE9iKjvLWMR14Q/3Iw5QFBGQBq4fliDIdfkjpnPGaVXsVNK+vn6LaK1Z4XrycupEtD2UfpY36zDEOaEyxwu2+Vn4SUk+pwvmSMRFtX72Y5YwiCX5IpY3tlCUdZ1Gx1takWWNsKk+qnbL7ORFhTLODbiHYDCZWoJf6yi9JcU2089OyUgIFaUf4tOTZOxNhFr+D7s9xRC4KkJutyygGahrG4Z+wNisWb13ylfjePB9zQuyW6MsuDX1K9Jn0zHUOeyPd9IXdSNv7axKhgvbGLBN/DKKO8dUnBmoY7Z3n0WIOHjaQ5OvszycWd0TwnP3VMwIsTrSLps0uXkRfs47nwzd7FnCG0MS5jnozNl62lfDCcQ1tQK2Loto7FW5UrIai2xZjFSW3pZWizzoZMFah2PfGLQpkH6eM7J46CH1bt5u29lJ+EwRL+5b9wSJQfkb4gubDYQhxBraA+5QgE3tbq5SR80Bla3xesdj7wn5dPho0cRDtIAxyArub8cO+6YgCs+XTv1ECSn1NqtLzxjoAYVS+iPiBKghuTa2HrcghEHsa1+Cb9yIlCSJRptiyk3A5NkOlg+PQKEJhTfSd7sA7Fn8yk/+ZyNN7FXBXuNDr2j1WZk2yifrUYgB/R+2U7NkmWh8nw7fs79o2VjBr/N3/1zIUYHOgi+/NJh94SP7Tt+t6ZBYz2ImH/sw8UmJYvoa4zz4ZIVK2geyEfgNkSKHV4dVYdxkjraWV8ZRyF35b8oz+0DhBeFCzwvvbMU15SLaKurlVMANMT7bC790kGz9QvZD+3iRBWVSrjP/NbR19FaSTgLYeN0plWa2c65Y5DDJQt4Ti1SgRYQK8lvGNDAh5Q7Pl3fB6Fhk7drCb5Ns6BmxatMzmyCkDcQiqnOicOh1rSMLg0LYzKwIiV7zWw94mDWRVrZitnydCbF+6jvXHMkJ3N8DkktaKORdhQfaE99c1VmVEpMHsxy8NPlmijufcLB1ac9H54KrCLQ1gFqae/JgiEGdEst/yyi0TNE+9iv6CLnlTONKWyvTMeDRkWbuT4ZpxDmRCvpPxzX4AZVnpgePdFmARLrfqiO2WciJ4WvKL99wpQW1WtZaoyT0BcAmmh/SyE2QfQQqZi+vaOQD9skGFsc8uEXoGtoe+8j8VZ0GtlNrzQ3gkbVTijPrEPwp1UPaY+IE2FnJK6Ir8yHwkfEyp4paiFxACclH4hfPVNFw4d7eY5NN/A25NqJHjnCgBIlTf9JijZDMUd0ryl/zeIBVlEb6I79hmKm1Tp4D92z5CezjXsL/BxygPeUC90O3bNhFiDLiO6opiCXBQ7ZLm1y0eD3PZ5KTj1WxYVV+mmrL1JFFeVKWb6cEjXnUNqIz5xyp+HD7SysrPyj1SZFm9kPfYcQVyAa+U68YqEWkcvp3n1BZnGDLkrpTtynIFeEqmi7qRPw4hT6qH6c0xTWhMuY66m1pjBARmuo70y3YEd1Os1uXELhJ6BqGH/8A+XH5QsJ/WvVVhYXgbtZnh3jUbPhi3n+iBNh51SuiK/MgxRzVj+v6cpFIISnxQt4fmkDAFdkXxge7SK0ZtTv686NE6GGNI3b/QtiouW2tM8p7x23ILeVe4hO/aNEJ4S6DN9cchDToi2/XX1Ng0BWpTu536kj4ZYwynjurIJhpnFK6T6MExVFYewrfD684sDDJbpYzmmDgeeAG2mufQaBZ9Xvyc+9YzelM5w5fK9sMzF2QQrJPhxXEYaUCrxuvcfh1+HLqU5N8YMyMgrb6Y6pg9EHYfMHgK/S0SdR+1h+3Qtu2BBfWD9LITfBJQCq+K/ZISFX5c+J7w2iRBd0+xyO3BPwx7XLGf2vNfZSR9U6OMst8jX35dsIWszidfb1bm3sDFOUl5Q6ni06RfDQR8ArGBttYwADhPvpmhwDECIkaxgK3aJgcictP+g7olOBAsGJyf/tomHXNf7IbgzSsHZkqnzf3bMEJ2OcDk18vYexFoXb+c+tZ0VnBCpcHJwzEcfxSlnfqVIB8TPZDg5ebQKxZ1FqSX99EkUXhApoym0ikNYA2ogfCCPXcHNZeBnP7QIVJ4Wbia7JpxDmRCvpPxzX4NYknpgufIUzMDOOS6l+fZIRN0H6WR4tlsFWla5oDpzT8IaAf1sfKzE3gWVwq5h/3cdgRtS7GY9ow1Dj9Sp4TylDQTfBWxk5iwVTcxKnShjP3UNQ08GIaE+IE1F2MCqp/nxjkdNUa14Z3wVQEMdFC90u/fKlJ5RbrM6cQtSCBV8tbu0CgAcV/FscqMP2gYblmnhfX2NlosE6fMsY5kTipYvYP4wDsFUzKRqtXim3lOOleugPPTNhdlRa6PvZxgIWoUoJnn0TFaAjvVt+jjyDZUMle+m7LRIlFtTbKQps8tEHBe/J39x3p4FijDxJr+0CsdeBComveWIgltTazG44gtHGROvdui7l52UBqtpIj23SCUkKah2OLZJQ9mTOaD+tt0CXNHsML8v0FjAwgKuYf70yMDehKsnvTVYQ16R7SNvtIkDnpB7NiL/0s1Z2Zat4v3/zRdKBq93LyTY1MkR7CO+MwyCGFLtfjR6hUtHjtKuYG23jBSfFeliaHAMQIiRrHU+dk6ASwa4vuV9zArHHEYpZPi2nIZdVK5k+DLI0JpUrjN/cU6DH14ke3b34g4DnlHpZXW1npMM0fs0ayEbkp7TL2Q6NsjDh883rW+qO8qEWEWuYyy0DkGLFWpmqbWIRA0Wr2atcQzeh8108rI5o4jUHVcvofr0xgIIxv9ja+YalYhHq+c7N5ffRceoOjBoP5gVDwdt4Dm3S0PYEuvjeacbk9VXfWS76JAMANMT/uB8N0/E3oSupfyx2EWdlKqyOrcKFxlVLeUkqFJOyRrVabY+8JwG31dpdHizjVfYVetjeeNKwFwVrLzgfBYCg87T7eA85AoE2te8YTg0n8LY0y71PnULFVhVdfn0KQlLB4sGq/a650xFHdEv4TI22RYKlX53amLeUB/LsP8lsrLLwt3XPTKvfo9VnlDrYXshjYAexSmmfDGbFo/J5Dg6//XJlhzWqOQstozUW9OrZuogDVSbw+/hfTXKXM6NJXeyPCPaEQ0HP2U8dg1BW9GloKgknwyPh7l1+fCRn8ROaW+ku3WcEwydqbY9MMpAGpM5pbg23QOdVu2jv/2UmRXUEK+wvfcOgk/QrSX8slhFndDsI2+xyIRbFetno/zWWQka0yjk/eacB58XPaY+IE1DW9Hu9792XwIYQKu/pbwXwsfaQKvmvPefxtsFreN6M06AiwKo9j2nioZY0/F9rmzZnBZaRXiwbKTcB5/X6iI79gPBioE9qupi3lAfy7D/JbKyy8Ld1z0yr37LFZ8TaqE7IY2AHsUv5Xr1y0UViTR/vCq3S0KMkK4mrLPNwJkDeGe6MZoF2ANqZrw0XpiGzWXl4v2x3gReUK70uzeMBghQr6T5cAqVGRI6Zr3zhgxDXu/6Jju2ScFdXa22qyTJ0wxB+TOqtg9A3hAu4XTshEqVWIe+c661y4Ac1O2l+XFLg89HOCh6pQsD2JG4oqTvEB7YSpdq4rhwn5fX0ql0djJKA1tR7yK+Mh8BHRb+uGWvFtEGXpb+Ivzw3FQZWv9zuDHKwNwRb+A5Z5zDiBc3/2UviotMmYa6NTWjnBUNFC8kfPQMAcqBK/P79w3CH81x7LNhvo+DnRdoZLmUNjvYhbhlffDYgtxRKjepZcgFRIqkq3fqPJiC3tRvpr2mDkfLGezluLDMV51WfyP/NQ/OlMn3pCCu9YwFzZAupy2lhAYIVW6iKLYPwd5EOm+58lCdgJ3qKWa5t02VmRXt9jg0CJBZ02pj6jKPAg8RbyR7vgTRB9BCreL68Z2A35bvNblxCAVP1Kqjb7XIgxsFaCfmrxecGFuG7aXsvQ5DHpXptHOwDMLakfk3ufCfABhAq3znaQXEAU7ZKqb+MQwHDQWs5WhzikDcEa3k+XIaRZjSMT6laVoahJsS6eE9dt8WF5eoYT23jQGKE21hPiJEi1UE5PYuOnvd0J5XLLQ9sZ4Bn1NuIT7hiNIcl25iOXQYg4DPdW5pqaZFR0yUL+K/Nx2HnlV4Z7ygiAfeEv8mfTRLjYWOdCMnrvNNlJFUauH6tIwFS8BnY/xwDEELX6oh/bWUzMHNrfqjefKK1Z0WrGd+MVsAGNQs5ao1yBDPGGwwvK3VzAHUV77i+ySOR4/RrfW4skkQWhOp5z20T9cYEHiiYK6XHskbFK2jPfSfF9zVrLR5MRhCGdR6Jv12TUHcgK7+NO1UANEO2us0v/Df0AoBvGB6M06FSwIjZutyCEQIlTT5NCVLTkTbUjygfHMch14RaST7tEjBihXus3R23UwbzLX/5TPSNv7axKygvrBKx9/S+GG8NEsRD5ApZmpwSMIAjLet+vk3m5YZkOikffcdhhiUqib44InC2AB/J781jI2BzjSxIn00DxSYkW8mf3ScQVvD/+g8MczVHlUrNX231hnGHe2pYyi0SZWfFC9k/PVbAxkW6+H/t84Qzx9vYf09lt1V1ZLspH91nYScEaw1vDeLBI/Uq3I/NgoD3oVp4yToUl1a25C7tjz2DRfZlCzg+mBNh51Aqne5MwsDGcCuPeU8FgCSnZLtoblkDYcOEK5iaHSMwNnXrvar5BrOmwawvuV9wklFWZZq9bk1zdYUlStj6HdNA19WbyZvMg5Djo5xuLX08UpCThGudDr2j1WckO0j+vDMEh2XaCP7NkkWhc91Lfn5c4sDHdS8JbmmDkEeAGjhqbKKRBwA/yh8IItdwBwx4GY/cc7BnpJ/4L32jgYZA3/h+zMfhxoHL6U8ZpeZh06raScrJgGHnVR8rXkwmw1aVa0ie3KIAF5CbaD97MTeRkEXbKW8JIwGWlX+IX5xTMVbAatnvvGbRRsR+KbhL4eN1diXuKL8980UzLaVm3ExGEIb06k3vrCKEl3R/rinLxTSIibv/iT+NR/E2tdtIihzDpGdUC7gOXZO1VLGt7ylPcwIhR3X7qCsNA0WGVYoZHtxmYDe1W9g/uJJQd1Jt/12Yb3Jk46Ubme+9ssH35CsrP+zzENehb3h6vGNxgcNtPjprCZEh1+Wr+I8MG08ZVS+9/xyicNcQ21mrXLLilRfJWGhf/bekhNEoua/ZYcBW9Sq4PwSt7tfhy/kPDdU2FQNKWnnqLXPFZEV6eK5dUtGCFIr5bgnjVNcECmlrqwQX8aBBvi06medhFxVviB9Iw2BHFS4ony2yMbKUGqn9ahUX5oKk+tn/fCOBpgFva349M1BitNppu02TQAe0WptoS1RQFKf02vnLbEMFJoU76c7cR/EWpH/pzs2GkZZ1zCv9C2Ki5bbFG8k7DLPVhmVKOR7dpmFWBR9IX9zXUGczPXvtfwwj5Ce12mlb/FOQUxQ6+Ev8kkSGpcqJGnlQ0UVhXC/uDrwmIRZhanmvzMdhBvU66M9YI8FnENn4X60T82HD6Xr4/o1j0A9LBGgbjXIwEtAb6I5og3AC1LqIaizl52AjLkqIKiyzsOPh+dlrbiLRV0TaKD8Z4gBXkJu4ft9nF5BExFq8LswDkUP1221uXEJEF3Q6/I8dJtFX0Z4piDpxB/YSpfq5yy3yRfe1b2heTEYQ1vRaCKtM8pAHlGs/iU/hVISE9KvdL+0SsRcBaijfjSf4SCtJeHrcghHHEaz/yFpTd1mYKl8pj/yHxYWV/slenaZjVtWrqI7800Gzo/x7CExcM/QnFG9oTwkhUEMXqgkuzHLhEyFKyS7ZUqH1Yn3/vgqtYnWGZesYuy0DNRf1WukOKCPBZxX7nJ880oNgA/2oHK78s1FzgQi5r92HEEZAG8h+/NfgZiSaeRos5ZMwQ/oeqd8Nc8AjwftZng1GwJaEzmjOnTMU19R7HC+7JXYhJXWffC+dwyUH5Bs5P1jDYJcAa2gPuUDw5gUqOen7ZCN3NrSOzavpQfETJMvpSs7C4RYkOx3vzIfB5wTK62h78XJwJ6TKyA75AcHndFtMz2yCsOIk63guicOh1rSMLg0L4qahoiWr2Ovp8BEHMRuI7t22YKYVP0mfOJPgd/JpPkn8HHd0J6V7WR6sE9VmVEpJi/ziMMPlaomeeVJR8CJ9n546rUNwwyW7+N95giGW1P4Yzux2gWdUnyyd3HencAO9KAyuzKPQZ+Va3S6940TGVAsYXnzHBUXlSs1erbRTMSMqGk2/bXcgJnUPKX8JEkCHIfkpftzTAMZQm2jvulQHUECgqIiv2SIhVzXqvW/MlhFXdHtsj3wG0VehW2kpPzVn52eU/ijPvbNV9mULmC6YEyF29QvI20xT0fcAK9+Z21FxYFbky80veQOR53WaPM9sgrDm1dqtT5ziwUZlPY9NC4KmoTZ0r81M3Cflp1XqKF6MsvDWZNmYTv2jAGOGzIsoTRyDEHe0b0yr3iPRp9Q7aD5kTC8W0O7Yvh1DZaATLDt+rlz2IXfBakl/eYOhh/VePTpMAnGm0P5rK36j97AD3WloG7xjEWNlWpl+rPJQRoT7jG9sA/AC1FpoCi0ld3UDa3oZ7mmDQZYhPymfjVbBVpWr/C7NcwTXVd9YDj9nViHkBLosL23TkeMRKWmf/JYQ55BqucvsMsDylUoJWDpxBgbGVIp9jm3jkRdUv2kP7EYQhuTbubuo0PBjVDrraHtVlEGnpRrNLw2SkXOEK5iaHCMBZnCKmR48hpAW0a8OGZuTAlFS4YpZ71zTdYVFi/ie7PZiBpTKCB+Yk5C2wzwLzXxcQ/Qm9as4L6kjECMUSghb/EJw1wFLmT5dFiDh4yxLft/psuEWRTtN/m1zlfLg3jq+7HaBBxWvyr/NEyeQNwwIWZu8c2Bn5CsJz90nEFbwGSlKL6KxBpU6qeYDqvYFAztq+I8dE8ETBYvY/4nWwVdE2oh+yePQNvQLGHurlGZFkEY6/C79MlUGlXqo+xwiQAbUq7yP/YIVx7XKWSgv0QQ2xvVeKQ95YiHntLs5WsySgMJkO6k+eNOgZnAq7+lvBVCA9oUbGc8Zx/E3ZS8YP01X8JZAiqnOicOhlnX8D20LQlJx4iWfKG8c83CjZTrYah0CBCZVe6me+HdTZyM5PkhcHINwdrEqGV7dd4GX8MtYn6y2IKe1KijuyVKh9WO9HzpO3UNlhmWfAdEiQXHGlPI38bjGpSNmKyyeHKPzY+P9mAi+KCLBpzELyT6sQ4CXMBvZTt3TkceRy9neeaVXwAMuSomuHTflZnVqaQttBsD25Lo8LuzDsAPGu8kfK5QzA1RVivjv2SIh8/QbmPsdgpAGsGqo2+3CwYKVqslo/zR3h2ZBurjLLQPw0yWqSU7conHnVW5t7AxTkHNW+o5dOEXw0YcEeshvrVfxF5W7TM6M9/EWtcttTr1T8QIkne+oKjN2oUdF2g1vjaIFh3Q6HNod4oBihStYT4iSEKfzuT/5mE3jMHOFG5hfHGPQQxTqSS9sInSHdA49za3SdaBTLZ86T+0yMMMkK4muuYOQRrSbXf8s1oE3FIqMW1wyk2BzjSncrzwzxSZV//n+3VOUxoT/+F7cUzG2MS66j/lhRhFT2hqY+ggilUY0qwkvPSOEM7HZaH5NI7Gn5QN2IDpQkwB01EqMC0kDQfe0v6zMqOCEF7T6bI8Ns5XHpcpZTY82R/YXMbsY/7wjMXd1z2mPiBLhlgAqeQtOsuAHFDo7aSpBcCA21H9NL33jtSb1Pxi+7Vfwl3XP6A5dlpBWtUxb3QgywvCWcYpZPi2nJKJwPskejaJQd7HrWD+IkzDW8kk/+RhN8oTjhTuJS/xT1Wd0WviOzOJww+Vbnc/dAsWgI8kPHr/8liEXwWpJf3mDsefk+okeGMaCpjQvyK/c0zZBE/zpfK7Mc2BjZFr9Ls3jRMYEisiueINxotU6eQoslDYQA7ramerJgQA2QfppDzkS8OcVrmhefKdBl0TKeHtvZRdRRFX6iHuOQzA2tT+J7w32EKcUm1hr7DJRl7UOKTgvNcfnJvSOKL+9gzGjIJ78m1j2NTJG2m3uDFOUlCR774lqNTBRM7b6rSwNEsAXlaqA4BOCxGYEm51O7dJBAiTt7hn6IjIlt2ULfW+N4mG34d7IDv22YWYFumiLzeNBE6ONzkn83EPEJsXfaC+tM8VnhY78HMyWIyf1CkmanaMh8YNtS38OLeYh5gWb6Lstw5Hn4BoJHigikNf0i4yf3LNzYbOcTEhPrPPVw2eLrS9Nk+B2RF/5PyiD8aaRytmvXUFmcYMuS5j/DdNwIwXbee+cMpQWla5pbn0jBNdEynzLqCW3VXV0KykOzBdgd6XKzW+cMsBD9Srcj23SBcfV2jjtaVQn5ga0Linv3EcAt6XfaX5dMyCyZWoZPxgXwIe0b6/pbwXwUZO1Wqm+LEOhw4Qr7M4NI0RnVAu4Dl2TtVdV+W+5GhIWoWY1y31vGfPxFlRa2K5JFkTipxus3owTBCVznd9Jbdii8KfRKbmfHBLBNjDLWO88JiBXsUuZTowWITAnPH9ur+3iZYZle3jL6YNx9oAbWX59ZoF2ANq4jmgjd5BTnZg8rvzXgTNly+h/bSIxUhSLHG0MEuG2McvZ3jzhZ7ESTkvpPn1XxWWUvykeWRPhRvH6SbqP07H25AsJHyt0QwP0tevo7rnHYkd1eh1vnNNwQ/TqOMvsAlGSlWrYqT81Z4dipa4o/30ztRMnH2g+3PJl9yTeif58Z8CHNWv+TTuUNISnpMvNLi2DoLOEK+gOWBMgMiXLaV+ZwgASJS1/fQsCskHiJQvZv1kXIxNlmtl+SfKg1nVbGJvNwlQm4+1rCD1ssyDGsSop+/9Coff1iuj7GEHxUyFr+Z/9wnDVRpy7Xq5e8nCn9F8sXpmiUEbkuknPKAclxESLCF+tU4b5HQLpfQu9UxBn4QvJ320jgYaE6xlaCEfBZiWLDXuOEUSh8ituqJ58g9BGQfoZnvwmwVaV6ywsGeOQxlCaaL/bgT8ve4XbKW8JI1H3FWsYL4wy8S/aZfxr79bQh8R6yfkvNZYyRlTaeKssI/X2Fds9H7ySQLbke63uDFORA1Vb/klvBYCkpvSr3S9NE8GTYWmMzpwCkDIlu3k+PZLVkiW9j30J5kIhp0XfKC/9M2WF5UoZLs3jQJKEq7zfjGdRVyN8f1gcHYexZwV6/Q69oxGHoMuI7qhi8Nf1q50quZYC4eNsm37OvNJ1hwU7WRsskjGHhE4Z3z0TFQNGT8gfTUPzYcPtLEm+7HKwZ/X7HeuNc/CCFIq8br234Vb1O8gaLUV34VJOropv+UcAR1Tqed5cU/QztE5IP4ziYCakz32LiBVjAfRVy+wvbdIVBvR6zW5cQkQWtHpcjy3T4IKUernZ6nHDdlZF/isPfbIxJzSr3R5MAyX2dGrJvwjT1Jd1eu4py+FxACelb4gffJLFL6tk246cgsRmtb/pnk0ixVbFXBcXBKamosal281vGfJhB/X6vB4tcnDG9bp830yDsGaXqT5J/BijUHbxK5h/HXKlZhXqSS7MMxSHdA7Z3n0WIOHjaQ++35z2IRYRazl/PWMRRoAbWX59ZoGnVU8snQ1D9kCnDkhZ7u0DwTbxCFk/zfNExgTayJoto3GmpP6aH101V2UAWrv5XmmDMYdB+zi/3CbBZpXrLC/NYxFDxBtJT/9kB/G0AKrIvs2nYfcVf4mfeMLhRtBraJ+cdtFWcVq47Y83ljJH5aqZ3hliUPMlCzg6zNNBFlSube2cwlSWZKv7aApFgUVTkO+pH53jsbbF++gvLzPg9xTbrWt54dHWca2vqDo2QjCCJKu5H4y35Yd1+owfXXI0JgX6CO9Ik0EXElk+CSy9o3BzYSnpXywTUXY0fhif7VYglyR6Lc6NEmHxJz0bfm/882F3wWpJfzzHYCbViy32Qi1Cp8RK/J/NF6exo+0sSE9NW68ose/6Xw0z9MYAGrjuvGOVRuVKib5d9FMxg2qq6IrpgmHnUfvJ3hkSMWb1q0wvjMMR5vTKbC86ITcRlACq+K/ZI6GWxG+J/ijCIJfkiljfqUORRoQeKel6oeN0F8XrCBsuUxC2dKspD1gRseYkut3ufZNQV5Aqj/nbdERD5sS7uXtuIwB3ZS8Y3vxX8HcUOt1PrUKAEiTt72ifcsKw1nGKGZ/NtyD39FpMHu0SNCZ1j0gunbdRZ7McCwnsqKMhY2Ep+Ev8Y5HXRf4ZTvhioNbBShiefWKlRWHtHupPnTJ1hhQr+PrZp6U29Or5vv1iERel6RgObRP3JRapWtyvPDLhc2UayZ/dJxCm5T/4/2iDAbehLpoerfFmcRMOSmkvHMch9jH6CR8dk4TSFeqIaoyjwIbkz1i+n2UjAVUV6vjfaSIhh+RviF8NUyQf2mXrz23T5cYEbil5+9VTdqZUwgeA+YcCh6XbjR7YE1F29Mr973xT0HckeptpuxWQAZNwKsmvOQMRdvFr6b78QtRnJau4f+2TpVa06W8p6zZD4TZxi+n+PLchFlEa+J4NEhB2weoIX93XUGey+dsLLSzykbOGG3hOrAPBdoDJuA+88nSH9YvpOpxysUESCQw/Pj2CdYQFmlkfaYNx9oAaCM7dFoCXxMqMnhyj9vUzjWko+70TcechCom+zecQNvRP+J5IgxAX8cvZTlyRZ6HnetvtWi8SZWZF65neWROREhV6OQqNIhA39B+8LXt0owBExP+5Hs3SZPPR76mP74JBNyVeDSvPwoEXpYo4id81h2dypLt4yywjgaMky3lqzNKAxyArqX88UoRTVDtPLTuFYXSnpGvJfykD5SekOlmO7PfxJqSarU/t0wBiLYNg+kvy05W2tL8pv50TdYeF67AwEiaEJfVrGDvMh1FnI/3ffXx8I6DH9XpdD30zYSYgDhlffDYgZ7Q+2T/tsnCFYjwvL3+d4xWHtC8J783HYFZEThk+/RPF59XvyK/cM0cRY0l5CC+tZ4FndJ8dLdwDQeeAGMh/bdLBBsRemv495fdlA2qLmUoso7GHdM8qzh2C8EIW2pl+badAxyTfWD6b1AMABMS6/C7NozCT9auYD0jDIOc0Lin/fAJVxmW6fambUQeHF4G7aZ9cVwFnwYv4WigQgLJlaplfHefBxlArLzgfBbEQR4SvbS29EmUmtetMzy1TAWPQqj2K/fJRRrV5Sp0oAsLxVnTreEsN5yH3dDoYTvy2YBYF+6ivnadQp7ONfj24TeMwc4RreXv94xBWUMqJK/xSoJcFOomKnBKh9WINH64arfIwE8Fp6Q8NcyCCxPpJri0WgKew2ugPvFemIbNZeXgvTSdlA6ErqE8dI0AmJE/dz5ih9WN0frhu3PRHAVdf7os+fVIRtxTbnY4tQ/FSFMroftynSvqwmBiu+kQHQWXQrtwtzXNRVyUL2Es4BjFXpetsqkln9MKVKjiJu2XmN3KlOjlvbTNF90SrmcrM4vGiZBp5L4yD0OYEf64pzwVgoFb0q9gLiQHQdsQr6CodEtA3Fbu5CtjnlVdlPb9oP5ZHhLIlazm/XMcht+UKKG5NtoQlpbp5jw3W9CShfgw9mGhnkEfVeykv7RM1QrDoiVv9EtGnVH7Yvh0CxaBjbf5+jvmzIKd0Wj3/vMeFFYSaSM44I4G3tdsIy1yjtyUzLSgYS71jcechCrnbaULEAjY/3c+YotG3hOqpCggBRHETDkppLxzH5Wc1ezlvHUP0HDiOax6cohH3hIrMKi9nd1FEFHuYfqkHpSa1eggrOWYy96UeKH6dooDnoVtpWSskktJDwV4r7z3zwadgL2waKDbV1gR62a9sw/AjcY+N/Tp1YXSmtOvZPl1TtSb1+lhKHVNwMiW7eMo5wAASJe2faD9yolDyJLs4+w1z0PNlytj/ifMgptTLHN78E6F3Yyk/iW0s97AH1XuN69z3RUUg77mr3VLR1sV6jes5cWDR8w1bfW5c4sHD4WtJ7rmDQeY0rhPTGCGx9gWK6N9Nt6LlMU0oeP9sA9ADQc/Yb9ziVOOwOMie7MfgBiWKiMos1fZxh3peqr59Q+GWddqxoWKD9BdV6hwuHQbk0tGPvC1bhWMB5XCq+K/ZIQEWtavYSx7ykTdlW2hf/HbQ98XLbU1P8ScWFvX6CZ8d1yRTB9upT6xC9fdU2kmriNPQdxAqn/i/BYCkpvSr3S+tksBjYWgoOhxzYQZwiukeLMJRAiW8T20KAlJhBrVrXW8d09DWIRrZKhzCkPbVy7ieWJMA5pM52yitmGeQN7Rr+f8cF6TGoOoo3w1SdKJBaBmf2VGBsSOtW37OvNJ1h6U6Lf/s04EmQD7d3rzTobNhf+ovDHKjYBOdmDg/XFeAZ+Vf+B8NkhTGRXupT7iA0VeUm7kePDFG5cdbavi+7RNwUyBana9d0jEmQd/MDb1jFNb126kuqzVzxXRUS/wuvaM1B3U7zW8IwyAHFCtYH93GNcRlvijp62ECU0flPijPrTcAxxULme4IEiHnRHvJ//yC5JZke04tO5WUQLO2S5hv7VLVJbXqOF8tUyB3EIrYHkyGkBbRrU9tC0KC8abF222LD3N1h+UKjB49AzBWBK9IToiTQWOgLE+ZTBigkNbVyy0P7cPFZ/Q7XB79QnG21Rqdzo2zsOHjre8Kqq8jZYZVO+i7LQORxpAbWQptYgGzRAvYe11TJ5UzjWgMrozTQWNlmr3rjBOQMhSKzG44gsEXlVu5DmmlRyHjzkp5rs2TUTYhHysPORPw5tW+aL/J42CH9IoJH/9lt5BARNqYP21iUfcRKxhbHKMwh4TraN8NEpXGZT4pOC/RBfbXkbpYrz2DQMfVb2nvzELxpiAryW8Y0sCGdBv/rd8G0FDnJH+JvlkC0bdlG4guaBKw5nCK2c4sxpFGVb3/3c9yUkHyJx8p7xyTdYYlCnhO+fKRRtTPSF+dt1EXs41+eex8J1QDQQu5/t13pMM3+phL/UIwZ5Gu264MMnWgY23+fo75sqGXYWspDn3z4FLFKukuPWIBd6Svye/NYyNhwlxcSe+sV4G3gQtoa41z8IIUm+gqLGMQAtTLuQ8clTd1A2qrOP6tE8ET4fnZbzkSMHIUuuh+WeIwxvCaGK//ZAcx9LRbfC+9MkFWtTs5PjgGEWdlKqyP+UCx19XaeI1pBYZW15T6+Z4ZYjCntM+tHtzyVfb1boifvYMA01SrvglvBQCwR+ArCd+9V/BncWsMzzxCsPcE261O/dJx4iV9f9kbAhOFt1UL3W49A+HDZYuMHj2iUDfU2xzfTAJkJ9JNL+k9fFNUJxQfaW7ds/HmVJr4T7hi0OPl250qn8NloBNt7jpP7UYgx6U/CM8dA5HmABqJH11i0fcAP8vf3HenUSItKQi/DHKlJhX62XuN8lTG5P/5LqzX4YbE+91ebbTzMfMeS+nvDVflZxUbbY+N4uDmVG5oH61zEJPEytgf+mRzADTE/7qv3TMl4/e/ie8NokQWtJroy+7iwYYFDijpnzRHZvbxuqneCWPAp8W77R7dVhC3FN5tzp0CEU"
};
