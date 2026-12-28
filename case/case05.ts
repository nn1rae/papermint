import type { CaseDefinition } from '../src/engine/types';

export const CASE_05: CaseDefinition = {
  "id": "skarrow-nightfold-2026",
  "title": "The Clock in Magazine C",
  "clientOrganisation": "Skarrow Museums Trust",
  "clientSector": "Museum and reserve collection",
  "supplierName": "Gloamwright Systems Ltd",
  "proposedService": "Nightfold: two autonomous patrol robots, room sensors and a remote monitoring room, to replace the night watch at the Skarrow Ness store",
  "dataHeldSummary": "741 stored objects and two loans, 14 days of video, door and room records, and the duty tags of two night guards",
  "contractValueSummary": "£84,000 a year for three years (£252,000)",
  "decisionDeadlineSummary": "Tuesday 1 December 2026, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "At the end of a tidal causeway, in a depot built for sea mines, a museum keeps the things it cannot show. Two people sit up with them. A supplier would like to send the people home and leave the robots on. The trial went well, by its own account. Then a clock that had stood still since 1974 was heard ticking behind a locked steel door.",
  "managerName": "Rosalind Umfrett",
  "managerRole": "Head of Collections Care",
  "schedule": {
    "days": [
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY",
      "MONDAY",
      "TUESDAY"
    ],
    "slotsPerDay": 3,
    "slotLabels": [
      "09:30 MORNING",
      "13:00 AFTERNOON",
      "16:00 DUSK"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Skarrow Ness",
      "kindLabel": "RESERVE STORE · NORTH SEA COAST",
      "city": "Skarrow, Northumberland",
      "summary": "Three brick magazines, one corridor and a mess room, 1.1 km out along a tidal causeway.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Harbour Street",
      "kindLabel": "CLIENT OFFICES · MAINLAND",
      "city": "Skarrow, Northumberland",
      "summary": "Museum, workshop and offices. The roof leaks.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "The Remote Room",
      "kindLabel": "SUPPLIER · SWINDON",
      "city": "Swindon, Wiltshire",
      "summary": "Two desks, one wall of screens and a vending machine.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-04",
      "name": "Causeway Barrier",
      "kindLabel": "KEYHOLDER POINT · MAINLAND",
      "city": "Skarrow, Northumberland",
      "summary": "A red and white pole, a tide table in a frame and nowhere to sit.",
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
    "doc-10"
  ],
  "documents": [
    {
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Review Instruction: Night Watch at Skarrow Ness",
      "subtitle": "What I need from you by Tuesday",
      "categoryLabel": "INTERNAL MEMO",
      "date": "25 Nov 2026",
      "author": "Rosalind Umfrett",
      "fromRole": "Rosalind Umfrett, Head of Collections Care",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "text": "Gloamwright Systems Ltd, Swindon",
            "contextLabel": "Memo · Supplier"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "text": "Nightfold: two patrol robots, room sensors and a remote monitoring room, in place of the night watch",
            "contextLabel": "Memo · Service"
          }
        },
        {
          "label": "Trial",
          "valuePin": {
            "pinId": "d01-p03",
            "text": "42 nights, from the evening of Monday 5 October to the evening of Sunday 15 November 2026. Both night guards stayed on duty throughout.",
            "contextLabel": "Memo · Trial dates"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "text": "Loans Committee, Tuesday 1 December 2026, 17:00",
            "contextLabel": "Memo · Decision date"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "text": "Skarrow Ness is a naval mine depot of 1938 at the end of a tidal causeway. We keep in it everything we own and cannot show. It has thick walls, one road and no neighbours, and for eleven years two people have sat up with it at night: Dilys Garrowby and Tobiah Wrenshaw. The proposal is that from 1 February 2027 nobody does.",
          "contextLabel": "Memo · First paragraph"
        },
        {
          "pinId": "d01-p06",
          "text": "The trial papers are good and the Director of Operations likes them. The union does not. The lender of the Marrable clock has begun writing in fountain pen.",
          "contextLabel": "Memo · Second paragraph"
        },
        {
          "pinId": "d01-p07",
          "text": "You will hear about the clock whether you ask or not. On the morning of 6 November a regulator clock that had been standing still in Magazine C was found going. The room had been locked all night. Two people have since told me who did it, and they named different people. I would like an answer that does not need a ghost or a dismissal.",
          "contextLabel": "Memo · Third paragraph"
        },
        {
          "pinId": "d01-p08",
          "text": "The committee has one proposal in front of it: robots in, guards out, three years. It can say yes, or no, or yes with conditions. It has no power to approve a different contract or a different sum, and the supplier’s price holds only if both guard posts end. Read the supplier’s answers against what the place itself recorded. Tell me what is wrong, and tell me just as clearly what only looks wrong.",
          "contextLabel": "Memo · Fourth paragraph"
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Assurance Questionnaire: Nightfold",
      "subtitle": "Completed by Gloamwright Systems Ltd after the trial",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "19 Nov 2026",
      "author": "Caspian Hollowgate",
      "respondentOrg": "Gloamwright Systems Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "text": "I have read these answers and they are true to the best of my knowledge. Caspian Hollowgate, Founder and Chief Executive, 19 November 2026.",
        "contextLabel": "SAQ · Declaration"
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "ROB-01",
          "domain": "Robots and objects",
          "questionPin": {
            "pinId": "d02-p02",
            "text": "Has a robot touched any object, case or shelf during the trial?",
            "contextLabel": "SAQ · ROB-01 question"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "text": "No. In 42 nights neither robot touched an object, a case or a shelf. The contact count is zero.",
            "contextLabel": "SAQ · ROB-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "text": "NF-1 patrols the corridor and Magazines A and B. NF-2 stays inside Magazine C, so that the door can remain sealed.",
            "contextLabel": "SAQ · ROB-01 notes"
          }
        },
        {
          "rowId": "r-02",
          "refCode": "ROB-02",
          "domain": "Robots and objects",
          "questionPin": {
            "pinId": "d02-p05",
            "text": "How would we know if an object went missing overnight?",
            "contextLabel": "SAQ · ROB-02 question"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "text": "Each patrol confirms that every object is in its place. A missing object raises an alert before the patrol ends.",
            "contextLabel": "SAQ · ROB-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "text": "Magazine C only for now. A and B would follow in the spring.",
            "contextLabel": "SAQ · ROB-02 notes"
          }
        },
        {
          "rowId": "r-03",
          "refCode": "ROB-03",
          "domain": "Robots and people",
          "questionPin": {
            "pinId": "d02-p08",
            "text": "What does a robot do when it sees a person?",
            "contextLabel": "SAQ · ROB-03 question"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "text": "It stops and raises an alert, even if the person is standing still. Anything shaped like a person will do it until somebody marks the thing on the map.",
            "contextLabel": "SAQ · ROB-03 response"
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "text": "We would sooner have the extra alerts than miss one.",
            "contextLabel": "SAQ · ROB-03 notes"
          }
        },
        {
          "rowId": "r-04",
          "refCode": "ROB-04",
          "domain": "Remote control",
          "questionPin": {
            "pinId": "d02-p11",
            "text": "Can your staff drive a robot from Swindon?",
            "contextLabel": "SAQ · ROB-04 question"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "text": "Only after a member of museum staff on site reads out a release code. Without the code the system refuses.",
            "contextLabel": "SAQ · ROB-04 response"
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "text": "A new code for every session.",
            "contextLabel": "SAQ · ROB-04 notes"
          }
        },
        {
          "rowId": "r-05",
          "refCode": "ENV-01",
          "domain": "Room conditions",
          "questionPin": {
            "pinId": "d02-p14",
            "text": "How do we know that the humidity on the screen is right?",
            "contextLabel": "SAQ · ENV-01 question"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "text": "Readings are live. If a sensor goes quiet the screen shows a gap, and the remote room gets an alert within five minutes.",
            "contextLabel": "SAQ · ENV-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "text": "Sensors report every five minutes. Alert limits are 45% and 60% relative humidity.",
            "contextLabel": "SAQ · ENV-01 notes"
          }
        },
        {
          "rowId": "r-06",
          "refCode": "OPS-01",
          "domain": "Remote room",
          "questionPin": {
            "pinId": "d02-p17",
            "text": "Who is watching at three in the morning?",
            "contextLabel": "SAQ · OPS-01 question"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "text": "Two trained operators are at their desks in Swindon at every hour of every day. No operator watches more than eight sites.",
            "contextLabel": "SAQ · OPS-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "text": "Both desks are in one room, so they can speak to each other.",
            "contextLabel": "SAQ · OPS-01 notes"
          }
        },
        {
          "rowId": "r-07",
          "refCode": "OPS-02",
          "domain": "Alerts",
          "questionPin": {
            "pinId": "d02-p20",
            "text": "Who dealt with the alerts during the trial?",
            "contextLabel": "SAQ · OPS-02 question"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "text": "Our remote team closed every one of the 61 alerts. No museum employee was asked to act on an alert.",
            "contextLabel": "SAQ · OPS-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "text": "See the trial report.",
            "contextLabel": "SAQ · OPS-02 notes"
          }
        },
        {
          "rowId": "r-08",
          "refCode": "OPS-03",
          "domain": "Attendance",
          "questionPin": {
            "pinId": "d02-p23",
            "text": "If someone has to come in person, who comes, and how fast?",
            "contextLabel": "SAQ · OPS-03 question"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "text": "Breckmoor Response Ltd holds the keys. A keyholder reaches the site within 45 minutes at any hour. The average in the trial was 35 minutes.",
            "contextLabel": "SAQ · OPS-03 response"
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "text": "Three call-outs in the trial, all inside the target.",
            "contextLabel": "SAQ · OPS-03 notes"
          }
        },
        {
          "rowId": "r-09",
          "refCode": "DOR-01",
          "domain": "Doors",
          "questionPin": {
            "pinId": "d02-p26",
            "text": "What do you do with our doors?",
            "contextLabel": "SAQ · DOR-01 question"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "text": "We read the door record and cannot change it. Doors stay locked if the power or our link fails.",
            "contextLabel": "SAQ · DOR-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "text": "The door system is yours. We add nothing to it.",
            "contextLabel": "SAQ · DOR-01 notes"
          }
        },
        {
          "rowId": "r-10",
          "refCode": "PRV-01",
          "domain": "Staff privacy",
          "questionPin": {
            "pinId": "d02-p29",
            "text": "What do the robots record about the people who work here?",
            "contextLabel": "SAQ · PRV-01 question"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "text": "Shapes and heat, for safety. Nightfold produces no record about any member of staff. Microphones are fitted and switched off.",
            "contextLabel": "SAQ · PRV-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "text": "Guards wear a duty tag so that a robot slows down near them.",
            "contextLabel": "SAQ · PRV-01 notes"
          }
        },
        {
          "rowId": "r-11",
          "refCode": "PRV-02",
          "domain": "Video",
          "questionPin": {
            "pinId": "d02-p32",
            "text": "How long is video kept?",
            "contextLabel": "SAQ · PRV-02 question"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "text": "Fourteen days, on a recorder in your own mess room. After that it is written over.",
            "contextLabel": "SAQ · PRV-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "text": "Swindon can view it and cannot copy it.",
            "contextLabel": "SAQ · PRV-02 notes"
          }
        },
        {
          "rowId": "r-12",
          "refCode": "ASR-01",
          "domain": "Evaluation",
          "questionPin": {
            "pinId": "d02-p35",
            "text": "Has anyone other than you judged the trial?",
            "contextLabel": "SAQ · ASR-01 question"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "text": "Yes. Larkholt Assurance Ltd evaluated it. Larkholt is independent and has no interest in the sale.",
            "contextLabel": "SAQ · ASR-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "text": "Statement enclosed.",
            "contextLabel": "SAQ · ASR-01 notes"
          }
        },
        {
          "rowId": "r-13",
          "refCode": "LON-01",
          "domain": "Loans",
          "questionPin": {
            "pinId": "d02-p38",
            "text": "Does the service satisfy the conditions of our lenders?",
            "contextLabel": "SAQ · LON-01 question"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "text": "Yes. Nightfold meets the conditions that lenders usually set for objects in store, including a continuous presence on site.",
            "contextLabel": "SAQ · LON-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "text": "We have not been sent your loan agreements. We would be glad to talk to a lender directly.",
            "contextLabel": "SAQ · LON-01 notes"
          }
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-03",
      "code": "EVAL-03",
      "title": "Statement of Evaluation: Nightfold at Skarrow Ness",
      "subtitle": "Issued to Gloamwright Systems Ltd for use with customers",
      "categoryLabel": "EVALUATION STATEMENT",
      "date": "18 Nov 2026",
      "author": "Dr Hester Vandling",
      "issuerName": "Larkholt Assurance Ltd",
      "standardTitle": "Statement of Evaluation: Autonomous Night Patrol",
      "certificateNumberPin": {
        "pinId": "d03-p01",
        "text": "Statement LA-EV-0622",
        "contextLabel": "Evaluation · Reference"
      },
      "registeredEntityPin": {
        "pinId": "d03-p02",
        "text": "Nightfold trial installation, operated by Gloamwright Systems Ltd for Skarrow Museums Trust",
        "contextLabel": "Evaluation · Subject"
      },
      "scopeStatementPin": {
        "pinId": "d03-p03",
        "text": "Two patrol robots, 14 room sensors and the remote monitoring room. Method: review of the supplier’s trial figures, a visit to Swindon, and two nights on site.",
        "contextLabel": "Evaluation · Scope"
      },
      "coveredLocationsPin": {
        "pinId": "d03-p04",
        "text": "Nights of 20 and 21 October 2026 at Skarrow Ness",
        "contextLabel": "Evaluation · Nights attended"
      },
      "validityDatesPin": {
        "pinId": "d03-p05",
        "text": "Result: SUITABLE to replace a resident night watch. Issued 18 November 2026.",
        "contextLabel": "Evaluation · Result"
      },
      "accreditationNotePin": {
        "pinId": "d03-p06",
        "text": "Larkholt Assurance is an independent evaluator. We were paid a fixed fee and have no interest in whether the service is bought.",
        "contextLabel": "Evaluation · Interest statement"
      },
      "signatory": "Dr Hester Vandling, Managing Director, Larkholt Assurance Ltd"
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "TRIAL-04",
      "title": "Forty-Two Nights: The Nightfold Trial Report",
      "subtitle": "Skarrow Ness, 5 October to 15 November 2026",
      "categoryLabel": "TRIAL REPORT",
      "date": "17 Nov 2026",
      "author": "Noel Pettifold",
      "meetingLocation": "Remote room, Swindon",
      "attendeesPin": {
        "pinId": "d04-p01",
        "text": "Caspian Hollowgate, Yusra Qadirani and Noel Pettifold, with thanks to the operators and to Skarrow’s own night staff for the biscuits.",
        "contextLabel": "Trial report · Contributors"
      },
      "agendaItems": [
        {
          "heading": "The nights in numbers",
          "entries": [
            {
              "pinId": "d04-p02",
              "text": "504 patrols planned, 497 finished. Four of the seven that stopped early did so because of a dropped glove.",
              "contextLabel": "Trial report · Patrols"
            },
            {
              "pinId": "d04-p03",
              "text": "Robot contacts with objects, cases or shelving: 0.",
              "contextLabel": "Trial report · Contacts"
            },
            {
              "pinId": "d04-p04",
              "text": "Magazine C, objects confirmed in place: 312 of 312, on each of the 42 nights.",
              "contextLabel": "Trial report · Object presence"
            }
          ]
        },
        {
          "heading": "Alerts and attendance",
          "entries": [
            {
              "pinId": "d04-p05",
              "text": "61 alerts raised. 61 closed by the remote team in Swindon. No call on museum staff.",
              "contextLabel": "Trial report · Alerts"
            },
            {
              "pinId": "d04-p06",
              "text": "Three keyholder call-outs, one of them just after three in the morning. Attendance in 31, 36 and 38 minutes.",
              "contextLabel": "Trial report · Call-outs"
            },
            {
              "pinId": "d04-p07",
              "text": "Several alerts in the week of 26 October were for a person standing still in Magazine B. All were closed the same night.",
              "contextLabel": "Trial report · Still figure"
            }
          ]
        },
        {
          "heading": "Rooms",
          "entries": [
            {
              "pinId": "d04-p08",
              "text": "Magazine C stayed between 49.8% and 53.0% on the Nightfold screen between ten at night and seven in the morning, on every night of the trial.",
              "contextLabel": "Trial report · Humidity"
            },
            {
              "pinId": "d04-p09",
              "text": "NF-1 noted knocking at floor level in the main corridor on many nights. We have no view on it. The building is old.",
              "contextLabel": "Trial report · Noises"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-p10",
          "text": "Noel to agree a removal date for the spare camping bed in the mess room, which NF-1 dislikes.",
          "contextLabel": "Trial report · Next step"
        },
        {
          "pinId": "d04-p11",
          "text": "Caspian to send the contract. Start date 1 February 2027.",
          "contextLabel": "Trial report · Second step"
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-05",
      "code": "PLAN-05",
      "title": "Skarrow Ness Site Plan",
      "subtitle": "Rooms, doors and Nightfold equipment",
      "categoryLabel": "SITE PLAN",
      "date": "01 Oct 2026",
      "author": "Colm Ashgrave, Estates",
      "revisionPin": {
        "pinId": "d05-p01",
        "text": "Skarrow Ness, ground level, drawing SN-07. Redrawn 1 October 2026 to add Nightfold equipment. Doors carry the numbers used in the door record.",
        "contextLabel": "Site plan · Title block"
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 686,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d05-p02",
          "contextLabel": "Site plan · Zone MAINLAND",
          "label": "MAINLAND",
          "sublabel": "Everything ashore",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 646
        },
        {
          "id": "z-b",
          "pinId": "d05-p03",
          "contextLabel": "Site plan · Zone DEPOT",
          "label": "DEPOT",
          "sublabel": "Yard, corridor and rooms",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 646
        },
        {
          "id": "z-c",
          "pinId": "d05-p04",
          "contextLabel": "Site plan · Zone MAGAZINES",
          "label": "MAGAZINES",
          "sublabel": "Brick vaults, 1938",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 646
        }
      ],
      "nodes": [
        {
          "id": "n-bar",
          "pinId": "d05-p05",
          "contextLabel": "Site plan · Box Causeway barrier",
          "label": "Causeway barrier",
          "sublabel": "Keyholder point SN1",
          "nodeType": "external",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-swi",
          "pinId": "d05-p06",
          "contextLabel": "Site plan · Box Remote room, Swindon",
          "label": "Remote room, Swindon",
          "sublabel": "198.51.100.24",
          "nodeType": "ops",
          "x": 30,
          "y": 492,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-har",
          "pinId": "d05-p07",
          "contextLabel": "Site plan · Box Harbour St workshop",
          "label": "Harbour St workshop",
          "sublabel": "Trust conservation",
          "nodeType": "client",
          "x": 30,
          "y": 576,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-yar",
          "pinId": "d05-p08",
          "contextLabel": "Site plan · Box Yard door D1",
          "label": "Yard door D1",
          "sublabel": "Keyholder point SN2",
          "nodeType": "edge",
          "x": 376,
          "y": 72,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d05-p09",
          "contextLabel": "Site plan · Box Corridor, near end",
          "label": "Corridor, near end",
          "sublabel": "NF-1 dock, gateway G1",
          "nodeType": "compute",
          "x": 376,
          "y": 156,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d05-p10",
          "contextLabel": "Site plan · Box Corridor, middle",
          "label": "Corridor, middle",
          "sublabel": "Extinguishers",
          "nodeType": "compute",
          "x": 376,
          "y": 240,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-c3",
          "pinId": "d05-p11",
          "contextLabel": "Site plan · Box Corridor, far end",
          "label": "Corridor, far end",
          "sublabel": "Guards’ round point",
          "nodeType": "compute",
          "x": 376,
          "y": 324,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-hat",
          "pinId": "d05-p12",
          "contextLabel": "Site plan · Box Corridor floor",
          "label": "Corridor floor",
          "sublabel": "Steel plate",
          "nodeType": "edge",
          "x": 376,
          "y": 408,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-mes",
          "pinId": "d05-p13",
          "contextLabel": "Site plan · Box Mess room",
          "label": "Mess room",
          "sublabel": "Recorder, gateway G3",
          "nodeType": "ops",
          "x": 376,
          "y": 492,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-lab",
          "pinId": "d05-p14",
          "contextLabel": "Site plan · Box Conservation lab",
          "label": "Conservation lab",
          "sublabel": "Door D6, gateway G2",
          "nodeType": "client",
          "x": 376,
          "y": 576,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-a",
          "pinId": "d05-p15",
          "contextLabel": "Site plan · Box Magazine A",
          "label": "Magazine A",
          "sublabel": "Paintings, paper",
          "nodeType": "data",
          "x": 742,
          "y": 156,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-b",
          "pinId": "d05-p16",
          "contextLabel": "Site plan · Box Magazine B",
          "label": "Magazine B",
          "sublabel": "Costume, display kit",
          "nodeType": "data",
          "x": 742,
          "y": 240,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-c",
          "pinId": "d05-p17",
          "contextLabel": "Site plan · Box Magazine C",
          "label": "Magazine C",
          "sublabel": "NF-2 dock, 15 bays",
          "nodeType": "data",
          "x": 742,
          "y": 324,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-s",
          "pinId": "d05-p18",
          "contextLabel": "Site plan · Box Drain sump",
          "label": "Drain sump",
          "sublabel": "Outfall to the sea",
          "nodeType": "edge",
          "x": 742,
          "y": 408,
          "width": 208,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d05-p19",
          "contextLabel": "Site plan · Link Causeway",
          "fromNodeId": "n-bar",
          "toNodeId": "n-yar",
          "label": "Causeway",
          "protocol": "1.1 km, tidal"
        },
        {
          "id": "e-02",
          "pinId": "d05-p20",
          "contextLabel": "Site plan · Link Data link",
          "fromNodeId": "n-swi",
          "toNodeId": "n-mes",
          "label": "Data link",
          "protocol": "4G radio"
        },
        {
          "id": "e-03",
          "pinId": "d05-p21",
          "contextLabel": "Site plan · Link Door D2",
          "fromNodeId": "n-c1",
          "toNodeId": "n-a",
          "label": "Door D2",
          "protocol": "Held open"
        },
        {
          "id": "e-04",
          "pinId": "d05-p22",
          "contextLabel": "Site plan · Link Door D3",
          "fromNodeId": "n-c2",
          "toNodeId": "n-b",
          "label": "Door D3",
          "protocol": "Held open"
        },
        {
          "id": "e-05",
          "pinId": "d05-p23",
          "contextLabel": "Site plan · Link Door D4",
          "fromNodeId": "n-c3",
          "toNodeId": "n-c",
          "label": "Door D4",
          "protocol": "Steel, sealed"
        },
        {
          "id": "e-06",
          "pinId": "d05-p24",
          "contextLabel": "Site plan · Link Hatch D5",
          "fromNodeId": "n-hat",
          "toNodeId": "n-s",
          "label": "Hatch D5",
          "protocol": "Bolted, alarmed"
        }
      ],
      "notes": [
        {
          "pinId": "d05-p25",
          "text": "Note 1: Magazine C has one door, D4. No windows. The two air pipes are 90 mm across and have mesh over them.",
          "contextLabel": "Site plan · Note one"
        },
        {
          "pinId": "d05-p26",
          "text": "Note 2: D2 and D3 are held back on magnets at night so that NF-1 can pass. The fire panel drops them shut.",
          "contextLabel": "Site plan · Note two"
        },
        {
          "pinId": "d05-p27",
          "text": "Note 3: The causeway is the only way on or off by vehicle. See the harbour office table for when it is covered.",
          "contextLabel": "Site plan · Note three"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-06",
      "code": "MOVE-06",
      "title": "Object Movement Ledger, October and November 2026",
      "subtitle": "Skarrow Ness, all magazines",
      "categoryLabel": "MOVEMENT LEDGER",
      "date": "16 Nov 2026",
      "author": "Lucian Ebbersley",
      "headerNotePin": {
        "pinId": "d06-p01",
        "text": "One row for each move, written up the same day. Count at the stocktake on Friday 2 October 2026: Magazine A 188 objects, Magazine B 241, Magazine C 312.",
        "contextLabel": "Movement ledger · Heading"
      },
      "columns": [
        "Date",
        "Object",
        "From",
        "To",
        "Moved by",
        "Notes"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d06-p02",
              "text": "8 October",
              "contextLabel": "Movement ledger · line one, date"
            },
            {
              "pinId": "d06-p03",
              "text": "2003.118 Ship’s bell, brass",
              "contextLabel": "Movement ledger · line one, object"
            },
            {
              "pinId": "d06-p04",
              "text": "C-02",
              "contextLabel": "Movement ledger · line one, from"
            },
            {
              "pinId": "d06-p05",
              "text": "Conservation lab",
              "contextLabel": "Movement ledger · line one, to"
            },
            {
              "pinId": "d06-p06",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line one, moved by"
            },
            {
              "pinId": "d06-p07",
              "text": "For cleaning",
              "contextLabel": "Movement ledger · line one, notes"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d06-p08",
              "text": "14 October",
              "contextLabel": "Movement ledger · line two, date"
            },
            {
              "pinId": "d06-p09",
              "text": "2003.118 Ship’s bell, brass",
              "contextLabel": "Movement ledger · line two, object"
            },
            {
              "pinId": "d06-p10",
              "text": "Conservation lab",
              "contextLabel": "Movement ledger · line two, from"
            },
            {
              "pinId": "d06-p11",
              "text": "C-02",
              "contextLabel": "Movement ledger · line two, to"
            },
            {
              "pinId": "d06-p12",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line two, moved by"
            },
            {
              "pinId": "d06-p13",
              "text": "Cleaned. Do not ring",
              "contextLabel": "Movement ledger · line two, notes"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d06-p14",
              "text": "22 October",
              "contextLabel": "Movement ledger · line three, date"
            },
            {
              "pinId": "d06-p15",
              "text": "L2026.7 Regulator clock, Marrable of Whitby, about 1790",
              "contextLabel": "Movement ledger · line three, object"
            },
            {
              "pinId": "d06-p16",
              "text": "Stroudmoor Trust, on loan",
              "contextLabel": "Movement ledger · line three, from"
            },
            {
              "pinId": "d06-p17",
              "text": "C-14",
              "contextLabel": "Movement ledger · line three, to"
            },
            {
              "pinId": "d06-p18",
              "text": "L. Ebbersley, I. Tarrantine",
              "contextLabel": "Movement ledger · line three, moved by"
            },
            {
              "pinId": "d06-p19",
              "text": "Stands on its own plinth. For the spring exhibition",
              "contextLabel": "Movement ledger · line three, notes"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d06-p20",
              "text": "22 October",
              "contextLabel": "Movement ledger · line four, date"
            },
            {
              "pinId": "d06-p21",
              "text": "L2026.8 Stick barometer, same maker",
              "contextLabel": "Movement ledger · line four, object"
            },
            {
              "pinId": "d06-p22",
              "text": "Stroudmoor Trust, on loan",
              "contextLabel": "Movement ledger · line four, from"
            },
            {
              "pinId": "d06-p23",
              "text": "C-15",
              "contextLabel": "Movement ledger · line four, to"
            },
            {
              "pinId": "d06-p24",
              "text": "L. Ebbersley, I. Tarrantine",
              "contextLabel": "Movement ledger · line four, moved by"
            },
            {
              "pinId": "d06-p25",
              "text": "Travels with the clock",
              "contextLabel": "Movement ledger · line four, notes"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d06-p26",
              "text": "28 October",
              "contextLabel": "Movement ledger · line five, date"
            },
            {
              "pinId": "d06-p27",
              "text": "X.44 Display figure, felt over wire, 1.78 m",
              "contextLabel": "Movement ledger · line five, object"
            },
            {
              "pinId": "d06-p28",
              "text": "Harbour Street store",
              "contextLabel": "Movement ledger · line five, from"
            },
            {
              "pinId": "d06-p29",
              "text": "B-06",
              "contextLabel": "Movement ledger · line five, to"
            },
            {
              "pinId": "d06-p30",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line five, moved by"
            },
            {
              "pinId": "d06-p31",
              "text": "Wears the 1911 coastguard coat for the spring exhibition",
              "contextLabel": "Movement ledger · line five, notes"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d06-p32",
              "text": "2 November",
              "contextLabel": "Movement ledger · line six, date"
            },
            {
              "pinId": "d06-p33",
              "text": "1987.41 Diving helmet, copper",
              "contextLabel": "Movement ledger · line six, object"
            },
            {
              "pinId": "d06-p34",
              "text": "C-07",
              "contextLabel": "Movement ledger · line six, from"
            },
            {
              "pinId": "d06-p35",
              "text": "Harbour Street workshop",
              "contextLabel": "Movement ledger · line six, to"
            },
            {
              "pinId": "d06-p36",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line six, moved by"
            },
            {
              "pinId": "d06-p37",
              "text": "Solder repair. Went in my car, strapped in",
              "contextLabel": "Movement ledger · line six, notes"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d06-p38",
              "text": "3 November",
              "contextLabel": "Movement ledger · line seven, date"
            },
            {
              "pinId": "d06-p39",
              "text": "X.44 Display figure, felt over wire, 1.78 m",
              "contextLabel": "Movement ledger · line seven, object"
            },
            {
              "pinId": "d06-p40",
              "text": "B-06",
              "contextLabel": "Movement ledger · line seven, from"
            },
            {
              "pinId": "d06-p41",
              "text": "B-01",
              "contextLabel": "Movement ledger · line seven, to"
            },
            {
              "pinId": "d06-p42",
              "text": "D. Garrowby",
              "contextLabel": "Movement ledger · line seven, moved by"
            },
            {
              "pinId": "d06-p43",
              "text": "Now under a dust sheet, by popular request",
              "contextLabel": "Movement ledger · line seven, notes"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d06-p44",
              "text": "9 November",
              "contextLabel": "Movement ledger · line eight, date"
            },
            {
              "pinId": "d06-p45",
              "text": "1987.41 Diving helmet, copper",
              "contextLabel": "Movement ledger · line eight, object"
            },
            {
              "pinId": "d06-p46",
              "text": "Harbour Street workshop",
              "contextLabel": "Movement ledger · line eight, from"
            },
            {
              "pinId": "d06-p47",
              "text": "C-07",
              "contextLabel": "Movement ledger · line eight, to"
            },
            {
              "pinId": "d06-p48",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line eight, moved by"
            },
            {
              "pinId": "d06-p49",
              "text": "Repaired",
              "contextLabel": "Movement ledger · line eight, notes"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d06-p50",
              "text": "12 November",
              "contextLabel": "Movement ledger · line nine, date"
            },
            {
              "pinId": "d06-p51",
              "text": "1974.9 Sampler, wool on linen",
              "contextLabel": "Movement ledger · line nine, object"
            },
            {
              "pinId": "d06-p52",
              "text": "B-11",
              "contextLabel": "Movement ledger · line nine, from"
            },
            {
              "pinId": "d06-p53",
              "text": "B-12",
              "contextLabel": "Movement ledger · line nine, to"
            },
            {
              "pinId": "d06-p54",
              "text": "I. Tarrantine",
              "contextLabel": "Movement ledger · line nine, moved by"
            },
            {
              "pinId": "d06-p55",
              "text": "Away from the wall",
              "contextLabel": "Movement ledger · line nine, notes"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-07",
      "code": "MAIL-07",
      "title": "Letter from the Museum Wardens’ Union",
      "subtitle": "And one reply",
      "categoryLabel": "EMAIL THREAD",
      "date": "23 Nov 2026",
      "author": "Una Braithwell",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Una Braithwell",
          "to": "Rosalind Umfrett",
          "cc": "Dilys Garrowby; Tobiah Wrenshaw",
          "sentAt": "20 November 2026, 11:15",
          "subject": "Our two members at Skarrow Ness",
          "headerPin": {
            "pinId": "d07-p01",
            "text": "From: Una Braithwell. To: Rosalind Umfrett. Cc: Dilys Garrowby; Tobiah Wrenshaw. 20 November 2026, 11:15. Subject: Our two members at Skarrow Ness",
            "contextLabel": "Union mail · 20 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "text": "I write for Dilys Garrowby and Tobiah Wrenshaw, who between them have given you twenty-two years of nights. Mr Astbourne has let it be known that he thinks Dilys set that clock going to make the machines look foolish. She is sixty-three. She was on the other side of a steel door. If he has a theory of how, I should enjoy hearing it.",
              "contextLabel": "Union mail · 20 Nov on the clock"
            },
            {
              "pinId": "d07-p03",
              "text": "On 16 November the same Mr Astbourne told Tobiah that he “sits for a long time after two o’clock”. Tobiah works alone. Nobody was there. How does Mr Astbourne know when my member sits down?",
              "contextLabel": "Union mail · 20 Nov on sitting down"
            },
            {
              "pinId": "d07-p04",
              "text": "There is also the knocking. Both members have reported it for weeks. If somebody is getting into those drains, two people have been alone with him and nobody has gone to look.",
              "contextLabel": "Union mail · 20 Nov on the noises"
            },
            {
              "pinId": "d07-p05",
              "text": "My members tell me they have been unusually busy for people who are not needed. I shall also want to talk about TUPE, which nobody at the museum has mentioned.",
              "contextLabel": "Union mail · 20 Nov on the job"
            }
          ],
          "signature": "Una Braithwell, Regional Officer, Museum Wardens’ Union"
        },
        {
          "messageId": "m-02",
          "from": "Rosalind Umfrett",
          "to": "Una Braithwell",
          "sentAt": "23 November 2026, 09:02",
          "subject": "Re: Our two members at Skarrow Ness",
          "headerPin": {
            "pinId": "d07-p06",
            "text": "From: Rosalind Umfrett. To: Una Braithwell. 23 November 2026, 09:02. Subject: Re: Our two members at Skarrow Ness",
            "contextLabel": "Union mail · 23 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p07",
              "text": "Thank you for this. No one is accused of anything. I have asked for a review and the reviewer starts on Wednesday. I do not know the answer to your second point and I should like to.",
              "contextLabel": "Union mail · 23 Nov reply"
            }
          ],
          "signature": "Rosalind Umfrett"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-08",
      "code": "TIDE-08",
      "title": "Skarrow Causeway: High Water and Safe Crossing",
      "subtitle": "Extract, 20 to 28 October and 5 to 12 November 2026",
      "categoryLabel": "TIDE TABLE",
      "date": "01 Oct 2026",
      "author": "Skarrow harbour office",
      "headerNotePin": {
        "pinId": "d08-p01",
        "text": "All times are Greenwich Mean Time. While British Summer Time is in force, add one hour. The causeway is covered from two and a half hours before high water until two and a half hours after it. Do not drive it, wade it or argue with it.",
        "contextLabel": "Tide table · Heading"
      },
      "columns": [
        "Date",
        "High water",
        "Causeway covered"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d08-p02",
              "text": "Tue 20 Oct",
              "contextLabel": "Tide table · Tue 20 Oct, date"
            },
            {
              "pinId": "d08-p03",
              "text": "10:06 and 22:41",
              "contextLabel": "Tide table · Tue 20 Oct, high water"
            },
            {
              "pinId": "d08-p04",
              "text": "07:36 to 12:36, 20:11 to 01:11",
              "contextLabel": "Tide table · Tue 20 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d08-p05",
              "text": "Wed 21 Oct",
              "contextLabel": "Tide table · Wed 21 Oct, date"
            },
            {
              "pinId": "d08-p06",
              "text": "11:12 and 23:40",
              "contextLabel": "Tide table · Wed 21 Oct, high water"
            },
            {
              "pinId": "d08-p07",
              "text": "08:42 to 13:42, 21:10 to 02:10",
              "contextLabel": "Tide table · Wed 21 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d08-p08",
              "text": "Thu 22 Oct",
              "contextLabel": "Tide table · Thu 22 Oct, date"
            },
            {
              "pinId": "d08-p09",
              "text": "12:06",
              "contextLabel": "Tide table · Thu 22 Oct, high water"
            },
            {
              "pinId": "d08-p10",
              "text": "09:36 to 14:36",
              "contextLabel": "Tide table · Thu 22 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d08-p11",
              "text": "Fri 23 Oct",
              "contextLabel": "Tide table · Fri 23 Oct, date"
            },
            {
              "pinId": "d08-p12",
              "text": "00:30 and 12:52",
              "contextLabel": "Tide table · Fri 23 Oct, high water"
            },
            {
              "pinId": "d08-p13",
              "text": "22:00 to 03:00, 10:22 to 15:22",
              "contextLabel": "Tide table · Fri 23 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d08-p14",
              "text": "Sat 24 Oct",
              "contextLabel": "Tide table · Sat 24 Oct, date"
            },
            {
              "pinId": "d08-p15",
              "text": "01:13 and 13:34",
              "contextLabel": "Tide table · Sat 24 Oct, high water"
            },
            {
              "pinId": "d08-p16",
              "text": "22:43 to 03:43, 11:04 to 16:04",
              "contextLabel": "Tide table · Sat 24 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d08-p17",
              "text": "Sun 25 Oct",
              "contextLabel": "Tide table · Sun 25 Oct, date"
            },
            {
              "pinId": "d08-p18",
              "text": "01:53 and 14:13",
              "contextLabel": "Tide table · Sun 25 Oct, high water"
            },
            {
              "pinId": "d08-p19",
              "text": "23:23 to 04:23, 11:43 to 16:43",
              "contextLabel": "Tide table · Sun 25 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d08-p20",
              "text": "Mon 26 Oct",
              "contextLabel": "Tide table · Mon 26 Oct, date"
            },
            {
              "pinId": "d08-p21",
              "text": "02:31 and 14:50",
              "contextLabel": "Tide table · Mon 26 Oct, high water"
            },
            {
              "pinId": "d08-p22",
              "text": "00:01 to 05:01, 12:20 to 17:20",
              "contextLabel": "Tide table · Mon 26 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d08-p23",
              "text": "Tue 27 Oct",
              "contextLabel": "Tide table · Tue 27 Oct, date"
            },
            {
              "pinId": "d08-p24",
              "text": "03:09 and 15:27",
              "contextLabel": "Tide table · Tue 27 Oct, high water"
            },
            {
              "pinId": "d08-p25",
              "text": "00:39 to 05:39, 12:57 to 17:57",
              "contextLabel": "Tide table · Tue 27 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d08-p26",
              "text": "Wed 28 Oct",
              "contextLabel": "Tide table · Wed 28 Oct, date"
            },
            {
              "pinId": "d08-p27",
              "text": "03:46 and 16:06",
              "contextLabel": "Tide table · Wed 28 Oct, high water"
            },
            {
              "pinId": "d08-p28",
              "text": "01:16 to 06:16, 13:36 to 18:36",
              "contextLabel": "Tide table · Wed 28 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d08-p29",
              "text": "Thu 5 Nov",
              "contextLabel": "Tide table · Thu 5 Nov, date"
            },
            {
              "pinId": "d08-p30",
              "text": "11:26 and 23:53",
              "contextLabel": "Tide table · Thu 5 Nov, high water"
            },
            {
              "pinId": "d08-p31",
              "text": "08:56 to 13:56, 21:23 to 02:23",
              "contextLabel": "Tide table · Thu 5 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d08-p32",
              "text": "Fri 6 Nov",
              "contextLabel": "Tide table · Fri 6 Nov, date"
            },
            {
              "pinId": "d08-p33",
              "text": "12:17",
              "contextLabel": "Tide table · Fri 6 Nov, high water"
            },
            {
              "pinId": "d08-p34",
              "text": "09:47 to 14:47",
              "contextLabel": "Tide table · Fri 6 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d08-p35",
              "text": "Sun 8 Nov",
              "contextLabel": "Tide table · Sun 8 Nov, date"
            },
            {
              "pinId": "d08-p36",
              "text": "01:23 and 13:43",
              "contextLabel": "Tide table · Sun 8 Nov, high water"
            },
            {
              "pinId": "d08-p37",
              "text": "22:53 to 03:53, 11:13 to 16:13",
              "contextLabel": "Tide table · Sun 8 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d08-p38",
              "text": "Mon 9 Nov",
              "contextLabel": "Tide table · Mon 9 Nov, date"
            },
            {
              "pinId": "d08-p39",
              "text": "02:02 and 14:21",
              "contextLabel": "Tide table · Mon 9 Nov, high water"
            },
            {
              "pinId": "d08-p40",
              "text": "23:32 to 04:32, 11:51 to 16:51",
              "contextLabel": "Tide table · Mon 9 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d08-p41",
              "text": "Tue 10 Nov",
              "contextLabel": "Tide table · Tue 10 Nov, date"
            },
            {
              "pinId": "d08-p42",
              "text": "02:40 and 14:59",
              "contextLabel": "Tide table · Tue 10 Nov, high water"
            },
            {
              "pinId": "d08-p43",
              "text": "00:10 to 05:10, 12:29 to 17:29",
              "contextLabel": "Tide table · Tue 10 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d08-p44",
              "text": "Wed 11 Nov",
              "contextLabel": "Tide table · Wed 11 Nov, date"
            },
            {
              "pinId": "d08-p45",
              "text": "03:18 and 15:36",
              "contextLabel": "Tide table · Wed 11 Nov, high water"
            },
            {
              "pinId": "d08-p46",
              "text": "00:48 to 05:48, 13:06 to 18:06",
              "contextLabel": "Tide table · Wed 11 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d08-p47",
              "text": "Thu 12 Nov",
              "contextLabel": "Tide table · Thu 12 Nov, date"
            },
            {
              "pinId": "d08-p48",
              "text": "03:55 and 16:15",
              "contextLabel": "Tide table · Thu 12 Nov, high water"
            },
            {
              "pinId": "d08-p49",
              "text": "01:25 to 06:25, 13:45 to 18:45",
              "contextLabel": "Tide table · Thu 12 Nov, covered"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-09",
      "code": "LOAN-09",
      "title": "Loan Agreement L2026.7 and L2026.8: Clock and Barometer",
      "subtitle": "Stroudmoor Trust to Skarrow Museums Trust",
      "categoryLabel": "LOAN AGREEMENT",
      "date": "12 Oct 2026",
      "author": "Philomena Stroudmoor",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "text": "Signed copy, 12 October 2026",
          "contextLabel": "Loan · Version"
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "text": "Lender: the Stroudmoor Trust, by Miss Philomena Stroudmoor. Borrower: Skarrow Museums Trust.",
          "contextLabel": "Loan · Parties"
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "text": "22 October 2026 to 30 September 2027",
          "contextLabel": "Loan · Term"
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "text": "Agreed value: clock £64,000, barometer £9,500",
          "contextLabel": "Loan · Value"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Care",
          "clauses": [
            {
              "pinId": "d09-p05",
              "text": "The clock shall not be run. It was stopped at four o’clock on the day of my father’s funeral in 1974 and the family has left it so. It may be tested for an hour, once, by a qualified conservator, and then put back to four.",
              "contextLabel": "Loan · Clause 1.1"
            },
            {
              "pinId": "d09-p06",
              "text": "Relative humidity shall be kept between 45% and 60%. The Lender shall be told of any period outside those limits.",
              "contextLabel": "Loan · Clause 1.2"
            }
          ]
        },
        {
          "number": "2",
          "heading": "Safety",
          "clauses": [
            {
              "pinId": "d09-p07",
              "text": "A person employed by the Borrower shall be on the site at all hours while the objects are there.",
              "contextLabel": "Loan · Clause 2.1"
            },
            {
              "pinId": "d09-p08",
              "text": "The Borrower shall not change its security arrangements without the Lender’s written consent, asked for at least 28 days ahead.",
              "contextLabel": "Loan · Clause 2.2"
            },
            {
              "pinId": "d09-p09",
              "text": "The Lender shall be told within 24 hours if either object is damaged, moved without authority or disturbed in any way.",
              "contextLabel": "Loan · Clause 2.3"
            }
          ]
        },
        {
          "number": "3",
          "heading": "Cover",
          "clauses": [
            {
              "pinId": "d09-p10",
              "text": "Commercial insurance, paid by the Borrower, applies in store. The Borrower will apply for cover under the Government Indemnity Scheme for the public exhibition, which opens on 3 April 2027.",
              "contextLabel": "Loan · Clause 3.1"
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d09-p11",
          "text": "Added by hand: “I should like to be told things. P.S.”",
          "contextLabel": "Loan · Handwritten note"
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-10",
      "code": "ORG-10",
      "title": "Gloamwright Systems Ltd: Who Does What",
      "subtitle": "One page for customers",
      "categoryLabel": "ORGANISATION CHART",
      "date": "01 Nov 2026",
      "author": "Gloamwright office",
      "entityHeaderPin": {
        "pinId": "d10-p01",
        "text": "Gloamwright Systems Ltd, Swindon. Founded 2021. 24 people. Owned by Caspian Hollowgate (82%) and staff (18%).",
        "contextLabel": "Company chart · Heading"
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d10-p02",
          "contextLabel": "Company chart · Chief Executive",
          "roleTitle": "Founder and Chief Executive",
          "holderName": "Caspian Hollowgate",
          "department": "Swindon",
          "meta": "Formerly a stage lighting designer",
          "tier": 1
        },
        {
          "id": "o-2",
          "pinId": "d10-p03",
          "contextLabel": "Company chart · Robotics",
          "roleTitle": "Robotics Lead",
          "holderName": "Yusra Qadirani",
          "department": "Robotics",
          "meta": "Team of 6",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-3",
          "pinId": "d10-p04",
          "contextLabel": "Company chart · Remote room",
          "roleTitle": "Remote Operations Manager",
          "holderName": "Noel Pettifold",
          "department": "Remote room",
          "meta": "Team of 7 operators",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-4",
          "pinId": "d10-p05",
          "contextLabel": "Company chart · Sales",
          "roleTitle": "Head of Sales",
          "holderName": "Vacant",
          "department": "Sales",
          "meta": "Caspian is covering",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-5",
          "pinId": "d10-p06",
          "contextLabel": "Company chart · Senior operator",
          "roleTitle": "Senior Operator",
          "holderName": "Kezia Wrenshaw",
          "department": "Remote room",
          "meta": "Joined March 2025",
          "parentId": "o-3",
          "tier": 3
        }
      ],
      "footnotes": [
        {
          "pinId": "d10-p07",
          "text": "Our robots are built on bought-in drive bases. Everything above the wheels is ours.",
          "contextLabel": "Company chart · Hardware note"
        },
        {
          "pinId": "d10-p08",
          "text": "22 customer sites on 1 November 2026: warehouses, two archives, a boatyard and Skarrow.",
          "contextLabel": "Company chart · Customers note"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-11",
      "code": "NIGHT-11",
      "title": "Night Occurrence Book, Selected Nights",
      "subtitle": "Copied from the handwritten book in the mess room",
      "categoryLabel": "OCCURRENCE BOOK",
      "date": "16 Nov 2026",
      "author": "Dilys Garrowby and Tobiah Wrenshaw",
      "meetingLocation": "Mess room, Skarrow Ness",
      "attendeesPin": {
        "pinId": "d11-p01",
        "text": "One guard a night. D.G. or T.W. at the head of the page says who. Times are by the mess room clock. If it did not happen in the book it did not happen.",
        "contextLabel": "Night book · Inside cover"
      },
      "agendaItems": [
        {
          "heading": "Thursday 22 October · D.G.",
          "entries": [
            {
              "pinId": "d11-p02",
              "text": "20:00. Took over. A clock has come to stay in C. Lovely thing, not going. I know how it feels.",
              "contextLabel": "Night book · 22 Oct start"
            },
            {
              "pinId": "d11-p03",
              "text": "01:30. Knocking under the corridor again. Eleven knocks, a rest, eleven more. Last night it was twenty to one. It is keeping later hours than I am.",
              "contextLabel": "Night book · 22 Oct knocking"
            },
            {
              "pinId": "d11-p04",
              "text": "03:20. Phone. Swindon: would I look in A, the machine had seen somebody. It had seen itself in the glass of the big seascape. Told them so. They said thank you, code thirty.",
              "contextLabel": "Night book · 22 Oct phone"
            }
          ]
        },
        {
          "heading": "Saturday 24 October · T.W.",
          "entries": [
            {
              "pinId": "d11-p05",
              "text": "Rounds 23:30, 00:30, 01:30, 01:30, 02:30. All quiet.",
              "contextLabel": "Night book · 24 Oct rounds"
            },
            {
              "pinId": "d11-p06",
              "text": "01:55. Knocking.",
              "contextLabel": "Night book · 24 Oct knocking"
            }
          ]
        },
        {
          "heading": "Monday 26 October · T.W.",
          "entries": [
            {
              "pinId": "d11-p07",
              "text": "03:05. Phone. Yard gate alarm. Went out. Wind had it open. Shut it and tied it. Told Swindon 03:12. They had already rung Breckmoor.",
              "contextLabel": "Night book · 26 Oct phone"
            },
            {
              "pinId": "d11-p08",
              "text": "05:58. Breckmoor van in the yard. Let him in, gave him tea. He was frozen. Off again 06:35.",
              "contextLabel": "Night book · 26 Oct van"
            }
          ]
        },
        {
          "heading": "Friday 30 October · D.G.",
          "entries": [
            {
              "pinId": "d11-p09",
              "text": "20:10. Drove over behind the tide, mudguards and all.",
              "contextLabel": "Night book · 30 Oct start"
            },
            {
              "pinId": "d11-p10",
              "text": "22:50. Phone. A person in B. Went to see him. Same gentleman, same place, as in the book for the last two nights. I said good evening. He has better manners than some.",
              "contextLabel": "Night book · 30 Oct phone"
            },
            {
              "pinId": "d11-p11",
              "text": "04:15. Phone again. Mouse in A, or a thing the size of a mouse. Went, looked, set a trap.",
              "contextLabel": "Night book · 30 Oct second phone"
            }
          ]
        },
        {
          "heading": "Thursday 5 November · D.G.",
          "entries": [
            {
              "pinId": "d11-p12",
              "text": "20:00. Took over. Fireworks across the water until about ten. The machines did not care for them.",
              "contextLabel": "Night book · 5 Nov start"
            },
            {
              "pinId": "d11-p13",
              "text": "22:00. Round. Listened at C as I do. Nothing but the machine trundling.",
              "contextLabel": "Night book · 5 Nov evening"
            },
            {
              "pinId": "d11-p14",
              "text": "23:55. Knocking.",
              "contextLabel": "Night book · 5 Nov knocking"
            },
            {
              "pinId": "d11-p15",
              "text": "03:00. Round. Only the machine to be heard in C.",
              "contextLabel": "Night book · 5 Nov early round"
            },
            {
              "pinId": "d11-p16",
              "text": "06:40. Round. There is a clock going in C. I stood there a good while with my hand on the door. I am not a fanciful woman.",
              "contextLabel": "Night book · 5 Nov late round"
            },
            {
              "pinId": "d11-p17",
              "text": "08:30. Told Ishbel before she had her coat off.",
              "contextLabel": "Night book · 5 Nov handover"
            }
          ]
        },
        {
          "heading": "Tuesday 10 November · T.W.",
          "entries": [
            {
              "pinId": "d11-p18",
              "text": "21:55. Perishing in here. Moved the plugs round to get the fan heater on.",
              "contextLabel": "Night book · 10 Nov heater"
            },
            {
              "pinId": "d11-p19",
              "text": "23:10. Round. Smell of drains at the door of C. Tried it, but it wants two cards. Rang Swindon. K. says the screen is fine.",
              "contextLabel": "Night book · 10 Nov smell"
            },
            {
              "pinId": "d11-p20",
              "text": "02:10. Sat down with tea. The tall one came and stood in the doorway, so I told it about Marian and the hospital. It is a good listener.",
              "contextLabel": "Night book · 10 Nov tea"
            },
            {
              "pinId": "d11-p21",
              "text": "04:00. Phone. K., would I check the hatch. Checked it, bolted. Asked had she eaten.",
              "contextLabel": "Night book · 10 Nov phone"
            },
            {
              "pinId": "d11-p22",
              "text": "07:10. Put the plugs back how they were.",
              "contextLabel": "Night book · 10 Nov plugs"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d11-p23",
          "text": "Owed to the biscuit tin: T.W. £1.50. Swindon, morally, a good deal more.",
          "contextLabel": "Night book · Back page"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-12",
      "code": "PATROL-12",
      "title": "Nightfold Patrol and Platform Log",
      "subtitle": "Robots, room gateways and remote sessions",
      "categoryLabel": "PATROL LOG",
      "date": "20 Nov 2026",
      "author": "Exported by Yusra Qadirani",
      "systemName": "Nightfold platform",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "text": "Nightfold platform events, 22 October to 13 November 2026, times in UTC. A selection of 20 events made for the museum at its request. NF-1 patrols the corridor, A and B. NF-2 patrols C.",
        "contextLabel": "Patrol log · Export note"
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Patrol log · 23 Oct 00:31",
          "timestamp": "2026-10-23 00:31:08",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "NOISE",
          "target": "Main corridor, floor",
          "outcome": "NOTED",
          "detail": "Repeated knock near hatch D5, 9 minutes."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Patrol log · 23 Oct 02:18",
          "timestamp": "2026-10-23 02:18:40",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DETECT_PERSON",
          "target": "Magazine A, bay 4",
          "outcome": "ALERT",
          "detail": "Match 0.58. Height 1.42 m, moving when NF-1 moves."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Patrol log · 27 Oct 03:10",
          "timestamp": "2026-10-27 03:10:15",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "NOISE",
          "target": "Main corridor, floor",
          "outcome": "NOTED",
          "detail": "Repeated knock near hatch D5, 12 minutes."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Patrol log · 28 Oct 22:41",
          "timestamp": "2026-10-28 22:41:52",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DETECT_PERSON",
          "target": "Magazine B, bay 6",
          "outcome": "ALERT",
          "detail": "Match 0.83. Height 1.78 m, still for the whole pass. Surface 14 °C, room 14 °C."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Patrol log · 30 Oct 22:47",
          "timestamp": "2026-10-30 22:47:03",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DETECT_PERSON",
          "target": "Magazine B, bay 6",
          "outcome": "ALERT",
          "detail": "Match 0.83. Height 1.78 m, still for the whole pass. Surface 14 °C, room 14 °C."
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Patrol log · 4 Nov 02:31",
          "timestamp": "2026-11-04 02:31:19",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DWELL",
          "target": "Mess room, tag W-01",
          "outcome": "NOTED",
          "detail": "Seated 12 min. Speech 0 min."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Patrol log · 5 Nov 23:54",
          "timestamp": "2026-11-05 23:54:27",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "NOISE",
          "target": "Main corridor, floor",
          "outcome": "NOTED",
          "detail": "Repeated knock near hatch D5, 7 minutes."
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Patrol log · 6 Nov 02:40",
          "timestamp": "2026-11-06 02:40:00",
          "actor": "NF-2",
          "sourceIp": "10.44.1.12",
          "action": "PATROL_START",
          "target": "Magazine C",
          "outcome": "OK",
          "detail": "Patrol 5 of 6. Planned route 188 m."
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Patrol log · 6 Nov 02:52",
          "timestamp": "2026-11-06 02:52:33",
          "actor": "NF-2",
          "sourceIp": "10.44.1.12",
          "action": "PRESENCE",
          "target": "1987.41, C-07",
          "outcome": "CONFIRMED",
          "detail": "Code read at 0.6 m."
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Patrol log · 6 Nov 03:11",
          "timestamp": "2026-11-06 03:11:14",
          "actor": "NF-2",
          "sourceIp": "10.44.1.12",
          "action": "REPLAN",
          "target": "Bay C-14",
          "outcome": "RESUMED",
          "detail": "Path blocked. Stopped 2 min 6 s. Wheel load 3.1 times normal for 0.3 s. Backed off 22 cm. Contact count 0."
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Patrol log · 6 Nov 03:26",
          "timestamp": "2026-11-06 03:26:41",
          "actor": "NF-2",
          "sourceIp": "10.44.1.12",
          "action": "PATROL_END",
          "target": "Magazine C",
          "outcome": "OK",
          "detail": "Route 189 m. Objects 312 of 312."
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "Patrol log · 7 Nov 15:20",
          "timestamp": "2026-11-07 15:20:36",
          "actor": "n.pettifold",
          "sourceIp": "198.51.100.24",
          "action": "REMOTE_DRIVE",
          "target": "NF-2",
          "outcome": "REFUSED",
          "detail": "No release code entered."
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "Patrol log · 9 Nov 06:00",
          "timestamp": "2026-11-09 06:00:00",
          "actor": "system",
          "sourceIp": "10.44.1.5",
          "action": "REPORT_SEND",
          "target": "f.astbourne@skarrow.example",
          "outcome": "SENT",
          "detail": "Weekly digest 5. Sections: alerts, rooms, tag dwell."
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "Patrol log · 9 Nov 10:05",
          "timestamp": "2026-11-09 10:05:12",
          "actor": "y.qadirani",
          "sourceIp": "198.51.100.31",
          "action": "REMOTE_DRIVE",
          "target": "NF-2",
          "outcome": "ALLOWED",
          "detail": "Release code given by l.ebbersley. Map edit, bay C-14, keep-out widened by 15 cm."
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "Patrol log · 10 Nov 21:58",
          "timestamp": "2026-11-10 21:58:20",
          "actor": "G3",
          "sourceIp": "10.44.1.23",
          "action": "LINK",
          "target": "Gateway, mess room",
          "outcome": "DOWN",
          "detail": "Last sensor packet 21:55. Alert not configured."
        },
        {
          "pinId": "d12-p17",
          "contextLabel": "Patrol log · 11 Nov 02:56",
          "timestamp": "2026-11-11 02:56:44",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DWELL",
          "target": "Mess room, tag W-02",
          "outcome": "NOTED",
          "detail": "Seated 46 min. Speech 11 min."
        },
        {
          "pinId": "d12-p18",
          "contextLabel": "Patrol log · 11 Nov 03:19",
          "timestamp": "2026-11-11 03:19:02",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "NOISE",
          "target": "Main corridor, floor",
          "outcome": "NOTED",
          "detail": "Repeated knock near hatch D5, 14 minutes."
        },
        {
          "pinId": "d12-p19",
          "contextLabel": "Patrol log · 11 Nov 07:12",
          "timestamp": "2026-11-11 07:12:09",
          "actor": "G3",
          "sourceIp": "10.44.1.23",
          "action": "LINK",
          "target": "Gateway, mess room",
          "outcome": "UP",
          "detail": "Down 9 h 13 min."
        },
        {
          "pinId": "d12-p20",
          "contextLabel": "Patrol log · 13 Nov 01:20",
          "timestamp": "2026-11-13 01:20:10",
          "actor": "system",
          "sourceIp": "10.44.1.5",
          "action": "MAINS",
          "target": "Whole site",
          "outcome": "LOST",
          "detail": "Robots returned to docks. Platform on battery."
        },
        {
          "pinId": "d12-p21",
          "contextLabel": "Patrol log · 13 Nov 01:47",
          "timestamp": "2026-11-13 01:47:55",
          "actor": "system",
          "sourceIp": "10.44.1.5",
          "action": "MAINS",
          "target": "Whole site",
          "outcome": "BACK",
          "detail": "Patrols resumed 02:00."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-13",
      "code": "DOOR-13",
      "title": "Door Record, October and November 2026",
      "subtitle": "Museum door system, separate from Nightfold",
      "categoryLabel": "DOOR RECORD",
      "date": "18 Nov 2026",
      "author": "Exported by Colm Ashgrave",
      "systemName": "Skarrow door controller",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "text": "Skarrow door system, times in UTC. Every event at D4 between 17:00 on 5 November and 09:00 on 6 November is shown. The other rows are a selection. D4 needs two different cards to open.",
        "contextLabel": "Door record · Export note"
      },
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Door record · 22 Oct 15:12",
          "timestamp": "2026-10-22 15:12:30",
          "actor": "l.ebbersley + i.tarrantine",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards. Closed 16:05."
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Door record · 24 Oct 22:31",
          "timestamp": "2026-10-24 22:31:02",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Door record · 24 Oct 23:32",
          "timestamp": "2026-10-24 23:32:15",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Door record · 25 Oct 00:31",
          "timestamp": "2026-10-25 00:31:44",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Door record · 25 Oct 01:30",
          "timestamp": "2026-10-25 01:30:51",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Door record · 25 Oct 02:32",
          "timestamp": "2026-10-25 02:32:08",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Door record · 27 Oct 05:58",
          "timestamp": "2026-10-27 05:58:20",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.1",
          "action": "OPEN",
          "target": "D1 Yard door",
          "outcome": "OK",
          "detail": "Opened from inside."
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Door record · 2 Nov 14:05",
          "timestamp": "2026-11-02 14:05:39",
          "actor": "l.ebbersley + day attendant",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards. Closed 14:19."
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Door record · 5 Nov 17:18",
          "timestamp": "2026-11-05 17:18:05",
          "actor": "i.tarrantine + l.ebbersley",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards."
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Door record · 5 Nov 17:36",
          "timestamp": "2026-11-05 17:36:12",
          "actor": "i.tarrantine + l.ebbersley",
          "sourceIp": "10.44.2.4",
          "action": "CLOSE",
          "target": "D4 Magazine C",
          "outcome": "LOCKED",
          "detail": "Two cards out. Seal good."
        },
        {
          "pinId": "d13-p12",
          "contextLabel": "Door record · 6 Nov 03:01",
          "timestamp": "2026-11-06 03:01:27",
          "actor": "d.garrowby",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p13",
          "contextLabel": "Door record · 6 Nov 08:29",
          "timestamp": "2026-11-06 08:29:40",
          "actor": "i.tarrantine + d.garrowby",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards."
        },
        {
          "pinId": "d13-p14",
          "contextLabel": "Door record · 10 Nov 23:12",
          "timestamp": "2026-11-10 23:12:18",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "REFUSED",
          "detail": "One card. Second card not shown."
        },
        {
          "pinId": "d13-p15",
          "contextLabel": "Door record · 11 Nov 08:52",
          "timestamp": "2026-11-11 08:52:47",
          "actor": "i.tarrantine + l.ebbersley",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards."
        },
        {
          "pinId": "d13-p16",
          "contextLabel": "Door record · 11 Nov 10:00",
          "timestamp": "2026-11-11 10:00:04",
          "actor": "fire panel",
          "sourceIp": "10.44.2.30",
          "action": "RELEASE",
          "target": "D2 and D3",
          "outcome": "SHUT",
          "detail": "Weekly test. Both doors dropped in 4 s."
        },
        {
          "pinId": "d13-p17",
          "contextLabel": "Door record · 13 Nov 01:20",
          "timestamp": "2026-11-13 01:20:10",
          "actor": "system",
          "sourceIp": "10.44.2.2",
          "action": "MAINS_LOST",
          "target": "All doors",
          "outcome": "LOCKED",
          "detail": "On battery. Mains back 01:47. No door opened."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-14",
      "code": "ALERT-14",
      "title": "Trial Alert Ledger",
      "subtitle": "Remote room, Swindon",
      "categoryLabel": "ALERT LEDGER",
      "date": "16 Nov 2026",
      "author": "Noel Pettifold",
      "headerNotePin": {
        "pinId": "d14-p01",
        "text": "Alerts by trial week, all robots and sensors. Code 10: closed from the camera. Code 20: closed after the robot looked again. Code 30: closed on word from site. Wait is the time from alert to first answer.",
        "contextLabel": "Alert ledger · Heading"
      },
      "columns": [
        "Week from",
        "Alerts",
        "Code 10",
        "Code 20",
        "Code 30",
        "Longest wait by day",
        "Longest wait by night"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "text": "5 October",
              "contextLabel": "Alert ledger · week one, week"
            },
            {
              "pinId": "d14-p03",
              "text": "12",
              "contextLabel": "Alert ledger · week one, alerts"
            },
            {
              "pinId": "d14-p04",
              "text": "4",
              "contextLabel": "Alert ledger · week one, code 10"
            },
            {
              "pinId": "d14-p05",
              "text": "3",
              "contextLabel": "Alert ledger · week one, code 20"
            },
            {
              "pinId": "d14-p06",
              "text": "5",
              "contextLabel": "Alert ledger · week one, code 30"
            },
            {
              "pinId": "d14-p07",
              "text": "1 min",
              "contextLabel": "Alert ledger · week one, daytime wait"
            },
            {
              "pinId": "d14-p08",
              "text": "9 min",
              "contextLabel": "Alert ledger · week one, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p09",
              "text": "12 October",
              "contextLabel": "Alert ledger · week two, week"
            },
            {
              "pinId": "d14-p10",
              "text": "9",
              "contextLabel": "Alert ledger · week two, alerts"
            },
            {
              "pinId": "d14-p11",
              "text": "2",
              "contextLabel": "Alert ledger · week two, code 10"
            },
            {
              "pinId": "d14-p12",
              "text": "2",
              "contextLabel": "Alert ledger · week two, code 20"
            },
            {
              "pinId": "d14-p13",
              "text": "5",
              "contextLabel": "Alert ledger · week two, code 30"
            },
            {
              "pinId": "d14-p14",
              "text": "2 min",
              "contextLabel": "Alert ledger · week two, daytime wait"
            },
            {
              "pinId": "d14-p15",
              "text": "14 min",
              "contextLabel": "Alert ledger · week two, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p16",
              "text": "19 October",
              "contextLabel": "Alert ledger · week three, week"
            },
            {
              "pinId": "d14-p17",
              "text": "10",
              "contextLabel": "Alert ledger · week three, alerts"
            },
            {
              "pinId": "d14-p18",
              "text": "2",
              "contextLabel": "Alert ledger · week three, code 10"
            },
            {
              "pinId": "d14-p19",
              "text": "3",
              "contextLabel": "Alert ledger · week three, code 20"
            },
            {
              "pinId": "d14-p20",
              "text": "5",
              "contextLabel": "Alert ledger · week three, code 30"
            },
            {
              "pinId": "d14-p21",
              "text": "1 min",
              "contextLabel": "Alert ledger · week three, daytime wait"
            },
            {
              "pinId": "d14-p22",
              "text": "11 min",
              "contextLabel": "Alert ledger · week three, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p23",
              "text": "26 October",
              "contextLabel": "Alert ledger · week four, week"
            },
            {
              "pinId": "d14-p24",
              "text": "11",
              "contextLabel": "Alert ledger · week four, alerts"
            },
            {
              "pinId": "d14-p25",
              "text": "1",
              "contextLabel": "Alert ledger · week four, code 10"
            },
            {
              "pinId": "d14-p26",
              "text": "3",
              "contextLabel": "Alert ledger · week four, code 20"
            },
            {
              "pinId": "d14-p27",
              "text": "7",
              "contextLabel": "Alert ledger · week four, code 30"
            },
            {
              "pinId": "d14-p28",
              "text": "1 min",
              "contextLabel": "Alert ledger · week four, daytime wait"
            },
            {
              "pinId": "d14-p29",
              "text": "16 min",
              "contextLabel": "Alert ledger · week four, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p30",
              "text": "2 November",
              "contextLabel": "Alert ledger · week five, week"
            },
            {
              "pinId": "d14-p31",
              "text": "11",
              "contextLabel": "Alert ledger · week five, alerts"
            },
            {
              "pinId": "d14-p32",
              "text": "2",
              "contextLabel": "Alert ledger · week five, code 10"
            },
            {
              "pinId": "d14-p33",
              "text": "2",
              "contextLabel": "Alert ledger · week five, code 20"
            },
            {
              "pinId": "d14-p34",
              "text": "7",
              "contextLabel": "Alert ledger · week five, code 30"
            },
            {
              "pinId": "d14-p35",
              "text": "2 min",
              "contextLabel": "Alert ledger · week five, daytime wait"
            },
            {
              "pinId": "d14-p36",
              "text": "12 min",
              "contextLabel": "Alert ledger · week five, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p37",
              "text": "9 November",
              "contextLabel": "Alert ledger · week six, week"
            },
            {
              "pinId": "d14-p38",
              "text": "8",
              "contextLabel": "Alert ledger · week six, alerts"
            },
            {
              "pinId": "d14-p39",
              "text": "1",
              "contextLabel": "Alert ledger · week six, code 10"
            },
            {
              "pinId": "d14-p40",
              "text": "1",
              "contextLabel": "Alert ledger · week six, code 20"
            },
            {
              "pinId": "d14-p41",
              "text": "6",
              "contextLabel": "Alert ledger · week six, code 30"
            },
            {
              "pinId": "d14-p42",
              "text": "1 min",
              "contextLabel": "Alert ledger · week six, daytime wait"
            },
            {
              "pinId": "d14-p43",
              "text": "19 min",
              "contextLabel": "Alert ledger · week six, overnight wait"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-15",
      "code": "ROOM-15",
      "title": "Room Screen Export, Night of 10 November",
      "subtitle": "Magazines A and C",
      "categoryLabel": "SENSOR EXPORT",
      "date": "18 Nov 2026",
      "author": "Exported by Noel Pettifold",
      "headerNotePin": {
        "pinId": "d15-p01",
        "text": "Relative humidity as shown on the Nightfold screen, on the hour, 10 to 11 November 2026. Times in UTC. Alert limits 45% and 60%.",
        "contextLabel": "Room screen · Heading"
      },
      "columns": [
        "Hour",
        "Magazine A",
        "Magazine C",
        "Status shown"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "text": "20:00",
              "contextLabel": "Room screen · 20:00, hour"
            },
            {
              "pinId": "d15-p03",
              "text": "53.1%",
              "contextLabel": "Room screen · 20:00, Magazine A"
            },
            {
              "pinId": "d15-p04",
              "text": "51.2%",
              "contextLabel": "Room screen · 20:00, Magazine C"
            },
            {
              "pinId": "d15-p05",
              "text": "Live",
              "contextLabel": "Room screen · 20:00, status"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p06",
              "text": "21:00",
              "contextLabel": "Room screen · 21:00, hour"
            },
            {
              "pinId": "d15-p07",
              "text": "53.3%",
              "contextLabel": "Room screen · 21:00, Magazine A"
            },
            {
              "pinId": "d15-p08",
              "text": "51.7%",
              "contextLabel": "Room screen · 21:00, Magazine C"
            },
            {
              "pinId": "d15-p09",
              "text": "Live",
              "contextLabel": "Room screen · 21:00, status"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p10",
              "text": "22:00",
              "contextLabel": "Room screen · 22:00, hour"
            },
            {
              "pinId": "d15-p11",
              "text": "53.2%",
              "contextLabel": "Room screen · 22:00, Magazine A"
            },
            {
              "pinId": "d15-p12",
              "text": "51.4%",
              "contextLabel": "Room screen · 22:00, Magazine C"
            },
            {
              "pinId": "d15-p13",
              "text": "Live",
              "contextLabel": "Room screen · 22:00, status"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p14",
              "text": "23:00",
              "contextLabel": "Room screen · 23:00, hour"
            },
            {
              "pinId": "d15-p15",
              "text": "53.6%",
              "contextLabel": "Room screen · 23:00, Magazine A"
            },
            {
              "pinId": "d15-p16",
              "text": "51.4%",
              "contextLabel": "Room screen · 23:00, Magazine C"
            },
            {
              "pinId": "d15-p17",
              "text": "Live",
              "contextLabel": "Room screen · 23:00, status"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p18",
              "text": "00:00",
              "contextLabel": "Room screen · 00:00, hour"
            },
            {
              "pinId": "d15-p19",
              "text": "53.9%",
              "contextLabel": "Room screen · 00:00, Magazine A"
            },
            {
              "pinId": "d15-p20",
              "text": "51.4%",
              "contextLabel": "Room screen · 00:00, Magazine C"
            },
            {
              "pinId": "d15-p21",
              "text": "Live",
              "contextLabel": "Room screen · 00:00, status"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p22",
              "text": "01:00",
              "contextLabel": "Room screen · 01:00, hour"
            },
            {
              "pinId": "d15-p23",
              "text": "53.7%",
              "contextLabel": "Room screen · 01:00, Magazine A"
            },
            {
              "pinId": "d15-p24",
              "text": "51.4%",
              "contextLabel": "Room screen · 01:00, Magazine C"
            },
            {
              "pinId": "d15-p25",
              "text": "Live",
              "contextLabel": "Room screen · 01:00, status"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p26",
              "text": "02:00",
              "contextLabel": "Room screen · 02:00, hour"
            },
            {
              "pinId": "d15-p27",
              "text": "54.0%",
              "contextLabel": "Room screen · 02:00, Magazine A"
            },
            {
              "pinId": "d15-p28",
              "text": "51.4%",
              "contextLabel": "Room screen · 02:00, Magazine C"
            },
            {
              "pinId": "d15-p29",
              "text": "Live",
              "contextLabel": "Room screen · 02:00, status"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p30",
              "text": "03:00",
              "contextLabel": "Room screen · 03:00, hour"
            },
            {
              "pinId": "d15-p31",
              "text": "54.2%",
              "contextLabel": "Room screen · 03:00, Magazine A"
            },
            {
              "pinId": "d15-p32",
              "text": "51.4%",
              "contextLabel": "Room screen · 03:00, Magazine C"
            },
            {
              "pinId": "d15-p33",
              "text": "Live",
              "contextLabel": "Room screen · 03:00, status"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p34",
              "text": "04:00",
              "contextLabel": "Room screen · 04:00, hour"
            },
            {
              "pinId": "d15-p35",
              "text": "54.1%",
              "contextLabel": "Room screen · 04:00, Magazine A"
            },
            {
              "pinId": "d15-p36",
              "text": "51.4%",
              "contextLabel": "Room screen · 04:00, Magazine C"
            },
            {
              "pinId": "d15-p37",
              "text": "Live",
              "contextLabel": "Room screen · 04:00, status"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p38",
              "text": "05:00",
              "contextLabel": "Room screen · 05:00, hour"
            },
            {
              "pinId": "d15-p39",
              "text": "53.8%",
              "contextLabel": "Room screen · 05:00, Magazine A"
            },
            {
              "pinId": "d15-p40",
              "text": "51.4%",
              "contextLabel": "Room screen · 05:00, Magazine C"
            },
            {
              "pinId": "d15-p41",
              "text": "Live",
              "contextLabel": "Room screen · 05:00, status"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d15-p42",
              "text": "06:00",
              "contextLabel": "Room screen · 06:00, hour"
            },
            {
              "pinId": "d15-p43",
              "text": "53.9%",
              "contextLabel": "Room screen · 06:00, Magazine A"
            },
            {
              "pinId": "d15-p44",
              "text": "51.4%",
              "contextLabel": "Room screen · 06:00, Magazine C"
            },
            {
              "pinId": "d15-p45",
              "text": "Live",
              "contextLabel": "Room screen · 06:00, status"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d15-p46",
              "text": "07:00",
              "contextLabel": "Room screen · 07:00, hour"
            },
            {
              "pinId": "d15-p47",
              "text": "53.5%",
              "contextLabel": "Room screen · 07:00, Magazine A"
            },
            {
              "pinId": "d15-p48",
              "text": "51.4%",
              "contextLabel": "Room screen · 07:00, Magazine C"
            },
            {
              "pinId": "d15-p49",
              "text": "Live",
              "contextLabel": "Room screen · 07:00, status"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d15-p50",
              "text": "08:00",
              "contextLabel": "Room screen · 08:00, hour"
            },
            {
              "pinId": "d15-p51",
              "text": "53.4%",
              "contextLabel": "Room screen · 08:00, Magazine A"
            },
            {
              "pinId": "d15-p52",
              "text": "62.6%",
              "contextLabel": "Room screen · 08:00, Magazine C"
            },
            {
              "pinId": "d15-p53",
              "text": "Alert: high",
              "contextLabel": "Room screen · 08:00, status"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d15-p54",
              "text": "09:00",
              "contextLabel": "Room screen · 09:00, hour"
            },
            {
              "pinId": "d15-p55",
              "text": "53.2%",
              "contextLabel": "Room screen · 09:00, Magazine A"
            },
            {
              "pinId": "d15-p56",
              "text": "62.9%",
              "contextLabel": "Room screen · 09:00, Magazine C"
            },
            {
              "pinId": "d15-p57",
              "text": "Alert: high",
              "contextLabel": "Room screen · 09:00, status"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-16",
      "code": "BENCH-16",
      "title": "Conservator’s Bench Notebook",
      "subtitle": "Pages from 29 October to 11 November 2026",
      "categoryLabel": "BENCH NOTEBOOK",
      "date": "11 Nov 2026",
      "author": "Dr Ishbel Tarrantine",
      "meetingLocation": "Conservation lab, Skarrow Ness",
      "attendeesPin": {
        "pinId": "d16-p01",
        "text": "I. Tarrantine. If found, return to the lab. Do not read the poem on the last page.",
        "contextLabel": "Notebook · Flyleaf"
      },
      "agendaItems": [
        {
          "heading": "29 October",
          "entries": [
            {
              "pinId": "d16-p02",
              "text": "L2026.7. The one-hour test the lender allows. Hung the weight, three turns on the key, ran it from ten to eleven. Sweet, even beat. Stilled the pendulum by hand. Hands back to four o’clock exactly.",
              "contextLabel": "Notebook · Clock test"
            },
            {
              "pinId": "d16-p03",
              "text": "Weight left hanging, since taking it off and on is worse for the line. So it will go if anyone sets it swinging. Case locked, key to Lucian. Plinth waxed, not a mark on it.",
              "contextLabel": "Notebook · Clock state"
            },
            {
              "pinId": "d16-p04",
              "text": "Moth traps: B two, A none, C none. Relieved about C.",
              "contextLabel": "Notebook · Moth traps"
            }
          ]
        },
        {
          "heading": "5 November",
          "entries": [
            {
              "pinId": "d16-p05",
              "text": "17:20. Into C with Lucian for the barometer label. Clock standing at four. Lights off, sealed by 17:36.",
              "contextLabel": "Notebook · Evening look"
            }
          ]
        },
        {
          "heading": "6 November",
          "entries": [
            {
              "pinId": "d16-p06",
              "text": "08:32. It is going. By my phone 08:32, by the dial 9:21. Case still locked. I held my breath, which is not a conservation method.",
              "contextLabel": "Notebook · Clock going"
            },
            {
              "pinId": "d16-p07",
              "text": "Stood ten minutes with the phone beside it. It keeps time to the second. Stopped it at 08:44 and put it back to four.",
              "contextLabel": "Notebook · Clock rate"
            },
            {
              "pinId": "d16-p08",
              "text": "New grey scuff on the left side of the plinth, 11 cm from the floor, 5 cm long. Wax broken, wood sound. No damage I can find to the movement.",
              "contextLabel": "Notebook · Plinth mark"
            }
          ]
        },
        {
          "heading": "11 November",
          "entries": [
            {
              "pinId": "d16-p09",
              "text": "C, off my own paper chart recorder: 51% at ten last night, 54 at midnight, 58 at two, 62 at four, 64 at six. It has hung on that wall since 1988 and I trust it more than most people.",
              "contextLabel": "Notebook · Paper chart"
            },
            {
              "pinId": "d16-p10",
              "text": "The drier in C had cut out with its tank full. The drain backs up on big tides. Emptied it, reset 09:10. 55% by lunch.",
              "contextLabel": "Notebook · Drier"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-p11",
          "text": "Ask Colm about the drain again. Order wax. Ask Lucian what we tell Miss Stroudmoor about the humidity.",
          "contextLabel": "Notebook · To do"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-17",
      "code": "ROTA-17",
      "title": "Remote Room Desk Rota",
      "subtitle": "Week 46",
      "categoryLabel": "STAFF ROTA",
      "date": "05 Nov 2026",
      "author": "Noel Pettifold",
      "headerNotePin": {
        "pinId": "d17-p01",
        "text": "Remote room, week of Monday 9 to Sunday 15 November 2026. Desk 1 and Desk 2. E is 06:00 to 14:00, L is 14:00 to 22:00, N is 22:00 to 06:00. All seven operators are listed. Manager on call from home: Noel.",
        "contextLabel": "Desk rota · Heading"
      },
      "columns": [
        "Operator",
        "Shifts",
        "Total",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "text": "K. Wrenshaw",
              "contextLabel": "Desk rota · row one, name"
            },
            {
              "pinId": "d17-p03",
              "text": "Mon N, Tue N, Wed N, Thu N, Fri N",
              "contextLabel": "Desk rota · row one, shifts"
            },
            {
              "pinId": "d17-p04",
              "text": "5",
              "contextLabel": "Desk rota · row one, total"
            },
            {
              "pinId": "d17-p05",
              "text": "Asked for nights",
              "contextLabel": "Desk rota · row one, remarks"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p06",
              "text": "P. Harbisher",
              "contextLabel": "Desk rota · row two, name"
            },
            {
              "pinId": "d17-p07",
              "text": "Tue L, Wed L, Fri E, Sat N, Sun N",
              "contextLabel": "Desk rota · row two, shifts"
            },
            {
              "pinId": "d17-p08",
              "text": "5",
              "contextLabel": "Desk rota · row two, total"
            },
            {
              "pinId": "d17-p09",
              "text": "Swap agreed with Kezia",
              "contextLabel": "Desk rota · row two, remarks"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p10",
              "text": "J. Tolcarne",
              "contextLabel": "Desk rota · row three, name"
            },
            {
              "pinId": "d17-p11",
              "text": "Mon L, Tue L, Wed L, Thu L, Fri L",
              "contextLabel": "Desk rota · row three, shifts"
            },
            {
              "pinId": "d17-p12",
              "text": "5",
              "contextLabel": "Desk rota · row three, total"
            },
            {
              "pinId": "d17-p13",
              "text": "–",
              "contextLabel": "Desk rota · row three, remarks"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p14",
              "text": "L. Quayling",
              "contextLabel": "Desk rota · row four, name"
            },
            {
              "pinId": "d17-p15",
              "text": "Mon L, Thu L, Fri L, Sat L, Sun L",
              "contextLabel": "Desk rota · row four, shifts"
            },
            {
              "pinId": "d17-p16",
              "text": "5",
              "contextLabel": "Desk rota · row four, total"
            },
            {
              "pinId": "d17-p17",
              "text": "Dentist Tuesday",
              "contextLabel": "Desk rota · row four, remarks"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p18",
              "text": "M. Sollenby",
              "contextLabel": "Desk rota · row five, name"
            },
            {
              "pinId": "d17-p19",
              "text": "Mon E, Tue E, Thu E, Sat L, Sun L",
              "contextLabel": "Desk rota · row five, shifts"
            },
            {
              "pinId": "d17-p20",
              "text": "5",
              "contextLabel": "Desk rota · row five, total"
            },
            {
              "pinId": "d17-p21",
              "text": "–",
              "contextLabel": "Desk rota · row five, remarks"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p22",
              "text": "D. Ostrick",
              "contextLabel": "Desk rota · row six, name"
            },
            {
              "pinId": "d17-p23",
              "text": "Mon E, Tue E, Wed E, Sat E, Sun E",
              "contextLabel": "Desk rota · row six, shifts"
            },
            {
              "pinId": "d17-p24",
              "text": "5",
              "contextLabel": "Desk rota · row six, total"
            },
            {
              "pinId": "d17-p25",
              "text": "First aider",
              "contextLabel": "Desk rota · row six, remarks"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p26",
              "text": "A. Brindlow",
              "contextLabel": "Desk rota · row seven, name"
            },
            {
              "pinId": "d17-p27",
              "text": "Wed E, Thu E, Fri E, Sat E, Sun E",
              "contextLabel": "Desk rota · row seven, shifts"
            },
            {
              "pinId": "d17-p28",
              "text": "5",
              "contextLabel": "Desk rota · row seven, total"
            },
            {
              "pinId": "d17-p29",
              "text": "Learning the boatyard",
              "contextLabel": "Desk rota · row seven, remarks"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "CALL-18",
      "title": "Keyholder Call-out Sheet",
      "subtitle": "Breckmoor Response Ltd",
      "categoryLabel": "CALL-OUT SHEET",
      "date": "16 Nov 2026",
      "author": "Breckmoor Response control room",
      "headerNotePin": {
        "pinId": "d18-p01",
        "text": "Jobs for Gloamwright at Skarrow, October and November 2026. Clock times as on the day. Skarrow has two scan points, SN1 and SN2. Attendance is counted from the call to the first scan at either point.",
        "contextLabel": "Call-out sheet · Heading"
      },
      "columns": [
        "Job",
        "Called",
        "First scan",
        "Point",
        "Attendance",
        "Reason",
        "Finished"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "text": "BR-2207",
              "contextLabel": "Call-out sheet · job one, job"
            },
            {
              "pinId": "d18-p03",
              "text": "20 October, 19:05",
              "contextLabel": "Call-out sheet · job one, called"
            },
            {
              "pinId": "d18-p04",
              "text": "19:36",
              "contextLabel": "Call-out sheet · job one, first scan"
            },
            {
              "pinId": "d18-p05",
              "text": "SN2",
              "contextLabel": "Call-out sheet · job one, point"
            },
            {
              "pinId": "d18-p06",
              "text": "31 min",
              "contextLabel": "Call-out sheet · job one, attendance"
            },
            {
              "pinId": "d18-p07",
              "text": "Yard light fault",
              "contextLabel": "Call-out sheet · job one, reason"
            },
            {
              "pinId": "d18-p08",
              "text": "19:55",
              "contextLabel": "Call-out sheet · job one, finished"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p09",
              "text": "BR-2219",
              "contextLabel": "Call-out sheet · job two, job"
            },
            {
              "pinId": "d18-p10",
              "text": "27 October, 03:05",
              "contextLabel": "Call-out sheet · job two, called"
            },
            {
              "pinId": "d18-p11",
              "text": "03:41",
              "contextLabel": "Call-out sheet · job two, first scan"
            },
            {
              "pinId": "d18-p12",
              "text": "SN1",
              "contextLabel": "Call-out sheet · job two, point"
            },
            {
              "pinId": "d18-p13",
              "text": "36 min",
              "contextLabel": "Call-out sheet · job two, attendance"
            },
            {
              "pinId": "d18-p14",
              "text": "Yard gate alarm",
              "contextLabel": "Call-out sheet · job two, reason"
            },
            {
              "pinId": "d18-p15",
              "text": "06:40",
              "contextLabel": "Call-out sheet · job two, finished"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p16",
              "text": "BR-2240",
              "contextLabel": "Call-out sheet · job three, job"
            },
            {
              "pinId": "d18-p17",
              "text": "8 November, 19:10",
              "contextLabel": "Call-out sheet · job three, called"
            },
            {
              "pinId": "d18-p18",
              "text": "19:48",
              "contextLabel": "Call-out sheet · job three, first scan"
            },
            {
              "pinId": "d18-p19",
              "text": "SN2",
              "contextLabel": "Call-out sheet · job three, point"
            },
            {
              "pinId": "d18-p20",
              "text": "38 min",
              "contextLabel": "Call-out sheet · job three, attendance"
            },
            {
              "pinId": "d18-p21",
              "text": "Alarm test, planned",
              "contextLabel": "Call-out sheet · job three, reason"
            },
            {
              "pinId": "d18-p22",
              "text": "20:15",
              "contextLabel": "Call-out sheet · job three, finished"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-19",
      "code": "FILE-19",
      "title": "Company Record: Larkholt Assurance Ltd",
      "subtitle": "Extract from public filings",
      "categoryLabel": "COMPANY RECORD",
      "date": "24 Nov 2026",
      "author": "Finance office",
      "headerNotePin": {
        "pinId": "d19-p01",
        "text": "Public register entries for Larkholt Assurance Ltd, looked up 24 November 2026 by Skarrow Museums Trust, Finance.",
        "contextLabel": "Company record · Heading"
      },
      "columns": [
        "Entry",
        "Detail",
        "Filed"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "text": "Status",
              "contextLabel": "Company record · line one, entry"
            },
            {
              "pinId": "d19-p03",
              "text": "Active. Private company limited by shares, Reading",
              "contextLabel": "Company record · line one, detail"
            },
            {
              "pinId": "d19-p04",
              "text": "9 March 2024",
              "contextLabel": "Company record · line one, filed"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p05",
              "text": "Directors",
              "contextLabel": "Company record · line two, entry"
            },
            {
              "pinId": "d19-p06",
              "text": "Hester Vandling; Sindre Aakvoll",
              "contextLabel": "Company record · line two, detail"
            },
            {
              "pinId": "d19-p07",
              "text": "9 March 2024",
              "contextLabel": "Company record · line two, filed"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p08",
              "text": "Shareholders",
              "contextLabel": "Company record · line three, entry"
            },
            {
              "pinId": "d19-p09",
              "text": "Norrbakk Mobility AS, Bodø, Norway: 80 of 100 shares. Hester Vandling: 20 of 100 shares",
              "contextLabel": "Company record · line three, detail"
            },
            {
              "pinId": "d19-p10",
              "text": "21 March 2026",
              "contextLabel": "Company record · line three, filed"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p11",
              "text": "Accounts",
              "contextLabel": "Company record · line four, entry"
            },
            {
              "pinId": "d19-p12",
              "text": "Small company accounts to 31 March 2026. Four employees",
              "contextLabel": "Company record · line four, detail"
            },
            {
              "pinId": "d19-p13",
              "text": "2 October 2026",
              "contextLabel": "Company record · line four, filed"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p14",
              "text": "Nature of business",
              "contextLabel": "Company record · line five, entry"
            },
            {
              "pinId": "d19-p15",
              "text": "Technical testing and analysis",
              "contextLabel": "Company record · line five, detail"
            },
            {
              "pinId": "d19-p16",
              "text": "9 March 2024",
              "contextLabel": "Company record · line five, filed"
            }
          ]
        }
      ]
    },
    {
      "kind": "brief",
      "id": "doc-20",
      "code": "PAPER-20",
      "title": "Night Cover at Skarrow Ness: Savings Paper",
      "subtitle": "Draft 3, for the Loans Committee",
      "categoryLabel": "INTERNAL PAPER",
      "date": "18 Nov 2026",
      "author": "Fenwick Astbourne",
      "fromRole": "Fenwick Astbourne, Director of Operations",
      "toRole": "Loans Committee",
      "metadataRows": [
        {
          "label": "Night watch today",
          "valuePin": {
            "pinId": "d20-p01",
            "text": "£101,600 a year: two posts, relief cover and mileage",
            "contextLabel": "Savings paper · Present cost"
          }
        },
        {
          "label": "Nightfold",
          "valuePin": {
            "pinId": "d20-p02",
            "text": "£84,000 a year for three years, keyholder calls included. Gloamwright’s offer lapses if either guard post is kept",
            "contextLabel": "Savings paper · New cost"
          }
        },
        {
          "label": "Saving",
          "valuePin": {
            "pinId": "d20-p03",
            "text": "£17,600 a year, from the first full year, once both posts have ended. Nothing if one is kept",
            "contextLabel": "Savings paper · Saving"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d20-p04",
          "text": "I like Dilys and Tobiah. I also have a roof at Harbour Street that lets in the weather. Three years of the saving would pay for about half of it.",
          "contextLabel": "Savings paper · First paragraph"
        },
        {
          "pinId": "d20-p05",
          "text": "We are not losing as much as people think. On the figures I have, W-02 was seated in the mess room for more than 40 minutes after 02:00 on 11 of 21 nights. For W-01 it was 4 of 21.",
          "contextLabel": "Savings paper · Second paragraph"
        },
        {
          "pinId": "d20-p06",
          "text": "The handwritten book is not a record I would lean on. On 24 October it lists five rounds, two of them at the same time.",
          "contextLabel": "Savings paper · Third paragraph"
        },
        {
          "pinId": "d20-p07",
          "text": "If the committee agrees, I open consultation with the union on 2 December. If that ends as I expect, the last night on site would be 31 January 2027, and the notice period would be worked by day at Harbour Street.",
          "contextLabel": "Savings paper · Fourth paragraph"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-21",
      "code": "DPIA-21",
      "title": "Data Protection Impact Assessment: Patrol Robots",
      "subtitle": "Skarrow Museums Trust, with checks added during the trial",
      "categoryLabel": "DPIA",
      "date": "20 Oct 2026",
      "author": "Trust data protection lead",
      "docControl": {
        "versionPin": {
          "pinId": "d21-p01",
          "text": "Version 1.1. Approved 28 September 2026, clause 2.1 check added 20 October 2026",
          "contextLabel": "DPIA · Version"
        },
        "ownerPin": {
          "pinId": "d21-p02",
          "text": "Owner: Rosalind Umfrett, Head of Collections Care",
          "contextLabel": "DPIA · Owner"
        },
        "reviewCyclePin": {
          "pinId": "d21-p03",
          "text": "Review before any contract, or sooner if the purpose changes",
          "contextLabel": "DPIA · Review"
        },
        "classificationPin": {
          "pinId": "d21-p04",
          "text": "Internal. Copy given to both guards on 30 September 2026",
          "contextLabel": "DPIA · Classification"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Purpose",
          "clauses": [
            {
              "pinId": "d21-p05",
              "text": "The robots are here to notice fire, water, intruders and falling objects. They are not here to watch the staff.",
              "contextLabel": "DPIA · Clause 1.1"
            },
            {
              "pinId": "d21-p06",
              "text": "Guards wear tags W-01 (D. Garrowby) and W-02 (T. Wrenshaw) so that a robot slows down near them. The tag is used at that moment and for nothing else.",
              "contextLabel": "DPIA · Clause 1.2"
            }
          ]
        },
        {
          "number": "2",
          "heading": "Data",
          "clauses": [
            {
              "pinId": "d21-p07",
              "text": "Video stays on the recorder in the mess room for 14 days. Checked on site 20 October: the oldest file was from 6 October.",
              "contextLabel": "DPIA · Clause 2.1"
            },
            {
              "pinId": "d21-p08",
              "text": "No sound is recorded or analysed. Gloamwright has confirmed this by email.",
              "contextLabel": "DPIA · Clause 2.2"
            }
          ]
        },
        {
          "number": "3",
          "heading": "Changes",
          "clauses": [
            {
              "pinId": "d21-p09",
              "text": "If anyone wishes to use the system to look at how a guard spends the night, this assessment must be done again first, and the guards told before it starts.",
              "contextLabel": "DPIA · Clause 3.1"
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d21-p10",
          "text": "Dilys asked whether the robots would mind being watched by her. Noted.",
          "contextLabel": "DPIA · Comment"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-22",
      "code": "SETUP-22",
      "title": "Installation and Settings Sheet: Skarrow Ness",
      "subtitle": "As left on site, 2 October 2026",
      "categoryLabel": "SETTINGS SHEET",
      "date": "02 Oct 2026",
      "author": "Yusra Qadirani",
      "docControl": {
        "versionPin": {
          "pinId": "d22-p01",
          "text": "Sheet 1, 2 October 2026. No later sheet.",
          "contextLabel": "Settings sheet · Version"
        },
        "ownerPin": {
          "pinId": "d22-p02",
          "text": "Fitted by Y. Qadirani. Seen by C. Ashgrave.",
          "contextLabel": "Settings sheet · Fitter"
        },
        "reviewCyclePin": {
          "pinId": "d22-p03",
          "text": "Next visit before live use",
          "contextLabel": "Settings sheet · Next visit"
        },
        "classificationPin": {
          "pinId": "d22-p04",
          "text": "Customer copy",
          "contextLabel": "Settings sheet · Circulation"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Robots",
          "clauses": [
            {
              "pinId": "d22-p05",
              "text": "NF-1 and NF-2 are built on NB-310 drive bases. 46 kg each with batteries. Crates left with F. Astbourne for return.",
              "contextLabel": "Settings sheet · Bases"
            },
            {
              "pinId": "d22-p06",
              "text": "Touch strip runs round the skirt, centre 11 cm above the floor, grey rubber. One contact is counted when the strip is held down for half a second or longer.",
              "contextLabel": "Settings sheet · Touch strip"
            },
            {
              "pinId": "d22-p07",
              "text": "Top speed 0.8 m/s, or 0.3 m/s within 3 m of a duty tag.",
              "contextLabel": "Settings sheet · Speed"
            }
          ]
        },
        {
          "number": "2",
          "heading": "Object codes",
          "clauses": [
            {
              "pinId": "d22-p08",
              "text": "312 printed code labels put up in Magazine C from the stocktake list of 2 October. Read test with the side camera of NF-2: 312 of 312.",
              "contextLabel": "Settings sheet · Code labels"
            },
            {
              "pinId": "d22-p09",
              "text": "Bays C-01 to C-13. C-14 and C-15 were empty floor on the day.",
              "contextLabel": "Settings sheet · Bay list"
            }
          ]
        },
        {
          "number": "3",
          "heading": "Rooms",
          "clauses": [
            {
              "pinId": "d22-p10",
              "text": "G1 corridor, serves Magazine A. G2 lab, serves Magazine B. G3 mess room, serves Magazine C. G3 shares a double socket with the kettle for now. Needs its own.",
              "contextLabel": "Settings sheet · Gateways"
            },
            {
              "pinId": "d22-p11",
              "text": "Screen options as left: large type on, night colours on, mark gaps off, sound off.",
              "contextLabel": "Settings sheet · Screen options"
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d22-p12",
          "text": "Thank you to Dilys for the soup.",
          "contextLabel": "Settings sheet · Remark"
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-23",
      "code": "MAIL-23",
      "title": "Emails with the Stroudmoor Trust",
      "subtitle": "The clock, 6 to 13 November 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "13 Nov 2026",
      "author": "Lucian Ebbersley",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Lucian Ebbersley",
          "to": "Philomena Stroudmoor",
          "sentAt": "6 November 2026, 12:40",
          "subject": "L2026.7, the regulator clock",
          "headerPin": {
            "pinId": "d23-p01",
            "text": "From: Lucian Ebbersley. To: Philomena Stroudmoor. 6 November 2026, 12:40. Subject: L2026.7, the regulator clock",
            "contextLabel": "Lender mail · 6 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p02",
              "text": "I am sorry to tell you that your clock was found going this morning. Dr Tarrantine has stopped it and put it back to four. It has a small mark on the plinth and is otherwise well.",
              "contextLabel": "Lender mail · 6 Nov news"
            },
            {
              "pinId": "d23-p03",
              "text": "Nobody was in the room. The door record shows it locked from 17:36 to 08:29 and I turned the key of the case myself.",
              "contextLabel": "Lender mail · 6 Nov room"
            }
          ],
          "signature": "Lucian Ebbersley, Registrar"
        },
        {
          "messageId": "m-02",
          "from": "Philomena Stroudmoor",
          "to": "Lucian Ebbersley",
          "sentAt": "9 November 2026, 10:15",
          "subject": "Re: L2026.7, the regulator clock",
          "headerPin": {
            "pinId": "d23-p04",
            "text": "From: Philomena Stroudmoor. To: Lucian Ebbersley. 9 November 2026, 10:15. Subject: Re: L2026.7, the regulator clock",
            "contextLabel": "Lender mail · 9 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p05",
              "text": "I am eighty-four and have been told better stories, although not many. My father would have been delighted. I am not. A clock does not wake up. Something woke it.",
              "contextLabel": "Lender mail · 9 Nov answer"
            },
            {
              "pinId": "d23-p06",
              "text": "I lent it to you because a person sits up with it. I hear from the newspaper that this is to change. Nobody has written to me, so I am writing to you. Under my clause 2 I do not consent, and I shall not. If the guards go, the clock comes home the same week. You need not send anybody to persuade me.",
              "contextLabel": "Lender mail · 9 Nov guards"
            }
          ],
          "signature": "P. S."
        },
        {
          "messageId": "m-03",
          "from": "Caspian Hollowgate",
          "to": "Lucian Ebbersley",
          "cc": "Philomena Stroudmoor",
          "sentAt": "12 November 2026, 16:30",
          "subject": "Re: L2026.7, the regulator clock",
          "headerPin": {
            "pinId": "d23-p07",
            "text": "From: Caspian Hollowgate. To: Lucian Ebbersley. Cc: Philomena Stroudmoor. 12 November 2026, 16:30. Subject: Re: L2026.7, the regulator clock",
            "contextLabel": "Lender mail · 12 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p08",
              "text": "Lucian asked us to check. Our robot was the only thing in Magazine C that night and it finished its patrols normally. It records no contact with anything. We hope that settles it from our side.",
              "contextLabel": "Lender mail · 12 Nov log"
            },
            {
              "pinId": "d23-p09",
              "text": "Old buildings do move a little. Might the fireworks have done it?",
              "contextLabel": "Lender mail · 12 Nov idea"
            }
          ],
          "signature": "Caspian Hollowgate"
        },
        {
          "messageId": "m-04",
          "from": "Philomena Stroudmoor",
          "to": "Caspian Hollowgate",
          "cc": "Lucian Ebbersley",
          "sentAt": "13 November 2026, 09:05",
          "subject": "Re: L2026.7, the regulator clock",
          "headerPin": {
            "pinId": "d23-p10",
            "text": "From: Philomena Stroudmoor. To: Caspian Hollowgate. Cc: Lucian Ebbersley. 13 November 2026, 09:05. Subject: Re: L2026.7, the regulator clock",
            "contextLabel": "Lender mail · 13 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p11",
              "text": "The clock lived through the bombing of Hull on a landing. I do not think it was the fireworks.",
              "contextLabel": "Lender mail · 13 Nov fireworks"
            }
          ],
          "signature": "P. S."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-24",
      "code": "WORKS-24",
      "title": "Estates Walk-round, November 2026",
      "subtitle": "Fabric, plant and fire",
      "categoryLabel": "ESTATES NOTES",
      "date": "12 Nov 2026",
      "author": "Colm Ashgrave",
      "meetingLocation": "Skarrow Ness",
      "attendeesPin": {
        "pinId": "d24-p01",
        "text": "Colm Ashgrave. Dilys Garrowby for the first half hour, at the end of her night.",
        "contextLabel": "Estates notes · Present"
      },
      "agendaItems": [
        {
          "heading": "Water",
          "entries": [
            {
              "pinId": "d24-p02",
              "text": "Drain outfall has a cast iron flap from 1938 with a worn hinge pin. When the sea reaches the pipe it lifts and drops with each wave. New pin on order since August.",
              "contextLabel": "Estates notes · Outfall"
            },
            {
              "pinId": "d24-p03",
              "text": "Hatch D5 lifted and the drain looked at with a torch. Silt lying flat and unmarked. Pipe is 45 cm across with a grille at the sea end, sound.",
              "contextLabel": "Estates notes · Hatch"
            },
            {
              "pinId": "d24-p04",
              "text": "Driers in A and C empty into the same drain. Slow on spring tides.",
              "contextLabel": "Estates notes · Drier drain"
            }
          ]
        },
        {
          "heading": "Fire",
          "entries": [
            {
              "pinId": "d24-p05",
              "text": "Fire panel is on its own cable and its own signal line to the alarm company. Nothing to do with the robots. Tested every Wednesday at ten.",
              "contextLabel": "Estates notes · Fire panel"
            },
            {
              "pinId": "d24-p06",
              "text": "11 November: all 44 heads answered. D2 and D3 dropped shut. Alarm company rang back in 50 seconds.",
              "contextLabel": "Estates notes · Fire test"
            }
          ]
        },
        {
          "heading": "Other",
          "entries": [
            {
              "pinId": "d24-p07",
              "text": "Yard gate latch replaced after the night of the 26th.",
              "contextLabel": "Estates notes · Gate"
            },
            {
              "pinId": "d24-p08",
              "text": "Gull in the gutter over the lab. Moved on. Came back.",
              "contextLabel": "Estates notes · Roof"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d24-p09",
          "text": "Double socket in the mess room is overloaded. Fit two more before the winter.",
          "contextLabel": "Estates notes · To do"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-09",
      "title": "Clock loan agreement",
      "providerName": "Skarrow, Registrar",
      "description": "The signed terms for the clock and the barometer.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "Night occurrence book",
      "providerName": "Skarrow, Night watch",
      "description": "Six nights copied from the handwritten book.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Robot patrol log",
      "providerName": "Gloamwright, Robotics",
      "description": "Twenty platform events chosen from three weeks.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Magazine door record",
      "providerName": "Skarrow, Estates",
      "description": "Card events and door states from the museum’s own system.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Weekly alert ledger",
      "providerName": "Gloamwright, Remote room",
      "description": "Alert totals for the six trial weeks, with closing codes.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Room screen export",
      "providerName": "Gloamwright, Remote room",
      "description": "Hourly humidity figures for one night in two magazines.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Bench notebook pages",
      "providerName": "Skarrow, Conservation",
      "description": "The conservator’s notes on four days in the autumn.",
      "slotCost": 2
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "Swindon desk rota",
      "providerName": "Gloamwright, Remote room",
      "description": "One week of shifts in November.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "Keyholder job sheet",
      "providerName": "Breckmoor Response Ltd",
      "description": "Times and places for the call-outs to Skarrow.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Company record for Larkholt",
      "providerName": "Skarrow, Finance",
      "description": "Entries from the public register.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Draft savings paper",
      "providerName": "Skarrow, Operations",
      "description": "Two pages written for the Loans Committee.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Data protection assessment",
      "providerName": "Skarrow, Data protection",
      "description": "The museum’s assessment of the patrol robots.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "Installation settings sheet",
      "providerName": "Gloamwright, Robotics",
      "description": "How the equipment was fitted and left in October.",
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "Stroudmoor correspondence",
      "providerName": "Skarrow, Registrar",
      "description": "Emails with the lender of the clock.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "Estates walk-round notes",
      "providerName": "Skarrow, Estates",
      "description": "Drains, fire panel, gate and gulls.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Dilys Garrowby",
      "role": "Night guard",
      "organisation": "Skarrow Museums Trust",
      "location": "Skarrow Ness",
      "look": { "skin": 1, "hair": "bob", "tone": "white", "top": "uniform", "colour": "navy", "specs": "half", "lines": true },
      "slotCost": 2,
      "bio": "Sixty-three. Eleven years of nights, and a lighthouse tender before that. Keeps the book and the soup.",
      "openingLine": "Sit where the robot sits. It will not mind, it has gone to charge. What do you want to know?",
      "defaultPinReaction": "I’ve nothing to add to that. Ask me again at three in the morning.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11"
        ],
        "reaction": "That’s our book, his and mine. What we had to say, we put in it."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What does a night here consist of?",
          "response": "Four or five rounds, a flask, and the telephone. It never used to ring. Since October I have my boots on by the second bell. You would have to ask Swindon why.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Garrowby · A usual night"
        },
        {
          "id": "p01-q02",
          "prompt": "What do you say to people who think you started the clock?",
          "response": "That I would need a second card, a case key and a reason. I was the other side of four inches of steel. At three there was only the machine to be heard. At twenty to seven it was ticking. I have told that to everyone who asked and two who did not.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Garrowby · The clock"
        },
        {
          "id": "p01-q03",
          "prompt": "Does the knocking under the corridor worry you?",
          "response": "It did for a week. Then I started writing down the time. It comes later every night, forty minutes, fifty, and it stops for nobody. I have known burglars, and they do not keep hours like that. I know one thing that does, and it is outside the window.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Garrowby · The knocking"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d14-p41",
            "d14-p27",
            "d14-p01",
            "d14-p02",
            "d14-p09",
            "d14-p16",
            "d14-p30"
          ],
          "reaction": "Word from site. That is me, dear. Or Tobiah. There is no other site and there are no other words.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Garrowby · Shown the closed alerts"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d12-p05",
            "d12-p06",
            "d04-p07",
            "d06-p27",
            "d06-p38"
          ],
          "reaction": "The coastguard. Nearly six foot of felt with no face. I put a sheet over him on the third of November and he has not troubled anybody since.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Garrowby · Shown the still figure"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Tobiah Wrenshaw",
      "role": "Night guard",
      "organisation": "Skarrow Museums Trust",
      "location": "Skarrow Ness",
      "look": { "skin": 4, "hair": "crop", "tone": "grey", "top": "uniform", "colour": "navy", "beard": "moustache", "lines": true },
      "slotCost": 1,
      "bio": "Fifty-eight. Widowed this year. Writes short sentences and means them. His daughter works nights as well.",
      "openingLine": "I am not much of a talker. Go on, though.",
      "defaultPinReaction": "Nothing to add to that. Sorry.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11"
        ],
        "reaction": "That is our book. I would sooner write than talk. Sorry."
      },
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "On 24 October you wrote down two rounds at half past one. Why?",
          "response": "Because I walked two. Look at the date. It was the night before the last Sunday of the month. I waited an hour for it to be half past two and it was half past one again. That is every year.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "T. Wrenshaw · The two rounds"
        },
        {
          "id": "p02-q02",
          "prompt": "What do you remember about the keyholder on 27 October?",
          "response": "Nice lad. Hands like ice. He had been looking at the water since before four with his heater broken. I had the gate tied up at ten past three. He asked what he was for.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "T. Wrenshaw · The van"
        },
        {
          "id": "p02-q03",
          "prompt": "Is it difficult, with your daughter working for the supplier?",
          "response": "She got the job first. Then they got the contract to try. If it goes well for her it goes badly for me, and we both know it, so we talk about supper.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "T. Wrenshaw · Family"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d20-p05",
            "d12-p17",
            "d07-p03"
          ],
          "reaction": "So it was timing me. One of those nights I told it about Marian. My wife. They said it could not hear. I would not have said it to a thing that was counting.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "T. Wrenshaw · Shown the sitting figures"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d11-p18",
            "d12-p16",
            "d12-p19",
            "d22-p10",
            "d11-p22"
          ],
          "reaction": "The little white box by the kettle? I had that out for the heater. It has no label. I put it back at ten past seven. Nobody rang about it, and they ring about everything.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "T. Wrenshaw · Shown the heater night"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Dr Ishbel Tarrantine",
      "role": "Conservator",
      "organisation": "Skarrow Museums Trust",
      "location": "Conservation lab, Skarrow Ness",
      "look": { "skin": 1, "hair": "bun", "tone": "brown", "top": "coat", "colour": "green", "specs": "square" },
      "slotCost": 2,
      "bio": "Objects conservator, nine years at Skarrow. Does the crossword with Dilys at the change of shift. Would like better air and fewer meetings.",
      "openingLine": "Mind the bell. Yes, it is about the clock. It is always about the clock.",
      "defaultPinReaction": "I would only be guessing, and I am paid not to.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-16"
        ],
        "reaction": "That is my notebook. I write down what I see, and then I stop."
      },
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Can a clock like that start by itself?",
          "response": "No. It needs the pendulum moved. Weight on, a good knock low down on the case would do it, and then it would go for days. A slammed door would not, because it has a stone floor under it. Whatever did it touched it.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Tarrantine · How it could start"
        },
        {
          "id": "p03-q02",
          "prompt": "Are you happy with the humidity in Magazine C?",
          "response": "Mostly. The drier trips two or three times a year. It tripped on 10 November and the room went to 64. Iron does not like that. The screen by the door went red at eight in the morning. The pen on my paper drum had been climbing since the evening before.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Tarrantine · Air in Magazine C"
        },
        {
          "id": "p03-q03",
          "prompt": "Which way would you like the committee to go?",
          "response": "I am fond of Dilys, so discount that. I would like both, if I am honest: somebody who can notice things, and sensors I can check against my own.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Tarrantine · Loyalties"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d12-p11"
          ],
          "reaction": "The machine stopped at the clock’s bay at eleven minutes past three. Give me the notebook. Four o’clock to nine twenty-one is five hours twenty-one, and I looked at it at eight thirty-two. Well. Tell Dilys before you tell anyone else.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Tarrantine · Shown the replan entry"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d15-p36",
            "d15-p28",
            "d15-p20",
            "d15-p44",
            "d15-p01",
            "d15-p10",
            "d15-p14",
            "d15-p22",
            "d15-p30",
            "d15-p38",
            "d15-p46"
          ],
          "reaction": "The same figure to one decimal place, ten readings running? Air does not hold still like that, even in a sealed box.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Tarrantine · Shown the room screen"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Lucian Ebbersley",
      "role": "Registrar",
      "organisation": "Skarrow Museums Trust",
      "location": "Skarrow Ness",
      "look": { "skin": 1, "hair": "side", "tone": "black", "top": "waistcoat", "colour": "violet", "face": "long", "bowTie": true },
      "slotCost": 1,
      "bio": "Keeps the ledger, the loan files and the only key to the clock case. Has slept badly since 6 November.",
      "openingLine": "I have brought the ledger. I always bring the ledger.",
      "defaultPinReaction": "I had better not add anything to that. It is how mistakes get into files.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-06",
          "d23-p01",
          "d23-p02",
          "d23-p03"
        ],
        "reaction": "That is mine. I have nothing to add, and I would do it in pencil if I had."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "What will Miss Stroudmoor do if the guards go?",
          "response": "Send for the clock. She has put it in writing. She does not consent, she will not, and she is entitled to say so. I showed Fenwick the letter and he asked whether she might be brought round with a lunch. I have met her. The exhibition opens on 3 April and the clock is on the poster.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Ebbersley · The lender"
        },
        {
          "id": "p04-q02",
          "prompt": "Who gives out the codes for driving a robot?",
          "response": "Me or Ishbel, by telephone, one at a time. I gave one on 9 November for a map change. On the 7th Noel tried without one, because he wanted to show a visitor, and it would not move. I was content with that.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Ebbersley · Release codes"
        },
        {
          "id": "p04-q03",
          "prompt": "Where was the diving helmet during the first week of November?",
          "response": "On a bench in Harbour Street having its solder done. I drove it there on the 2nd with a seat belt round it and I drove it home on the 9th.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Ebbersley · The helmet"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d04-p04",
            "d12-p10",
            "d12-p12",
            "d22-p08",
            "d02-p06"
          ],
          "reaction": "Three hundred and twelve every night? The bell went out for a week, two loans came in, and then the helmet left. Yusra put the labels along the shelf edges. I have never known a helmet to be a shelf edge.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Ebbersley · Shown the object count",
          "early": {
            "questionId": "p04-q03",
            "reaction": "Three hundred and twelve is my own stocktake figure, so I was pleased to see it. It is not often that anything in this building agrees with me. I should be sorry to argue with it.",
            "reactionPinId": "p04-rp03",
            "reactionContextLabel": "Ebbersley · Shown the nightly count"
          }
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d16-p08"
          ],
          "reaction": "Yes, I saw the mark on the plinth. It was not there at half past five the evening before. I looked, because I had just signed for the thing.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Ebbersley · Shown the scuff"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Kezia Wrenshaw",
      "role": "Senior Operator",
      "organisation": "Gloamwright Systems Ltd",
      "location": "Remote room, Swindon",
      "look": { "skin": 4, "hair": "curls", "tone": "black", "top": "polo", "colour": "mint", "extra": "headset" },
      "slotCost": 2,
      "bio": "Twenty-nine. Asked for the night shift. Knows the telephone number of the Skarrow mess room by heart, for two reasons.",
      "openingLine": "You have met my dad, then. Is he eating?",
      "defaultPinReaction": "I’ve nothing to add to that one. I’m better with my board.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "What is the remote room like at three in the morning?",
          "response": "Quiet, and then not. A vending machine and a wall of little green squares. If two squares go red together I pick one.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "K. Wrenshaw · The night desk"
        },
        {
          "id": "p05-q02",
          "prompt": "How do you close an alert that the camera cannot settle?",
          "response": "I send the robot round again, or I ring the site. At the warehouses it just rings out and I send a keyholder. At Skarrow somebody always picks up. It is the best site I have.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "K. Wrenshaw · Closing an alert"
        },
        {
          "id": "p05-q03",
          "prompt": "Did anything unusual happen in Magazine C on 5 November?",
          "response": "The small robot stopped at bay 14 for a couple of minutes and went round. There is a menu for that. It has blocked path, low battery and lost. I chose blocked path.",
          "responsePinId": "p05-qp03",
          "responseContextLabel": "K. Wrenshaw · The night of the fifth"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d17-p03",
            "d17-p01",
            "d17-p07"
          ],
          "reaction": "Nights are one desk. They have been since I started. Desk 2 is where I put my coat.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "K. Wrenshaw · Shown the rota"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d11-p19",
            "d15-p16"
          ],
          "reaction": "He rang and said it smelled damp. I looked and it said 51.4, live, green. I told my own father he was wrong. What was it really?",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "K. Wrenshaw · Shown the ten o’clock call"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Yusra Qadirani",
      "role": "Robotics Lead",
      "organisation": "Gloamwright Systems Ltd",
      "location": "Swindon",
      "look": { "skin": 3, "hair": "long", "tone": "black", "top": "jumper", "colour": "orange" },
      "slotCost": 2,
      "bio": "Built the first robot in a garage and still calls it the good one. Answers the question you asked, and then stops.",
      "openingLine": "I can give you the short answer or the drawing. Which?",
      "defaultPinReaction": "I have nothing to add to that. I would have to look it up.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-12",
          "doc-22"
        ],
        "reaction": "That came from me. I have nothing to add to it."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "Who makes the part with the wheels?",
          "response": "Norrbakk, in Bodø. Good bases. Sindre there rings most weeks to ask how Skarrow is going.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Qadirani · The base units"
        },
        {
          "id": "p06-q02",
          "prompt": "Why did NF-1 keep reporting a man in Magazine B?",
          "response": "Because he was the shape of a man and nobody had marked him. It cannot tell felt from flannel. It compares the outline. I would leave it like that. The day it ignores a still person is the day the still person is real.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Qadirani · The still man"
        },
        {
          "id": "p06-q03",
          "prompt": "What happens to the robots in a power cut?",
          "response": "They go home and wait. We had one for real on 13 November, 27 minutes. The doors are yours and they stayed locked. Ours only read them.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Qadirani · Battery and doors"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d12-p11",
            "d16-p08",
            "d12-p15"
          ],
          "reaction": "Three times normal wheel load is it pushing on something. For a third of a second, so the strip did not count it. The counter wants half a second or you get one for every cable. I widened the bay on the 9th. I did wonder why I needed to.",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Qadirani · Shown the stop at C-14"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d12-p16",
            "d15-p36",
            "d15-p28",
            "d22-p11",
            "d15-p10",
            "d15-p14",
            "d15-p18",
            "d15-p22",
            "d15-p30",
            "d15-p38",
            "d15-p42",
            "d15-p46",
            "d12-p19"
          ],
          "reaction": "With the option to mark gaps off, the screen holds the last number it was given. It is one tick box. I left it off for the fitting so that it did not flash, and there was no second visit.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Qadirani · Shown the gateway gap"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d19-p09",
            "d19-p06"
          ],
          "reaction": "Yes, that is our Norrbakk, and that is Sindre. The two bases at Skarrow are still theirs. They invoice us when the customer signs. Nobody told me they had a testing company as well.",
          "reactionPinId": "p06-rp03",
          "reactionContextLabel": "Qadirani · Shown the company filing"
        },
        {
          "id": "p06-r04",
          "triggerPinIds": [
            "d12-p17",
            "d12-p14",
            "d20-p05",
            "d21-p08",
            "d12-p07"
          ],
          "reaction": "The dwell table comes with the warehouse edition and is on unless you turn it off. Speech is minutes only, from the microphone level. No words are kept. Your Mr Astbourne asked what it was, and then he asked for it weekly.",
          "reactionPinId": "p06-rp04",
          "reactionContextLabel": "Qadirani · Shown the tag times"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Fenwick Astbourne",
      "role": "Director of Operations",
      "organisation": "Skarrow Museums Trust",
      "location": "Harbour Street",
      "look": { "skin": 2, "hair": "fringe", "tone": "grey", "top": "suit", "colour": "brown", "specs": "square", "lines": true },
      "slotCost": 1,
      "bio": "Runs buildings, budgets and buckets. The buckets are for the roof. Found the supplier at a trade fair.",
      "openingLine": "Come in, mind the bucket. I have half an hour before the roofer.",
      "defaultPinReaction": "Nothing to add there. I do walls.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-20"
        ],
        "reaction": "That is my paper. I stand by the length of it, which is short."
      },
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "Who do you think started the clock?",
          "response": "I said it was convenient, and I should not have. I had been told by the supplier that nothing in there touched it, and that left a person. I have not worked out how a person would do it.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Astbourne · The clock theory"
        },
        {
          "id": "p07-q02",
          "prompt": "What if the committee wants the robots and the guards?",
          "response": "Then there is no paper. Gloamwright’s price is for both posts ending. If we keep even one guard, it is a different contract, it costs more than we spend now, and this committee cannot approve it. I would have to start again in the spring.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Astbourne · Cost of keeping guards"
        },
        {
          "id": "p07-q03",
          "prompt": "How was Larkholt chosen to evaluate the trial?",
          "response": "Caspian suggested them. He said they knew the equipment. It was included, so I did not look for another.",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Astbourne · Choosing the evaluator"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d20-p05",
            "d12-p14",
            "d21-p09",
            "d07-p03"
          ],
          "reaction": "It arrives on Monday mornings with the alerts. I thought it was allowed, since they sent it. No, I did not tell either of them. I see how that sounds.",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Astbourne · Shown the tag table"
        },
        {
          "id": "p07-r02",
          "triggerPinIds": [
            "d19-p09",
            "d19-p06"
          ],
          "reaction": "Norrbakk is the name on the crates the robots came in. I have two of them behind my desk. The label says on loan until contract. Caspian told me Larkholt knew the equipment. I did not ask him how.",
          "reactionPinId": "p07-rp02",
          "reactionContextLabel": "Astbourne · Shown the company record"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says its robots touched no object, case or shelf during the trial."
      },
      {
        "id": "c-02",
        "text": "The supplier says each patrol confirms that every object is in its place."
      },
      {
        "id": "c-03",
        "text": "The supplier says a person standing still will raise an alert."
      },
      {
        "id": "c-04",
        "text": "The supplier says its staff cannot drive a robot without a code from the museum."
      },
      {
        "id": "c-05",
        "text": "The supplier says seven of the 504 planned patrols stopped early."
      },
      {
        "id": "c-06",
        "text": "The supplier says the readings on the room screen are live."
      },
      {
        "id": "c-07",
        "text": "The supplier says a lost sensor shows as a gap and raises an alert."
      },
      {
        "id": "c-08",
        "text": "The supplier says Swindon can view the video and cannot copy it."
      },
      {
        "id": "c-09",
        "text": "The supplier says two operators are at their desks at every hour."
      },
      {
        "id": "c-10",
        "text": "The supplier says no operator watches more than eight sites."
      },
      {
        "id": "c-11",
        "text": "The supplier says its remote team closed every alert without museum staff."
      },
      {
        "id": "c-12",
        "text": "The supplier says a keyholder reaches the site within 45 minutes at any hour."
      },
      {
        "id": "c-13",
        "text": "The supplier says it reads the door record and cannot change it."
      },
      {
        "id": "c-14",
        "text": "The supplier says doors stay locked if the power fails."
      },
      {
        "id": "c-15",
        "text": "The supplier says it has no view on the knocking under the corridor."
      },
      {
        "id": "c-16",
        "text": "The supplier says it keeps no record about any member of staff."
      },
      {
        "id": "c-17",
        "text": "The supplier says the microphones on the robots are switched off."
      },
      {
        "id": "c-18",
        "text": "The supplier says video is kept on site and written over after 14 days."
      },
      {
        "id": "c-19",
        "text": "The supplier says the evaluator is independent and has no interest in the sale."
      },
      {
        "id": "c-20",
        "text": "The supplier says the service meets the conditions that lenders usually set."
      },
      {
        "id": "c-21",
        "text": "The supplier says it is owned by its founder and its staff."
      },
      {
        "id": "c-22",
        "text": "The supplier says guards wear a tag so that a robot slows down near them."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A robot came into contact with something in its care, and the log called it something else."
      },
      {
        "id": "e-02",
        "text": "Somebody opened Magazine C during the night and left it before the morning round."
      },
      {
        "id": "e-03",
        "text": "Noise from outside the depot was strong enough to disturb an object in Magazine C."
      },
      {
        "id": "e-04",
        "text": "The nightly count would stay the same if an object were taken away."
      },
      {
        "id": "e-05",
        "text": "An object left Magazine C in November and nobody wrote down where it went."
      },
      {
        "id": "e-06",
        "text": "An unknown person stood in Magazine B on several nights in October."
      },
      {
        "id": "e-07",
        "text": "A robot was driven from Swindon without the museum giving a code."
      },
      {
        "id": "e-08",
        "text": "For part of one night the figures on the screen did not come from the room."
      },
      {
        "id": "e-09",
        "text": "The sensors in Magazine C read too high, and the room was dry all night."
      },
      {
        "id": "e-10",
        "text": "The night of 10 November was damp in both magazines, and both alerts came late."
      },
      {
        "id": "e-11",
        "text": "Some shifts in the remote room have one operator where there should be two."
      },
      {
        "id": "e-12",
        "text": "Nights in the remote room have two operators, and some day shifts have only one."
      },
      {
        "id": "e-13",
        "text": "Most alerts were settled with the help of someone outside the remote team."
      },
      {
        "id": "e-14",
        "text": "Most alerts were settled by camera, and the guards heard about them the next day."
      },
      {
        "id": "e-15",
        "text": "A keyholder visit was counted as on time before the keyholder had reached the depot."
      },
      {
        "id": "e-16",
        "text": "A keyholder was sent to the wrong site, and the visit was left out of the average."
      },
      {
        "id": "e-17",
        "text": "The door record and the guard’s book disagree about a night in October."
      },
      {
        "id": "e-18",
        "text": "A power cut in November left the doors to the magazines unlocked."
      },
      {
        "id": "e-19",
        "text": "Somebody got into the drain from the sea and knocked on the hatch at night."
      },
      {
        "id": "e-20",
        "text": "The museum was sent figures about how each guard spent the night."
      },
      {
        "id": "e-21",
        "text": "A guard was recorded on video, and the file was kept for longer than 14 days."
      },
      {
        "id": "e-22",
        "text": "The evaluator’s main shareholder does business with the supplier."
      },
      {
        "id": "e-23",
        "text": "The evaluator wrote its statement without spending a night on the site."
      },
      {
        "id": "e-24",
        "text": "The fire alarm depends on the robots’ data link and would fail with it."
      },
      {
        "id": "e-25",
        "text": "A current loan asks for a kind of presence that the service does not provide."
      },
      {
        "id": "e-26",
        "text": "The lender of the clock has agreed in writing to the change in security."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Objects could be knocked or damaged at night, and lenders would be told nothing happened."
      },
      {
        "id": "m-02",
        "text": "An object could be taken, and the nightly report would still say it was there."
      },
      {
        "id": "m-03",
        "text": "Iron, wood and paper could sit in damp air for a whole night with no warning."
      },
      {
        "id": "m-04",
        "text": "Supplier staff could move a robot among the objects with nobody at the museum aware."
      },
      {
        "id": "m-05",
        "text": "Alerts could wait while the remote room deals with an emergency at another site."
      },
      {
        "id": "m-06",
        "text": "The trial does not show that the service works once the guards have gone."
      },
      {
        "id": "m-07",
        "text": "For hours at a time nobody could reach the depot, whatever the alarm was."
      },
      {
        "id": "m-08",
        "text": "An intruder could come through the drain and reach the magazines unseen."
      },
      {
        "id": "m-09",
        "text": "A guard could write up rounds that were never walked, and nobody would find out."
      },
      {
        "id": "m-10",
        "text": "The doors could be opened from Swindon by someone who does not work for the museum."
      },
      {
        "id": "m-11",
        "text": "Staff have been watched in secret, which breaks the museum’s data protection duties."
      },
      {
        "id": "m-12",
        "text": "Video of staff could be copied off the site and passed on to other companies."
      },
      {
        "id": "m-13",
        "text": "The committee could rely on a judgement from a party that gains from the sale."
      },
      {
        "id": "m-14",
        "text": "The museum could be tied to one maker for spare parts and repairs for three years."
      },
      {
        "id": "m-15",
        "text": "A fire could spread because the alarm company was never told about it."
      },
      {
        "id": "m-16",
        "text": "The saving could be smaller than promised, because keyholder calls are charged on top."
      },
      {
        "id": "m-17",
        "text": "Too many alerts from harmless things could lead operators to ignore a real one."
      },
      {
        "id": "m-18",
        "text": "The recorder in the mess room could fill up, and video of an incident could be lost."
      },
      {
        "id": "m-19",
        "text": "The museum could break a signed agreement, and a borrowed object could be withdrawn."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A museum employee stays on site every night, written into the contract, until every lender has agreed in writing to something else."
    },
    {
      "id": "k-02",
      "text": "A reading that has stopped is marked as stopped and raises an alert, shown by pulling a plug in front of us, before the paper chart comes down."
    },
    {
      "id": "k-03",
      "text": "Each object carries its own tag, and the nightly count must notice objects that we take away without warning, before it replaces our own count."
    },
    {
      "id": "k-04",
      "text": "Gloamwright aims to keep two operators on the night desk whenever its rota allows."
    },
    {
      "id": "k-05",
      "text": "Gloamwright uses information about our staff responsibly, and in line with good practice in its industry."
    },
    {
      "id": "k-06",
      "text": "Robots stay out of the storage bays until a repeat trial, watched by us, shows that one stops before it touches an object."
    },
    {
      "id": "k-07",
      "text": "The door system is replaced by one that stays locked in a power cut, tested by our own electrician before the contract starts."
    },
    {
      "id": "k-08",
      "text": "The drain under the corridor is sealed against intruders, and checked by a surveyor, before the contract starts."
    }
  ],
  "midweek": {
    "kind": "late_file",
    "requestId": "req-07",
    "email": {
      "subject": "The bench notebook pages have been copied",
      "body": [
        "Conservation keep their bench notebook on paper, and somebody had to stand at the copier with it. That is now done, so the pages are on the data room list with everything else.",
        "They cost the same as any file of that length. Whether they are worth your time is for you to judge."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
