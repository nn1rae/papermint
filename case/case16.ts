import type { CaseDefinition } from '../src/engine/types';

export const CASE_16: CaseDefinition = {
  "id": "wrackholm-ebbward-2028",
  "title": "The Road Is There Twice a Day",
  "clientOrganisation": "Wrackholm Causeway Trust",
  "clientSector": "Tidal island, 61 residents and one road",
  "supplierName": "Hurdlestone Crossings Ltd",
  "proposedService": "Ebbward: barriers, road signs, tide warnings by text, and the telephone in the refuge hut",
  "dataHeldSummary": "Mobile numbers of residents and visitors, a count of every crossing, and records of calls from the refuge hut",
  "contractValueSummary": "£72,000 over three years",
  "decisionDeadlineSummary": "Friday 24 November 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Wrackholm has one road, and the sea has it twice a day. For thirty-one years a man with a flag has stood at the end of it and said when. He retires at the new year. The barriers that would take his place have been on trial for three weeks. A fortnight ago an optician spent the evening in the refuge hut, singing. The baker, the doctor and the chapel all have something to say about it, and the warden has said nothing at all.",
  "managerName": "Henrietta Gaukroger",
  "managerRole": "Chair of the Trust",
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
      "09:00 MORNING",
      "13:00 AFTERNOON",
      "17:00 LAMPS LIT"
    ],
    "finalDayLabels": ["09:00 MORNING", "13:00 AFTERNOON", "16:30 LAMPS LIT"]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The Hard",
      "kindLabel": "ROAD · SOMETIMES",
      "city": "Between Marram End and Wrackholm",
      "summary": "2.4 miles of cobble, tarmac and bladderwrack. Smells of iron, mud and cockles.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "The refuge hut",
      "kindLabel": "ON LEGS · BUILT 1957",
      "city": "Half-way",
      "summary": "White boards, fourteen rungs, six blankets and a tin of barley sugar that is never empty.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "Wrackholm",
      "kindLabel": "ISLAND · 61 RESIDENTS",
      "city": "The far end",
      "summary": "One shop, one chapel, and a spare bed made up in every house.",
      "tileAccent": "mint"
    },
    {
      "id": "place-04",
      "name": "Unit 3, The Quay",
      "kindLabel": "SUPPLIER",
      "city": "Staithmouth",
      "summary": "A shed with eleven people, a very fine floor and a dog.",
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
    "doc-08"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Before the Warden Goes",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "20 Nov 2028",
      "author": "Henrietta Gaukroger",
      "fromRole": "Chair, Wrackholm Causeway Trust",
      "toRole": "Our risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Hurdlestone Crossings Ltd, Staithmouth"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Ebbward: barriers, road signs, tide warnings by text, and the telephone in the refuge hut"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£72,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 24 November 2028, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The island",
          "text": "Wrackholm has 61 residents, one shop, one chapel and one road. The road is 2.4 miles long and is called the Hard. The first mile is cobble and the rest is tarmac with weed on it. It smells of iron, mud and cockles, and after a week you will miss it."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The sea",
          "text": "The sea covers the Hard twice a day. We say that the road is there twice a day, which is the same thing said more hopefully. When the water is coming we say that the road’s making. Anybody it catches has stopped over. Every house here keeps a stopping-over bed, and it is rude to ask who slept in it last."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · Whose road",
          "text": "The Hard belongs to the Trust. No council has ever wanted it. We let the public use it, and we may shut it."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The warden",
          "text": "Enoch Tarbuckle has shut the road with a flag for thirty-one years. He retires at the new year. We should like something that does not retire. If we sign on Friday, Ebbward works the road alone from that evening. Enoch hands in his key and has December off, for the first time since 1997."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The trial",
          "text": "Ebbward has been on trial since Monday 30 October, with Enoch standing by. A barrier and a sign stand at each end of the Hard. The hut is half-way, on legs. The island put it there, and there is a telephone in it now."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The seventh",
          "text": "On the night of Tuesday 7 November a travelling optician drove off the island and met the sea. He spent two hours in the refuge hut. He was not hurt. His car was. I have heard that it was the wind, and I have heard that it was the optician. He has written to us himself, and very civilly."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · People",
          "text": "We are courteous here, and we assume that everybody knows what we know. It makes us slow to tell a visitor anything. Please ask. Enoch and our clerk are cousins and have not agreed since a matter of a gate, so ask them separately."
        },
        {
          "pinId": "d01-p12",
          "contextLabel": "Memo · What I need",
          "text": "Tell me whether we can put the road, and the people on it, in Ebbward’s hands. I shall be in the shop on Friday at five. The bread comes in after the second road."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Ebbward",
      "subtitle": "Answers from Hurdlestone Crossings Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "13 Nov 2028",
      "author": "Lysander Lanyon",
      "respondentOrg": "Hurdlestone Crossings Ltd, Unit 3, The Quay, Staithmouth",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Lysander Lanyon, founder, on 13 November 2028. Hurdlestone Crossings Ltd, Unit 3, The Quay, Staithmouth. Eleven people and a dog."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "TID-01",
          "domain": "Tides",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · TID-01 question",
            "text": "Where do your tide times come from?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · TID-01 response",
            "text": "An established tidal data partner."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · TID-01 notes",
            "text": "The whole year is loaded ahead, so nothing waits on a line being up."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "TID-02",
          "domain": "Tides",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · TID-02 question",
            "text": "Will the road be shut for every tide?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · TID-02 response",
            "text": "Yes. Both barriers and both signs work from the table, for every tide, by day and by night."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · TID-02 notes",
            "text": "The road is there twice a day, and Ebbward was built round that."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "SAF-01",
          "domain": "Safety",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · SAF-01 question",
            "text": "What happens if the table is wrong?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · SAF-01 response",
            "text": "A live level at the refuge hut drops the barriers when the sea reaches the height of the road."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · SAF-01 notes",
            "text": "It is read every minute. On 7 November an onshore wind brought the sea in early, and the live level shut the road by itself."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "SAF-02",
          "domain": "Safety",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · SAF-02 question",
            "text": "Could a barrier come down on a car?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · SAF-02 response",
            "text": "No. It will not come down on a vehicle, and it always lifts for one coming off the Hard."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · SAF-02 notes",
            "text": "There is a loop of wire in the road that feels metal."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "SAF-03",
          "domain": "Safety",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · SAF-03 question",
            "text": "What if the power fails?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · SAF-03 response",
            "text": "Each barrier has a hand crank. One person can raise or lower it in four minutes."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · SAF-03 notes",
            "text": "The crank is kept beside the barrier. The Trust asked for no lock on the box, because of ambulances."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "TEL-01",
          "domain": "Hut telephone",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · TEL-01 question",
            "text": "What happens when somebody lifts the telephone in the hut?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · TEL-01 response",
            "text": "A person answers, day or night, and can see where the telephone is."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · TEL-01 notes",
            "text": "Calls go to Owlwatch Answering, at Coldharrow, forty miles inland. They call the rescue boat."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "TEL-02",
          "domain": "Hut telephone",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · TEL-02 question",
            "text": "How long will the telephone work?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · TEL-02 response",
            "text": "For as long as anybody is kept there."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · TEL-02 notes",
            "text": "A panel on the roof keeps the battery full. The telephone is tested from the hut every week and has never failed a test."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "SGN-01",
          "domain": "Signs",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · SGN-01 question",
            "text": "Can our clerk put her own words on the signs?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · SGN-01 response",
            "text": "Yes. Whatever she types is shown in full at both ends of the road."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · SGN-01 notes",
            "text": "Her words stand in place of ours until somebody clears them. She has a very good style."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "DAT-01",
          "domain": "People",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · DAT-01 question",
            "text": "What do you keep about people?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · DAT-01 response",
            "text": "Mobile numbers for the tide texts. A visitor’s number is deleted seven days after the last crossing."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · DAT-01 notes",
            "text": "STOP stops them. The hut sensor counts what passes and takes no pictures."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "LOG-01",
          "domain": "Records",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · LOG-01 question",
            "text": "Can the barrier log be changed?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · LOG-01 response",
            "text": "No. Lines can be added and none can be altered, by you or by us."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · LOG-01 notes",
            "text": "We have tried."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "OWN-01",
          "domain": "Company",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns the equipment?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "It is leased. The lease covers what we brought to the island and nothing else."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "When the contract ends we take away what is ours and rake the shingle."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "ENG-01",
          "domain": "Company",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · ENG-01 question",
            "text": "Who comes when it breaks?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · ENG-01 response",
            "text": "Hedda Brammall, our field engineer, on weekdays. There is one of her. At other times you work the barrier by hand."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · ENG-01 notes",
            "text": "She stops over with the warden when the tide keeps her."
          }
        },
        {
          "rowId": "r-13",
          "refCode": "EXI-01",
          "domain": "Company",
          "questionPin": {
            "pinId": "d02-p38",
            "contextLabel": "SAQ · EXI-01 question",
            "text": "Can we leave?"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "contextLabel": "SAQ · EXI-01 response",
            "text": "Yes, on 60 days’ notice, at no charge."
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "contextLabel": "SAQ · EXI-01 notes",
            "text": "We should be sorry."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "What Talks to What",
      "subtitle": "Ebbward on the Hard",
      "categoryLabel": "SYSTEM PLAN",
      "date": "16 Oct 2028",
      "author": "Lysander Lanyon",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Ebbward at Wrackholm. Drawn by L. Lanyon for the brochure, 16 October 2028."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 552,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone THE HARD",
          "label": "THE HARD",
          "sublabel": "Between two tides",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 512
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone EBBWARD",
          "label": "EBBWARD",
          "sublabel": "Hurdlestone, Staithmouth",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 512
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
          "height": 512
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Two barriers",
          "label": "Two barriers",
          "sublabel": "One each end, a pair",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Two signs",
          "label": "Two signs",
          "sublabel": "One each end",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Hut telephone",
          "label": "Hut telephone",
          "sublabel": "Lift and speak",
          "nodeType": "client",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Live level",
          "label": "Live level",
          "sublabel": "At the refuge hut",
          "nodeType": "client",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Hut sensor",
          "label": "Hut sensor",
          "sublabel": "Counts, no camera",
          "nodeType": "client",
          "x": 30,
          "y": 440,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b1",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Tide table",
          "label": "Tide table",
          "sublabel": "Loaded a year ahead",
          "nodeType": "data",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b2",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Message desk",
          "label": "Message desk",
          "sublabel": "10.40.0.12",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b3",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Line desk",
          "label": "Line desk",
          "sublabel": "10.40.0.14",
          "nodeType": "compute",
          "x": 386,
          "y": 256,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Level desk",
          "label": "Level desk",
          "sublabel": "10.40.0.16",
          "nodeType": "compute",
          "x": 386,
          "y": 348,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b5",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Count book",
          "label": "Count book",
          "sublabel": "10.40.0.18",
          "nodeType": "data",
          "x": 386,
          "y": 440,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Tidal data partner",
          "label": "Tidal data partner",
          "sublabel": "Established",
          "nodeType": "external",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Clerk to the Trust",
          "label": "Clerk to the Trust",
          "sublabel": "Types messages",
          "nodeType": "client",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c3",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Owlwatch",
          "label": "Owlwatch",
          "sublabel": "Answers the hut",
          "nodeType": "external",
          "x": 756,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c4",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Tide texts",
          "label": "Tide texts",
          "sublabel": "Two hours before",
          "nodeType": "external",
          "x": 756,
          "y": 348,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Link Down and up",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Down and up",
          "protocol": "Radio"
        },
        {
          "id": "e-02",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link Words",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "Words",
          "protocol": "Radio"
        },
        {
          "id": "e-03",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link Calls",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Calls",
          "protocol": "SIM card"
        },
        {
          "id": "e-04",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Link Sea level",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Sea level",
          "protocol": "Every minute"
        },
        {
          "id": "e-05",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link Crossings",
          "fromNodeId": "n-a5",
          "toNodeId": "n-b5",
          "label": "Crossings",
          "protocol": "Radio"
        },
        {
          "id": "e-06",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link Tide times",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Tide times",
          "protocol": "Nightly check"
        },
        {
          "id": "e-07",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link Messages",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "Messages",
          "protocol": "Encrypted"
        },
        {
          "id": "e-08",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Link Call and place",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "Call and place",
          "protocol": "Encrypted"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p27",
          "contextLabel": "Plan · Note on the pair",
          "text": "The two barriers move together. The signs say ROAD OPEN or ROAD SHUT to match, unless the clerk has typed something of her own."
        },
        {
          "pinId": "d03-p28",
          "contextLabel": "Plan · Note on the hut",
          "text": "The refuge hut stands half-way, 1.2 miles from either end. It is not to scale. It is a good deal more beautiful."
        },
        {
          "pinId": "d03-p29",
          "contextLabel": "Plan · Note on texts",
          "text": "A tide text goes out two hours before each shutting in the table."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "register",
      "code": "TABLE-04",
      "title": "Ebbward Tide Table",
      "subtitle": "Wrackholm, 5 to 24 November 2028",
      "categoryLabel": "TIDE TABLE",
      "date": "20 Nov 2028",
      "author": "Ebbward, printed by Hedda Brammall",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Table · Heading",
        "text": "Times are GMT and allow half an hour at each end for the sea to change its mind. Outside these hours the barriers are up and the signs say ROAD OPEN. Loaded as far as 31 December 2028."
      },
      "columns": [
        "Day",
        "First shut",
        "Second shut",
        "Texts sent at"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "TABLE-04 · Sun 5 Nov · Day",
              "text": "Sun 5 Nov"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "TABLE-04 · Sun 5 Nov · First shut",
              "text": "00:00 – 00:30"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "TABLE-04 · Sun 5 Nov · Second shut",
              "text": "07:25 – 12:45"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "TABLE-04 · Sun 5 Nov · Texts sent at",
              "text": "None · 05:25"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p06",
              "contextLabel": "TABLE-04 · Mon 6 Nov · Day",
              "text": "Mon 6 Nov"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "TABLE-04 · Mon 6 Nov · First shut",
              "text": "00:00 – 01:05"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "TABLE-04 · Mon 6 Nov · Second shut",
              "text": "08:25 – 13:20"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "TABLE-04 · Mon 6 Nov · Texts sent at",
              "text": "22:00 the day before · 06:25"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p10",
              "contextLabel": "TABLE-04 · Tue 7 Nov · Day",
              "text": "Tue 7 Nov"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "TABLE-04 · Tue 7 Nov · First shut",
              "text": "00:00 – 01:40"
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "TABLE-04 · Tue 7 Nov · Second shut",
              "text": "09:30 – 14:00"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "TABLE-04 · Tue 7 Nov · Texts sent at",
              "text": "22:00 the day before · 07:30"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p14",
              "contextLabel": "TABLE-04 · Wed 8 Nov · Day",
              "text": "Wed 8 Nov"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "TABLE-04 · Wed 8 Nov · First shut",
              "text": "00:00 – 02:20"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "TABLE-04 · Wed 8 Nov · Second shut",
              "text": "10:45 – 14:45"
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "TABLE-04 · Wed 8 Nov · Texts sent at",
              "text": "22:00 the day before · 08:45"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p18",
              "contextLabel": "TABLE-04 · Thu 9 Nov · Day",
              "text": "Thu 9 Nov"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "TABLE-04 · Thu 9 Nov · First shut",
              "text": "00:00 – 03:05"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "TABLE-04 · Thu 9 Nov · Second shut",
              "text": "12:10 – 15:30"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "TABLE-04 · Thu 9 Nov · Texts sent at",
              "text": "22:00 the day before · 10:10"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "TABLE-04 · Fri 10 Nov · Day",
              "text": "Fri 10 Nov"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "TABLE-04 · Fri 10 Nov · First shut",
              "text": "00:50 – 03:55"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "TABLE-04 · Fri 10 Nov · Second shut",
              "text": "13:25 – 16:25"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "TABLE-04 · Fri 10 Nov · Texts sent at",
              "text": "22:50 the day before · 11:25"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p26",
              "contextLabel": "TABLE-04 · Sat 11 Nov · Day",
              "text": "Sat 11 Nov"
            },
            {
              "pinId": "d04-p27",
              "contextLabel": "TABLE-04 · Sat 11 Nov · First shut",
              "text": "02:00 – 05:00"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "TABLE-04 · Sat 11 Nov · Second shut",
              "text": "14:25 – 17:40"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "TABLE-04 · Sat 11 Nov · Texts sent at",
              "text": "00:00 · 12:25"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p30",
              "contextLabel": "TABLE-04 · Sun 12 Nov · Day",
              "text": "Sun 12 Nov"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "TABLE-04 · Sun 12 Nov · First shut",
              "text": "02:40 – 06:20"
            },
            {
              "pinId": "d04-p32",
              "contextLabel": "TABLE-04 · Sun 12 Nov · Second shut",
              "text": "15:05 – 19:00"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "TABLE-04 · Sun 12 Nov · Texts sent at",
              "text": "00:40 · 13:05"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p34",
              "contextLabel": "TABLE-04 · Mon 13 Nov · Day",
              "text": "Mon 13 Nov"
            },
            {
              "pinId": "d04-p35",
              "contextLabel": "TABLE-04 · Mon 13 Nov · First shut",
              "text": "03:35 – 07:40"
            },
            {
              "pinId": "d04-p36",
              "contextLabel": "TABLE-04 · Mon 13 Nov · Second shut",
              "text": "15:55 – 20:15"
            },
            {
              "pinId": "d04-p37",
              "contextLabel": "TABLE-04 · Mon 13 Nov · Texts sent at",
              "text": "01:35 · 13:55"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d04-p38",
              "contextLabel": "TABLE-04 · Tue 14 Nov · Day",
              "text": "Tue 14 Nov"
            },
            {
              "pinId": "d04-p39",
              "contextLabel": "TABLE-04 · Tue 14 Nov · First shut",
              "text": "04:10 – 08:50"
            },
            {
              "pinId": "d04-p40",
              "contextLabel": "TABLE-04 · Tue 14 Nov · Second shut",
              "text": "16:30 – 21:20"
            },
            {
              "pinId": "d04-p41",
              "contextLabel": "TABLE-04 · Tue 14 Nov · Texts sent at",
              "text": "02:10 · 14:30"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d04-p42",
              "contextLabel": "TABLE-04 · Wed 15 Nov · Day",
              "text": "Wed 15 Nov"
            },
            {
              "pinId": "d04-p43",
              "contextLabel": "TABLE-04 · Wed 15 Nov · First shut",
              "text": "04:45 – 09:45"
            },
            {
              "pinId": "d04-p44",
              "contextLabel": "TABLE-04 · Wed 15 Nov · Second shut",
              "text": "17:00 – 22:10"
            },
            {
              "pinId": "d04-p45",
              "contextLabel": "TABLE-04 · Wed 15 Nov · Texts sent at",
              "text": "02:45 · 15:00"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d04-p46",
              "contextLabel": "TABLE-04 · Thu 16 Nov · Day",
              "text": "Thu 16 Nov"
            },
            {
              "pinId": "d04-p47",
              "contextLabel": "TABLE-04 · Thu 16 Nov · First shut",
              "text": "05:15 – 10:30"
            },
            {
              "pinId": "d04-p48",
              "contextLabel": "TABLE-04 · Thu 16 Nov · Second shut",
              "text": "17:35 – 22:50"
            },
            {
              "pinId": "d04-p49",
              "contextLabel": "TABLE-04 · Thu 16 Nov · Texts sent at",
              "text": "03:15 · 15:35"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d04-p50",
              "contextLabel": "TABLE-04 · Fri 17 Nov · Day",
              "text": "Fri 17 Nov"
            },
            {
              "pinId": "d04-p51",
              "contextLabel": "TABLE-04 · Fri 17 Nov · First shut",
              "text": "05:50 – 11:05"
            },
            {
              "pinId": "d04-p52",
              "contextLabel": "TABLE-04 · Fri 17 Nov · Second shut",
              "text": "18:05 – 23:25"
            },
            {
              "pinId": "d04-p53",
              "contextLabel": "TABLE-04 · Fri 17 Nov · Texts sent at",
              "text": "03:50 · 16:05"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d04-p54",
              "contextLabel": "TABLE-04 · Sat 18 Nov · Day",
              "text": "Sat 18 Nov"
            },
            {
              "pinId": "d04-p55",
              "contextLabel": "TABLE-04 · Sat 18 Nov · First shut",
              "text": "06:20 – 11:40"
            },
            {
              "pinId": "d04-p56",
              "contextLabel": "TABLE-04 · Sat 18 Nov · Second shut",
              "text": "18:35 – 23:55"
            },
            {
              "pinId": "d04-p57",
              "contextLabel": "TABLE-04 · Sat 18 Nov · Texts sent at",
              "text": "04:20 · 16:35"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d04-p58",
              "contextLabel": "TABLE-04 · Sun 19 Nov · Day",
              "text": "Sun 19 Nov"
            },
            {
              "pinId": "d04-p59",
              "contextLabel": "TABLE-04 · Sun 19 Nov · First shut",
              "text": "06:45 – 12:10"
            },
            {
              "pinId": "d04-p60",
              "contextLabel": "TABLE-04 · Sun 19 Nov · Second shut",
              "text": "19:05 – 24:00"
            },
            {
              "pinId": "d04-p61",
              "contextLabel": "TABLE-04 · Sun 19 Nov · Texts sent at",
              "text": "04:45 · 17:05"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d04-p62",
              "contextLabel": "TABLE-04 · Mon 20 Nov · Day",
              "text": "Mon 20 Nov"
            },
            {
              "pinId": "d04-p63",
              "contextLabel": "TABLE-04 · Mon 20 Nov · First shut",
              "text": "00:00 – 00:30"
            },
            {
              "pinId": "d04-p64",
              "contextLabel": "TABLE-04 · Mon 20 Nov · Second shut",
              "text": "07:40 – 12:45"
            },
            {
              "pinId": "d04-p65",
              "contextLabel": "TABLE-04 · Mon 20 Nov · Texts sent at",
              "text": "None · 05:40"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d04-p66",
              "contextLabel": "TABLE-04 · Tue 21 Nov · Day",
              "text": "Tue 21 Nov"
            },
            {
              "pinId": "d04-p67",
              "contextLabel": "TABLE-04 · Tue 21 Nov · First shut",
              "text": "00:00 – 01:05"
            },
            {
              "pinId": "d04-p68",
              "contextLabel": "TABLE-04 · Tue 21 Nov · Second shut",
              "text": "08:35 – 13:20"
            },
            {
              "pinId": "d04-p69",
              "contextLabel": "TABLE-04 · Tue 21 Nov · Texts sent at",
              "text": "22:00 the day before · 06:35"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d04-p70",
              "contextLabel": "TABLE-04 · Wed 22 Nov · Day",
              "text": "Wed 22 Nov"
            },
            {
              "pinId": "d04-p71",
              "contextLabel": "TABLE-04 · Wed 22 Nov · First shut",
              "text": "00:00 – 01:40"
            },
            {
              "pinId": "d04-p72",
              "contextLabel": "TABLE-04 · Wed 22 Nov · Second shut",
              "text": "09:40 – 14:00"
            },
            {
              "pinId": "d04-p73",
              "contextLabel": "TABLE-04 · Wed 22 Nov · Texts sent at",
              "text": "22:00 the day before · 07:40"
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d04-p74",
              "contextLabel": "TABLE-04 · Thu 23 Nov · Day",
              "text": "Thu 23 Nov"
            },
            {
              "pinId": "d04-p75",
              "contextLabel": "TABLE-04 · Thu 23 Nov · First shut",
              "text": "00:00 – 02:25"
            },
            {
              "pinId": "d04-p76",
              "contextLabel": "TABLE-04 · Thu 23 Nov · Second shut",
              "text": "10:55 – 14:45"
            },
            {
              "pinId": "d04-p77",
              "contextLabel": "TABLE-04 · Thu 23 Nov · Texts sent at",
              "text": "22:00 the day before · 08:55"
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d04-p78",
              "contextLabel": "TABLE-04 · Fri 24 Nov · Day",
              "text": "Fri 24 Nov"
            },
            {
              "pinId": "d04-p79",
              "contextLabel": "TABLE-04 · Fri 24 Nov · First shut",
              "text": "00:00 – 03:05"
            },
            {
              "pinId": "d04-p80",
              "contextLabel": "TABLE-04 · Fri 24 Nov · Second shut",
              "text": "12:15 – 15:30"
            },
            {
              "pinId": "d04-p81",
              "contextLabel": "TABLE-04 · Fri 24 Nov · Texts sent at",
              "text": "22:00 the day before · 10:15"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "email",
      "code": "POST-05",
      "title": "A Letter from an Optician",
      "subtitle": "And two that followed it",
      "categoryLabel": "LETTERS",
      "date": "15 Nov 2028",
      "author": "Ephraim Glaisby and others",
      "messages": [
        {
          "messageId": "m-1",
          "from": "Ephraim Glaisby",
          "to": "Wrackholm Causeway Trust",
          "sentAt": "10 November 2028, 11:20",
          "subject": "My car, and your very comfortable hut",
          "headerPin": {
            "pinId": "d05-p01",
            "contextLabel": "Post · Glaisby, heading",
            "text": "From Ephraim Glaisby to Wrackholm Causeway Trust, 10 November 2028, 11:20. Subject: My car, and your very comfortable hut"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Post · Glaisby, the visit",
              "text": "I am a travelling optician. On Tuesday the 7th I came over by the afternoon road and tested nine pairs of eyes. The last was a lady’s. I told her the truth about them, and we both had another cup of tea."
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Post · Glaisby, the text",
              "text": "I am a careful man. I had asked for your texts. One came at ten that evening. It said that the Hard would shut at 00:00 and open at 02:20. I set off at twenty-eight minutes past ten, with an hour and a half in hand. The barrier was up. The sign said that the road was open."
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Post · Glaisby, the sea",
              "text": "The sea was on the road before I reached the middle. It makes no noise. It was simply there in the headlamps, like a floor that somebody had just washed. The night was perfectly still, and there were stars in it."
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Post · Glaisby, the hut",
              "text": "I went up your ladder in my socks. I sat down, because my legs had gone, and lifted the receiver. A Miss Olumide answered at once. I said that I was in the hut. She said yes, she had me on her screen. I have seldom been so glad of a sentence."
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Post · Glaisby, the song",
              "text": "She asked whether I liked singing. We did two hymns and most of a third. She was singing with me, and then she wasn’t. I supposed that somebody else needed her more. The lamp had gone as well, and I thought that very thrifty of you."
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Post · Glaisby, the thanks",
              "text": "The boat came at twenty-five to one. I should like to thank its crew, Miss Olumide, and whoever fills the tin of barley sugar. My car was found in the morning with 412 pairs of spectacle frames in it. The test card was upright on the back seat, and legible to the fourth line."
            }
          ],
          "signature": "E. Glaisby, Optician"
        },
        {
          "messageId": "m-2",
          "from": "Lysander Lanyon",
          "to": "Henrietta Gaukroger",
          "sentAt": "11 November 2028, 09:05",
          "subject": "Re: My car, and your very comfortable hut",
          "headerPin": {
            "pinId": "d05-p08",
            "contextLabel": "Post · Lanyon, heading",
            "text": "From Lysander Lanyon to Henrietta Gaukroger, 11 November 2028, 09:05. Subject: Re: My car, and your very comfortable hut"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p09",
              "contextLabel": "Post · Lanyon, the wind",
              "text": "A charming letter, and I have written to him about the car. An onshore wind will bring the sea in before its time. No table in the world can help that. It is exactly why we fit a live level, and at a quarter past eleven the live level put the barriers down with nobody’s hand on them."
            },
            {
              "pinId": "d05-p10",
              "contextLabel": "Post · Lanyon, the socks",
              "text": "I have offered him a new pair of socks. It seemed a small thing, but he had mentioned them twice."
            }
          ],
          "signature": "Lysander"
        },
        {
          "messageId": "m-3",
          "from": "Cicely Underhay",
          "to": "Ephraim Glaisby",
          "sentAt": "15 November 2028, 16:40",
          "subject": "Re: Re: My car, and your very comfortable hut",
          "headerPin": {
            "pinId": "d05-p11",
            "contextLabel": "Post · Underhay, heading",
            "text": "From Cicely Underhay to Ephraim Glaisby, 15 November 2028, 16:40. Subject: Re: Re: My car, and your very comfortable hut"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p12",
              "contextLabel": "Post · Underhay, the reply",
              "text": "Dear Mr Glaisby, I hardly know how to begin, and so I have begun four times. We are more sorry than I can say about your car, your socks and your evening. The Trust would like you to have the use of a stopping-over bed whenever you next need one, and I am to tell you that it is a good bed."
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Post · Underhay, the frames",
              "text": "Mr Tarbuckle has now found 397 of the 412 pairs. He brings them up in a bucket. He has not said anything about it, but he has washed them."
            }
          ],
          "signature": "Cicely Underhay, Clerk to the Trust"
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "policy",
      "code": "CONTRACT-06",
      "title": "Draft Contract",
      "subtitle": "Hurdlestone Crossings Ltd and the Wrackholm Causeway Trust",
      "categoryLabel": "CONTRACT",
      "date": "16 Nov 2028",
      "author": "Lysander Lanyon",
      "docControl": {
        "versionPin": {
          "pinId": "d06-p01",
          "contextLabel": "Contract · Edition",
          "text": "Draft 2, 16 November 2028"
        },
        "ownerPin": {
          "pinId": "d06-p02",
          "contextLabel": "Contract · Keeper",
          "text": "Lysander Lanyon, Hurdlestone"
        },
        "reviewCyclePin": {
          "pinId": "d06-p03",
          "contextLabel": "Contract · Review",
          "text": "Every November"
        },
        "classificationPin": {
          "pinId": "d06-p04",
          "contextLabel": "Contract · Who may read it",
          "text": "The Trust and its advisers"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "What the words mean",
          "clauses": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Contract · Equipment",
              "text": "“Equipment” means the items in the Lease Schedule to agreement KAL 2028/117 between Hurdlestone and Korhaven Asset Lease, of Rotterdam (“the Lessor”)."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Contract · The Hard",
              "text": "“The Hard” means the road between Marram End and Wrackholm, and it includes the verges, if anybody can find them."
            }
          ]
        },
        {
          "number": "2",
          "heading": "The service",
          "clauses": [
            {
              "pinId": "d06-p07",
              "contextLabel": "Contract · Working the road",
              "text": "From signature the barriers and signs are worked by Ebbward. The warden’s key is given back, so that there is one hand on the road and not two."
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Contract · Tide times",
              "text": "Hurdlestone keeps the tide table supplied for the length of the contract."
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Contract · Messages",
              "text": "The clerk may type a message of any length. It is shown until it is cleared."
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Contract · Hut calls",
              "text": "Calls from the hut are answered by Owlwatch Answering, which has its own contract with Hurdlestone."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Money",
          "clauses": [
            {
              "pinId": "d06-p11",
              "contextLabel": "Contract · Fee",
              "text": "£24,000 a year for three years from Friday 24 November 2028."
            },
            {
              "pinId": "d06-p12",
              "contextLabel": "Contract · Tidal data",
              "text": "The fee includes £1,900 a year for tidal data."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Looking after things",
          "clauses": [
            {
              "pinId": "d06-p13",
              "contextLabel": "Contract · Care",
              "text": "The Trust will paint, insure and look after the Equipment as if it were its own."
            },
            {
              "pinId": "d06-p14",
              "contextLabel": "Contract · Collection",
              "text": "The Lessor may come on to the Hard to inspect the Equipment, and to collect it when its agreement with Hurdlestone ends for any reason."
            }
          ]
        },
        {
          "number": "5",
          "heading": "Leaving",
          "clauses": [
            {
              "pinId": "d06-p15",
              "contextLabel": "Contract · Notice",
              "text": "Either side may leave on 60 days’ notice. The Trust pays nothing for leaving."
            },
            {
              "pinId": "d06-p16",
              "contextLabel": "Contract · Records",
              "text": "The barrier log is the Trust’s, and is handed over whole."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d06-p17",
          "contextLabel": "Contract · Change from draft 1",
          "text": "Changed from draft 1: the clerk’s commas. There were a great many."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "orgchart",
      "code": "WHO-07",
      "title": "Who Is Who",
      "subtitle": "The Trust, the shore and Hurdlestone",
      "categoryLabel": "STAFF CHART",
      "date": "20 Nov 2028",
      "author": "Cicely Underhay",
      "entityHeaderPin": {
        "pinId": "d07-p01",
        "contextLabel": "Who · Heading",
        "text": "Drawn up by the clerk for a stranger, with apologies to anybody who feels that they ought to be higher."
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d07-p02",
          "contextLabel": "Who · Henrietta Gaukroger",
          "roleTitle": "Chair of the Trust",
          "holderName": "Henrietta Gaukroger",
          "department": "Wrackholm",
          "meta": "Since 2021. Keeps bees, and minutes the bees",
          "tier": 1
        },
        {
          "id": "o-2",
          "pinId": "d07-p03",
          "contextLabel": "Who · Cicely Underhay",
          "roleTitle": "Clerk to the Trust",
          "holderName": "Cicely Underhay",
          "department": "Wrackholm",
          "meta": "Since 2009. Types the messages for the signs",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-3",
          "pinId": "d07-p04",
          "contextLabel": "Who · Enoch Tarbuckle",
          "roleTitle": "Causeway Warden",
          "holderName": "Enoch Tarbuckle",
          "department": "Wrackholm",
          "meta": "Since 1997. Retires 31 December",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-4",
          "pinId": "d07-p05",
          "contextLabel": "Who · Miss Adelaide Auldwin",
          "roleTitle": "Hut Telephone Tester",
          "holderName": "Miss Adelaide Auldwin",
          "department": "Wrackholm",
          "meta": "Appointed October 2028. Taught at the school from 1966 until it closed",
          "parentId": "o-2",
          "tier": 3
        },
        {
          "id": "o-5",
          "pinId": "d07-p06",
          "contextLabel": "Who · Dr Ngozi Hartlebury",
          "roleTitle": "General Practitioner",
          "holderName": "Dr Ngozi Hartlebury",
          "department": "Island and shore",
          "meta": "Since 2016. Two surgeries and one sandwich",
          "tier": 2
        },
        {
          "id": "o-6",
          "pinId": "d07-p07",
          "contextLabel": "Who · Lysander Lanyon",
          "roleTitle": "Founder",
          "holderName": "Lysander Lanyon",
          "department": "Hurdlestone, Unit 3, The Quay, Staithmouth",
          "meta": "Since 2019. Sold his boat last year",
          "tier": 1
        },
        {
          "id": "o-7",
          "pinId": "d07-p08",
          "contextLabel": "Who · Hedda Brammall",
          "roleTitle": "Field Engineer",
          "holderName": "Hedda Brammall",
          "department": "Hurdlestone",
          "meta": "Since 2022. Built Ebbward",
          "parentId": "o-6",
          "tier": 2
        },
        {
          "id": "o-8",
          "pinId": "d07-p09",
          "contextLabel": "Who · Olga Hempsall",
          "roleTitle": "Accounts",
          "holderName": "Olga Hempsall",
          "department": "Hurdlestone",
          "meta": "Since 2020. Also looks after the dog",
          "parentId": "o-6",
          "tier": 2
        },
        {
          "id": "o-9",
          "pinId": "d07-p10",
          "contextLabel": "Who · Temperance Olumide",
          "roleTitle": "Night Call Handler",
          "holderName": "Temperance Olumide",
          "department": "Owlwatch Answering, Coldharrow",
          "meta": "Since 2023. Nights, and the Monday noon shift",
          "parentId": "o-6",
          "tier": 3
        }
      ],
      "footnotes": [
        {
          "pinId": "d07-p11",
          "contextLabel": "Who · Note on the cousins",
          "text": "Mr Tarbuckle and I are cousins."
        },
        {
          "pinId": "d07-p12",
          "contextLabel": "Who · Note on Miss Auldwin",
          "text": "Miss Auldwin also keeps a page of tide times on the internet, called Hard Times. She has taught nearly everybody on this sheet who was born here, and corrects them still."
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "notes",
      "code": "MINS-08",
      "title": "Minutes of the Trust",
      "subtitle": "Tuesday 14 November",
      "categoryLabel": "MINUTES",
      "date": "14 Nov 2028",
      "author": "Cicely Underhay",
      "meetingLocation": "The chapel room, Wrackholm. Begun at 17:00, after the road had shut, so that nobody could leave early.",
      "attendeesPin": {
        "pinId": "d08-p01",
        "contextLabel": "Minutes · Present",
        "text": "Mrs Gaukroger in the chair. Mr Handscombe, Mrs Hibbitt, Miss Auldwin and Mr Tarbuckle. Miss Underhay, clerk. Mr Lanyon, by invitation, with slides."
      },
      "agendaItems": [
        {
          "heading": "The trial",
          "entries": [
            {
              "pinId": "d08-p02",
              "contextLabel": "Minutes · Trial agreed",
              "text": "It was noted that the Trust had agreed to the trial at its meeting of 10 October, and that it began on 30 October."
            },
            {
              "pinId": "d08-p03",
              "contextLabel": "Minutes · The crank",
              "text": "Mrs Hibbitt, being the smallest member, was thanked for working the hand crank on the 13th. She said that it was easier than the till."
            }
          ]
        },
        {
          "heading": "The night of the seventh",
          "entries": [
            {
              "pinId": "d08-p04",
              "contextLabel": "Minutes · The wind",
              "text": "Mr Lanyon explained about the wind. Mr Handscombe, who was out in it, said “What wind?” Mr Lanyon went on to the next slide."
            },
            {
              "pinId": "d08-p05",
              "contextLabel": "Minutes · Reading",
              "text": "Mrs Hibbitt said that an optician ought to be able to read a sign. Miss Auldwin said that this was neither kind nor to the point, and that the evening was quite plain on her page for anybody who cared to look."
            },
            {
              "pinId": "d08-p06",
              "contextLabel": "Minutes · The warden",
              "text": "Mr Tarbuckle was asked whether he wished to say anything. He said that he had been at his sister’s."
            }
          ]
        },
        {
          "heading": "The hut",
          "entries": [
            {
              "pinId": "d08-p07",
              "contextLabel": "Minutes · Telephone tests",
              "text": "Miss Auldwin reported on the hut telephone, which she has been appointed to try every Monday at noon, or on the first open road after it. She is always answered at once. She was thanked."
            }
          ]
        },
        {
          "heading": "Mr Rook",
          "entries": [
            {
              "pinId": "d08-p08",
              "contextLabel": "Minutes · Mr Rook",
              "text": "Mr Aldous Rook died at the shore hospital on the 11th, aged 91. The family ask that he be walked home over the Hard, as islanders always are. Agreed. The barriers will be put down to cars at two o’clock on Sunday 19 November for as long as it takes to walk."
            }
          ]
        },
        {
          "heading": "Any other business",
          "entries": [
            {
              "pinId": "d08-p09",
              "contextLabel": "Minutes · A gift",
              "text": "What to give Mr Tarbuckle. A clock was suggested. It was felt that he had one."
            },
            {
              "pinId": "d08-p10",
              "contextLabel": "Minutes · Carols",
              "text": "Miss Underhay read out the arrangements for the carols on Monday 4 December. Marram End school, six o’clock. Fourteen children are going over, and the minibus brings them home by the evening road. Mrs Hibbitt will do the mince pies."
            },
            {
              "pinId": "d08-p11",
              "contextLabel": "Minutes · Money",
              "text": "Mr Lanyon was asked whether Hurdlestone was sound. He said that it was as sound as its footings, and spoke for some time about the footings."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d08-p12",
          "contextLabel": "Minutes · Action 1",
          "text": "Mrs Gaukroger to find somebody from outside to look at Ebbward before Friday 24 November."
        },
        {
          "pinId": "d08-p13",
          "contextLabel": "Minutes · Action 2",
          "text": "Miss Underhay to write to the optician. Not too long."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "register",
      "code": "PAGE-09",
      "title": "Hard Times",
      "subtitle": "www.hard-times.example, 5 to 24 November 2028",
      "categoryLabel": "WEB PAGE",
      "date": "28 Dec 2027",
      "author": "Miss Adelaide Auldwin",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Page · Heading",
        "text": "The Hard at Wrackholm, kept by A. M. Auldwin. Typed on 28 December 2027 for the whole of 2028. Times are GMT in these months, with half an hour allowed at each end. On Sundays please see the chapel door. The table for 2028 is the last that I shall type. I am obliged to all who have written, and particularly to those who can spell."
      },
      "columns": [
        "Day",
        "The sea has the road",
        "High water",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "contextLabel": "PAGE-09 · Sun 5 Nov · Day",
              "text": "Sun 5 Nov"
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "PAGE-09 · Sun 5 Nov · The sea has the road",
              "text": "until 00:30 · 07:25 to 12:45 · from 19:50"
            },
            {
              "pinId": "d09-p04",
              "contextLabel": "PAGE-09 · Sun 5 Nov · High water",
              "text": "10:10, 6.4 m · 22:30, 6.3 m"
            },
            {
              "pinId": "d09-p05",
              "contextLabel": "PAGE-09 · Sun 5 Nov · Remarks",
              "text": "Chapel at ten"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d09-p06",
              "contextLabel": "PAGE-09 · Mon 6 Nov · Day",
              "text": "Mon 6 Nov"
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "PAGE-09 · Mon 6 Nov · The sea has the road",
              "text": "until 01:05 · 08:25 to 13:20 · from 21:00"
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "PAGE-09 · Mon 6 Nov · High water",
              "text": "10:55, 6.1 m · 23:20, 6.0 m"
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "PAGE-09 · Mon 6 Nov · Remarks",
              "text": "Bonfire on the shingle, below the weed line, please"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d09-p10",
              "contextLabel": "PAGE-09 · Tue 7 Nov · Day",
              "text": "Tue 7 Nov"
            },
            {
              "pinId": "d09-p11",
              "contextLabel": "PAGE-09 · Tue 7 Nov · The sea has the road",
              "text": "until 01:40 · 09:30 to 14:00 · from 22:05"
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "PAGE-09 · Tue 7 Nov · High water",
              "text": "11:45, 5.8 m"
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "PAGE-09 · Tue 7 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d09-p14",
              "contextLabel": "PAGE-09 · Wed 8 Nov · Day",
              "text": "Wed 8 Nov"
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "PAGE-09 · Wed 8 Nov · The sea has the road",
              "text": "until 02:20 · 10:45 to 14:45 · from 23:25"
            },
            {
              "pinId": "d09-p16",
              "contextLabel": "PAGE-09 · Wed 8 Nov · High water",
              "text": "00:15, 5.6 m · 12:45, 5.5 m"
            },
            {
              "pinId": "d09-p17",
              "contextLabel": "PAGE-09 · Wed 8 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d09-p18",
              "contextLabel": "PAGE-09 · Thu 9 Nov · Day",
              "text": "Thu 9 Nov"
            },
            {
              "pinId": "d09-p19",
              "contextLabel": "PAGE-09 · Thu 9 Nov · The sea has the road",
              "text": "until 03:05 · 12:10 to 15:30"
            },
            {
              "pinId": "d09-p20",
              "contextLabel": "PAGE-09 · Thu 9 Nov · High water",
              "text": "01:15, 5.4 m · 13:50, 5.3 m"
            },
            {
              "pinId": "d09-p21",
              "contextLabel": "PAGE-09 · Thu 9 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d09-p22",
              "contextLabel": "PAGE-09 · Fri 10 Nov · Day",
              "text": "Fri 10 Nov"
            },
            {
              "pinId": "d09-p23",
              "contextLabel": "PAGE-09 · Fri 10 Nov · The sea has the road",
              "text": "00:50 to 03:55 · 13:25 to 16:25"
            },
            {
              "pinId": "d09-p24",
              "contextLabel": "PAGE-09 · Fri 10 Nov · High water",
              "text": "02:25, 5.2 m · 14:55, 5.2 m"
            },
            {
              "pinId": "d09-p25",
              "contextLabel": "PAGE-09 · Fri 10 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d09-p26",
              "contextLabel": "PAGE-09 · Sat 11 Nov · Day",
              "text": "Sat 11 Nov"
            },
            {
              "pinId": "d09-p27",
              "contextLabel": "PAGE-09 · Sat 11 Nov · The sea has the road",
              "text": "02:00 to 05:00 · 14:25 to 17:40"
            },
            {
              "pinId": "d09-p28",
              "contextLabel": "PAGE-09 · Sat 11 Nov · High water",
              "text": "03:30, 5.2 m · 16:05, 5.3 m"
            },
            {
              "pinId": "d09-p29",
              "contextLabel": "PAGE-09 · Sat 11 Nov · Remarks",
              "text": "Martinmas"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d09-p30",
              "contextLabel": "PAGE-09 · Sun 12 Nov · Day",
              "text": "Sun 12 Nov"
            },
            {
              "pinId": "d09-p31",
              "contextLabel": "PAGE-09 · Sun 12 Nov · The sea has the road",
              "text": "02:40 to 06:20 · 15:05 to 19:00"
            },
            {
              "pinId": "d09-p32",
              "contextLabel": "PAGE-09 · Sun 12 Nov · High water",
              "text": "04:35, 5.3 m · 17:10, 5.5 m"
            },
            {
              "pinId": "d09-p33",
              "contextLabel": "PAGE-09 · Sun 12 Nov · Remarks",
              "text": "Remembrance. The road is dry at eleven"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d09-p34",
              "contextLabel": "PAGE-09 · Mon 13 Nov · Day",
              "text": "Mon 13 Nov"
            },
            {
              "pinId": "d09-p35",
              "contextLabel": "PAGE-09 · Mon 13 Nov · The sea has the road",
              "text": "03:35 to 07:40 · 15:55 to 20:15"
            },
            {
              "pinId": "d09-p36",
              "contextLabel": "PAGE-09 · Mon 13 Nov · High water",
              "text": "05:35, 5.6 m · 18:05, 5.7 m"
            },
            {
              "pinId": "d09-p37",
              "contextLabel": "PAGE-09 · Mon 13 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d09-p38",
              "contextLabel": "PAGE-09 · Tue 14 Nov · Day",
              "text": "Tue 14 Nov"
            },
            {
              "pinId": "d09-p39",
              "contextLabel": "PAGE-09 · Tue 14 Nov · The sea has the road",
              "text": "04:10 to 08:50 · 16:30 to 21:20"
            },
            {
              "pinId": "d09-p40",
              "contextLabel": "PAGE-09 · Tue 14 Nov · High water",
              "text": "06:30, 5.9 m · 18:55, 6.1 m"
            },
            {
              "pinId": "d09-p41",
              "contextLabel": "PAGE-09 · Tue 14 Nov · Remarks",
              "text": "The hour is “its”, not “it’s”. I shall not say so again"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d09-p42",
              "contextLabel": "PAGE-09 · Wed 15 Nov · Day",
              "text": "Wed 15 Nov"
            },
            {
              "pinId": "d09-p43",
              "contextLabel": "PAGE-09 · Wed 15 Nov · The sea has the road",
              "text": "04:45 to 09:45 · 17:00 to 22:10"
            },
            {
              "pinId": "d09-p44",
              "contextLabel": "PAGE-09 · Wed 15 Nov · High water",
              "text": "07:15, 6.2 m · 19:35, 6.4 m"
            },
            {
              "pinId": "d09-p45",
              "contextLabel": "PAGE-09 · Wed 15 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d09-p46",
              "contextLabel": "PAGE-09 · Thu 16 Nov · Day",
              "text": "Thu 16 Nov"
            },
            {
              "pinId": "d09-p47",
              "contextLabel": "PAGE-09 · Thu 16 Nov · The sea has the road",
              "text": "05:15 to 10:30 · 17:35 to 22:50"
            },
            {
              "pinId": "d09-p48",
              "contextLabel": "PAGE-09 · Thu 16 Nov · High water",
              "text": "07:55, 6.5 m · 20:10, 6.6 m"
            },
            {
              "pinId": "d09-p49",
              "contextLabel": "PAGE-09 · Thu 16 Nov · Remarks",
              "text": "New moon. The big tides follow it"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d09-p50",
              "contextLabel": "PAGE-09 · Fri 17 Nov · Day",
              "text": "Fri 17 Nov"
            },
            {
              "pinId": "d09-p51",
              "contextLabel": "PAGE-09 · Fri 17 Nov · The sea has the road",
              "text": "05:50 to 11:05 · 18:05 to 23:25"
            },
            {
              "pinId": "d09-p52",
              "contextLabel": "PAGE-09 · Fri 17 Nov · High water",
              "text": "08:30, 6.7 m · 20:45, 6.7 m"
            },
            {
              "pinId": "d09-p53",
              "contextLabel": "PAGE-09 · Fri 17 Nov · Remarks",
              "text": "Do not park below the wall"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d09-p54",
              "contextLabel": "PAGE-09 · Sat 18 Nov · Day",
              "text": "Sat 18 Nov"
            },
            {
              "pinId": "d09-p55",
              "contextLabel": "PAGE-09 · Sat 18 Nov · The sea has the road",
              "text": "06:20 to 11:40 · 18:35 to 23:55"
            },
            {
              "pinId": "d09-p56",
              "contextLabel": "PAGE-09 · Sat 18 Nov · High water",
              "text": "09:00, 6.7 m · 21:15, 6.7 m"
            },
            {
              "pinId": "d09-p57",
              "contextLabel": "PAGE-09 · Sat 18 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d09-p58",
              "contextLabel": "PAGE-09 · Sun 19 Nov · Day",
              "text": "Sun 19 Nov"
            },
            {
              "pinId": "d09-p59",
              "contextLabel": "PAGE-09 · Sun 19 Nov · The sea has the road",
              "text": "06:45 to 12:10 · from 19:05"
            },
            {
              "pinId": "d09-p60",
              "contextLabel": "PAGE-09 · Sun 19 Nov · High water",
              "text": "09:35, 6.6 m · 21:50, 6.5 m"
            },
            {
              "pinId": "d09-p61",
              "contextLabel": "PAGE-09 · Sun 19 Nov · Remarks",
              "text": "Chapel at half past twelve"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d09-p62",
              "contextLabel": "PAGE-09 · Mon 20 Nov · Day",
              "text": "Mon 20 Nov"
            },
            {
              "pinId": "d09-p63",
              "contextLabel": "PAGE-09 · Mon 20 Nov · The sea has the road",
              "text": "until 00:30 · 07:40 to 12:45 · from 20:05"
            },
            {
              "pinId": "d09-p64",
              "contextLabel": "PAGE-09 · Mon 20 Nov · High water",
              "text": "10:10, 6.4 m · 22:35, 6.2 m"
            },
            {
              "pinId": "d09-p65",
              "contextLabel": "PAGE-09 · Mon 20 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d09-p66",
              "contextLabel": "PAGE-09 · Tue 21 Nov · Day",
              "text": "Tue 21 Nov"
            },
            {
              "pinId": "d09-p67",
              "contextLabel": "PAGE-09 · Tue 21 Nov · The sea has the road",
              "text": "until 01:05 · 08:35 to 13:20 · from 21:05"
            },
            {
              "pinId": "d09-p68",
              "contextLabel": "PAGE-09 · Tue 21 Nov · High water",
              "text": "10:55, 6.1 m · 23:25, 5.9 m"
            },
            {
              "pinId": "d09-p69",
              "contextLabel": "PAGE-09 · Tue 21 Nov · Remarks",
              "text": "Hard frosts begin about now"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d09-p70",
              "contextLabel": "PAGE-09 · Wed 22 Nov · Day",
              "text": "Wed 22 Nov"
            },
            {
              "pinId": "d09-p71",
              "contextLabel": "PAGE-09 · Wed 22 Nov · The sea has the road",
              "text": "until 01:40 · 09:40 to 14:00 · from 22:15"
            },
            {
              "pinId": "d09-p72",
              "contextLabel": "PAGE-09 · Wed 22 Nov · High water",
              "text": "11:50, 5.7 m"
            },
            {
              "pinId": "d09-p73",
              "contextLabel": "PAGE-09 · Wed 22 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d09-p74",
              "contextLabel": "PAGE-09 · Thu 23 Nov · Day",
              "text": "Thu 23 Nov"
            },
            {
              "pinId": "d09-p75",
              "contextLabel": "PAGE-09 · Thu 23 Nov · The sea has the road",
              "text": "until 02:25 · 10:55 to 14:45 · from 23:35"
            },
            {
              "pinId": "d09-p76",
              "contextLabel": "PAGE-09 · Thu 23 Nov · High water",
              "text": "00:20, 5.6 m · 12:50, 5.4 m"
            },
            {
              "pinId": "d09-p77",
              "contextLabel": "PAGE-09 · Thu 23 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d09-p78",
              "contextLabel": "PAGE-09 · Fri 24 Nov · Day",
              "text": "Fri 24 Nov"
            },
            {
              "pinId": "d09-p79",
              "contextLabel": "PAGE-09 · Fri 24 Nov · The sea has the road",
              "text": "until 03:05 · 12:15 to 15:30"
            },
            {
              "pinId": "d09-p80",
              "contextLabel": "PAGE-09 · Fri 24 Nov · High water",
              "text": "01:20, 5.3 m · 13:55, 5.3 m"
            },
            {
              "pinId": "d09-p81",
              "contextLabel": "PAGE-09 · Fri 24 Nov · Remarks",
              "text": "First quarter. The sea loses interest"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "log",
      "code": "BAR-10",
      "title": "Barrier Log",
      "subtitle": "Two weeks on the Hard",
      "categoryLabel": "BARRIER LOG",
      "date": "20 Nov 2028",
      "author": "Ebbward control cabinet",
      "systemName": "Ebbward control cabinet, 10.40.0.2",
      "queryWindowPin": {
        "pinId": "d10-p01",
        "contextLabel": "Barrier · Range",
        "text": "Sunday 5 November 00:00 to Monday 20 November 09:00, GMT. The two barriers move as a pair. Movements made by the table, and ordinary crossings on an open road, are left out, except for some on 7, 8 and 18 November."
      },
      "entries": [
        {
          "pinId": "d10-p02",
          "contextLabel": "Barrier · Line 01",
          "timestamp": "5 Nov 19:50",
          "actor": "E. Tarbuckle",
          "sourceIp": "Key",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "BY HAND",
          "detail": "No reason typed."
        },
        {
          "pinId": "d10-p03",
          "contextLabel": "Barrier · Line 02",
          "timestamp": "6 Nov 21:00",
          "actor": "E. Tarbuckle",
          "sourceIp": "Key",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "BY HAND",
          "detail": "No reason typed."
        },
        {
          "pinId": "d10-p04",
          "contextLabel": "Barrier · Line 03",
          "timestamp": "7 Nov 09:30",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD SHUT."
        },
        {
          "pinId": "d10-p05",
          "contextLabel": "Barrier · Line 04",
          "timestamp": "7 Nov 14:00",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD OPEN."
        },
        {
          "pinId": "d10-p06",
          "contextLabel": "Barrier · Line 05",
          "timestamp": "7 Nov 22:28",
          "actor": "Loop, island end",
          "sourceIp": "10.40.0.7",
          "action": "Counted",
          "target": "One vehicle",
          "outcome": "PASSED",
          "detail": "Going on to the Hard. Barrier up. Sign: ROAD OPEN."
        },
        {
          "pinId": "d10-p07",
          "contextLabel": "Barrier · Line 06",
          "timestamp": "7 Nov 23:15",
          "actor": "Live level",
          "sourceIp": "10.40.0.16",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "LEVEL",
          "detail": "Reading 5.0 m and rising. Signs: ROAD SHUT."
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "Barrier · Line 07",
          "timestamp": "8 Nov 00:00",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "ALREADY DOWN",
          "detail": "–"
        },
        {
          "pinId": "d10-p09",
          "contextLabel": "Barrier · Line 08",
          "timestamp": "8 Nov 02:20",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD OPEN."
        },
        {
          "pinId": "d10-p10",
          "contextLabel": "Barrier · Line 09",
          "timestamp": "8 Nov 10:45",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD SHUT."
        },
        {
          "pinId": "d10-p11",
          "contextLabel": "Barrier · Line 10",
          "timestamp": "8 Nov 14:45",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD OPEN."
        },
        {
          "pinId": "d10-p12",
          "contextLabel": "Barrier · Line 11",
          "timestamp": "8 Nov 23:25",
          "actor": "E. Tarbuckle",
          "sourceIp": "Key",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "BY HAND",
          "detail": "No reason typed."
        },
        {
          "pinId": "d10-p13",
          "contextLabel": "Barrier · Line 12",
          "timestamp": "13 Nov 12:20",
          "actor": "Crank, shore end",
          "sourceIp": "10.40.0.3",
          "action": "Turned",
          "target": "Hand crank",
          "outcome": "TEST",
          "detail": "Up in 4 minutes. Power off for the test."
        },
        {
          "pinId": "d10-p14",
          "contextLabel": "Barrier · Line 13",
          "timestamp": "13 Nov 12:55",
          "actor": "Loop, island end",
          "sourceIp": "10.40.0.7",
          "action": "Refused",
          "target": "Barrier",
          "outcome": "TEST",
          "detail": "Ten tries to come down on metal. Ten refusals."
        },
        {
          "pinId": "d10-p15",
          "contextLabel": "Barrier · Line 14",
          "timestamp": "16 Nov 05:31",
          "actor": "Loop, island end",
          "sourceIp": "10.40.0.7",
          "action": "Lifted",
          "target": "One vehicle",
          "outcome": "LET OFF",
          "detail": "Baker’s van coming off the Hard late. Barrier lifted for it and came down behind it."
        },
        {
          "pinId": "d10-p16",
          "contextLabel": "Barrier · Line 15",
          "timestamp": "17 Nov 20:40",
          "actor": "Hut sensor",
          "sourceIp": "10.40.0.9",
          "action": "Counted",
          "target": "One object",
          "outcome": "10 MPH",
          "detail": "Crossed the road at the hut. Barriers down since 18:05."
        },
        {
          "pinId": "d10-p17",
          "contextLabel": "Barrier · Line 16",
          "timestamp": "18 Nov 06:20",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD SHUT."
        },
        {
          "pinId": "d10-p18",
          "contextLabel": "Barrier · Line 17",
          "timestamp": "18 Nov 09:14",
          "actor": "Crank, island end",
          "sourceIp": "10.40.0.7",
          "action": "Box opened",
          "target": "Hand crank",
          "outcome": "NOT TURNED",
          "detail": "Box shut again 09:16."
        },
        {
          "pinId": "d10-p19",
          "contextLabel": "Barrier · Line 18",
          "timestamp": "18 Nov 11:40",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD OPEN."
        },
        {
          "pinId": "d10-p20",
          "contextLabel": "Barrier · Line 19",
          "timestamp": "19 Nov 14:00",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "BY CLERK",
          "detail": "Reason typed: Mr Rook is coming home."
        },
        {
          "pinId": "d10-p21",
          "contextLabel": "Barrier · Line 20",
          "timestamp": "19 Nov 15:25",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "BY CLERK",
          "detail": "Reason typed: He is home. Thank you, everybody."
        },
        {
          "pinId": "d10-p22",
          "contextLabel": "Barrier · Line 21",
          "timestamp": "19 Nov 15:40",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Edit",
          "target": "Line of 15:25",
          "outcome": "REFUSED",
          "detail": "A closed line cannot be changed. Reason typed: I wished only to add a comma."
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "notes",
      "code": "NOTE-11",
      "title": "The Warden’s Notebook",
      "subtitle": "Three weeks, in pencil",
      "categoryLabel": "NOTEBOOK",
      "date": "20 Nov 2028",
      "author": "Enoch Tarbuckle",
      "meetingLocation": "The warden’s hut at the island end. Copied out by the clerk, who has been asked not to add anything.",
      "attendeesPin": {
        "pinId": "d11-p01",
        "contextLabel": "Notebook · Cover",
        "text": "E. Tarbuckle. Road."
      },
      "agendaItems": [
        {
          "heading": "The week of 30 October",
          "entries": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Notebook · Mon 30 Oct",
              "text": "Mon 30 Oct. Box started. Stood by it. Nothing to do."
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Notebook · Wed 1 Nov",
              "text": "Wed 1 Nov. Big water. Box good. Dried flag."
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Notebook · Sat 4 Nov",
              "text": "Sat 4 Nov. Bishop’s car stopped over. Gave him the herring."
            }
          ]
        },
        {
          "heading": "The week of 5 November",
          "entries": [
            {
              "pinId": "d11-p05",
              "contextLabel": "Notebook · Sun 5 Nov",
              "text": "Sun 5 Nov. Down 19:50, by hand. Rang Miss. Page right."
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Notebook · Mon 6 Nov",
              "text": "Mon 6 Nov. Down 21:00, by hand. Water on road 21:30."
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Notebook · Tue 7 Nov",
              "text": "Tue 7 Nov. Nell’s birthday, shore side. Left it to box."
            },
            {
              "pinId": "d11-p08",
              "contextLabel": "Notebook · Wed 8 Nov",
              "text": "Wed 8 Nov. Found car. Down 23:25, by hand. Sorry."
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Notebook · Thu 9 Nov",
              "text": "Thu 9 Nov. Box managed. Spectacles, fifty-eight pairs."
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Notebook · Fri 10 Nov",
              "text": "Fri 10 Nov. Box managed. Spectacles."
            }
          ]
        },
        {
          "heading": "The week of 12 November",
          "entries": [
            {
              "pinId": "d11-p11",
              "contextLabel": "Notebook · Sun 12 Nov",
              "text": "Sun 12 Nov. Water ten minutes behind page. Sunday. Always is."
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Notebook · Mon 13 Nov",
              "text": "Mon 13 Nov. Took Miss out to hut. Rang. Tin full."
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Notebook · Tue 14 Nov",
              "text": "Tue 14 Nov. Hedda stopped over. Herring. Talked about gulls."
            },
            {
              "pinId": "d11-p14",
              "contextLabel": "Notebook · Fri 17 Nov",
              "text": "Fri 17 Nov. Handscombe over the top, 20:40. Shrimps."
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Notebook · Sat 18 Nov",
              "text": "Sat 18 Nov. Coach. Stood in road. That sign wants telling."
            }
          ]
        },
        {
          "heading": "This week",
          "entries": [
            {
              "pinId": "d11-p16",
              "contextLabel": "Notebook · Sun 19 Nov",
              "text": "Sun 19 Nov. Walked Aldous home. Four to a side. Dry."
            },
            {
              "pinId": "d11-p17",
              "contextLabel": "Notebook · Mon 20 Nov",
              "text": "Mon 20 Nov. Down tonight, 20:05. Three more nights after."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d11-p18",
          "contextLabel": "Notebook · Back cover",
          "text": "Rang Miss at slack water. Every day."
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "CALL-12",
      "title": "Calls from the Hut",
      "subtitle": "Three ordinary ones and one other",
      "categoryLabel": "CALL RECORD",
      "date": "20 Nov 2028",
      "author": "Owlwatch Answering",
      "systemName": "Owlwatch call desk, Coldharrow",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Calls · Range",
        "text": "Hut telephone, Wrackholm, 30 October to 20 November 2028, 09:00. Times GMT. Handlers may add a remark, within reason."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Calls · Line 01",
          "timestamp": "30 Oct 12:00",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Answered",
          "target": "Miss Auldwin",
          "outcome": "TEST",
          "detail": "1 min 31 s. No emergency. Caller known. She left a clue: “Comes in without knocking (4).” I said TIDE."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Calls · Line 02",
          "timestamp": "6 Nov 13:30",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Answered",
          "target": "Miss Auldwin",
          "outcome": "TEST",
          "detail": "1 min 38 s. No emergency. Caller known. Clue: “Sweet that lasts a siege (6, 5).” I said BARLEY SUGAR."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Calls · Line 03",
          "timestamp": "7 Nov 22:50",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Answered",
          "target": "A gentleman",
          "outcome": "EMERGENCY",
          "detail": "Wet, polite, by himself. Says that he is in the hut and that there is sea on all sides of it."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Calls · Line 04",
          "timestamp": "7 Nov 22:52",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Place",
          "target": "Hut telephone",
          "outcome": "ON SCREEN",
          "detail": "Location confirmed on screen. Told caller that I had him."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Calls · Line 05",
          "timestamp": "7 Nov 22:57",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Rang",
          "target": "Rescue boat",
          "outcome": "TOLD",
          "detail": "Place read out from the screen."
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Calls · Line 06",
          "timestamp": "7 Nov 23:02",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Stayed on",
          "target": "A gentleman",
          "outcome": "SINGING",
          "detail": "Two hymns. Then he asked for something without the sea in it."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Calls · Line 07",
          "timestamp": "7 Nov 23:31",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Ended",
          "target": "A gentleman",
          "outcome": "CALLER RANG OFF",
          "detail": "41 min. Third hymn, second verse."
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Calls · Line 08",
          "timestamp": "7 Nov 23:33",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Rang back",
          "target": "Hut telephone",
          "outcome": "NO ANSWER",
          "detail": "Tried six times before midnight."
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Calls · Line 09",
          "timestamp": "8 Nov 00:37",
          "actor": "Rescue boat",
          "sourceIp": "–",
          "action": "Reported",
          "target": "A gentleman",
          "outcome": "FOUND",
          "detail": "Safe. I finished the verse by myself."
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Calls · Line 10",
          "timestamp": "13 Nov 12:00",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Answered",
          "target": "Miss Auldwin",
          "outcome": "TEST",
          "detail": "1 min 34 s. No emergency. Caller known. Clue: “Small house with no address (3).” I said HUT. She said, of course."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "log",
      "code": "BOAT-13",
      "title": "Rescue Boat Log",
      "subtitle": "Staithmouth station, first half of November",
      "categoryLabel": "BOAT LOG",
      "date": "15 Nov 2028",
      "author": "Mungo Hallgarth, coxswain",
      "systemName": "Staithmouth rescue boat, station book",
      "sourceHeading": "Device",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "contextLabel": "Boat · Range",
        "text": "1 to 15 November 2028, times GMT. The station is two miles seaward of the harbour quay. The boat is the Second Thoughts."
      },
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Boat · Line 01",
          "timestamp": "4 Nov 15:10",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Towed",
          "target": "Yacht, the bar",
          "outcome": "DONE",
          "detail": "Out of fuel. Owner says that the gauge is new."
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Boat · Line 02",
          "timestamp": "7 Nov 22:57",
          "actor": "Station",
          "sourceIp": "–",
          "action": "Called by",
          "target": "Owlwatch",
          "outcome": "NOTED",
          "detail": "Man in a hut with the sea round it. Took down the place and read it back."
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Boat · Line 03",
          "timestamp": "7 Nov 23:08",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Launched",
          "target": "Harbour",
          "outcome": "AWAY",
          "detail": "Wind westerly, light, off the land. Sea slight. Clear sky."
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Boat · Line 04",
          "timestamp": "7 Nov 23:20",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Searched",
          "target": "The Quay, Unit 3",
          "outcome": "NOBODY",
          "detail": "Locked shed. Dry to the doorstep. No man. One dog, friendly."
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Boat · Line 05",
          "timestamp": "7 Nov 23:38",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Asked",
          "target": "Harbour watchman",
          "outcome": "TOLD",
          "detail": "He knows of one hut with the sea round it. Wrackholm, nine miles."
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Boat · Line 06",
          "timestamp": "7 Nov 23:40",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Left",
          "target": "The Quay",
          "outcome": "AWAY",
          "detail": "Slow over the flats in the dark."
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Boat · Line 07",
          "timestamp": "8 Nov 00:35",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Arrived",
          "target": "Wrackholm hut",
          "outcome": "FOUND",
          "detail": "One man, well, in a blanket, eating barley sugar. No light in the hut. Water over the fourth rung."
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Boat · Line 08",
          "timestamp": "8 Nov 01:05",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Landed",
          "target": "Station",
          "outcome": "DONE",
          "detail": "Doctor waiting. He gave the crew his card. He says that two of us need glasses."
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Boat · Line 09",
          "timestamp": "12 Nov 11:00",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Stood by",
          "target": "War memorial",
          "outcome": "DONE",
          "detail": "Wreath. Flat calm."
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Boat · Line 10",
          "timestamp": "15 Nov 13:25",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Collected",
          "target": "Paddle board",
          "outcome": "DONE",
          "detail": "One man, one spaniel. The spaniel was steering."
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "KIT-14",
      "title": "Equipment Sheet",
      "subtitle": "What was fitted on the Hard",
      "categoryLabel": "EQUIPMENT",
      "date": "30 Oct 2028",
      "author": "Hedda Brammall",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Kit · Heading",
        "text": "Fitted between 16 and 27 October 2028. Everything here was carried out over the Hard in a van, between tides. H. Brammall."
      },
      "columns": [
        "Item",
        "Where",
        "What it does",
        "Size or power"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "KIT-14 · Barriers, two · Item",
              "text": "Barriers, two"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "KIT-14 · Barriers, two · Where",
              "text": "One at each end"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "KIT-14 · Barriers, two · What it does",
              "text": "Move as a pair. Worked by table, key, clerk or level. A loop in the road stops them coming down on metal"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "KIT-14 · Barriers, two · Size or power",
              "text": "4.5 m arms"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p06",
              "contextLabel": "KIT-14 · Shore sign · Item",
              "text": "Shore sign"
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "KIT-14 · Shore sign · Where",
              "text": "Marram End"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "KIT-14 · Shore sign · What it does",
              "text": "Shows ROAD OPEN, ROAD SHUT or the clerk’s message"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "KIT-14 · Shore sign · Size or power",
              "text": "4 lines of 32 letters"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p10",
              "contextLabel": "KIT-14 · Island sign · Item",
              "text": "Island sign"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "KIT-14 · Island sign · Where",
              "text": "Wrackholm end"
            },
            {
              "pinId": "d14-p12",
              "contextLabel": "KIT-14 · Island sign · What it does",
              "text": "Shows ROAD OPEN, ROAD SHUT or the clerk’s message"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "KIT-14 · Island sign · Size or power",
              "text": "1 line of 16 letters"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p14",
              "contextLabel": "KIT-14 · Telephone · Item",
              "text": "Telephone"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "KIT-14 · Telephone · Where",
              "text": "Refuge hut"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "KIT-14 · Telephone · What it does",
              "text": "Rings Owlwatch when it is lifted"
            },
            {
              "pinId": "d14-p17",
              "contextLabel": "KIT-14 · Telephone · Size or power",
              "text": "8 W while in use"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p18",
              "contextLabel": "KIT-14 · Lamp · Item",
              "text": "Lamp"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "KIT-14 · Lamp · Where",
              "text": "Refuge hut"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "KIT-14 · Lamp · What it does",
              "text": "Lights by itself after dark when somebody is inside"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "KIT-14 · Lamp · Size or power",
              "text": "20 W"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "KIT-14 · Heated seat · Item",
              "text": "Heated seat"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "KIT-14 · Heated seat · Where",
              "text": "Refuge hut"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "KIT-14 · Heated seat · What it does",
              "text": "Warms while somebody sits on it. The hut has one seat"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "KIT-14 · Heated seat · Size or power",
              "text": "95 W"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p26",
              "contextLabel": "KIT-14 · Battery · Item",
              "text": "Battery"
            },
            {
              "pinId": "d14-p27",
              "contextLabel": "KIT-14 · Battery · Where",
              "text": "Refuge hut, under the seat"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "KIT-14 · Battery · What it does",
              "text": "Runs what is inside the hut. Filled by the roof panel"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "KIT-14 · Battery · Size or power",
              "text": "84 Wh when full"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p30",
              "contextLabel": "KIT-14 · Sensor · Item",
              "text": "Sensor"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "KIT-14 · Sensor · Where",
              "text": "Refuge hut, outside"
            },
            {
              "pinId": "d14-p32",
              "contextLabel": "KIT-14 · Sensor · What it does",
              "text": "Counts anything that passes or crosses, with its speed. No camera"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "KIT-14 · Sensor · Size or power",
              "text": "Own battery"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p34",
              "contextLabel": "KIT-14 · Hand cranks, two · Item",
              "text": "Hand cranks, two"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "KIT-14 · Hand cranks, two · Where",
              "text": "Box beside each barrier"
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "KIT-14 · Hand cranks, two · What it does",
              "text": "Move the barrier without power. No lock, at the Trust’s wish"
            },
            {
              "pinId": "d14-p37",
              "contextLabel": "KIT-14 · Hand cranks, two · Size or power",
              "text": "About 90 turns"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p38",
              "contextLabel": "KIT-14 · Control cabinet · Item",
              "text": "Control cabinet"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "KIT-14 · Control cabinet · Where",
              "text": "Marram End"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "KIT-14 · Control cabinet · What it does",
              "text": "Holds the table and the barrier log"
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "KIT-14 · Control cabinet · Size or power",
              "text": "10.40.0.2"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "log",
      "code": "LEVEL-15",
      "title": "Live Level Log",
      "subtitle": "Turning points, 5 to 19 November",
      "categoryLabel": "LEVEL LOG",
      "date": "20 Nov 2028",
      "author": "Ebbward level desk",
      "systemName": "Ebbward level desk, 10.40.0.16",
      "queryWindowPin": {
        "pinId": "d15-p01",
        "contextLabel": "Level · Range",
        "text": "High water, low water, and each time that the level rose through 5.0 m with the table saying open. Metres on the tide board, GMT. 5.0 m is the height of the road. The full log has a line for every minute and is not improving to read."
      },
      "entries": [
        {
          "pinId": "d15-p02",
          "contextLabel": "Level · Line 01",
          "timestamp": "5 Nov 10:50",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "6.4 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p03",
          "contextLabel": "Level · Line 02",
          "timestamp": "5 Nov 16:55",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Lowest",
          "target": "Low water",
          "outcome": "0.9 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p04",
          "contextLabel": "Level · Line 03",
          "timestamp": "5 Nov 21:10",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Rose through",
          "target": "5.0 m",
          "outcome": "BARRIER DOWN",
          "detail": "Already down, by key."
        },
        {
          "pinId": "d15-p05",
          "contextLabel": "Level · Line 04",
          "timestamp": "6 Nov 22:10",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Rose through",
          "target": "5.0 m",
          "outcome": "BARRIER DOWN",
          "detail": "Already down, by key."
        },
        {
          "pinId": "d15-p06",
          "contextLabel": "Level · Line 05",
          "timestamp": "7 Nov 06:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Lowest",
          "target": "Low water",
          "outcome": "1.3 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p07",
          "contextLabel": "Level · Line 06",
          "timestamp": "7 Nov 12:25",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "5.8 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p08",
          "contextLabel": "Level · Line 07",
          "timestamp": "7 Nov 23:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Rose through",
          "target": "5.0 m",
          "outcome": "BARRIER DROPPED",
          "detail": "Table said open. Dropped by level."
        },
        {
          "pinId": "d15-p09",
          "contextLabel": "Level · Line 08",
          "timestamp": "8 Nov 00:55",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "5.6 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p10",
          "contextLabel": "Level · Line 09",
          "timestamp": "12 Nov 05:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "5.3 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p11",
          "contextLabel": "Level · Line 10",
          "timestamp": "14 Nov 19:35",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "6.1 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p12",
          "contextLabel": "Level · Line 11",
          "timestamp": "17 Nov 15:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Lowest",
          "target": "Low water",
          "outcome": "0.4 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p13",
          "contextLabel": "Level · Line 12",
          "timestamp": "17 Nov 21:25",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "6.7 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p14",
          "contextLabel": "Level · Line 13",
          "timestamp": "19 Nov 10:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "6.6 M",
          "detail": "–"
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "register",
      "code": "HUT-16",
      "title": "Hut Inspection and Test Sheet",
      "subtitle": "Refuge hut and barriers, up to 13 November",
      "categoryLabel": "INSPECTION",
      "date": "13 Nov 2028",
      "author": "Enoch Tarbuckle and Hedda Brammall",
      "headerNotePin": {
        "pinId": "d16-p01",
        "contextLabel": "Hut · Heading",
        "text": "Done on Monday 13 November 2028, on the noon road. Words by H. Brammall. Mr Tarbuckle agreed with them, or did not say otherwise."
      },
      "columns": [
        "Looked at",
        "Found",
        "By",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d16-p02",
              "contextLabel": "HUT-16 · Board over the door · Looked at",
              "text": "Board over the door"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "HUT-16 · Board over the door · Found",
              "text": "“Raised by the People of Wrackholm, 1957”"
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "HUT-16 · Board over the door · By",
              "text": "H.B."
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "HUT-16 · Board over the door · Remarks",
              "text": "Hand lettered. The S is backwards and nobody will let me mention it"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d16-p06",
              "contextLabel": "HUT-16 · Legs and ladder · Looked at",
              "text": "Legs and ladder"
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "HUT-16 · Legs and ladder · Found",
              "text": "Sound. Fourteen rungs, a foot or so apart"
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "HUT-16 · Legs and ladder · By",
              "text": "E.T."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "HUT-16 · Legs and ladder · Remarks",
              "text": "Barnacles to the sixth. Leave them. They know the ladder"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d16-p10",
              "contextLabel": "HUT-16 · Tide board on the north leg · Looked at",
              "text": "Tide board on the north leg"
            },
            {
              "pinId": "d16-p11",
              "contextLabel": "HUT-16 · Tide board on the north leg · Found",
              "text": "Painted marks from 4.2 m, where the leg stands on the sand, up to 9.0 m"
            },
            {
              "pinId": "d16-p12",
              "contextLabel": "HUT-16 · Tide board on the north leg · By",
              "text": "E.T."
            },
            {
              "pinId": "d16-p13",
              "contextLabel": "HUT-16 · Tide board on the north leg · Remarks",
              "text": "The road beside it is 5.0 m. At low water the leg is dry and so is everything else for a mile"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d16-p14",
              "contextLabel": "HUT-16 · Telephone, 30 October · Looked at",
              "text": "Telephone, 30 October"
            },
            {
              "pinId": "d16-p15",
              "contextLabel": "HUT-16 · Telephone, 30 October · Found",
              "text": "Answered at once. 1 min 31 s"
            },
            {
              "pinId": "d16-p16",
              "contextLabel": "HUT-16 · Telephone, 30 October · By",
              "text": "A.M.A."
            },
            {
              "pinId": "d16-p17",
              "contextLabel": "HUT-16 · Telephone, 30 October · Remarks",
              "text": "Noon. Lamp off. She stands. She does not hold with the seat"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d16-p18",
              "contextLabel": "HUT-16 · Telephone, 6 November · Looked at",
              "text": "Telephone, 6 November"
            },
            {
              "pinId": "d16-p19",
              "contextLabel": "HUT-16 · Telephone, 6 November · Found",
              "text": "Answered at once. 1 min 38 s"
            },
            {
              "pinId": "d16-p20",
              "contextLabel": "HUT-16 · Telephone, 6 November · By",
              "text": "A.M.A."
            },
            {
              "pinId": "d16-p21",
              "contextLabel": "HUT-16 · Telephone, 6 November · Remarks",
              "text": "Half past one. Lamp off. Stood"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d16-p22",
              "contextLabel": "HUT-16 · Telephone, 13 November · Looked at",
              "text": "Telephone, 13 November"
            },
            {
              "pinId": "d16-p23",
              "contextLabel": "HUT-16 · Telephone, 13 November · Found",
              "text": "Answered at once. 1 min 34 s"
            },
            {
              "pinId": "d16-p24",
              "contextLabel": "HUT-16 · Telephone, 13 November · By",
              "text": "A.M.A."
            },
            {
              "pinId": "d16-p25",
              "contextLabel": "HUT-16 · Telephone, 13 November · Remarks",
              "text": "Noon. Lamp off. Stood. Asked the handler a crossword clue"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d16-p26",
              "contextLabel": "HUT-16 · Loop, island end · Looked at",
              "text": "Loop, island end"
            },
            {
              "pinId": "d16-p27",
              "contextLabel": "HUT-16 · Loop, island end · Found",
              "text": "Barrier would not come down. Ten tries"
            },
            {
              "pinId": "d16-p28",
              "contextLabel": "HUT-16 · Loop, island end · By",
              "text": "H.B."
            },
            {
              "pinId": "d16-p29",
              "contextLabel": "HUT-16 · Loop, island end · Remarks",
              "text": "Tested with a wheelbarrow full of anchor chain"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d16-p30",
              "contextLabel": "HUT-16 · Hand crank, shore end · Looked at",
              "text": "Hand crank, shore end"
            },
            {
              "pinId": "d16-p31",
              "contextLabel": "HUT-16 · Hand crank, shore end · Found",
              "text": "Up in 4 minutes with the power off"
            },
            {
              "pinId": "d16-p32",
              "contextLabel": "HUT-16 · Hand crank, shore end · By",
              "text": "P. Hibbitt"
            },
            {
              "pinId": "d16-p33",
              "contextLabel": "HUT-16 · Hand crank, shore end · Remarks",
              "text": "She is four foot ten. Not out of breath"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d16-p34",
              "contextLabel": "HUT-16 · Blankets · Looked at",
              "text": "Blankets"
            },
            {
              "pinId": "d16-p35",
              "contextLabel": "HUT-16 · Blankets · Found",
              "text": "Six, dry"
            },
            {
              "pinId": "d16-p36",
              "contextLabel": "HUT-16 · Blankets · By",
              "text": "E.T."
            },
            {
              "pinId": "d16-p37",
              "contextLabel": "HUT-16 · Blankets · Remarks",
              "text": "One washed since the optician"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d16-p38",
              "contextLabel": "HUT-16 · Barley sugar · Looked at",
              "text": "Barley sugar"
            },
            {
              "pinId": "d16-p39",
              "contextLabel": "HUT-16 · Barley sugar · Found",
              "text": "1 tin, full, as ever"
            },
            {
              "pinId": "d16-p40",
              "contextLabel": "HUT-16 · Barley sugar · By",
              "text": "E.T."
            },
            {
              "pinId": "d16-p41",
              "contextLabel": "HUT-16 · Barley sugar · Remarks",
              "text": "Nobody knows who fills it. Mr Tarbuckle looked at the sea when I asked"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d16-p42",
              "contextLabel": "HUT-16 · Visitors’ book, last page · Looked at",
              "text": "Visitors’ book, last page"
            },
            {
              "pinId": "d16-p43",
              "contextLabel": "HUT-16 · Visitors’ book, last page · Found",
              "text": "“E. Glaisby. Most kind. Would not come again.”"
            },
            {
              "pinId": "d16-p44",
              "contextLabel": "HUT-16 · Visitors’ book, last page · By",
              "text": "H.B."
            },
            {
              "pinId": "d16-p45",
              "contextLabel": "HUT-16 · Visitors’ book, last page · Remarks",
              "text": "7 November"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d16-p46",
              "contextLabel": "HUT-16 · Visitors’ book, June 1971 · Looked at",
              "text": "Visitors’ book, June 1971"
            },
            {
              "pinId": "d16-p47",
              "contextLabel": "HUT-16 · Visitors’ book, June 1971 · Found",
              "text": "Four days in pencil, by a child: “The Sea, twice. The Sea, twice. The Sea, THREE times. The Sea, twice.”"
            },
            {
              "pinId": "d16-p48",
              "contextLabel": "HUT-16 · Visitors’ book, June 1971 · By",
              "text": "H.B."
            },
            {
              "pinId": "d16-p49",
              "contextLabel": "HUT-16 · Visitors’ book, June 1971 · Remarks",
              "text": "In red ink underneath: “Quite right, Enoch. Always write down what you see. A.M.A.”"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "LEASE-17",
      "title": "Lease Schedule",
      "subtitle": "Agreement KAL 2028/117",
      "categoryLabel": "LEASE",
      "date": "02 Oct 2028",
      "author": "Korhaven Asset Lease, Rotterdam",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Lease · Heading",
        "text": "Signed on 2 October 2028 by L. Lanyon for Hurdlestone Crossings Ltd. Korhaven Asset Lease pays Hurdlestone £80,080 and claims title to every item below. If the agreement ends, or if a payment is 14 days late, Korhaven may collect them. Sixty payments of £1,700."
      },
      "columns": [
        "Item",
        "Description",
        "Serial or mark",
        "Value"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "LEASE-17 · 01 · Item",
              "text": "01"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "LEASE-17 · 01 · Description",
              "text": "Barrier, electric, shore end"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "LEASE-17 · 01 · Serial or mark",
              "text": "EB-0207"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "LEASE-17 · 01 · Value",
              "text": "£9,800"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p06",
              "contextLabel": "LEASE-17 · 02 · Item",
              "text": "02"
            },
            {
              "pinId": "d17-p07",
              "contextLabel": "LEASE-17 · 02 · Description",
              "text": "Barrier, electric, island end"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "LEASE-17 · 02 · Serial or mark",
              "text": "EB-0208"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "LEASE-17 · 02 · Value",
              "text": "£9,800"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p10",
              "contextLabel": "LEASE-17 · 03 · Item",
              "text": "03"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "LEASE-17 · 03 · Description",
              "text": "Sign, four lines"
            },
            {
              "pinId": "d17-p12",
              "contextLabel": "LEASE-17 · 03 · Serial or mark",
              "text": "EB-0311"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "LEASE-17 · 03 · Value",
              "text": "£4,600"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p14",
              "contextLabel": "LEASE-17 · 04 · Item",
              "text": "04"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "LEASE-17 · 04 · Description",
              "text": "Sign, one line"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "LEASE-17 · 04 · Serial or mark",
              "text": "EB-0312"
            },
            {
              "pinId": "d17-p17",
              "contextLabel": "LEASE-17 · 04 · Value",
              "text": "£1,250"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p18",
              "contextLabel": "LEASE-17 · 05 · Item",
              "text": "05"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "LEASE-17 · 05 · Description",
              "text": "Road loops, four"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "LEASE-17 · 05 · Serial or mark",
              "text": "EB-0440 to 0443"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "LEASE-17 · 05 · Value",
              "text": "£2,400"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "LEASE-17 · 06 · Item",
              "text": "06"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "LEASE-17 · 06 · Description",
              "text": "Telephone, weatherproof"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "LEASE-17 · 06 · Serial or mark",
              "text": "EB-0501"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "LEASE-17 · 06 · Value",
              "text": "£1,150"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p26",
              "contextLabel": "LEASE-17 · 07 · Item",
              "text": "07"
            },
            {
              "pinId": "d17-p27",
              "contextLabel": "LEASE-17 · 07 · Description",
              "text": "Lamp and heated seat"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "LEASE-17 · 07 · Serial or mark",
              "text": "EB-0502"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "LEASE-17 · 07 · Value",
              "text": "£890"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p30",
              "contextLabel": "LEASE-17 · 08 · Item",
              "text": "08"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "LEASE-17 · 08 · Description",
              "text": "Battery and roof panel"
            },
            {
              "pinId": "d17-p32",
              "contextLabel": "LEASE-17 · 08 · Serial or mark",
              "text": "EB-0503"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "LEASE-17 · 08 · Value",
              "text": "£740"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d17-p34",
              "contextLabel": "LEASE-17 · 09 · Item",
              "text": "09"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "LEASE-17 · 09 · Description",
              "text": "Movement sensor"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "LEASE-17 · 09 · Serial or mark",
              "text": "EB-0504"
            },
            {
              "pinId": "d17-p37",
              "contextLabel": "LEASE-17 · 09 · Value",
              "text": "£2,100"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d17-p38",
              "contextLabel": "LEASE-17 · 10 · Item",
              "text": "10"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "LEASE-17 · 10 · Description",
              "text": "Control cabinet"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "LEASE-17 · 10 · Serial or mark",
              "text": "EB-0601"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "LEASE-17 · 10 · Value",
              "text": "£6,350"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d17-p42",
              "contextLabel": "LEASE-17 · 11 · Item",
              "text": "11"
            },
            {
              "pinId": "d17-p43",
              "contextLabel": "LEASE-17 · 11 · Description",
              "text": "Housing for item 06, timber, 1 no."
            },
            {
              "pinId": "d17-p44",
              "contextLabel": "LEASE-17 · 11 · Serial or mark",
              "text": "No serial. Marked 1957"
            },
            {
              "pinId": "d17-p45",
              "contextLabel": "LEASE-17 · 11 · Value",
              "text": "£41,000"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "notes",
      "code": "CLINIC-18",
      "title": "Dr Hartlebury’s Diary",
      "subtitle": "Two weeks on both sides of the water",
      "categoryLabel": "DIARY",
      "date": "20 Nov 2028",
      "author": "Dr Ngozi Hartlebury",
      "meetingLocation": "Written in the car, mostly. Patients left out.",
      "attendeesPin": {
        "pinId": "d18-p01",
        "contextLabel": "Diary · Cover",
        "text": "N. Hartlebury. If found, please read the tide times on the back and then return it."
      },
      "agendaItems": [
        {
          "heading": "Week of 6 November",
          "entries": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Diary · Mon 6",
              "text": "Mon 6. Island surgery between roads. Planned the week off Hard Times, page in one hand and egg roll in the other. Wednesday is awkward. Everything is awkward for three or four days about the half moons, and then it is not."
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Diary · Wed 8",
              "text": "Wed 8, 01:10, boat station. The optician. Cold, not hurt, and could not stop talking. He asked me to write it down and to show it to anybody who would find it useful, so here it is."
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Diary · His words",
              "text": "“The seat was warm, Doctor, and then it was not. The lamp and the seat and the lady all went in the one breath. I still had the receiver at my ear. I went on with the verse, in case she was only resting.” He was in the dark for an hour."
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Diary · Thu 9",
              "text": "Thu 9. Shore clinic. Nine blood pressures and a finger."
            }
          ]
        },
        {
          "heading": "Week of 13 November",
          "entries": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Diary · Mon 13",
              "text": "Mon 13. A baby, seven pounds two, on the wrong side of the water for the mother’s bag. That makes three. Do not ask me which side is the wrong one. Forgot to eat."
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Diary · Sat 18",
              "text": "Sat 18, ten past nine. Island end, with bloods in the cool box that have to be on the shore by one. Sea right over the road until 11:40. Barrier down. Took a photograph of the sign, because I have never known Cicely write so little. It said, in its entirety, THE ROAD IS OPEN."
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Diary · The coach",
              "text": "A coach from Gillyatt’s stood behind me with its engine running and 31 birdwatchers in it. The driver thought that the barrier had stuck. A helpful man in a bobble hat had the crank box open and was reading the instructions aloud. Enoch walked round me and stood in the road with his arms out. He did not say anything. Cheese and pickle."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d18-p09",
          "contextLabel": "Diary · To do",
          "text": "Ask Cicely about the sign. Ask nicely. Buy bread, after the second road."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "notes",
      "code": "DOOR-19",
      "title": "The Shop Door and the Chapel Door",
      "subtitle": "What was pinned to them",
      "categoryLabel": "NOTICES",
      "date": "20 Nov 2028",
      "author": "Copied by Cicely Underhay",
      "meetingLocation": "Wrackholm. The two doors face each other, and so do the notices.",
      "attendeesPin": {
        "pinId": "d19-p01",
        "contextLabel": "Doors · Heading",
        "text": "Everything that was up on the morning of Monday 20 November, drawing pins not included."
      },
      "agendaItems": [
        {
          "heading": "The shop door",
          "entries": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Doors · Bread",
              "text": "BREAD AFTER THE SECOND ROAD. On days when there is no second road worth the name, bread the day after. P. Hibbitt."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Doors · Shrimps",
              "text": "SHRIMPS, off the Good Intent. I came home over the top of the Hard on Friday night at twenty to nine. There was five and a half feet of water on it, and she only wants three. Boiled before ten. Jory Handscombe."
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Doors · Grammar",
              "text": "To whoever has charge of the sign at our end. On Sunday it read MR ROOK IS COMIN. He was not “comin”. There is a g, and he taught two of the committee to use it. A. M. Auldwin."
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Doors · Socks",
              "text": "FOUND, on the refuge ladder: one pair of gentleman’s socks, grey. They have been washed."
            }
          ]
        },
        {
          "heading": "The chapel door",
          "entries": [
            {
              "pinId": "d19-p06",
              "contextLabel": "Doors · Sundays",
              "text": "SUNDAYS. We will stand and talk after chapel, and we will do it in the road. Miss Auldwin has therefore put every Sunday shutting on her page ten minutes sooner than the tide needs. The sea would wait ten minutes. It has been asked. Next: 19 November, 06:45 and 19:05. Tryphena Godbold, steward."
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Doors · Mr Rook",
              "text": "ALDOUS ROOK comes home on Sunday the 19th. Meet him at Marram End at two. Eight to carry, four to a side, and change at the hut. Flat shoes."
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Doors · Carols",
              "text": "CAROLS at Marram End school, Monday 4 December, six o’clock. The minibus will bring the children home by the evening road."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d19-p09",
          "contextLabel": "Doors · Loose",
          "text": "On the ground between the doors: a gate hinge, new, in brown paper, with no name on it."
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "log",
      "code": "MSG-20",
      "title": "Signs and Texts",
      "subtitle": "What went out in November",
      "categoryLabel": "MESSAGE LOG",
      "date": "20 Nov 2028",
      "author": "Ebbward message desk",
      "systemName": "Ebbward message desk, 10.40.0.12",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d20-p01",
        "contextLabel": "Messages · Range",
        "text": "1 to 19 November 2028, GMT. Everything the clerk typed, with some of the texts. DELIVERED means that the sign, or the telephone company, has taken it."
      },
      "entries": [
        {
          "pinId": "d20-p02",
          "contextLabel": "Messages · Line 01",
          "timestamp": "1 Nov 10:40",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Typed",
          "target": "Both signs",
          "outcome": "DELIVERED IN FULL",
          "detail": "“Good morning. You have the road until 17:35, and we do hope that you will come again.” Cleared 17:35."
        },
        {
          "pinId": "d20-p03",
          "contextLabel": "Messages · Line 02",
          "timestamp": "7 Nov 07:30",
          "actor": "Tide texts",
          "sourceIp": "10.40.0.12",
          "action": "Sent",
          "target": "118 telephones",
          "outcome": "118 DELIVERED",
          "detail": "“The Hard shuts at 09:30 and opens at 14:00.”"
        },
        {
          "pinId": "d20-p04",
          "contextLabel": "Messages · Line 03",
          "timestamp": "7 Nov 22:00",
          "actor": "Tide texts",
          "sourceIp": "10.40.0.12",
          "action": "Sent",
          "target": "121 telephones",
          "outcome": "121 DELIVERED",
          "detail": "“The Hard shuts at 00:00 and opens at 02:20.”"
        },
        {
          "pinId": "d20-p05",
          "contextLabel": "Messages · Line 04",
          "timestamp": "9 Nov 16:20",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Typed",
          "target": "Both signs",
          "outcome": "DELIVERED IN FULL",
          "detail": "“Would whoever has borrowed the chapel ladder be so good as to think about it?” Cleared 18:00."
        },
        {
          "pinId": "d20-p06",
          "contextLabel": "Messages · Line 05",
          "timestamp": "14 Nov 03:00",
          "actor": "Tide texts",
          "sourceIp": "10.40.0.12",
          "action": "Deleted",
          "target": "14 visitors’ numbers",
          "outcome": "DONE",
          "detail": "Last crossing on or before 7 November."
        },
        {
          "pinId": "d20-p07",
          "contextLabel": "Messages · Line 06",
          "timestamp": "15 Nov 12:06",
          "actor": "Tide texts",
          "sourceIp": "10.40.0.12",
          "action": "STOP",
          "target": "3 telephones",
          "outcome": "DONE",
          "detail": "Taken off the list. Nothing sent to them since."
        },
        {
          "pinId": "d20-p08",
          "contextLabel": "Messages · Line 07",
          "timestamp": "18 Nov 08:52",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Typed",
          "target": "Both signs",
          "outcome": "DELIVERED IN FULL",
          "detail": "“The road is open again from 11:40. Until then the sea has it, and we are sorry.”"
        },
        {
          "pinId": "d20-p09",
          "contextLabel": "Messages · Line 08",
          "timestamp": "18 Nov 09:31",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Cleared",
          "target": "Both signs",
          "outcome": "DONE",
          "detail": "Reason typed: Mr Tarbuckle has telephoned. He used eleven words."
        },
        {
          "pinId": "d20-p10",
          "contextLabel": "Messages · Line 09",
          "timestamp": "19 Nov 13:20",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Typed",
          "target": "Both signs",
          "outcome": "DELIVERED IN FULL",
          "detail": "“Mr Rook is coming home. Please wait with us until he has gone by.” Cleared 15:25."
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "register",
      "code": "COST-21",
      "title": "Cost List and SIM Order",
      "subtitle": "What Wrackholm costs Hurdlestone",
      "categoryLabel": "COSTS",
      "date": "15 Nov 2028",
      "author": "Olga Hempsall",
      "headerNotePin": {
        "pinId": "d21-p01",
        "contextLabel": "Costs · Heading",
        "text": "Monthly, for the Wrackholm job. The SIM cards were ordered on 9 October, and the form is copied at the foot. O. Hempsall."
      },
      "columns": [
        "Line",
        "Paid to",
        "A month",
        "Note"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d21-p02",
              "contextLabel": "COST-21 · Lease · Line",
              "text": "Lease"
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "COST-21 · Lease · Paid to",
              "text": "Korhaven Asset Lease"
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "COST-21 · Lease · A month",
              "text": "£1,700"
            },
            {
              "pinId": "d21-p05",
              "contextLabel": "COST-21 · Lease · Note",
              "text": "First of the month. It goes out before the wages do"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d21-p06",
              "contextLabel": "COST-21 · Answering · Line",
              "text": "Answering"
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "COST-21 · Answering · Paid to",
              "text": "Owlwatch Answering"
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "COST-21 · Answering · A month",
              "text": "£64"
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "COST-21 · Answering · Note",
              "text": "Day and night"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d21-p10",
              "contextLabel": "COST-21 · Texts and SIM cards · Line",
              "text": "Texts and SIM cards"
            },
            {
              "pinId": "d21-p11",
              "contextLabel": "COST-21 · Texts and SIM cards · Paid to",
              "text": "Telephone company"
            },
            {
              "pinId": "d21-p12",
              "contextLabel": "COST-21 · Texts and SIM cards · A month",
              "text": "£53"
            },
            {
              "pinId": "d21-p13",
              "contextLabel": "COST-21 · Texts and SIM cards · Note",
              "text": "Four cards"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d21-p14",
              "contextLabel": "COST-21 · Level feed · Line",
              "text": "Level feed"
            },
            {
              "pinId": "d21-p15",
              "contextLabel": "COST-21 · Level feed · Paid to",
              "text": "Harbour Office"
            },
            {
              "pinId": "d21-p16",
              "contextLabel": "COST-21 · Level feed · A month",
              "text": "£38"
            },
            {
              "pinId": "d21-p17",
              "contextLabel": "COST-21 · Level feed · Note",
              "text": "A reading a minute, from 198.51.100.77"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d21-p18",
              "contextLabel": "COST-21 · Tide times · Line",
              "text": "Tide times"
            },
            {
              "pinId": "d21-p19",
              "contextLabel": "COST-21 · Tide times · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p20",
              "contextLabel": "COST-21 · Tide times · A month",
              "text": "£0"
            },
            {
              "pinId": "d21-p21",
              "contextLabel": "COST-21 · Tide times · Note",
              "text": "Read at 02:10 each night off a web page. No charge, so no contract"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d21-p22",
              "contextLabel": "COST-21 · Lodging, H. Brammall · Line",
              "text": "Lodging, H. Brammall"
            },
            {
              "pinId": "d21-p23",
              "contextLabel": "COST-21 · Lodging, H. Brammall · Paid to",
              "text": "E. Tarbuckle"
            },
            {
              "pinId": "d21-p24",
              "contextLabel": "COST-21 · Lodging, H. Brammall · A month",
              "text": "£0"
            },
            {
              "pinId": "d21-p25",
              "contextLabel": "COST-21 · Lodging, H. Brammall · Note",
              "text": "He will not take it. She buys the coal"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d21-p26",
              "contextLabel": "COST-21 · Dog biscuits · Line",
              "text": "Dog biscuits"
            },
            {
              "pinId": "d21-p27",
              "contextLabel": "COST-21 · Dog biscuits · Paid to",
              "text": "Shop on the quay"
            },
            {
              "pinId": "d21-p28",
              "contextLabel": "COST-21 · Dog biscuits · A month",
              "text": "£6"
            },
            {
              "pinId": "d21-p29",
              "contextLabel": "COST-21 · Dog biscuits · Note",
              "text": "I call it a security cost"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d21-p30",
              "contextLabel": "COST-21 · SIM order, card 1 · Line",
              "text": "SIM order, card 1"
            },
            {
              "pinId": "d21-p31",
              "contextLabel": "COST-21 · SIM order, card 1 · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p32",
              "contextLabel": "COST-21 · SIM order, card 1 · A month",
              "text": "–"
            },
            {
              "pinId": "d21-p33",
              "contextLabel": "COST-21 · SIM order, card 1 · Note",
              "text": "For: control cabinet. Address where used: The Slip, Marram End"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d21-p34",
              "contextLabel": "COST-21 · SIM order, card 2 · Line",
              "text": "SIM order, card 2"
            },
            {
              "pinId": "d21-p35",
              "contextLabel": "COST-21 · SIM order, card 2 · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p36",
              "contextLabel": "COST-21 · SIM order, card 2 · A month",
              "text": "–"
            },
            {
              "pinId": "d21-p37",
              "contextLabel": "COST-21 · SIM order, card 2 · Note",
              "text": "For: H. Brammall’s van. Address where used: Unit 3, The Quay, Staithmouth"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d21-p38",
              "contextLabel": "COST-21 · SIM order, card 3 · Line",
              "text": "SIM order, card 3"
            },
            {
              "pinId": "d21-p39",
              "contextLabel": "COST-21 · SIM order, card 3 · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p40",
              "contextLabel": "COST-21 · SIM order, card 3 · A month",
              "text": "–"
            },
            {
              "pinId": "d21-p41",
              "contextLabel": "COST-21 · SIM order, card 3 · Note",
              "text": "For: hut telephone. Address where used: as card 2"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d21-p42",
              "contextLabel": "COST-21 · SIM order, card 4 · Line",
              "text": "SIM order, card 4"
            },
            {
              "pinId": "d21-p43",
              "contextLabel": "COST-21 · SIM order, card 4 · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p44",
              "contextLabel": "COST-21 · SIM order, card 4 · A month",
              "text": "–"
            },
            {
              "pinId": "d21-p45",
              "contextLabel": "COST-21 · SIM order, card 4 · Note",
              "text": "Spare. In the drawer with the biscuits"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "notes",
      "code": "BOOK-22",
      "title": "A Page from 1957",
      "subtitle": "From the old minute book",
      "categoryLabel": "MINUTE BOOK",
      "date": "09 Mar 1957",
      "author": "Wrackholm Causeway Trust",
      "meetingLocation": "The schoolroom, Saturday 9 March 1957, by lamplight.",
      "attendeesPin": {
        "pinId": "d22-p01",
        "contextLabel": "1957 · Present",
        "text": "Twenty-three households, being all of them, and the schoolmaster to write it down."
      },
      "agendaItems": [
        {
          "heading": "The refuge",
          "entries": [
            {
              "pinId": "d22-p02",
              "contextLabel": "1957 · Why",
              "text": "Mr Goodhew’s cart was lost on the Hard at Candlemas, and very nearly Mr Goodhew. It was agreed that there should be a hut on legs at the half-way, with a ladder, a bench and a light."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "1957 · The money",
              "text": "Each household to give one pound and two days’ work. The regatta gives £31 and the chapel £14. In all £68, which buys the timber, the iron and the paint."
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "1957 · Whose",
              "text": "It was asked whose the hut would be. It was agreed that it belongs to everybody who carried a plank, and to their children, and that it is not to be sold, let or lent."
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "1957 · The tin",
              "text": "Mr J. Tarbuckle will keep a tin of sweets in it, so that a man need not sit there with only his own thoughts. He asks for this not to be mentioned."
            }
          ]
        },
        {
          "heading": "The board",
          "entries": [
            {
              "pinId": "d22-p06",
              "contextLabel": "1957 · The lettering",
              "text": "The board over the door is to be lettered by the best hand in the school. This was found to be Adelaide Auldwin, aged 13. One letter is the wrong way round. She has asked to do it again and has been told that it is perfect."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d22-p07",
          "contextLabel": "1957 · Work",
          "text": "Work to begin on the first Monday in April, tide permitting."
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "NEWS-23",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Hurdlestone”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "20 Nov 2028",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Hurdlestone”, newest first."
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
              "contextLabel": "NEWS-23 · Optician thanks everybody · Headline",
              "text": "Optician thanks everybody"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "NEWS-23 · Optician thanks everybody · Extract",
              "text": "Mr Ephraim Glaisby has thanked the rescue boat, the islanders and the telephone lady for his night in the Wrackholm refuge. Mr Lanyon of Hurdlestone Crossings blamed the wind. Our weather column for that evening says “none”."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "NEWS-23 · Optician thanks everybody · Source",
              "text": "The Staithmouth Packet"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "NEWS-23 · Optician thanks everybody · Published",
              "text": "17 Nov 2028"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "NEWS-23 · Small Crossing of the Year: the shortlist · Headline",
              "text": "Small Crossing of the Year: the shortlist"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "NEWS-23 · Small Crossing of the Year: the shortlist · Extract",
              "text": "Three made the list: a ferry for sheep, a footbridge that hums, and Ebbward, from Hurdlestone Crossings."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "NEWS-23 · Small Crossing of the Year: the shortlist · Source",
              "text": "Gate and Barrier Review"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "NEWS-23 · Small Crossing of the Year: the shortlist · Published",
              "text": "3 Nov 2028"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "NEWS-23 · The road is there twice a day · Headline",
              "text": "The road is there twice a day"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "NEWS-23 · The road is there twice a day · Extract",
              "text": "“The road is there twice a day, and now so are we,” says Lysander Lanyon. Ebbward gives an island two shuttings a day and a good night’s sleep. Issued by Hurdlestone Crossings Ltd."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "NEWS-23 · The road is there twice a day · Source",
              "text": "Coast Trade Wire"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "NEWS-23 · The road is there twice a day · Published",
              "text": "31 Oct 2028"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "NEWS-23 · Parking firm fined after barrier fell on cars · Headline",
              "text": "Parking firm fined after barrier fell on cars"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "NEWS-23 · Parking firm fined after barrier fell on cars · Extract",
              "text": "Hurdlestone Parking Ltd, of Ormsgate, must pay £22,000. Barriers at its multi-storey came down on three cars in one week. The firm runs nine car parks."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "NEWS-23 · Parking firm fined after barrier fell on cars · Source",
              "text": "The Ormsgate Mercury"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "NEWS-23 · Parking firm fined after barrier fell on cars · Published",
              "text": "14 Aug 2028"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "NEWS-23 · Still the best table on this coast · Headline",
              "text": "Still the best table on this coast"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "NEWS-23 · Still the best table on this coast · Extract",
              "text": "We asked Miss Auldwin of Hard Times what software she uses. She uses the kitchen table. A Mr Lanyon of Hurdlestone had written to ask the same, she said, and he had not put a stamp on it."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "NEWS-23 · Still the best table on this coast · Source",
              "text": "Notes for Members, Marram Sailing Club"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "NEWS-23 · Still the best table on this coast · Published",
              "text": "2 May 2028"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "NEWS-23 · Old words for wet roads · Headline",
              "text": "Old words for wet roads"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "NEWS-23 · Old words for wet roads · Extract",
              "text": "A hurdlestone was a stone set up beside a sea road, to show where the edge was. Most have gone for gateposts."
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "NEWS-23 · Old words for wet roads · Source",
              "text": "Shoreline Miscellany"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "NEWS-23 · Old words for wet roads · Published",
              "text": "11 Jan 2024"
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-09",
      "title": "Miss Auldwin’s page",
      "providerName": "Miss Adelaide Auldwin",
      "description": "Hard Times: the sea and the road, day by day, for the same three weeks as the Ebbward table.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-10",
      "title": "The barrier log",
      "providerName": "Hurdlestone Crossings Ltd",
      "description": "What moved the barriers from 5 November to this morning, and when.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-11",
      "title": "The warden’s notebook",
      "providerName": "Enoch Tarbuckle",
      "description": "Three weeks in pencil. It is brief.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-12",
      "title": "Calls from the hut",
      "providerName": "Owlwatch Answering",
      "description": "Every call since 30 October, with the handler’s remarks.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-13",
      "title": "The rescue boat’s log",
      "providerName": "Staithmouth rescue boat",
      "description": "Where the boat went in the first half of November.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-14",
      "title": "The equipment sheet",
      "providerName": "Hedda Brammall",
      "description": "What was fitted at each end of the road and in the hut, with sizes.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-15",
      "title": "The live level log",
      "providerName": "Hurdlestone Crossings Ltd",
      "description": "High and low readings for two weeks.",
      "slotCost": 2
    },
    {
      "id": "req-08",
      "documentId": "doc-16",
      "title": "Hut inspection and test sheet",
      "providerName": "The warden and Hedda Brammall",
      "description": "Legs, ladder, the painted tide board, telephone tests and the visitors’ book.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-17",
      "title": "The lease schedule",
      "providerName": "Korhaven Asset Lease",
      "description": "The list that the draft contract points to.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-18",
      "title": "The doctor’s diary",
      "providerName": "Dr Ngozi Hartlebury",
      "description": "Two weeks on both sides of the water. She met the optician off the boat.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-19",
      "title": "The shop door and the chapel door",
      "providerName": "Cicely Underhay",
      "description": "Bread, shrimps, Sundays, and a complaint about a sign.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-20",
      "title": "Signs and texts",
      "providerName": "Hurdlestone Crossings Ltd",
      "description": "What the clerk typed for the signs, and some of the tide texts.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-21",
      "title": "Cost list and SIM order",
      "providerName": "Olga Hempsall",
      "description": "What Hurdlestone pays out each month for Wrackholm, and to whom.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-22",
      "title": "A page from 1957",
      "providerName": "Wrackholm Causeway Trust",
      "description": "From the old minute book: who built the refuge hut, and on what terms.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-23",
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
      "name": "Miss Adelaide Auldwin",
      "role": "Hut Telephone Tester",
      "organisation": "Wrackholm",
      "location": "School House, Wrackholm",
      "look": { "skin": 1, "hair": "bun", "tone": "white", "top": "cardigan", "colour": "blue", "specs": "half", "extra": "pencil", "lines": true },
      "slotCost": 1,
      "bio": "Eighty-four. Taught the island to read and has not stopped. Keeps a page of tide times, a red pen and her own counsel.",
      "openingLine": "The cat has the good chair. You may have the piano stool. You may ask me one question at a time, and I should like it to have a verb in it.",
      "defaultPinReaction": "I have no opinion on that, beyond its punctuation.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-09"
        ],
        "reaction": "I wrote that. You will find no errors of grammar in it, and I have nothing to add."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "How do you make your page?",
          "response": "I take the book of predictions for the port, allow for the Hard, and type it at the kitchen table. It takes me three days at Christmas, with a good lamp. There are 707 high waters in this one, because it is a leap year, and I read each of them aloud to the cat.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "INT · Q1 How do you make your page?"
        },
        {
          "id": "i01-q2",
          "prompt": "Who else uses your page?",
          "response": "The doctor, the baker, the sailing club, and anybody with the sense to look. I am not asked. Somebody calls every night at ten past two, and never signs the visitors’ page. I had supposed that it was a lonely person.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "INT · Q2 Who else uses your page?"
        },
        {
          "id": "i01-q3",
          "prompt": "What will you do after Christmas?",
          "response": "I shall not be typing. I have said so at the top of the page, where I put things that I wish people to read. Nobody has mentioned it.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "INT · Q3 What will you do after Christmas?"
        },
        {
          "id": "i01-q4",
          "prompt": "What is Mr Tarbuckle like?",
          "response": "He was the best observer I ever taught and the worst speller. He rings me every day at slack water to tell me that the page was right. He has done it for thirty-one years. It takes him four words.",
          "responsePinId": "i01-p04",
          "responseContextLabel": "INT · Q4 What is Mr Tarbuckle like?"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d02-p03",
            "d06-p12",
            "d06-p08"
          ],
          "reaction": "An established partner. I should like to meet him. Does he also begin his Sundays early?",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "INT · Reply 01"
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d04-p02",
            "d04-p03",
            "d04-p04",
            "d04-p05",
            "d04-p30",
            "d04-p31",
            "d04-p32",
            "d04-p33",
            "d04-p58",
            "d04-p59",
            "d04-p60",
            "d04-p61",
            "d19-p06"
          ],
          "reaction": "Ten minutes early, on a Sunday. That is not the tide, young person. That is Tryphena Godbold and her conversation. I put it in for them in 1998, and I have never seen it in any table but mine.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d21-p18",
            "d21-p19",
            "d21-p20",
            "d21-p21"
          ],
          "reaction": "Ten past two. So that is who it is. They might have written. I should have told them that I was stopping.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d04-p10",
            "d04-p11",
            "d04-p12",
            "d04-p13",
            "d04-p01",
            "d09-p10",
            "d09-p11",
            "d09-p12",
            "d09-p13"
          ],
          "reaction": "It has left off the evening. Look at it. Tuesday has three and they have given it two. One does not leave out a thing because there is no room for it. One takes another sheet. It will do the same in the first week of December.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "INT · Reply 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d12-p11",
            "d12-p02",
            "d12-p03"
          ],
          "reaction": "She is very quick, Miss Olumide. We have never met. She told me once that she has never seen the sea, and I have been trying to describe it to her in clues.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "INT · Reply 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d16-p46",
            "d16-p47",
            "d16-p48",
            "d16-p49"
          ],
          "reaction": "June 1971. I sent him down every day for a week with a pencil. The others wrote what they expected. He was nine.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "INT · Reply 06"
        },
        {
          "id": "i01-r7",
          "triggerPinIds": ["d19-p04"],
          "reaction": "Aldous would have laughed until he had to be thumped. That does not excuse it.",
          "reactionPinId": "i01-p11",
          "reactionContextLabel": "INT · Reply 07"
        },
        {
          "id": "i01-r8",
          "triggerPinIds": [
            "d22-p06",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05",
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45"
          ],
          "reaction": "I was thirteen, and I had a cold. It has been backwards for seventy-one years. My father carried the third plank.",
          "reactionPinId": "i01-p12",
          "reactionContextLabel": "INT · Reply 08"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Enoch Tarbuckle",
      "role": "Causeway Warden",
      "organisation": "Wrackholm Causeway Trust",
      "location": "The island end",
      "look": { "skin": 2, "hair": "crop", "tone": "grey", "top": "jumper", "colour": "navy", "hat": "beanie", "beard": "full", "lines": true },
      "slotCost": 2,
      "bio": "Sixty-six. Thirty-one years with a flag. Uses about nine words a day and is careful where he puts them.",
      "openingLine": "Mind the weed.",
      "defaultPinReaction": "Nothing to add.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11",
          "doc-16"
        ],
        "reaction": "My name’s on that. Nothing to add."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "What did you do on Tuesday the 7th?",
          "response": "Went over for Nell’s birthday. Left it to the box. Shouldn’t have.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "INT · Q1 What did you do on Tuesday the 7th?"
        },
        {
          "id": "i02-q2",
          "prompt": "How often does the sea come over?",
          "response": "Twice. Then some days it’s started a third before bed.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "INT · Q2 How often does the sea come over?"
        },
        {
          "id": "i02-q3",
          "prompt": "What will you do in the new year?",
          "response": "Don’t know. Nobody’s asked.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "INT · Q3 What will you do in the new year?"
        },
        {
          "id": "i02-q4",
          "prompt": "Do you get on with Ebbward?",
          "response": "It’s well made. She made it. Good loops.",
          "responsePinId": "i02-p04",
          "responseContextLabel": "INT · Q4 Do you get on with Ebbward?"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d10-p02",
            "d10-p03",
            "d10-p12",
            "d09-p02",
            "d09-p03",
            "d09-p04",
            "d09-p05",
            "d09-p06",
            "d09-p07",
            "d09-p08",
            "d09-p09",
            "d09-p10",
            "d09-p11",
            "d09-p12",
            "d09-p13",
            "d09-p14",
            "d09-p15",
            "d09-p16",
            "d09-p17",
            "d04-p02",
            "d04-p06",
            "d04-p10",
            "d04-p14"
          ],
          "reaction": "Those nights the box has it open and Miss has it shut. So I put it down. I was ashore on the Tuesday. That’s the one that got him. I’ve told nobody. It’d go hard with Hedda.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "INT · Reply 01",
          "early": {
            "questionId": "i02-q1",
            "reaction": "I put it down. It goes down.",
            "reactionPinId": "i02-p06",
            "reactionContextLabel": "INT · First reply 01"
          }
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d04-p62",
            "d04-p63",
            "d04-p64",
            "d04-p65",
            "d04-p66",
            "d04-p67",
            "d04-p68",
            "d04-p69",
            "d04-p70",
            "d04-p71",
            "d04-p72",
            "d04-p73",
            "d04-p74",
            "d04-p75",
            "d04-p76",
            "d04-p77",
            "d11-p17",
            "d09-p62",
            "d09-p66",
            "d09-p70",
            "d09-p74"
          ],
          "reaction": "Four nights this week. I’ll be there. I won’t be there in December.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d11-p11",
            "d04-p30",
            "d04-p31",
            "d04-p32",
            "d04-p33",
            "d09-p30",
            "d09-p31",
            "d09-p32",
            "d09-p33",
            "d19-p06",
            "d04-p58",
            "d09-p58"
          ],
          "reaction": "Water’s never early on Sunday. Page is. That’s chapel.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d18-p07",
            "d18-p08",
            "d20-p08",
            "d11-p15"
          ],
          "reaction": "Sign said open. Sea said not. I stood there.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "INT · Reply 04"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d05-p09",
            "d02-p10",
            "d08-p04",
            "d23-p02",
            "d05-p04"
          ],
          "reaction": "No wind that night. Nell had candles on the step.",
          "reactionPinId": "i02-p10",
          "reactionContextLabel": "INT · Reply 05"
        },
        {
          "id": "i02-r6",
          "triggerPinIds": [
            "d10-p16",
            "d19-p03"
          ],
          "reaction": "Jory. Shrimps.",
          "reactionPinId": "i02-p11",
          "reactionContextLabel": "INT · Reply 06"
        },
        {
          "id": "i02-r7",
          "triggerPinIds": [
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45",
            "d22-p04",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05"
          ],
          "reaction": "My dad’s hut. Whose list?",
          "reactionPinId": "i02-p12",
          "reactionContextLabel": "INT · Reply 07"
        },
        {
          "id": "i02-r8",
          "triggerPinIds": [
            "d16-p46",
            "d16-p47",
            "d16-p48",
            "d16-p49"
          ],
          "reaction": "She kept that?",
          "reactionPinId": "i02-p13",
          "reactionContextLabel": "INT · Reply 08"
        },
        {
          "id": "i02-r9",
          "triggerPinIds": [
            "d16-p10",
            "d16-p11",
            "d16-p12",
            "d16-p13",
            "d15-p03",
            "d15-p06",
            "d15-p12"
          ],
          "reaction": "That board can’t show low water. It starts at four point two. It’s sand below that.",
          "reactionPinId": "i02-p14",
          "reactionContextLabel": "INT · Reply 09"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Cicely Underhay",
      "role": "Clerk to the Trust",
      "organisation": "Wrackholm Causeway Trust",
      "location": "The Trust office, over the shop",
      "look": { "skin": 1, "hair": "bob", "tone": "blond", "top": "cardigan", "colour": "mint", "specs": "round", "extra": "pearls", "lines": true },
      "slotCost": 1,
      "bio": "Fifty-eight. Has never sent an unkind sentence, or a short one. Has a drawer for letters that she decided not to post.",
      "openingLine": "Oh, do come in, and please forgive the stairs, which I always feel are rather a lot to ask of somebody one has only just met.",
      "defaultPinReaction": "I am so sorry. I do not think that I can help with that, and I do wish that I could.",
      "ownWork": {
        "sourceOrPinIds": [
          "d05-p11",
          "d05-p12",
          "d05-p13",
          "doc-07",
          "doc-08",
          "doc-19"
        ],
        "reaction": "Oh, I am so sorry, that is my copy. I do not think that I can add anything to it."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What did you put on the signs on the 18th?",
          "response": "That the road would be open from 11:40, that until then the sea had it, and that we were sorry. I typed every word, and it said that it had been delivered in full. I was rather pleased with it. Enoch telephoned and was very short.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "INT · Q1 What did you put on the signs on the 18th?"
        },
        {
          "id": "i03-q2",
          "prompt": "Have you seen what the signs show?",
          "response": "I can see the shore one through the telescope, on a clear day, and it is beautiful, four whole lines. I have never been able to see ours. It faces the other way.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "INT · Q2 Have you seen what the signs show?"
        },
        {
          "id": "i03-q3",
          "prompt": "Why did you shut a dry road on the 19th?",
          "response": "For Mr Rook. We walk our people home. It was in the minutes and I typed the reason. I tried to put in a comma afterwards and the machine would not have it, and I dare say that is right.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "INT · Q3 Why did you shut a dry road on the 19th?"
        },
        {
          "id": "i03-q4",
          "prompt": "What happened about the gate?",
          "response": "My cousin said that it squeaked. I said that it was company. We are both of us quite old enough to know better, and there is a new hinge about somewhere.",
          "responsePinId": "i03-p04",
          "responseContextLabel": "INT · Q4 What happened about the gate?"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d14-p10",
            "d14-p11",
            "d14-p12",
            "d14-p13",
            "d18-p07",
            "d19-p04"
          ],
          "reaction": "Sixteen letters? Including the spaces? “The road is open.” Oh. Oh, no. It stopped there. I told a coach full of people to drive into the sea, and I said it so nicely.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "INT · Reply 01"
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d20-p08",
            "d06-p09",
            "d02-p24",
            "d20-p10"
          ],
          "reaction": "Any length, it says, and so I took them at their word. I did not know that I ought to be brief. Nobody has ever told me so without hurting my feelings.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45",
            "d22-p04",
            "d06-p05",
            "d06-p14"
          ],
          "reaction": "The hut? But one cannot lend the hut. It is in the book that one cannot. I should have to write to Rotterdam, and I do not know what one says.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d20-p06",
            "d20-p07"
          ],
          "reaction": "That part works very nicely. One lady wrote STOP and then wrote to me to ask whether it had been rude.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "INT · Reply 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": ["d10-p02", "d10-p03", "d10-p12", "d11-p08", "d11-p05", "d11-p06"],
          "reaction": "By hand? He never said. He would not, to me. I am afraid that I should have replied.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "INT · Reply 05"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Dr Ngozi Hartlebury",
      "role": "General Practitioner",
      "organisation": "Island and shore",
      "location": "Her car, at the shore end",
      "look": { "skin": 6, "hair": "curls", "tone": "black", "top": "coat", "colour": "green", "specs": "square" },
      "slotCost": 1,
      "bio": "Forty-seven. Two surgeries with a sea between them. Eats while walking and thinks while eating.",
      "openingLine": "Walk with me, I have eleven minutes and half a sandwich. Do you want the other half?",
      "defaultPinReaction": "Nothing to add to that. If it turns into a patient or a sandwich, call me.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-18"
        ],
        "reaction": "My diary. I write it between patients, so that is all there is."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "What did the optician tell you?",
          "response": "That it all went off at once and left him sitting in the dark. He never put the receiver down. He was quite clear about that, he showed me with a banana. He says that I may tell anybody.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "INT · Q1 What did the optician tell you?"
        },
        {
          "id": "i04-q2",
          "prompt": "What did you see on the 18th?",
          "response": "A sign with four words on it and a road with the North Sea on it. The barrier was down. People will believe a sentence before they believe a pole.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "INT · Q2 What did you see on the 18th?"
        },
        {
          "id": "i04-q3",
          "prompt": "How do you plan your week?",
          "response": "Off Hard Times. Three or four days a fortnight I throw the plan away, because the shuttings slide round until there is one in the small hours, one at lunch and one at bedtime. You get used to it. You have to. Babies do not look at the page.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "INT · Q3 How do you plan your week?"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d12-p08",
            "d05-p06",
            "d18-p04"
          ],
          "reaction": "Rang off? He did not ring off. He was still holding it when they carried him down. He apologised for that.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "INT · Reply 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d14-p26",
            "d14-p27",
            "d14-p28",
            "d14-p29",
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d14-p22",
            "d14-p23",
            "d14-p24",
            "d14-p25"
          ],
          "reaction": "A heated seat on the same battery as the telephone. Well. I would rather have a cold patient that I can talk to.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d14-p10",
            "d14-p11",
            "d14-p12",
            "d14-p13",
            "d20-p08",
            "d19-p04"
          ],
          "reaction": "So it ran out of sign. I wondered. She has never stopped at four words in her life.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d13-p05"
          ],
          "reaction": "So that is where they were. Visiting a dog. I waited at the station with a flask. I thought that he must have been swept somewhere.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "INT · Reply 04"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Temperance Olumide",
      "role": "Night Call Handler",
      "organisation": "Owlwatch Answering",
      "location": "Coldharrow, by telephone",
      "look": { "skin": 5, "hair": "plait", "tone": "black", "top": "cardigan", "colour": "mustard", "extra": "headset" },
      "slotCost": 1,
      "bio": "Thirty-three. Answers lifts, alarms and one hut. Sings to people who are frightened. Lives forty miles from the sea and has never been.",
      "openingLine": "Hello, you’re through to Temperance. Are you safe where you are? Sorry. Habit.",
      "defaultPinReaction": "I’ve nothing to add to that, love. I only get the voices.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "What was on your screen that night?",
          "response": "Hut telephone, then a line for the place. Unit 3, The Quay. I thought, that’s nice, a hut with a number. He said that he was in the hut and I said that I had him. I did think I had him.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "INT · Q1 What was on your screen that night?"
        },
        {
          "id": "i05-q2",
          "prompt": "How did the call end?",
          "response": "In the middle of a line. People say goodbye, you know, even the frightened ones. He was a goodbye sort of man. The screen writes RANG OFF whenever a line closes. It hasn’t got another word for it.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "INT · Q2 How did the call end?"
        },
        {
          "id": "i05-q3",
          "prompt": "What are Mondays like?",
          "response": "I do the noon shift on a Monday, so I get Miss Auldwin. I know her by the way she breathes in before a clue. I’ve never had to ask her where she is. You wouldn’t, would you? She’s in the hut.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "INT · Q3 What are Mondays like?"
        },
        {
          "id": "i05-q4",
          "prompt": "Have you ever seen the sea?",
          "response": "No. Miss Auldwin says that it’s like somebody coming upstairs in the dark who doesn’t want to wake you. I’ve thought about that a lot since the seventh.",
          "responsePinId": "i05-p04",
          "responseContextLabel": "INT · Q4 Have you ever seen the sea?"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d13-p05",
            "d13-p03",
            "d13-p06",
            "d21-p38",
            "d21-p39",
            "d21-p40",
            "d21-p41",
            "d02-p01"
          ],
          "reaction": "That’s what I read out to them. Off the screen. So he’s sat in the sea, and I’ve sent them to a shed. Who typed that in? I’d have asked him. I’d only have had to ask him.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "INT · Reply 01"
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d12-p11"
          ],
          "reaction": "Small house with no address. I got it straight away. I was that pleased with myself. Oh.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d14-p26",
            "d14-p27",
            "d14-p28",
            "d14-p29",
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d14-p22",
            "d14-p23",
            "d14-p24",
            "d14-p25"
          ],
          "reaction": "It just ran down? While I was singing? I kept him on, you know. I thought it was the kind thing. I never knew that it was costing him.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d05-p06",
            "d18-p04"
          ],
          "reaction": "He carried on with the verse? So did I.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "INT · Reply 04"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Hedda Brammall",
      "role": "Field Engineer",
      "organisation": "Hurdlestone Crossings Ltd",
      "location": "The warden’s kitchen, stopped over",
      "look": { "skin": 1, "hair": "crop", "tone": "blond", "top": "overalls", "colour": "red" },
      "slotCost": 2,
      "bio": "Thirty-six. Built Ebbward in a shed with a dog in it. Lodges with the warden when the tide keeps her, and has not told him everything.",
      "openingLine": "Shift the herring and sit down. I’ve been up since the first road. What’s broken?",
      "defaultPinReaction": "Nothing to add to that one. If it had a bolt in it I’d find something.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-04",
          "doc-14",
          "doc-16"
        ],
        "reaction": "My name’s on that. It’s tight enough. I’ll leave it."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "Where is the level measured?",
          "response": "On the drawing, at the hut. I didn’t do the drawing. If you’ve something in your hand, put it on the table and I’ll tell you what it is. I’d sooner that than be asked round corners.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "INT · Q1 Where is the level measured?"
        },
        {
          "id": "i06-q2",
          "prompt": "How did you build the tide table?",
          "response": "I asked everybody. Chair, clerk, the lad who drives the baker’s van. Twice a day, they all said, the road’s there twice a day. So that’s what I built. It’s never once complained.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "INT · Q2 How did you build the tide table?"
        },
        {
          "id": "i06-q3",
          "prompt": "What does Mr Tarbuckle make of it?",
          "response": "He puts the barrier down himself, some nights. I’ve seen the lines. I thought that he just wanted to do it, and I thought, let him. I’ve not said. He retires because of me, more or less, and he gives me the good chair.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "INT · Q3 What does Mr Tarbuckle make of it?"
        },
        {
          "id": "i06-q4",
          "prompt": "How did you test the hut telephone?",
          "response": "Same way every time. Noon, somebody stood up in the hut, lift it, say hello, put it down. A minute and a half. It’s on the sheet.",
          "responsePinId": "i06-p04",
          "responseContextLabel": "INT · Q4 How did you test the hut telephone?"
        },
        {
          "id": "i06-q5",
          "prompt": "Why are the two signs different?",
          "response": "Money. Shore side gets the strangers, so shore side got the big one. The island reads its own weather.",
          "responsePinId": "i06-p05",
          "responseContextLabel": "INT · Q5 Why are the two signs different?"
        },
        {
          "id": "i06-q6",
          "prompt": "What does the table do on the 1st of January?",
          "response": "It stops on the 31st. I’ve loaded all there is to load. I asked Lysander what comes after, and he said the partner would see to it. I said, does the partner know?",
          "responsePinId": "i06-p06",
          "responseContextLabel": "INT · Q6 What does the table do on the 1st of January?"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d15-p03",
            "d15-p06",
            "d15-p12",
            "d15-p02",
            "d15-p07",
            "d15-p09",
            "d15-p10",
            "d15-p11",
            "d15-p13",
            "d15-p14",
            "d15-p05",
            "d15-p08",
            "d21-p14",
            "d21-p15",
            "d21-p16",
            "d21-p17",
            "d15-p04"
          ],
          "reaction": "It’s Staithmouth’s. It’s the harbour’s own gauge, and we take a copy. Lysander said that it’s all the same sea.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "INT · Reply 01",
          "early": {
            "questionId": "i06-q1",
            "reaction": "That’s a good instrument. Radar. It’s never been a centimetre out, and they had a man check it in June. I’ll not have a word said about it.",
            "reactionPinId": "i06-p08",
            "reactionContextLabel": "INT · First reply 01"
          }
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d16-p10",
            "d16-p11",
            "d16-p12",
            "d16-p13",
            "d17-p02",
            "d17-p03",
            "d17-p04",
            "d17-p05",
            "d17-p06",
            "d17-p07",
            "d17-p08",
            "d17-p09",
            "d17-p10",
            "d17-p11",
            "d17-p12",
            "d17-p13",
            "d17-p14",
            "d17-p15",
            "d17-p16",
            "d17-p17",
            "d17-p18",
            "d17-p19",
            "d17-p20",
            "d17-p21",
            "d17-p22",
            "d17-p23",
            "d17-p24",
            "d17-p25",
            "d17-p26",
            "d17-p27",
            "d17-p28",
            "d17-p29",
            "d17-p30",
            "d17-p31",
            "d17-p32",
            "d17-p33",
            "d17-p34",
            "d17-p35",
            "d17-p36",
            "d17-p37",
            "d17-p38",
            "d17-p39",
            "d17-p40",
            "d17-p41",
            "d03-p08",
            "d02-p09"
          ],
          "reaction": "You’ll not find a gauge at the hut. I had a bracket drawn for one, in September. It was that or the wages.",
          "reactionPinId": "i06-p09",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d09-p10",
            "d09-p11",
            "d09-p12",
            "d09-p13",
            "d09-p02",
            "d09-p03",
            "d09-p04",
            "d09-p05",
            "d09-p06",
            "d09-p07",
            "d09-p08",
            "d09-p09",
            "d09-p14",
            "d09-p15",
            "d09-p16",
            "d09-p17",
            "d16-p46",
            "d16-p47",
            "d16-p48",
            "d16-p49",
            "d09-p62",
            "d09-p66",
            "d09-p70",
            "d09-p74"
          ],
          "reaction": "Three. On one day. But it’s twice a. Hang on.",
          "reactionPinId": "i06-p10",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d14-p26",
            "d14-p27",
            "d14-p28",
            "d14-p29",
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d14-p22",
            "d14-p23",
            "d14-p24",
            "d14-p25",
            "d12-p08",
            "d05-p06"
          ],
          "reaction": "It’s a good little battery for a telephone. I sized it for that. Then there was to be a lamp, and the seat was Lysander’s idea, so that it’d be nice.",
          "reactionPinId": "i06-p11",
          "reactionContextLabel": "INT · Reply 04",
          "early": {
            "questionId": "i06-q4",
            "reaction": "It’s a good little battery. The panel keeps it full, and it’s passed every test. I’ve the sheet somewhere, if the herring’s not on it.",
            "reactionPinId": "i06-p12",
            "reactionContextLabel": "INT · First reply 04"
          }
        },
        {
          "id": "i06-r5",
          "triggerPinIds": [
            "d14-p10",
            "d14-p11",
            "d14-p12",
            "d14-p13",
            "d20-p08",
            "d18-p07",
            "d19-p04"
          ],
          "reaction": "Sixteen, that one. It’s all I could get past the money.",
          "reactionPinId": "i06-p13",
          "reactionContextLabel": "INT · Reply 05",
          "early": {
            "questionId": "i06-q5",
            "reaction": "That sign’s never dropped a message yet. Look at the log. Delivered, delivered, delivered.",
            "reactionPinId": "i06-p14",
            "reactionContextLabel": "INT · First reply 05"
          }
        },
        {
          "id": "i06-r6",
          "triggerPinIds": [
            "d21-p18",
            "d21-p19",
            "d21-p20",
            "d21-p21",
            "d04-p30",
            "d04-p31",
            "d04-p32",
            "d04-p33",
            "d04-p58",
            "d04-p59",
            "d04-p60",
            "d04-p61",
            "d04-p02"
          ],
          "reaction": "It’s the best table there is. I only meant it for the trial. I did ask him to write to her.",
          "reactionPinId": "i06-p15",
          "reactionContextLabel": "INT · Reply 06"
        },
        {
          "id": "i06-r7",
          "triggerPinIds": [
            "d21-p38",
            "d21-p39",
            "d21-p40",
            "d21-p41",
            "d12-p05",
            "d12-p06"
          ],
          "reaction": "The form wouldn’t go without a postcode, and what’s the postcode of the sea? I was sat in the van in the rain. I never thought that anybody would read it back to anybody.",
          "reactionPinId": "i06-p16",
          "reactionContextLabel": "INT · Reply 07"
        },
        {
          "id": "i06-r8",
          "triggerPinIds": [
            "d10-p02",
            "d10-p03",
            "d10-p12"
          ],
          "reaction": "That’s him with his key. You ask him why. He’ll tell you if you ask him straight, and nobody does.",
          "reactionPinId": "i06-p17",
          "reactionContextLabel": "INT · Reply 08"
        },
        {
          "id": "i06-r9",
          "triggerPinIds": [
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45"
          ],
          "reaction": "That’s not equipment. That’s the hut. I sleep better knowing that hut’s there. Does Enoch know?",
          "reactionPinId": "i06-p18",
          "reactionContextLabel": "INT · Reply 09"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Lysander Lanyon",
      "role": "Founder",
      "organisation": "Hurdlestone Crossings Ltd",
      "location": "Unit 3, The Quay, Staithmouth",
      "look": { "skin": 2, "hair": "waves", "tone": "grey", "top": "blazer", "colour": "blue", "beard": "stubble", "lines": true },
      "slotCost": 2,
      "bio": "Fifty-four. Sold his boat last year and does not say why. Charming about concrete and vague about money.",
      "openingLine": "Come in, come in. Don’t mind her, she only looks like that. Do you know what you are standing on? C40, with a brushed finish.",
      "defaultPinReaction": "Ah. Now that I should have to look up. Shall I ask Olga?",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-03",
          "d05-p08",
          "d05-p09",
          "d05-p10",
          "doc-06"
        ],
        "reaction": "Ah. Now that one is mine. I should only spoil it by adding to it."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "Who owns the equipment?",
          "response": "It’s leased, everybody leases. A very decent firm in Rotterdam. They bought it from us and we rent it back, and in the meantime there are eleven people with a payslip.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "INT · Q1 Who owns the equipment?"
        },
        {
          "id": "i07-q2",
          "prompt": "How did the lease come about?",
          "response": "They wanted a list and a photograph of everything on it. Hedda’s boxes do not photograph. The hut does. The telephone was going to live in there, so I put down what it lived in. One has to describe the housing.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "INT · Q2 How did the lease come about?"
        },
        {
          "id": "i07-q3",
          "prompt": "What happened on the 7th?",
          "response": "An onshore wind. It heaps the water up. And then the level put the barrier down, which is the whole beauty of having two safeguards.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "INT · Q3 What happened on the 7th?"
        },
        {
          "id": "i07-q4",
          "prompt": "How is business?",
          "response": "Oh, we float. One is always about to be paid by somebody. Do sit down, that chair is quite sound.",
          "responsePinId": "i07-p04",
          "responseContextLabel": "INT · Q4 How is business?"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45",
            "d17-p01",
            "d06-p05",
            "d06-p14"
          ],
          "reaction": "I needed eighty thousand. We had forty. The man said, what else is there at the site, and I looked at the photograph. I never thought of anybody coming with a lorry. I was thinking about the thirtieth. It was paid this month, just.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "INT · Reply 01",
          "early": {
            "questionId": "i07-q1",
            "reaction": "It’s a financing matter. Do you know much about concrete? Most people don’t, and it’s a great pity.",
            "reactionPinId": "i07-p06",
            "reactionContextLabel": "INT · First reply 01"
          }
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d22-p04",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05",
            "d22-p06",
            "d22-p03"
          ],
          "reaction": "They built it themselves? I thought that it had simply always been there. One does, with sheds.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d21-p14",
            "d21-p15",
            "d21-p16",
            "d21-p17",
            "d15-p03",
            "d15-p06",
            "d15-p12",
            "d15-p02",
            "d15-p07",
            "d15-p09",
            "d15-p10",
            "d15-p11",
            "d15-p13",
            "d15-p14",
            "d15-p04",
            "d15-p05",
            "d15-p08"
          ],
          "reaction": "It is the same sea. I looked out of the window at one end, and I looked out of the window at the other.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d21-p18",
            "d21-p19",
            "d21-p20",
            "d21-p21",
            "d09-p01",
            "d06-p12",
            "d23-p18"
          ],
          "reaction": "We do have a partner. She doesn’t know it yet. I wrote to her in the spring, and she sent my letter back with the spelling put right.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "INT · Reply 04"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d13-p04",
            "d08-p04",
            "i02-p10",
            "d23-p02",
            "d05-p04"
          ],
          "reaction": "No wind to speak of? Then I don’t know. I had rather hoped that it was the wind.",
          "reactionPinId": "i07-p10",
          "reactionContextLabel": "INT · Reply 05"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d23-p14",
            "d23-p15",
            "d23-p16",
            "d23-p17"
          ],
          "reaction": "Ours is Crossings. They are Parking. We get their post, and once we got a man with a dented bonnet.",
          "reactionPinId": "i07-p11",
          "reactionContextLabel": "INT · Reply 06"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "A newspaper says that Hurdlestone must pay £22,000 for barriers that fell on cars."
      },
      {
        "id": "c-02",
        "text": "The answering centre says that the caller rang off at 23:31 on 7 November."
      },
      {
        "id": "c-03",
        "text": "The answering centre says that the Monday calls from the hut were no emergency."
      },
      {
        "id": "c-04",
        "text": "The barrier log says that something crossed the shut road on the evening of 17 November."
      },
      {
        "id": "c-05",
        "text": "The barrier log says that the clerk shut the road on the afternoon of 19 November."
      },
      {
        "id": "c-06",
        "text": "The supplier says that a barrier will not come down on a vehicle."
      },
      {
        "id": "c-07",
        "text": "The supplier says that a live level at the refuge hut shuts the road if the table is wrong."
      },
      {
        "id": "c-08",
        "text": "The supplier says that a visitor’s number is deleted seven days after the last crossing."
      },
      {
        "id": "c-09",
        "text": "The supplier says that its lease covers what it brought to the island and nothing else."
      },
      {
        "id": "c-10",
        "text": "The supplier says that its tide times come from an established tidal data partner."
      },
      {
        "id": "c-11",
        "text": "The supplier says that no line in the barrier log can be altered."
      },
      {
        "id": "c-12",
        "text": "The supplier says that one person can work a barrier by hand in four minutes."
      },
      {
        "id": "c-13",
        "text": "The supplier says that the barriers and signs shut the road for every tide."
      },
      {
        "id": "c-14",
        "text": "The supplier says that the hut telephone works for as long as anybody is kept there."
      },
      {
        "id": "c-15",
        "text": "The supplier says that the Trust can leave on 60 days’ notice at no charge."
      },
      {
        "id": "c-16",
        "text": "The supplier says that the wind brought the sea in early on 7 November."
      },
      {
        "id": "c-17",
        "text": "The supplier says that whatever the clerk types is shown in full at both ends."
      },
      {
        "id": "c-18",
        "text": "The supplier says that whoever answers the hut telephone can see where it is."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The barrier came down on a vehicle that was leaving the Hard."
      },
      {
        "id": "e-02",
        "text": "The barrier refused to come down on metal every time that it was tried."
      },
      {
        "id": "e-03",
        "text": "The call ended when the battery ran out, with hours of the tide still to come."
      },
      {
        "id": "e-04",
        "text": "The call ended when the caller put the receiver down."
      },
      {
        "id": "e-05",
        "text": "The call ended when the handler took another call."
      },
      {
        "id": "e-06",
        "text": "The clerk changed a line in the barrier log after the funeral."
      },
      {
        "id": "e-07",
        "text": "The clerk tried to change a line in the barrier log and was refused."
      },
      {
        "id": "e-08",
        "text": "The evening shutting of 7 November was in the table, and the driver set out too late."
      },
      {
        "id": "e-09",
        "text": "The evening shutting of 7 November was in the table, and the sea came before its time."
      },
      {
        "id": "e-10",
        "text": "The evening shutting of 7 November was missing from the table, and no other day is affected."
      },
      {
        "id": "e-11",
        "text": "The evening shutting of 7 November was missing from the table, and other days lose one in the same way."
      },
      {
        "id": "e-12",
        "text": "The hand crank raised a barrier in four minutes with the power off."
      },
      {
        "id": "e-13",
        "text": "The hand crank was too heavy for one person."
      },
      {
        "id": "e-14",
        "text": "The island sign showed the first part of the message and dropped the rest."
      },
      {
        "id": "e-15",
        "text": "The island sign showed the message of the day before."
      },
      {
        "id": "e-16",
        "text": "The island sign showed the whole message, and the coach driver misread it."
      },
      {
        "id": "e-17",
        "text": "The lease lists only things that the supplier fitted."
      },
      {
        "id": "e-18",
        "text": "The lease lists the hut that the islanders built."
      },
      {
        "id": "e-19",
        "text": "The lease lists the road itself, from one barrier to the other."
      },
      {
        "id": "e-20",
        "text": "The level shown comes from another place, where the tide is earlier."
      },
      {
        "id": "e-21",
        "text": "The level shown comes from another place, where the tide is later."
      },
      {
        "id": "e-22",
        "text": "The level shown comes from the hut, and it reads too low."
      },
      {
        "id": "e-23",
        "text": "The level shown comes from the hut, and it takes too long to arrive."
      },
      {
        "id": "e-24",
        "text": "The Monday calls were made by somebody who had no business in the hut."
      },
      {
        "id": "e-25",
        "text": "The Monday calls were made by the person appointed to test the telephone."
      },
      {
        "id": "e-26",
        "text": "The parking fine belongs to a different company with a similar name."
      },
      {
        "id": "e-27",
        "text": "The parking fine belongs to the supplier under an earlier name."
      },
      {
        "id": "e-28",
        "text": "The place on the handler’s screen was blank, and the handler guessed."
      },
      {
        "id": "e-29",
        "text": "The place on the handler’s screen was the refuge hut, and the boat went to the wrong one."
      },
      {
        "id": "e-30",
        "text": "The place on the handler’s screen was the supplier’s own address, and the boat was sent there."
      },
      {
        "id": "e-31",
        "text": "The road was shut without a tide by agreement, for a funeral."
      },
      {
        "id": "e-32",
        "text": "The road was shut without a tide by mistake, and the reason was typed afterwards."
      },
      {
        "id": "e-33",
        "text": "The tide times are copied from an islander’s own page, and she has agreed to keep it going."
      },
      {
        "id": "e-34",
        "text": "The tide times are copied from an islander’s own page, and she is about to stop keeping it."
      },
      {
        "id": "e-35",
        "text": "The tide times are worked out by the harbour office, and they are ten minutes wrong on Sundays."
      },
      {
        "id": "e-36",
        "text": "The tide times are worked out by the supplier, and they agree with an islander’s page."
      },
      {
        "id": "e-37",
        "text": "Visitors’ numbers were deleted after a week, as promised."
      },
      {
        "id": "e-38",
        "text": "Visitors’ numbers were still being sent texts after they had asked to stop."
      },
      {
        "id": "e-39",
        "text": "What crossed on 17 November was a boat, with water to spare."
      },
      {
        "id": "e-40",
        "text": "What crossed on 17 November was a car, and nobody reported it."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A barrier could come down on a car that is trying to get off."
      },
      {
        "id": "m-02",
        "text": "A mourner or an ambulance could be kept waiting on a dry road."
      },
      {
        "id": "m-03",
        "text": "A warning could reach people as its opposite."
      },
      {
        "id": "m-04",
        "text": "An honest record could be altered after an accident."
      },
      {
        "id": "m-05",
        "text": "Drivers could meet the sea on a road that they had been told was open."
      },
      {
        "id": "m-06",
        "text": "Ebbward could go into the new year with no times to work from."
      },
      {
        "id": "m-07",
        "text": "Emergency lines could be tied up by people with nothing the matter."
      },
      {
        "id": "m-08",
        "text": "Nobody could move the barriers in a power cut."
      },
      {
        "id": "m-09",
        "text": "Rescuers could search in the wrong place while the water rises."
      },
      {
        "id": "m-10",
        "text": "Somebody could be cut off from all help in the dark, with the tide still in."
      },
      {
        "id": "m-11",
        "text": "Telephone numbers of visitors could be kept for longer than they agreed to."
      },
      {
        "id": "m-12",
        "text": "The boats could strike a barrier in the dark."
      },
      {
        "id": "m-13",
        "text": "The island could be filmed going about its business."
      },
      {
        "id": "m-14",
        "text": "The island could face a claim on its only refuge if the supplier missed a payment."
      },
      {
        "id": "m-15",
        "text": "The second safeguard could act only after the road is already under water."
      },
      {
        "id": "m-16",
        "text": "The Trust could be charged for leaving."
      },
      {
        "id": "m-17",
        "text": "The Trust could be doing business with a company that has already hurt people."
      },
      {
        "id": "m-18",
        "text": "The warden could be blamed for shutting a road that was safe."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before Friday 15 December, a gauge is fixed to the north leg of the refuge hut, and its readings match the painted board at three high waters."
    },
    {
      "id": "k-02",
      "text": "Before Friday 15 December, the hut telephone is rung in the dark with the lamp and the seat on, and is still working after five hours."
    },
    {
      "id": "k-03",
      "text": "Before signature, Korhaven and Hurdlestone strike the hut off the Lease Schedule in writing, and the contract’s meaning of “Equipment” says so."
    },
    {
      "id": "k-04",
      "text": "Before the hut telephone is relied on, a stranger rings from it, says nothing about where they are, and the rescue boat is told the right place."
    },
    {
      "id": "k-05",
      "text": "Before the warden gives up his key, the table is rebuilt to hold every shutting that touches a day, and is proved against Miss Auldwin’s page for the nights of 4 to 7 December."
    },
    {
      "id": "k-06",
      "text": "Every barrier is tested each month with a loaded vehicle, by an independent engineer, to show that it will not come down on a car."
    },
    {
      "id": "k-07",
      "text": "Hurdlestone supplies accurate and reliable tide data at all times."
    },
    {
      "id": "k-08",
      "text": "The live level is read twice a minute in place of once, starting on the day of signature."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-01",
    "email": {
      "subject": "Miss Auldwin will be away from Thursday",
      "body": [
        "A diary note. Miss Auldwin crosses on Thursday by the morning road and will be on the mainland until next week. It has been arranged for some time.",
        "She can still be booked until the end of Wednesday. If you had not planned to see her, nothing changes. She would like it known that she prefers to be asked one question at a time."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
