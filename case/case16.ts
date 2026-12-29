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
