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
  "encodedSolution": "dd1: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"
};
