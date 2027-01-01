import type { CaseDefinition } from '../src/engine/types';

export const CASE_24: CaseDefinition = {
  "id": "nowthwaite-everstile-2031",
  "title": "There Is a Bus to Nowthwaite",
  "clientOrganisation": "Fothergale’s Walking Maps",
  "clientSector": "Walking maps, printed on cloth since 1931",
  "supplierName": "Wayhallow Ltd",
  "proposedService": "Everstile: decides what is on the maps, draws the sheets, and sends them to the printer and to people’s telephones",
  "dataHeldSummary": "Nine sheets of hills, and where eleven thousand walkers have been",
  "contractValueSummary": "£31,500 over three years",
  "decisionDeadlineSummary": "Friday 23 May 2031, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Nowthwaite is a village on a walking map. The man who drew it made it up, in 1934, to catch anybody who copied him. It is a field. Since Easter it has had a bus twice a day, seventeen residents, and an inn with four and a half stars. On Saturday a couple from Hull are to have their marriage blessed in the chapel. The owner of the map would like to know who lives there, and whether to send a card. She has until Friday.",
  "managerName": "Rosamund Fothergale",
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
      "09:00 BOOTS",
      "12:30 SANDWICH",
      "16:00 STOVE"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The Toll House",
      "kindLabel": "MAP HOUSE · 1931",
      "city": "Skirrowgate",
      "summary": "A stove, nine sheets, and a cellar full of copper plates. Everything is slightly wet.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "High Intake",
      "kindLabel": "FARM",
      "city": "Skirrowdale",
      "summary": "A gate, a field, a stone barn and a beck. There is a new bus stop.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "The square",
      "kindLabel": "TOWN",
      "city": "Skirrowgate",
      "summary": "A surgery, a bandstand, a bus with its engine running, and the only mast in the dale.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-04",
      "name": "Wayhallow Ltd",
      "kindLabel": "SUPPLIER",
      "city": "Milton Keynes",
      "summary": "Maps for telephones. The office is on the second roundabout.",
      "tileAccent": "coral"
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
      "title": "A Private Matter",
      "subtitle": "Read it, and then put it on the stove",
      "categoryLabel": "INTERNAL MEMO",
      "date": "19 May 2031",
      "author": "Rosamund Fothergale",
      "fromRole": "Rosamund Fothergale, owner",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "text": "Wayhallow Ltd, Milton Keynes",
            "contextLabel": "Memo · Supplier"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "text": "Everstile: decides what is on our maps, draws the sheets, and sends them to the printer and to people’s telephones",
            "contextLabel": "Memo · Service"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "text": "£31,500 over three years",
            "contextLabel": "Memo · Value"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "text": "Friday 23 May 2031, 17:00",
            "contextLabel": "Memo · Decision"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "text": "We have made walking maps in the Toll House at Skirrowgate since 1931. There are nine sheets. They smell of ink and wet dog, and they are printed on cloth, so that you can read them in the rain and sit on them afterwards.",
          "contextLabel": "Memo · The house"
        },
        {
          "pinId": "d01-p06",
          "text": "In 1934 my grandfather finished Sheet 7. It has Skirrowdale on it, and the tops, and a village called Nowthwaite, with an inn and a chapel. There is no such village. It is a field. He made it up, so that anybody who copied the sheet would copy that as well. In 1951 somebody did.",
          "contextLabel": "Memo · The trap"
        },
        {
          "pinId": "d01-p07",
          "text": "My father told me on my birthday, and I have now told you. My staff do not know. Mr Sprake, our surveyor, has checked it every spring for twenty-two years and has always reported no change. I have never liked to ask.",
          "contextLabel": "Memo · Who knows"
        },
        {
          "pinId": "d01-p08",
          "text": "On 3 March we put Everstile on trial. It has made forty-one changes to Sheet 7, and about six hundred people have been trying the new one on their telephones. It has also gone through what was there before. It kept Nowthwaite. It says that it has checked.",
          "contextLabel": "Memo · The trial"
        },
        {
          "pinId": "d01-p09",
          "text": "Since Easter Nowthwaite has had a bus, twice a day. It has seventeen residents. The inn has four and a half stars. On Saturday a couple from Hull are to have their marriage blessed in the chapel, and they have written to ask me who has the key.",
          "contextLabel": "Memo · The village"
        },
        {
          "pinId": "d01-p10",
          "text": "I cannot ask Wayhallow who these people are without telling them that we made it up. And I should like to know who they are. If somebody has moved in, I ought to send a card.",
          "contextLabel": "Memo · My difficulty"
        },
        {
          "pinId": "d01-p11",
          "text": "If I sign on Friday at five, the new Sheet 7 goes on the press and all eleven thousand telephones change over in the same minute, in time for the bank holiday on Monday. The printer can hold it until Monday 2 June, for £300. I had rather that he did not.",
          "contextLabel": "Memo · The deadline"
        },
        {
          "pinId": "d01-p12",
          "text": "Find out who lives at Nowthwaite. Then tell me whether I may sign.",
          "contextLabel": "Memo · What I want"
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Everstile",
      "subtitle": "Answers from Wayhallow Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "12 May 2031",
      "author": "Fergal Dainty",
      "respondentOrg": "Wayhallow Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "text": "Completed by Fergal Dainty, managing director, on 12 May 2031.",
        "contextLabel": "SAQ · Declaration"
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "PLACE-01",
          "domain": "Places",
          "questionPin": {
            "pinId": "d02-p02",
            "text": "How do you know that a place is there?",
            "contextLabel": "SAQ · PLACE-01 question"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "text": "Nothing goes on the map until three sources agree about it.",
            "contextLabel": "SAQ · PLACE-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "text": "No errors recorded for locations confirmed by three sources.",
            "contextLabel": "SAQ · PLACE-01 notes"
          }
        },
        {
          "rowId": "q-02",
          "refCode": "PLACE-02",
          "domain": "Places",
          "questionPin": {
            "pinId": "d02-p05",
            "text": "When do you take something off?",
            "contextLabel": "SAQ · PLACE-02 question"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "text": "A feature must have ceased to exist before it can be removed.",
            "contextLabel": "SAQ · PLACE-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "text": "Scope: printed sheet and telephone map.",
            "contextLabel": "SAQ · PLACE-02 notes"
          }
        },
        {
          "rowId": "q-03",
          "refCode": "PATH-01",
          "domain": "Paths",
          "questionPin": {
            "pinId": "d02-p08",
            "text": "Where do new paths come from?",
            "contextLabel": "SAQ · PATH-01 question"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "text": "Every new path has been walked by its users. No paths are fabricated.",
            "contextLabel": "SAQ · PATH-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "text": "Paths are based on recorded journeys.",
            "contextLabel": "SAQ · PATH-01 notes"
          }
        },
        {
          "rowId": "q-04",
          "refCode": "PATH-02",
          "domain": "Paths",
          "questionPin": {
            "pinId": "d02-p11",
            "text": "What about the public rights of way?",
            "contextLabel": "SAQ · PATH-02 question"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "text": "All 212 on the county’s list are on Sheet 7, and in the right place.",
            "contextLabel": "SAQ · PATH-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "text": "All 212 entries were counted.",
            "contextLabel": "SAQ · PATH-02 notes"
          }
        },
        {
          "rowId": "q-05",
          "refCode": "WHO-01",
          "domain": "People",
          "questionPin": {
            "pinId": "d02-p14",
            "text": "What do you know about the people who walk?",
            "contextLabel": "SAQ · WHO-01 question"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "text": "Individuals cannot be identified.",
            "contextLabel": "SAQ · WHO-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "text": "The records supplied to Wayhallow contain location points only.",
            "contextLabel": "SAQ · WHO-01 notes"
          }
        },
        {
          "rowId": "q-06",
          "refCode": "TIME-01",
          "domain": "Times",
          "questionPin": {
            "pinId": "d02-p17",
            "text": "How long does a walk take?",
            "contextLabel": "SAQ · TIME-01 question"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "text": "Walking times are accurate to the minute.",
            "contextLabel": "SAQ · TIME-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "text": "We use a rule that mountaineers have used since 1892.",
            "contextLabel": "SAQ · TIME-01 notes"
          }
        },
        {
          "rowId": "q-07",
          "refCode": "TEL-01",
          "domain": "Telephones",
          "questionPin": {
            "pinId": "d02-p20",
            "text": "What if there is no signal?",
            "contextLabel": "SAQ · TEL-01 question"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "text": "The map is in the telephone. It works without a signal.",
            "contextLabel": "SAQ · TEL-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "text": "The offline test at your office passed.",
            "contextLabel": "SAQ · TEL-01 notes"
          }
        },
        {
          "rowId": "q-08",
          "refCode": "TEL-02",
          "domain": "Telephones",
          "questionPin": {
            "pinId": "d02-p23",
            "text": "Does it know where you are?",
            "contextLabel": "SAQ · TEL-02 question"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "text": "The dot on the map is right to within three metres.",
            "contextLabel": "SAQ · TEL-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "text": "No loss of position recorded.",
            "contextLabel": "SAQ · TEL-02 notes"
          }
        },
        {
          "rowId": "q-09",
          "refCode": "HAND-01",
          "domain": "The house",
          "questionPin": {
            "pinId": "d02-p26",
            "text": "May we still draw things ourselves?",
            "contextLabel": "SAQ · HAND-01 question"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "text": "Yes. What you draw by hand goes on a layer of your own, and we leave it alone.",
            "contextLabel": "SAQ · HAND-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "text": "The layer is reserved for the house.",
            "contextLabel": "SAQ · HAND-01 notes"
          }
        },
        {
          "rowId": "q-10",
          "refCode": "BACK-01",
          "domain": "Copies",
          "questionPin": {
            "pinId": "d02-p29",
            "text": "What if a sheet is spoiled?",
            "contextLabel": "SAQ · BACK-01 question"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "text": "We can put it back in under ten minutes. We did it on 9 April.",
            "contextLabel": "SAQ · BACK-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "text": "Cause of damage: liquid spill.",
            "contextLabel": "SAQ · BACK-01 notes"
          }
        },
        {
          "rowId": "q-11",
          "refCode": "LEAVE-01",
          "domain": "Leaving",
          "questionPin": {
            "pinId": "d02-p32",
            "text": "What if we want to leave?",
            "contextLabel": "SAQ · LEAVE-01 question"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "text": "Three months’ notice. There is nothing more to pay.",
            "contextLabel": "SAQ · LEAVE-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "text": "Written notice preferred.",
            "contextLabel": "SAQ · LEAVE-01 notes"
          }
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-03",
      "code": "PLAN-03",
      "title": "How the Map Knows",
      "subtitle": "Everstile at the Toll House",
      "categoryLabel": "SYSTEM PLAN",
      "date": "3 Mar 2031",
      "author": "Rafi Quenby",
      "revisionPin": {
        "pinId": "d03-p01",
        "text": "Everstile at Fothergale’s, The Toll House, Skirrowgate. Drawn by R. Quenby, 3 March 2031, indoors.",
        "contextLabel": "Plan · Title block"
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 628,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone THE TOLL HOUSE",
          "label": "THE TOLL HOUSE",
          "sublabel": "Ink, stove, boots",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 592
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone EVERSTILE",
          "label": "EVERSTILE",
          "sublabel": "Wayhallow’s computer, 10.61.0.10",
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
          "sublabel": "Where the hills are",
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
          "contextLabel": "Plan · Box Drawing office",
          "label": "Drawing office",
          "sublabel": "Nine sheets, since 1931",
          "nodeType": "client",
          "x": 30,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Surveyors",
          "label": "Surveyors",
          "sublabel": "Four, with boots",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box List of heights",
          "label": "List of heights",
          "sublabel": "In a drawer",
          "nodeType": "data",
          "x": 30,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box House layer",
          "label": "House layer",
          "sublabel": "Drawn by hand",
          "nodeType": "client",
          "x": 30,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Shop",
          "label": "Shop",
          "sublabel": "Maps, and dry socks",
          "nodeType": "client",
          "x": 30,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a6",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Copper plates",
          "label": "Copper plates",
          "sublabel": "The old sheets, in the cellar",
          "nodeType": "ops",
          "x": 30,
          "y": 524,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-b1",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Place checker",
          "label": "Place checker",
          "sublabel": "Wants three that agree",
          "nodeType": "compute",
          "x": 386,
          "y": 74,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b2",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Path maker",
          "label": "Path maker",
          "sublabel": "Counts walks",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b3",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Time maker",
          "label": "Time maker",
          "sublabel": "Distance and height",
          "nodeType": "compute",
          "x": 386,
          "y": 254,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b4",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Drawing engine",
          "label": "Drawing engine",
          "sublabel": "Decides what is shown",
          "nodeType": "compute",
          "x": 386,
          "y": 344,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b5",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Telephone map",
          "label": "Telephone map",
          "sublabel": "All nine sheets",
          "nodeType": "compute",
          "x": 386,
          "y": 434,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b6",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Sheet store",
          "label": "Sheet store",
          "sublabel": "Copied every night",
          "nodeType": "data",
          "x": 386,
          "y": 524,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-c1",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Lists and guides",
          "label": "Lists and guides",
          "sublabel": "Buses, parcels, inns",
          "nodeType": "external",
          "x": 756,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c2",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Dots",
          "label": "Dots",
          "sublabel": "Bought by the thousand",
          "nodeType": "external",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c3",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Air survey",
          "label": "Air survey",
          "sublabel": "Once a year",
          "nodeType": "external",
          "x": 756,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c4",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Box Rundqvist Kartor AB",
          "label": "Rundqvist Kartor AB",
          "sublabel": "Malmö. The engine is theirs",
          "nodeType": "external",
          "x": 756,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c5",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Box Latchgate BV",
          "label": "Latchgate BV",
          "sublabel": "Utrecht. Says yes",
          "nodeType": "external",
          "x": 756,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c6",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Box The printer",
          "label": "The printer",
          "sublabel": "Fridays",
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
          "contextLabel": "Plan · Line 01 Names of places",
          "fromNodeId": "n-c1",
          "toNodeId": "n-b1",
          "label": "Names of places",
          "protocol": "Internet"
        },
        {
          "id": "e-02",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Line 02 Where they went",
          "fromNodeId": "n-c2",
          "toNodeId": "n-b2",
          "label": "Where they went",
          "protocol": "Internet"
        },
        {
          "id": "e-03",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Line 03 Heights",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Heights",
          "protocol": "Typed in"
        },
        {
          "id": "e-04",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Line 04 New heights",
          "fromNodeId": "n-c3",
          "toNodeId": "n-b3",
          "label": "New heights",
          "protocol": "Internet"
        },
        {
          "id": "e-05",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Line 05 By hand",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "By hand",
          "protocol": "Network"
        },
        {
          "id": "e-06",
          "pinId": "d03-p28",
          "contextLabel": "Plan · Line 06 Notices",
          "fromNodeId": "n-c4",
          "toNodeId": "n-b4",
          "label": "Notices",
          "protocol": "Internet"
        },
        {
          "id": "e-07",
          "pinId": "d03-p29",
          "contextLabel": "Plan · Line 07 Permission",
          "fromNodeId": "n-c5",
          "toNodeId": "n-b5",
          "label": "Permission",
          "protocol": "Internet"
        },
        {
          "id": "e-08",
          "pinId": "d03-p30",
          "contextLabel": "Plan · Line 08 Sheets",
          "fromNodeId": "n-b6",
          "toNodeId": "n-c6",
          "label": "Sheets",
          "protocol": "Internet"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p31",
          "text": "The surveyors are on the plan because Miss Fothergale asked where they were. Nothing goes in or out of them.",
          "contextLabel": "Plan · Note on the surveyors"
        },
        {
          "pinId": "d03-p32",
          "text": "The copper plates are not joined to anything. I am told that they still work. I have not been down there, because of the dust.",
          "contextLabel": "Plan · Note on the plates"
        },
        {
          "pinId": "d03-p33",
          "text": "I have not drawn the hills. Everstile has them already.",
          "contextLabel": "Plan · Note on the hills"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "SHEET-7",
      "title": "What Has Changed on Sheet 7",
      "subtitle": "Skirrowdale and the tops, old sheet and new",
      "categoryLabel": "PROOF SHEET",
      "date": "16 May 2031",
      "author": "Printed by Everstile",
      "headerNotePin": {
        "pinId": "d04-p01",
        "text": "The sheet of 2026 beside the one that is waiting to be printed. There are 41 changes. These are the ones that Miss Fothergale put a pencil mark beside, and a few things that stayed. Distances are in miles. Heights are in metres, as on every sheet since 1974.",
        "contextLabel": "Sheet 7 · Heading"
      },
      "columns": [
        "Place",
        "On the new sheet",
        "Reason given"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "text": "Nowthwaite",
              "contextLabel": "Sheet 7 · Row 01, Place"
            },
            {
              "pinId": "d04-p03",
              "text": "Stays. Now has 17 residents and a bus",
              "contextLabel": "Sheet 7 · Row 01, On the new sheet"
            },
            {
              "pinId": "d04-p04",
              "text": "Three sources agree: Skirrowdale Omnibus, Hobbleday Parcels, the Stile and Kettle guide",
              "contextLabel": "Sheet 7 · Row 01, Reason given"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p05",
              "text": "Corbie Edge",
              "contextLabel": "Sheet 7 · Row 02, Place"
            },
            {
              "pinId": "d04-p06",
              "text": "New path, 1.1 miles",
              "contextLabel": "Sheet 7 · Row 02, On the new sheet"
            },
            {
              "pinId": "d04-p07",
              "text": "Well trodden. 17 regular walkers. Not on the county’s list",
              "contextLabel": "Sheet 7 · Row 02, Reason given"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p08",
              "text": "Glebe Fields",
              "contextLabel": "Sheet 7 · Row 03, Place"
            },
            {
              "pinId": "d04-p09",
              "text": "New path, 0.6 miles, from the back of the Toll House to the back of Mill Row",
              "contextLabel": "Sheet 7 · Row 03, On the new sheet"
            },
            {
              "pinId": "d04-p10",
              "text": "Well trodden. Not on the county’s list",
              "contextLabel": "Sheet 7 · Row 03, Reason given"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p11",
              "text": "The Nine Aunts, standing stones",
              "contextLabel": "Sheet 7 · Row 04, Place"
            },
            {
              "pinId": "d04-p12",
              "text": "Taken off",
              "contextLabel": "Sheet 7 · Row 04, On the new sheet"
            },
            {
              "pinId": "d04-p13",
              "text": "Not for display",
              "contextLabel": "Sheet 7 · Row 04, Reason given"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p14",
              "text": "Old Hush, shafts 1, 2 and 3",
              "contextLabel": "Sheet 7 · Row 05, Place"
            },
            {
              "pinId": "d04-p15",
              "text": "Taken off",
              "contextLabel": "Sheet 7 · Row 05, On the new sheet"
            },
            {
              "pinId": "d04-p16",
              "text": "Not for display",
              "contextLabel": "Sheet 7 · Row 05, Reason given"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p17",
              "text": "Cold Keld, dew pond",
              "contextLabel": "Sheet 7 · Row 06, Place"
            },
            {
              "pinId": "d04-p18",
              "text": "Taken off",
              "contextLabel": "Sheet 7 · Row 06, On the new sheet"
            },
            {
              "pinId": "d04-p19",
              "text": "Not for display",
              "contextLabel": "Sheet 7 · Row 06, Reason given"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p20",
              "text": "High Fold",
              "contextLabel": "Sheet 7 · Row 07, Place"
            },
            {
              "pinId": "d04-p21",
              "text": "Taken off",
              "contextLabel": "Sheet 7 · Row 07, On the new sheet"
            },
            {
              "pinId": "d04-p22",
              "text": "Not for display",
              "contextLabel": "Sheet 7 · Row 07, Reason given"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p23",
              "text": "Long Fold",
              "contextLabel": "Sheet 7 · Row 08, Place"
            },
            {
              "pinId": "d04-p24",
              "text": "Stays",
              "contextLabel": "Sheet 7 · Row 08, On the new sheet"
            },
            {
              "pinId": "d04-p25",
              "text": "Seen from the air",
              "contextLabel": "Sheet 7 · Row 08, Reason given"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p26",
              "text": "Skirrow Top",
              "contextLabel": "Sheet 7 · Row 09, Place"
            },
            {
              "pinId": "d04-p27",
              "text": "742. It was 741",
              "contextLabel": "Sheet 7 · Row 09, On the new sheet"
            },
            {
              "pinId": "d04-p28",
              "text": "New height, from the air",
              "contextLabel": "Sheet 7 · Row 09, Reason given"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d04-p29",
              "text": "Skirrow Horseshoe, the long walk",
              "contextLabel": "Sheet 7 · Row 10, Place"
            },
            {
              "pinId": "d04-p30",
              "text": "12 miles, 1,220 of climbing, 4 hours 37 minutes. The old sheet gave no time",
              "contextLabel": "Sheet 7 · Row 10, On the new sheet"
            },
            {
              "pinId": "d04-p31",
              "text": "Worked out",
              "contextLabel": "Sheet 7 · Row 10, Reason given"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d04-p32",
              "text": "Bandstand, Skirrowgate",
              "contextLabel": "Sheet 7 · Row 11, Place"
            },
            {
              "pinId": "d04-p33",
              "text": "Taken off on 4 March. Back on 5 March",
              "contextLabel": "Sheet 7 · Row 11, On the new sheet"
            },
            {
              "pinId": "d04-p34",
              "text": "Drawn by hand, R.F.",
              "contextLabel": "Sheet 7 · Row 11, Reason given"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d04-p35",
              "text": "The chip shop",
              "contextLabel": "Sheet 7 · Row 12, Place"
            },
            {
              "pinId": "d04-p36",
              "text": "Stays",
              "contextLabel": "Sheet 7 · Row 12, On the new sheet"
            },
            {
              "pinId": "d04-p37",
              "text": "Forty-four sources agree",
              "contextLabel": "Sheet 7 · Row 12, Reason given"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "POST-05",
      "title": "Letters to the Map House",
      "subtitle": "Five from May, and one plate",
      "categoryLabel": "LETTERS",
      "date": "16 May 2031",
      "author": "Several hands",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Janice Tranter, Hull",
          "to": "Fothergale’s Maps",
          "sentAt": "6 May 2031",
          "subject": "The key",
          "headerPin": {
            "pinId": "d05-p01",
            "text": "From Janice Tranter, Hull, 6 May 2031",
            "contextLabel": "Post · Miss Tranter, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p02",
              "text": "We are to be married in Hull on the Friday, and we would like a blessing at Nowthwaite Chapel on Saturday 24 May at two o’clock. We found it on your map. Nobody answers at the chapel. Do you know who has the key?",
              "contextLabel": "Post · Miss Tranter, The chapel"
            },
            {
              "pinId": "d05-p03",
              "text": "There are eighty of us. We have booked the bus for everybody and lunch at the inn, or at least we have written to the inn three times and nobody has said no. It has very good stars.",
              "contextLabel": "Post · Miss Tranter, The arrangements"
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Mrs Una Capstick, Skirrowgate Baking Circle",
          "to": "The Editor of the Map",
          "sentAt": "30 April 2031",
          "subject": "Our new neighbours",
          "headerPin": {
            "pinId": "d05-p04",
            "text": "From Mrs Una Capstick, Skirrowgate Baking Circle, 30 April 2031",
            "contextLabel": "Post · Mrs Capstick, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p05",
              "text": "When we saw that seventeen people had moved into Nowthwaite we baked them a cake each. Mr Pickersgill took them up on the bus and left them in the barn, because he could not see a front door.",
              "contextLabel": "Post · Mrs Capstick, The cakes"
            },
            {
              "pinId": "d05-p06",
              "text": "By the morning every one had been eaten, and so had the paper plates. We have had no note. I do not say that we expected one. But one does wonder how they were brought up.",
              "contextLabel": "Post · Mrs Capstick, The thanks"
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Leonard Ashby, Leeds",
          "to": "Fothergale’s Maps",
          "sentAt": "21 April 2031",
          "subject": "Four hours and thirty-seven minutes",
          "headerPin": {
            "pinId": "d05-p07",
            "text": "From Leonard Ashby, Leeds, 21 April 2031",
            "contextLabel": "Post · Mr Ashby, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p08",
              "text": "My wife and I did the Skirrow Horseshoe on Good Friday, with your telephone map. It says 4 hours 37 minutes. My wife is seventy-one and walks like a train. We took 6 hours and 5 minutes, and we did not stop for the view.",
              "contextLabel": "Post · Mr Ashby, The walk"
            },
            {
              "pinId": "d05-p09",
              "text": "I mention it because she has been cross about it ever since. She would like to know who did it in 4 hours 37, and how old they were.",
              "contextLabel": "Post · Mr Ashby, The remark"
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Clive Mossop, Darlington",
          "to": "Fothergale’s Maps",
          "sentAt": "12 May 2031",
          "subject": "Manners on Corbie Edge",
          "headerPin": {
            "pinId": "d05-p10",
            "text": "From Clive Mossop, Darlington, 12 May 2031",
            "contextLabel": "Post · Mr Mossop, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p11",
              "text": "I tried your new path along Corbie Edge on Sunday. It is about as wide as a tea tray. I would call the views excellent, but I had my eyes shut for most of them.",
              "contextLabel": "Post · Mr Mossop, The path"
            },
            {
              "pinId": "d05-p12",
              "text": "Halfway along I met a large party coming the other way in single file. I said good morning. Not one of them answered, and not one of them would give way. In the end I had to lie down.",
              "contextLabel": "Post · Mr Mossop, The other party"
            }
          ]
        },
        {
          "messageId": "m-05",
          "from": "Brother Alder, Friends of the Nine Aunts",
          "to": "Fothergale’s Maps",
          "sentAt": "24 March 2031",
          "subject": "The first day of spring",
          "headerPin": {
            "pinId": "d05-p13",
            "text": "From Brother Alder, Friends of the Nine Aunts, 24 March 2031",
            "contextLabel": "Post · Brother Alder, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p14",
              "text": "Thirty of us came by night on 20 March to greet the spring at the Nine Aunts. We had the telephone map. The Aunts are not on it. We walked about until it was light, and then we greeted the spring in the car park.",
              "contextLabel": "Post · Brother Alder, The search"
            },
            {
              "pinId": "d05-p15",
              "text": "They have been standing there for 3,500 years. Has something happened to them? A lady in our party is one of the nine reincarnated, and she has not been herself.",
              "contextLabel": "Post · Brother Alder, The question"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-06",
      "code": "NOTE-06",
      "title": "Sheet 7 review",
      "subtitle": "Wayhallow to Fothergale’s",
      "categoryLabel": "LETTERS",
      "date": "16 May 2031",
      "author": "Fergal Dainty",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Fergal Dainty, Wayhallow Ltd",
          "to": "Rosamund Fothergale",
          "sentAt": "17 March 2031",
          "subject": "Sheet 7 checks",
          "headerPin": {
            "pinId": "d06-p01",
            "text": "From Fergal Dainty, Wayhallow Ltd, 17 March 2031",
            "contextLabel": "Wayhallow letters · First letter, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "text": "Everstile completed its review of Sheet 7. Queries were raised on a chapel, a bridge and two public houses. Nowthwaite is confirmed.",
              "contextLabel": "Wayhallow letters · First letter, The first fortnight"
            },
            {
              "pinId": "d06-p03",
              "text": "The three required sources for Nowthwaite were recorded by the second morning.",
              "contextLabel": "Wayhallow letters · First letter, Source count"
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Fergal Dainty, Wayhallow Ltd",
          "to": "Rosamund Fothergale",
          "sentAt": "16 May 2031",
          "subject": "Friday decision",
          "headerPin": {
            "pinId": "d06-p04",
            "text": "From Fergal Dainty, Wayhallow Ltd, 16 May 2031",
            "contextLabel": "Wayhallow letters · Second letter, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p05",
              "text": "Nowthwaite has been selected for the brochure cover on the basis of 17 recorded residents. No photograph supplied. The photographer reported fog or possible site error.",
              "contextLabel": "Wayhallow letters · Second letter, The brochure"
            },
            {
              "pinId": "d06-p06",
              "text": "I will call at 17:00 on Friday. On acceptance, printing begins and all mobile editions of Fothergale maps update in the same minute.",
              "contextLabel": "Wayhallow letters · Second letter, The hour"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-07",
      "code": "RULE-07",
      "title": "Rules for Making a Map",
      "subtitle": "Painted on a board above the stove",
      "categoryLabel": "HOUSE RULES",
      "date": "4 May 1934",
      "author": "Septimus Fothergale",
      "docControl": {
        "versionPin": {
          "pinId": "d07-p01",
          "text": "Painted in 1934. One line added in 1974, in a different hand",
          "contextLabel": "House rules · Version"
        },
        "ownerPin": {
          "pinId": "d07-p02",
          "text": "S. Fothergale",
          "contextLabel": "House rules · Owner"
        },
        "reviewCyclePin": {
          "pinId": "d07-p03",
          "text": "When the stove smokes",
          "contextLabel": "House rules · Review"
        },
        "classificationPin": {
          "pinId": "d07-p04",
          "text": "Everybody who holds a pen here",
          "contextLabel": "House rules · Readers"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Going",
          "clauses": [
            {
              "pinId": "d07-p05",
              "text": "Go and look.",
              "contextLabel": "House rules · 1.1"
            },
            {
              "pinId": "d07-p06",
              "text": "If you have not stood there, do not draw it. If you have stood there and cannot see it, say so.",
              "contextLabel": "House rules · 1.2"
            },
            {
              "pinId": "d07-p07",
              "text": "If two people tell you the same thing, find out who told them.",
              "contextLabel": "House rules · 1.3"
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Drawing",
          "clauses": [
            {
              "pinId": "d07-p08",
              "text": "What can kill a man goes on first. Shafts, bogs and bulls. The church can wait.",
              "contextLabel": "House rules · 2.1"
            },
            {
              "pinId": "d07-p09",
              "text": "A path is where people have a right to go. It is not where somebody went.",
              "contextLabel": "House rules · 2.2"
            },
            {
              "pinId": "d07-p10",
              "text": "Heights are in metres from this year. I do not like it either. W.F., 1974.",
              "contextLabel": "House rules · 2.3"
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Keeping quiet",
          "clauses": [
            {
              "pinId": "d07-p11",
              "text": "You will see things from a hill that people thought were private. Draw the wall. Leave out what was behind it.",
              "contextLabel": "House rules · 3.1"
            }
          ]
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-08",
      "code": "WHO-08",
      "title": "Who Does What",
      "subtitle": "Pinned up by the boots",
      "categoryLabel": "STAFF CHART",
      "date": "28 Apr 2031",
      "author": "Rosamund Fothergale",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "text": "Fothergale’s Walking Maps, The Toll House, Skirrowgate. Knock hard. We may be in the cellar.",
        "contextLabel": "Who does what · Heading"
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d08-p02",
          "contextLabel": "Who does what · Post Owner",
          "roleTitle": "Owner",
          "holderName": "Rosamund Fothergale",
          "department": "Front room",
          "meta": "Signs everything",
          "tier": 0
        },
        {
          "id": "o-2",
          "pinId": "d08-p03",
          "contextLabel": "Who does what · Post Colours",
          "roleTitle": "Colours",
          "holderName": "Ottoline Brack",
          "department": "Back room",
          "meta": "Woods are green. Do not argue",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-3",
          "pinId": "d08-p04",
          "contextLabel": "Who does what · Post Surveyor",
          "roleTitle": "Surveyor",
          "holderName": "Silvester Sprake",
          "department": "Out",
          "meta": "All nine sheets. Gates",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-4",
          "pinId": "d08-p05",
          "contextLabel": "Who does what · Post Shop and post",
          "roleTitle": "Shop and post",
          "holderName": "Mrs Una Capstick",
          "department": "Mornings",
          "meta": "Also cakes",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-5",
          "pinId": "d08-p06",
          "contextLabel": "Who does what · Post Second surveyors",
          "roleTitle": "Second surveyors",
          "holderName": "Three people",
          "department": "Out",
          "meta": "Usually wet",
          "parentId": "o-3",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p07",
          "text": "If anybody asks about Nowthwaite, send them to me. Do not guess.",
          "contextLabel": "Who does what · Footnote 1"
        },
        {
          "pinId": "d08-p08",
          "text": "I am not to be telephoned on a Thursday evening. I am walking.",
          "contextLabel": "Who does what · Footnote 2"
        },
        {
          "pinId": "d08-p09",
          "text": "If you see a light on High Intake at night, it is not one of ours. Or if it is, he has not told me.",
          "contextLabel": "Who does what · Footnote 3"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-09",
      "code": "TERMS-09",
      "title": "Draft Agreement",
      "subtitle": "Three years of Everstile",
      "categoryLabel": "DRAFT AGREEMENT",
      "date": "12 May 2031",
      "author": "Wayhallow Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "text": "Draft 2, 12 May 2031",
          "contextLabel": "Draft · Version"
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "text": "Wayhallow Ltd",
          "contextLabel": "Draft · Owner"
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "text": "Every May",
          "contextLabel": "Draft · Review"
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "text": "Contracting parties",
          "contextLabel": "Draft · Readers"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Sheets",
          "clauses": [
            {
              "pinId": "d09-p05",
              "text": "Everstile determines sheet content. The house may supply a hand-drawn layer for reproduction without alteration.",
              "contextLabel": "Draft · 1.1"
            },
            {
              "pinId": "d09-p06",
              "text": "Printed sheets remain fixed for one year. The telephone map may be updated daily.",
              "contextLabel": "Draft · 1.2"
            },
            {
              "pinId": "d09-p07",
              "text": "The house may defer printing indefinitely at its own expense.",
              "contextLabel": "Draft · 1.3"
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Third-party rights and data",
          "clauses": [
            {
              "pinId": "d09-p08",
              "text": "Rundqvist Kartor AB, Malmö, owns the drawing engine. Its notices apply to all maps produced using the engine.",
              "contextLabel": "Draft · 2.1"
            },
            {
              "pinId": "d09-p09",
              "text": "Wayhallow purchases location points from any available seller for the generation of paths.",
              "contextLabel": "Draft · 2.2"
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Telephone map",
          "clauses": [
            {
              "pinId": "d09-p10",
              "text": "The telephone shall request display authorisation from Latchgate BV, Utrecht, every hour for copy protection. Display shall be suspended in the absence of a response until authorisation is received.",
              "contextLabel": "Draft · 3.1"
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Variations, fees and termination",
          "clauses": [
            {
              "pinId": "d09-p11",
              "text": "Wayhallow shall implement sheet-specific settings within two working days of request. Its authority extends to paths, times and the hourly authorisation check but excludes the drawing engine.",
              "contextLabel": "Draft · 4.1"
            },
            {
              "pinId": "d09-p12",
              "text": "£31,500 over three years. Either party may terminate on three months’ notice.",
              "contextLabel": "Draft · 4.2"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-10",
      "code": "STARS-10",
      "title": "The Inn at Nowthwaite",
      "subtitle": "What the guests say. 4.5 stars",
      "categoryLabel": "GUEST REVIEWS",
      "date": "16 May 2031",
      "author": "The guests",
      "headerNotePin": {
        "pinId": "d10-p01",
        "text": "When a telephone has spent the night somewhere, Everstile asks it how it slept. Eight guests have answered. These are six of them, and nothing has been left out.",
        "contextLabel": "Reviews · Heading"
      },
      "columns": [
        "Night of",
        "Stars",
        "What they said"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d10-p02",
              "text": "Sat 8 March",
              "contextLabel": "Reviews · Row 01, Night of"
            },
            {
              "pinId": "d10-p03",
              "text": "5",
              "contextLabel": "Reviews · Row 01, Stars"
            },
            {
              "pinId": "d10-p04",
              "text": "We set off at one and should have been home for tea. We were so glad to see a door. Nobody at the desk. No desk.",
              "contextLabel": "Reviews · Row 01, What they said"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d10-p05",
              "text": "Sat 8 March",
              "contextLabel": "Reviews · Row 02, Night of"
            },
            {
              "pinId": "d10-p06",
              "text": "4",
              "contextLabel": "Reviews · Row 02, Stars"
            },
            {
              "pinId": "d10-p07",
              "text": "Very dark. The other guests had gone to bed and did not want to talk. One of them ate my hat.",
              "contextLabel": "Reviews · Row 02, What they said"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d10-p08",
              "text": "Sat 26 April",
              "contextLabel": "Reviews · Row 03, Night of"
            },
            {
              "pinId": "d10-p09",
              "text": "5",
              "contextLabel": "Reviews · Row 03, Stars"
            },
            {
              "pinId": "d10-p10",
              "text": "By the time that it got dark we had two hours still to go. The bed was hay, but there was a great deal of it.",
              "contextLabel": "Reviews · Row 03, What they said"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d10-p11",
              "text": "Sat 26 April",
              "contextLabel": "Reviews · Row 04, Night of"
            },
            {
              "pinId": "d10-p12",
              "text": "4",
              "contextLabel": "Reviews · Row 04, Stars"
            },
            {
              "pinId": "d10-p13",
              "text": "I asked for a room with a view, and there was no roof at that end. You could see every star. I have given it four of them.",
              "contextLabel": "Reviews · Row 04, What they said"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d10-p14",
              "text": "Sat 26 April",
              "contextLabel": "Reviews · Row 05, Night of"
            },
            {
              "pinId": "d10-p15",
              "text": "5",
              "contextLabel": "Reviews · Row 05, Stars"
            },
            {
              "pinId": "d10-p16",
              "text": "Warm. I do not know who I was lying next to, but they were very warm.",
              "contextLabel": "Reviews · Row 05, What they said"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d10-p17",
              "text": "Sat 26 April",
              "contextLabel": "Reviews · Row 06, Night of"
            },
            {
              "pinId": "d10-p18",
              "text": "4",
              "contextLabel": "Reviews · Row 06, Stars"
            },
            {
              "pinId": "d10-p19",
              "text": "Breakfast was at five, outside, and it was not for us.",
              "contextLabel": "Reviews · Row 06, What they said"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-11",
      "code": "WHY-11",
      "title": "How Nowthwaite Was Checked",
      "subtitle": "Source and verification history",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 May 2031",
      "author": "Printed by Rafi Quenby",
      "systemName": "EVERSTILE · PLACE CHECKER",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "text": "Nowthwaite, events from 3 March. Sheet 7 place register and source checks. Agreement count excludes the sheet under review.",
        "contextLabel": "Check log · Range"
      },
      "sourceHeading": "Came from",
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "WHY-11 · Row 01",
          "timestamp": "Tue 4 Mar 2031 09:14:02",
          "actor": "Old Sheet 7",
          "sourceIp": "Fothergale’s",
          "action": "Found",
          "target": "Village, inn, chapel",
          "outcome": "DOUBTFUL",
          "detail": "Source on file: original sheet"
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "WHY-11 · Row 02",
          "timestamp": "Tue 4 Mar 2031 09:15:40",
          "actor": "R. Fothergale",
          "sourceIp": "Her desk",
          "action": "Enquiry",
          "target": "“Is there anything on this sheet that is not there?”",
          "outcome": "NO",
          "detail": "Response 4 min after opening"
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "WHY-11 · Row 03",
          "timestamp": "Tue 4 Mar 2031 19:00:00",
          "actor": "Sheet 7",
          "sourceIp": "Place checker",
          "action": "Checked",
          "target": "Nowthwaite",
          "outcome": "PENDING",
          "detail": "Duplicate entries 0"
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "WHY-11 · Row 04",
          "timestamp": "Tue 4 Mar 2031 21:30:11",
          "actor": "Skirrowdale Omnibus",
          "sourceIp": "List of stops",
          "action": "Agreed",
          "target": "Nowthwaite, by request",
          "outcome": "1 OF 3",
          "detail": "On the list since 1998"
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "WHY-11 · Row 05",
          "timestamp": "Wed 5 Mar 2031 02:12:55",
          "actor": "Hobbleday Parcels",
          "sourceIp": "List of addresses",
          "action": "Agreed",
          "target": "Nowthwaite, inn and chapel",
          "outcome": "2 OF 3",
          "detail": "Parcel count 0"
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "WHY-11 · Row 06",
          "timestamp": "Wed 5 Mar 2031 02:13:20",
          "actor": "Stile and Kettle",
          "sourceIp": "Guide to inns",
          "action": "Agreed",
          "target": "Nowthwaite, inn",
          "outcome": "3 OF 3",
          "detail": "“Not visited this year”"
        },
        {
          "pinId": "d11-p13",
          "contextLabel": "WHY-11 · Row 07",
          "timestamp": "Wed 5 Mar 2031 02:13:20",
          "actor": "Sheet 7",
          "sourceIp": "Place checker",
          "action": "Checked",
          "target": "Nowthwaite",
          "outcome": "PASS",
          "detail": "Required fields present"
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "WHY-11 · Row 08",
          "timestamp": "Wed 5 Mar 2031 02:13:21",
          "actor": "Nowthwaite",
          "sourceIp": "Place checker",
          "action": "Settled",
          "target": "Village",
          "outcome": "TRUE",
          "detail": "Three sources agree"
        },
        {
          "pinId": "d11-p14",
          "contextLabel": "WHY-11 · Row 09",
          "timestamp": "Wed 5 Mar 2031 03:00:00",
          "actor": "Sheet 7",
          "sourceIp": "Place register",
          "action": "Copied",
          "target": "Nowthwaite",
          "outcome": "DONE",
          "detail": "Nightly copy verified"
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "WHY-11 · Row 10",
          "timestamp": "Wed 2 Apr 2031 06:00:00",
          "actor": "Nowthwaite",
          "sourceIp": "Path maker",
          "action": "Counted",
          "target": "Residents",
          "outcome": "17",
          "detail": "Same place, 30 nights running"
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "WHY-11 · Row 11",
          "timestamp": "Wed 2 Apr 2031 06:00:09",
          "actor": "Skirrowdale Omnibus",
          "sourceIp": "Place checker",
          "action": "Notification",
          "target": "“Village, 17 residents”",
          "outcome": "SENT",
          "detail": "Subscription active"
        },
        {
          "pinId": "d11-p15",
          "contextLabel": "WHY-11 · Row 12",
          "timestamp": "Wed 2 Apr 2031 06:00:10",
          "actor": "Sheet 7",
          "sourceIp": "Place register",
          "action": "Updated",
          "target": "Nowthwaite",
          "outcome": "DONE",
          "detail": "Index refreshed"
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "WHY-11 · Row 13",
          "timestamp": "Mon 14 Apr 2031 08:05:00",
          "actor": "Skirrowdale Omnibus",
          "sourceIp": "Timetable",
          "action": "Agreed",
          "target": "Nowthwaite, two buses a day",
          "outcome": "4 OF 3",
          "detail": "Confirmation threshold 3"
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "WHY-11 · Row 14",
          "timestamp": "Sun 27 Apr 2031 09:20:31",
          "actor": "Nowthwaite",
          "sourceIp": "Guests",
          "action": "Counted",
          "target": "Inn, 8 guests",
          "outcome": "4.5 STARS",
          "detail": "Rating above Skirrowgate"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-12",
      "code": "LEDGER-12",
      "title": "Who Has Had Sheet 7",
      "subtitle": "Everybody who has been allowed to copy it, and one who was not",
      "categoryLabel": "LEDGER",
      "date": "19 May 2031",
      "author": "Three Fothergales",
      "headerNotePin": {
        "pinId": "d12-p01",
        "text": "Begun by S. Fothergale in 1946. One line for each time that somebody has copied from Sheet 7. We do not lend the plates.",
        "contextLabel": "Ledger · Heading"
      },
      "columns": [
        "Year",
        "Who",
        "What they took",
        "What they gave"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d12-p02",
              "text": "1951",
              "contextLabel": "Ledger · Row 01, Year"
            },
            {
              "pinId": "d12-p03",
              "text": "Nunwick & Son, maps, Mill Row",
              "contextLabel": "Ledger · Row 01, Who"
            },
            {
              "pinId": "d12-p04",
              "text": "All of it. They did not ask. Settled on the steps of the court",
              "contextLabel": "Ledger · Row 01, What they took"
            },
            {
              "pinId": "d12-p05",
              "text": "£40 a year, for as long as they sell it",
              "contextLabel": "Ledger · Row 01, What they gave"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d12-p06",
              "text": "1969",
              "contextLabel": "Ledger · Row 02, Year"
            },
            {
              "pinId": "d12-p07",
              "text": "The Skirrowgate school",
              "contextLabel": "Ledger · Row 02, Who"
            },
            {
              "pinId": "d12-p08",
              "text": "The river, for a wall",
              "contextLabel": "Ledger · Row 02, What they took"
            },
            {
              "pinId": "d12-p09",
              "text": "A drawing of a heron",
              "contextLabel": "Ledger · Row 02, What they gave"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d12-p10",
              "text": "1998",
              "contextLabel": "Ledger · Row 03, Year"
            },
            {
              "pinId": "d12-p11",
              "text": "Skirrowdale Omnibus",
              "contextLabel": "Ledger · Row 03, Who"
            },
            {
              "pinId": "d12-p12",
              "text": "The names of the villages, for its list of stops",
              "contextLabel": "Ledger · Row 03, What they took"
            },
            {
              "pinId": "d12-p13",
              "text": "£75",
              "contextLabel": "Ledger · Row 03, What they gave"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d12-p14",
              "text": "2004",
              "contextLabel": "Ledger · Row 04, Year"
            },
            {
              "pinId": "d12-p15",
              "text": "Hobbleday Parcels",
              "contextLabel": "Ledger · Row 04, Who"
            },
            {
              "pinId": "d12-p16",
              "text": "Inns, chapels and houses, for its list of addresses. From Nunwick’s copy, with our leave",
              "contextLabel": "Ledger · Row 04, What they took"
            },
            {
              "pinId": "d12-p17",
              "text": "£60, through Nunwick",
              "contextLabel": "Ledger · Row 04, What they gave"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d12-p18",
              "text": "2011",
              "contextLabel": "Ledger · Row 05, Year"
            },
            {
              "pinId": "d12-p19",
              "text": "The Stile and Kettle guide",
              "contextLabel": "Ledger · Row 05, Who"
            },
            {
              "pinId": "d12-p20",
              "text": "The inns",
              "contextLabel": "Ledger · Row 05, What they took"
            },
            {
              "pinId": "d12-p21",
              "text": "Twelve free guides. All of them damp",
              "contextLabel": "Ledger · Row 05, What they gave"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d12-p22",
              "text": "2019",
              "contextLabel": "Ledger · Row 06, Year"
            },
            {
              "pinId": "d12-p23",
              "text": "Skirrowdale Fell Rescue",
              "contextLabel": "Ledger · Row 06, Who"
            },
            {
              "pinId": "d12-p24",
              "text": "All of it, to hang on the wall",
              "contextLabel": "Ledger · Row 06, What they took"
            },
            {
              "pinId": "d12-p25",
              "text": "Nothing. We would not take it",
              "contextLabel": "Ledger · Row 06, What they gave"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d12-p26",
              "text": "2031",
              "contextLabel": "Ledger · Row 07, Year"
            },
            {
              "pinId": "d12-p27",
              "text": "Wayhallow Ltd",
              "contextLabel": "Ledger · Row 07, Who"
            },
            {
              "pinId": "d12-p28",
              "text": "All of it, to begin with",
              "contextLabel": "Ledger · Row 07, What they took"
            },
            {
              "pinId": "d12-p29",
              "text": "The trial",
              "contextLabel": "Ledger · Row 07, What they gave"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-13",
      "code": "TRAIL-13",
      "title": "Where the New Paths Came From",
      "subtitle": "Location data, March to May",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 May 2031",
      "author": "Printed by Rafi Quenby",
      "systemName": "EVERSTILE · PATH MAKER",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "text": "Sheet 7, March–May. Source points for new paths and night activity at High Intake. Path threshold: 20 traversals.",
        "contextLabel": "Trail log · Range"
      },
      "sourceHeading": "Sent by",
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Trail log · Line 01",
          "timestamp": "Mon 3 Mar 2031 05:48:10",
          "actor": "TR-4401 to TR-4417",
          "sourceIp": "17 trackers",
          "action": "Walked",
          "target": "Corbie Edge, going down",
          "outcome": "COUNTED",
          "detail": "17 walks. Single file. Stopped 212 times"
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Trail log · Line 02",
          "timestamp": "Mon 3 Mar 2031 16:05:33",
          "actor": "TR-4401 to TR-4417",
          "sourceIp": "17 trackers",
          "action": "Walked",
          "target": "Corbie Edge, going up",
          "outcome": "COUNTED",
          "detail": "17 walks. Sequence unchanged"
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Trail log · Line 03",
          "timestamp": "Tue 4 Mar 2031 00:05:00",
          "actor": "Path maker",
          "sourceIp": "TR-4401 to TR-4417",
          "action": "Drew",
          "target": "Corbie Edge, 1.1 miles",
          "outcome": "NEW PATH",
          "detail": "34 walks by 17 walkers"
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Trail log · Line 04",
          "timestamp": "Fri 21 Mar 2031 23:52:47",
          "actor": "Telephone ending 382",
          "sourceIp": "1 telephone",
          "action": "Walked",
          "target": "High Intake",
          "outcome": "TOO FEW",
          "detail": "3 hours, up and down in rows, 2 paces apart"
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Trail log · Line 05",
          "timestamp": "Tue 25 Mar 2031 08:31:02",
          "actor": "41 telephones",
          "sourceIp": "School Lane",
          "action": "Walked",
          "target": "Behind the bus shelter",
          "outcome": "NEW PATH",
          "detail": "41 walks before school start"
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Trail log · Line 06",
          "timestamp": "Wed 2 Apr 2031 06:00:00",
          "actor": "TR-4401 to TR-4417",
          "sourceIp": "17 trackers",
          "action": "Night location",
          "target": "The barn, Nowthwaite",
          "outcome": "RESIDENTS",
          "detail": "30 consecutive nights. Stationary by dusk"
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Trail log · Line 07",
          "timestamp": "Thu 8 May 2031 19:10:26",
          "actor": "Telephone ending 716",
          "sourceIp": "1 telephone",
          "action": "Walked",
          "target": "Glebe Fields, going out",
          "outcome": "COUNTED",
          "detail": "Tenth Thursday running. Same time"
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Trail log · Line 08",
          "timestamp": "Thu 8 May 2031 23:22:18",
          "actor": "Telephone ending 716",
          "sourceIp": "1 telephone",
          "action": "Walked",
          "target": "Glebe Fields, coming back",
          "outcome": "COUNTED",
          "detail": "Reduced speed on return"
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Trail log · Line 09",
          "timestamp": "Fri 9 May 2031 00:05:00",
          "actor": "Path maker",
          "sourceIp": "1 telephone",
          "action": "Drew",
          "target": "Glebe Fields, 0.6 miles",
          "outcome": "NEW PATH",
          "detail": "20 walks by 1 walker"
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Trail log · Line 10",
          "timestamp": "Sat 10 May 2031 23:40:09",
          "actor": "Telephone ending 382",
          "sourceIp": "1 telephone",
          "action": "Stationary",
          "target": "High Intake",
          "outcome": "TOO FEW",
          "detail": "2 hours stationary. Decreasing elevation"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-14",
      "code": "BOOK-14",
      "title": "The Book at High Intake",
      "subtitle": "Copied from the back of a feed calendar",
      "categoryLabel": "FARM BOOK",
      "date": "15 May 2031",
      "author": "Annis Cowperthwaite",
      "headerNotePin": {
        "pinId": "d14-p01",
        "text": "Seventeen numbers, TR-4401 to TR-4417. Second-hand, bought in February for £340 the lot. They go round a ewe’s neck. If she comes to the end of my land it buzzes, and she turns back. No wall wanted. Here are some of them.",
        "contextLabel": "Farm book · Heading"
      },
      "columns": [
        "Number",
        "Name",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "text": "TR-4401",
              "contextLabel": "Farm book · Row 01, Number"
            },
            {
              "pinId": "d14-p03",
              "text": "Margaret",
              "contextLabel": "Farm book · Row 01, Name"
            },
            {
              "pinId": "d14-p04",
              "text": "Goes first. Knows the way to the beck and back",
              "contextLabel": "Farm book · Row 01, Remarks"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p05",
              "text": "TR-4402",
              "contextLabel": "Farm book · Row 02, Number"
            },
            {
              "pinId": "d14-p06",
              "text": "Other Margaret",
              "contextLabel": "Farm book · Row 02, Name"
            },
            {
              "pinId": "d14-p07",
              "text": "Goes second",
              "contextLabel": "Farm book · Row 02, Remarks"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p08",
              "text": "TR-4406",
              "contextLabel": "Farm book · Row 03, Number"
            },
            {
              "pinId": "d14-p09",
              "text": "Mrs Pugh",
              "contextLabel": "Farm book · Row 03, Name"
            },
            {
              "pinId": "d14-p10",
              "text": "Twins, 28 March. Will not be hurried",
              "contextLabel": "Farm book · Row 03, Remarks"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p11",
              "text": "TR-4409",
              "contextLabel": "Farm book · Row 04, Number"
            },
            {
              "pinId": "d14-p12",
              "text": "The Bishop",
              "contextLabel": "Farm book · Row 04, Name"
            },
            {
              "pinId": "d14-p13",
              "text": "Has been in the beck twice. Dries slowly",
              "contextLabel": "Farm book · Row 04, Remarks"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p14",
              "text": "TR-4413",
              "contextLabel": "Farm book · Row 05, Number"
            },
            {
              "pinId": "d14-p15",
              "text": "Sandra",
              "contextLabel": "Farm book · Row 05, Name"
            },
            {
              "pinId": "d14-p16",
              "text": "Foot rot, near hind. Better",
              "contextLabel": "Farm book · Row 05, Remarks"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p17",
              "text": "TR-4415",
              "contextLabel": "Farm book · Row 06, Number"
            },
            {
              "pinId": "d14-p18",
              "text": "Nameless",
              "contextLabel": "Farm book · Row 06, Name"
            },
            {
              "pinId": "d14-p19",
              "text": "Bites",
              "contextLabel": "Farm book · Row 06, Remarks"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p20",
              "text": "TR-4417",
              "contextLabel": "Farm book · Row 07, Number"
            },
            {
              "pinId": "d14-p21",
              "text": "Little Jean",
              "contextLabel": "Farm book · Row 07, Name"
            },
            {
              "pinId": "d14-p22",
              "text": "Always last. To be clipped with the rest on 14 June",
              "contextLabel": "Farm book · Row 07, Remarks"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-15",
      "code": "CALL-15",
      "title": "Call-Outs",
      "subtitle": "Skirrowdale Fell Rescue, March to May",
      "categoryLabel": "RESCUE LOG",
      "date": "12 May 2031",
      "author": "Yetunde Marsett",
      "headerNotePin": {
        "pinId": "d15-p01",
        "text": "Eight of the fourteen since the beginning of March. We had three in the whole of last spring. Written up on the night, with a cold hand.",
        "contextLabel": "Rescue log · Heading"
      },
      "columns": [
        "Day",
        "Where",
        "What happened",
        "How it ended"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "text": "Sat 8 March",
              "contextLabel": "Rescue log · Row 01, Day"
            },
            {
              "pinId": "d15-p03",
              "text": "Skirrow Horseshoe",
              "contextLabel": "Rescue log · Row 01, Where"
            },
            {
              "pinId": "d15-p04",
              "text": "Three people, not back by dark. They had set off at one, because the map said 4 hours 37. After six hours they were still up there",
              "contextLabel": "Rescue log · Row 01, What happened"
            },
            {
              "pinId": "d15-p05",
              "text": "Found in the barn at High Intake on Sunday, asleep",
              "contextLabel": "Rescue log · Row 01, How it ended"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p06",
              "text": "Sun 16 March",
              "contextLabel": "Rescue log · Row 02, Day"
            },
            {
              "pinId": "d15-p07",
              "text": "The tops",
              "contextLabel": "Rescue log · Row 02, Where"
            },
            {
              "pinId": "d15-p08",
              "text": "White-out. Two people. Sunshine all day",
              "contextLabel": "Rescue log · Row 02, What happened"
            },
            {
              "pinId": "d15-p09",
              "text": "They had stood quite still for three hours. Walked them down",
              "contextLabel": "Rescue log · Row 02, How it ended"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p10",
              "text": "Tue 25 March",
              "contextLabel": "Rescue log · Row 03, Day"
            },
            {
              "pinId": "d15-p11",
              "text": "Corbie Edge",
              "contextLabel": "Rescue log · Row 03, Where"
            },
            {
              "pinId": "d15-p12",
              "text": "A couple on a ledge. They said that they were on the path, and they were",
              "contextLabel": "Rescue log · Row 03, What happened"
            },
            {
              "pinId": "d15-p13",
              "text": "Roped off, one at a time. 190 feet below them",
              "contextLabel": "Rescue log · Row 03, How it ended"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p14",
              "text": "Wed 2 April",
              "contextLabel": "Rescue log · Row 04, Day"
            },
            {
              "pinId": "d15-p15",
              "text": "Old Hush road",
              "contextLabel": "Rescue log · Row 04, Where"
            },
            {
              "pinId": "d15-p16",
              "text": "Man, twelve stone, on his back in the heather all night. Reported by nine people. No pulse",
              "contextLabel": "Rescue log · Row 04, What happened"
            },
            {
              "pinId": "d15-p17",
              "text": "Kenneth. Brought him in",
              "contextLabel": "Rescue log · Row 04, How it ended"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p18",
              "text": "Sat 19 April",
              "contextLabel": "Rescue log · Row 05, Day"
            },
            {
              "pinId": "d15-p19",
              "text": "The tops",
              "contextLabel": "Rescue log · Row 05, Where"
            },
            {
              "pinId": "d15-p20",
              "text": "White-out. Four people. No cloud. One of them went down to the top wall to ring us, and hers came back. She climbed up again to tell the others, and on the hour it went",
              "contextLabel": "Rescue log · Row 05, What happened"
            },
            {
              "pinId": "d15-p21",
              "text": "Walked them down. They could see the sea the whole way",
              "contextLabel": "Rescue log · Row 05, How it ended"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p22",
              "text": "Sat 26 April",
              "contextLabel": "Rescue log · Row 06, Day"
            },
            {
              "pinId": "d15-p23",
              "text": "Skirrow Horseshoe",
              "contextLabel": "Rescue log · Row 06, Where"
            },
            {
              "pinId": "d15-p24",
              "text": "Five people, not back by dark. Set off at three. Same map, same number",
              "contextLabel": "Rescue log · Row 06, What happened"
            },
            {
              "pinId": "d15-p25",
              "text": "In the barn. They asked if we did breakfast",
              "contextLabel": "Rescue log · Row 06, How it ended"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p26",
              "text": "Sun 4 May",
              "contextLabel": "Rescue log · Row 07, Day"
            },
            {
              "pinId": "d15-p27",
              "text": "Old Hush, shaft 2",
              "contextLabel": "Rescue log · Row 07, Where"
            },
            {
              "pinId": "d15-p28",
              "text": "Spaniel, down the hole. The owner says that it is not on the map",
              "contextLabel": "Rescue log · Row 07, What happened"
            },
            {
              "pinId": "d15-p29",
              "text": "Up by six. It bit me",
              "contextLabel": "Rescue log · Row 07, How it ended"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p30",
              "text": "Sat 10 May",
              "contextLabel": "Rescue log · Row 08, Day"
            },
            {
              "pinId": "d15-p31",
              "text": "High Intake",
              "contextLabel": "Rescue log · Row 08, Where"
            },
            {
              "pinId": "d15-p32",
              "text": "A light in the field at midnight, going down slowly into the ground",
              "contextLabel": "Rescue log · Row 08, What happened"
            },
            {
              "pinId": "d15-p33",
              "text": "Not one of ours. It said good evening",
              "contextLabel": "Rescue log · Row 08, How it ended"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-16",
      "code": "SET-16",
      "title": "Everstile settings sheet",
      "subtitle": "Sheet production profile",
      "categoryLabel": "SETTINGS",
      "date": "19 May 2031",
      "author": "Rafi Quenby",
      "docControl": {
        "versionPin": {
          "pinId": "d16-p01",
          "text": "Installation profile, unchanged since commissioning",
          "contextLabel": "Settings · Version"
        },
        "ownerPin": {
          "pinId": "d16-p02",
          "text": "Wayhallow Ltd",
          "contextLabel": "Settings · Owner"
        },
        "reviewCyclePin": {
          "pinId": "d16-p03",
          "text": "On request",
          "contextLabel": "Settings · Review"
        },
        "classificationPin": {
          "pinId": "d16-p04",
          "text": "Engineering",
          "contextLabel": "Settings · Readers"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Paths",
          "clauses": [
            {
              "pinId": "d16-p05",
              "text": "Draw a path after 20 traversals of the same ground. Include points from every device reporting its position.",
              "contextLabel": "Settings · 1.1"
            },
            {
              "pinId": "d16-p12",
              "contextLabel": "Settings · 1.2",
              "text": "Path length display: miles, one decimal place. Retain unrounded values for calculation."
            },
            {
              "pinId": "d16-p06",
              "text": "Ask the walker first: off. Notify walker afterwards: off.",
              "contextLabel": "Settings · 1.3"
            },
            {
              "pinId": "d16-p07",
              "text": "Classify a device as a resident after 30 consecutive nights at one location.",
              "contextLabel": "Settings · 1.4"
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Times",
          "clauses": [
            {
              "pinId": "d16-p13",
              "contextLabel": "Settings · 2.1",
              "text": "Route summary: show total distance and ascent. Time display in hours and minutes."
            },
            {
              "pinId": "d16-p08",
              "text": "Allow one hour per 3 miles plus one hour per 2,000 feet of ascent. Round to the nearest minute.",
              "contextLabel": "Settings · 2.2"
            },
            {
              "pinId": "d16-p09",
              "text": "Skirrow Horseshoe. Distance 12 miles at 3 mph, 4 hours. Ascent 1,220 feet, 37 minutes. Total 4 hours 37 minutes.",
              "contextLabel": "Settings · 2.3"
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Places",
          "clauses": [
            {
              "pinId": "d16-p10",
              "text": "Confirm place on agreement of three sources. Accept any list provider as a source.",
              "contextLabel": "Settings · 3.1"
            },
            {
              "pinId": "d16-p14",
              "contextLabel": "Settings · 3.2",
              "text": "Source history: retain provider name, list title and date of match."
            },
            {
              "pinId": "d16-p11",
              "text": "Repeat enquiry after confirmation by the house: disabled.",
              "contextLabel": "Settings · 3.3"
            }
          ]
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-17",
      "code": "TEST-17",
      "title": "Tests at the Toll House",
      "subtitle": "Four tests, four passes",
      "categoryLabel": "TEST CERTIFICATE",
      "date": "10 Apr 2031",
      "author": "Fergal Dainty",
      "issuerName": "Wayhallow Ltd",
      "standardTitle": "Tests at a customer’s premises",
      "signatory": "Fergal Dainty",
      "certificateNumberPin": {
        "pinId": "d17-p01",
        "text": "Test sheet 12, Thursday 10 April 2031",
        "contextLabel": "Tests · Number"
      },
      "registeredEntityPin": {
        "pinId": "d17-p02",
        "text": "Fothergale’s Walking Maps, The Toll House, Skirrowgate",
        "contextLabel": "Tests · Customer"
      },
      "scopeStatementPin": {
        "pinId": "d17-p03",
        "text": "PASS. Handset isolated from signal in Miss Fothergale’s closed biscuit tin for ten minutes. Map remained visible at the end of the test.",
        "contextLabel": "Tests · No signal"
      },
      "coveredLocationsPin": {
        "pinId": "d17-p04",
        "text": "PASS. Position within three metres at each of fourteen gates surveyed by Mr Sprake.",
        "contextLabel": "Tests · The dot"
      },
      "validityDatesPin": {
        "pinId": "d17-p05",
        "text": "PASS. Sheet 7 restored in six minutes from the previous night’s copy following damage on 9 April. All 212 rights of way verified against the county list.",
        "contextLabel": "Tests · Putting a sheet back"
      },
      "accreditationNotePin": {
        "pinId": "d17-p06",
        "text": "PASS. Miss Fothergale reinstated the omitted bandstand by hand on the house layer. Entry present on inspection the next morning.",
        "contextLabel": "Tests · Drawing by hand"
      }
    },
    {
      "kind": "email",
      "id": "doc-18",
      "code": "MALMO-18",
      "title": "Notice 14",
      "subtitle": "Between Malmö and Milton Keynes",
      "categoryLabel": "LETTERS",
      "date": "14 Mar 2031",
      "author": "Rundqvist Kartor AB",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Karin Lindahl, Rundqvist Kartor AB, Malmö",
          "to": "All companies in the group",
          "sentAt": "2 December 2030",
          "subject": "Notice 14, about certain shapes",
          "headerPin": {
            "pinId": "d18-p01",
            "text": "From Karin Lindahl, Rundqvist Kartor AB, Malmö, 2 December 2030",
            "contextLabel": "Notice 14 · The notice, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p02",
              "text": "Notice to all subsidiaries. Our largest customer, a ministry whose identity and jurisdiction are confidential, requires suppression of circular features measuring 2 to 60 metres across. These features may represent installations other than ponds.",
              "contextLabel": "Notice 14 · The notice, The request"
            },
            {
              "pinId": "d18-p03",
              "text": "Effective 1 January, the drawing engine shall classify all such features as “Not for display” on all maps in all territories.",
              "contextLabel": "Notice 14 · The notice, The rule"
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Fergal Dainty, Wayhallow Ltd",
          "to": "Karin Lindahl",
          "sentAt": "3 December 2030",
          "subject": "Re: Notice 14, about certain shapes",
          "headerPin": {
            "pinId": "d18-p04",
            "text": "From Fergal Dainty, Wayhallow Ltd, 3 December 2030",
            "contextLabel": "Notice 14 · Mr Dainty, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p05",
              "text": "Please confirm whether Milton Keynes is included. The town has 130 roundabouts.",
              "contextLabel": "Notice 14 · Mr Dainty, The question"
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Karin Lindahl, Rundqvist Kartor AB, Malmö",
          "to": "Fergal Dainty",
          "sentAt": "14 March 2031",
          "subject": "Re: Re: Notice 14, about certain shapes",
          "headerPin": {
            "pinId": "d18-p06",
            "text": "From Karin Lindahl, Rundqvist Kartor AB, Malmö, 14 March 2031",
            "contextLabel": "Notice 14 · The answer, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p07",
              "text": "Confirmed. No exceptions will be made. The engine has removed three Yorkshire holes following both reinstatements by Mr Quenby. Discontinue manual reinstatement in the engine.",
              "contextLabel": "Notice 14 · The answer, No exceptions"
            },
            {
              "pinId": "d18-p08",
              "text": "Customer drawings on a customer-owned layer are outside the scope of this notice. Disclose this exclusion only on request.",
              "contextLabel": "Notice 14 · The answer, What is not ours"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-19",
      "code": "FIELD-19",
      "title": "Mr Sprake’s Field Book",
      "subtitle": "Sheet 7, spring 2031",
      "categoryLabel": "FIELD BOOK",
      "date": "9 May 2031",
      "author": "Silvester Sprake",
      "headerNotePin": {
        "pinId": "d19-p01",
        "text": "S. Sprake. Walked between 3 and 28 March, with the wheel. I write down what it is, what it looks like from above, and what has happened to it. This has been in the tray by the door since April. Nobody has asked for it.",
        "contextLabel": "Field book · Heading"
      },
      "columns": [
        "Place",
        "From above",
        "Found"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "text": "The Nine Aunts",
              "contextLabel": "Field book · Row 01, Place"
            },
            {
              "pinId": "d19-p03",
              "text": "A ring. 18 paces across",
              "contextLabel": "Field book · Row 01, From above"
            },
            {
              "pinId": "d19-p04",
              "text": "All nine. One has moss",
              "contextLabel": "Field book · Row 01, Found"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p05",
              "text": "Old Hush, shaft 1",
              "contextLabel": "Field book · Row 02, Place"
            },
            {
              "pinId": "d19-p06",
              "text": "A ring. 4 paces",
              "contextLabel": "Field book · Row 02, From above"
            },
            {
              "pinId": "d19-p07",
              "text": "Fenced",
              "contextLabel": "Field book · Row 02, Found"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p08",
              "text": "Old Hush, shaft 2",
              "contextLabel": "Field book · Row 03, Place"
            },
            {
              "pinId": "d19-p09",
              "text": "A ring. 3 paces. 40 feet down to water",
              "contextLabel": "Field book · Row 03, From above"
            },
            {
              "pinId": "d19-p10",
              "text": "The fence has gone with the snow. It is 6 paces from the Horseshoe path. MUST BE ON THE SHEET",
              "contextLabel": "Field book · Row 03, Found"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p11",
              "text": "Cold Keld, dew pond",
              "contextLabel": "Field book · Row 04, Place"
            },
            {
              "pinId": "d19-p12",
              "text": "A ring. 20 paces",
              "contextLabel": "Field book · Row 04, From above"
            },
            {
              "pinId": "d19-p13",
              "text": "Full. Frogs",
              "contextLabel": "Field book · Row 04, Found"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p14",
              "text": "High Fold",
              "contextLabel": "Field book · Row 05, Place"
            },
            {
              "pinId": "d19-p15",
              "text": "A ring. 11 paces",
              "contextLabel": "Field book · Row 05, From above"
            },
            {
              "pinId": "d19-p16",
              "text": "Sound",
              "contextLabel": "Field book · Row 05, Found"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d19-p17",
              "text": "Long Fold",
              "contextLabel": "Field book · Row 06, Place"
            },
            {
              "pinId": "d19-p18",
              "text": "An oblong. 14 paces by 9",
              "contextLabel": "Field book · Row 06, From above"
            },
            {
              "pinId": "d19-p19",
              "text": "Sound. Gate wants a hinge",
              "contextLabel": "Field book · Row 06, Found"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d19-p20",
              "text": "The chip shop",
              "contextLabel": "Field book · Row 07, Place"
            },
            {
              "pinId": "d19-p21",
              "text": "An oblong",
              "contextLabel": "Field book · Row 07, From above"
            },
            {
              "pinId": "d19-p22",
              "text": "Open",
              "contextLabel": "Field book · Row 07, Found"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d19-p23",
              "text": "Skirrow Top",
              "contextLabel": "Field book · Row 08, Place"
            },
            {
              "pinId": "d19-p24",
              "text": "A heap of stones on a flat place",
              "contextLabel": "Field book · Row 08, From above"
            },
            {
              "pinId": "d19-p25",
              "text": "The heap is bigger. I have written to the Scouts",
              "contextLabel": "Field book · Row 08, Found"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d19-p26",
              "text": "Nowthwaite",
              "contextLabel": "Field book · Row 09, Place"
            },
            {
              "pinId": "d19-p27",
              "text": "",
              "contextLabel": "Field book · Row 09, From above"
            },
            {
              "pinId": "d19-p28",
              "text": "No change",
              "contextLabel": "Field book · Row 09, Found"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-20",
      "code": "FILE-20",
      "title": "Who Owns Wayhallow",
      "subtitle": "From the public register of companies",
      "categoryLabel": "COMPANY FILE",
      "date": "19 May 2031",
      "author": "Public register",
      "headerNotePin": {
        "pinId": "d20-p01",
        "text": "Wayhallow Ltd, Milton Keynes. Maps for telephones. 100 shares.",
        "contextLabel": "Company file · Heading"
      },
      "columns": [
        "Holder",
        "Shares",
        "Since",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d20-p02",
              "text": "Rundqvist Kartor AB, Malmö",
              "contextLabel": "Company file · Row 01, Holder"
            },
            {
              "pinId": "d20-p03",
              "text": "62",
              "contextLabel": "Company file · Row 01, Shares"
            },
            {
              "pinId": "d20-p04",
              "text": "September 2029",
              "contextLabel": "Company file · Row 01, Since"
            },
            {
              "pinId": "d20-p05",
              "text": "May appoint most of the directors",
              "contextLabel": "Company file · Row 01, Remarks"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d20-p06",
              "text": "Fergal Dainty",
              "contextLabel": "Company file · Row 02, Holder"
            },
            {
              "pinId": "d20-p07",
              "text": "30",
              "contextLabel": "Company file · Row 02, Shares"
            },
            {
              "pinId": "d20-p08",
              "text": "2019",
              "contextLabel": "Company file · Row 02, Since"
            },
            {
              "pinId": "d20-p09",
              "text": "Managing director",
              "contextLabel": "Company file · Row 02, Remarks"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d20-p10",
              "text": "Six members of staff",
              "contextLabel": "Company file · Row 03, Holder"
            },
            {
              "pinId": "d20-p11",
              "text": "6",
              "contextLabel": "Company file · Row 03, Shares"
            },
            {
              "pinId": "d20-p12",
              "text": "2022",
              "contextLabel": "Company file · Row 03, Since"
            },
            {
              "pinId": "d20-p13",
              "text": "One each",
              "contextLabel": "Company file · Row 03, Remarks"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d20-p14",
              "text": "Mrs Dolores Dainty",
              "contextLabel": "Company file · Row 04, Holder"
            },
            {
              "pinId": "d20-p15",
              "text": "2",
              "contextLabel": "Company file · Row 04, Shares"
            },
            {
              "pinId": "d20-p16",
              "text": "2019",
              "contextLabel": "Company file · Row 04, Since"
            },
            {
              "pinId": "d20-p17",
              "text": "She drew the first map. It was of their garden",
              "contextLabel": "Company file · Row 04, Remarks"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-21",
      "code": "BUS-21",
      "title": "The 14:10",
      "subtitle": "Between the depot and the driver",
      "categoryLabel": "LETTERS",
      "date": "15 Apr 2031",
      "author": "Skirrowdale Omnibus",
      "messages": [
        {
          "messageId": "m-01",
          "from": "The Office, Skirrowdale Omnibus",
          "to": "D. Pickersgill",
          "sentAt": "9 April 2031",
          "subject": "A new stop",
          "headerPin": {
            "pinId": "d21-p01",
            "text": "From the Office, Skirrowdale Omnibus, 9 April 2031",
            "contextLabel": "Bus letters · The office, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p02",
              "text": "The county pays for two buses a day to any village with more than fifteen residents. The new map says that Nowthwaite has seventeen. So from Easter Monday the 08:05 and the 14:10 will stop there.",
              "contextLabel": "Bus letters · The office, The county rule"
            },
            {
              "pinId": "d21-p03",
              "text": "It has been on our list as a request stop since 1998. Nobody has ever requested it. We have put the pole by the gate, because there was a gate.",
              "contextLabel": "Bus letters · The office, Where"
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "D. Pickersgill",
          "to": "The Office, Skirrowdale Omnibus",
          "sentAt": "14 April 2031",
          "subject": "Re: A new stop",
          "headerPin": {
            "pinId": "d21-p04",
            "text": "From D. Pickersgill, 14 April 2031",
            "contextLabel": "Bus letters · The driver, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p05",
              "text": "Stopped at the gate twice. Nobody got on. Nobody got off. Is it up a track?",
              "contextLabel": "Bus letters · The driver, The first day"
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "The Office, Skirrowdale Omnibus",
          "to": "D. Pickersgill",
          "sentAt": "15 April 2031",
          "subject": "Re: Re: A new stop",
          "headerPin": {
            "pinId": "d21-p06",
            "text": "From the Office, Skirrowdale Omnibus, 15 April 2031",
            "contextLabel": "Bus letters · The office again, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p07",
              "text": "Wait four minutes, in case.",
              "contextLabel": "Bus letters · The office again, The instruction"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-22",
      "code": "BARS-22",
      "title": "Where a Telephone Works",
      "subtitle": "For visitors. Please do not write on it",
      "categoryLabel": "PARISH NOTICE",
      "date": "1 Mar 2031",
      "author": "Skirrowdale Parish Council",
      "headerNotePin": {
        "pinId": "d22-p01",
        "text": "Tried by the postwoman on her round, with three kinds of telephone, in February. There is one mast. It is behind the chip shop.",
        "contextLabel": "Parish notice · Heading"
      },
      "columns": [
        "Spot",
        "Bars",
        "Advice"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d22-p02",
              "text": "Skirrowgate, the square",
              "contextLabel": "Parish notice · Row 01, Spot"
            },
            {
              "pinId": "d22-p03",
              "text": "4",
              "contextLabel": "Parish notice · Row 01, Bars"
            },
            {
              "pinId": "d22-p04",
              "text": "You will be overheard",
              "contextLabel": "Parish notice · Row 01, Advice"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p05",
              "text": "The Toll House, front step",
              "contextLabel": "Parish notice · Row 02, Spot"
            },
            {
              "pinId": "d22-p06",
              "text": "3",
              "contextLabel": "Parish notice · Row 02, Bars"
            },
            {
              "pinId": "d22-p07",
              "text": "None in the cellar",
              "contextLabel": "Parish notice · Row 02, Advice"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p08",
              "text": "High Intake, the gate",
              "contextLabel": "Parish notice · Row 03, Spot"
            },
            {
              "pinId": "d22-p09",
              "text": "1",
              "contextLabel": "Parish notice · Row 03, Bars"
            },
            {
              "pinId": "d22-p10",
              "text": "Stand on the gate",
              "contextLabel": "Parish notice · Row 03, Advice"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p11",
              "text": "The top wall",
              "contextLabel": "Parish notice · Row 04, Spot"
            },
            {
              "pinId": "d22-p12",
              "text": "1",
              "contextLabel": "Parish notice · Row 04, Bars"
            },
            {
              "pinId": "d22-p13",
              "text": "If you lean",
              "contextLabel": "Parish notice · Row 04, Advice"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p14",
              "text": "Everything above the top wall: the tops, Corbie Edge, Skirrow Top",
              "contextLabel": "Parish notice · Row 05, Spot"
            },
            {
              "pinId": "d22-p15",
              "text": "0",
              "contextLabel": "Parish notice · Row 05, Bars"
            },
            {
              "pinId": "d22-p16",
              "text": "There has never been any. Tell somebody where you are going before you go",
              "contextLabel": "Parish notice · Row 05, Advice"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-23",
      "code": "CASH-23",
      "title": "The Stove Tin",
      "subtitle": "Money in and out, March to May",
      "categoryLabel": "PETTY CASH",
      "date": "16 May 2031",
      "author": "Mrs Una Capstick",
      "headerNotePin": {
        "pinId": "d23-p01",
        "text": "Kept in a tin on the stove, so that nobody has a hand in it for long.",
        "contextLabel": "Petty cash · Heading"
      },
      "columns": [
        "When",
        "By whom",
        "What it was",
        "How much"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "text": "Thu 6 March",
              "contextLabel": "Petty cash · Row 01, When"
            },
            {
              "pinId": "d23-p03",
              "text": "R.F.",
              "contextLabel": "Petty cash · Row 01, By whom"
            },
            {
              "pinId": "d23-p04",
              "text": "Sherry. She says that it is for the ink",
              "contextLabel": "Petty cash · Row 01, What it was"
            },
            {
              "pinId": "d23-p05",
              "text": "£11 out",
              "contextLabel": "Petty cash · Row 01, How much"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "text": "Fri 14 March",
              "contextLabel": "Petty cash · Row 02, When"
            },
            {
              "pinId": "d23-p07",
              "text": "S.S.",
              "contextLabel": "Petty cash · Row 02, By whom"
            },
            {
              "pinId": "d23-p08",
              "text": "A spade",
              "contextLabel": "Petty cash · Row 02, What it was"
            },
            {
              "pinId": "d23-p09",
              "text": "£22 out",
              "contextLabel": "Petty cash · Row 02, How much"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "text": "Thu 20 March",
              "contextLabel": "Petty cash · Row 03, When"
            },
            {
              "pinId": "d23-p11",
              "text": "S.S.",
              "contextLabel": "Petty cash · Row 03, By whom"
            },
            {
              "pinId": "d23-p12",
              "text": "A lamp. He would not say what for",
              "contextLabel": "Petty cash · Row 03, What it was"
            },
            {
              "pinId": "d23-p13",
              "text": "£14 out",
              "contextLabel": "Petty cash · Row 03, How much"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "text": "Mon 24 March",
              "contextLabel": "Petty cash · Row 04, When"
            },
            {
              "pinId": "d23-p15",
              "text": "A.C., High Intake",
              "contextLabel": "Petty cash · Row 04, By whom"
            },
            {
              "pinId": "d23-p16",
              "text": "Thirty of Sheet 7, all the same, as every spring",
              "contextLabel": "Petty cash · Row 04, What it was"
            },
            {
              "pinId": "d23-p17",
              "text": "£45 in",
              "contextLabel": "Petty cash · Row 04, How much"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "text": "Tue 1 April",
              "contextLabel": "Petty cash · Row 05, When"
            },
            {
              "pinId": "d23-p19",
              "text": "P.N., Mill Row",
              "contextLabel": "Petty cash · Row 05, By whom"
            },
            {
              "pinId": "d23-p20",
              "text": "For 1951",
              "contextLabel": "Petty cash · Row 05, What it was"
            },
            {
              "pinId": "d23-p21",
              "text": "£40 in",
              "contextLabel": "Petty cash · Row 05, How much"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "text": "Thu 10 April",
              "contextLabel": "Petty cash · Row 06, When"
            },
            {
              "pinId": "d23-p23",
              "text": "R.F.",
              "contextLabel": "Petty cash · Row 06, By whom"
            },
            {
              "pinId": "d23-p24",
              "text": "Sherry, the good one",
              "contextLabel": "Petty cash · Row 06, What it was"
            },
            {
              "pinId": "d23-p25",
              "text": "£17 out",
              "contextLabel": "Petty cash · Row 06, How much"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d23-p26",
              "text": "Wed 16 April",
              "contextLabel": "Petty cash · Row 07, When"
            },
            {
              "pinId": "d23-p27",
              "text": "Everybody",
              "contextLabel": "Petty cash · Row 07, By whom"
            },
            {
              "pinId": "d23-p28",
              "text": "One card, “Welcome to your new home”. Not sent yet",
              "contextLabel": "Petty cash · Row 07, What it was"
            },
            {
              "pinId": "d23-p29",
              "text": "£4 out",
              "contextLabel": "Petty cash · Row 07, How much"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d23-p30",
              "text": "Thu 8 May",
              "contextLabel": "Petty cash · Row 08, When"
            },
            {
              "pinId": "d23-p31",
              "text": "S.S.",
              "contextLabel": "Petty cash · Row 08, By whom"
            },
            {
              "pinId": "d23-p32",
              "text": "A book, “Lost Churches of the North”",
              "contextLabel": "Petty cash · Row 08, What it was"
            },
            {
              "pinId": "d23-p33",
              "text": "£9 out",
              "contextLabel": "Petty cash · Row 08, How much"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-24",
      "code": "SIGN-24",
      "title": "Who Has Been In",
      "subtitle": "Sign-ins, March to May",
      "categoryLabel": "SYSTEM LOG",
      "date": "16 May 2031",
      "author": "Everstile",
      "systemName": "EVERSTILE · SIGN-INS",
      "queryWindowPin": {
        "pinId": "d24-p01",
        "text": "March–May. Sample of local activity and events outside office hours or the Toll House network (10.61.0.0/24).",
        "contextLabel": "Sign-ins · Range"
      },
      "entries": [
        {
          "pinId": "d24-p10",
          "contextLabel": "SIGN-24 · Row 01",
          "timestamp": "Thu 6 Mar 2031 09:10:18",
          "actor": "r.quenby",
          "sourceIp": "10.61.0.25",
          "action": "Signed in",
          "target": "Sheet 7",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone"
        },
        {
          "pinId": "d24-p02",
          "contextLabel": "SIGN-24 · Row 02",
          "timestamp": "Tue 11 Mar 2031 17:02:30",
          "actor": "r.quenby",
          "sourceIp": "203.0.113.16",
          "action": "Restore",
          "target": "Old Hush, shafts 1 to 3",
          "outcome": "DONE",
          "detail": "Second time this week"
        },
        {
          "pinId": "d24-p03",
          "contextLabel": "SIGN-24 · Row 03",
          "timestamp": "Wed 12 Mar 2031 03:00:00",
          "actor": "engine",
          "sourceIp": "192.0.2.88",
          "action": "Remove",
          "target": "Old Hush, shafts 1 to 3",
          "outcome": "DONE",
          "detail": "By notice"
        },
        {
          "pinId": "d24-p04",
          "contextLabel": "SIGN-24 · Row 04",
          "timestamp": "Mon 24 Mar 2031 05:52:14",
          "actor": "s.sprake",
          "sourceIp": "10.61.0.24",
          "action": "Search",
          "target": "Nowthwaite",
          "outcome": "FOUND",
          "detail": "Looked 26 times"
        },
        {
          "pinId": "d24-p11",
          "contextLabel": "SIGN-24 · Row 05",
          "timestamp": "Mon 24 Mar 2031 10:04:22",
          "actor": "s.sprake",
          "sourceIp": "10.61.0.24",
          "action": "Signed out",
          "target": "Sheet 7",
          "outcome": "DONE",
          "detail": "Session closed"
        },
        {
          "pinId": "d24-p05",
          "contextLabel": "SIGN-24 · Row 06",
          "timestamp": "Wed 9 Apr 2031 13:10:48",
          "actor": "r.quenby",
          "sourceIp": "10.61.0.25",
          "action": "Restore",
          "target": "Sheet 7",
          "outcome": "DONE",
          "detail": "From last night’s copy"
        },
        {
          "pinId": "d24-p06",
          "contextLabel": "SIGN-24 · Row 07",
          "timestamp": "Thu 17 Apr 2031 22:41:07",
          "actor": "r.fothergale",
          "sourceIp": "198.51.100.73",
          "action": "Signed in",
          "target": "Sheet 3, one stream",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone. Not the Toll House"
        },
        {
          "pinId": "d24-p07",
          "contextLabel": "SIGN-24 · Row 08",
          "timestamp": "Thu 17 Apr 2031 22:43:55",
          "actor": "r.fothergale",
          "sourceIp": "198.51.100.73",
          "action": "Measured",
          "target": "Sheet 3, one stream",
          "outcome": "DONE",
          "detail": "Twice"
        },
        {
          "pinId": "d24-p12",
          "contextLabel": "SIGN-24 · Row 09",
          "timestamp": "Thu 24 Apr 2031 09:17:02",
          "actor": "r.quenby",
          "sourceIp": "10.61.0.25",
          "action": "Signed in",
          "target": "Sheet 7",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone"
        },
        {
          "pinId": "d24-p08",
          "contextLabel": "SIGN-24 · Row 10",
          "timestamp": "Sat 10 May 2031 11:20:36",
          "actor": "f.dainty",
          "sourceIp": "203.0.113.15",
          "action": "Signed in",
          "target": "Sheet 7",
          "outcome": "REFUSED",
          "detail": "Not on the list"
        },
        {
          "pinId": "d24-p09",
          "contextLabel": "SIGN-24 · Row 11",
          "timestamp": "Mon 12 May 2031 05:49:20",
          "actor": "s.sprake",
          "sourceIp": "10.61.0.24",
          "action": "Search",
          "target": "Nowthwaite",
          "outcome": "FOUND",
          "detail": "Looked 31 times"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-25",
      "code": "NEWS-25",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Wayhallow” and “Nowthwaite”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "19 May 2031",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d25-p01",
        "text": "Every result, newest first.",
        "contextLabel": "NEWS-25 · News and notices · Heading"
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
              "pinId": "d25-p02",
              "text": "Ten villages that nobody has spoiled",
              "contextLabel": "NEWS-25 · Ten villages that nobody has spoiled · Headline"
            },
            {
              "pinId": "d25-p03",
              "text": "At number four is Nowthwaite, in Skirrowdale. “We have not been, but we hear that it is very quiet, and that the inn is excellent.”",
              "contextLabel": "NEWS-25 · Ten villages that nobody has spoiled · Extract"
            },
            {
              "pinId": "d25-p04",
              "text": "The Weekend Rambler",
              "contextLabel": "NEWS-25 · Ten villages that nobody has spoiled · Source"
            },
            {
              "pinId": "d25-p05",
              "text": "15 May 2031",
              "contextLabel": "NEWS-25 · Ten villages that nobody has spoiled · Published"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d25-p06",
              "text": "Our buses have never been so punctual",
              "contextLabel": "NEWS-25 · Our buses have never been so punctual · Headline"
            },
            {
              "pinId": "d25-p07",
              "text": "Skirrowdale Omnibus says that the 14:10 now reaches Skirrowgate on time every day. A new stop on the route allows the driver to catch up.",
              "contextLabel": "NEWS-25 · Our buses have never been so punctual · Extract"
            },
            {
              "pinId": "d25-p08",
              "text": "The Skirrowdale Advertiser",
              "contextLabel": "NEWS-25 · Our buses have never been so punctual · Source"
            },
            {
              "pinId": "d25-p09",
              "text": "7 May 2031",
              "contextLabel": "NEWS-25 · Our buses have never been so punctual · Published"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d25-p10",
              "text": "Map maker leans on one customer",
              "contextLabel": "NEWS-25 · Map maker leans on one customer · Headline"
            },
            {
              "pinId": "d25-p11",
              "text": "Six in every ten kronor that Rundqvist Kartor earned last year came from one customer, a ministry. “We listen to it very carefully,” said a director.",
              "contextLabel": "NEWS-25 · Map maker leans on one customer · Extract"
            },
            {
              "pinId": "d25-p12",
              "text": "Nordic Business Post",
              "contextLabel": "NEWS-25 · Map maker leans on one customer · Source"
            },
            {
              "pinId": "d25-p13",
              "text": "20 Nov 2030",
              "contextLabel": "NEWS-25 · Map maker leans on one customer · Published"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d25-p14",
              "text": "Maps that check themselves",
              "contextLabel": "NEWS-25 · Maps that check themselves · Headline"
            },
            {
              "pinId": "d25-p15",
              "text": "Everstile takes nobody’s word for anything. “If three sources agree, that is good enough for a court of law,” says Fergal Dainty. Issued by Wayhallow Ltd.",
              "contextLabel": "NEWS-25 · Maps that check themselves · Extract"
            },
            {
              "pinId": "d25-p16",
              "text": "Pocket Navigation",
              "contextLabel": "NEWS-25 · Maps that check themselves · Source"
            },
            {
              "pinId": "d25-p17",
              "text": "3 Feb 2030",
              "contextLabel": "NEWS-25 · Maps that check themselves · Published"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d25-p18",
              "text": "Forty left in Rhyl",
              "contextLabel": "NEWS-25 · Forty left in Rhyl · Headline"
            },
            {
              "pinId": "d25-p19",
              "text": "Wayhallow Tours stopped trading on Tuesday, halfway through a coach holiday. The driver finished the week without pay and won the talent contest.",
              "contextLabel": "NEWS-25 · Forty left in Rhyl · Extract"
            },
            {
              "pinId": "d25-p20",
              "text": "North Coast Echo",
              "contextLabel": "NEWS-25 · Forty left in Rhyl · Source"
            },
            {
              "pinId": "d25-p21",
              "text": "14 Aug 2029",
              "contextLabel": "NEWS-25 · Forty left in Rhyl · Published"
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "How Nowthwaite was checked",
      "providerName": "Rafi Quenby",
      "description": "Everything that Everstile has done about one village.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "The copying ledger",
      "providerName": "Rosamund Fothergale",
      "description": "Everybody who has been allowed to use Sheet 7.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The walks behind the paths",
      "providerName": "Rafi Quenby",
      "description": "It will take a while to print. There are a lot of dots.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "The farm book",
      "providerName": "The kitchen table, High Intake",
      "description": "It lives on the back of a feed calendar.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "The rescue log",
      "providerName": "Yetunde Marsett",
      "description": "Call-outs since the beginning of March.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Everstile settings sheet",
      "providerName": "Rafi Quenby",
      "description": "Path generation, walking times and place checks.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "The test certificate",
      "providerName": "Fergal Dainty",
      "description": "Four tests, done at the Toll House in April.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "Letters from Malmö",
      "providerName": "Wayhallow Ltd",
      "description": "What the owners of the drawing engine have to say.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "The surveyor’s field book",
      "providerName": "Silvester Sprake",
      "description": "It is in the tray by the door.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "The company file",
      "providerName": "Public register",
      "description": "Who holds the shares in Wayhallow.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "Letters about the bus",
      "providerName": "Delroy Pickersgill",
      "description": "Between a driver and an office.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "The parish notice",
      "providerName": "Skirrowdale Parish Council",
      "description": "Where a telephone works, and where it does not.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "The stove tin",
      "providerName": "Mrs Una Capstick",
      "description": "Petty cash, in and out.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "The sign-in list",
      "providerName": "Everstile",
      "description": "Who was in, when, and from where.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Rosamund Fothergale",
      "role": "Owner",
      "organisation": "Fothergale’s Walking Maps",
      "location": "The front room, the Toll House",
      "look": {
        "skin": 2,
        "hair": "bun",
        "tone": "white",
        "top": "blazer",
        "colour": "violet",
        "specs": "half",
        "extra": "pearls",
        "lines": true
      },
      "slotCost": 2,
      "bio": "Sixty-one. Owns the house, the plates and the last word. Has not been lost since 1977, and will not say where that was.",
      "openingLine": "Sit where you like. Not there. It is wet.",
      "defaultPinReaction": "I have looked at that, and I have nothing clever to say about it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "doc-08",
          "doc-12"
        ],
        "reaction": "That is my hand, or some of it is. If it is short, I had finished."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "What do you like best about your maps?",
          "response": "That they have an edge. One likes to know where one’s responsibility stops. My father used to say that a good map gets you there, and a better one tells you to go home.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Rosamund · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "Why haven’t you told your staff about Nowthwaite?",
          "response": "Because Mr Sprake has written “No change” beside it for twenty-two years. Either he has never been, or he has been and he will not say. If I told him, I should find out which. One cannot get surveyors.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Rosamund · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "What did Everstile ask you about Sheet 7?",
          "response": "Whether there was anything on it that was not there. I went away and made a pot of tea, and then I came back and said no. My grandfather kept a straight face on the steps of a court for that village. I was not going to give it up to a machine.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Rosamund · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d13-p08",
            "d13-p09",
            "d13-p10",
            "d04-p08",
            "d08-p08"
          ],
          "reaction": "That is mine. I go out by the back on a Thursday, and through the glebe, and I come home the same way. In six years I have not met a soul. That was the whole point of it.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Rosamund · Reply 01",
          "early": {
            "questionId": "i01-q1",
            "reaction": "There are a great many paths in this valley. I expect that it is one of those.",
            "reactionPinId": "i01-p05",
            "reactionContextLabel": "Rosamund · First reply 01"
          }
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d24-p06",
            "d24-p07"
          ],
          "reaction": "I was out to supper. We were having a discussion about a stream. I was right about it.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Rosamund · Reply 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d23-p02",
            "d23-p22"
          ],
          "reaction": "It is for the ink. It is a very old recipe. I should be glad if you did not ask Ottoline about it.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Rosamund · Reply 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d04-p11",
            "d04-p14",
            "d04-p17",
            "d04-p20",
            "d05-p14",
            "d05-p15"
          ],
          "reaction": "The Aunts have gone? My grandfather proposed on one of them. I have been over that sheet twice with a pencil. One marks what is there. It is very hard to put a pencil mark beside a gap.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Rosamund · Reply 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d04-p32",
            "d17-p06"
          ],
          "reaction": "It had vanished on the Tuesday. I was married on that bandstand, for a time. So I took my own pen and put it back.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Rosamund · Reply 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d04-p29",
            "d05-p08",
            "d05-p09"
          ],
          "reaction": "The old sheet never gave a time. My father said that anybody who had to ask should take a second sandwich.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "Rosamund · Reply 06"
        },
        {
          "id": "i01-r7",
          "triggerPinIds": [
            "d05-p02",
            "d05-p03"
          ],
          "reaction": "I have written to Miss Tranter four times. The first letter says that there is no chapel. By the fourth I am asking what sort of flowers she likes. I have not posted any of them.",
          "reactionPinId": "i01-p11",
          "reactionContextLabel": "Rosamund · Reply 07"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Silvester Sprake",
      "role": "Surveyor",
      "organisation": "Fothergale’s Walking Maps",
      "location": "By the door, the Toll House",
      "look": {
        "skin": 1,
        "hair": "short",
        "tone": "grey",
        "top": "coat",
        "colour": "green",
        "beard": "full",
        "face": "long",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Sixty-four. Walks every path on Sheet 7 each spring, and writes down the gates. Counts his paces, and prefers not to be spoken to while he is doing it.",
      "openingLine": "I’ll stand, if it’s all the same to you. I’m still draining.",
      "defaultPinReaction": "I couldn’t say. I’d have to go and stand next to it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-19"
        ],
        "reaction": "That’s my book. I put down what’s there. I’m not one for adjectives."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "What do you check on your spring round?",
          "response": "Gates, first. Then walls, then water. I go and stand on a thing, and I write down what it is. If I’ve got it wrong, somebody’s wet by teatime.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Silvester · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "What do you write down about Nowthwaite?",
          "response": "“No change.” I’ve put it every year. It’s quite true. It’s just as I left it.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Silvester · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "Who has read your field book this spring?",
          "response": "Nobody. It’s in the tray. It used to go through to the drawing office, and there’d be an argument about a gate. They don’t need it now. I miss the argument.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Silvester · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d13-p05",
            "d13-p11",
            "d15-p30",
            "d08-p09",
            "d23-p06",
            "d23-p10",
            "d23-p30"
          ],
          "reaction": "It’s me. I’ve never found it. Twenty-two years I’ve stood where it says, with the wheel and the compass, and it’s a field. I thought that it must be something I was doing. So I go up at night, when there’s nobody about, and I dig for the chapel.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Silvester · Reply 01",
          "early": {
            "questionId": "i02-q2",
            "reaction": "I’m often out late. There’s owls.",
            "reactionPinId": "i02-p05",
            "reactionContextLabel": "Silvester · First reply 01"
          }
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d04-p02",
            "d11-p08",
            "d13-p07"
          ],
          "reaction": "Seventeen people live there? Then somebody’s found it. Would you ask them where the chapel is? I’d only want to write it down.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Silvester · Reply 02"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d04-p11",
            "d04-p14",
            "d04-p17",
            "d04-p20",
            "d19-p02",
            "d19-p05",
            "d19-p11",
            "d19-p14",
            "d19-p08",
            "d05-p14",
            "d05-p15"
          ],
          "reaction": "They’re all still there. I’ve leaned on them. Do you know what it is? They’re round. The Aunts, the pond, High Fold, all three shafts. Long Fold’s got corners, and nobody’s laid a finger on it.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Silvester · Reply 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d15-p26",
            "d07-p08"
          ],
          "reaction": "I put that one in capitals. I only use capitals for things that you can fall down.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Silvester · Reply 04"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d04-p29",
            "d16-p08",
            "d16-p09",
            "d05-p08",
            "d05-p09"
          ],
          "reaction": "Four hours thirty-seven? It’s six. I’ve walked it every spring for twenty-two years, with a wheel, and it’s six. It’s six and a quarter if there’s a gate off.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "Silvester · Reply 05"
        },
        {
          "id": "i02-r6",
          "triggerPinIds": [
            "d04-p26",
            "d19-p23"
          ],
          "reaction": "That’s the Scouts. They carry a stone up each, for luck, and they put it on the heap. I wrote and asked them to stop. They sent me a badge.",
          "reactionPinId": "i02-p10",
          "reactionContextLabel": "Silvester · Reply 06"
        },
        {
          "id": "i02-r7",
          "triggerPinIds": [
            "d04-p05",
            "d05-p11",
            "d05-p12",
            "d15-p10"
          ],
          "reaction": "I’d never have drawn that. I went along it once, after my hat. It’s two feet wide and it slopes the wrong way. I let the hat go in the end.",
          "reactionPinId": "i02-p11",
          "reactionContextLabel": "Silvester · Reply 07"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Delroy Pickersgill",
      "role": "Bus driver",
      "organisation": "Skirrowdale Omnibus",
      "location": "The square, Skirrowgate",
      "look": {
        "skin": 5,
        "hair": "short",
        "tone": "grey",
        "top": "uniform",
        "colour": "navy",
        "beard": "moustache",
        "hat": "peaked",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Fifty-seven. Drives the 08:05 and the 14:10. Has not been late since 2016, and says that there was a goose involved.",
      "openingLine": "I’ve got nineteen minutes. Eighteen, now.",
      "defaultPinReaction": "I only drive it, me. You’d have to ask inside.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-21"
        ],
        "reaction": "That’s me and the office. I write to them and they write back. It’s company."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What do you do when you get to Nowthwaite?",
          "response": "I pull up at the gate, I open the doors and I say “Nowthwaite”, nice and clear. Then I wait four minutes. There’s a lark. I’ve not told the office about the lark.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Delroy · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "Does anybody ever get on at Nowthwaite?",
          "response": "Nobody. A sheep came and had a look at me once. I told her that it was exact change.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Delroy · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "How did the village get a bus?",
          "response": "The office had the names of the villages off a Fothergale map, years ago, before my time. Then this new one said seventeen residents, and the county pays if it’s over fifteen. So we go because they live there. And they must live there, because there’s a bus.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Delroy · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d25-p06",
            "d21-p07",
            "d21-p05"
          ],
          "reaction": "It’s the best four minutes of my day. I’ve driven past that hill for thirty years and I’d never had a look at it. I turn the engine off. If you find out that nobody lives there, could you find it out slowly?",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Delroy · Reply 01",
          "early": {
            "questionId": "i03-q1",
            "reaction": "We’re on time, yes. That’s the job.",
            "reactionPinId": "i03-p05",
            "reactionContextLabel": "Delroy · First reply 01"
          }
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d05-p05",
            "d05-p06"
          ],
          "reaction": "I took them up myself. Seventeen, all iced. I set them out in the barn in a row, with napkins. I went back for the tins on the Friday, and they’d had the napkins as well.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Delroy · Reply 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d05-p02",
            "d05-p03"
          ],
          "reaction": "Eighty? It’s a thirty-three seater. I’d have to go round three times, and I don’t know where I’d put them when they got off.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Delroy · Reply 03"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d10-p01",
            "d10-p02",
            "d10-p05",
            "d10-p08",
            "d10-p11",
            "d10-p14",
            "d10-p17"
          ],
          "reaction": "I brought five of them down at the end of April. They’d hay all over them. They said that it was the best night’s sleep of their lives, and then one of them cried, and I gave him my flask.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Delroy · Reply 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d14-p01",
            "d14-p02",
            "d14-p05",
            "d14-p08",
            "d14-p11",
            "d14-p14",
            "d14-p17",
            "d14-p20"
          ],
          "reaction": "So that’s who I’ve been stopping for. I’ve been doing them the weather.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Delroy · Reply 05"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Annis Cowperthwaite",
      "role": "Sheep farmer",
      "organisation": "High Intake Farm",
      "location": "High Intake, by the gate",
      "look": {
        "skin": 1,
        "hair": "crop",
        "tone": "white",
        "top": "coat",
        "colour": "brown",
        "hat": "flat",
        "extra": "neckerchief",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Seventy-one. Has High Intake, which is a field, a barn and a beck. Counts in the old way and gets it right. Does not care for talk.",
      "openingLine": "You’ll have to walk with me. They don’t wait.",
      "defaultPinReaction": "Happen. I’ve a gate to see to.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-14"
        ],
        "reaction": "That’s my book. It’s only the back of a calendar. It’s right, though."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "Who comes up to your barn at night?",
          "response": "Walkers. They come in crying and they go out crying. I give them tea. One of them asked me for a bill.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Annis · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "How do you count your sheep?",
          "response": "Yan, tan, tethera. When you get to twenty you put a stone in your pocket. I’ve seventeen. I don’t need the stone.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Annis · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "What is it like up on Corbie Edge?",
          "response": "It’s good grass. It’s narrow. That’s nothing to a sheep. A sheep never thinks about the other side of things.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Annis · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d13-p02",
            "d13-p03",
            "d13-p04",
            "d13-p07",
            "d11-p08"
          ],
          "reaction": "Those are my ewes. TR-4401, that’s Margaret. I put them round their necks in February, so as I’d know where they’d got to. They go along the Edge for the grass, and they come in at night. I never said that they were folk. Nobody asked.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Annis · Reply 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d04-p05",
            "d05-p11",
            "d05-p12",
            "d15-p10"
          ],
          "reaction": "That’s never a path. I’d not send a person along there. I’d not send a person along there if I didn’t like them.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Annis · Reply 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d23-p14"
          ],
          "reaction": "Coats. For the lambs. It’s good cloth, is that, it keeps the wet out. You get two out of a sheet, with a hole for the head. They look well in it. You can read the river down their backs.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Annis · Reply 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d13-p05",
            "d13-p11",
            "d15-p30",
            "d08-p09"
          ],
          "reaction": "That’s Silvester. He comes up with a spade and he digs a hole, and then he looks in it, and then he fills it in. He puts the turf back lovely. I’ve taken to leaving him a pie.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Annis · Reply 04",
          "early": {
            "questionId": "i04-q1",
            "reaction": "I see all sorts up here.",
            "reactionPinId": "i04-p08",
            "reactionContextLabel": "Annis · First reply 04"
          }
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d10-p01",
            "d10-p02",
            "d10-p05",
            "d10-p08",
            "d10-p11",
            "d10-p14",
            "d10-p17",
            "d15-p02",
            "d15-p22"
          ],
          "reaction": "They were in with the ewes. It’s warm, is a ewe. There’s one of them has still got a hat inside her somewhere.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Annis · Reply 05"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d05-p05",
            "d05-p06"
          ],
          "reaction": "Oh, it was cake. I had the vet.",
          "reactionPinId": "i04-p10",
          "reactionContextLabel": "Annis · Reply 06"
        },
        {
          "id": "i04-r7",
          "triggerPinIds": [
            "d22-p01",
            "d22-p02",
            "d22-p05",
            "d22-p08",
            "d22-p11",
            "d22-p14",
            "d15-p06",
            "d15-p18"
          ],
          "reaction": "There’s none on the tops. There never has been. You get a bit if you lean over the top wall, and after that it’s just you and the weather. I’m going up on Thursday to mend it, and nobody can ring me until it’s done. It’s grand.",
          "reactionPinId": "i04-p11",
          "reactionContextLabel": "Annis · Reply 07"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Yetunde Marsett",
      "role": "Team leader, and dentist",
      "organisation": "Skirrowdale Fell Rescue",
      "location": "The surgery, Skirrowgate",
      "look": {
        "skin": 6,
        "hair": "plait",
        "tone": "black",
        "top": "coat",
        "colour": "red",
        "face": "round"
      },
      "slotCost": 1,
      "bio": "Forty-four. Does teeth from Monday to Friday and hills at the weekend. Says that people are the same at both. They leave it too late, and then they say that it does not hurt.",
      "openingLine": "Is it urgent, or does it only feel urgent?",
      "defaultPinReaction": "Noted. It doesn’t need carrying down, though, does it?",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-15"
        ],
        "reaction": "I wrote that up at three in the morning. The spelling isn’t my best work. The rest of it is right."
      },
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "What do people get wrong on the hills?",
          "response": "Shoes. Then time. They read a number and they believe it. I tell people that they won’t feel a thing, so I know how that goes.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Yetunde · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "What did people tell you about the white-outs?",
          "response": "I’d written “White-out” before I got to that part, because that is what you call it when you can’t see for snow. It was eleven degrees. They meant the telephone. They were standing in full sunshine, holding a white telephone, and none of them had thought to look up.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Yetunde · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "How do you find people who ring you?",
          "response": "They read me the numbers beside the dot, and we go there, and there they are. It has been right every time. It’s the one part of that map I’d marry.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Yetunde · Answer 3"
        },
        {
          "id": "i05-q4",
          "prompt": "How many call-outs is normal for a spring?",
          "response": "Three. This year it’s fourteen. I’ve had to put off a root canal twice, and he’s started to enjoy it.",
          "responsePinId": "i05-p04",
          "responseContextLabel": "Yetunde · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d15-p14"
          ],
          "reaction": "Kenneth is a dummy. He weighs twelve stone, and we practise on him. We’d left him out. Nine people rang about him, and one of them had put her own coat over him first. I’d like to give it back to her.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "Yetunde · Reply 01"
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d09-p10",
            "d02-p20",
            "d17-p03"
          ],
          "reaction": "It has to ask somebody in Utrecht? What with? There’s no signal on the tops. There’s none from the top wall up. You could stand there until Christmas.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Yetunde · Reply 02"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d04-p29",
            "d05-p08",
            "d05-p09",
            "d16-p08",
            "d16-p09"
          ],
          "reaction": "It’s six hours. It has been six hours since the Ice Age. I’ve had eight people off that walk in the dark, and they were all quick, sensible people. Every one of them had set off after lunch, because the map told them that they’d be back for tea.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "Yetunde · Reply 03",
          "early": {
            "questionId": "i05-q1",
            "reaction": "It’s a long walk. People do come down late.",
            "reactionPinId": "i05-p08",
            "reactionContextLabel": "Yetunde · First reply 03"
          }
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d04-p05",
            "d05-p11",
            "d05-p12",
            "d13-p02",
            "d13-p03",
            "d13-p04",
            "d13-p07"
          ],
          "reaction": "I roped two people off there in March. They kept telling me that it was on the map. I kept telling them not to point.",
          "reactionPinId": "i05-p09",
          "reactionContextLabel": "Yetunde · Reply 04"
        },
        {
          "id": "i05-r5",
          "triggerPinIds": [
            "d04-p14",
            "d19-p08",
            "d18-p07"
          ],
          "reaction": "Three shafts, beside the busiest path we’ve got, and somebody has taken them off? That spaniel was lucky. There’s a shelf, and it landed on it. I don’t know anybody else who’d fit.",
          "reactionPinId": "i05-p10",
          "reactionContextLabel": "Yetunde · Reply 05"
        },
        {
          "id": "i05-r6",
          "triggerPinIds": [
            "d13-p05",
            "d13-p11",
            "d15-p30",
            "d08-p09"
          ],
          "reaction": "We went up, because a man had reported a grave. There was somebody in a hole with a lamp. They said good evening, so I said good evening. You don’t ask a person about their hole.",
          "reactionPinId": "i05-p11",
          "reactionContextLabel": "Yetunde · Reply 06"
        },
        {
          "id": "i05-r7",
          "triggerPinIds": [
            "d05-p02",
            "d05-p03"
          ],
          "reaction": "Eighty people in wedding shoes. I’ll tell the team.",
          "reactionPinId": "i05-p12",
          "reactionContextLabel": "Yetunde · Reply 07"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Rafi Quenby",
      "role": "Map engineer",
      "organisation": "Wayhallow Ltd",
      "location": "The drawing office, with the window shut",
      "look": {
        "skin": 4,
        "hair": "curls",
        "tone": "black",
        "top": "jumper",
        "colour": "mustard",
        "beard": "stubble",
        "extra": "lanyard"
      },
      "slotCost": 2,
      "bio": "Thirty-one. Looks after Everstile. Has drawn the whole of the north of England, and has been to two parts of it. Hay fever.",
      "openingLine": "Sorry. It’s the grass. Is that window open? Could it not be?",
      "defaultPinReaction": "I’d have to look that one up. I’m not dodging it. I’m just streaming.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-11",
          "doc-13",
          "doc-16"
        ],
        "reaction": "That’s one of mine. It says what the machine does. It doesn’t say whether that’s a good idea. There isn’t a box for that."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "What do you think of the countryside?",
          "response": "It’s very big, isn’t it? And none of it’s level. On the screen you can pick it up and turn it round. I went outside on Tuesday and I didn’t know which way to hold it.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Rafi · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "Why does Everstile want three sources?",
          "response": "Because one might be wrong, and two might be friends. Three’s a lot. It doesn’t ask them where they got it. I suppose that you’d think a list would come from somewhere.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Rafi · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "What does Everstile count as a walker?",
          "response": "A dot. That’s anything that sends us its place. It’s a telephone, mostly, or one of those little trackers that people put on their keys. We don’t get told what’s on the other end.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Rafi · Answer 3"
        },
        {
          "id": "i06-q4",
          "prompt": "What if the telephone can’t get through to Latchgate?",
          "response": "It asks them once an hour whether it’s allowed to show you the map. If it can’t get through, it puts the map away, and you get a white screen. It’s to stop people copying it. You don’t notice in Milton Keynes.",
          "responsePinId": "i06-p04",
          "responseContextLabel": "Rafi · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d12-p10",
            "d12-p14",
            "d12-p18"
          ],
          "reaction": "Can I see that? The bus had it from Fothergale. The guide had it from Fothergale. The parcels had it from Nunwick, and he’d had it from Fothergale. So it went and asked three people, and they’d all been reading the same map. It checked your map against your map.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Rafi · Reply 01"
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d14-p01",
            "d14-p02",
            "d14-p05",
            "d14-p08",
            "d14-p11",
            "d14-p14",
            "d14-p17",
            "d14-p20"
          ],
          "reaction": "Those are our numbers. Those are the seventeen. They’re sheep? I’ve given a path to some sheep. I’ve given them a village.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Rafi · Reply 02"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d13-p08",
            "d13-p09",
            "d13-p10",
            "d04-p08",
            "d08-p08",
            "d16-p06",
            "d02-p14"
          ],
          "reaction": "We don’t ask them. There’s a box for it, and it was off when I got here. I did say. I was told that if you ask people, some of them say no.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Rafi · Reply 03"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d16-p08",
            "d16-p09",
            "d04-p01",
            "d04-p29",
            "d07-p10",
            "o01-r0180",
            "o01-r0360",
            "o01-r0560",
            "o01-r0740",
            "o01-r1220"
          ],
          "reaction": "It’s a very old rule. It wants the climb in feet. What are your heights in? I just typed them in. They came out of a drawer, and they were only numbers. Oh, no. Could I sit down?",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Rafi · Reply 04"
        },
        {
          "id": "i06-r5",
          "triggerPinIds": [
            "d15-p06",
            "d15-p18"
          ],
          "reaction": "That isn’t weather. That’s us. The screen goes white when it’s been an hour and nobody’s answered. We tested it in a tin, for ten minutes. Were they all right?",
          "reactionPinId": "i06-p09",
          "reactionContextLabel": "Rafi · Reply 05"
        },
        {
          "id": "i06-r6",
          "triggerPinIds": [
            "d04-p11",
            "d04-p14",
            "d04-p17",
            "d04-p20",
            "d19-p02",
            "d19-p05",
            "d19-p11",
            "d19-p14",
            "d19-p08",
            "d18-p02",
            "d18-p03",
            "d18-p07"
          ],
          "reaction": "It’s Notice 14. The people who own us have a customer who’s shy about ponds. So the engine leaves out anything round, everywhere, for everybody. I put your holes back twice and it took them off twice. I’m not supposed to say. I’m not supposed to say about the roundabouts either.",
          "reactionPinId": "i06-p10",
          "reactionContextLabel": "Rafi · Reply 06",
          "early": {
            "questionId": "i06-q1",
            "reaction": "It says “Not for display”. That’s about as much as I’m allowed to say. Sorry. Is it the lilies?",
            "reactionPinId": "i06-p11",
            "reactionContextLabel": "Rafi · First reply 06"
          }
        },
        {
          "id": "i06-r7",
          "triggerPinIds": [
            "d11-p03",
            "d16-p11"
          ],
          "reaction": "It took her four minutes to say no. I did notice that. I thought that she was being thorough.",
          "reactionPinId": "i06-p12",
          "reactionContextLabel": "Rafi · Reply 07"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Peregrine Nunwick",
      "role": "The other map maker",
      "organisation": "Nunwick & Son",
      "location": "Mill Row, by the back door",
      "look": {
        "skin": 2,
        "hair": "side",
        "tone": "white",
        "top": "waistcoat",
        "colour": "green",
        "specs": "round",
        "bowTie": true,
        "lines": true
      },
      "slotCost": 1,
      "bio": "Sixty-seven. The last of Nunwick & Son, who make the other map. Sells about six a year, and is delighted to see you. Dusts on Wednesdays, and buys a cake on Thursdays.",
      "openingLine": "A customer! Oh. Well, do come in anyway, sit anywhere, mind the globe, how lovely, you’ve brought a notebook.",
      "defaultPinReaction": "How very interesting! No, I shouldn’t dream of having an opinion about it, but do show me another.",
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "What happened to your family in 1951?",
          "response": "My father copied a map, as everybody did, and he copied it beautifully, you could have framed it, and on the steps of the court old Septimus came up and asked him, ever so politely, whether he had enjoyed the inn at Nowthwaite. He settled on the spot. For the rest of his life he couldn’t hear the word “inn” without sitting down.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Peregrine · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "Who else has copied from your map?",
          "response": "Oh, nobody copies mine! No, they copy Fothergale’s, by way of mine, do you see, which is so much worse, and I was delighted, because the parcels people came in 2004, and they wanted all the inns, and they wanted all the chapels, and they took the lot, and I ought to have mentioned Nowthwaite, only they were so pleased with it.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Peregrine · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "Should a map ever leave something out?",
          "response": "It should have manners! I know of nine things in this valley that are on neither sheet, and I could go on about seven of them until it got dark. The other two are very happy.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Peregrine · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d13-p08",
            "d13-p09",
            "d13-p10",
            "d04-p08",
            "d08-p08",
            "d23-p02",
            "d23-p22"
          ],
          "reaction": "That is Rosamund. She comes through the glebe at ten past seven, when there is nobody about, and we have supper, and at eleven she goes home. It has been six years. We had told no one at all. I gather that we have now told everybody.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Peregrine · Reply 01",
          "early": {
            "questionId": "i07-q1",
            "reaction": "The glebe is very pleasant of an evening, everybody says so, there are bats. I believe that people walk there.",
            "reactionPinId": "i07-p05",
            "reactionContextLabel": "Peregrine · First reply 01"
          }
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d24-p06",
            "d24-p07"
          ],
          "reaction": "That was my computer, and it was all about a stream, we had had words, and she became so angry that she looked it up. I was never so flattered.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Peregrine · Reply 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d12-p02",
            "d23-p18"
          ],
          "reaction": "Forty pounds a year, for ever, for one village, and I call it a bargain, because I take it round myself on the first of April, and she writes me a receipt. We do not look at each other.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Peregrine · Reply 03"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d04-p11",
            "d04-p14",
            "d04-p17",
            "d04-p20"
          ],
          "reaction": "Not the Aunts? But they’re the only thing on my father’s sheet that he went out and measured, and he was so proud of them, he used to tell the postman. There are ten on ours.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "Peregrine · Reply 04"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d04-p02",
            "d05-p02",
            "d05-p03",
            "d10-p01",
            "d10-p02",
            "d10-p05",
            "d10-p08",
            "d10-p11",
            "d10-p14",
            "d10-p17",
            "d25-p02"
          ],
          "reaction": "Four and a half stars! How pleased he would have been, he always said that it looked comfortable.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "Peregrine · Reply 05"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d20-p02",
            "d25-p10",
            "d18-p02"
          ],
          "reaction": "If one customer brings you six kronor in every ten, he isn’t a customer. He’s your landlord. Dear me, that came out rather well, and it isn’t at all nice.",
          "reactionPinId": "i07-p10",
          "reactionContextLabel": "Peregrine · Reply 06"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "A newspaper says that Wayhallow Tours left forty people in Rhyl."
      },
      {
        "id": "c-02",
        "text": "The bus company says that nobody gets on at the new stop."
      },
      {
        "id": "c-03",
        "text": "The guests say that the inn has no desk and not much of a roof."
      },
      {
        "id": "c-04",
        "text": "The new sheet says that a hill has grown by a metre."
      },
      {
        "id": "c-05",
        "text": "The petty cash book says that one farmer buys thirty of the same map every spring."
      },
      {
        "id": "c-06",
        "text": "The rescue log says that a light went down into the ground at High Intake."
      },
      {
        "id": "c-07",
        "text": "The rescue log says that a man lay on his back all night with no pulse."
      },
      {
        "id": "c-08",
        "text": "The sign-in log shows the owner at work at night, away from the Toll House."
      },
      {
        "id": "c-09",
        "text": "The supplier says that a spoiled sheet can be put back in under ten minutes."
      },
      {
        "id": "c-10",
        "text": "The supplier says that all 212 public rights of way are in the right place."
      },
      {
        "id": "c-11",
        "text": "The supplier says that every new path has been walked by the people who use it."
      },
      {
        "id": "c-12",
        "text": "The supplier says that it leaves the house’s own drawing alone."
      },
      {
        "id": "c-13",
        "text": "The supplier says that its walking times are right to the minute."
      },
      {
        "id": "c-14",
        "text": "The supplier says that nobody can tell who any of the walkers are."
      },
      {
        "id": "c-15",
        "text": "The supplier says that nothing goes on the map until three sources agree about it."
      },
      {
        "id": "c-16",
        "text": "The supplier says that nothing is taken off the map unless it has gone."
      },
      {
        "id": "c-17",
        "text": "The supplier says that the dot is right to within three metres."
      },
      {
        "id": "c-18",
        "text": "The supplier says that the map in the telephone works without a signal."
      },
      {
        "id": "c-19",
        "text": "The supplier says that there is nothing more to pay on leaving."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Somebody died on the Old Hush road, and the rescue team kept quiet about it."
      },
      {
        "id": "e-02",
        "text": "Somebody has moved a hill, so that it counts as a taller one."
      },
      {
        "id": "e-03",
        "text": "Somebody is burying something at High Intake, a little at a time."
      },
      {
        "id": "e-04",
        "text": "Somebody is buying Sheet 7 cheaply and selling it at the top of the hill."
      },
      {
        "id": "e-05",
        "text": "Somebody is passing the house’s maps to a rival, in return for sherry."
      },
      {
        "id": "e-06",
        "text": "The new path across Glebe Fields is a burglar’s way into the Toll House."
      },
      {
        "id": "e-07",
        "text": "The new path across Glebe Fields is a short cut that half the town uses."
      },
      {
        "id": "e-08",
        "text": "The new path across Glebe Fields is an old right of way that the county forgot."
      },
      {
        "id": "e-09",
        "text": "The new path across Glebe Fields is one person’s private walk, and they were not asked."
      },
      {
        "id": "e-10",
        "text": "The new path across Glebe Fields is where the sheep go home in the evening."
      },
      {
        "id": "e-11",
        "text": "The new path along Corbie Edge was on the county’s list all the time."
      },
      {
        "id": "e-12",
        "text": "The new path along Corbie Edge was put there by the surveyor, who goes up at night."
      },
      {
        "id": "e-13",
        "text": "The new path along Corbie Edge was trodden by lost walkers, looking for the Horseshoe."
      },
      {
        "id": "e-14",
        "text": "The new path along Corbie Edge was trodden by seventeen people who have moved into the barn."
      },
      {
        "id": "e-15",
        "text": "The new path along Corbie Edge was trodden by sheep with trackers on."
      },
      {
        "id": "e-16",
        "text": "The telephone map goes white after a walker leaves a public right of way."
      },
      {
        "id": "e-17",
        "text": "The telephone map goes white after an hour in the cold, because the battery gives up."
      },
      {
        "id": "e-18",
        "text": "The telephone map goes white after an hour with no signal, and there is none on the tops."
      },
      {
        "id": "e-19",
        "text": "The telephone map goes white when an older sheet is being put back."
      },
      {
        "id": "e-20",
        "text": "The telephone map goes white when too many people use it on the same day."
      },
      {
        "id": "e-21",
        "text": "The things missing from Sheet 7 are round, and a customer of the supplier’s owner wants round things hidden."
      },
      {
        "id": "e-22",
        "text": "The things missing from Sheet 7 are on land whose owners asked to be left off."
      },
      {
        "id": "e-23",
        "text": "The things missing from Sheet 7 have been pulled down or filled in since the old sheet."
      },
      {
        "id": "e-24",
        "text": "The things missing from Sheet 7 were lost when the sheet was put back after lunch."
      },
      {
        "id": "e-25",
        "text": "The things missing from Sheet 7 were taken off at night, by somebody who signs in as the owner."
      },
      {
        "id": "e-26",
        "text": "The things missing from Sheet 7 were too small to be seen from the air."
      },
      {
        "id": "e-27",
        "text": "The three sources that agree about Nowthwaite all copied it from Fothergale’s own map."
      },
      {
        "id": "e-28",
        "text": "The three sources that agree about Nowthwaite all went there, and saw a village."
      },
      {
        "id": "e-29",
        "text": "The three sources that agree about Nowthwaite are all owned by the supplier."
      },
      {
        "id": "e-30",
        "text": "The three sources that agree about Nowthwaite each mean a different place with the same name."
      },
      {
        "id": "e-31",
        "text": "The three sources that agree about Nowthwaite only added it after people moved in at Easter."
      },
      {
        "id": "e-32",
        "text": "The walking times are correct, but only for somebody who does not stop to eat."
      },
      {
        "id": "e-33",
        "text": "The walking times are too short, because heights in metres were taken for feet."
      },
      {
        "id": "e-34",
        "text": "The walking times are too short, because kilometres were taken for miles."
      },
      {
        "id": "e-35",
        "text": "The walking times are too short, because the clocks went forward on 30 March."
      },
      {
        "id": "e-36",
        "text": "The walking times are too short, because they were taken from the fastest walkers."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A card could be sent to the wrong address."
      },
      {
        "id": "m-02",
        "text": "A rival could print the new sheet first."
      },
      {
        "id": "m-03",
        "text": "A sheet with gravy on it could be sent to the printer."
      },
      {
        "id": "m-04",
        "text": "Eighty wedding guests could be sent to a chapel that is not there."
      },
      {
        "id": "m-05",
        "text": "Everybody with the map could see where one person spends their evenings."
      },
      {
        "id": "m-06",
        "text": "Forty holidaymakers could be stranded in Rhyl."
      },
      {
        "id": "m-07",
        "text": "Somebody could fall down a mine shaft that they had not been warned about."
      },
      {
        "id": "m-08",
        "text": "The 14:10 could be late on a bank holiday."
      },
      {
        "id": "m-09",
        "text": "The house could have to pay a large sum in order to leave."
      },
      {
        "id": "m-10",
        "text": "The house could run out of Sheet 7 before the summer."
      },
      {
        "id": "m-11",
        "text": "The inn could lose half a star."
      },
      {
        "id": "m-12",
        "text": "The parish could be asked to pay for a second mast."
      },
      {
        "id": "m-13",
        "text": "The Scouts could be asked to carry the stones down again."
      },
      {
        "id": "m-14",
        "text": "The wrong person could be arrested for a murder."
      },
      {
        "id": "m-15",
        "text": "Walkers could be led along a ledge that is too narrow for them."
      },
      {
        "id": "m-16",
        "text": "Walkers could lose the map in the one place where they cannot do without it."
      },
      {
        "id": "m-17",
        "text": "Walkers could still be on the hill when it gets dark."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A private person’s walk is never drawn unless they have been asked and have said yes. Glebe Fields comes off today, and the dots behind it are wiped."
    },
    {
      "id": "k-02",
      "text": "Every walking time is worked out again, with the heights taken as metres. Mr Sprake walks the Horseshoe with a watch before any time is printed."
    },
    {
      "id": "k-03",
      "text": "High Intake is watched every night, until whoever is digging has been caught."
    },
    {
      "id": "k-04",
      "text": "Nothing that Everstile adds goes on a sheet or a telephone until one of our own people has stood there and signed for it. Corbie Edge comes off the telephones today."
    },
    {
      "id": "k-05",
      "text": "The back of every sheet says that walkers go at their own risk, in red."
    },
    {
      "id": "k-06",
      "text": "The map stays on the telephone for seven days without asking anybody. We prove it on the tops, with somebody standing there for two hours."
    },
    {
      "id": "k-07",
      "text": "The shafts, the stones, the pond and the fold are drawn by hand on the house layer before anything is printed, and Mr Sprake checks the sheet against his field book."
    },
    {
      "id": "k-08",
      "text": "Wayhallow takes reasonable care to make sure that places are there."
    }
  ],
  "deskObject": {
    "id": "obj-01",
    "art": "barometer",
    "code": "DIAL",
    "name": "pocket barometer",
    "note": "Lent by Miss Fothergale. It was her father’s, and she would like it back dry.",
    "readings": [
      {
        "pinId": "o01-r0180",
        "metres": 180,
        "text": "One hand, two rings. It points to 180 on the paper ring, in metres, and to 600 on the brass one, in feet."
      },
      {
        "pinId": "o01-r0360",
        "metres": 360,
        "text": "One hand, two rings. It points to 360 on the paper ring, in metres, and to 1,180 on the brass one, in feet."
      },
      {
        "pinId": "o01-r0560",
        "metres": 560,
        "text": "One hand, two rings. It points to 560 on the paper ring, in metres, and to 1,840 on the brass one, in feet."
      },
      {
        "pinId": "o01-r0740",
        "metres": 740,
        "text": "One hand, two rings. It points to 740 on the paper ring, in metres, and to 2,420 on the brass one, in feet."
      },
      {
        "pinId": "o01-r1220",
        "metres": 1220,
        "text": "One hand, two rings. It points to 1,220 on the paper ring, in metres, and to 4,000 on the brass one, in feet."
      }
    ],
    "home": {
      "owner": "Miss Fothergale",
      "asLent": "Back, and dry, and still at 460. I tapped it anyway. He always did.",
      "changed": "Back, and dry. It went out saying 460, and it has come home saying {left}. I have left it there. It is the most that it has moved in years."
    }
  },
  "midweek": {
    "kind": "departure",
    "personId": "person-04",
    "email": {
      "subject": "Miss Cowperthwaite goes up on Thursday",
      "body": [
        "A note from the farm, on the back of a seed packet. Miss Cowperthwaite goes up on Thursday at first light to mend the top wall, and sleeps in the hut until it is done. She does this every May. She cannot be rung.",
        "She can still be booked until the end of Wednesday. If you had not planned to see her, nothing changes. Bring boots."
      ]
    }
  },
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
