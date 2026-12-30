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
