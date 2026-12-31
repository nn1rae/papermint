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
