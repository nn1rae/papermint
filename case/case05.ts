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
      "tileAccent": "mint",
      "portraitVariant": 2,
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
            "d14-p01"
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
            "d06-p27"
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 5,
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
          "reaction": "Forty-six minutes. That was the night I told it about Marian. My wife. They said it could not hear. I would not have said it to a thing that was counting.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "T. Wrenshaw · Shown the sitting figures"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d11-p18",
            "d12-p16",
            "d12-p19",
            "d22-p10"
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
      "tileAccent": "white",
      "portraitVariant": 3,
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
            "d12-p11",
            "d12-p12"
          ],
          "reaction": "Eleven minutes past three. Give me the notebook. Four o’clock to nine twenty-one is five hours twenty-one, and I looked at it at eight thirty-two. Well. Tell Dilys before you tell anyone else.",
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
            "d15-p01"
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
      "tileAccent": "coral",
      "portraitVariant": 6,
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
            "d16-p08",
            "d16-p06"
          ],
          "reaction": "Yes, I saw it. It was not there at half past five the evening before. I looked, because I had just signed for the thing.",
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 1,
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
      "tileAccent": "mint",
      "portraitVariant": 4,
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
            "d16-p06"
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
            "d22-p11"
          ],
          "reaction": "With that option off, the screen holds the last number it was given. It is one tick box. I left it off for the fitting so that it did not flash, and there was no second visit.",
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
            "d21-p08"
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
      "tileAccent": "amber",
      "portraitVariant": 5,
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
