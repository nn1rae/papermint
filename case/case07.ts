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
      "defaultPinReaction": "That’s not one of mine. I could tell you who takes sugar, if it helps.",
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
      "defaultPinReaction": "I dare say. It is not something I had to deal with.",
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
      "defaultPinReaction": "Is it food? Then it is not my department.",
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
      "defaultPinReaction": "Not in my book, not my problem.",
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
