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
        "text": "Completed by Felix Penrose, managing director, on 12 November 2029. I have read every answer aloud, and they all sound very well."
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
            "text": "It is the size of a grain of rice. It has survived boiling, starch and a curate."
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
            "text": "The tag knows. It is sewn in once, it is good for the life of the garment, and everything goes home to its owner."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · TAG-02 notes",
            "text": "This is why we call it Homeward. There were other names."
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
            "text": "Only at a Homeward gate. Nobody follows a shirt down the street."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · GATE-01 notes",
            "text": "We have 186 gates in the north of England, and every one of them is discreet."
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
            "text": "Hence the gold basket. We have only ever given four."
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
            "text": "There are 22 programmes in the recipe book. We look after the book, so that you need not."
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
            "text": "People keep them. One lady uses hers as a bookmark."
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
            "text": "The usual time was four seconds. I could not find my glasses in four seconds."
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
            "text": "Passwords are scrambled before we keep them. We could not read one if we wanted to."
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
            "text": "We should miss them."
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
      "title": "Seven Golden Weeks",
      "subtitle": "Two from Harrogate",
      "categoryLabel": "LETTERS",
      "date": "16 Nov 2029",
      "author": "Felix Penrose",
      "messages": [
        {
          "messageId": "m-01",
          "sentAt": "12 November 2029",
          "from": "Felix Penrose, Hemsmark Ltd",
          "to": "Ruby Pellowby",
          "subject": "The late Brigadier",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Hemsmark letters · First letter, Heading",
            "text": "From Felix Penrose, Hemsmark Ltd, 12 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Hemsmark letters · First letter, The tag",
              "text": "You ask whether a tag might be mistaken. It might not. If Homeward says that the Brigadier was at the Palais on Saturday, I should ask myself how well one ever knows a Brigadier."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Hemsmark letters · First letter, The sympathy",
              "text": "Please give Mrs Thirkettle our sympathy, and tell her that he is keeping very regular hours."
            }
          ]
        },
        {
          "messageId": "m-02",
          "sentAt": "16 November 2029",
          "from": "Felix Penrose, Hemsmark Ltd",
          "to": "Ruby Pellowby",
          "subject": "Seven golden weeks",
          "headerPin": {
            "pinId": "d06-p04",
            "contextLabel": "Hemsmark letters · Second letter, Heading",
            "text": "From Felix Penrose, Hemsmark Ltd, 16 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Hemsmark letters · Second letter, The weeks",
              "text": "Thirty-five working days, and not one garment lost! I have told everybody here. A colleague cried, although he had a cold."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Hemsmark letters · Second letter, The company",
              "text": "You are in the best of company. Our friends at Corrieshaw Hotels have 31 hotels, and they feel very strongly about towels. What is good enough for them goes into the book for everybody."
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Hemsmark letters · Second letter, The pen",
              "text": "I shall come on Friday at five with the agreement and a pen. It is a good pen. You may keep it."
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
          "text": "Once a year, over lunch"
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "Draft · Readers",
          "text": "Both parties, and their solicitors"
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
              "text": "A tag stays in the garment for as long as there is a garment."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Draft · 1.2",
              "text": "The Laundry tells Hemsmark when a customer changes their name or address."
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
              "text": "Hemsmark keeps the recipe book. The same book is used in every laundry, and a change to it reaches all of them on the same day."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Draft · 2.2",
              "text": "The Laundry is told of any change in the newsletter, which comes out every three months."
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
              "text": "Hemsmark answers every alarm within twenty seconds. An alarm has been answered when the call has been picked up."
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
              "text": "If the Laundry asks in writing for a setting of its own, Hemsmark makes the change within one working day."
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
              "text": "The Laundry decides what its customers are shown. Hemsmark does as it is told."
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
              "text": "£34,000 over three years, paid by the quarter. Either side may leave on 60 days’ notice."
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
      "subtitle": "What went out when the van was not there",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Nov 2029",
      "author": "Hemsmark Ltd",
      "systemName": "PELLOWBY’S · LAST GATE",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "contextLabel": "Gate log · Range",
        "text": "Asked for by the analyst: everything read at the last gate when the van was out, and at the press room shelf, from 5 October to 16 November 2029. Lines of the same kind are left out."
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
          "detail": "Tag 2207, for the second time"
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
          "detail": "All in one second. Tag 2207, sock, for the 31st time"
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
        "text": "Asked for by the analyst: every call about Pellowby’s from 18:00 on Thursday 8 November to 08:00 on Friday 9 November 2029."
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
          "detail": "The same again"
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
          "detail": "Answered for the 315th time tonight"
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
          "detail": "A young woman said “Pellowby’s?” and then a word"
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
        "text": "Asked for by the analyst: every washer door and every ribbon from 16:00 on Tuesday 6 November to 08:00 on Wednesday 7 November 2029. These printers do not record what the washer did."
      },
      "sourceHeading": "Washer",
      "entries": [
        {
          "pinId": "d19-p02",
          "contextLabel": "Ribbon log · Line 01",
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
          "contextLabel": "Ribbon log · Line 02",
          "timestamp": "Tue 6 Nov 2029 17:58:40",
          "actor": "Door",
          "sourceIp": "Washer 1",
          "action": "Opened",
          "target": "Tablecloths",
          "outcome": "NO RIBBON",
          "detail": "The ribbon was already out"
        },
        {
          "pinId": "d19-p04",
          "contextLabel": "Ribbon log · Line 03",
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
          "contextLabel": "Ribbon log · Line 04",
          "timestamp": "Tue 6 Nov 2029 18:52:04",
          "actor": "Door",
          "sourceIp": "Washer 3",
          "action": "Shut",
          "target": "Bakers’ coats, 12",
          "outcome": "RIBBON 18:52:05",
          "detail": "WASHED 71°C 3 MIN"
        },
        {
          "pinId": "d19-p06",
          "contextLabel": "Ribbon log · Line 05",
          "timestamp": "Tue 6 Nov 2029 19:21:15",
          "actor": "Door",
          "sourceIp": "Washer 5",
          "action": "Opened",
          "target": "Surplices",
          "outcome": "NO RIBBON",
          "detail": "The ribbon was already out"
        },
        {
          "pinId": "d19-p07",
          "contextLabel": "Ribbon log · Line 06",
          "timestamp": "Wed 7 Nov 2029 07:10:26",
          "actor": "Door",
          "sourceIp": "Washer 3",
          "action": "Opened",
          "target": "Bakers’ coats, 12",
          "outcome": "NO RIBBON",
          "detail": "The ribbon was already out"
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
          "reaction": "Mr Penrose wonders how well one ever knows a Brigadier. You may tell him that I knew this one very well, and that he was in bed by ten.",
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G4j5CeV6hkebBeBVwQaTB/cchAz5Soo6p3SsJVjvR46ammSwRYULhzKCOFwNpQOPFpMQnC3pJvZ38zTR3H3Kbxon3wzEfRlGthtHSc1YjQvLWtYpyVmhKoJHn1FV2IDa2vrLmmmhUdRLjyrSdbghsT6eB/O41H2hgscCg9F49RxMI98D50TUVb0a5lP3JAA1rZa6J99kdHXtBi56F8QpMWSYZo5vx0yALc1q6lM3NNTpwS6yb+s45OXRQrt+XoxVeMUYO+pP10zoCbFezgOTgMxJLRa6V7sgZFHBO//eD9X4RJi4avp/72j4Rfl6jhaOFZAphWbzPsIs8D2o30OTVnogzC39a9Ny90SsQV1mvguvPLQY8Du+1zZduWBUg1sTx6NgjDHdRv43r8TJTNgOIu6jjBVMkFf7Ft8EpcCAl1YeL78c/HWRJi5fgwnNWI3KmlfbNMwchHKGU8N5BcgIy6OqI7d4mAXFNt9S2wikTd1alh/uSdAxyTfWG+6JSMBZWT/uP+dw3F3pW+IL53i4UeE6tneqUORRsXLDamrpWciRpQqGU98VyUzBUv5rpzSgXaU2srPHMLwZ7AOC0u7lQDFA7S6zS/tEsUnBXoZzkzzoCIk2okf/FaQJnX92zg74qKR4id7GC/903CjoRrY/lnygNalGwlLzBNBE6Itywk8uKOgxhRr6Z8dV4EH5e4YjrhjYHPlysjPnQLFoXNNH+6qSZblp7W6Ce8cwEFG1SrpGkmGo2fUq007XNNDY1It6Ai+KCOQY2VraE/ZYlBGQBqYfsiCoVZlm61eOaVXwAMuSsie3VckcoDOrY4t5sFmlQo5TtzHQZdEz1jvOlRzAERVOowuzaNwQ/W6zW88ktDnFBscjq22NeJRenjJ+3VXlnb3ywl+fGI10oY63T/840DWVHgZq2l34NekH3p8LyG0YackyRluWSZSk6UuDdrNFvVCAE/JC8jWQFMgyUv9KzdXtWcgnm1LydNkknHLzQuZ1qQGwP5cDsm2NANnTXocaJ2mhSOh70lK6DdQYiGOPNvcJzWTNE/sSr6G5YEyvA++Xk2jYRfVjyxbD9PxZkVeGs59Y9DHBMpZq5gjx/BTWXl4Ly0CwBNlW+kfCWJQVsRPPGYCjCJiNo5xcCJxZ6HnehvJ7wwXIVf1O+meSfbC0vaejC6tEhCnRd9Zbys14wFkhG9cDlni1SbF2thPLJCAU9HOCB8MAoDn9cp43Mo1Vld2VV78iklHxdYlG4uOjSY0VdAKHOooAsWSAAh7rRtU8UBnpMuYb/3zFQIhScnqH3PhVxSbKNrdQoESJO3vyFsCw+W3ZQs4Kw3nIKc1aljOTRMkJ/X6fN+NA8DH12x//XzMMoQnVXt4PqwD0bdEK1krGEP0RlFr6T/MchHz83kq2m7tQhVSME8tOwyD8fRUWy3bz5aholH/GZpZR4S19y0pya98M2E2JZsJy6jHM4aUT/kOPGfgBsV6yGottaf1Axrbyeosw9VlNXs5biwzVBQlOpke2SdA95SrSX6bMTZB9BCreL68Z2A35Lq9biw29DYgq5yu3bOA5qUIue1OkSc2tpFvLMsJpyD3tWn5X/g3skJEb4yrndbls3Dvjyw+QaFF4pAPTQ8oBrX2gD5c6tgztWNgWuxLyeFFkgX87jnLYqKw9rV7zUqp0GEHMRjpPo2CcGYVumDxwwJkJ0N97118XEP0J5VrKC+sErVnBepMHwyGIcdlHtiOjSYhYfIMS7pOvVJlhmXrXf/tklBSxGoIvjgjsbekmvyfTONjYVOcGByu/KPQBzELqE/cQoTEdTtoLj0XBWcBCy1/HVQ2ETMo2u2biaNhlzEuLBtJ1uEWhRj4b7nG42Pk3l27emAyJVeQb5h+DCOhFxU6yf/sJjWz1uq5u+wyQYZkLikpegEHVhb1Xii/fYJF9mULPR/8AsGiZRoJfm2S9Jekz65ZamUgpKXVCxlvfJLF44QbiY6YE+RmBBspijnjRZeRjF/IWlJy8yZhro1PnRJh1kR6WE9oU2B3pNu4OxmWBANnTD+ZntzihAImn0ma+HdQYhGePNvc9yXTNE/cur6G5YEyvA++Xk2jYRfVjyxbDrPhQsSaCMpsUhCHFD/IjiwyM2BzjSxJn6zz1ScFmpl7jFOQVzVazG58E5HHkcvZzv30U9Uirosdnx1ycEc1qbnLSLbghvS6OQ/tcxGiZZsJDpuV09RxMI98Do2zg5e0H6zMqOKFEoC7LYp5YQUCtQuoqasl52cGNUrNqolB8Nfln2muLONgwmVqCf4I09SWFDvbaaoxcFSnVXtZDzwn8FcUK5zOCBMQdvTf6A9MwsESJU0+uE9zAlW2tM/tbx0TZYYlmtlaHRKQBnWq3N6Mw5Dml2x/iShMQuD3pXpND+3CECeUWvhrGEPzUyFq6P7+cnGwU83rW+qPImHXxCuZnrlHYTaUKgivXHaB80Q72E8IItdwBwx5Geu8A9AX9UutL91zIEIVW+gaLHMBdoEOmc7JpldgAjoaeZ58p+VnFRttj43i4OZUbmjufRPx48SLOW/6QTZB9FXvuO8cEiUGhavZixzWEGflSvjfDAbR9hVKydk6AQf2VkX7HWsJpyHnFbs4H4xCU8dUTqxM/WfgpmRJzjnbNDDQV1AOLQxuJ9XjpEtI3yzjFEOAqOhuLILBZ2FpbxlbQlPwhnGKae9Z86GWJSpMH13i0Hex61zejIMkJ7JZPghcvFPUJ3VPaH9914H2IMspX+yCYBcFPtiOHQMB9ac9H54KrVJw53RPCe4dMlUXhJpJKogDUjOA+sm/rNPDRJC8zGmfPNLwE0Cv2T9tklBGRT/4vjxn4cbE/pl+3PUXsEd7CinqLLOh9iS6HaupMoCHJcqZTtzC1PJl2nl//6EWIYUV6+kbqIDStEELzHoIExUS0E7sr6hXxReQX02NrxVCY1J0vzzLCachsjCfuBvZljUyRG+c+53W5fNw748sLhGhRZKwD00PKBbl9oBeXOrYM7VzMFrse1nmVXawqAvoDncWgmX2X+1PzaMxw0C+616dpmEWBXppnviTINOj/dsJbQihgKeVyiguaSGxp+X6TB8MhiCT5yv5Xt1DtWVjLe86TowmIrc0KljfbZL1FiSKaX8oI8FnFU/Ijnx3p5BiSXhY36yzZcNna2nPyWPhl1AaiO49x+HGxMuZDsyRZnH3ewop7vmDsYMF23jOHUKQ8vHbvO85wnBXNepsCg9Ed4EgReuoXrkiUEdl601uLJLwU/UqqN85Q5EylBqp/WkUJ+Y2tfq53gVNDmYRihmOjONl0qALqR4dk5GjcYgc2o8lNVWDZS6MS0nH0WKAL8nLOTfUogTO7AoMx9RyAWlPfA42k6TjYaj6u85AlacgH1zPGPdEAkHL3dqYQlUi90n7KelJ92EigF9K2z6XoSIRjska+XYEQ8Xf3LpMVyQ1QO7cqoqNcnGXYU6t3B0DNRf0C4jKbWIB9gDaiB8Nt6dRw90sSI+sEzUmJf/5r9xH9MUkmwkaLfNhV5HKCBotNFMwQ/pb7b8d08EmMfppDz3GwVaVq0h6acKTAwC7eD+b1UYhhRRL/Aoul0FC8H9YahnmNNPULz2rPEfkwrGeCTxuUdZzQ4Ge7a+4ZmUmII5dOggyhPMw+4zqWPcEt8Euu7g+ACRkY5RunDu8BvQzpr/c7x0zALa1u7h6+GEldmCoS+gOdyaCYuGraT8s07HXB/rZPz3jILflv2177kJxE6Atv5hc/PLxZ0V/aX9sQ9BTFYqYS/1SoBbEC+3P3aYhtWINj49KrULFhBV6SK4Nw3CCxMro3oyyYZOg2dh7XKNWMBcNuFnv7QeD9kEImT68UwAHgBvZP7234AZVmk2aLcWWFQI6y4nueYIhllUbaLttQtAmkT5oPm2nQJfUe2h+n2Wn5XUEK+j7aSGR4/Zb2S/8kyBX5f4oD7lCkOZkWx2oK7VXokY1XijPrTcBdzTLWZoIE2F29BoN7myD0NZgKu/pbwQwUNaAK5nPKQPBN0WqLM6cgyRkBat5Ps2CAQcBSW3J73AjgSZlmr1uTXN1hgUKLB9d4tB3seoIX5xHUWdXbH+JKExDoPfRK5nr/GMBMxQKiS64piCXBQ7Y/h0GIcHz3U5KT+0ycVMlm+3+bQM1F/VaSPqIIcFnENr4j4x3pwGibSxJnzyyoGZRC3k+7TcQJuVv+E580wVGpVv5DsmldkES7kr5Ll0CZWZFa/neWRLQ9lH7WN5Np0CHVOvZa6olp9ElcG+4T3wHayvAPqxr2MIA97BrGA+5QlHXoVspuftxDVpzIP4oz9ljgeZF32heTELF9xQ7uW8cl8D3pQ+v6avRlEIn4CrJr5xTgabBalhODVfw5nCKmV/pwlGnFT2PTQoywjCXZB/5D5yTdYZVmlk/XMaEJbVrHN6ME6F30+x7CDzMsvQkpHppXtxngBflmthb/ILRw+Vqjc/douHlhz/vLt/tMnCjJZtt/m0DMcLFKgluKCKV5jQq6NtdY1Ngc40sSG+tc2FmRJ89L60zINdFK6xufJPRwtU6/V9tJTflAgpbnb45g+H2RLvp220D8JYFKjhqaeAAV5CaGD/fZEcQQEWLKF8MZ2FWlXqo+x2CgMegjioeqUPh1wRuKNnrxDciR+U6fY4d45DWYYoZD/gS4RJlagm7TJPRA1VrL3h/BeEEpsQ6vS5dUoHDhfv8ChwDECIkaxluLYMFVqW9KzhL8rPxxqTPKX8tAnDDZGpID1nyUNZVunzf3PIQdodsf4ltCEezZwV/ay9sEwGWHOQXjshiEHblHtlOjGYg4eNpDk5efeYgxgWaWd/t14UV9O4Zfn0WgfelT8i/TGPXNfcNuLjfLMeB1kELSX4ZYlBGBV/5X2wTIYLV6sme3UUWBQI6vqiO3VNxR/W6vY4dkjQWletcLk2zIZMguozuH0WnRVHgid0LqedAR2RrSTs5ZjLmpU4ov20SsPKVy2mZ7xHDVqY0i2yaGEZj5gXbfTtoMnEGVL6tK2zjAIfE+K94GkfgBIIQC736eFfV46U6eF5cQxBWd4v4b59S1XOBjTvsLlZmZZa1Wil/PLAhlkRYWFo4VkDyUO4c+wizQBeTPD5JbGxj4jdEaVnP7bNSZwXrWo+9VgUkVp4d7o1iEfBifR9ejv+i4MV0C5m/fWNRRcQLOLz8Y7XC52gcW3wzl1FiDDhYj3xxkeYnmygvnVJTxgU6uv5tt8TlZh5dfu0112HD6spZTmmmhUfVq2kePcbk0jVquS6d0gTyYLvYv9vhE8VUdZvaTt3DUEdl221KuOBjc9CuCL7dIeCWtWo46TtF9lfUNf4MKw8QZRQXv7wbmDbV1lUa6t4c8/CGFHvfmBqWMBEm8A4tDE1S4HcUS0geTPKxUiXLHU7NgtB2dJxbOTriYvCXFdsYPi1iYBNkOlkurMZgtmHqeY7Nk5Gzo12/Geytl7A2pX9pXsxjkUfUWyifrCbkhuRqST+9w2Eww21Luk69UmWHtYpJr1yjcFaUXhlujWJ153QrKd58M5YgBw1oqOu80sGnNC/4bhxjQfIU65xuPPLBFoUayb9skWZBkjrOqI98giGnlaoIu20CIFIVCyiu3MdB95RbCU+7hHMANMQ6mGuMI3AmtbvYWzgGMNdk2nhPfcIhNtZ6ebhbxeNT4odqec+8M9RTJMvpj/gTENaUW6n/nAOUl9Q6m2kbVSCkp4Srmc8dU7UndYsomh0jBGZEms2K3ePAEiVNnxn7M9ahNjS/KC/58zC30RuInknyoDfVCwn+WJNwd8OcH1183eewtrErWY/tw/E3UMoIb+zyxGPBjvleTFIxkCAdX29+XVYEIwfrmY+oJ2PH4Bhp7zzDyclLSvyebOP3MFNZeHi+7FMAY2VraA/ZYmBGhNusbqzX4DbE/phe3PRHoeMOSnnvbZPlgwd7fY/tAoQWAfspDnyzMFPEuwkfOyVjAfTUf1wtDXdh12VbCCscIuFT9Oo577lCUdbRvg1tS2Rn5gb1WhndXEPwpiS/TL19pjDGlXup3x5DhLLwC++ZD9BlNINwCom/j5OwE6DIrO5ZBoS3IY6dbQkGsQekra8p62MCMUbBro1NORGlY2UL+K5NtmBGdM9J7zzyEHdDPBsJ7KigsQd1WkkfLfPVYgGO3B+ckwSC0F7ZTmwScWBX+Q9urumysMMkG1keaYIh4sQK2TppZ5XnhMqYfx0DNzAH6VmcbggCsdY0K8l9HSc1YjRbCFr5lmViEeuZzs81JgUm2f6J+zgH8GIArwpbqTKRlxU6eM6co9AnIL78DZuUFiHkFZs4Pvkh4fa1e0hbHELg17VeLerpQiGilBqp/W4gAnJHlTo4r3xX5dbxSt0//ONA1lR4Gatpd+DXpB96TA8htGGnJMkZblkmUpOlLj36zRbl4gdfLW6MQ5GWNU1+eZuCpoQSBsupOwyyAZclTskfPaNREoTqaE8t0wBjo/x7CZwcspDmESoofwkiETcF6ywf7BLUY8SeGHq8YtDwQw1d7gqIFgEXxCtY3k0TMGNlGkjfXNJlMkGv7Ft9IzeDo0xMbQwIAxQiEdr8KtlAxAI0Snlu7JMBV5VaaboIAUXAI7peqQ7NclBTBIupe28mIpLx+vkaSeIwV9XfWW8rNKMBZXQb6GuNQ5AjMSuZj1jCkOaAakieyUJAgpQqeUgv0SalkmGbKK/dk2XShjrdP/yS4IdQDy3ODFOUllULXxgbFaCQ87RLeAttYwB3ZSo5WhwjAHdlv+g+zPaRZqW9j0lbNkIxUiXaST4sZyFHdEooXzxmROKky7mOjMJkAgDejL1cCbbE9oAuHSs5AxRiYBsdGqhB81QxjvkOzUJlhMcen48arTIw53FrHf8dc3BSxVqZ7ygj8fZw2riObKP3JTJN+ByuzQNxxxEKiT4ZhxKmhPu8bt3SpUelSsgerfRDMEP6HqluvLJhd7WvKP98JsDGBbo8Lg2yYIMAm6kLqwRmIDTE+pwvfUMF49T/SNs98pDmhV4NK83TlcflSx2pW7UXljb1/imvfVMQphXfaF5MRhF2lWrZK0yi4GYFL694C7UgBINwC8m+XTMAR9RKjOu9UtE2cE/IbiyT0QcRiMyKuMZi5KNRWixqedflp/AfvM8Y9zQFVjicG+xTADfnSJsqTLxz4Ad1av0OjTNgJ0SOGV98c2SG1bq4js2ycIWnPR+eCq0jZYZVej3/zXIlF4SaTf5MckEjlLs5z7xj9kXXDxjYT/gjcHYhComveWMB9qRLvG5McsVGRI59f/lk0xAz+rvYiggnACeFrykPnFKQ0hWLSN/c50AmtHpsL3uUBkV0tM+5bw13YDakKomvjJM0MzBLCH68AoDysPmaGt8VQmPCdL8s2wmnIbIAv7gb2ZYyJbf+Tc+Mg9DTcY+M+cpRcPBHRV+IX+338Ta120iK+BGQ9sTP6b+MhpAmpDlueYsmQ5DnJIvp/1zXILd0i/wfjaNUJ8UfSZ9Mw4TDgr7rzVxss4CX9AuYXx1npMSg6l0aaLMlgrFuHe7YV7VwZjhrWoqN9zSD9G4MewlHQVPRfsj7aaalI2SezfuNJqIFF8lYDaqY8oQyAS89DxhmBBcRHpxK6KOkU/EbnEupgaMRRm8+eLs4pwWjJb48C7wXxZIxPki7iJeR0sHffOuLICIFpUGuzAxZ50AG1dtZ/iyTJDJX3gjK6GYAw4AOCn2vFUcmZ4Uqee3NciDXNMv4fpg3tdRU26jP3ILwF0VfrenKRSCBk7SrmBtoNuUnBZpYnt0nNGY0a61OTIOlVhUtP1g/cgIx8iVr2CsNM7E3MRv4Lz3jIBYEf0h/3KPgduJZ2wpMuKNAw4C/a//MY3FHRe4QMfOgFGVhovfBSVIwkdNtS34uXJYgt9UKSa/N0kUWVP4a/0zS8MdUCxjLWTbjhTE9iWmPLHKxp3R/+d79giTDcR/4nkiCocaBy6gPLKWnoVJSZKYvGYY0YgH6GQ98MpEi0fp4zsniAFeQm3i/2xVmMDBEK0jvzXJFBsV6yC/ckyQWtOp8js0S4VeVDimJm8WzskeVTilv3UPxtrGLeD69QkGygCmIz7yi4IeE+/tsLkFw0ZO0O0gfmQKxp9Fr6C5IE5CXAIuJv40i0HexrV/JGjN2RbT1m5k+LMchdwEaqN4NIjT3pbp4Tv3TQMbnbQ/JjQwnsVeUC40P7VOR9/X7XB7MkkHHtaqI6llSAfFTLF5OGq0jZYflOxiffLdhAsQq6e8ssmGTRZtIjhgjl3HXDVkZj1jHgmflX/nvnUNAAhSLHGz9p+M2xJp4FgOq9gUDSrq4+iyzMPYx+hl7bYIkFiXraL/N84HjIJnYe6vlJ0V0dCtJH93HYEd1f4hPjLKRU/VrCH+cYsEWRQ7tqXvVQ3Xmtfq52y3jEbMk+kmPjVJBEmRqeJ+o0oAXACqP+UuENEBG5PupfknH8TdlLxmOnEfxJqQbCTrd4sHWtU0rOEvyFqFXdVsJPinzoZchGuhOTRZgFgX7qK+c11FnV2w/ySxdk+QnkSvp/r1zRYMXiphL/KIx1wUL+FqcItDxo3kP/l/N5iCndXtN/z2jkEeAGoi6bLJl5gRbnJ38M0YxIizsSE/tUrHnNEq5fqmHE7aUCrxvbAO1R9XbmQ8MkWdx93qqWPoss6GWcfu4u22SMWIVKnjPGeOxl0TKfC+blSZAQEXb6M7JIiGG1drZH5jBETcEGwifPZKFw4AeKbkKdVZSR+U6OMstIxBj4YpZ6s0i4SY0Cnmu2NNAhmAq7507FED0Q7ZLGc8pAwB2wWpoTugTARbFv+la3PPAVyVt/2gvtkKxVmGKWe8ctyDH5U7I720SMQKF21g7zKPQN0MdawlcHMNBB9Eree5tA3EmgMtYTzyjFIZ1u40qvIbgFUOtS1vqj9cVo+FKSW5tQzUzYDlYjpgiUfd0W1h/DRdjYRNd6KjbvSNx5/RLrQtJQ/BXJV7tWwnh8GaF3rz6DIU2AZO62vleHdcFoyXL6Z/9wcAHNLj4aqhHYOMRntwLb0VmYeQE+1gf3iNwJre7zUq44kTC8X4MS83SAMaFa2qpehRF5gKAHglb+GZF0+GreS78QxC2dApJvVwSgqeUOz+6OxRRAjf1H6yM3tc1B5VbKJ8dU+BG5Nn5j5+T8cZl/Y8JWHJTgPS1yh1KrkD1Q0UK+C5M8yA2pSsazw3RwPajfQ5KfF2C8rfEH0ysTvdFR9RaqE888qB3FQ78ar3SsdHnGcte3nyyMbZhTq3frRMRkuDeOc9cQOC3pOqID6zHgsUQLkxsa5wSsURUW9kfnCNAtuU6av5opkVl9v57bNlwYhUnvmqYjk6ycUc16mnfHePhhVWr6WqoR2JHJdsJD0t18wFkpO+4fgxjMCcVO01uLYIAp6Tq2E+tE/DylUsJ/WvV9jbWxSp5yy2TZfe1a1mOjELwt1AOTc+MQ3DHlLsvmctGUBC2hNttCskhcbf17rzOjVfxFrRLLU5d05BWdUluSZoyxqHnRdoI+w3j4ZZFzsgOfLIxAoW7iI6sw7Qnsik/6ew8IvTjhHuIT23ngscEiohL/FLQV7R+2V55tgVlQ63efl6c8QHXNFv5GwgnQ5ZUapxabWIBdnDaiA+Md6fwdwwIWZu5RsUmRFuZTrmHE4aUT/jefcKhhoT+XV9tJTMwAlobmI58tyF35b8oz+1GwDblaqh/qeNQFwCaaH9LITZB9BQ6nC+tMyUHFXr4Wx2CkEP1WjhfuUOh1wG+DW1LZGfmBvVaGd1cQ/CmJL9MvX2mMMaVe6nfHkOEsvAL75kP0GUUg3AKib+Pk7AToMis7lkGpLchjo1qGeLUQ3F8ajxfVoaB8zDf+GoIhwVDRV/dSsz3ZaKhL2ia2ceBIqZZHN24bPIxJ0U7iR69s3GDMW46D50icaPlGhmf/QLFoCO9W39u/YLQp2X76Yssg3An9Est/yyi1edUG9m/iCLnlTYIbS2amCYUQmBO7FtJYwAmUBq47niC0VYFnpm/fXVHYCd6erl+7LcgVkTbOR8dk4QWNepYmmnClBZwumje+kUHU+QAjhwPHcIhVtRLGT5pYxBG1VrYazhHpeJReyk5iaVGQmMGDgkaKBfQ8iC/SsoIMkB3ZOqZD12TUGewDgtLyiWwVKcEy3heWQKxp5QvGN59U6FCJNspH72SdVbFXU/JSuZCMIIky6k+Laflh3X6jB9dcnFihKvIi82zABdSTX+ZnDijgDdly5hL/GPRp9DLaJ/tJiGHdXppntlTcKWHHNu/+oyC0NYFW1tvaabFNoTqLStppqUjZdtYfcxik0SQuVgNqjjyhCLhKC3rrTKRxtQLGH9sExGi8G68WzjAUhUG7y+s+zj3IfYx+mkPORLw50UbKH+pJ0DHJN9YPu9kB5DwRDr8LxwXYDelys1uXDYRV3Q+KG99MlCClZq5ST/RJqKHEZsZfnxDMaW1z0y67FLhwrE/7cuI8sAHtrvuXR6mxGDioU9YKmhX1eOlLg2qzRb1QgdfLW6MQ5GWNU1+eZuCpoQSBis5L52nIef12ghOWfLwwoXLuZ9Ik2A2gywLCfy8Q+EWxer9y/0zYSMViuhvrSKg1sFLmU7MxiFxc41bflqtgrCnFatdGwxXoKLlKuivTBLTdwD+bL/MwucwEm3oGdodI9AGVfsd+ognNAI1G2iMvMLVY3Z+ucso4bY0Bm5ubZ64hmW2AP59rLnW4EeU+qg+bfIARzR/fYuJhcchhAU/uW994yUHdXqtblxCAVP1Kqjb7AOhMpVqOIkqAQf2VuG6OW68I4Fnxf9oXjgSUQJlWhivyNOQh2Svr5h7hSFkQ5X4XetNMsFEpTsJ/uz31cIHq7h/3TJxEuGtT2k7YxOR4iTLqTsNQ3DGJdqcH23jVCZlGghP/MMUJ7IpP/mcfPewN2VvaE99d4F31Ns4y/0SMbPkeokv2bYjMCc97y8u/JYgp3V7OX99x2ECxRpI31zSZQNgH+iPbBP2YHNdOnmf2AYiltEryB/vAkAmJVtonsimRWSXnr2aDIU3IDOKrowaD8NwJ1XKbUttMpAmBKtYeo33QafVu7i/SxE3MYUUSvh/ySNwM/U7aF5skzBHsGtYD72m0dKVijmZ66XnIkYlqm2OLfMxR3XPaY+IE0DyoCqZDwjTIGd02+79OzXwEJcEe80uHYPgY4XrCIocAxFXVNrJHpkmsIXxaU44K4KyxZOGOp1OPXPQ9lE/bD4MtmDGFZvJm83T0HOiXG4IfIwz4Q+rJPg7/APRV+XqWI8cFiGH9Hvpn6lSMUVjLc9vbnmy0WMkK/3+bQM1FnRLiX6c4sG2bPXHDmgjRjHjLSlsi3gCodY0S6gbqMCjdaA7vXt4UuRD4e5dfmiwM+AGfx6Neg3GNDPU/iz7SdbggxCOuSuI12MEF0+cD2s1J0VR4Ij4r9kjURc174gfDfYQBxVbWN7NEpXGBb4pyZpkI3d29YrZb2xX5fVFG4lazONAsmVaCf4I09B2ZVv+SWtBcNHjcCuZzykCgaeULxhfWBOw9mCLCR9chnV38WzbGDvys9CCAC8IL42nITc0ikju3bIxDqvk2evMcgD3gzwbCe14ovCn0SupHq3DwEaM5BeOyGLR9wFLmZ5dAyEhk91bWoqN8rC3FZpprgwXRLeFO0mqqAOhFhWbmat5gBTShy09XcttJoRzQc/ZuognwcMRD9u9+EBS8vWPjAr8oGJlJ75q7Kt5UiRicdj9TNkyhRORK20rCceE91GeHP6uYGMip5d/fA9Nc3FD0I+qL5yWEAc0ewhb7DLA8pRaOJhbZUN2tkG7aXstdwEWdVtJT+j2E5b0ys3vvYKEliSrXllvBDAQZ+UrCd+NV/BnBXpczo0nFEfwSl1v7UJgJxGIyxkaNkJBJlUKbW5NczDDZFqY3kzy4NZlv0nvnHMRE6P8fj18fLNw5rErSR/Nl4An4MtYn6hiwBeVy53OXcLB9Uf5Ll6//PJwswDIukyZoyQTQMsc++gGRccBzqxOWSaDRfct7U3rbSaEM0HP2bqIJ8HDEU/cqgzG9BIEz5w6CWFHdBYum6y7qaDytNE/CU89AoQzsdlY3l2yAFdUeywuq/UHsSQAqukrSSMwZ6QKHW5cUsBDEGhIHw0G0TfEHijZ6yRDdsa0uynfzFcAt9GKKZ7dVhC2NOrY78wjIMNVWy853wUhIPaVu6nfLJfxp5RfGL7s86RmpHs5GjnjQoLhjU8pO8IzgUd1a21KrkcBwnBOGRsYtkTipa5dix2WVbOHqR9MaRhytTKBD60vaCa1thHPDDs4QrWC0Zvcy6l25YH2ODuvS6jWBUMF/gzL/IZkkuDeObtJdlDiQb/sW3xmgjXiCH3Mi3gDxCLx2vw6yUfU5lEerL8phmViEercSyl0YjSXXo6JKyj38GIQ/wpbqTPBNuUq+R7c12V0cLsdKo+0MiRgZ398D81zQCdle+uPDeMwBrT7SNvI5vM2dQ4pmXoVQ3bWQbtpD3licaflu5nOmBIxB+AryR+Ml8M3RGs/PTpFhEGX5MvNL+1S1SbFO9ifHJMAhnCKqbrcghECJU3/SYo2QmEmxd8pfknyERbh/stenaZgxtRqDN88cwQnsl2PWThMI+EDhUuYK/03gYZEGjhO2GNgc+RqSS7pUjDlY92fDs/pdiGXxS8Iz63XYWbVek3/LKLRM0RbmbtdY/ehYg34uE/ox4IXkQvoa4hmBWNRH/h6LDOwB5UKzV4NVffxUz6Oqa7NxyPnVSoZX3wyeDgaa1wvrbNwJuTbyM/fZBcRlDCq+K/ZI6EWpcvITogGEAcULinPbRbRBoQKyehKoQZGFkT+KM+tNwHHNUutH4zmE3Y0+7k/XfN0U1Q7Ty06RfAUppR7ud5NQ2HH8WsILy1joUZ0zw1NnULAwiTdP9hPcrJFtuUbmTsMs6GWIRqo7znysNelv0mfTIO0J8Ocbi18zFLhBrHPa1/tEwVmVFrIS/0ioJahSkiKnFKxkdNtS38fqXYhFmFqee4ZghA2VVtZrogiwRY0P8iOaCO3hTMduFmPaCORxlR7qA/dJxBW8BuYn32n4HaF+mm+bJGjMHP62pk6LRIVZ4UKXY7945QXJcqZDtnjVNdFy7huizVzAeSgq6wvDHOBRtV7zW5sU1CT9IrYrx0DRcYFvijp62EHVxY1emkfzRfl9fSvaj+cUlEGVJ6JbxzC4NNUes84GpFwsEfgK3lLbENxc4BeDZocAsRmMIPHQRyCAbZdg2Dt73DC9bdVmh1uTXOwpiSOyY4M0iEShfo4zliTQMfnbE+ZPBijoVeVmz3L/TNhIxRKTB98cxSHZRoZipwSofVjjV7veqyCsWcVPwzquBY18sb66d6cYxXnxMuMn00TFzF3DfjYe7xDcANlH/nO3bMwlzD/+n7Ig/GGxOpNXq20UzEjKhpNvj1iEBdU23nLbGJARvH7WN5ds2AnhQ9YH1u1ZjWQRktI3qkiUVaxK3g+PfYQ55QOKJ6pQ5C2YVq5TWp1hyJGdUsJb72DdTMky50f/EJF9xSqfe48IpBXEM+sGavFURGDtBuZ/znH8bdha5hfKBLAprWK6R/89nVVZS07ORuyU4FiJeu4T9nyAZeFbsgPWfKAtmW/jN6MZ1EXsvk+Sfxd57C2wSvpH7kjkafQymjvHDYh57RrTc/tAuFlhxzbv/qNImWigUlsuwlHQFZVWtmqSYajZ1Xvyd/cd6RhI81o2Zu8N4EX5Rr5f0iXNAI0+2lfaZbUY7fbuQ45gMMQQ+obiIoJRwFXxeu5XG0D4VSFvk2KrdeVwvC/nA/6BadBJKSb6y+cAiOXsQ4tT0gXBYPQrggfPELB99ZaOIgppUNT4oVu/IoJR8XXNbtZT81SAdakeJkuDuMAh8T4r3gaR+ABk5GIOvupI+EXtToZjgwzMDQ0SqsfvVLRBsWdPDkaUwAx9xGuitzZNwGXVSqZH13iQObX+4mdXEJQN5IuPxhdDjPxE6CI2ts5A0H3pJrYj3yS0MPA7vlODSKlhacdn69OvYNlooFL2a9tEjHC4N45z1xA4Lek6ogPrMeCxRF+HGxrnBKxRFRb2R+cI0C25Tpq/mimRWSmrnusGXBiBSe+apiOTrJxRzXqad8d4+GFVavpaqhHYheU60jrb2QXUQUUa6lvfAL1w/U7aSsc8uD2tUo4vqwSwQKUeni4O6QnJpb1W2i7LENRhzSrKY4sZhHH9ArYznyD8cZ0uu79Myt/dKcky7nuPUNhx/FqGe6Nc+BXsIv5rpnCocdFPas5y+Ji8JdlG3hbDQMBR/Vq2V6NAoESjcVH68yCcHOiPd9JLW2S8Nd1b2kfHWeBtwQqCG+sJgRDxYpJfs2SsSGTzUxeHryC0WMAzyt/vfPkssSLXf79FoDWNEqIr9xz42HD6XgoXpgjkeehDu3qqGZUxiVKyS7cU7Bn4Q6ZTs3hZ8Hju96o/qyjcTMFC02OLZKQwhV6eU7Z4yAmlHscLuvlYwFUtS9cC0kD8db1O7gsPJIBJwSODSvPkoGGBAr8DWoF83YmtJ4pHmljgeYRijgf/ENV9nAr+X8MIrSXRMvraS8FoFGGlLuZXznn8mcFOjiaHILEZjRK2brd1pEmNO07ORo2QrW2FUu5j53HxaOhOpl+jbIwxrW5Of89wlEThs6OvV18UuEHtXn5S9iHoSfk/s066EbkpuXaO17cZgQC1x1KW1p8tySTAa8pugiXsBPBTjoqqALQZkQb2H9NYzeR1yjcaru8U5BnMQrZf50iJMYE+mxsrHMxF6XbuRos5XdFAgrb6T69ZyAmdQ8pXzxT4EchPmleDRMRt5W/WL7vZRdRtLRLyRuMY5Xj9msJOxwy8EP0e2yOrcKFxZVK6bn6AQYGV5G6CX59E4CzJMudHvzjQRcgK8n/bBOQp5Ta7+gP4VGUZgAKud48I8F1FS89ajyDESZ1qonejLcwVnSMX8nvp0fVkuGqKf/vY2CzQLl8Poj3FPeA7mz7CLPFIte8OgwYb3d0B9Sqac/tw5AnhDr8OlhA0aclXtj+jMMVoCO9HjpOubJRlmU/Cc89Y4HngBrZDpyWgfY0ylxbXDNHJTJN+FnrvWMBc2UrCKuMI+THJWtpLhwH4deRymk+SaX2BQOKrqj+rdcgJ4VqCctsIvE2RaqM6oyzoJeVv1ABpKd3UbTU2zlutQ1u0xEKXa6o4yDmpUoY3X0G9GK1ysjpOhRn5hfQGyneDFPxE/CODToIMxFmhrrI22lwdLfBLsu4PgD0Y3NwC9iubcPhx5QriD74NlRExHvJvpxWkUdhrC+5X3FCsXY1Gh1vjeNlh0VKmPocspDmweoIX93XULbnbE8YSE2D4DfFu4l7/GMBN8AuOcs91gG3FBv5/s/CZYTHHU+Oeni3taPhSglvzxMgIuG5rd4pJxU2Qd78u5gD4mSn3H1du5/3RQc0ivnvnYMBhoTrHEuIoKA2Icvpz030UzAjKlrtvj2j0DZB+mkPORHABtXq+RqNE6TWhBsIvo9kNxEEFZ9cDlni1SbF2thPLJCAU9HOCM8ddgTjsX7tiGul5eYHkZ+KOw0mJNP0jmxK78bV1jWriS9cM9HXxNtLTJ8mMMDztStJP11X8TdlLxmOnEfxJrRbvU7M4sVW1UlvWfpWQvDWdKq5T/2ytUNle+juyfMgptHrKE7tohQn43yr7V2YYgQGtdo4L81xESMxbjhfDFb1koFuHe+dwsMxIgkq3fqN9zTj9G4c6w5XpTaVmxk+fMKQp9QrLLr4AOfhZwwIGG+M01FzZTvoD8liINeFL/kurJKlRoSqyH+5pGchcy5LmP48omBTBTu5PzkTgJYEvowPWSL09vRqCQ+bN6dFUeCLKM7NckBnZXr8zhyTMScEjv2KqWYV55XKyzkqASLV8oUvLMv8ZgRjBl+tPp2TETZ0ypiv3CMksvAID3l7lSRAZ0TbOX8pA5HWoWpYTkgT0Jegi/mumcJxB0X8SzlrgxJB8iUabYssJ+AzRCo5Tz3CMrbBzuz/XHIQdoINr1gJ7aPhBrXbjdr4d6WjNcqI/WwjFKJG/vlbmAbwpGZ5LKqKjeOgh+V76e5tE5Hy4b47bygjwReEn8pOfRekIbOcWPj+/WNBc2R7eX6tN9TGBPu8bj3H4DZV291fbTW3ZedbnmgKDLPQNiXLex8pN2Q2VQpc+4inZBPlm8jNOyQDJNfwi/0qyfJkIpEPTU9Zx1TG8V8sqylilMPRiyycLxHDVgOg/viKaAclMwXObFodF3TSR/5Nzx1SwFdEy74pq/WUZQOXawl7bXPgZ9FrCYodU3AyJ4v5js1TpVdUjZ55X3ICUMbBi0n+bacgt+WL6V8p8yCmlK9Jr52zBCdDnH+J7KzXsWdxKyn7/FMQJ5DKiVsYQ/NTIWro/v5ycbBTzetb6o/C0Od0S+07LaMxJtVLKaptItEWRBuQsVOyk2Hj/BgYf+zCwBNlGtl7jFOQN2T/+S7YgxAGVZu4ai20IzGDipr9ei2TwSMFG9mvnVNUFgS+aW4Nt0AX1cu4borxN4FkAKupHz1zJQaFq9gvnJM0FrTqOcvsMsDylUrpaZpFVzJGVJ4o/z2CQadhb03a7RMxBpROrEz9Z+Gn1NreXR6hUDC29Hq9L/3n8dbF60nqHRMwdhTa3U/9koESJb2OrQoyUtW3ZQs4Kw2D0dZRGumKOTZBBnS6CI74tvOUENkfTFlYcrUikQ+tL2gm9bYRzzw7OEK1goGb3MsZcfJ1oI67Xguo9vCCAA8tOw3GZFIVHyz6SOahokGfGZppZ4OlE0h9DH65ZuUDoSu8KsmyFaMwOCytmKOkY8EbnFt5hrTi175qae49xwTDJrup22wS0GZB+tjOfJJ01rQbCQ//ZHeBIESbeN7NozAz9FvYT0gmEndkimyPHBOVx+XaOO1qRRZCR4XqOc+9g3X2ZQs5ys1SkadEfk3vXDOEliSrvi07lDRAJ6RviQ89UxUmhDpcz1yToUZwiqm63fJgBsTpixjfs/aAhqV6WFsoVwDH5U7IL0zDINZVumDxwwJkJqN9T119fCNBVrEqKY+pIoGnBPpMOzhDAHa0Coj6uPGSEtcdSnvafLckswGvKbooF7AT0Q49OkxnpMOV3s3LeOeH9DZZqU2q+ABS9LHP2e/dc1TjsDnsblySoRLUionufJFnJQObGnmefKfFZDV72PtsYkDiFYo5b7niACPFqwh7qhW3UFQQqylrjFNwM/Rrmd9MJvQ2IKucrt3CILehf42J+nEH53KlSs2OfYPBphS/aC48wkHWlGsd7yxDINZgKu/pbwVQsSO0O2lrbDKBtsVbmJ8oE2EiJHuJKvkGsRa0nV/IayNjNZOEygg/WTcAp5RLiE8p18OVNl9omum3gSKmORvNXAm21PaAPn0rOQMUYmAbHRqYRuSncE+dH5hXtYKw7tu6bm3iMcMAzypv3NdhJtT+GM48doCnxMqMn81np+EiDHgYTojHg8eUf/lPHYNUxuVKvG9cA7AGVZu9Xj1E9xHzO96pjq1yETMFam1rTMEU0jXaeB49kmAmlHscCgjRF0RhYHq9KqkHpSewLh2+Gdc0MzBKvYqpk9TDoX7tif4wU6dDoD4NSw0mFPP0jnwK6NYxs2EOWOpZ1+RTdL6qDeoAdQSDcAscKgnS9CIRT9zuWRbEtyG+nWoZ4tRzMXxqLE9WhoHzAJ/4ahjnAlOhO8k+7SLxFtTfbXx4sxUih7w6DOhoZ5BigA+4CvgXorPQ60itjCMho8Du+r4dAwH1YykPvt/NIsHzJGtY3h1ziTjLiy3+XOJwp8SK/J4scoc19w1oqOu8MsUmFYvoa4wjgBZA3/j/GILhF/T6ab49YWdxEjpeqS5JghGX1asJfyyGwCYFHmlu3SOE1rQbrC7bdAMB5KCq+K/d94UEp5+LHV/BNBbEe7m77AJR19FaabgrIQdGtmV6eb5tM0X3RXpNHjzyRfdle6jvveOUl4V6ni075YEEp5R/iH5dU7UnFY8Y2h1j4fIly2lfmcLRpnSZb9n6NkLBJ2GKWf5NdyEWIR5KDzyy8BZFv02LSYfEp4f5q+1+3eewN0QbnQ7NMhBTFYqYDrimIKZxSpme/UNxYCf5D46ubCYgx6U/Cb88w3UWJEpJvjxmgYe1/8jPTBMjYDJcWUhejHeB93Sf+Q/ZYkH2RF/87D2iodblCs1bCPHiFZfurquqLUMwN+W6CBtt8pBGVM5pbnnj8Dc171lvK3RzAeUAqzg+uSLx9qQPiF/s8qEjEGi5y+3T5cYVSwntanXzd3b17ij/rPcBZmGLiU6cUyX3JN6JX6witJdEC144fwQwwPO1a5nPHfcVJMXrTMw9M2AWNMt5H/nCEcb0nT/5b3LTlbbFem1vPQJB1kVKjNod0jAWlLp4i8/B5CXRLjwtfU2DQWfVGig7/eMQB4QqbB78MtGHJR4dzrwDZaAjvVt+nr1WIRfBa4luGYJRllU7WMps8pBzRPuce19jJzUyDWlI/p0XgWeRCxneyWIg14AaiO49x+F3hPvZrv30RgUCChuJ6izD0adB+lkPPfbBVpWuaW6dknTWtMp4e6pVZnGQRDtc64wTlQfkGz1uXEIBU/QKua7cBjXiUXpp+UoVlyYkRasIrzwjkJdxrs09jJJF9hQ7ybtMwoSWFKv7ajsVsFA2gCr5PlkC8HbBalhOTTOkZ2R/6X4sknASJO1/GcsicmFHZQodiw9iZYZFSthfKfIxRtTK2Z9MA7BToz3+OShN4zA2wSsZ/6wXgGcF+1wf7VYh97WKHQqdQsHlY6xLf379UmCzJCuJqy1iMcbkSz3+/MZF51Q7jJ3c03cwQxxYDK69csATZEt5e4xj0NYkT/h+zMfgBlWemB69dTMx855LmU790wGXRGMHgPwmwRYFijwv3QMAhuCTdiBppSYwMEWb6H9lDW7TESjJ70jDUAeAaqie2UIxMpW6OXk/NZeSRjT+7Y89g0X2ZQt4WsyDJfclC9m7iNPQdxArPi07ReAEp1TazS/tUzAjYWhYTkgRsDY0Y8dBTPaQJrXNOzk7YqahhtTbyCsMw9G31C4sHJ2mYLex64iP3bOwt0MZPkn8GKLwN2VbnQ+d0qVmVEpIjthjAdfE3ti+zRJhMYNJy35eTfYhFmFqee4ZgiHixDpN/ngjsLZl2ugObHdDYnONKWj7vLK1J3XrCG8NMjTGZAq4OiySpUeVSs1eDbVXhQMqq+iePWMRMwULTY95EvDWhRr4GknjUDeAm6jP/2Wn5XUEK+wurdNBlxVfiE/sMsQXBA4pz20W0fZkCwjtjzfnhmZV+72OXXI19zS72U6I9hK25Hupu0xC9JdAK4+YvwQwtKaFWxhvXYfxtsFr6K541/CWwIqpzonD0da0jSs4O0Ni8ebBbyovjachxkUKqVocwnG3seoIX93XUWcjOT/JbRxD8QYRKylfzbPBNiDLaJ/tJiAWpH7Z/8xjYVGzbC5KTrySdYYV6/iPyUdgJjAbWX79FoEXpI/IDmgjx5AXD6jZnogggXelywhfrPcRhuAayD9twyESEcqJvmmkV7FXenq5Wi3D1WeUvykfiRLUFlXr/MqPI7AncJtJa6oVtxAwRL+4z9xXYDZkGsk/yMMglwUbHI7tEiDGVQ4pWY81ljdypdq4rhwnAbc0H60e7EJxB0R+if+tQ+BnFb+v6SoxcCBW5MvNLi2DpSbF64nuWBLAVwTbuao540WXkY3/fS7WYMTiAU8IL5yz4dNAvuqPWfNRZhUrjN9MgxQnMiwLCZ0d42B38Q+tLx2ysCIB/z197UJwk8Du+M+9o0Hxgy3vThqJdgG35XuZLC2SQFRUXjxaTBZU4tD/DL8NQzchY+1IG6+tAsO3IS5dD9m2JfIw39j+/YPxd5bKiH9vNSMUp1qefKspp+VHFcsZ3mxS0DbVqHjvz9OAx1RIWD6KJ6dAQGEIC/tJA3E3xXqILwzi0EXkq2rejdKRlnVqeql6FEXmB5Gfijz5pyHnFbs4H4wCMTY2Okit3ALAh2Vor3gaR+ABk5GIOvupIzG3NTvYXpzjACIBL8mejYIABvGJqxmbo0Kxh2GujU+NY1EDQd7oLy2QAXZl2ghPPHd1g4BuGy24bJKARLR7ST/sY9EX5euKj7hHhKTmbjrNqYcktUf5L09+zoNxpxV6Sa9dckCFhEuYukmGo9e0O6gPLXKHcHOdiKyvbDNhNxVbKX9sJxHHNAvJLryzsHLV27kKLfRWcRNaijiOrdNlZxUbbY98E8DWhaosCknDgEd0y5i/K5XHQlQUuojfaQbFJSV7yf5MF7QXZS4ob70SkPKVTilpmyVDdwZRugnbLFJBBiSLOVrM4zX2BNupn72SgMew769520FxACfgK7neTUfwV5RfGc9M0zA2YIuJv4zmkBa1fT4NC+Kmo0YUy9lPXNfFo6E6WM8d4lFlpbtZ7zx3dYOB7a95+eii8VfV6glb/RNxdlX+GW+sg2SHxVrpep3CwOGXPRt+br0CcQfUOjmrLNOAZtUqma4o5oCX1ZtMn0gih/ETLYisrvzXgBd0n/hvDXJUx1Sbqfot87Bmgcqpnn21g9Unvmr43r3DcYc1qVivnEPBIjBZ2Zqs07GG5KsKv+9AkyE0tJ9tOhkHpSb1u2v/XfY1tEBKbZp5k9TDwX7tiS4gk6dDoJ4NSw0mFGP0jmxa78bV1jWriS9cM9HXxNtLTJ8nISD2lb+ID/0j0ddhayjezEfwl3XP6b49lpBmdZ2f2U9yUsD2dK8oL42nIceV6+wfbeNUJ7VqGZsosoTmF0wP+C1sk+K3wQ7NL23CwTY1qohOicMg1sR6KSpIV1WFpxwP7qw98xWiht8paij3sBPBDjoqqALQZkQb2H9NYzeR1yjcal6c45UmVRpoG4wjkNdQGrjueILQNkSKqdotNFMx855L6T55g2GX9N/tj33yhBdVenlqjNPAg8QbSGuqJcfBMEXrOH9Zx0DTNJ+oX+2TMCem+myqSWKRNqGPLD1P8SZ21kcqaLsIwLXXYI79z8kXldWw7qm+zdMAh7Q67/nL4VXkhWS6uBtvw+HnRP8Zz01X8HIkurh/ndOxEiTtfhhPctJFtqXaDW4NAxE3NF7I7vnzIKbR6ZgvLNNBs0dvHp183eKEJqW7SS8Nx4H2UMqYD7hiANe1rtiOHHLQ8RO5Dj7PjeJ1h/X76K5t0lUW1V4ci3giwbc1+5jOaMel8HcN+FjrvMNwY2Uf+f+cQ6TG5P/4/2hnwJIUfrhu3PRHAVHqDowaDcPRU9DeLaupM8CG92opGqhA9PeBvlz+rmBzIqCAi+mujeNx5+RrGZ/457Q1FJ4p//wCgOKVSsnta9Xzdsb1q21LLXPBMyVr+W5NVvX1JKrd7kyDJJcVC/4dOxFwIGelb4nv/eOlJ5QvHdtYE7A2Vau5H+kmsILkGU4J+iNikeS1zwzLLWPAxzQ7qI5Mh8Em1Mp4LyhGVROHqR4J7K4z8ROgiN0vaCa1thHPbDwopgDWZEoZ3n1DYTGT2SrabHyWIqZ1K0kPHTdhpiTraMptUgH2ANvcnzzjtiUzzeio+7zz0TeEPx0tbZMwNlWP+O48x+BH9Zuobn3hZnGDLkqI72zD0YPh2vpbqTLxJnbaOD+9E6TyYLhZD1olZzAwgKuYf70yMDehKsnvSMMRN2SLaN7JQ6HXoVsZ+C80VnJH5U4pn8xScaYBiinqzVKRomRqeR5o09B3ECtPmH8EMLSm9KvdL+1T4GNBawguWBMAhnCK2D5MgqHSJN2eacs2Q6DnYYu4KwzTsffkXiw62dJwFrW6SZ+c0WEXx0icuMhskoBF5HuJPr2zcYMxbjpdqEbkpsUayP5ttgQFQX1ePh6c9uWHBTs57nyzNReEmk3/bHJl53Rb2b4YIpfhwn0oDK+oI7HXpU/5731zVMdUm+kqLbPxloHKec5dJCP1A2qq7b7NcwGXRG8pv53DwAc1qiwuHKdBp1Xb3C7r5WMAVNSLmN9px0DUIe+objwy4HPRyZk7zHJRN+RuDA1KdYciR4UqCa/dhwFmEYpoPlzzUaYgKpjbTZNAw1RrX5gfBEDB9vUfretNQ2AXtZp4nz2H1cdlqrkaGeOxp3TtPg0u0fESAgXOPPvc9iSjQd7oWwhmsSOAr2wb7NZFs3JoOl1YiIMlIvH6bArpAFK0wA4436xyZKJBaZlOyVMBMUMd/5pPnaOwsyQrie5pglHmFEtZfvzC9efEysmfDMP3JdcPGNhP+CNwdiEKia+cJxAWBKupWi3DYRLUy7nOzOU2FQJ7ajlfaWcAs8RPCL/t47EiMF5I3m23QBc0ixwv25RzAWBFiygPrdOFB+XLzW5s0yQXFJtsjp1T4UbFHg1tShX2Jwb0jgwsntC112CO/c/JF5XVt/5KXPjzhbJQ+qpsfyG0YDKxH1gqaHfS80bfOIsJhyFjId/KnQ4WVXbl/X99LtZgtbcFGwlP/Rcgx+ULjB4tArB3sesYzuxSxCdz/U+IOE2S8LdF72k/DfPVZlXrSEsYYEB3JYooup2iwfVj/f9uCq2i4UMkK4mrLPNwgsVamN6dcvFjoPobS5gDh3EDvQloXuzDxQLGv9lqiFfBwyFP3KoMxsRCBM+cCglhR3Qmfpusu1mn5UdA7r1eaBe0MtHaLTsZMkXS8L+cD+5AY9BxQZ+c6622ZCMkLozrOAYwgvFO+YroBvUCtR8s3bowAiJiYZpsirmyBPKxr60+WRdlJ2EvDcuI84WCMPqqfH8mpISGtQt5//wzoBOgyKzuWRbUtyGebW0JBrEWdYxPqVsQorCXBZpp/m2nBCNGWkhKHPNAtmSrGf74k0EH920f+b0M8/Qmxd9oT313gBcF+phO2GJgdxRr7QqdQsHlYn2PL9qsswEXxC8Ij63ThReEmk3+LNJww0XrSc4dF0NiA/l5CC/oIqG3RSsJy40j4JcgGxifaILRV0HL2d484WclA7q6ufotAzBTBdt534kTsAclejhqaeHRk8WrSb6fZHeBZQCqiN9dc0H3tL+Jv0zS8VP1KtyOnVPhQpXLbU1pxeNzIqda2O99syGmAYopnpgSMebUe6jXYtxUl2TbvigPBAAQRvArGc4t9/BXlFuYnzgWxGY1z+xbWGfEcuGtf9lPcwIh4iSruU8tA8WHVQoYSh0DMWKF/0nvnKOgx+dt/xg8HYdUJZEruZ8ccsEzFNp5X61GIcdlW53N/QMQ4XsTAO96rIIRlgUPCI99YiUWVPtZCm1iAbNF+9gPmOencdNJeXgv6CKAd6XLqWuMI5CSFCsJTmhH4VY1jpkPTfRGoEP62knKLLJhlgT7ecupEpGWBcso7xnjUePEChwum+XGUbQAT7tvDXL1BoV7aCsd4uFHFC4onw0G0PfVSwjpO3EGNsbxu1meHeNQ1hGLeW7cgvX2Rb6Jb1wzhFNUO2+tO1TwcPa1b4hv7Vfx12U6LM9ck6HyJOsYbq0z1bInPYs4S/IWoWbUq8n/7Ycgx+VOyC7t4yEShJsZ/5iTEQY3qT8ZnAii8KfUv2mP7WeAJ5SaiTv9QrCnxbo9zm225aBTyQ4+zvwmIPd1ik3/rXOxQiAYyW9dFoMnVBsJB3IsNlUyTWlp67yjkWNlOwn/2WJQRzTqqB6og3AC1PptX131p/UCOsq4+iyzoTMF6mnbbYOE8ha66HqNE4CTxZsIy6tVtxBVAKs4P8kiIYehKshOTYKUF2SOKB6pQsEGUVo5aZvVc7JGVVp9j02jELMlS/n+mBIAsmE/ze8Mg7G3BHqbrTskIQSnVNup3yyX8aeVLxjfLKOgIiXLHU/tksVWtOluCZuScvW01bppny2iBWNEzgmqPWIkAyHJLbvoV3FnMi3/XVnogPCn0SpZ/82XgCeU21wfPDJBw+QKWV+8E7Vxk91bfw49YnCzAa8pH7yyJAPxP3vvTHKVwuD7qG4Mw+dwc52IqL94B0UHVcvpv15jAedWi7xLiKPVk8COvZoN9AehQyqqme0tkgAllb8MK01GFROB3qwOHTJAx/XYWD6KJ6dFUeCLbPqYF0XD1Tu5X03DUAfUqnqfLADhBoXK+ql6FEXmB5Gfijz5pyHnFbs4H4wCMTY2OkitHbNQ1wTLnzo7FFECN/UfrIze1zUHlVsonx1T4Ebk2fmPn1JAVjWcLDkaUwAx9xGuitzZNwFH9aqY3o1ykNbBzuz/TAMgo4epH5mtTLOBY6CPSd+tYxA3wO7cP81SQua1quiODaLFhMcfTSpqaZIQt0ZaWd8dkiFGtOs4bPxmpENmmZx9TndyZBcpvGiejECwd0U76G/dE+Hnh1up72imRWXVO9kOzOX3IcO73qmubONwRjWvKd4NQiFXIfp5DtnjUDfUWsmP+yE2QYBEi+luzXJFBqXLyT4981AHFC4ontxyIfYFS2n5LzUXRwY02rjPvTI10+GrqY58QtFm5Np5rGyD0aekz4rNGYXgMCIQKxhrbYPgE4XrCc8cQxA2YIsZqt2T8QcEOW5J+lLyMVZRi3gPXROxZxEb+I79wjQj0em47oxjcHaHiRvNXNxysDe0aElf7BNxgzFuOs+sIrHXMO7ZLg2ycOEzbet/Di0iwfYRaxjfeYMR5iRO3f58wsXmBFuYDngjVhHTXFl8r60D1SZUS2nvSWJg1oVbaI5YgqGy1UrJTwlBQ/UjKyo5/n1jETV029jebCbltaROSR58smDnlgscCg9Fd/FAkb6MC0kCYZcXu8hbOWGkN7F/HF7oV8XiUXpsvF/kAmNCgX4JyjhX0PIg/03a7FcEwrUvjKtoF+DSQR9+bD4hVISH8T69/mgGxQNBS13bKML1Y6CvLW6Y16WHILhbGt+2YvA3JUs5jxyzsXeBP2w9TPZhZnHrqE8swhB384k+SWw9l7Dn1ToJW/2zZWcAyyiPHBLg0+R6if5tsmVlYy3vOk/tMnATJXopqyzD4ULFKgkuOCJxBxXvyM9MEyNgc52oHEud90CTRDsIfq1TQlZQPlxOvGKhF/SqCQ9YBGdgIkq6TWsopwWjJPu5bf1T9DO2Tki7iMeR0sHPe/tvRWaAdIS7WD7Ns5Hj0I+qD03zUAP1GjhPXHbR0pQa2Yl7BTeCR+UqzY4tcjCzJMvpSsxiALYwzqg7jWfhp6V6j1lplTRlA5S7aG88IpG31B65zk0ywJbAXuw6+QawVrVP/3g/V+EVlrCOXb4I9lWksd7oT5zyoDZl+ghPPHd1g4GcH8loTBNQ1vQfaRv9o5GHVKtI2/ySRIalWqj6nCKh8Yc8P/4arIJx1hFr+R95Z2JWREuN/1xyYKNEz8i/TRMXMHfpWZxuCAKx1jQryX0dJzViNFsIWvmWpWIR65nOzzUmBSbZ/on7OMfwYgDfDUtNV9VSxP9tOqknYJLR34kqrgETxVQBvvz+iDZlIzELzHpYExUCcE7sr6hXlReQfw2Kv/EnJ8elejlvPCORB8GuzTwsgvGnJHrZC02TQAe0WputO8WBceO02q0uXAMBt0U7XCofc6FXZJ/pzsz2kBal+W55GwN2ZbY1a21v7QMBdySOyJ4MxmAG1bus3oxjkGNHTOvIyG2TQXalGzufuQYlR4QrWE7dArDWkOvZn7xi0UW2OEtaioyysWW1Kj3ajjdBg8FeyPtpZqUjZE7N240mohUQ2bxo/j0jQTeFGrm/fYc1Yje76C681+HGxP6Znn3EIzHj6qr4/n3TxWZFe7lvHCbBZoS67C3tsnGX0F9ZXyuRN7EkFaqMLs2jNQa1O/hb+MEgl6BqOE7dttF2datYnWp1h2cCpVq5b3wjUafBixkP7MJBFyUeid9cMyBmECqveAoxcFSnxDrJe22TFSd1i0zPLEPAlsTPDW8OFlV2FJ0MGVtjclFSAC8LL1yzcbYh3sg+TcJxd7W/SZ9Mx1DnUxk+Ofy90+Bjhcv576xj0TfwymgO3LJwZqR+2Q7NQ0Exg0kP7qqtQsHTJFtZz91jJdLE+omO7WaB9yWbmbtcwzcRskm8SL9cZ4HHlSsJbhljAfakS7xurHKVovEOuU4dlTYwQyoImI5JpoLWsdsYvw9zkPYkuvjeacbk9VbffOuKRWcQRLRPnYuvsyFXFGsZDogGEDekWjne3RbQhhUOKWl6Zec3ZzG6yXsto/EXVdpNHnzyQIJlWgn+CNNR01Srvy3/BWCg47VbCT4pA2BjhesIihzTAVdgiplf6cPgdrTsL2nvctJFtjGLCZ/9RyDH5QuMHv0CQNbEf0nenddQB/Jdr0koTeMwc4UbmF8cZ2VGxx7cPv1C0HeBb3p/KXMRIZJMO1vqjPKh0yRbGS95giEGtS4Z70x2gddV+ugPDGemYSI8PEnvPHeB53Q6vS/9clCSFEqYPw0X4Re1mnnOzdFD9SM625mO3ONwRpHeiM5MQpTSNNqZf82ydPJnKOubi/AyJaVBruwMXveitEELzHooExUC4En8TFlilNOhiyysTxHDVgOwjviKKCclMwXOfCodFxSCQO6pqlnnEZJBL4utG0BldHaxLr0LqSO0MrG6HcuYNzRGYZ7dn9jXpXLhjfo8f6NHpMIBTwn6CLfwgmBu683OJqQGRbtYm+k3ctdDOT9YHBxDIMfxK1n+rePFZzSeGAv8A3BHIUv53g2WxaOjzf/KTrz2IPelek3/XXMwIsTrSLpsM8XmBas8n4yzRjBzXExJ70gisbbhCwnLjZJQRkU/+D9M0wHWNbutmi21h3UDaw6pPtz3Iaf1G12P/FbBVgVKORppwpQWcLpor1oUAyTQZes4fhkjcCehKsnvSMNQB4VeKH+JQ5FGBbpYnWp1h2cCpMp4r3ljwQYUz2nv6BMg9pS6Sb8I9wS2dNr+KWoxVeMUB5+panhHICKAfzwKPFblIvWO7Gr5BrETMOm+PA4WZmWWYJ5tvgjmJaOhOo0LWSNlMwHPjP+JhhT2pkgbLbhsNrVjVC5sS97wUrPQ6thP7CYFI8baKJqdYjFFYg1fKk/tMnWGZXt4yy3zlRbljv38DLJho0QqmdtdUydwdw34WZu8A9EXldutL30HEYaUT/he7HKhxoT+fX/+caMRI2p6Gc8NcnGHQd6KO01X1SLE/30KqSdgQsG/iSqucRPFVNGunP6IJhUjMQscaggTFRKwTuyvqEelF5BPLY2vFUJzwnS/PIsJpyGyIO+4G8lGNTJEb4z7ndbF43Dvj/w+EaFFooAPTQ/4BtX2gG4s6tgztXNgWuxbmeFFkgSsT8nb43LwggAonU9I9gVWYA/sPck2QGbVymhPnPGwNoJNLkntLPeVg6fbjQqpIXFWVDo4TthhQNbUCs3PrWLQgVO9XzpOubARl8Wb4dEiElUX9OopSoghsWcQ2rjPvWemIccMOBhveCFRtlQ/+i/do9A3ZDpsqi3zYbLUi8h+zfUjMCOLGkn6LQPRp0VryfttBsBm5TosLq3ycGeV31hPWkE3wYV0O1hbjcOQR3W7aRv4wSDj9Vqo2+1zgIKUGqn9anUXAkZU622PPYNF9lWbqa6cVhFnICuJ/n2XwdfUf6+pKjQ0QNela90v/efxM4Qr6O4MI8CSJct5qhnCgbZhrC+5X3ICsCIluzm/WfPQ1iEamX5NFqQmlQsM3vwTBCaiPHsIPMz3sWcVz2kv7RM1Z+QuGI69ViG3ZRoZqnlRYSEz2Q4+zvySdYZVej3/OYNRB+RaiY58xkXnVDuMn0gjh5HT7SkMS77DcFNkS3l+rTcQ1zRP+I68Y7AGhZp9X221FgUD6q6o/q3XICeVH82NfFbAxoW6iL79YgTWhBsMLpvlZ8EQRDtcLs2jNQb0C9heKMMw5wS+KL8cEjCHoVtpKTvhB2dypItpH+2nAXd0qz3azSLl9jVK2M7Y05H3BMs/iU8EMMD2ICsJPg1X8Gdxa9ieDXOkZjT7+d45JpIWpbwrOZpGQiFHUYvZj1nzUKc0jsku7cLUJrUbmI74khDTo+0uaShM00DH0Svp/y13gCeUWzleaLLQZ7FLmV5NAxVFYd3/Xr7sJiH3Nfvpr2mDdRfESvkf+CKgc0RKjFtcM0clMk34HK9Mw0CzZAuoDr2T9MdUm+kqLbNhEtS6iGospEfAQyp76S7N9yAXFM8pDzw2wEbE+qjfHbJkM8a6CWurhafhJQT76MuMIzH29evdb5zTcEP0itnL7WKBlnFbaVmrccN2VkX+KM+tNwGXtfo4PpgTUXZ1bos/3eL0lFR7b6nKdVHUpyUfiC5N8qFn1Fpczux38PcQiqnOicJhtnGsL7kaNkIhJmGLuCvp8GEHMRr4700TJCa1G5nf3bMAY6ItL3hITdMhZwEqKR+MF2Vl9Do47732INaFG/3OraLwoXIdXzpOPPYg97QrjfyNkyGGnDQWb1gioRe0bwyeLKM3UbcMCFmbvNNlJiWLrS+9kkAnVErcqi3TAQaE7pgerfFnERJK+vj6yYBh51H7CZ5dopFSFIp5Go33QdbkCvh7qwXGJXSEWoi/bVdh5wRrCf/8tvQV4Gspr3zihcb1qw2pmkXn5qbRu3iLLBPwp+XPaZ7dckX2VNu4q0wTkaZgz46678FQILd1G9s/rRLR9rFOu3+oM2AiAS/LLMjWtZIE7f55yyZnBZVlC31vbWIAtiEZiJ9M01BmlH9sG+2zAOeyLW9LTIyzIPSFOkhNbWK1Qrd+OCspRySkMY747s2SMOEzfg/urD3zFaKG3ym6KNewE9FuPTpMZ6TTld7N+3jnh/Q2SalNqjgHRQcgDo3+iGaU5cDf2D+tgyFWNdvZzt1BQpUh6w6pLxmCIfd91SYeWRLg1uUKLMqPQhCXtM9bHuuUdkV05fv4X9wXYEd1f4lP3NIgo/VreM+t0jG3oVo47Wp1hyJEhOtoz3xHAyc0q9lPiBLhEmVqCbtMs1G2ZW+sKbpUUXDnpb+J3wkDoEfUSozOzOMRJqBP6V49hpHWcawvaDozdqD2pd8pv5xyYNZFTsg/ifLgNmWvrNyMEwQnI5xuOShNguDn0Sv4O/xjdWZl6olfqGI0htQKyV55UmFQE9kPb3qs8qHTJVpYzm1zsUfgGkh/bOKRd6XvyA4Y56dx00l4yPu8o5FjZVp4L01zgCZEX/j/aIPwct3klp0shfaRV6s6OV7NE8EfK/T9a0zGAaI1aiwLKcEiwuC/nA7r9HfBIGEPm28Nd2FG1Xq4X4wiZBeEm1hr7AJR19FaWVk6AQeHF+G6OMstg5GHpM9N2u0yQTZ1atmtfBPQB4crvkh5lTF0ghefqRu4BqUEUa857kzT4SZ0yOneP1LQYgAO2xlOZ3ZwsyDfDasttjSztB/Nejk2QGOQ35nayQd044MoOl2tSYa0A0EL/ArJ8oRiUO7cP7lHdFbgT63tSZYB8OI9z26uvPKxd8FOrd28x2GW1S4Z3jxyZee0P8iLXKNXkYcMSNhPjHeEMvCOfeuNc/CCFsrcbQ3ToQYl+i1erbRTMRd6einvHMfFZYWvKP89A+EiFWssLp3SYCb1r1lvKzE2kWVk77lveSMBVrUbDW5cQkQXxJqY2ylCwSbRWqn9axQn5qbUjikeaWMh5xU/jR2MkkX2pNr978zC9JfFb6+YakFwIFaQK50ufFPgBsU6PM7sd/B2wItpv4zmVVdVLf8Jj3LTlbY1q9g+SfJh14Ea6A880pFXsQ9pCw0ncLfnSJsrHlmXlOOka/hPPXekwzeKmEv+stBntN7bDowCweEyHZ+eOq+S0XeRT83eDdOhB4RKW86sMhE0RMrp3cxik0SQuVh8erk3peNFPywqqUDEAjU7qK49w7EF1Vp7zmyRQpK3Wg+M+vyGJHMhPwnKSFYRExDeTOqtpmWTFZ5dS4+hF0RxMHq9KvkHpSdgLp2+GceUNCCuCN5sQhHWdUtpOZvRItJkNP4pHhlj0QfF2v3azALxsmVqCb7Y0wCGBMvvOB8F4QRDt2sJfvkDkbdlLxhfWBNggiWLGX5tk9Bi4awfKDv2QjDy4YooT1zCFYf0XsgO/bZgVhSLHN9d11AHs12L7X/ss/C30SoZHskjkFekmlwfnJMEh/FK+Z/cEnCFY90frhppsjFnYWo5f3mCUEa0akjPLHLF72rUCt/NAub1Md2IqP4kDY7zgQi5r9liUJZFW3xvXNLBEtXqac7t9SPVIq6LHZ69xwTDJ5k8y0nW4VaEuqh6qEdiNzXfWB9btafhAESLqB85B6Um1XtJflySUic0erhc7VPwhAUbHYzIgSdCk6D+ClvpQiGn5ZopTo8SgRT0a73K72fg0kEPfmwuQVSEh/Eu3f5oJpUDQUtdy2jC9WOwry1uSMeFhyCo+xrftmLwNyVLOY8cs7F3gT9sPIy2YLex62mO7ANA46Otr+ksqEeytsEr+Dv9Q3GnVJpcHwyCENPlWjmKncNloRPNXkpOXONlh9WLOavpg3H2gBqJGmxCcMYFT8kPDDKGVTPtiGhf/beBp3Q/+R99shAGBIsYPmiD8WYkm91fbSUzMDI6W4mOqWcAs8RPCR8pN2Q0d+88CknCAEaEWwwKD0Z3gSBG6+g/ZQ1ulsEoyD9N8lAGZV4MS8xigQaEGnnrW/UX5pWlqwjNvSI10oY/SSoZFyXVsO6ozxwT0dcEaK/52ZUxdIIXn6lqaJcgIpB/PAo8VvXy9Y78avkGscMgyb48DjZmZZawjk2+CPa1pLHe6E+c8qA2ZfoITzx3dYOB7WsJ7XijcHeUC4mfHVeAJ5SeGV/sglBz5Soo6p3SsJViHF9f2qzCccdl++mL6YNx9oAaiLptUpDTRZs8n3x3p3UyPClprpyysXOBCXl7jaNA1lUv+K68M7VGwcpJTsmlt8Bj6qrdvjmCUXYlugl/TUYkFVV6PC59A4FDxdvYv0sRNnBUtEvMLw1yQVP1ur1uXEIBU/TqubvsMkGmwVpJWDvVQ3a39P4p7g2T1fcxi6kPnPJQ1/DOqDuNZ+AHEA4LS1kQFGRjlWsYb61X1IOmK5iaHOKw5nWv686NE6GGNI3bHc9TYvF2NMt5LT0zMRe2Gtk/X2IhEqBI+wsIsnB3Y3x/WT9MM1K3xB9MrEkDxEIgGx0KuEH0Q8UbWM5dQsGwI63/mmsJkLDDJfo9/zmCQee0ivmKbAJx9gAfyI+8Z6fwdw1YGG9Mw/ATZEsNL5ljUJb1W2lfaGfj15HKCGos5edlA4qqaCovA3G2NSs4r9kTgJYEvmiunNdAhqTKfC+7JeeQNQT7/C7N12A3Zcs5//y29DYnvuyunbPxdgW6W5mb1EZWtmSODCyc1yFnYa7NPb4nBdKgC8l+DBOUsvAJu2hLlFAUpvSrmGttEsGWsWv4PjzjsfIAT8hujQKAFnXub6np4gOVk4Y/CSoIx/CCUH7s2j23ZQJU7m2L6FdwYoZp7gx5GId0B8AOPd74JrVEwA44Tn1i4JcFW5lebbYEBUBdXk8OubMg1+WrWbssw+FCxTpJumwScMcAH8iPvGenMFNcWdnvPLNhU2Q6ud6MY0CC8BiI7j3H4DaFK91fXIWX0Xd6Wsj+fKJRdiW6HY4dA/QXVXo8L7yjUfaEC7hbq3VHEeSgT5n7TJdBl7EOLUxu9zQzMEtoHq2CheMxeNlJqqEHYkZE6vmvfEclMwSrOd7dUkG1ZLprfw3n5TTgC+psH9R1RZOQ76lqaDcgIrAfPAo8hvUS9Y7sav4WVXZ0LG/5G5JT4SbVbwzLLrOh02Ra2GodspB3set4zu2yxCe3bd5ZrGzylCeVyy0PHdLB54QqbB+soxDTAUmZTslSUbAjaQ+eH83jBYflOxjfzLdhAsT6CS44xoN2ANtZq11jJzUzzel567wzYWNkS3l7jGMAtkAauO49x+EGIcvZ3nmkJyHDytpJysmi9aax27nLSLbjZCDOTOqso9GXBM99i4glt1V0tGv8Lo1zhSMxCqk/3NNQR7dquG19A+XjNu4J7G5B1nND8Z7tr2hGBSYgji09GNYxp+UqSf+swoAHpM+KzRlVYHAjtVuYH+1S1Sa0K4gO2BOxRjX63U5Mg6VW1N2LOYsiU+W21W8pewzzMIc0PslunaIw4kHrWD+Ik8Fjo10v6Zy957AH0SopHz2T0SMV6ulPHCbEhXQO2U6NFiDh42kPTr5t9iFH1XtN/21yEfLEiv3+/MI1A2UPCSt8s+NEly4KfeuY56Bn9Es5e6jHM2YEW2g2AoxwctXqaa6ckUP1Iloaaa9t02JnlRm5zlk3Y6I1v31qXOZFw+BfeGqOIeYEcVCIbOutcuAHNTtpflxS4PPRzgsv/QJBkpQrCTgrZDN2F8XrCB5t45EXUYsp77z21fb0zonfXeOUl8Vvr/gPBfARg7RLmH+sRxUlFC8YTg0zsKewi7gujOaRxxFpbynrNkIh5wGLCZ/9QhWHdDqcH11yNCZVGnmbzbMA5zN9H8koTeMwt2VfaZ8ZIsHnQMo5T2yiYBcFPj3vToblgANsLz7enPYEJpFKKa8dc7HGlPpZrigHJcdV2sm/rUP0kEOcOMtfjNNhZ/RLad9sVzQCNArYH3yTwYaH2lgefIWHIEPrKv2biaIBN6WrGMtJ1uAmBMo6TnzAYIf0a4j/+4V3UTBhD5p+7XJAk/XbaTscMnQWtOp5v7lCsdfFm2ida6QzdlKlWjlfeWPxEyWfad5dI1UyZD6I3jxCgKfQ76+YHwVkQEbk+6l+SQMBw4V/GP4NM7SCJ8tpGt2DsUZE6W9JmhITlbSl2/hf3eIBM2XqKEocgpEGNXuoq8zTQbOiLcsJTMyzUFfRK30OzXLAJ4QqbB+ckwSHFaqNzl1DcUEiHJu6Tr1SZYe0Lwk/fMJVF4SaTf6sM9EHBfpcnxxzl/FzWXk4L61ngbYkP/ke3FJQNsRK2VosksES1PoZr11BgzIzjkq5fumD0QMFam2PXQIkFjWuaG59AxTX1HscLupFp1EwRIosLewD8Ufkv4mP7DL08/cqqNvtMiE20VspuEp0M3ZXhe4o/9xCQXMlC3h+XPJlEmdqCbtNk9DjVFs+CWoxcKBW9KsZzxkD4FeU/xjviBNhJxTbKSoZw9HWcaxPaU9yclCWYYpZni1CFUNlCihaGJalM8DvSK/ds4B3QiwLCUxcR7AH0SsJ/q3DxWZkW1ifDTNkh/FL2V55tiOAMnkOPs75shF2JT8Ij71DpRa07hi+mCDgx9Q6iG+4I1eFMWxY2O+tt4B3hcuoHrliIDbES9iebRfhdlXaeS58kWZxgy5KaS8cx+VnFRttji2SlBb1q+lqjfOAxuRPWV87pfMAVNRLzC6t0jHnsSsZixzWECdlShhPuUOBJlULGJ1qBfemFoVKaBstU4Hnxfs4KswGEcZ1Cs0LT5NAhhArL3gPBDC0p5R/iB89UxUmxZ8Zvu0zRGYE24m//ZaRRsQ9T8lK5kORJlVqHYspNwG3dCqaDm3i8Me0qGiP/GOA9/ONf1k4aQeSM4UbeC+tQtGjFNr4Dz3zEcPleiieXRYggTOdX08KSbFhB3FqOK4sg6GGlT4Zjn1C1edQ2+iObJP2JTNtiWyvqCPhN6Q7rS+9kkAnUN/5XhxywRaRyo1erPWHcCMqDqkuyYM1Z4Sryc5NQoQWdQtMLp0HQIcVmhm7q5VXYeR0/3wvncMlBzV6yFsc1hCXBSp4S+1yUdZ1Kn2p68RzdlKl2tjfzSIgYyW7mQ+IEoDCZVqY38yDhHNXay84G1FwUYfgK3nPrJfxZ5T6LM7cQ5Ei4Iv5rpnD0dZxrZ5J6yNmoUZBimnvWfIB11WLyEod0pDWMevIzviTsNbnbD4pjJwygHfBK3nubGMB9/S+/By84nSG5GpJ/slS0cViDR7u3k3GIWfRa5jLLZdh9lRqmLptUhCnwNr4jzxy5vUyDeipm7wzYWNgLuwLjGOAliRKzKoskwEC1IoZCi9199AyOhuNvv2StWflCm2OHQJRUhWamQqN90HnlKuoz+9lx+EgoKi4752zhQfkKohP7aIA0/RaOG8Ns5XGtQ4p6TtVV5YG9f7tjw0zMeZ0uz0e3SYQtuS6aZ540vHXRMvraHuFJEHHpM+IX/3DNSbFe6iaHVNwMiRruDrf4gBmpVxnFwTjdqGG1It9bk0HIMflTsju3bZiBhTbyC7Ik6DDoi2/XXysM8CmwStJX53SoTMUW1wfbVYgZ7UamZ7ZtgVlQ2yOfh6c8nHFFZvpv7zD8eYlLjxd2AHBZxDaiI8oI2fwAkl42Zu8EwF3Vbupa41ChMaUCxgq6IPxppHKqa8MhTcAQyoOqM6t08E2ZaoNj3kSsAc1KjjPyeNwV9R7KH6fZbcRlAWffC79siGD9GsJOx4SgPbFKnmnw01A8pQaqTmLRDN2BlVafY8NM2EGBd9rf+yCUefwKmkfvDcks5AJT506dWFwI7Uqqd8cI+H3VT8Y/pwDEBZ1v+g+TIIRp3TpbnmLJkJhp3VraE6V3S4WURu5PoyzIHZh63gvLaMAxuepPxmcCKLwp9EqWf+cY9GHRe4YLwyycbPlu4iKnaJFomId/w9uvWLx0yB+TRsJR0MCxPqJju1mgfeEyuhLXQP3cQONKXyvqCKBdkQ7CcuME5AyFIrMbj3z8faByom+aaWHYRJaaz16LZPBIwXvKM88I4QWBL5pb/0XQEcgmhiv/2Xn8FSkO1hbjCJB9pV6vW+NhvQzMEIGgC+CwPfRWxn5O90peZKlKx2P3QNl90V6TR6dckDX9Ap5rtjSkHeUep5dOkXwETO0OrmbbWMAA4X6XCo419JyJat5bv0ydVa0mW44K+Kj4eZhi9mPzGcg9+VKLB9dcjQn9fp4X523UKeyWT+JLIznsLbEH2mPrTLFgzce3D8skmDXJmrIjg2iwbGjaSrabDmzAdcVm9kvfWMlF4SaCLptsnCzRetY77jnphGiTfxIn0zDwbYlmwnOuacQ1vRf+S6skqVHRTvNXx31MzFTanotvt3nICeFq/2OHePgohXaOE58wxTVpbvIb7rxNxAwRMspT9nHY+cFC3kuiMKBI/TqOd8MAkEm4VtpKT82B2aGtSsday+yIMMmy+mP7KJAtyTq3e88QqDGYCrv6W8EQMA2lWq9L3xz4LOFm/zNLAKxNwTL+NoZwoVWZb2PCZuSNqFmNLppPinzANb0LslenaK0J8VrHN78g4Bzo73OKZzcQ8TjhTuJS/yzcDYwy3gPGGNgl1Ub7c/d0nF1Yx0fTvqs8tWHpTot/91nY3fkilnv+OaBxxTr2c5sd6Yhs1l5CL/IIrE29D/4H3mHE4aUT/lePFO1RhVbqBos1ffxx3t6+V5pgmHnUfkJHl2SMR479fkajdOx15CaGNupBBeRlQRbXOuME5UHhd+IL53i4UeE7igeqUOhV9XeKOnrYQWm1kSLad4JYkF3tL9obpxCpRJmOuivHffAx5R6zznfBWEEp1S7+a4pAmHW1E8Y3twC0LcQisnePbaT1nV8X+kaUvahpsXPK+9dIhFXdDp8Hz1igFex6tgumFdQN0MpP+mMbFPxs4W6XQ9tx2VlZFt4S/6zBITEGpmObWKVoXc8Ty6O/LKhd8U/7fxtAzUX5Io53pzGgXZw2sm/zMLnMXcMCMj/WCLBpzELud98RxH2lUq5WuiC0bLUylkOPJUzMEMqim28/RIQUwc7OU+shsFWlessL81jseeQm2jfuiQDAAQVi+wvbXIBVtEq+X4sQkBTMGo4b6lDodel3ijp62XTkkSxuql+bTPF91SrmE/IEuCGhR6JP73ihJekT63pa9RAkLaUn00vfeO1JxQvGE4MV/FW1OqpHj2TtVck/Cs5m5MCVbdlC31uDNPR9kUKGM5J8gDXoesoLpxzEQY3bQ/5bQ2XVCVUD2t/7HNgIxQbSS64YsB2oUupnox2ISHyCQ4ur+0i5Ye0Kj3//ZPRR+AbKe/9FoCnxMqMn81np/AHDEhYz+jHghYVmrkfCWPgpnAT1mHuQ/B3kcupDn1NST7Xvkq5XmmD4TZB+mkPORCARgUeaK6cgxTXRApsLpo0FgBU1Zvs643SRQaFq5grHFMkFzQ6ScvtsrXGBB7Nqiu1U3aGtIttjm3jkRdRi/gqzHLg0mW6eLtMwyDTVMteLTtlgWSlNHtYH70S0ZNhafhe/EKwNnRv6T7M4kEGxOxbORpSFqF21Lptb/zXILZl6ljeTbakJpULDNyswmFnt22/GEhMg+B3YSoZHz2TEYdgy1ifrPMEhqVaqPqcUjCQJzxP/hqtwjDHcWtYn3yi9RYkiml/KOaBxxTr2c5sd6bxwll5OP6cd4AXkQr5791yIJZQGoj/bAfgBlWemX48lddgR55JmT55g6F2MfsJ3z32wVc0avjO+eIAI8XbCO9vZKfwIEWbKM+9d2RT99u4L+ziQTMQaSneqUORRsFaCbhbhVYyRuVLWWstQ1GX1Ks9H1zjRfZ1Gj3vzILkc3X/a0kLxWERl+UfrIzct9EXRXpJ/k6DtEOAq12b2Na1kgXN/9lL4qLTJmGujU1o5wVDRUtJHt3igDfFe7g76Tdytudt71mcDZexZwV/ac9sEsWjFNr4W/zzZIf1i+k6nYJxQSIJDj7O+bLB1qQvCP98olHmIBtpfpgjsbeEGvyfSCKX4aIsPKys/KPVJbWbGB7NMjjoG4rMb2wDcaak/plPDfFncfOaHqnevKIQI8H7Cd9dA5EmQfsortx3QBeUijh7qwWmIEUAT5n7TJdBNzU62F9OUlQyUEqcWuhm9QK1C6ipqyXnZwY1Ss2qiUGQsyULeCrM8uX2JDvJu0zDINNUy1toe1RBBEO3awl7bEPhVrFqaJ88R/B2FLq4bsyCxVY1bas5G7KyQcLBqv2uudMRR3RL+EyNtkWCpV+d2vi3lAfy7D/JbKyy8Ld1z0yr3mMB9iDKiSv84tHz5ApZmpwSsUViTR5KTs0i4Ud1L+3e+ULVNvTaCK9ccBGjYX/oK4km40X3LRjYT/yzYVX1T9yLrwY04tA7qe8sQ/GmxIoJrsmAwxOSPkuo72y3ICeFrym/7eJQJkH6SD69V0GnVdvcLuvlYwG0VftYbqy3pQfly81vjYYQVwQ7HI8Ns5XG5Ap4mF80d/YX5Tp4qy2T4aMlW5g+mBNh51SuiW9d58BHRGv7aHuFJECXRDrNLl0TkXNhSswPqDPApjXa2RxNhrTyBRm6PF9WhoHnpIvpf+3iYReV/u26P3I0JgUbiJ74khCn922PWO14R7K2wSoZ/q3jxWcECyjr/EJ0h9W6GYp5c/Vg1x0/vl/8gnMXYU6t35lWZHLg3jme/MLBd6SpWNt5h4UEBym8aP49I0E3hRq5v32HNWI2irxuDaOxVmT+mB6t8WcBklp6aeotkmVmRXt9j53yAYIU+qg+vbdBp0TKeHuqVcfRJGRb+buNslUH5FuZ30gGEAcULigeqUOQ5gULHan6cQdnAqT6qdst4/CmAYoZnpz2EWcgKun/3BOQ07AKe6iPJUCAtuUb278pJlUHMb4dujjX0Aa0a6nePbABEgAJTVxfVoaB56SL6X/t4mEXlf7tuj9jJCZV+/iO+JIQp/dsH5lcbFNUJvU7+Ev9Q3BDFYqYS/0SMbdhjtnefRYhMCc8Xk4fmbNhB3FqOe/912EmNTpd/yyikKNE69nPLKLjYaJJeLn++Meg86S/2R9NckH2Rou8S4ijVZPQTr2aDcX30UPqqtsuaaaFRWC/DUtNQ0EW1eqIP81zsDPhP3q+72UmMcVwqrh/fCOhU/VLGE4thvQVJUscjK3CQOYlC2jpq2EHplcxu1nf7acAxzQfaI6dJvXXt/5Nz1yygMZ0+74pvyDR9IfUu2lv/eODt8FOvOx5B9SiBJroT/0z8QIADNsYOiJiAeYUzwzLLvNxR6XruD+F3G+3sE9Jn0zHUBdSbWstuGyDQGYRDsq737eAV4S6+E+4YtBj5yv5Xt1DtaFyeQ8e383m5YZV+kl7LMPhQsUaSRqIIJCjRZuYe10jtlB3yXr4/o1j0ANlywk/zTNUx1SbrG9MkwVGtOppiizl52UDutuY+smAYedR++keXFbBJgVqLC/NY1GTxdvYe6tVxgEgRIvo733DEVexKsmbHuKBJ3SbLI3NU/CGVQ7tqFvBB+cCpMp5bmliQQMn6kmOLVLhEqAqqHtMIqDGdMs/GbpBcHC2lQsZfknH8bdkWknuTFcUZKR7OR+t07ESJJ1/qU9wMFNUcYmrnd+n5Yd1+owejLZhJkX62I+Ik0QnY/x+SbwYovF3ZX+NKzkA8TMUqulPHCYgdrQO2d/ZUqGxo1kOfl+c9iHXtRuIuy1zhRX0C1ivTGKQc6DZ6A5so1ZlMS1pae98d4BXdD/4T9xChMZUS8g+zcfhVvU7yBotNCPVAfoeqT49xyBmVL8pHikSMPIUupwvvbMU1rQbCW8rNBMB5QCqiW8d46UHlbrIL0yG1BfkimyPbRbQtoRuKfl6dZeWMqWqzY99E3UTJxotHl0mFNNhLok/3BORo7Aon506RfAUp1R6/S1NksGndG8Zvg0n8DbFy2huLSLBEiU9izvaVkGA5mXL2V+13S4WURqJPkzDULZln0ivPeO046Itv119DLKRZ5XPaf8dd0VmVZs4/6wmIBcEekmOyVLQ8Cf5Dg7f7TYgx6U/Cc/coyUXhUopTjxmgXegP8r+fNNzYHONLEnv7MLBo2QrCFuN8lTG1OsI3nzH4ZaFigkPTbWj1QA6yvlaLQN1ZiXruL89VsA25LrsLpzDkePF26wvi6VmMEBE+th+rLNB97S/TW8MIlQWtOp5r7lDodehWj2oayQHJ2Klmjn7LZNl9/UbiF/4EoESZWoJu03jAMcFS/uNH8FSsEO1awl7b9MBx8V6jM9ck6RkZNv5qt3jsad13e59C2KCZbbU2g1ufQIBM2RaPB9dcjQmtRoYPozCdCcj/e45LIzHsDdlb2k/DHNgJ0SOGI64YtHWoUr4Wp3SMUEn2Q3+GqzCMLMka1jfTdNQVgWOGP6c4hCnEB/Ij7xnp+FnDAhZm7yi0fe1mxlbaWBQRkT/+r8Nt+IGVVu57nzkJ/FXenq5bnmDsYMEi7jP6RKgh3WuaR4NcmGW8JupT/pBN4ElYKupD1nHYjd1f4hfDFJU0/xEJ01tFtC2BZrtqYvEQ3Zm8btpf+0nydkqX2kOLFYR51Sa2atMA5SWJKv+KbtUVEIztKuZa2xDcdbVG5mKHOOUZxQbOE4cVpFHFR3/2X9zQvFHJUt9iy4i9UNFKjj+XWMgtnUKe//cAmB350ievV1985CH1RotKlkAgTfUCulv3foOiHR/fc/t0tCRNz2eSk4899Wj4UspD2wXRLVwOVl+OCBRd6XqiM50DajwBwwYGY/McqUnVRspe42T9MVUmqlPHMPw0tS6CB6ppXMxw+t77b5Mo9GzAO68mnnWwAb1vmle2eIwhyXfWD9rldd1dQQr7C6tM/HD9Gt5H02CkEbQjirvHGOQUkWqyf1qdYfmptSOKP98Q1X3ZXoZ+s1S5fdkenjvjIfB59Tfr+krQXCA99VvTS9947UnZfv4mh1TBGck2xhOHZaQJqVZb7kbNkLhJnXPzWxNc3WHVevIShyCcRKFG6iLzGM0JuPtb92YTlNUJeQL+U/st4H2UMtoTx0mIJfUaij/qVNhITc/P76/neYhd8Fpua4cwzA+6hWIymwzoTOA29h/GCM2JTJ9aXyu/KPQBzEL2LuMU4FC8BkIii+z8AeE6tlPuaQnsVd6qvjKL6OwV4UKLY4sMjBSFQqML81jFNdEy4wvWwE3kDCAq5l+ySPhU/VrGSscU1QXZI4pz20W0OYFKqjtaxRX5oblKsn7yUfF1GULPR5MA1HG4Cu5/t3nyLlb6T5dOkXw0ZO1u3h+TDYJCYq/GC7tZxRk1G/oDl2WkiZ17Y9oOzJTNba0zyhfHWNlh/ReyV7p8LEChotZ7vyDkbNnbS/pOEwj5CbF26lL/fPVZlRKCVv84nSG1AopPtlTYSEyHVt+LlyWILfVu13+bROxQiAZWX48xoFnENv4j4x3pkHCXZgMrvzXgGflX/lOrZPxgtAbiH9M1+HGRP6Zvj11MzETmg6prm3CATY0z+2PffKEFgTK2H7J4jBXMJoYr/9nFiHkNLv4v9wHYHfkH21L2ODg8/UqqNvvkiEm1Uu9qethBgYWRP4oz9lhMXc1aig/WBAhNpUa3e48QoATVEs+CW8EQMA2lWq9L/3n8TOFS+lK+BDA5nCKqb4dhpHWtXluef9y8vHnIYpp710n5YdFSvgPTMI0J8VrGUvME0Bjo01vWZhM0+FmxbuJe/3S0CMUGuk/qGNgB/Wu2P4dBiEhc3nrfM75sjC3lTtN/l0DMFZESz3/XKLV5wTLKK8MZ0NiA40sSC+tF4EHNVsdLs2XEYdk7/ieSINh1+HJ2A58lScgl3p6aa8cs3BT4fgZDzkTgEbVO1wuXbdBl0SKHC86ITeQQEXrOHuNQ/AmxG+IL4wSRBa06tm/uUPhRgR7aJ1rtRYWEqXK2W95YiEGdWstHtgScTaU263uPEKAF6V662h6JSBQ5yTL/S+d5/Gn1E/87c3HNEYUewkOTIIBpsSfv6g6QhLlk4Q/CF5d04HXVF7tuj7yMOZFGjj+VL1ftpbJPnn8XeexV5Qfae8MZ4GX8MtYn6hi4BbUDv0KvXLR4PcYrMpsLeLwt/V6KUstw/FSxEt5r02zwWfUO7yeHKO2JTKdiRyvPDPFJ3Q7SX/JY3A3MN/4fszH4AZVmw1ebTUjMZI+SogqL+IB90XqvY+N4jDy8fiI3m23QCegm8lrqhUmNXRUi0l+ySIRhwQb3W5cQoD3hV4ons0W0LYVqxn9jzY3gka0/ijPfYcA9zS6LR6sg3GiZWoJu0zjMZcAKt852kFxAFO2Sqm/jEMBw0FqaE5NM6RkBBrZzizGk3Y0jC/5X3KCMNZ0v+1vHRNlhhWamT5J8vFihWtYm8yzAHdHbH/5vAii8KeUb2meuSNB9nSaXB68ktRjwY76jh0GIUEySQ1e350y0IMkGxjLLdOAVkU66R48ZoF3oNkZu18C9yFz/UjwgbOytSckK6gevfPwshRrCR7IR+AHhOp5Dmml99Az6gr9vtzSZYMHam2OHQP0F3WrSbqNAxDG5FrML7ul8wBU1Ns5a2kgIYelz4nvSMMwB2VaeMvtwkDylUsJeF81Z4dipPqp2y1DwaYUu/n+uNYR5oRuiR4dl8BnMCrv6W8EQID35UvdL10TIXOFfxnODROhQiSr+TrdMvVW9T2OeD+WQeE2cYpoT13T4dZRG7hPPaZg1mHqCF+cR1AH8w3OKShMI+QnBTstD43SxWZUPhAx86AwV7Wi98FJtgVlQc3rfw4t5iNX1YtJ7rmCIZaQGinvTQIRtmDb6b+tc9fgdww4yPu8E3AnMQvZP73X1MdkirjqLJfhpiSKzV5MhZflAVrbmT7chyNHFNppTzkTgOIUynm6jKPAxoCb2Hur5SdFdLRLebuMU5AnESsYKxyi4TP0Swjf/fKx16QezaortVeSRHSbHYxt45DXldooXgxGEcZ0+t3v3DfB58VrK2lblBAUpoSrGA4sN/HW5To8zpxC1GY1qz2K3dJxEiVtf6lPcwIh5vGL2YsMs6HTZSo5TvyyMQKFyxnvXNMEJzIp2wpMzPexF5W7LQ69o5AjFYqYTmhi0deVy53P3aYhcTNsS7pOvIYgx6U6nf+tkyUX9O4ZLzwSBefUP8ivrPN3kdfpW5l7eAKhd8VbyGuowqTnJUvYznyypWNx6ZkO7WWWQSLiZKYvGCcgZ5UaHaupMuDmVG5NjTnB1NeECxwvS5RzAETU21zLjmPhVmEquB+NgiCXpC4oHqlCIabxWtlNaVQn5ga0LimeaWNhZkXfrR7c8lX3FH6Jn72XwGYFb64pu1FxQDdVH20sLYOgB9FqaJ88R/VDMa/oTk2SoQcRrX/ZT3IiUOcBi9kLDKIVQ2UKKFocgjQm5XuoTvwTAGOjfHsIPBxHsWdxKwn+rAeB9/DLWJ+oYvB2xapJLum2IuATyQ9Ozl0jAafU+j3+XdOAUsVLHf8sotXnVEr4XwgjN4Uz/Zgcro1yoCelm8l7aWExl1AauO54g9G31Z6ZLtzhZnGDK2r9ei2jcVcUqhnbbnKRJ1XuaK6c10BnJGooy6oVt1BUEKspa43j8GekH4hfjCIgQ/F/vQp5pvUCt6rNqCu1U3U29frJ3h0jEGMnWk0drAMgxnTrEcFDQvSXdDvbaQsVoBSm9Kqp3j1zdSbF60zOnAKwVqBP6V49hpAWpfxPbQoCU5W2xXpp750TVYYl7sk+TeIkJhSvrNz8Z1OHsy2vXXy9o+DH1W9oT313gQY0Ovlb/CLQdsFKyS7ZUjCR021Lfs49ZiEHtF8JHz1TNfLGmk3+rNJxVxSfyc5YI7eBdw04ud9YIsGnMQrIbq0zQYIUO6gO3aO1RlWemB7dZSMxgytuTb1tA3VmNXu4riwmwWZFGywuDROQg8XbrC8r9eMANMS6/C3sA/FH5L+JD+3mEVd0PijvfGPggpQauXk/8QdmpuG6qdst4xDDJPpJj41SQRJlan3vXeN0liSr/im7VFRB1+ArCT4NV/H3lStMzggTIPcVy/n+iSa1kgddizhL8hajZtVraX6Z8mEHMRgYjvzDIHeh6ggvDNdQ9/dsf4ltCKMhY4Rbee69c8VmVNppKzhiMGehS5lOjBYhMCc8f296rWLQ57WLff5td2ECxNoIroxjoHNESyycfLKnkdcMOMi++CMBNlEKua/dt/TEhV/4/xiCwBYxyrjKL5WWECPqG5k+PPcj5/S7eU5Z9sNWlav8Lg3yIIPEG0hrqiW3VXR0Wrh7jUOQI/U/iB9MkqTz9v4pr/2ipcfVrim4W4EHZifl6w2PvCfF9zVrLR+MkkBiZWp5LwjTEMNVay94fwXhBKc0O80vHfMRc4Xr6B5I9/LyJAv4LonCUabVHT99CiNGoPal3yguLeOxZlEbiOofk0C2ZKu4OyiwgfNnTB9YHNzyxAIkn0nvDmPQR8X+Pb5IQxHXxeqJ/9l3hYJjbc++v92Tuakq+jxbLPPwVkAaKQ6MYhCn1Cspq3jnh0HDTOxtDAgAEdY0L/gP3GPh51AayH+9t+AGVdvdXLmltyCXe3o5zsmLD2jEi7jP6RLw5vW6+W4dE6Hv6pSMy6nxNkAlZEvoa42yJQcES9hLHYLkFsQ6fI6dwoCGFQsNqCu1VuJH1esJ2y2T5fZlCz0e7AIhQoAoHe/MwqDDVRs/GdtVNISnpMvNLfkDcTblPxmO7NO0ZKTbOH4N07HiJO2bOUuGQ9E2NMt4D1zXIMflS1wfXXLwxjHq2C6Yk4B3s4x77ViIgPCn1L9pj+xD1Wc0mkj7/XNwFqUe2e/MY7VFYakP/l/N5iF3xT8I7n3SUFZU6v06bDJho0RKjJ/NF6dxE/wpDK9cM1F2Ue/a/lmnMeZFCqg/HcLVY3R+uU8spEfAYy5vDZ1d1yHnFJt9j43jtBcUqywvzWMU1oSLLC9r9AZFdWQ7yK7J52EXFW+L70wTIMflSpyPbVPlxoUaafkvNRN2Z/T7aX/JYkF3NM9oLt2DJf5KJUqvzEL0l8Ufr7mr5SRAR0VTpyC55/JXBTv8zggSsOa0a51O7UKBtlX8WzmLYqLgguGKae9Z88HWERo5bv2jRCeEyxnu/MJkJzIpPxmcCKLwp9ErqZ7MZ4H2IMoon+yCUNehS5lOjBYh4XKp63wfzeMAEyZbGL58oyEHUBm57iyy1edUGvhrXQM3gUI5ewnfLBPVJEX6qc/JYwAmUBvpXp234DZV291fbSU2pQP6W8nqLLPRp0H6WR4tlsDm9a5o3unjsYbgmhg/2lE3kZBEOvzLj7IlBrU7OT4ow0ET9Op5q+2DgSal3s2ruySTd3Yl7ii+bZIEAwFPSS488lFnJLp5Dn/z0AZke+tMnyYwwPO06xgeKQNgE4RLiL6dVzRmNGutT51CxValvC8Jj3JTkQcRiik//PPh04EYSE7MwrA3pV9IX92nUDdiXcsJbAzj4GOFP2kurGLBl/DLWJ/tJiG39NvtxrNd4uHjrDt+35my8RfFPwkf3PtPGRD+Go7scmXnUNqIH8zD02EDjWio3+0Xgad167gbSWJQRkAbGD9YgxA2NZu9XyyFNgAzK36pL2mDMYdB+mkPORIAhyS+aL+543BX1Hsof+9kd4FlAKv4PhnHY1aVeqj7H/IBVqVKaJ55QXHW1cp9qFp1l7aCpJq5b1xXArZVG1lKzzLgpoRuif+sl8CGZJqbaEuFYQSm9KvYu22D4EfRaig+3FfxFrXLbU4tIsVW1clvyFpWQ+GmVL8p/+nzsMOBGFlaHLJwltTfSY7Ik9B2h23+WZx8J1QlVTr9Ds2j1WYliukaCEbkp9W6OY4MErFRgg/f73+d4mWigUmd/62SAULECylOPGaBh7X/yA4YI0eQR+l7CC/oIsE3EQs5vrwnEFcgGtj+XAKlgtXaeRos5edgIy5KOIotlyFGVLppf4kTgJYEvmkenHJ03+qUm28r9AMB5XCraL9td2HnBFOnYMgmE2d0OsyP+UORRgW6XalbtReWNvSOKQ89g0DD4YopnpgS8acQKnifrILkllUL/lgLVERANvArmc8pArGn0WvYXy1X8PcQi9nOzSLhBmGsL7kaNkLhp7FvKz5togATZirZX0zSIDcR6OjPjAMEJ7OsD/19bDNQVrEoKH9tE9VkNDtI/7hiMGehSsj+LGYg0eMsS38OLeO1h6V6aasss5HWgBtpbyymgRekj8hvOCNWMBcMOFjeiCMRw2WavcuP8lTHVAtIPxiCsELVSsh6LWQ30TP+rqtuPBcgV4WvKL4t48XiMT5Izn6jEfcVr32LieVn0ESUupibjaNwM/Qq2CsdgpBD9So4++2CQPfRWwk5G7RDska1Wm2PrXI19zXLKU6IEgX2RXvIr7w3wdfUOutoCxThdK+aJEpv7ZLFJxRfGB6M86RmxHqRYNIWdVVVLT/dC2ZD4Ta1a11vPXMxZxVL/B6d4oBnsS9Jn0zHUMfyGT/4DKzylCaECzg+zXK1Z4WOGA8cJiHHZR7ZDgxjZaHyCQ9Ozr1SUddhakl/PMdhVtWO/fw9QtDG0Nj4jh1yhyEimXvov/yz1Sd1ysnbjEOAJmUv+y9cE9ES1upoDs3hZyHjPkq4jpy3IBeF6m2OLZKRghV6eU7Z4nAnBN9ZXzolswGEpP+43+kjkFbRKsl/bfYQhxBqucsJQECClBo5GToBBidCpTp4qy2iURcVD40cHAOF91Sq3e59kzGSoAp7rRs1sFA3YA4tDB2DocfUC0nqHAfwFjWrOR48hpFmpb2PSVpGQiGmxcodqwyzodNkWthqHTLxF8Hr2evMo9A3Qx1vTX0MI+QmtTu5W/1jkPPwyPjv3JJhE+WqiZ7cZiDhlzwv7q7Zs2EHcWo5f9yHhTIAOkie/GLRB3SP7T7oAbNEkrlZeF7tA7FzQK/br92yIBYFO0xvbNLQAtT6GQ584W0cd3kKKO8Ms2F2kf5NjS1C8EbF2jkKqSdhl5UaHAoPQBIFdDS6mP/dwiAz9auZj1ySVBeVSthb7bIxkpVq2WmrZRcHFvG7aXstc+EGZQs4OigQMKclankLTdLgxmUb/y0+IHRB5yT72BuJBtQjhYsIHk0n8Fakmwk+jYZ1VQX8XmnKN+aitDa4HYspNwHnNUqIPg3C1AMhydmbzeOhBxJZPnn8HEexJ9Xaac+pIoBHRfssH20mxISlyoj+yVMh8ZI9zypOLaJlhwU7WRssw5HWgBtZCogDVSNm/+0+6AKXkGItSByKGADBNxELOb68J9TGJJvojlzS1Uz4vppuPOQ2EUNr3qw6L8NxV1UrCd5JNgQ3VavpaqhHYjeV71je24VmIEBF60hvnLbFApHPiw8MUtBHsc4tiwlmFeb1CnnpSyU3wmMBmL2OXXI19iVLOQ/8QlX3FLvJa02TQMNVGz7t3wfhBKf029gbbeMAY4RbCVockwESJFv5r0nD0dZ0jTs4O/Kz8XZhi6l+bachpzVKLPo8JqQEsc7pa+2joXaDXWss2G/iwLe1f2ovDHNhI9DKWA5oYgB3Ff7T4+lREbAibC8+Xzm3pYVlOzmv/aMwMuDeOL49o8XC4Pj4b5xnpiHDTWncrsyywaNlH/ov3aPQN2Q6YEAjEtVHldrtXr1AwzQWbq6rTs3XIfYx+mkPORCgB1V6OQqP08H3VaoY/7pRNjAk1e9cC0kDAVela6l/LHY1s9Y66N6NEjXHparp7a81F5YCpIq4Cy2T5fZlCz0eDIMgsoApuRtMs1H3ACqvOcoFsBSnpQvdLh0TMZcVi2zODDMBN2CL+Hrc8mGGdY2feJ9yEmCGcW8Ivtk3AZdUWlju/MZFhzHLeB89owQCB0//WDhPA6BnFX9pj+xD1WeUmzwfPTLAt2FuHe5NowH1Rpktzh78tiCntYt5b833YFZEThjO7NOF5xW7mb7IIJdwclxYCL4oAlXjRCuoL03zQfIxukxOHEMQdoHvPX0dJTMwMjq7qL59x+VnFRttjl2SlBaV6iwumeJwxyTaKL+b4dMDhKCq+K/ZJkQGta+IL5yWESfE6th/KULh17ULabnbZCN3dvVbbY+9hwHjJ+t4XkxDNfRUq6l+fZMQhmAqnjmqQXEAU7QL3S9dw6E3ZTtcKh6TpGakm61O/TPBJqTpb6hPclPltWT7uV9Z8AF2NfqMHg0SJCZlGgzezbMBFpM9ewlsrTLwpxXLHev/ssVmZJr5W/zi0FexS5k6nBKh9WPtH5pP3TLVh6V7Tf4dc6FSxItdOm1SARNESvyfSCKHMHOcWBjrvAORx9ELKT9tc2CXMP/67niC0bYVjpnPaaVHYTNrG5nqLQOwUwWKCZ+NU/Dm8fr5Go2CYEe0Ghh/SzVzAYQgqylraSHhlsEr+E8MIlEnBI4ofu0SMZbRW2kpPzQHZ2aV6u1rLsMRt7XfaY/4EzFmhFoZDzjSgBcAKp/pygFwUNeku23rbRMRY4f/GE4Nc6RnZJtZHjnCYDZ0iW+5WlZDkabFyln/PXfFo6E6GO89pkWCptvIi82zQMfXiT1p7Sz3sSfV2mnPqSMBd1DKOO6sEqHD5HopHswSoTGDSQ4O3+02IXZ0Twi/PfdhhiAaiLpsMmGjRFvY21zDViUyDFgZnoxzxSd16mhvDfPwsvAZCI54gxEi1IoZDvmkFyA3ewop6iyzEef1C+2PXQPgR1Xq2H+pJ0GnVdvcL79nVxA0xPqcLb2iQZbEa1l+KMMhR2Uu7I/9opXGBB4o2ZplxzJGJatJ2y0T8Rdxi+nuHEYQtpAqne5sgoAGdHvraRsVkPSnZDtpPx1S1Sb16+zPLOMwIiQarU79kqFHdJ07OYvjdqHHBZvJLj0DxYf0Lsh/PWIQp8W7qI+Ik6BDo/x77X7d57FX1cotDr3XgCeUnhkvzOLQdyFKSS+sEnGxJ9kMPs75shGWBTpJ753SRRe06zmqbLPF57Q/yd/cd6ehIjw8SO+tt4HXAQq5fq231MYE+7xuzHPBtpRemW8NNTd1AyvKme8sxyAnha8rDz0ChPIXbmiunIMU1oRrmGuoxSdB5BCq+NuMY3G3oSsJPjjC0UcUWqyP/AbQh+WuzYi65Nag=="
};
