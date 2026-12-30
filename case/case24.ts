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
            "d07-p10"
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
