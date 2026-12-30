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
        "text": "Completed by Fergal Dainty, managing director, on 12 May 2031. I did it standing up, by a window, looking at some countryside.",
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
            "text": "Any one person can be mistaken. We have never known three to be.",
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
            "text": "Nothing is taken off the map unless it has gone.",
            "contextLabel": "SAQ · PLACE-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "text": "A map with things missing is only a picture.",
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
            "text": "Every new path has been walked by the people who use it. We never make one up.",
            "contextLabel": "SAQ · PATH-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "text": "They vote with their feet.",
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
            "text": "You are welcome to count them. We did.",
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
            "text": "We see dots. Nobody can tell who anybody is.",
            "contextLabel": "SAQ · WHO-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "text": "It is rather like being an owl.",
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
            "text": "Our walking times are right to the minute.",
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
            "text": "We tested it at your own office, and it passed.",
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
            "text": "We have never lost a dot.",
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
            "text": "We think of it as a sort of allotment.",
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
            "text": "It was gravy.",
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
            "text": "We hope that you would write.",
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
      "title": "Forty-One Improvements",
      "subtitle": "Two from Milton Keynes",
      "categoryLabel": "LETTERS",
      "date": "16 May 2031",
      "author": "Fergal Dainty",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Fergal Dainty, Wayhallow Ltd",
          "to": "Rosamund Fothergale",
          "sentAt": "17 March 2031",
          "subject": "Well done, Grandfather",
          "headerPin": {
            "pinId": "d06-p01",
            "text": "From Fergal Dainty, Wayhallow Ltd, 17 March 2031",
            "contextLabel": "Wayhallow letters · First letter, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "text": "Everstile has been through Sheet 7 from corner to corner. It questions everything. It doubted a chapel, a bridge and two of the pubs. I thought that you would like to know that it has no doubts at all about Nowthwaite.",
              "contextLabel": "Wayhallow letters · First letter, The first fortnight"
            },
            {
              "pinId": "d06-p03",
              "text": "It takes three sources to satisfy it, and Nowthwaite had all three by the second morning. Your grandfather had a wonderful eye.",
              "contextLabel": "Wayhallow letters · First letter, The compliment"
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Fergal Dainty, Wayhallow Ltd",
          "to": "Rosamund Fothergale",
          "sentAt": "16 May 2031",
          "subject": "Friday",
          "headerPin": {
            "pinId": "d06-p04",
            "text": "From Fergal Dainty, Wayhallow Ltd, 16 May 2031",
            "contextLabel": "Wayhallow letters · Second letter, Heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p05",
              "text": "We are putting Nowthwaite on the front of our brochure. “Seventeen people found a home there. Everstile found them.” I have asked for a photograph, but the photographer says that it was foggy, or that he was in the wrong field.",
              "contextLabel": "Wayhallow letters · Second letter, The brochure"
            },
            {
              "pinId": "d06-p06",
              "text": "I shall telephone on Friday at five. You say yes, the press starts, and every Fothergale map in every pocket changes in the same minute. I shall have a small glass of something.",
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
          "text": "Both sides",
          "contextLabel": "Draft · Readers"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "The sheets",
          "clauses": [
            {
              "pinId": "d09-p05",
              "text": "Everstile decides what is on a sheet. The house may draw by hand on a layer of its own, which Everstile prints as it finds it.",
              "contextLabel": "Draft · 1.1"
            },
            {
              "pinId": "d09-p06",
              "text": "A sheet that has been printed is not changed for a year. The telephone map may be changed on any day.",
              "contextLabel": "Draft · 1.2"
            },
            {
              "pinId": "d09-p07",
              "text": "The house does not have to print what Everstile sends. It may hold a sheet for as long as it likes, at its own cost.",
              "contextLabel": "Draft · 1.3"
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Other people’s things",
          "clauses": [
            {
              "pinId": "d09-p08",
              "text": "The drawing engine belongs to Rundqvist Kartor AB, of Malmö. Rundqvist’s notices apply to every map that is made with it.",
              "contextLabel": "Draft · 2.1"
            },
            {
              "pinId": "d09-p09",
              "text": "Paths are made from dots. Wayhallow buys them from anybody who has them to sell.",
              "contextLabel": "Draft · 2.2"
            }
          ]
        },
        {
          "number": "3.",
          "heading": "The telephone map",
          "clauses": [
            {
              "pinId": "d09-p10",
              "text": "Once an hour the telephone asks Latchgate BV, of Utrecht, whether the map may be shown. If there is no answer, the map is put away until there is one. This is to discourage copying.",
              "contextLabel": "Draft · 3.1"
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Changes, money and leaving",
          "clauses": [
            {
              "pinId": "d09-p11",
              "text": "If the house asks for a setting to be changed for its own sheets, Wayhallow does it within two working days. The paths, the times and the hourly question are Wayhallow’s to change. The drawing engine is not.",
              "contextLabel": "Draft · 4.1"
            },
            {
              "pinId": "d09-p12",
              "text": "£31,500 over three years. Either side may leave on three months’ notice.",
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
      "subtitle": "Every step, in order",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 May 2031",
      "author": "Printed by Rafi Quenby",
      "systemName": "EVERSTILE · PLACE CHECKER",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "text": "Asked for by the analyst: everything that Everstile has done about Nowthwaite since 3 March.",
        "contextLabel": "Check log · Range"
      },
      "sourceHeading": "Came from",
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "Check log · Line 01",
          "timestamp": "Tue 4 Mar 2031 09:14:02",
          "actor": "Old Sheet 7",
          "sourceIp": "Fothergale’s",
          "action": "Found",
          "target": "Village, inn, chapel",
          "outcome": "DOUBTFUL",
          "detail": "It is only one map"
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "Check log · Line 02",
          "timestamp": "Tue 4 Mar 2031 09:15:40",
          "actor": "R. Fothergale",
          "sourceIp": "Her desk",
          "action": "Was asked",
          "target": "“Is there anything on this sheet that is not there?”",
          "outcome": "NO",
          "detail": "Took 4 minutes to answer"
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "Check log · Line 03",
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
          "contextLabel": "Check log · Line 04",
          "timestamp": "Wed 5 Mar 2031 02:12:55",
          "actor": "Hobbleday Parcels",
          "sourceIp": "List of addresses",
          "action": "Agreed",
          "target": "Nowthwaite, inn and chapel",
          "outcome": "2 OF 3",
          "detail": "No parcels so far"
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "Check log · Line 05",
          "timestamp": "Wed 5 Mar 2031 02:13:20",
          "actor": "Stile and Kettle",
          "sourceIp": "Guide to inns",
          "action": "Agreed",
          "target": "Nowthwaite, inn",
          "outcome": "3 OF 3",
          "detail": "“Not visited this year”"
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "Check log · Line 06",
          "timestamp": "Wed 5 Mar 2031 02:13:21",
          "actor": "Nowthwaite",
          "sourceIp": "Place checker",
          "action": "Settled",
          "target": "Village",
          "outcome": "TRUE",
          "detail": "Three sources agree"
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "Check log · Line 07",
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
          "contextLabel": "Check log · Line 08",
          "timestamp": "Wed 2 Apr 2031 06:00:09",
          "actor": "Skirrowdale Omnibus",
          "sourceIp": "Place checker",
          "action": "Was told",
          "target": "“Village, 17 residents”",
          "outcome": "SENT",
          "detail": "They had asked to be told"
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "Check log · Line 09",
          "timestamp": "Mon 14 Apr 2031 08:05:00",
          "actor": "Skirrowdale Omnibus",
          "sourceIp": "Timetable",
          "action": "Agreed",
          "target": "Nowthwaite, two buses a day",
          "outcome": "4 OF 3",
          "detail": "More than enough"
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "Check log · Line 10",
          "timestamp": "Sun 27 Apr 2031 09:20:31",
          "actor": "Nowthwaite",
          "sourceIp": "Guests",
          "action": "Counted",
          "target": "Inn, 8 guests",
          "outcome": "4.5 STARS",
          "detail": "Better than Skirrowgate"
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
      "subtitle": "Dots, March to May",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 May 2031",
      "author": "Printed by Rafi Quenby",
      "systemName": "EVERSTILE · PATH MAKER",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "text": "Asked for by the analyst: the dots behind the new paths on Sheet 7, and anything on High Intake at night. Everstile draws a path when the same ground has been walked twenty times.",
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
          "detail": "17 walks. Nobody overtook"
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
          "detail": "41 walks before the bell"
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Trail log · Line 06",
          "timestamp": "Wed 2 Apr 2031 06:00:00",
          "actor": "TR-4401 to TR-4417",
          "sourceIp": "17 trackers",
          "action": "Slept",
          "target": "The barn, Nowthwaite",
          "outcome": "RESIDENTS",
          "detail": "30 nights running. In bed by dusk"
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
          "detail": "Slower"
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
          "action": "Stood still",
          "target": "High Intake",
          "outcome": "TOO FEW",
          "detail": "2 hours, in one place, getting lower"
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
      "title": "How Everstile Is Set",
      "subtitle": "Three things that it works out by itself",
      "categoryLabel": "SETTINGS",
      "date": "19 May 2031",
      "author": "Rafi Quenby",
      "docControl": {
        "versionPin": {
          "pinId": "d16-p01",
          "text": "Set on the first day. Not changed since",
          "contextLabel": "Settings · Version"
        },
        "ownerPin": {
          "pinId": "d16-p02",
          "text": "Wayhallow Ltd",
          "contextLabel": "Settings · Owner"
        },
        "reviewCyclePin": {
          "pinId": "d16-p03",
          "text": "When somebody asks",
          "contextLabel": "Settings · Review"
        },
        "classificationPin": {
          "pinId": "d16-p04",
          "text": "Engineers",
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
              "text": "Draw a path when the same ground has been walked 20 times. Count every dot. A dot is anything that sends us its place.",
              "contextLabel": "Settings · 1.1"
            },
            {
              "pinId": "d16-p06",
              "text": "Ask the walker first: Off. Tell the walker afterwards: Off.",
              "contextLabel": "Settings · 1.2"
            },
            {
              "pinId": "d16-p07",
              "text": "A dot that sleeps in the same place for 30 nights is a resident.",
              "contextLabel": "Settings · 1.3"
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Times",
          "clauses": [
            {
              "pinId": "d16-p08",
              "text": "One hour for every 3 miles, and one hour more for every 2,000 feet of climbing. Rounded to the nearest minute.",
              "contextLabel": "Settings · 2.1"
            },
            {
              "pinId": "d16-p09",
              "text": "Worked example, Skirrow Horseshoe. Distance 12, divided by 3, is 4 hours. Climb 1,220, divided by 2,000 feet, is 37 minutes. Answer: 4 hours 37 minutes.",
              "contextLabel": "Settings · 2.2"
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Places",
          "clauses": [
            {
              "pinId": "d16-p10",
              "text": "Three sources that agree make a place true. A source is anybody with a list.",
              "contextLabel": "Settings · 3.1"
            },
            {
              "pinId": "d16-p11",
              "text": "If the house has been asked and has said that all is well, do not ask again.",
              "contextLabel": "Settings · 3.2"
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
        "text": "PASS. We shut a telephone in Miss Fothergale’s biscuit tin, where nothing can reach it, and left it there for ten minutes. When we took it out, the map was still on it, and so were some crumbs.",
        "contextLabel": "Tests · No signal"
      },
      "coveredLocationsPin": {
        "pinId": "d17-p04",
        "text": "PASS. Mr Sprake stood at fourteen gates that he has measured himself. Each time the dot was within three metres of him. He said that it was very fair about the gates.",
        "contextLabel": "Tests · The dot"
      },
      "validityDatesPin": {
        "pinId": "d17-p05",
        "text": "PASS. On 9 April Sheet 7 was spoiled during lunch. Last night’s copy was put back in six minutes, and all 212 rights of way were on it. We checked them against the county’s list, one at a time.",
        "contextLabel": "Tests · Putting a sheet back"
      },
      "accreditationNotePin": {
        "pinId": "d17-p06",
        "text": "PASS. The bandstand had come off the sheet by mistake. Miss Fothergale drew it on again with her own pen, on the house layer, and it was still there in the morning.",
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
              "text": "This goes to every company that we own. Our largest customer is a ministry. I may not say which, or whose. It has asked that round things from 2 to 60 metres across are not shown on our maps, because where it is, some of them are not ponds.",
              "contextLabel": "Notice 14 · The notice, The request"
            },
            {
              "pinId": "d18-p03",
              "text": "It is simplest if the engine does the same thing everywhere. From 1 January, round things of this size are marked “Not for display” on every map that is made with it, in every country.",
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
              "text": "Happy to help! Does this include Milton Keynes? We have a hundred and thirty roundabouts, and I live behind one of them.",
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
              "text": "Yes. It includes everything. Mr Quenby has now put three holes in Yorkshire back on twice, and the engine has taken them off twice. Please ask him to stop. The notice will not be changed.",
              "contextLabel": "Notice 14 · The answer, No exceptions"
            },
            {
              "pinId": "d18-p08",
              "text": "If a customer draws something on a layer of its own, that is its own drawing and the notice does not apply to it. You need not mention this unless they ask.",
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
        "text": "Asked for by the analyst: anything late, anything early, and anything from outside the Toll House (10.61.0.0/24).",
        "contextLabel": "Sign-ins · Range"
      },
      "entries": [
        {
          "pinId": "d24-p02",
          "contextLabel": "Sign-ins · Line 01",
          "timestamp": "Tue 11 Mar 2031 17:02:30",
          "actor": "r.quenby",
          "sourceIp": "203.0.113.16",
          "action": "Put back",
          "target": "Old Hush, shafts 1 to 3",
          "outcome": "DONE",
          "detail": "Second time this week"
        },
        {
          "pinId": "d24-p03",
          "contextLabel": "Sign-ins · Line 02",
          "timestamp": "Wed 12 Mar 2031 03:00:00",
          "actor": "engine",
          "sourceIp": "192.0.2.88",
          "action": "Took off",
          "target": "Old Hush, shafts 1 to 3",
          "outcome": "DONE",
          "detail": "By notice"
        },
        {
          "pinId": "d24-p04",
          "contextLabel": "Sign-ins · Line 03",
          "timestamp": "Mon 24 Mar 2031 05:52:14",
          "actor": "s.sprake",
          "sourceIp": "10.61.0.24",
          "action": "Looked for",
          "target": "Nowthwaite",
          "outcome": "FOUND",
          "detail": "Looked 26 times"
        },
        {
          "pinId": "d24-p05",
          "contextLabel": "Sign-ins · Line 04",
          "timestamp": "Wed 9 Apr 2031 13:10:48",
          "actor": "r.quenby",
          "sourceIp": "10.61.0.25",
          "action": "Put back",
          "target": "Sheet 7",
          "outcome": "DONE",
          "detail": "From last night’s copy"
        },
        {
          "pinId": "d24-p06",
          "contextLabel": "Sign-ins · Line 05",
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
          "contextLabel": "Sign-ins · Line 06",
          "timestamp": "Thu 17 Apr 2031 22:43:55",
          "actor": "r.fothergale",
          "sourceIp": "198.51.100.73",
          "action": "Measured",
          "target": "Sheet 3, one stream",
          "outcome": "DONE",
          "detail": "Twice"
        },
        {
          "pinId": "d24-p08",
          "contextLabel": "Sign-ins · Line 07",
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
          "contextLabel": "Sign-ins · Line 08",
          "timestamp": "Mon 12 May 2031 05:49:20",
          "actor": "s.sprake",
          "sourceIp": "10.61.0.24",
          "action": "Looked for",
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
      "title": "The settings sheet",
      "providerName": "Rafi Quenby",
      "description": "What Everstile works out by itself, and how.",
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
      "bio": "Sixty-seven. The last of Nunwick & Son, who make the other map. Sells about six a year. Dusts on Wednesdays, and buys a cake on Thursdays.",
      "openingLine": "A customer! Oh. Well, do come in anyway.",
      "defaultPinReaction": "How very interesting. I should not dream of having an opinion about it.",
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "What happened to your family in 1951?",
          "response": "My father copied a map, as everybody did, and he copied it beautifully. On the steps of the court old Septimus asked him whether he had enjoyed the inn at Nowthwaite. He settled on the spot. For the rest of his life he could not hear the word “inn” without sitting down.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Peregrine · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "Who else has copied from your map?",
          "response": "Nobody copies mine. They copy Fothergale’s by way of mine, which is a different sort of insult. The parcels people came in 2004 and took all the inns and chapels. I did think of mentioning Nowthwaite. It seemed a pity to spoil it.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Peregrine · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "Should a map ever leave something out?",
          "response": "It should have manners. I know of nine things in this valley that are on neither sheet, and two of them are very happy.",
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
            "reaction": "The glebe is very pleasant of an evening. I believe that people walk there.",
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
          "reaction": "That was my computer. We had had words about a stream. She became so angry that she looked it up.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Peregrine · Reply 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d12-p02",
            "d23-p18"
          ],
          "reaction": "Forty pounds a year, for ever, for one village. I take it round myself on the first of April. She writes me a receipt, and we do not look at each other.",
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
          "reaction": "Not the Aunts? They are the only thing on my father’s sheet that he went out and measured. He was so proud of them. There are ten on ours.",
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
          "reaction": "Four and a half stars. How pleased he would have been. He always said that it looked comfortable.",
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
          "reaction": "If one customer brings you six kronor in every ten, he is not a customer. He is your landlord.",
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
