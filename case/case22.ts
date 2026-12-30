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
  "encodedSolution": "dd1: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"
};
