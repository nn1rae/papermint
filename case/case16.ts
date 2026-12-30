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
