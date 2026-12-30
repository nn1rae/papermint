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
