import type { CaseDefinition } from '../src/engine/types';

export const CASE_07: CaseDefinition = {
  "id": "whimbrel-eiderdown-2027",
  "title": "The Whimbrel Stands in Snow",
  "clientOrganisation": "The Whimbrel Sleeping Car Company Ltd",
  "clientSector": "Overnight passenger rail",
  "supplierName": "Tallowgate Systems Ltd",
  "proposedService": "Eiderdown: cabin locks, passenger list, cabin bells, help alerts and stewards’ handhelds for one sleeper train",
  "dataHeldSummary": "Passenger names, cabins, stops and help needs for about 40 people a night, and 90 days of cabin door records",
  "contractValueSummary": "£186,000 over three years",
  "decisionDeadlineSummary": "Friday 12 February 2027, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "One train, six coaches named after birds, and a drift across the line at four in the morning. By breakfast an old friend of the railway had been found on a cabin floor, a silver stopwatch was missing, and a large stranger had walked through coach B in his socks. The night steward says that he answered the bell. The log says that he did too. Neither of them can explain why nobody came.",
  "managerName": "Honoria Skelbourne",
  "managerRole": "Chair",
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
      "08:00 PORRIDGE",
      "14:00 SIDINGS",
      "20:00 COCOA"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The Whimbrel",
      "kindLabel": "SLEEPER TRAIN · SIX COACHES",
      "city": "London to Skerravoe",
      "summary": "Walnut panels, thin walls and one good pan. Eleven of the lampshades match.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "Marl Lane Depot",
      "kindLabel": "SIDINGS · THREE TRACKS",
      "city": "London",
      "summary": "Where the train is swept, thawed and put back together.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "Achvannoch Loop",
      "kindLabel": "SIGNAL BOX · SINGLE LINE",
      "city": "The Highlands",
      "summary": "A stove, a signaller and a telephone that does not work.",
      "tileAccent": "white"
    },
    {
      "id": "place-04",
      "name": "Skerravoe Station",
      "kindLabel": "END OF THE LINE · PARCELS OFFICE",
      "city": "The far north coast",
      "summary": "One platform, one cat and seven left gloves.",
      "tileAccent": "mint"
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
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "The Whimbrel, and Whether to Sign",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "08 Feb 2027",
      "author": "Honoria Skelbourne",
      "fromRole": "Honoria Skelbourne, Chair",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Tallowgate Systems Ltd, Reading"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Eiderdown: cabin locks, passenger list, cabin bells, help alerts and stewards’ handhelds"
          }
        },
        {
          "label": "Start",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Start",
            "text": "Monday 1 March 2027, all four sleeping coaches"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 12 February 2027, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The train",
          "text": "We own one train. She is called the Whimbrel, she has six coaches named after birds, and three nights a week she goes from London to Skerravoe, where the railway gives up and the sea begins. My grandfather bought her by mistake. She has never made money, and nobody who works on her has ever left on purpose."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The pilot",
          "text": "Since November Tallowgate has had its system on three of our four sleeping coaches. The fourth still has brass keys and a bell board. If I sign on Friday, all four go over on the first of March, and the brass keys go to a scrap dealer who has already sent a van to look at them."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The snow",
          "text": "On the night of Thursday 14 January the train stood for more than four hours in a drift. Tallowgate’s report calls it “a valuable real-world test”. My passengers have used other words. One of them is eighty in June and spent part of that night on a floor."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The crew",
          "text": "I have been told that my night steward ignored her. I have also been told that he went through a passenger’s cabin. Murdo Haskellan has been with us for thirty-six years and has once been late, by a minute, for his own wedding. I find I cannot simply say “nonsense” to a printed log. I should like somebody who can read one."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The question",
          "text": "Tell me whether Tallowgate can be trusted with my passengers, and on what terms. Please do not be charmed by Rupert. He is very good at it. You may ask to see anything we have, including the things people keep in drawers."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Eiderdown",
      "subtitle": "Answers from Tallowgate Systems Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "01 Feb 2027",
      "author": "Damian Prowting",
      "respondentOrg": "Tallowgate Systems Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Damian Prowting, Managing Director, 1 February 2027. Correct to the best of my knowledge."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "BEL-01",
          "domain": "Cabin bells",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · BEL-01 question",
            "text": "What happens when a passenger presses the bell?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · BEL-01 response",
            "text": "The call goes to the steward who looks after that passenger’s coach. The cabin shows on the handheld."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · BEL-01 notes",
            "text": "Six steward calls out of ten are for hot-water bottles."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "BEL-02",
          "domain": "Cabin bells",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · BEL-02 question",
            "text": "What does it mean when a call is shown as accepted?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · BEL-02 response",
            "text": "That the steward has picked the call up on his or her own handheld and is on the way."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · BEL-02 notes",
            "text": "If nobody accepts within three minutes, the call goes to the train manager as well."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "ROL-01",
          "domain": "Passenger list",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · ROL-01 question",
            "text": "Can the crew see who is in the cabins?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · ROL-01 response",
            "text": "Yes. One press gives a roll call of everybody in a cabin at that moment."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · ROL-01 notes",
            "text": "Intended for emergencies. Unfitted coaches are counted by hand."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "LOK-01",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · LOK-01 question",
            "text": "How long does a guest card work?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · LOK-01 response",
            "text": "From the time it is handed over until the passenger leaves the train."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · LOK-01 notes",
            "text": "Two cards per cabin."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "LOK-02",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · LOK-02 question",
            "text": "What if your system stops altogether?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · LOK-02 response",
            "text": "The steward’s brass key opens any fitted cabin. No power is needed."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · LOK-02 notes",
            "text": "See the test statement for the N40 lock."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "LOK-03",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · LOK-03 question",
            "text": "Could a passenger be shut in?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · LOK-03 response",
            "text": "No. The inside handle is mechanical and always opens the door."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · LOK-03 notes",
            "text": "The outside doors of the train have nothing to do with us."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "LOK-04",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · LOK-04 question",
            "text": "Can anybody who is not on the train stop the locks from working?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · LOK-04 response",
            "text": "No. The locks run on the train and answer only to the train."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · LOK-04 notes",
            "text": "They will work in a tunnel, a cutting or a snowdrift."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "LOK-05",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · LOK-05 question",
            "text": "Do you record who opens a cabin?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · LOK-05 response",
            "text": "Every opening by card is recorded, staff cards included. Nobody can delete an entry."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · LOK-05 notes",
            "text": "The log is kept for 90 days."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "HLP-01",
          "domain": "Help alerts",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · HLP-01 question",
            "text": "What happens if a passenger changes cabin?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · HLP-01 response",
            "text": "The steward enters the move on the handheld and everything about the passenger moves too."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · HLP-01 notes",
            "text": "Help needs are taken from the booking."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "HLP-02",
          "domain": "Help alerts",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · HLP-02 question",
            "text": "How are wake-up alerts timed?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · HLP-02 response",
            "text": "From the position of the train. If the train is late, the alert is late."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · HLP-02 notes",
            "text": "Twenty minutes before the passenger’s stop."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "HND-01",
          "domain": "Handhelds",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · HND-01 question",
            "text": "What if a handheld goes missing?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · HND-01 response",
            "text": "It is blocked the same day. This has not happened: there are six and we have six."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · HND-01 notes",
            "text": "Each receives the passenger list at 19:00 before departure."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "PPL-01",
          "domain": "People",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · PPL-01 question",
            "text": "Does anyone on your team have ties with the operator?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · PPL-01 response",
            "text": "Yes. Our onboard engineer has relatives in the crew. This was declared before the pilot."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · PPL-01 notes",
            "text": "Names were given to Mr Stavingley."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "The Whimbrel from End to End",
      "subtitle": "Coaches and Eiderdown equipment, as fitted",
      "categoryLabel": "TRAIN PLAN",
      "date": "07 Dec 2026",
      "author": "Nerys Tobbington",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "The Whimbrel, engine end at the top. Redrawn 7 December 2026 after the third coach was fitted. N. Tobbington, Marl Lane."
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 520,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone VAN END",
          "label": "VAN END",
          "sublabel": "Behind the engine",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 480
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone COACHES",
          "label": "COACHES",
          "sublabel": "In their usual order",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 480
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone IN THE COACH",
          "label": "IN THE COACH",
          "sublabel": "What is fitted",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 480
        }
      ],
      "nodes": [
        {
          "id": "n-av",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box A · Avocet",
          "label": "A · Avocet",
          "sublabel": "Seats, van, crew",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-lap",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Van laptop",
          "label": "Van laptop",
          "sublabel": "10.44.6.21",
          "nodeType": "ops",
          "x": 30,
          "y": 156,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-box",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Eiderdown box",
          "label": "Eiderdown box",
          "sublabel": "10.44.6.1",
          "nodeType": "compute",
          "x": 30,
          "y": 240,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-dor",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Outside doors",
          "label": "Outside doors",
          "sublabel": "Manager’s own panel",
          "nodeType": "edge",
          "x": 30,
          "y": 324,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-smo",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Smoke alarms",
          "label": "Smoke alarms",
          "sublabel": "Wired coach by coach",
          "nodeType": "edge",
          "x": 30,
          "y": 408,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box B · Bittern",
          "label": "B · Bittern",
          "sublabel": "Six cabins",
          "nodeType": "client",
          "x": 376,
          "y": 72,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-c",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box C · Curlew",
          "label": "C · Curlew",
          "sublabel": "Six cabins",
          "nodeType": "client",
          "x": 376,
          "y": 156,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-d",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box D · Dotterel",
          "label": "D · Dotterel",
          "sublabel": "Club car, kitchen",
          "nodeType": "client",
          "x": 376,
          "y": 240,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-e",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box E · Eider",
          "label": "E · Eider",
          "sublabel": "Six cabins",
          "nodeType": "client",
          "x": 376,
          "y": 324,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-f",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box F · Fulmar",
          "label": "F · Fulmar",
          "sublabel": "Six cabins",
          "nodeType": "client",
          "x": 376,
          "y": 408,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-kb",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Bittern kit",
          "label": "Bittern kit",
          "sublabel": "6 locks, 6 pushes",
          "nodeType": "data",
          "x": 742,
          "y": 72,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-kc",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Curlew kit",
          "label": "Curlew kit",
          "sublabel": "Brass keys, bell board",
          "nodeType": "data",
          "x": 742,
          "y": 156,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-kd",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Kitchen screen",
          "label": "Kitchen screen",
          "sublabel": "Breakfast orders",
          "nodeType": "data",
          "x": 742,
          "y": 240,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-ke",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Eider kit",
          "label": "Eider kit",
          "sublabel": "6 locks, 6 pushes",
          "nodeType": "data",
          "x": 742,
          "y": 324,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-kf",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Fulmar kit",
          "label": "Fulmar kit",
          "sublabel": "6 locks, 6 pushes",
          "nodeType": "data",
          "x": 742,
          "y": 408,
          "width": 208,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link radio",
          "fromNodeId": "n-box",
          "toNodeId": "n-d",
          "label": "Train radio",
          "protocol": "All fitted coaches"
        },
        {
          "id": "e-02",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link Bittern",
          "fromNodeId": "n-b",
          "toNodeId": "n-kb",
          "label": "Fitted",
          "protocol": "Nov 2026"
        },
        {
          "id": "e-03",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Link Curlew",
          "fromNodeId": "n-c",
          "toNodeId": "n-kc",
          "label": "Not fitted",
          "protocol": "As built"
        },
        {
          "id": "e-04",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link kitchen",
          "fromNodeId": "n-d",
          "toNodeId": "n-kd",
          "label": "Screen",
          "protocol": "One way"
        },
        {
          "id": "e-05",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link Eider",
          "fromNodeId": "n-e",
          "toNodeId": "n-ke",
          "label": "Fitted",
          "protocol": "Nov 2026"
        },
        {
          "id": "e-06",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link Fulmar",
          "fromNodeId": "n-f",
          "toNodeId": "n-kf",
          "label": "Fitted",
          "protocol": "Dec 2026"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p26",
          "contextLabel": "Plan · Note on doors",
          "text": "Outside doors and smoke alarms are ours and stay ours. Neither is joined to the Eiderdown box. I checked twice, once with a torch."
        },
        {
          "pinId": "d03-p27",
          "contextLabel": "Plan · Note on kitchen",
          "text": "The kitchen has gas. The screen is the only thing in there that needs a plug."
        },
        {
          "pinId": "d03-p28",
          "contextLabel": "Plan · Note on cabins",
          "text": "Cabins are numbered 1 to 6 from the engine end. 1 to 3 have the good mattresses."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "register",
      "code": "TIME-04",
      "title": "Working Timetable: Northbound",
      "subtitle": "Sundays, Tuesdays and Thursdays",
      "categoryLabel": "WORKING TIMETABLE",
      "date": "13 Dec 2026",
      "author": "Whimbrel Operations",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Times · Heading",
        "text": "Booked times for the train that leaves London in the evening. Times after midnight belong to the next day."
      },
      "columns": [
        "Place",
        "Arrive",
        "Leave",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Times · London place",
              "text": "London"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Times · London arrive",
              "text": "–"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "Times · London leave",
              "text": "20:15"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "Times · London remarks",
              "text": "Boarding from 19:20"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p06",
              "contextLabel": "Times · Crewe place",
              "text": "Crewe"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Times · Crewe arrive",
              "text": "22:05"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Times · Crewe leave",
              "text": "22:10"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Times · Crewe remarks",
              "text": "Passengers join"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Times · Carlisle place",
              "text": "Carlisle"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Times · Carlisle arrive",
              "text": "00:18"
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Times · Carlisle leave",
              "text": "00:22"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Times · Carlisle remarks",
              "text": "Change of driver. No passengers."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Times · Perth place",
              "text": "Perth"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Times · Perth arrive",
              "text": "03:02"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Times · Perth leave",
              "text": "03:10"
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "Times · Perth remarks",
              "text": "Milk, papers"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p18",
              "contextLabel": "Times · Achvannoch place",
              "text": "Achvannoch loop"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Times · Achvannoch arrive",
              "text": "–"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "Times · Achvannoch leave",
              "text": "04:05 pass"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Times · Achvannoch remarks",
              "text": "Signal box. Single line beyond."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "Times · Kinlorran place",
              "text": "Kinlorran"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "Times · Kinlorran arrive",
              "text": "05:48"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "Times · Kinlorran leave",
              "text": "05:52"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Times · Kinlorran remarks",
              "text": "Passengers leave. Short platform."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p26",
              "contextLabel": "Times · Inverness place",
              "text": "Inverness"
            },
            {
              "pinId": "d04-p27",
              "contextLabel": "Times · Inverness arrive",
              "text": "07:05"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "Times · Inverness leave",
              "text": "07:20"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "Times · Inverness remarks",
              "text": "Passengers leave. Water, gas."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p30",
              "contextLabel": "Times · Skerravoe place",
              "text": "Skerravoe"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "Times · Skerravoe arrive",
              "text": "10:55"
            },
            {
              "pinId": "d04-p32",
              "contextLabel": "Times · Skerravoe leave",
              "text": "–"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "Times · Skerravoe remarks",
              "text": "End of the line"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "register",
      "code": "BERTH-05",
      "title": "Berth List, 14 January 2027",
      "subtitle": "Sleeping coaches, printed in London at 19:00",
      "categoryLabel": "BERTH LIST",
      "date": "14 Jan 2027",
      "author": "Whimbrel Berth Office",
      "headerNotePin": {
        "pinId": "d05-p01",
        "contextLabel": "Berths · Heading",
        "text": "Stewards: Agnes Purvey, coach B and the seats in A. Murdo Haskellan, coaches C and E. Dougie Lamberwick, coach F. Nine passengers in the seats, not listed here."
      },
      "columns": [
        "Cabin",
        "Passenger",
        "Going to",
        "Note"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Berths · B1 cabin",
              "text": "B1"
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Berths · B1 name",
              "text": "Mr and Mrs Tulloch"
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Berths · B1 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Berths · B1 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d05-p06",
              "contextLabel": "Berths · B2 cabin",
              "text": "B2"
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Berths · B2 name",
              "text": "Miss Dacrewood"
            },
            {
              "pinId": "d05-p08",
              "contextLabel": "Berths · B2 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Berths · B2 note",
              "text": "Regular"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d05-p10",
              "contextLabel": "Berths · B3 cabin",
              "text": "B3"
            },
            {
              "pinId": "d05-p11",
              "contextLabel": "Berths · B3 name",
              "text": "Not sold"
            },
            {
              "pinId": "d05-p12",
              "contextLabel": "Berths · B3 stop",
              "text": "–"
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Berths · B3 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d05-p14",
              "contextLabel": "Berths · B4 cabin",
              "text": "B4"
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Berths · B4 name",
              "text": "Dr Amesbury"
            },
            {
              "pinId": "d05-p16",
              "contextLabel": "Berths · B4 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p17",
              "contextLabel": "Berths · B4 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d05-p18",
              "contextLabel": "Berths · B5 cabin",
              "text": "B5"
            },
            {
              "pinId": "d05-p19",
              "contextLabel": "Berths · B5 name",
              "text": "Mrs Kettleby"
            },
            {
              "pinId": "d05-p20",
              "contextLabel": "Berths · B5 stop",
              "text": "Kinlorran"
            },
            {
              "pinId": "d05-p21",
              "contextLabel": "Berths · B5 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d05-p22",
              "contextLabel": "Berths · B6 cabin",
              "text": "B6"
            },
            {
              "pinId": "d05-p23",
              "contextLabel": "Berths · B6 name",
              "text": "Mr Vane"
            },
            {
              "pinId": "d05-p24",
              "contextLabel": "Berths · B6 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p25",
              "contextLabel": "Berths · B6 note",
              "text": "Early riser"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d05-p26",
              "contextLabel": "Berths · C1 cabin",
              "text": "C1"
            },
            {
              "pinId": "d05-p27",
              "contextLabel": "Berths · C1 name",
              "text": "Mr and Mrs Pargeter"
            },
            {
              "pinId": "d05-p28",
              "contextLabel": "Berths · C1 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p29",
              "contextLabel": "Berths · C1 note",
              "text": "Honeymoon"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d05-p30",
              "contextLabel": "Berths · C2 cabin",
              "text": "C2"
            },
            {
              "pinId": "d05-p31",
              "contextLabel": "Berths · C2 name",
              "text": "Revd Loame"
            },
            {
              "pinId": "d05-p32",
              "contextLabel": "Berths · C2 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p33",
              "contextLabel": "Berths · C2 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d05-p34",
              "contextLabel": "Berths · C3 cabin",
              "text": "C3"
            },
            {
              "pinId": "d05-p35",
              "contextLabel": "Berths · C3 name",
              "text": "Ms Hallam"
            },
            {
              "pinId": "d05-p36",
              "contextLabel": "Berths · C3 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p37",
              "contextLabel": "Berths · C3 note",
              "text": "Joins at Crewe"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d05-p38",
              "contextLabel": "Berths · C4 cabin",
              "text": "C4"
            },
            {
              "pinId": "d05-p39",
              "contextLabel": "Berths · C4 name",
              "text": "Mr Strang"
            },
            {
              "pinId": "d05-p40",
              "contextLabel": "Berths · C4 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p41",
              "contextLabel": "Berths · C4 note",
              "text": "Joins at Crewe"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d05-p42",
              "contextLabel": "Berths · C5 cabin",
              "text": "C5"
            },
            {
              "pinId": "d05-p43",
              "contextLabel": "Berths · C5 name",
              "text": "Mrs Whitlow"
            },
            {
              "pinId": "d05-p44",
              "contextLabel": "Berths · C5 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p45",
              "contextLabel": "Berths · C5 note",
              "text": "Two pillows"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d05-p46",
              "contextLabel": "Berths · C6 cabin",
              "text": "C6"
            },
            {
              "pinId": "d05-p47",
              "contextLabel": "Berths · C6 name",
              "text": "Not sold"
            },
            {
              "pinId": "d05-p48",
              "contextLabel": "Berths · C6 stop",
              "text": "–"
            },
            {
              "pinId": "d05-p49",
              "contextLabel": "Berths · C6 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d05-p50",
              "contextLabel": "Berths · E1 cabin",
              "text": "E1"
            },
            {
              "pinId": "d05-p51",
              "contextLabel": "Berths · E1 name",
              "text": "Mr and Mrs Fennick"
            },
            {
              "pinId": "d05-p52",
              "contextLabel": "Berths · E1 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p53",
              "contextLabel": "Berths · E1 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d05-p54",
              "contextLabel": "Berths · E2 cabin",
              "text": "E2"
            },
            {
              "pinId": "d05-p55",
              "contextLabel": "Berths · E2 name",
              "text": "Not to be let"
            },
            {
              "pinId": "d05-p56",
              "contextLabel": "Berths · E2 stop",
              "text": "–"
            },
            {
              "pinId": "d05-p57",
              "contextLabel": "Berths · E2 note",
              "text": "Bell push, reported 6 January"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d05-p58",
              "contextLabel": "Berths · E3 cabin",
              "text": "E3"
            },
            {
              "pinId": "d05-p59",
              "contextLabel": "Berths · E3 name",
              "text": "Miss Ruddle"
            },
            {
              "pinId": "d05-p60",
              "contextLabel": "Berths · E3 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p61",
              "contextLabel": "Berths · E3 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d05-p62",
              "contextLabel": "Berths · E4 cabin",
              "text": "E4"
            },
            {
              "pinId": "d05-p63",
              "contextLabel": "Berths · E4 name",
              "text": "Mr Nuttersall"
            },
            {
              "pinId": "d05-p64",
              "contextLabel": "Berths · E4 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p65",
              "contextLabel": "Berths · E4 note",
              "text": "Times trains"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d05-p66",
              "contextLabel": "Berths · E5 cabin",
              "text": "E5"
            },
            {
              "pinId": "d05-p67",
              "contextLabel": "Berths · E5 name",
              "text": "Not sold"
            },
            {
              "pinId": "d05-p68",
              "contextLabel": "Berths · E5 stop",
              "text": "–"
            },
            {
              "pinId": "d05-p69",
              "contextLabel": "Berths · E5 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d05-p70",
              "contextLabel": "Berths · E6 cabin",
              "text": "E6"
            },
            {
              "pinId": "d05-p71",
              "contextLabel": "Berths · E6 name",
              "text": "Mr Corley"
            },
            {
              "pinId": "d05-p72",
              "contextLabel": "Berths · E6 stop",
              "text": "Kinlorran"
            },
            {
              "pinId": "d05-p73",
              "contextLabel": "Berths · E6 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d05-p74",
              "contextLabel": "Berths · F1 cabin",
              "text": "F1"
            },
            {
              "pinId": "d05-p75",
              "contextLabel": "Berths · F1 name",
              "text": "Mr and Mrs Abbs"
            },
            {
              "pinId": "d05-p76",
              "contextLabel": "Berths · F1 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p77",
              "contextLabel": "Berths · F1 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d05-p78",
              "contextLabel": "Berths · F2 cabin",
              "text": "F2"
            },
            {
              "pinId": "d05-p79",
              "contextLabel": "Berths · F2 name",
              "text": "Mr Pennistrand"
            },
            {
              "pinId": "d05-p80",
              "contextLabel": "Berths · F2 stop",
              "text": "Kinlorran"
            },
            {
              "pinId": "d05-p81",
              "contextLabel": "Berths · F2 note",
              "text": "Deaf. Wake in person."
            }
          ]
        },
        {
          "rowId": "r-21",
          "cells": [
            {
              "pinId": "d05-p82",
              "contextLabel": "Berths · F3 cabin",
              "text": "F3"
            },
            {
              "pinId": "d05-p83",
              "contextLabel": "Berths · F3 name",
              "text": "Miss Oduya"
            },
            {
              "pinId": "d05-p84",
              "contextLabel": "Berths · F3 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p85",
              "contextLabel": "Berths · F3 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-22",
          "cells": [
            {
              "pinId": "d05-p86",
              "contextLabel": "Berths · F4 cabin",
              "text": "F4"
            },
            {
              "pinId": "d05-p87",
              "contextLabel": "Berths · F4 name",
              "text": "Mr Lyle"
            },
            {
              "pinId": "d05-p88",
              "contextLabel": "Berths · F4 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p89",
              "contextLabel": "Berths · F4 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-23",
          "cells": [
            {
              "pinId": "d05-p90",
              "contextLabel": "Berths · F5 cabin",
              "text": "F5"
            },
            {
              "pinId": "d05-p91",
              "contextLabel": "Berths · F5 name",
              "text": "Mr Garrow"
            },
            {
              "pinId": "d05-p92",
              "contextLabel": "Berths · F5 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p93",
              "contextLabel": "Berths · F5 note",
              "text": "Heart tablets at noon"
            }
          ]
        },
        {
          "rowId": "r-24",
          "cells": [
            {
              "pinId": "d05-p94",
              "contextLabel": "Berths · F6 cabin",
              "text": "F6"
            },
            {
              "pinId": "d05-p95",
              "contextLabel": "Berths · F6 name",
              "text": "Mr Beck"
            },
            {
              "pinId": "d05-p96",
              "contextLabel": "Berths · F6 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p97",
              "contextLabel": "Berths · F6 note",
              "text": "–"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "notes",
      "code": "PILOT-06",
      "title": "Eiderdown: The Winter Pilot",
      "subtitle": "Report by Tallowgate Systems, for the Chair",
      "categoryLabel": "SUPPLIER REPORT",
      "date": "29 Jan 2027",
      "author": "Damian Prowting",
      "meetingLocation": "Reading",
      "attendeesPin": {
        "pinId": "d06-p01",
        "contextLabel": "Pilot · Coverage",
        "text": "Three coaches: Bittern from 12 November 2026, Eider from 19 November, Fulmar from 3 December. Figures up to 28 January 2027."
      },
      "agendaItems": [
        {
          "heading": "The winter in brief",
          "entries": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Pilot · Calls",
              "text": "1,204 cabin calls, of which 1,187 were accepted within three minutes. Guests describe the bell as “prompt” and “rather sweet”."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Pilot · Lost keys",
              "text": "No passenger on a fitted coach has lost a card. Curlew lost three brass keys, one of them inside a trout."
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Pilot · Breakfast",
              "text": "Breakfast orders now reach the kitchen screen by themselves. The chef has asked us to turn the screen off and we are looking into why."
            }
          ]
        },
        {
          "heading": "14 January: a valuable real-world test",
          "entries": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Pilot · Snow standing",
              "text": "The train stood in snow for more than four hours. Eiderdown ran throughout."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Pilot · Snow refusals",
              "text": "There were eleven card refusals. All are put down to the cold, which weakens batteries."
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Pilot · Snow calls",
              "text": "Some bells rang and nobody was found to have rung them. This is typical of a push that sticks, and the steward recorded a fault."
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Pilot · Snow roll",
              "text": "At the train manager’s request a roll call was sent within four seconds. Every passenger was accounted for."
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Pilot · Snow complaint",
              "text": "We understand that one guest feels she was not attended to. We have no record of a call from her cabin and suggest this is a staffing matter."
            }
          ]
        },
        {
          "heading": "Looking ahead",
          "entries": [
            {
              "pinId": "d06-p10",
              "contextLabel": "Pilot · Fourth coach",
              "text": "We recommend fitting Curlew by 1 March and retiring the brass keys on the same day."
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Pilot · Later",
              "text": "A version of the bell that plays birdsong is available at no extra cost."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d06-p12",
          "contextLabel": "Pilot · Next step",
          "text": "Contract to be signed by Friday 12 February to hold the fitting dates."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "certificate",
      "code": "TEST-07",
      "title": "Statement of Test: N40 Cabin Lock",
      "subtitle": "Supplied by Tallowgate with the questionnaire",
      "categoryLabel": "TEST STATEMENT",
      "date": "18 Sep 2026",
      "author": "Corbeck Test House",
      "issuerName": "Corbeck Test House",
      "standardTitle": "Cabin lock, type N40: strength, cold and opening without power",
      "certificateNumberPin": {
        "pinId": "d07-p01",
        "contextLabel": "Test · Number",
        "text": "CTH-4471, issued 18 September 2026"
      },
      "registeredEntityPin": {
        "pinId": "d07-p02",
        "contextLabel": "Test · Maker",
        "text": "Tannegg Schliesstechnik GmbH, Austria"
      },
      "scopeStatementPin": {
        "pinId": "d07-p03",
        "contextLabel": "Test · Scope",
        "text": "One N40 lock body with key barrel, on a test door. Opened 20,000 times by card and 500 times by key."
      },
      "coveredLocationsPin": {
        "pinId": "d07-p04",
        "contextLabel": "Test · Cold test",
        "text": "Held at minus 20 degrees for 48 hours on a 22-volt supply. No card was refused."
      },
      "validityDatesPin": {
        "pinId": "d07-p05",
        "contextLabel": "Test · Without power",
        "text": "With the supply cut, the key turned the lock every time. The inside handle opened the door every time."
      },
      "accreditationNotePin": {
        "pinId": "d07-p06",
        "contextLabel": "Test · Limits",
        "text": "These results are for the sample supplied. The test house has not seen the locks fitted to any train."
      },
      "signatory": "For Corbeck Test House"
    },
    {
      "id": "doc-08",
      "kind": "orgchart",
      "code": "PEOPLE-08",
      "title": "Who Is Who on the Whimbrel",
      "subtitle": "Crew for the night of 14 January, and others",
      "categoryLabel": "STAFF CHART",
      "date": "11 Jan 2027",
      "author": "Whimbrel Operations",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "People · Heading",
        "text": "The Whimbrel Sleeping Car Company Ltd. One train, nineteen employees, one cat at Skerravoe."
      },
      "nodes": [
        {
          "id": "n-1",
          "pinId": "d08-p02",
          "contextLabel": "People · Honoria Skelbourne",
          "roleTitle": "Chair",
          "holderName": "Honoria Skelbourne",
          "department": "The company",
          "meta": "Has the last word",
          "tier": 0
        },
        {
          "id": "n-2",
          "pinId": "d08-p03",
          "contextLabel": "People · Rupert Stavingley",
          "roleTitle": "Operations Director",
          "holderName": "Rupert Stavingley",
          "department": "London office",
          "meta": "Joined 2025. Brought in Eiderdown.",
          "parentId": "n-1",
          "tier": 1
        },
        {
          "id": "n-3",
          "pinId": "d08-p04",
          "contextLabel": "People · Effie Carrowdale",
          "roleTitle": "Train Manager",
          "holderName": "Effie Carrowdale",
          "department": "On board",
          "meta": "In charge of the train once it moves",
          "parentId": "n-2",
          "tier": 2
        },
        {
          "id": "n-4",
          "pinId": "d08-p05",
          "contextLabel": "People · Nerys Tobbington",
          "roleTitle": "Carriage Fitter",
          "holderName": "Nerys Tobbington",
          "department": "Marl Lane depot, London",
          "meta": "Makes up the train",
          "parentId": "n-2",
          "tier": 2
        },
        {
          "id": "n-5",
          "pinId": "d08-p06",
          "contextLabel": "People · Murdo Haskellan",
          "roleTitle": "Night Steward",
          "holderName": "Murdo Haskellan",
          "department": "On board",
          "meta": "Coaches C and E. Thirty-six years.",
          "parentId": "n-3",
          "tier": 3
        },
        {
          "id": "n-6",
          "pinId": "d08-p07",
          "contextLabel": "People · Agnes Purvey",
          "roleTitle": "Night Steward",
          "holderName": "Agnes Purvey",
          "department": "On board",
          "meta": "Coach B and the seats",
          "parentId": "n-3",
          "tier": 3
        },
        {
          "id": "n-7",
          "pinId": "d08-p08",
          "contextLabel": "People · Dougie Lamberwick",
          "roleTitle": "Night Steward",
          "holderName": "Dougie Lamberwick",
          "department": "On board",
          "meta": "Coach F. Joined in October.",
          "parentId": "n-3",
          "tier": 3
        },
        {
          "id": "n-8",
          "pinId": "d08-p09",
          "contextLabel": "People · Casimir Threddle",
          "roleTitle": "Chef",
          "holderName": "Casimir Threddle",
          "department": "On board",
          "meta": "Club car. Do not touch the good pan.",
          "parentId": "n-3",
          "tier": 3
        },
        {
          "id": "n-9",
          "pinId": "d08-p10",
          "contextLabel": "People · Isla Carrowdale",
          "roleTitle": "Onboard Engineer",
          "holderName": "Isla Carrowdale",
          "department": "Tallowgate Systems",
          "meta": "Rides with the pilot. Sits in the van.",
          "parentId": "n-2",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p11",
          "contextLabel": "People · Note on visitors",
          "text": "Suppliers on the train answer to the train manager, wherever their wages come from."
        },
        {
          "pinId": "d08-p12",
          "contextLabel": "People · Note on the cat",
          "text": "The cat is not on the payroll. It is on the insurance."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "policy",
      "code": "RULES-09",
      "title": "Night Rules",
      "subtitle": "For everyone who works after ten o’clock",
      "categoryLabel": "COMPANY RULES",
      "date": "02 Nov 2026",
      "author": "Effie Carrowdale",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "contextLabel": "Rules · Version",
          "text": "Fourteenth edition, 2 November 2026"
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "contextLabel": "Rules · Owner",
          "text": "Train Manager"
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "contextLabel": "Rules · Review",
          "text": "When somebody does something new"
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "contextLabel": "Rules · Circulation",
          "text": "Crew, and any supplier riding with us"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Coaches and cabins",
          "clauses": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Rules · Rule on letters",
              "text": "Letters run A to F from the engine and hang in the windows. A passenger should not have to know a bird."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Rules · Rule on keys",
              "text": "Every steward carries the brass key at all times, fitted coach or not."
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Rules · Rule on moves",
              "text": "A steward may move a passenger to a better cabin in his or her own coaches. Write it in your notebook."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Passengers",
          "clauses": [
            {
              "pinId": "d09-p08",
              "contextLabel": "Rules · Rule on help",
              "text": "A passenger who needs waking in person is woken in person. A knock is not a person."
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Rules · Rule on entering",
              "text": "Do not go into a cabin while the passenger is out, unless a doctor, a fire or the train manager requires it."
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Rules · Rule on finding",
              "text": "Anything found goes to the parcels office at Skerravoe and into the ledger, with the bird and the cabin."
            }
          ]
        },
        {
          "number": "3",
          "heading": "The train",
          "clauses": [
            {
              "pinId": "d09-p11",
              "contextLabel": "Rules · Rule on snow",
              "text": "If we stand for an hour, the club car opens and cocoa is free. If the train manager sends for hot food for snow crews, they eat what passengers eat."
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "Rules · Rule on whisky",
              "text": "One bottle each winter may be given to a signal box. The train manager signs for it."
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Rules · Rule on family",
              "text": "Relatives may work the same train if they have told the company in writing."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d09-p14",
          "contextLabel": "Rules · Change",
          "text": "Fourteenth edition: added “fitted coach or not” to the rule on keys, after a discussion."
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "email",
      "code": "POST-10",
      "title": "Four Letters About One Night",
      "subtitle": "Sent to the Chair after 14 January",
      "categoryLabel": "PASSENGER LETTERS",
      "date": "25 Jan 2027",
      "author": "Chair’s office",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Miss P. Dacrewood",
          "to": "The Chair",
          "sentAt": "18 Jan 2027",
          "subject": "A small matter",
          "headerPin": {
            "pinId": "d10-p01",
            "contextLabel": "Letters · Dacrewood heading",
            "text": "By post, blue ink"
          },
          "bodyParagraphs": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Letters · Dacrewood thanks",
              "text": "Thank you for the flowers. The hip is only bruised and I am told the colour is magnificent."
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Letters · Dacrewood the bell",
              "text": "You ask what happened. I got up for a glass of water in B2 after the train had stopped, and I went down. I rang the bell, and I am afraid nobody came. At twenty-five to seven Mr Threddle knocked with cocoa and found me."
            },
            {
              "pinId": "d10-p04",
              "contextLabel": "Letters · Dacrewood blame",
              "text": "I do not want anybody blamed, least of all Mr Haskellan. He was not my steward that night, though I had rather hoped he would be."
            }
          ],
          "signature": "Philomena Dacrewood"
        },
        {
          "messageId": "m-02",
          "from": "Mr E. Nuttersall",
          "to": "The Chair",
          "sentAt": "19 Jan 2027",
          "subject": "THEFT OF A STOPWATCH",
          "headerPin": {
            "pinId": "d10-p05",
            "contextLabel": "Letters · Nuttersall heading",
            "text": "By email, marked urgent three times"
          },
          "bodyParagraphs": [
            {
              "pinId": "d10-p06",
              "contextLabel": "Letters · Nuttersall times",
              "text": "I left cabin E4 at 04:52 and reached the club car at 04:54. I returned to my cabin at 07:16. These times are exact. That is rather the point."
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Letters · Nuttersall loss",
              "text": "My silver stopwatch, with which I have timed trains since 1981, was on the bed when I left. When I came back it was gone."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Letters · Nuttersall demand",
              "text": "Mr Stavingley tells me that the lock record shows E4 being opened with a steward’s card while I was out. I should like to know what the steward has to say."
            }
          ],
          "signature": "Everard Nuttersall"
        },
        {
          "messageId": "m-03",
          "from": "Mrs J. Kettleby",
          "to": "The Chair",
          "sentAt": "20 Jan 2027",
          "subject": "The man in the corridor",
          "headerPin": {
            "pinId": "d10-p09",
            "contextLabel": "Letters · Kettleby heading",
            "text": "By post, on hotel paper"
          },
          "bodyParagraphs": [
            {
              "pinId": "d10-p10",
              "contextLabel": "Letters · Kettleby the card",
              "text": "My door card stopped working in the morning, with my teeth on the other side of the door."
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Letters · Kettleby the socks",
              "text": "I waited a good quarter of an hour for Agnes. While I stood there a very large man I had not seen all night walked past me in his socks, eating a sausage. He said “Morning, hen.” Nobody has been able to tell me who he was."
            }
          ],
          "signature": "Joan Kettleby"
        },
        {
          "messageId": "m-04",
          "from": "Mr I. Pennistrand",
          "to": "The Chair",
          "sentAt": "22 Jan 2027",
          "subject": "Kinlorran",
          "headerPin": {
            "pinId": "d10-p12",
            "contextLabel": "Letters · Pennistrand heading",
            "text": "By email"
          },
          "bodyParagraphs": [
            {
              "pinId": "d10-p13",
              "contextLabel": "Letters · Pennistrand the stop",
              "text": "I am deaf. I said so when I booked, and I was promised that somebody would touch my shoulder before Kinlorran. I woke when the train was standing in Inverness."
            },
            {
              "pinId": "d10-p14",
              "contextLabel": "Letters · Pennistrand the daughter",
              "text": "My daughter was on the platform at Kinlorran with a flask. The train manager got me a taxi back and was very decent about it. I would still like to know who was meant to wake me."
            }
          ],
          "signature": "Ivor Pennistrand"
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "log",
      "code": "BELL-11",
      "title": "Bell and Alert Log",
      "subtitle": "Night of 14 to 15 January 2027",
      "categoryLabel": "SYSTEM LOG",
      "date": "15 Jan 2027",
      "author": "Eiderdown",
      "systemName": "Eiderdown bells and alerts",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "Bells · Window",
        "text": "14 January 2027 19:00 to 15 January 2027 15:30. Cabins as they appear on the handheld."
      },
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "Bells · 21:18",
          "timestamp": "14 Jan 21:18",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Call",
          "target": "F1",
          "outcome": "Accepted 21:19",
          "detail": "Closed 21:24. Hot-water bottle."
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "Bells · 22:31",
          "timestamp": "14 Jan 22:31",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Move",
          "target": "F2 to E5",
          "outcome": "Saved",
          "detail": "Pennistrand. Heater in F2."
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "Bells · 23:05",
          "timestamp": "14 Jan 23:05",
          "actor": "Murdo Haskellan",
          "sourceIp": "10.44.6.42",
          "action": "Call",
          "target": "E1",
          "outcome": "Accepted 23:06",
          "detail": "Closed 23:12. Nobody wanted anything."
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "Bells · 23:26",
          "timestamp": "14 Jan 23:26",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Call",
          "target": "F6",
          "outcome": "Accepted 23:27",
          "detail": "Closed 23:33. Wanted to know where we were."
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "Bells · 00:51",
          "timestamp": "15 Jan 00:51",
          "actor": "Agnes Purvey",
          "sourceIp": "10.44.6.44",
          "action": "Call",
          "target": "B3",
          "outcome": "Accepted 00:52",
          "detail": "Closed 00:58. Cabin empty."
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "Bells · 04:24",
          "timestamp": "15 Jan 04:24",
          "actor": "Murdo Haskellan",
          "sourceIp": "10.44.6.42",
          "action": "Call",
          "target": "E2",
          "outcome": "Accepted 04:25",
          "detail": "Closed 04:31. Cabin empty."
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "Bells · 04:39",
          "timestamp": "15 Jan 04:39",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Call",
          "target": "F1",
          "outcome": "Accepted 04:40",
          "detail": "Closed 04:42. Told them about the cocoa."
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "Bells · 05:02",
          "timestamp": "15 Jan 05:02",
          "actor": "Murdo Haskellan",
          "sourceIp": "10.44.6.21",
          "action": "Call",
          "target": "E2",
          "outcome": "Accepted 05:02",
          "detail": "Closed 05:06. Push fault."
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "Bells · 05:30",
          "timestamp": "15 Jan 05:30",
          "actor": "Effie Carrowdale",
          "sourceIp": "10.44.6.41",
          "action": "Roll call",
          "target": "All fitted coaches",
          "outcome": "Sent",
          "detail": "B 6 in, E 6 in, F 6 in. Out: none."
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "Bells · 05:49",
          "timestamp": "15 Jan 05:49",
          "actor": "Murdo Haskellan",
          "sourceIp": "10.44.6.42",
          "action": "Call",
          "target": "E2",
          "outcome": "Accepted 05:50",
          "detail": "Closed 05:50. Push fault."
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "Bells · 07:41",
          "timestamp": "15 Jan 07:41",
          "actor": "Agnes Purvey",
          "sourceIp": "10.44.6.44",
          "action": "Call",
          "target": "B1",
          "outcome": "Accepted 07:42",
          "detail": "Closed 07:49. Both asleep, neither had rung."
        },
        {
          "pinId": "d11-p13",
          "contextLabel": "Bells · 09:54",
          "timestamp": "15 Jan 09:54",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Help alert",
          "target": "F2",
          "outcome": "Accepted 09:55",
          "detail": "Wake in person, Kinlorran. Closed 09:58: not in cabin, gone to breakfast."
        },
        {
          "pinId": "d11-p14",
          "contextLabel": "Bells · 12:16",
          "timestamp": "15 Jan 12:16",
          "actor": "Isla Carrowdale",
          "sourceIp": "10.44.6.21",
          "action": "Restart",
          "target": "Whole system",
          "outcome": "Began",
          "detail": "All bells and card readers off."
        },
        {
          "pinId": "d11-p15",
          "contextLabel": "Bells · 12:41",
          "timestamp": "15 Jan 12:41",
          "actor": "Isla Carrowdale",
          "sourceIp": "10.44.6.21",
          "action": "Restart",
          "target": "Whole system",
          "outcome": "Finished",
          "detail": "All bells and card readers on."
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "LOCK-12",
      "title": "Cabin Lock Log",
      "subtitle": "Selected entries, 14 to 15 January 2027",
      "categoryLabel": "SYSTEM LOG",
      "date": "15 Jan 2027",
      "author": "Eiderdown",
      "systemName": "Eiderdown locks",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Doors · Window",
        "text": "Fitted coaches only. The number at the end is the coach battery in volts. A card is read when it is held to the outside of the door."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Doors · 19:41 E2",
          "timestamp": "14 Jan 19:41",
          "actor": "Agnes Purvey, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E2",
          "outcome": "Opened",
          "detail": "25.1 V. First guest card handed over"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Doors · 20:52 F2",
          "timestamp": "14 Jan 20:52",
          "actor": "Dougie Lamberwick, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F2",
          "outcome": "Opened",
          "detail": "25.6 V"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Doors · 21:06 B6",
          "timestamp": "14 Jan 21:06",
          "actor": "Murdo Haskellan, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B6",
          "outcome": "Opened",
          "detail": "25.2 V"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Doors · 22:33 B5",
          "timestamp": "14 Jan 22:33",
          "actor": "Murdo Haskellan, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B5",
          "outcome": "Opened",
          "detail": "25.2 V. New guest card handed over"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Doors · 04:29 B2",
          "timestamp": "15 Jan 04:29",
          "actor": "Murdo Haskellan, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B2",
          "outcome": "Opened",
          "detail": "24.0 V"
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Doors · 06:12 F6",
          "timestamp": "15 Jan 06:12",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F6",
          "outcome": "Opened",
          "detail": "25.0 V"
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Doors · 06:14 F1",
          "timestamp": "15 Jan 06:14",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F1",
          "outcome": "Opened",
          "detail": "25.0 V"
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Doors · 06:15 F4",
          "timestamp": "15 Jan 06:15",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F4",
          "outcome": "Opened",
          "detail": "25.0 V"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Doors · 06:36 E2",
          "timestamp": "15 Jan 06:36",
          "actor": "Agnes Purvey, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E2",
          "outcome": "Opened",
          "detail": "22.9 V"
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Doors · 06:41 E4",
          "timestamp": "15 Jan 06:41",
          "actor": "Murdo Haskellan, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E4",
          "outcome": "Opened",
          "detail": "22.9 V"
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Doors · 06:57 E5",
          "timestamp": "15 Jan 06:57",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E5",
          "outcome": "Refused",
          "detail": "22.8 V"
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "Doors · 07:09 B6",
          "timestamp": "15 Jan 07:09",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B6",
          "outcome": "Refused",
          "detail": "23.0 V"
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "Doors · 07:16 B4",
          "timestamp": "15 Jan 07:16",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B4",
          "outcome": "Opened",
          "detail": "23.0 V"
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "Doors · 08:12 E4",
          "timestamp": "15 Jan 08:12",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E4",
          "outcome": "Refused",
          "detail": "22.4 V"
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "Doors · 08:20 F6",
          "timestamp": "15 Jan 08:20",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F6",
          "outcome": "Refused",
          "detail": "24.8 V"
        },
        {
          "pinId": "d12-p17",
          "contextLabel": "Doors · 08:26 E1",
          "timestamp": "15 Jan 08:26",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E1",
          "outcome": "Opened",
          "detail": "22.3 V"
        },
        {
          "pinId": "d12-p18",
          "contextLabel": "Doors · 08:40 F4",
          "timestamp": "15 Jan 08:40",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F4",
          "outcome": "Opened",
          "detail": "24.8 V"
        },
        {
          "pinId": "d12-p19",
          "contextLabel": "Doors · 08:52 F1",
          "timestamp": "15 Jan 08:52",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F1",
          "outcome": "Refused",
          "detail": "24.9 V"
        },
        {
          "pinId": "d12-p20",
          "contextLabel": "Doors · 09:05 B3",
          "timestamp": "15 Jan 09:05",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B3",
          "outcome": "Refused",
          "detail": "23.9 V"
        },
        {
          "pinId": "d12-p21",
          "contextLabel": "Doors · 09:20 B1",
          "timestamp": "15 Jan 09:20",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B1",
          "outcome": "Opened",
          "detail": "24.2 V"
        },
        {
          "pinId": "d12-p22",
          "contextLabel": "Doors · 09:56 F2",
          "timestamp": "15 Jan 09:56",
          "actor": "Dougie Lamberwick, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F2",
          "outcome": "Opened",
          "detail": "25.1 V"
        },
        {
          "pinId": "d12-p23",
          "contextLabel": "Doors · 10:31 E6",
          "timestamp": "15 Jan 10:31",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E6",
          "outcome": "Opened",
          "detail": "24.4 V"
        },
        {
          "pinId": "d12-p24",
          "contextLabel": "Doors · 11:48 F3",
          "timestamp": "15 Jan 11:48",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F3",
          "outcome": "Opened",
          "detail": "25.4 V"
        },
        {
          "pinId": "d12-p25",
          "contextLabel": "Doors · 12:03 E1",
          "timestamp": "15 Jan 12:03",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E1",
          "outcome": "Refused",
          "detail": "25.0 V"
        },
        {
          "pinId": "d12-p26",
          "contextLabel": "Doors · 12:07 F4",
          "timestamp": "15 Jan 12:07",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F4",
          "outcome": "Refused",
          "detail": "25.5 V"
        },
        {
          "pinId": "d12-p27",
          "contextLabel": "Doors · 12:11 F5",
          "timestamp": "15 Jan 12:11",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F5",
          "outcome": "Refused",
          "detail": "25.5 V"
        },
        {
          "pinId": "d12-p28",
          "contextLabel": "Doors · 12:52 B4",
          "timestamp": "15 Jan 12:52",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B4",
          "outcome": "Refused",
          "detail": "25.2 V"
        },
        {
          "pinId": "d12-p29",
          "contextLabel": "Doors · 13:05 F3",
          "timestamp": "15 Jan 13:05",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F3",
          "outcome": "Refused",
          "detail": "25.6 V"
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "notes",
      "code": "GUARD-13",
      "title": "Train Manager’s Journal",
      "subtitle": "The Whimbrel, northbound, 14 to 15 January 2027",
      "categoryLabel": "HANDWRITTEN JOURNAL",
      "date": "15 Jan 2027",
      "author": "Effie Carrowdale",
      "meetingLocation": "On board",
      "attendeesPin": {
        "pinId": "d13-p01",
        "contextLabel": "Journal · Crew",
        "text": "Self. M. Haskellan, A. Purvey, D. Lamberwick, C. Threddle. For Tallowgate: I. Carrowdale. Thirty-two passengers after Crewe."
      },
      "agendaItems": [
        {
          "heading": "Thursday evening",
          "entries": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Journal · 20:15",
              "text": "Left London to time. Two degrees and a hard clear sky."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Journal · 22:05",
              "text": "Crewe. Mr Strang joined. Ms Hallam did not. Left 22:12."
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Journal · 22:25",
              "text": "Heater dead in F2. With my leave Dougie took Mr Pennistrand along to E5, which was warm, and put it on the handheld."
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Journal · 00:20",
              "text": "Carlisle. New driver, who says there is snow and seems pleased."
            }
          ]
        },
        {
          "heading": "Standing at Achvannoch loop",
          "entries": [
            {
              "pinId": "d13-p06",
              "contextLabel": "Journal · 04:06",
              "text": "Stopped at the loop. Drift across the line beyond. The box telephone in the van is dead."
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Journal · 04:35",
              "text": "Opened the club car. Isla stayed in the van with the laptop, watching her lights."
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Journal · 04:44",
              "text": "Sent Murdo along the track to the signal box with a lamp and a message. He is sixty-one. Dougie is twenty-two, but Dougie would have come back without a hat."
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Journal · 05:30",
              "text": "Asked the handheld for a roll in case we had to walk people out. Went through F myself with a torch, as the heat was failing there. Two in their beds, one snoring. Did not go through the others."
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Journal · 05:41",
              "text": "Murdo back. Snow in his ears. Plough by seven, they say."
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Journal · 06:37",
              "text": "Casimir came for me. Miss Dacrewood on the floor of B2. Sent Murdo to rouse Dr Amesbury. Hip bruised, tea given, dignity intact."
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Journal · 07:05",
              "text": "Plough here. Its driver sent in for his breakfast, boots off, by my order."
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Journal · 08:31",
              "text": "Away. Four hours and twenty-five minutes."
            }
          ]
        },
        {
          "heading": "Friday",
          "entries": [
            {
              "pinId": "d13-p14",
              "contextLabel": "Journal · 10:14",
              "text": "Kinlorran. Three booked to leave. Two did."
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Journal · 11:32",
              "text": "Inverness. Found the third. Taxi, £84, and an apology."
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Journal · 12:24",
              "text": "Mr Garrow’s tablets were in F5 and everything electric was off, with my leave, while Isla started it again. My brass key was no help to him. Took out the ventilator panel and posted Dougie through it, he being the narrowest."
            },
            {
              "pinId": "d13-p17",
              "contextLabel": "Journal · 15:24",
              "text": "Skerravoe. The cat was waiting."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d13-p18",
          "contextLabel": "Journal · Signed for",
          "text": "One bottle to Achvannoch box. E. Carrowdale."
        },
        {
          "pinId": "d13-p19",
          "contextLabel": "Journal · To do",
          "text": "Ask Murdo why he would not look at me at breakfast."
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "SHED-14",
      "title": "Marl Lane Defect Book",
      "subtitle": "November 2026 to January 2027",
      "categoryLabel": "DEPOT BOOK",
      "date": "30 Jan 2027",
      "author": "Nerys Tobbington",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Depot · Heading",
        "text": "The train is at Marl Lane on Tuesdays, Thursdays, Saturdays and some of Sunday. Write the bird, not the letter. If you borrow my lamp, bring it back. N.T."
      },
      "columns": [
        "Date",
        "Coach",
        "What was wrong",
        "What I did"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Depot · 12 Nov day",
              "text": "12 Nov 2026"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Depot · 12 Nov coach",
              "text": "Bittern"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Depot · 12 Nov fault",
              "text": "New locks"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Depot · 12 Nov work",
              "text": "Second day. Six on, six working, key tried in all six."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p06",
              "contextLabel": "Depot · 19 Nov day",
              "text": "19 Nov 2026"
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "Depot · 19 Nov coach",
              "text": "Eider"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Depot · 19 Nov fault",
              "text": "New locks"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Depot · 19 Nov work",
              "text": "Second day. Same as Bittern."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p10",
              "contextLabel": "Depot · 3 Dec day",
              "text": "3 Dec 2026"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Depot · 3 Dec coach",
              "text": "Fulmar"
            },
            {
              "pinId": "d14-p12",
              "contextLabel": "Depot · 3 Dec fault",
              "text": "New locks"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Depot · 3 Dec work",
              "text": "Second day. Six on. Six round holes left over at the front, so I covered them with brass coat buttons."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p14",
              "contextLabel": "Depot · 15 Dec day",
              "text": "15 Dec 2026"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Depot · 15 Dec coach",
              "text": "All three fitted"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Depot · 15 Dec fault",
              "text": "Eighteen cabin doors dead from 08:00. No card would do it. Inside handles fine."
            },
            {
              "pinId": "d14-p17",
              "contextLabel": "Depot · 15 Dec work",
              "text": "Batteries 25 volts. Ten degrees, no frost. Isla had put something new on her laptop at breakfast and took it off again. No difference. All came back at 11:40."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p18",
              "contextLabel": "Depot · 22 Dec day",
              "text": "22 Dec 2026"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Depot · 22 Dec coach",
              "text": "Eider"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Depot · 22 Dec fault",
              "text": "Cabin 2: basin chipped, left side, shape of Norway"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Depot · 22 Dec work",
              "text": "Left as it is. Miss Dacrewood is attached to it."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "Depot · 7 Jan day",
              "text": "7 Jan 2027"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Depot · 7 Jan coach",
              "text": "Dotterel"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Depot · 7 Jan fault",
              "text": "Kitchen screen covered in batter"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Depot · 7 Jan work",
              "text": "Cleaned."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p26",
              "contextLabel": "Depot · 12 Jan day",
              "text": "12 Jan 2027"
            },
            {
              "pinId": "d14-p27",
              "contextLabel": "Depot · 12 Jan coach",
              "text": "Eider"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "Depot · 12 Jan fault",
              "text": "Cabin 2: bell push sticking"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "Depot · 12 Jan work",
              "text": "Marmalade. Cleaned it, pressed it twenty times, twenty rings. Told the berth office it is fit to let. They will change the list next week."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p30",
              "contextLabel": "Depot · 14 Jan day",
              "text": "14 Jan 2027"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "Depot · 14 Jan coach",
              "text": "Bittern, Eider"
            },
            {
              "pinId": "d14-p32",
              "contextLabel": "Depot · 14 Jan fault",
              "text": "Tanks frozen"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "Depot · 14 Jan work",
              "text": "Both off the train and on to the short road to thaw. Back on at 17:40, Eider first, as she stood nearer the points. Letters hung, doors swept, gone by six."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p34",
              "contextLabel": "Depot · 17 Jan day",
              "text": "17 Jan 2027"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "Depot · 17 Jan coach",
              "text": "Fulmar"
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "Depot · 17 Jan fault",
              "text": "Cabin 5: door panel out. Cabin 2: heater"
            },
            {
              "pinId": "d14-p37",
              "contextLabel": "Depot · 17 Jan work",
              "text": "New panel. New heater fuse."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p38",
              "contextLabel": "Depot · 17 Jan b day",
              "text": "17 Jan 2027"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "Depot · 17 Jan b coach",
              "text": "Bittern"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "Depot · 17 Jan b fault",
              "text": "Cabin 5: reading lamp will not go out"
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "Depot · 17 Jan b work",
              "text": "New switch. Swept the coach and sent what I found to Skerravoe. Whole train back in its proper order."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d14-p42",
              "contextLabel": "Depot · 19 Jan day",
              "text": "19 Jan 2027"
            },
            {
              "pinId": "d14-p43",
              "contextLabel": "Depot · 19 Jan coach",
              "text": "All three fitted"
            },
            {
              "pinId": "d14-p44",
              "contextLabel": "Depot · 19 Jan fault",
              "text": "Eighteen doors dead again from 08:00"
            },
            {
              "pinId": "d14-p45",
              "contextLabel": "Depot · 19 Jan work",
              "text": "Four below. Batteries 25 volts. Nobody had touched the laptop. All came back at 13:05. Isla thinks it is the cold."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d14-p46",
              "contextLabel": "Depot · 26 Jan day",
              "text": "26 Jan 2027"
            },
            {
              "pinId": "d14-p47",
              "contextLabel": "Depot · 26 Jan coach",
              "text": "Curlew"
            },
            {
              "pinId": "d14-p48",
              "contextLabel": "Depot · 26 Jan fault",
              "text": "Bell board shows cabin 4 when 3 is pressed"
            },
            {
              "pinId": "d14-p49",
              "contextLabel": "Depot · 26 Jan work",
              "text": "It has done that since 1974. Everybody knows."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "CLUB-15",
      "title": "Club Car Sheet",
      "subtitle": "Night of the snow, kept in pencil",
      "categoryLabel": "CLUB CAR SHEET",
      "date": "15 Jan 2027",
      "author": "Casimir Threddle",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Club · Heading",
        "text": "Cocoa free from 04:35. I write the cabin off the door card, because people lie about sugar. Nobody who sat down left before I shut the urn at ten past six."
      },
      "columns": [
        "Time",
        "Cabin",
        "Served",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Club · 04:38 time",
              "text": "04:38"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Club · 04:38 cabin",
              "text": "C1"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Club · 04:38 served",
              "text": "2 cocoa"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Club · 04:38 remark",
              "text": "Holding hands"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p06",
              "contextLabel": "Club · 04:46 time",
              "text": "04:46"
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Club · 04:46 cabin",
              "text": "F1"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Club · 04:46 served",
              "text": "2 cocoa"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Club · 04:46 remark",
              "text": "Not holding hands"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p10",
              "contextLabel": "Club · 04:50 time",
              "text": "04:50"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Club · 04:50 cabin",
              "text": "E1"
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Club · 04:50 served",
              "text": "2 tea"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Club · 04:50 remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Club · 04:55 time",
              "text": "04:55"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Club · 04:55 cabin",
              "text": "E4"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Club · 04:55 served",
              "text": "1 cocoa"
            },
            {
              "pinId": "d15-p17",
              "contextLabel": "Club · 04:55 remark",
              "text": "Told me the time. I had not asked."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p18",
              "contextLabel": "Club · 05:05 time",
              "text": "05:05"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Club · 05:05 cabin",
              "text": "F4"
            },
            {
              "pinId": "d15-p20",
              "contextLabel": "Club · 05:05 served",
              "text": "1 cocoa"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Club · 05:05 remark",
              "text": "Asleep against the window by quarter past"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p22",
              "contextLabel": "Club · 05:10 time",
              "text": "05:10"
            },
            {
              "pinId": "d15-p23",
              "contextLabel": "Club · 05:10 cabin",
              "text": "F6"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Club · 05:10 served",
              "text": "1 coffee"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Club · 05:10 remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p26",
              "contextLabel": "Club · 05:15 time",
              "text": "05:15"
            },
            {
              "pinId": "d15-p27",
              "contextLabel": "Club · 05:15 cabin",
              "text": "C5"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Club · 05:15 served",
              "text": "1 cocoa"
            },
            {
              "pinId": "d15-p29",
              "contextLabel": "Club · 05:15 remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p30",
              "contextLabel": "Club · 05:20 time",
              "text": "05:20"
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Club · 05:20 cabin",
              "text": "Seats in A"
            },
            {
              "pinId": "d15-p32",
              "contextLabel": "Club · 05:20 served",
              "text": "5 cocoa"
            },
            {
              "pinId": "d15-p33",
              "contextLabel": "Club · 05:20 remark",
              "text": "Coats on"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p34",
              "contextLabel": "Club · 06:35 time",
              "text": "06:35"
            },
            {
              "pinId": "d15-p35",
              "contextLabel": "Club · 06:35 cabin",
              "text": "B2"
            },
            {
              "pinId": "d15-p36",
              "contextLabel": "Club · 06:35 served",
              "text": "1 cocoa"
            },
            {
              "pinId": "d15-p37",
              "contextLabel": "Club · 06:35 remark",
              "text": "Took it along myself. She likes hers at half past six. Not drunk."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p38",
              "contextLabel": "Club · 07:30 time",
              "text": "07:30"
            },
            {
              "pinId": "d15-p39",
              "contextLabel": "Club · 07:30 cabin",
              "text": "All"
            },
            {
              "pinId": "d15-p40",
              "contextLabel": "Club · 07:30 served",
              "text": "32 breakfasts"
            },
            {
              "pinId": "d15-p41",
              "contextLabel": "Club · 07:30 remark",
              "text": "32 passengers on the sheet, but one never came. The last plate went to a man I had never seen. Four eggs."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d15-p42",
              "contextLabel": "Club · Stock time",
              "text": "15:30"
            },
            {
              "pinId": "d15-p43",
              "contextLabel": "Club · Stock cabin",
              "text": "Stock"
            },
            {
              "pinId": "d15-p44",
              "contextLabel": "Club · Stock served",
              "text": "Whisky: 11 bottles. Should be 12."
            },
            {
              "pinId": "d15-p45",
              "contextLabel": "Club · Stock remark",
              "text": "Not me. Ask Effie."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "register",
      "code": "LOST-16",
      "title": "Lost Property Ledger",
      "subtitle": "Parcels office, Skerravoe",
      "categoryLabel": "LOST PROPERTY LEDGER",
      "date": "05 Feb 2027",
      "author": "Skerravoe Parcels Office",
      "headerNotePin": {
        "pinId": "d16-p01",
        "contextLabel": "Ledger · Heading",
        "text": "Everything left on the Whimbrel comes here. Kept for a year and a day. The clerk’s remarks are the clerk’s own."
      },
      "columns": [
        "No.",
        "Found",
        "Where",
        "What",
        "What became of it"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Ledger · 231 number",
              "text": "231"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Ledger · 231 found",
              "text": "14 Dec 2026"
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Ledger · 231 where",
              "text": "Avocet, seat 9"
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "Ledger · 231 what",
              "text": "One glove, left"
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Ledger · 231 remark",
              "text": "Shelf 1. That makes seven left gloves."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d16-p07",
              "contextLabel": "Ledger · 232 number",
              "text": "232"
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Ledger · 232 found",
              "text": "18 Dec 2026"
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Ledger · 232 where",
              "text": "Fulmar 3, under the pillow"
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Ledger · 232 what",
              "text": "Pocket telephone, grey, rubber edges, cracked corner, small picture of a duck on the back"
            },
            {
              "pinId": "d16-p11",
              "contextLabel": "Ledger · 232 remark",
              "text": "Nobody has asked. Stands on its charger by our kettle and is a very good clock."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d16-p12",
              "contextLabel": "Ledger · 233 number",
              "text": "233"
            },
            {
              "pinId": "d16-p13",
              "contextLabel": "Ledger · 233 found",
              "text": "21 Dec 2026"
            },
            {
              "pinId": "d16-p14",
              "contextLabel": "Ledger · 233 where",
              "text": "Dotterel"
            },
            {
              "pinId": "d16-p15",
              "contextLabel": "Ledger · 233 what",
              "text": "Set of teeth, lower"
            },
            {
              "pinId": "d16-p16",
              "contextLabel": "Ledger · 233 remark",
              "text": "Posted to a Mrs Kettleby. Thank-you card received."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d16-p17",
              "contextLabel": "Ledger · 234 number",
              "text": "234"
            },
            {
              "pinId": "d16-p18",
              "contextLabel": "Ledger · 234 found",
              "text": "4 Jan 2027"
            },
            {
              "pinId": "d16-p19",
              "contextLabel": "Ledger · 234 where",
              "text": "Curlew 1"
            },
            {
              "pinId": "d16-p20",
              "contextLabel": "Ledger · 234 what",
              "text": "Book: “Knots for All Occasions”"
            },
            {
              "pinId": "d16-p21",
              "contextLabel": "Ledger · 234 remark",
              "text": "Shelf 2"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d16-p22",
              "contextLabel": "Ledger · 235 number",
              "text": "235"
            },
            {
              "pinId": "d16-p23",
              "contextLabel": "Ledger · 235 found",
              "text": "11 Jan 2027"
            },
            {
              "pinId": "d16-p24",
              "contextLabel": "Ledger · 235 where",
              "text": "Eider 6"
            },
            {
              "pinId": "d16-p25",
              "contextLabel": "Ledger · 235 what",
              "text": "Trout, wrapped"
            },
            {
              "pinId": "d16-p26",
              "contextLabel": "Ledger · 235 remark",
              "text": "Not kept."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d16-p27",
              "contextLabel": "Ledger · 236 number",
              "text": "236"
            },
            {
              "pinId": "d16-p28",
              "contextLabel": "Ledger · 236 found",
              "text": "17 Jan 2027"
            },
            {
              "pinId": "d16-p29",
              "contextLabel": "Ledger · 236 where",
              "text": "Bittern 4, down the side of the bed"
            },
            {
              "pinId": "d16-p30",
              "contextLabel": "Ledger · 236 what",
              "text": "Stopwatch, silver, “E.N.” on the lid"
            },
            {
              "pinId": "d16-p31",
              "contextLabel": "Ledger · 236 remark",
              "text": "Looked up B4 in the berth list and wrote to a Dr Amesbury. He says it is not his. Shelf 1."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d16-p32",
              "contextLabel": "Ledger · 237 number",
              "text": "237"
            },
            {
              "pinId": "d16-p33",
              "contextLabel": "Ledger · 237 found",
              "text": "17 Jan 2027"
            },
            {
              "pinId": "d16-p34",
              "contextLabel": "Ledger · 237 where",
              "text": "Fulmar 5"
            },
            {
              "pinId": "d16-p35",
              "contextLabel": "Ledger · 237 what",
              "text": "Screwdriver, teeth marks on the handle"
            },
            {
              "pinId": "d16-p36",
              "contextLabel": "Ledger · 237 remark",
              "text": "Returned to Marl Lane"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d16-p37",
              "contextLabel": "Ledger · 238 number",
              "text": "238"
            },
            {
              "pinId": "d16-p38",
              "contextLabel": "Ledger · 238 found",
              "text": "1 Feb 2027"
            },
            {
              "pinId": "d16-p39",
              "contextLabel": "Ledger · 238 where",
              "text": "Avocet, seat 2"
            },
            {
              "pinId": "d16-p40",
              "contextLabel": "Ledger · 238 what",
              "text": "One glove, right"
            },
            {
              "pinId": "d16-p41",
              "contextLabel": "Ledger · 238 remark",
              "text": "Shelf 1"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "KIT-17",
      "title": "Eiderdown Equipment List",
      "subtitle": "What was delivered to the Whimbrel, and when",
      "categoryLabel": "DELIVERY LIST",
      "date": "04 Dec 2026",
      "author": "Isla Carrowdale",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Kit · Heading",
        "text": "Signed for at Marl Lane. Address means the number a device uses on the train’s own network. The stickers are mine. They are birds because everything here is."
      },
      "columns": [
        "Item",
        "Number",
        "Delivered",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Kit · Lock bodies item",
              "text": "Lock body, type N40"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Kit · Lock bodies number",
              "text": "18"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Kit · Lock bodies date",
              "text": "12 on 9 November, 6 on 30 November"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Kit · Lock bodies remarks",
              "text": "One to a cabin"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p06",
              "contextLabel": "Kit · Key barrels item",
              "text": "Key barrel for N40, cut to the brass key"
            },
            {
              "pinId": "d17-p07",
              "contextLabel": "Kit · Key barrels number",
              "text": "12"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Kit · Key barrels date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Kit · Key barrels remarks",
              "text": "One to a lock"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p10",
              "contextLabel": "Kit · Pushes item",
              "text": "Bell push"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Kit · Pushes number",
              "text": "18"
            },
            {
              "pinId": "d17-p12",
              "contextLabel": "Kit · Pushes date",
              "text": "12 on 9 November, 6 on 30 November"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Kit · Pushes remarks",
              "text": ""
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p14",
              "contextLabel": "Kit · HH-01 item",
              "text": "Handheld HH-01, robin"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Kit · HH-01 number",
              "text": "1"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Kit · HH-01 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p17",
              "contextLabel": "Kit · HH-01 remarks",
              "text": "Effie. Address 10.44.6.41"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p18",
              "contextLabel": "Kit · HH-02 item",
              "text": "Handheld HH-02, owl"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Kit · HH-02 number",
              "text": "1"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Kit · HH-02 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Kit · HH-02 remarks",
              "text": "Murdo. Address 10.44.6.42"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Kit · HH-03 item",
              "text": "Handheld HH-03, puffin"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Kit · HH-03 number",
              "text": "1"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Kit · HH-03 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Kit · HH-03 remarks",
              "text": "Dougie. Address 10.44.6.43"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p26",
              "contextLabel": "Kit · HH-04 item",
              "text": "Handheld HH-04, wren"
            },
            {
              "pinId": "d17-p27",
              "contextLabel": "Kit · HH-04 number",
              "text": "1"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Kit · HH-04 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Kit · HH-04 remarks",
              "text": "Agnes. Address 10.44.6.44"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p30",
              "contextLabel": "Kit · HH-05 item",
              "text": "Handheld HH-05, duck"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Kit · HH-05 number",
              "text": "1"
            },
            {
              "pinId": "d17-p32",
              "contextLabel": "Kit · HH-05 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "Kit · HH-05 remarks",
              "text": "Spare, goes to whoever needs it. Address 10.44.6.45"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d17-p34",
              "contextLabel": "Kit · HH-06 item",
              "text": "Handheld HH-06, swan"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "Kit · HH-06 number",
              "text": "1"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "Kit · HH-06 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p37",
              "contextLabel": "Kit · HH-06 remarks",
              "text": "Mine. Address 10.44.6.46"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d17-p38",
              "contextLabel": "Kit · Laptop item",
              "text": "Laptop, kept in the van"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "Kit · Laptop number",
              "text": "1"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "Kit · Laptop date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "Kit · Laptop remarks",
              "text": "Mine. Address 10.44.6.21"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d17-p42",
              "contextLabel": "Kit · Screen item",
              "text": "Kitchen screen"
            },
            {
              "pinId": "d17-p43",
              "contextLabel": "Kit · Screen number",
              "text": "1"
            },
            {
              "pinId": "d17-p44",
              "contextLabel": "Kit · Screen date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p45",
              "contextLabel": "Kit · Screen remarks",
              "text": "Wipe-clean, luckily"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "log",
      "code": "SIGN-18",
      "title": "Handheld Sign-on Record",
      "subtitle": "Selected days, December to February",
      "categoryLabel": "SYSTEM LOG",
      "date": "05 Feb 2027",
      "author": "Eiderdown",
      "systemName": "Eiderdown handhelds",
      "queryWindowPin": {
        "pinId": "d18-p01",
        "contextLabel": "Sign-on · Window",
        "text": "Handhelds that signed on, and the passenger lists sent to them. Times in London time."
      },
      "entries": [
        {
          "pinId": "d18-p02",
          "contextLabel": "Sign-on · 17 Dec 05 on",
          "timestamp": "17 Dec 19:00",
          "actor": "HH-05",
          "sourceIp": "10.44.6.45",
          "action": "Passenger list",
          "target": "17 December train",
          "outcome": "Received",
          "detail": "41 names"
        },
        {
          "pinId": "d18-p03",
          "contextLabel": "Sign-on · 17 Dec 05 off",
          "timestamp": "17 Dec 23:52",
          "actor": "HH-05",
          "sourceIp": "10.44.6.45",
          "action": "Last seen on train",
          "target": "Avocet to Fulmar",
          "outcome": "Signed on",
          "detail": "Dougie Lamberwick"
        },
        {
          "pinId": "d18-p04",
          "contextLabel": "Sign-on · 20 Dec",
          "timestamp": "20 Dec 19:00",
          "actor": "HH-05",
          "sourceIp": "198.51.100.77",
          "action": "Passenger list",
          "target": "20 December train",
          "outcome": "Received",
          "detail": "38 names. Battery full."
        },
        {
          "pinId": "d18-p05",
          "contextLabel": "Sign-on · 7 Jan",
          "timestamp": "07 Jan 19:00",
          "actor": "HH-05",
          "sourceIp": "198.51.100.77",
          "action": "Passenger list",
          "target": "7 January train",
          "outcome": "Received",
          "detail": "36 names. Battery full."
        },
        {
          "pinId": "d18-p06",
          "contextLabel": "Sign-on · 14 Jan 01",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-01",
          "sourceIp": "10.44.6.41",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p07",
          "contextLabel": "Sign-on · 14 Jan 02",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-02",
          "sourceIp": "10.44.6.42",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p08",
          "contextLabel": "Sign-on · 14 Jan 03",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-03",
          "sourceIp": "10.44.6.43",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p09",
          "contextLabel": "Sign-on · 14 Jan 04",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-04",
          "sourceIp": "10.44.6.44",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p10",
          "contextLabel": "Sign-on · 14 Jan 05",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-05",
          "sourceIp": "198.51.100.77",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note. Battery full."
        },
        {
          "pinId": "d18-p11",
          "contextLabel": "Sign-on · 14 Jan 06",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-06",
          "sourceIp": "10.44.6.46",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p12",
          "contextLabel": "Sign-on · 15 Jan",
          "timestamp": "15 Jan 16:02",
          "actor": "HH-02",
          "sourceIp": "198.51.100.77",
          "action": "Sign-on",
          "target": "Station wireless, Skerravoe",
          "outcome": "Signed on",
          "detail": "Murdo Haskellan"
        },
        {
          "pinId": "d18-p13",
          "contextLabel": "Sign-on · 4 Feb",
          "timestamp": "04 Feb 19:00",
          "actor": "HH-05",
          "sourceIp": "198.51.100.77",
          "action": "Passenger list",
          "target": "4 February train",
          "outcome": "Received",
          "detail": "40 names, 2 help notes. Battery full."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "register",
      "code": "BILL-19",
      "title": "Account with the Lock Maker",
      "subtitle": "Tallowgate’s copy of a statement from Tannegg Schliesstechnik",
      "categoryLabel": "STATEMENT OF ACCOUNT",
      "date": "01 Feb 2027",
      "author": "Tannegg Schliesstechnik GmbH",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "Account · Heading",
        "text": "Customer: Tallowgate Systems Ltd, Reading. Locks in service: 18. All times are London time. Clause 8 of our conditions applies to late accounts."
      },
      "columns": [
        "Invoice",
        "For",
        "Due",
        "Money received"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Account · 1102 invoice",
              "text": "TA-1102"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Account · 1102 what",
              "text": "12 locks and October service"
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Account · 1102 due",
              "text": "16 Nov 2026"
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Account · 1102 received",
              "text": "13 Nov 2026, 10:20"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p06",
              "contextLabel": "Account · 1131 invoice",
              "text": "TA-1131"
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Account · 1131 what",
              "text": "November service"
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Account · 1131 due",
              "text": "14 Dec 2026"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Account · 1131 received",
              "text": "15 Dec 2026, 11:32"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Account · 1158 invoice",
              "text": "TA-1158"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Account · 1158 what",
              "text": "6 locks"
            },
            {
              "pinId": "d19-p12",
              "contextLabel": "Account · 1158 due",
              "text": "31 Dec 2026"
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Account · 1158 received",
              "text": "30 Dec 2026, 15:47"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Account · 1177 invoice",
              "text": "TA-1177"
            },
            {
              "pinId": "d19-p15",
              "contextLabel": "Account · 1177 what",
              "text": "December service"
            },
            {
              "pinId": "d19-p16",
              "contextLabel": "Account · 1177 due",
              "text": "18 Jan 2027"
            },
            {
              "pinId": "d19-p17",
              "contextLabel": "Account · 1177 received",
              "text": "19 Jan 2027, 12:58"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p18",
              "contextLabel": "Account · 1203 invoice",
              "text": "TA-1203"
            },
            {
              "pinId": "d19-p19",
              "contextLabel": "Account · 1203 what",
              "text": "January service"
            },
            {
              "pinId": "d19-p20",
              "contextLabel": "Account · 1203 due",
              "text": "15 Feb 2027"
            },
            {
              "pinId": "d19-p21",
              "contextLabel": "Account · 1203 received",
              "text": "–"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "policy",
      "code": "SET-20",
      "title": "Eiderdown Settings Sheet",
      "subtitle": "The Whimbrel, as set up for the pilot",
      "categoryLabel": "SETTINGS SHEET",
      "date": "03 Dec 2026",
      "author": "Isla Carrowdale",
      "docControl": {
        "versionPin": {
          "pinId": "d20-p01",
          "contextLabel": "Settings · Version",
          "text": "Third version, 3 December 2026"
        },
        "ownerPin": {
          "pinId": "d20-p02",
          "contextLabel": "Settings · Owner",
          "text": "Onboard Engineer, Tallowgate Systems"
        },
        "reviewCyclePin": {
          "pinId": "d20-p03",
          "contextLabel": "Settings · Review",
          "text": "At each new coach"
        },
        "classificationPin": {
          "pinId": "d20-p04",
          "contextLabel": "Settings · Circulation",
          "text": "Tallowgate, Marl Lane, Operations Director"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Coaches",
          "clauses": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Settings · Coach names",
              "text": "The boxes on the three coaches show as B, E and F."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Settings · Coach stewards",
              "text": "Calls go to the steward named for that letter on the night’s berth list."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Cards",
          "clauses": [
            {
              "pinId": "d20-p07",
              "contextLabel": "Settings · Guest cards",
              "text": "The steward sets the card at the cabin door, whichever cabin it is, and enters the passenger’s stop and the number of people. The card then ends by itself."
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Settings · Staff cards",
              "text": "Staff cards are renewed at the start of each trip."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Bells and help",
          "clauses": [
            {
              "pinId": "d20-p09",
              "contextLabel": "Settings · Accepting",
              "text": "A call can be accepted on any device that is signed on to the train."
            },
            {
              "pinId": "d20-p10",
              "contextLabel": "Settings · Moves",
              "text": "Enter the old cabin and the new cabin. The old one comes off the roll. Only cabins in fitted coaches can be chosen."
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Settings · Alerts",
              "text": "Sent 20 minutes before the train really arrives, worked out from its position."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Roll call and handhelds",
          "clauses": [
            {
              "pinId": "d20-p12",
              "contextLabel": "Settings · Roll",
              "text": "Adds up the numbers entered for the cards that have opened a door."
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Settings · Lists",
              "text": "The passenger list goes out at 19:00 on the day of travel."
            },
            {
              "pinId": "d20-p14",
              "contextLabel": "Settings · Blocking",
              "text": "Ring the office and quote the number on the back."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "notes",
      "code": "NOTE-21",
      "title": "Murdo Haskellan’s Notebook",
      "subtitle": "Two pages, 14 and 15 January",
      "categoryLabel": "STEWARD’S NOTEBOOK",
      "date": "15 Jan 2027",
      "author": "Murdo Haskellan",
      "meetingLocation": "Pantry, coach C",
      "attendeesPin": {
        "pinId": "d21-p01",
        "contextLabel": "Notebook · Cover",
        "text": "M. Haskellan. If found, return to the Whimbrel. If I am found, likewise."
      },
      "agendaItems": [
        {
          "heading": "Going north",
          "entries": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Notebook · Miss D",
              "text": "Miss Dacrewood is in B this trip. They would not let her have 2, on account of the bell. Thirty years she has had that cabin. She waved."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Notebook · Bells early",
              "text": "Bell from 1 at five past eleven. Went along. The Fennicks said they had not touched it."
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Notebook · Deaf gentleman",
              "text": "The deaf gentleman in 5 cannot sleep, the reading lamp will not go out. The Crewe lady never came, so at twenty to one I put him in her bed. Went off like a child."
            }
          ]
        },
        {
          "heading": "The snow",
          "entries": [
            {
              "pinId": "d21-p05",
              "contextLabel": "Notebook · Cabin 2",
              "text": "Twenty-five past four, bell from 2. Nobody there. Bed made up, cold as a church."
            },
            {
              "pinId": "d21-p06",
              "contextLabel": "Notebook · The walk",
              "text": "Out to the box with the lamp from quarter to five. Snow to the knee. Back at 05:41 and could not feel my face."
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "Notebook · Isla",
              "text": "Isla met me at the van door. She says the push in 2 is faulty and not to run about after it. She called me Murdo. She only does that at work."
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "Notebook · The last bell",
              "text": "It went again at ten to six. I closed it and sat down."
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "Notebook · The doctor",
              "text": "Miss D found on the floor. I roused Dr Amesbury, and when he was down beside her he wanted his bag, so I ran back to his cabin for it."
            },
            {
              "pinId": "d21-p10",
              "contextLabel": "Notebook · After",
              "text": "She says she rang. Agnes swears nothing came to her. I believe the both of them."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d21-p11",
          "contextLabel": "Notebook · To do",
          "text": "Thaw boots. Ring Isla on Sunday. Do not talk about work."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "email",
      "code": "MAIL-22",
      "title": "Emails: After the Snow",
      "subtitle": "Tallowgate and Whimbrel, December to January",
      "categoryLabel": "EMAIL THREAD",
      "date": "25 Jan 2027",
      "author": "Isla Carrowdale",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Damian Prowting",
          "to": "Isla Carrowdale",
          "sentAt": "15 Dec 2026 11:34",
          "subject": "Doors",
          "headerPin": {
            "pinId": "d22-p01",
            "contextLabel": "Emails · First heading",
            "text": "Reading to Marl Lane"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Emails · First text",
              "text": "Give it five minutes and try them again. I will explain when I see you."
            }
          ],
          "signature": "Damian"
        },
        {
          "messageId": "m-02",
          "from": "Isla Carrowdale",
          "to": "Damian Prowting",
          "sentAt": "16 Jan 2027 09:10",
          "subject": "Eleven refusals",
          "headerPin": {
            "pinId": "d22-p03",
            "contextLabel": "Emails · Second heading",
            "text": "After the night in the snow"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p04",
              "contextLabel": "Emails · Second cards",
              "text": "I have looked at the eleven cards. I told everybody it was the batteries. The best battery on the train turned away five people, so I am not happy with that."
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Emails · Second parents",
              "text": "I am going to need a week off from my mother and father. I love them and they are both on nights."
            }
          ],
          "signature": "Isla"
        },
        {
          "messageId": "m-03",
          "from": "Damian Prowting",
          "to": "Isla Carrowdale",
          "sentAt": "16 Jan 2027 09:42",
          "subject": "Re: Eleven refusals",
          "headerPin": {
            "pinId": "d22-p06",
            "contextLabel": "Emails · Third heading",
            "text": "Answer"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p07",
              "contextLabel": "Emails · Third reply",
              "text": "Keep looking. I will put cold in the report for now and change it when you know."
            }
          ],
          "signature": "Damian"
        },
        {
          "messageId": "m-04",
          "from": "Rupert Stavingley",
          "to": "Damian Prowting",
          "sentAt": "20 Jan 2027 17:20",
          "subject": "Yesterday",
          "headerPin": {
            "pinId": "d22-p08",
            "contextLabel": "Emails · Fourth heading",
            "text": "From the Operations Director"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p09",
              "contextLabel": "Emails · Fourth question",
              "text": "Nerys tells me that the doors went off again. Should I be worried?"
            },
            {
              "pinId": "d22-p10",
              "contextLabel": "Emails · Fourth yes",
              "text": "I told the Chair this would work. My last idea was the heated towel rails, and we do not speak of the towel rails."
            }
          ],
          "signature": "Rupert"
        },
        {
          "messageId": "m-05",
          "from": "Damian Prowting",
          "to": "Rupert Stavingley",
          "sentAt": "20 Jan 2027 17:31",
          "subject": "Re: Yesterday",
          "headerPin": {
            "pinId": "d22-p11",
            "contextLabel": "Emails · Fifth heading",
            "text": "Answer to the Operations Director"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p12",
              "contextLabel": "Emails · Fifth answer",
              "text": "Nothing to worry about. There was something to settle with a parts supplier and it is settled. I will take you through it before you sign."
            }
          ],
          "signature": "Damian"
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "notes",
      "code": "BOX-23",
      "title": "Achvannoch Signal Box: Occurrence Sheet",
      "subtitle": "15 January 2027",
      "categoryLabel": "SIGNAL BOX RECORD",
      "date": "15 Jan 2027",
      "author": "Una Birkhope",
      "meetingLocation": "Achvannoch",
      "attendeesPin": {
        "pinId": "d23-p01",
        "contextLabel": "Box · On duty",
        "text": "U. Birkhope, signaller, from 22:00. Alone, with a stove."
      },
      "agendaItems": [
        {
          "heading": "Before dawn",
          "entries": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Box · 04:03",
              "text": "Signal put to red for the Whimbrel. Drift in the cutting, two metres."
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Box · 04:10",
              "text": "Rang the train. Line dead. Rang for the plough. Mr Strummond was asleep and said so."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Box · 05:04",
              "text": "Steward from the train at the door with a lamp. Snow to his knees. Gave him tea and told him about the plough."
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Box · 05:22",
              "text": "Steward left. He was singing."
            },
            {
              "pinId": "d23-p06",
              "contextLabel": "Box · 06:58",
              "text": "Plough passed the box."
            }
          ]
        },
        {
          "heading": "After",
          "entries": [
            {
              "pinId": "d23-p07",
              "contextLabel": "Box · 07:50",
              "text": "Mr Strummond back from the train, boots in hand. Says the breakfast is better than home."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Box · 08:31 box",
              "text": "Whimbrel away."
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Box · 08:40",
              "text": "Looked in the bag Mr Strummond left with me. One bottle, with the train manager’s compliments. Locked up until I am off duty."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d23-p10",
          "contextLabel": "Box · Repair",
          "text": "Telephone line to the loop: reported again."
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "brief",
      "code": "PAPER-24",
      "title": "One Key for the Whimbrel",
      "subtitle": "Paper for the board, 1 February 2027",
      "categoryLabel": "BOARD PAPER",
      "date": "01 Feb 2027",
      "author": "Rupert Stavingley",
      "fromRole": "Rupert Stavingley, Operations Director",
      "toRole": "The board",
      "metadataRows": [
        {
          "label": "Cost",
          "valuePin": {
            "pinId": "d24-p01",
            "contextLabel": "Paper · Cost",
            "text": "£186,000 over three years"
          }
        },
        {
          "label": "Saves",
          "valuePin": {
            "pinId": "d24-p02",
            "contextLabel": "Paper · Saves",
            "text": "£23,000 a year in keys, paper and repairs"
          }
        },
        {
          "label": "Asks for",
          "valuePin": {
            "pinId": "d24-p03",
            "contextLabel": "Paper · Asks for",
            "text": "A signature by 12 February 2027"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d24-p04",
          "contextLabel": "Paper · Old bells",
          "text": "We should be honest about the old bells. Before the pilot, the wire bells on Bittern, Eider and Fulmar failed 61 times in a winter. On most of those nights nobody knew until breakfast. Going back is not free and it is not safe."
        },
        {
          "pinId": "d24-p05",
          "contextLabel": "Paper · Brass keys",
          "text": "The brass keys would go on 1 March. A dealer in Kent has offered £140 for the lot. I know that some of the crew are sentimental about them."
        },
        {
          "pinId": "d24-p06",
          "contextLabel": "Paper · Relatives",
          "text": "For completeness: Tallowgate’s onboard engineer is the daughter of our train manager and our senior steward, who are divorced. All three wrote to me on 2 November 2026, before the pilot, on separate sheets of paper."
        },
        {
          "pinId": "d24-p07",
          "contextLabel": "Paper · Night staff",
          "text": "Nobody loses a job. The stewards walk the length of the train eleven times a night and I should like it to be six."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "Bell and alert log",
      "providerName": "Tallowgate, Eiderdown",
      "description": "Calls, moves and alerts for the night of 14 January.",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "Cabin lock log",
      "providerName": "Tallowgate, Eiderdown",
      "description": "Selected card readings for the same night.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The train manager’s journal",
      "providerName": "Whimbrel, Train Manager",
      "description": "Her handwritten pages for the trip.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "Marl Lane defect book",
      "providerName": "Whimbrel, Carriage Fitter",
      "description": "Three months of faults and repairs in London.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Club car sheet",
      "providerName": "Whimbrel, Chef",
      "description": "What was served on the night of the snow.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Lost property ledger",
      "providerName": "Skerravoe Parcels Office",
      "description": "Items found on the train since December.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Eiderdown equipment list",
      "providerName": "Tallowgate, Onboard Engineer",
      "description": "What was delivered to the depot.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "Handheld sign-on record",
      "providerName": "Tallowgate, Eiderdown",
      "description": "Selected days from December to February.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Lock maker’s account",
      "providerName": "Tallowgate, Accounts",
      "description": "A one-page statement.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Settings sheet",
      "providerName": "Tallowgate, Onboard Engineer",
      "description": "How the system was set up in December.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "Steward’s notebook",
      "providerName": "Whimbrel, Night Steward",
      "description": "Two pages. He asks for it back.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Emails after the snow",
      "providerName": "Whimbrel, Chair’s office",
      "description": "Five messages between the two companies.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Signal box record",
      "providerName": "Achvannoch signal box",
      "description": "The signaller’s sheet for 15 January.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Board paper",
      "providerName": "Whimbrel, Operations Director",
      "description": "The case for the contract.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Murdo Haskellan",
      "role": "Night Steward",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "Pantry, coach C",
      "tileAccent": "mint",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Sixty-one. Thirty-six years on the Whimbrel. Knows how four hundred people take their tea. Has not slept well since January.",
      "openingLine": "Sit down, you’re swaying. You get used to it. Tea?",
      "defaultPinReaction": "Nothing to add to that one. I could tell you who takes sugar, if it helps.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-21"
        ],
        "reaction": "That’s my notebook. I’ve nothing to add, but I’d like it back."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Did you ignore a bell that night?",
          "response": "One. The last. The first time it went I walked along to 2 and there was nobody in it, only a cold bed. When I came back from the signal box I was told it was the push. So when it went again I shut it off. I have thought about that a good deal.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Haskellan · The bell"
        },
        {
          "id": "p01-q02",
          "prompt": "Did you go into any cabin while the passenger was out?",
          "response": "Dr Amesbury’s. He was on the floor beside Miss Dacrewood, holding her wrist, and he asked for his bag. In and out. I did not touch another thing.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Haskellan · The doctor’s cabin"
        },
        {
          "id": "p01-q03",
          "prompt": "Where did Mr Pennistrand sleep?",
          "response": "Dougie put him in 5 and the lamp there would not go out. I found him a better bed, with a brass key and no wee lights. I never thought to tell Dougie. He was not at breakfast, I noticed that. I thought, let the man sleep.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Haskellan · The deaf gentleman"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d11-p09"
          ],
          "reaction": "That’s my name. At two minutes past five I was up to my knees on the way to the signal box, with a lamp in one hand and my hat in the other. The handheld was inside my jacket, and out there it has nothing to talk to. So who was that?",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Haskellan · Shown the call at two minutes past five"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d11-p07",
            "d11-p11"
          ],
          "reaction": "Aye, that’s 2, and I went to 2. I know my own coach. Well. I know my own coach by the smell, and it smelled of paint that night, not lavender. I put it down to the cold.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Haskellan · Shown the calls marked E2"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d12-p11",
            "d10-p08",
            "d10-p07"
          ],
          "reaction": "That time is right, that was me, fetching the bag. But it was the doctor’s door I opened. Mr Nuttersall’s is the other side of the club car. I never went near it.",
          "reactionPinId": "p01-rp03",
          "reactionContextLabel": "Haskellan · Shown the entry for E4",
          "early": {
            "questionId": "p01-q02",
            "reaction": "A steward’s card opens doors. That’s what it’s for. I was up and down the train all night and I’d not swear to every handle. Is somebody saying something about me?",
            "reactionPinId": "p01-rp04",
            "reactionContextLabel": "Haskellan · Shown the E4 papers"
          }
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Effie Carrowdale",
      "role": "Train Manager",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "The van, coach A",
      "tileAccent": "coral",
      "portraitVariant": 5,
      "slotCost": 2,
      "bio": "Fifty-nine. Wrote the Night Rules, all fourteen editions. Was married to the night steward for nineteen years and now sees him three nights a week.",
      "openingLine": "You have twenty minutes. After that we are in a tunnel and I cannot hear anybody.",
      "defaultPinReaction": "I dare say. I have nothing to add to it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-09",
          "doc-13"
        ],
        "reaction": "I wrote that. I have nothing to add to it."
      },
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "Why did you ask for a roll call?",
          "response": "In case we had to walk them out through the snow. I wanted to know who was in which bed. I looked in F with my own eyes and I took the rest from the screen. If I had not had the screen, I would have opened every door on that train.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Carrowdale · The roll"
        },
        {
          "id": "p02-q02",
          "prompt": "What happened at cabin F5?",
          "response": "Mr Garrow takes a tablet at noon. Isla had turned everything off to clear the faults. My key did nothing, and it was not ice: the coach had warmed up by then and so had the door. So out came the ventilator panel, and in went Dougie.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Carrowdale · The panel"
        },
        {
          "id": "p02-q03",
          "prompt": "Who was in the van while the train stood?",
          "response": "Isla. She had the laptop on her knee and a blanket round it. The rest of us were running up and down with cocoa. Nobody else went in there until Murdo came back.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Carrowdale · The van"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d11-p10"
          ],
          "reaction": "Six in F. I had just walked through F. Well, I thought, they have gone back to bed behind me. One does like to believe a number.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Carrowdale · Shown the roll call entry"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d11-p13",
            "d11-p03"
          ],
          "reaction": "Dougie went to that door, and he was right to. What he did not know is that Mr Pennistrand had moved on again. Nor did I, until Inverness.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "Carrowdale · Shown the help alert"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Casimir Threddle",
      "role": "Chef",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "Club car, coach D",
      "tileAccent": "amber",
      "portraitVariant": 4,
      "slotCost": 1,
      "bio": "Forty-eight. Two gas rings, one good pan. At war with a kitchen screen.",
      "openingLine": "If you lean on that, you will be wearing it. Good. Now we can talk.",
      "defaultPinReaction": "I have nothing to add to that. I could add salt.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-15"
        ],
        "reaction": "That is my sheet. It is seasoned to taste. I would leave it."
      },
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Who was in here at half past five?",
          "response": "Everybody with sense. The two from F1, not speaking. The young man from F4, asleep. The one from F6 who wanted a map. The stopwatch man. The honeymooners. Nobody went back until I shut the urn, because it was the only warm place on the train.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Threddle · The crowd"
        },
        {
          "id": "p03-q02",
          "prompt": "Who was the man you had never seen at breakfast?",
          "response": "Mr Strummond, off the plough. Effie said feed him. I gave him a sausage while the pan got hot, and he left his boots by the stove and took it for a walk. Then four eggs and no conversation.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Threddle · The stranger at breakfast"
        },
        {
          "id": "p03-q03",
          "prompt": "How did you find Miss Dacrewood?",
          "response": "She takes cocoa at half past six and she had not come. I knocked. She said, “Come in, Casimir, and mind where you step.” Agnes had to open it. She was on the floor with a towel under her head, folded very neatly.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Threddle · Finding Miss Dacrewood"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d15-p42",
            "d15-p43",
            "d15-p44",
            "d15-p45"
          ],
          "reaction": "Twelve bottles minus one. I counted it four times. Then Effie tells me she sent it to the signal box, and she signs for it, but does she tell the chef? No.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Threddle · Shown the whisky line"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d11-p10"
          ],
          "reaction": "This says nobody is out? I had half the train in here. I was washing cups between customers.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Threddle · Shown the roll call entry"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Nerys Tobbington",
      "role": "Carriage Fitter",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "Marl Lane depot, London",
      "tileAccent": "white",
      "portraitVariant": 1,
      "slotCost": 2,
      "bio": "Forty-four. Keeps six coaches running with a lamp, a kettle and a tin of odd buttons.",
      "openingLine": "Mind the pit. What’s she done now?",
      "defaultPinReaction": "Nothing to add. If I had, I’d put it in a book.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-14"
        ],
        "reaction": "That’s mine. If there was more, I’d have written more."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "Did you fit all the locks the same way?",
          "response": "Same lock, same screws. The first box had the little barrels in it for the brass key and the second box didn’t. “To follow,” she said. Lots of things are to follow. I had buttons.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Tobbington · The locks"
        },
        {
          "id": "p04-q02",
          "prompt": "What was wrong when the doors went dead?",
          "response": "You tell me. Warm day, dead. Cold day, dead. Eight o’clock on the dot both times, and nothing I did brought them back. I put new batteries in one coach the second time and she sat there just as dead as the others.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Tobbington · The dead mornings"
        },
        {
          "id": "p04-q03",
          "prompt": "How do you make up the train before it leaves?",
          "response": "However it comes off the short road. A coach is a coach. I hang the letters in the windows from the engine down, A to F, and Agnes makes the beds.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Tobbington · Making up the train"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d14-p30",
            "d14-p31",
            "d14-p32",
            "d14-p33"
          ],
          "reaction": "Tight day, that. Thawed the pair of them with a steam hose. Eider went back up behind the van and the other one down by the tail. They ride the same. Did somebody complain?",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Tobbington · Shown the entry for the frozen tanks"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d17-p06",
            "d17-p07",
            "d17-p08",
            "d17-p09"
          ],
          "reaction": "Twelve. Two coaches’ worth. I can count to eighteen, and I did, out loud, to her face.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Tobbington · Shown the key barrels"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Philomena Dacrewood",
      "role": "Passenger",
      "organisation": "A regular since 1996",
      "location": "A guest house in Skerravoe, resting the hip",
      "tileAccent": "coral",
      "portraitVariant": 3,
      "slotCost": 1,
      "bio": "Seventy-nine. Until the hip, went north on the second Thursday of every month to visit a sister. The sister moved to Portugal in 2011.",
      "openingLine": "You’ve come about the floor. It was a perfectly clean floor.",
      "defaultPinReaction": "I’m afraid I was lying down for most of it.",
      "ownWork": {
        "sourceOrPinIds": [
          "d10-p01",
          "d10-p02",
          "d10-p03",
          "d10-p04"
        ],
        "reaction": "I did write that. I was sitting up at the time."
      },
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "How often did you ring, and when?",
          "response": "Three times. First when I went down, perhaps a quarter of an hour after we stopped. Then a good while after I saw Murdo’s lamp go past the window. The last was when I heard somebody stamping snow off his boots. I didn’t like to ring more. It seemed greedy.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Dacrewood · The three rings"
        },
        {
          "id": "p05-q02",
          "prompt": "Was there anything odd about your cabin?",
          "response": "It was a treat, really. They told me I couldn’t have my own cabin and must go in B. Then I opened the door and there was my chip in the basin. Norway, with a bit of Sweden. I thought, somebody has been kind.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Dacrewood · The cabin"
        },
        {
          "id": "p05-q03",
          "prompt": "Why do you still make the journey?",
          "response": "The company. One gets used to being asked how one slept by a person who wants to know. You needn’t write that down. Oh, you have.",
          "responsePinId": "p05-qp03",
          "responseContextLabel": "Dacrewood · The sister"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d11-p07",
            "d11-p11",
            "d11-p09"
          ],
          "reaction": "Twenty past four or so, then five, then nearly six. Yes. Those are mine. I can’t think why it says E. I was in B, it was on the card in the window.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Dacrewood · Shown the calls marked E2"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d10-p07",
            "d10-p08",
            "d10-p06"
          ],
          "reaction": "Murdo Haskellan once posted me a hairpin. One hairpin, first class. I should look down the side of the bed.",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "Dacrewood · Shown the complaint about the stopwatch"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Isla Carrowdale",
      "role": "Onboard Engineer",
      "organisation": "Tallowgate Systems Ltd",
      "location": "The van, coach A",
      "tileAccent": "ultraviolet",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Thirty-one. Grew up on this train, in the sense that she learned to walk between Crewe and Carlisle. Puts bird stickers on things.",
      "openingLine": "You’ll have worked out whose daughter I am. Everybody does by Perth.",
      "defaultPinReaction": "I’d have to look that up, and I’d rather not guess.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-17",
          "doc-20",
          "d22-p03",
          "d22-p04",
          "d22-p05"
        ],
        "reaction": "That’s mine. I’d rather let it stand than add to it off the top of my head."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "What were you doing between half past four and six?",
          "response": "Sitting in the van, trying to keep the board green. There was a red one from an empty cabin. I’d seen that push on the faults list, so I cleared it. I didn’t want it going down against anybody.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Carrowdale · The laptop"
        },
        {
          "id": "p06-q02",
          "prompt": "How does Eiderdown know that a passenger has left the cabin?",
          "response": "A card on the outside tells us somebody has gone in. The inside handle is only a handle. We could fit something to it. It’s on a list.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Carrowdale · Leaving a cabin"
        },
        {
          "id": "p06-q03",
          "prompt": "Where is the spare handheld?",
          "response": "In the drawer. Dougie had it in December when his was charging. I haven’t looked lately. The system says it’s on and charged, so somebody’s looking after it.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Carrowdale · The spare"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d11-p09"
          ],
          "reaction": "That one. He was outside by then, wasn’t he? A call that nobody takes counts against the steward, and Dad has never had one. I thought the cabin was empty. I still hear it, that bell. Can we do another question?",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Carrowdale · Shown the call at two minutes past five"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d12-p12",
            "d12-p13",
            "d12-p15",
            "d12-p16",
            "d12-p19",
            "d12-p20",
            "d12-p25",
            "d12-p26",
            "d12-p27",
            "d12-p28",
            "d12-p29",
            "d06-p06"
          ],
          "reaction": "I said cold because Damian said cold. But Mr Beck was turned away in Fulmar at twenty past eight, and at twenty to nine Mr Lyle walked straight in. Same coach, same battery. I’ve been round and round it.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Carrowdale · Shown the refused cards"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p42",
            "d14-p43",
            "d14-p44",
            "d14-p45",
            "d19-p06",
            "d19-p07",
            "d19-p08",
            "d19-p09",
            "d19-p14",
            "d19-p15",
            "d19-p16",
            "d19-p17"
          ],
          "reaction": "I ring Damian. Damian rings Austria. Then I ring Nerys and tell her to try again. I’ve never been told what gets said in the middle.",
          "reactionPinId": "p06-rp03",
          "reactionContextLabel": "Carrowdale · Shown the dead doors"
        },
        {
          "id": "p06-r04",
          "triggerPinIds": [
            "d16-p07",
            "d16-p08",
            "d16-p09",
            "d16-p10",
            "d16-p11",
            "d18-p10",
            "d18-p04",
            "d18-p05",
            "d18-p13"
          ],
          "reaction": "Oh no. That’s my duck. It’s been telling the time? It’s been getting everybody’s names.",
          "reactionPinId": "p06-rp04",
          "reactionContextLabel": "Carrowdale · Shown the duck"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Rupert Stavingley",
      "role": "Operations Director",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "London office",
      "tileAccent": "amber",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Forty-two. Came from hotels. Once put heated towel rails on a train with no spare electricity.",
      "openingLine": "Before you say anything, the towel rails were a trial.",
      "defaultPinReaction": "I’d take that to Isla. She’s very good on detail.",
      "ownWork": {
        "sourceOrPinIds": [
          "d22-p08",
          "d22-p09",
          "d22-p10",
          "doc-24"
        ],
        "reaction": "My words, yes. I thought that they read rather well."
      },
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "What happens if the Chair does not sign?",
          "response": "We go back to wires. I have seen the figures for the wires. A woman pressed a bell on Fulmar last February and it rang in a cupboard. I would rather mend a new thing than an old one, if it can be mended.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Stavingley · The old way"
        },
        {
          "id": "p07-q02",
          "prompt": "Did you know that the engineer’s parents work on the train?",
          "response": "Three letters in one morning, all of them very stiff. Murdo’s had a tea ring on it. I put them in the file and I told the Chair. She said it would make Christmas easier.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Stavingley · The family"
        },
        {
          "id": "p07-q03",
          "prompt": "Why must the brass keys go?",
          "response": "Because if people have two ways to open a door, they will use the old one. Damian feels strongly. He says his locks take the brass key anyway, which did make me wonder what we are supposed to do once they are in Kent.",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Stavingley · The keys"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p42",
            "d14-p43",
            "d14-p44",
            "d14-p45",
            "d22-p12"
          ],
          "reaction": "He told me that something had been settled. I have been trying to imagine what one settles with a door.",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Stavingley · Shown the dead doors"
        },
        {
          "id": "p07-r02",
          "triggerPinIds": [
            "d14-p30",
            "d14-p31",
            "d14-p32",
            "d14-p33"
          ],
          "reaction": "Is that not normal? I assumed that B was B. I mean, it says so on the window.",
          "reactionPinId": "p07-rp02",
          "reactionContextLabel": "Stavingley · Shown the frozen tanks entry"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says a bell call goes to the steward of the coach that the passenger is in."
      },
      {
        "id": "c-02",
        "text": "The supplier says every accepted call has been picked up by a steward who is on the way."
      },
      {
        "id": "c-03",
        "text": "The supplier says calls that nobody accepts go to the train manager after three minutes."
      },
      {
        "id": "c-04",
        "text": "The supplier says the system kept running while the train stood in the snow."
      },
      {
        "id": "c-05",
        "text": "The supplier says one press shows the crew who is in the cabins at that moment."
      },
      {
        "id": "c-06",
        "text": "The supplier says a guest card works until the passenger leaves the train."
      },
      {
        "id": "c-07",
        "text": "The supplier says a cabin is given two guest cards."
      },
      {
        "id": "c-08",
        "text": "The supplier says the brass key opens any fitted cabin when the system is off."
      },
      {
        "id": "c-09",
        "text": "The supplier says an inside handle opens the door even without power."
      },
      {
        "id": "c-10",
        "text": "The supplier says nobody who is off the train can stop the locks from working."
      },
      {
        "id": "c-11",
        "text": "The supplier says every opening by a staff card is recorded."
      },
      {
        "id": "c-12",
        "text": "The supplier says an outside test house has tested this type of lock."
      },
      {
        "id": "c-13",
        "text": "The supplier says everything about a passenger moves with them to a new cabin."
      },
      {
        "id": "c-14",
        "text": "The supplier says wake-up alerts follow the real position of the train."
      },
      {
        "id": "c-15",
        "text": "The supplier says breakfast orders reach the kitchen screen by themselves."
      },
      {
        "id": "c-16",
        "text": "The supplier says no handheld has gone missing, and a missing one would be blocked that day."
      },
      {
        "id": "c-17",
        "text": "The supplier says the system has nothing to do with the outside doors."
      },
      {
        "id": "c-18",
        "text": "The supplier says its engineer’s family ties were declared before the pilot."
      },
      {
        "id": "c-19",
        "text": "The supplier says the lock log is kept for 90 days."
      },
      {
        "id": "c-20",
        "text": "The supplier says guests have described the bell as prompt."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The calls shown for E2 that night were made from cabin B2."
      },
      {
        "id": "e-02",
        "text": "The calls shown for E2 that night were made from cabin E5."
      },
      {
        "id": "e-03",
        "text": "The calls shown for E2 that night were the work of a sticking push, with nobody in the cabin."
      },
      {
        "id": "e-04",
        "text": "The 04:24 call was accepted in Murdo Haskellan’s name on the laptop in the van."
      },
      {
        "id": "e-05",
        "text": "The 05:02 call was accepted in Murdo Haskellan’s name on the laptop in the van."
      },
      {
        "id": "e-06",
        "text": "The 05:02 call was accepted by Murdo Haskellan on his own handheld, and he did not go."
      },
      {
        "id": "e-07",
        "text": "The 05:30 roll put six people in coach F, and none of them was anywhere else."
      },
      {
        "id": "e-08",
        "text": "The 05:30 roll put six people in coach F, and four of them were in the club car."
      },
      {
        "id": "e-09",
        "text": "The 05:30 roll put six people in coach F, and one of them had moved to coach C."
      },
      {
        "id": "e-10",
        "text": "Guest cards were refused as soon as the coach battery fell below 23 volts."
      },
      {
        "id": "e-11",
        "text": "Guest cards were refused an hour after each passenger was booked to leave the train."
      },
      {
        "id": "e-12",
        "text": "Guest cards were refused as soon as the train had called at each passenger’s stop."
      },
      {
        "id": "e-13",
        "text": "The Kinlorran alert went to F2 while Mr Pennistrand was in E5."
      },
      {
        "id": "e-14",
        "text": "The Kinlorran alert went to F2 while Mr Pennistrand was in C3."
      },
      {
        "id": "e-15",
        "text": "The Kinlorran alert went to E5 while Mr Pennistrand was in C3."
      },
      {
        "id": "e-16",
        "text": "The locks fitted to Eider cannot be opened with the brass key."
      },
      {
        "id": "e-17",
        "text": "The locks fitted to Fulmar cannot be opened with the brass key."
      },
      {
        "id": "e-18",
        "text": "The locks on all three coaches take the brass key, and the one at F5 had frozen."
      },
      {
        "id": "e-19",
        "text": "All eighteen locks stopped on two mornings and came back soon after the batteries had been changed."
      },
      {
        "id": "e-20",
        "text": "All eighteen locks stopped on two mornings and came back soon after new software was taken off."
      },
      {
        "id": "e-21",
        "text": "All eighteen locks stopped on two mornings and came back soon after the lock maker had been paid."
      },
      {
        "id": "e-22",
        "text": "Handheld HH-02 was away from the train and was still sent the passenger list for 14 January."
      },
      {
        "id": "e-23",
        "text": "Handheld HH-05 was away from the train and was still sent the passenger list for 14 January."
      },
      {
        "id": "e-24",
        "text": "All six handhelds were on the train and were sent the passenger list for 14 January."
      },
      {
        "id": "e-25",
        "text": "The Kinlorran alert was sent at the booked time and not when the train was near."
      },
      {
        "id": "e-26",
        "text": "The heater in F2 failed because the new equipment had drained the coach battery."
      },
      {
        "id": "e-27",
        "text": "The engineer’s family ties became known to the company only after the pilot had begun."
      },
      {
        "id": "e-28",
        "text": "The bottle missing from the club car was never accounted for."
      },
      {
        "id": "e-29",
        "text": "Murdo Haskellan opened Mr Nuttersall’s cabin while Mr Nuttersall was in the club car."
      },
      {
        "id": "e-30",
        "text": "A man who was not on the passenger list hid on the train during the night."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A passenger who needs help could wait for hours while a steward looks in the wrong coach."
      },
      {
        "id": "m-02",
        "text": "A steward could be judged on a record of something that he did not do."
      },
      {
        "id": "m-03",
        "text": "In an evacuation the crew could trust a list that has people in the wrong places."
      },
      {
        "id": "m-04",
        "text": "Passengers could be locked out of their cabins whenever the train runs very late."
      },
      {
        "id": "m-05",
        "text": "A passenger who cannot hear could be missed when it matters that they are woken."
      },
      {
        "id": "m-06",
        "text": "The crew could be unable to get into a cabin while the system is off."
      },
      {
        "id": "m-07",
        "text": "Every fitted cabin could shut at once for a reason that nobody on board can mend."
      },
      {
        "id": "m-08",
        "text": "Strangers could read who is travelling and what help they need."
      },
      {
        "id": "m-09",
        "text": "A passenger could be shut inside a cabin during a power failure."
      },
      {
        "id": "m-10",
        "text": "A thief could open cabins with a staff card and leave no record."
      },
      {
        "id": "m-11",
        "text": "The outside doors could open while the train is moving."
      },
      {
        "id": "m-12",
        "text": "Smoke alarms could stay silent in the fitted coaches."
      },
      {
        "id": "m-13",
        "text": "Passengers could be served food that they are allergic to."
      },
      {
        "id": "m-14",
        "text": "Family loyalty could decide who is given work on the train."
      },
      {
        "id": "m-15",
        "text": "Passengers could be charged for a cabin that they did not use."
      },
      {
        "id": "m-16",
        "text": "The coach batteries could fail and leave passengers without heat."
      },
      {
        "id": "m-17",
        "text": "The company could lose the only copy of its lock records after 90 days."
      },
      {
        "id": "m-18",
        "text": "Stewards could be asked to walk further each night than they do now."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A key barrel is fitted to every cabin that lacks one, and we turn the brass key in each before that cabin is let."
    },
    {
      "id": "k-02",
      "text": "Tallowgate asks crews to look after their handhelds, and to say so when one goes astray."
    },
    {
      "id": "k-03",
      "text": "Tallowgate does its best to keep guest cards working when the train runs late."
    },
    {
      "id": "k-04",
      "text": "The inside handles are changed for ones that cannot jam, and every cabin is tested from the inside before it is let."
    },
    {
      "id": "k-05",
      "text": "The lock maker gives up, in writing and before 15 February, any power to stop the locks over an unpaid bill."
    },
    {
      "id": "k-06",
      "text": "The order of the coaches is entered before every departure, and proved by ringing one bell in each coach."
    },
    {
      "id": "k-07",
      "text": "The outside doors and smoke alarms are put on a circuit of their own, certified by an engineer before the next departure."
    },
    {
      "id": "k-08",
      "text": "The roll is treated as a list of cards used and not of people, and the crew count heads in an emergency, practised before the next departure."
    }
  ],
  "encodedSolution": "dd1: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"
};
