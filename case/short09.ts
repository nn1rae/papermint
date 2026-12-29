import type { CaseDefinition } from '../src/engine/types';

export const SHORT_09: CaseDefinition = {
  "isShort": true,
  "schedule": {
    "days": [
      "FRIDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "id": "duskwarden-2027",
  "title": "The Cheese Is Just Saying Hello",
  "clientOrganisation": "Cold Ottery Cheese",
  "clientSector": "Cheese ageing, in a cave",
  "supplierName": "Duskwarden Ltd",
  "proposedService": "Watching the cave alarm day and night, and ringing the keyholder",
  "dataHeldSummary": "640 whole cheeses worth about £210,000, one door code and the number of the mobile by the bed",
  "contractValueSummary": "£2,760 a year",
  "decisionDeadlineSummary": "Friday 8 October 2027, 17:00",
  "briefLeadText": "The cave is under a hill, a quarter of a mile from my bed. I cannot hear an alarm from there, so I want somebody to listen for me. Duskwarden has been doing it on trial since 20 September. I have read the first page of the night log, and the desk seems to have grown fond of us. I also lost some cheese last week, to a bad cooler. Should I sign?",
  "managerName": "Hector Mossingham",
  "managerRole": "Cave Keeper",
  "places": [
    {
      "id": "place-01",
      "name": "Cold Ottery",
      "kindLabel": "CHEESE CAVE · 640 CHEESES",
      "city": "Cold Ottery",
      "summary": "Dark, damp and eleven degrees. The cheese likes it.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Duskwarden",
      "kindLabel": "SUPPLIER · 412 SITES",
      "city": "Wrexham",
      "summary": "One long desk and a great many screens.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "certificate",
      "id": "doc-01",
      "code": "CERT-01",
      "title": "Certificate of Monitoring",
      "subtitle": "For Cold Ottery Cheese",
      "categoryLabel": "CERTIFICATE",
      "date": "20 September 2027",
      "author": "Roland Peverstock",
      "issuerName": "Duskwarden Ltd",
      "standardTitle": "Certificate of Monitoring",
      "certificateNumberPin": {
        "pinId": "d01-p01",
        "contextLabel": "CERT-01 · Number",
        "text": "DW-0412"
      },
      "registeredEntityPin": {
        "pinId": "d01-p02",
        "contextLabel": "CERT-01 · Customer",
        "text": "The customer is Cold Ottery Cheese."
      },
      "scopeStatementPin": {
        "pinId": "d01-p03",
        "contextLabel": "CERT-01 · Sensors",
        "text": "Three sensors, numbered 1 to 3. The card on your cave wall says what each one is for."
      },
      "coveredLocationsPin": {
        "pinId": "d01-p04",
        "contextLabel": "CERT-01 · Place",
        "text": "One cave, watched day and night from our desk in Wrexham."
      },
      "validityDatesPin": {
        "pinId": "d01-p05",
        "contextLabel": "CERT-01 · Dates",
        "text": "On trial from Monday 20 September to Friday 8 October 2027."
      },
      "accreditationNotePin": {
        "pinId": "d01-p06",
        "contextLabel": "CERT-01 · Promise",
        "text": "A person looks into every alarm. If there is no good reason for it, we ring the keyholder, who is the person with the key, within five minutes."
      },
      "signatory": "Roland Peverstock"
    },
    {
      "kind": "log",
      "id": "doc-02",
      "code": "LOG-02",
      "title": "Night Log",
      "subtitle": "Cold Ottery, 27 September to 2 October",
      "categoryLabel": "NIGHT LOG",
      "date": "2 October 2027",
      "author": "Duskwarden Ltd",
      "systemName": "Duskwarden night desk",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d02-qw",
        "contextLabel": "LOG-02 · What This Covers",
        "text": "Cold Ottery, night watch (22:00 to 06:00, UK time). All alarms from 00:00 on 27 September to 06:00 on 2 October 2027 during those hours. “Closed” means dealt with, no call made. Target for all 412 sites: close in ten seconds. Notes can be added afterwards."
      },
      "entries": [
        {
          "pinId": "d02-e01",
          "contextLabel": "LOG-02 · Row 01",
          "timestamp": "Mon 27 Sep, 02:04",
          "actor": "bernice",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 2",
          "outcome": "CLOSED",
          "detail": "7 seconds. Good morning, cheese."
        },
        {
          "pinId": "d02-e02",
          "contextLabel": "LOG-02 · Row 02",
          "timestamp": "Tue 28 Sep, 02:04",
          "actor": "bernice",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 2",
          "outcome": "CLOSED",
          "detail": "6 seconds. Hello, my loves."
        },
        {
          "pinId": "d02-e03",
          "contextLabel": "LOG-02 · Row 03",
          "timestamp": "Wed 29 Sep, 02:05",
          "actor": "bernice",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 2",
          "outcome": "CLOSED",
          "detail": "6 seconds. There you are. I was starting to worry."
        },
        {
          "pinId": "d02-e04",
          "contextLabel": "LOG-02 · Row 04",
          "timestamp": "Wed 29 Sep, 04:50",
          "actor": "bernice",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 1",
          "outcome": "RANG KEYHOLDER",
          "detail": "Rang at 04:52. It was him in there. He gave the password."
        },
        {
          "pinId": "d02-e05",
          "contextLabel": "LOG-02 · Row 05",
          "timestamp": "Thu 30 Sep, 02:04",
          "actor": "bernice",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 2",
          "outcome": "CLOSED",
          "detail": "6 seconds. The cheese says hello. Hello, cheese."
        },
        {
          "pinId": "d02-e06",
          "contextLabel": "LOG-02 · Row 06",
          "timestamp": "Thu 30 Sep, 03:26",
          "actor": "bernice",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 3",
          "outcome": "CLOSED",
          "detail": "5 seconds. Twice in one night! The cheese is just saying hello."
        },
        {
          "pinId": "d02-e07",
          "contextLabel": "LOG-02 · Row 07",
          "timestamp": "Thu 30 Sep, 04:26",
          "actor": "bernice",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 3",
          "outcome": "CLOSED",
          "detail": "5 seconds. Chatty tonight."
        },
        {
          "pinId": "d02-e08",
          "contextLabel": "LOG-02 · Row 08",
          "timestamp": "Thu 30 Sep, 05:26",
          "actor": "bernice",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 3",
          "outcome": "CLOSED",
          "detail": "5 seconds. I am off at six. Be good."
        },
        {
          "pinId": "d02-e09",
          "contextLabel": "LOG-02 · Row 09",
          "timestamp": "Fri 1 Oct, 02:04",
          "actor": "lionel",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 2",
          "outcome": "CLOSED",
          "detail": "8 seconds. Bernice says to say hello to the cheese. Hello, cheese."
        },
        {
          "pinId": "d02-e10",
          "contextLabel": "LOG-02 · Row 10",
          "timestamp": "Sat 2 Oct, 02:04",
          "actor": "lionel",
          "sourceIp": "Wrexham",
          "action": "ALARM",
          "target": "Sensor 2",
          "outcome": "CLOSED",
          "detail": "6 seconds. Hello again."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-03",
      "code": "CAVE-03",
      "title": "Cave Book",
      "subtitle": "Cold Ottery, one week",
      "categoryLabel": "CAVE BOOK",
      "date": "2 October 2027",
      "author": "Hector Mossingham",
      "meetingLocation": "The bench by the cave door",
      "attendeesPin": {
        "pinId": "d03-who",
        "contextLabel": "CAVE-03 · Present",
        "text": "Kept by Hector Mossingham, who goes in at six each morning."
      },
      "agendaItems": [
        {
          "heading": "Monday 27 September",
          "entries": [
            {
              "pinId": "d03-n01",
              "contextLabel": "CAVE-03 · Monday 27 September, Line 1",
              "text": "Eleven degrees. Floor wet. Air good. Turned rows 1 to 6."
            }
          ]
        },
        {
          "heading": "Tuesday 28 September",
          "entries": [
            {
              "pinId": "d03-n02",
              "contextLabel": "CAVE-03 · Tuesday 28 September, Line 1",
              "text": "Eleven degrees. Turned rows 7 to 12."
            }
          ]
        },
        {
          "heading": "Wednesday 29 September",
          "entries": [
            {
              "pinId": "d03-n03",
              "contextLabel": "CAVE-03 · Wednesday 29 September, Line 1",
              "text": "In before five to meet the van. Duskwarden rang before I had found the light. I was impressed, and so was the van."
            }
          ]
        },
        {
          "heading": "Thursday 30 September",
          "entries": [
            {
              "pinId": "d03-n04",
              "contextLabel": "CAVE-03 · Thursday 30 September, Line 1",
              "text": "Sixteen degrees on the wall thermometer at six. The cooler was blowing warm. I switched it off and on, and it thought better of it."
            },
            {
              "pinId": "d03-n05",
              "contextLabel": "CAVE-03 · Thursday 30 September, Line 2",
              "text": "It cannot have been long. No missed calls. I rang myself to make sure.",
            },
            {
              "pinId": "d03-n06",
              "contextLabel": "CAVE-03 · Thursday 30 September, Line 3",
              "text": "Forty cheeses on the top shelf have sweated through their cloths."
            }
          ]
        },
        {
          "heading": "Friday 1 October",
          "entries": [
            {
              "pinId": "d03-n07",
              "contextLabel": "CAVE-03 · Friday 1 October, Line 1",
              "text": "Back to eleven degrees. The forty will not keep now. Moved them to the front, to sell early and cheap."
            }
          ]
        },
        {
          "heading": "Saturday 2 October",
          "entries": [
            {
              "pinId": "d03-n08",
              "contextLabel": "CAVE-03 · Saturday 2 October, Line 1",
              "text": "Sold nine. A customer called it lively."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d03-a01",
          "contextLabel": "CAVE-03 · Action 1",
          "text": "New cloths for the top shelf."
        },
        {
          "pinId": "d03-a02",
          "contextLabel": "CAVE-03 · Action 2",
          "text": "Get the cooler looked at."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-04",
      "code": "MAIL-04",
      "title": "Two in the Morning",
      "subtitle": "Cold Ottery and Duskwarden",
      "categoryLabel": "EMAIL",
      "date": "4 October 2027",
      "author": "Hector Mossingham",
      "messages": [
        {
          "messageId": "m01",
          "from": "Hector Mossingham",
          "to": "Roland Peverstock, Duskwarden",
          "sentAt": "22 September 2027, 08:10",
          "subject": "Two in the morning",
          "headerPin": {
            "pinId": "d04-m01-h",
            "contextLabel": "MAIL-04 · Email 1 Heading",
            "text": "Hector Mossingham to Roland Peverstock, Duskwarden, 22 September 2027, 08:10. Subject: Two in the morning"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m01-p01",
              "contextLabel": "MAIL-04 · Email 1, Paragraph 1",
              "text": "Your desk rang me at five past two this morning, and at five past two yesterday. Both times it said that the cave was damp. It is a cheese cave. We make it damp."
            },
            {
              "pinId": "d04-m01-p02",
              "contextLabel": "MAIL-04 · Email 1, Paragraph 2",
              "text": "Please do not ring me about the damp at two in the morning."
            }
          ],
          "signature": "H. Mossingham"
        },
        {
          "messageId": "m02",
          "from": "Roland Peverstock, Duskwarden",
          "to": "Hector Mossingham",
          "sentAt": "22 September 2027, 09:00",
          "subject": "RE: Two in the morning",
          "headerPin": {
            "pinId": "d04-m02-h",
            "contextLabel": "MAIL-04 · Email 2 Heading",
            "text": "Roland Peverstock, Duskwarden to Hector Mossingham, 22 September 2027, 09:00. Subject: RE: Two in the morning"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m02-p01",
              "contextLabel": "MAIL-04 · Email 2, Paragraph 1",
              "text": "I am so sorry. I have told the night desk that yours is a chatty cave, and that there is no need to ring."
            },
            {
              "pinId": "d04-m02-p02",
              "contextLabel": "MAIL-04 · Email 2, Paragraph 2",
              "text": "We can also pause sensor 2 for half an hour each night, so that it does not go off at all. There is a short form."
            }
          ],
          "signature": "Roland Peverstock, Director"
        },
        {
          "messageId": "m03",
          "from": "Hector Mossingham",
          "to": "Roland Peverstock, Duskwarden",
          "sentAt": "22 September 2027, 09:20",
          "subject": "RE: Two in the morning",
          "headerPin": {
            "pinId": "d04-m03-h",
            "contextLabel": "MAIL-04 · Email 3 Heading",
            "text": "Hector Mossingham to Roland Peverstock, Duskwarden, 22 September 2027, 09:20. Subject: RE: Two in the morning"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m03-p01",
              "contextLabel": "MAIL-04 · Email 3, Paragraph 1",
              "text": "Thank you. I will find the form."
            }
          ],
          "signature": "H. Mossingham"
        },
        {
          "messageId": "m04",
          "from": "Hector Mossingham",
          "to": "Roland Peverstock, Duskwarden",
          "sentAt": "4 October 2027, 10:15",
          "subject": "Thursday morning",
          "headerPin": {
            "pinId": "d04-m04-h",
            "contextLabel": "MAIL-04 · Email 4 Heading",
            "text": "Hector Mossingham to Roland Peverstock, Duskwarden, 4 October 2027, 10:15. Subject: Thursday morning"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m04-p01",
              "contextLabel": "MAIL-04 · Email 4, Paragraph 1",
              "text": "I lost forty cheeses on Thursday. If I sign, I would like to be rung about everything except the damp at two, which is all that I asked for in the first place. I would pay more for it."
            }
          ],
          "signature": "H. Mossingham"
        },
        {
          "messageId": "m05",
          "from": "Roland Peverstock, Duskwarden",
          "to": "Hector Mossingham",
          "sentAt": "4 October 2027, 11:40",
          "subject": "RE: Thursday morning",
          "headerPin": {
            "pinId": "d04-m05-h",
            "contextLabel": "MAIL-04 · Email 5 Heading",
            "text": "Roland Peverstock, Duskwarden to Hector Mossingham, 4 October 2027, 11:40. Subject: RE: Thursday morning"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m05-p01",
              "contextLabel": "MAIL-04 · Email 5, Paragraph 1",
              "text": "I am so sorry about the cheese. That is not how the desk works today. It has ten seconds for each alarm, the same for all 412 sites. If you want something different, I would need it in the contract."
            },
            {
              "pinId": "d04-m05-p02",
              "contextLabel": "MAIL-04 · Email 5, Paragraph 2",
              "text": "Did you ever find the form?"
            }
          ],
          "signature": "Roland Peverstock, Director"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-05",
      "code": "CARD-05",
      "title": "What Runs When",
      "subtitle": "Card on the cave wall",
      "categoryLabel": "MACHINE CARD",
      "date": "20 September 2027",
      "author": "Hector Mossingham",
      "headerNotePin": {
        "pinId": "d05-head",
        "contextLabel": "CARD-05 · Heading",
        "text": "Set for every night of the week. Please do not adjust anything because it looks lonely."
      },
      "columns": [
        "Machine",
        "Starts",
        "Runs for",
        "What it does"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d05-w01-c1",
              "contextLabel": "CARD-05 · Row 01 Machine",
              "text": "Mist"
            },
            {
              "pinId": "d05-w01-c2",
              "contextLabel": "CARD-05 · Row 01 Starts",
              "text": "02:00"
            },
            {
              "pinId": "d05-w01-c3",
              "contextLabel": "CARD-05 · Row 01 Runs for",
              "text": "10 minutes"
            },
            {
              "pinId": "d05-w01-c4",
              "contextLabel": "CARD-05 · Row 01 What it does",
              "text": "Makes the air damp."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d05-w02-c1",
              "contextLabel": "CARD-05 · Row 02 Machine",
              "text": "Cooler"
            },
            {
              "pinId": "d05-w02-c2",
              "contextLabel": "CARD-05 · Row 02 Starts",
              "text": "All day"
            },
            {
              "pinId": "d05-w02-c3",
              "contextLabel": "CARD-05 · Row 02 Runs for",
              "text": "All day"
            },
            {
              "pinId": "d05-w02-c4",
              "contextLabel": "CARD-05 · Row 02 What it does",
              "text": "Holds the cave at 11 degrees."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d05-w03-c1",
              "contextLabel": "CARD-05 · Row 03 Machine",
              "text": "Cooler, melting its own ice"
            },
            {
              "pinId": "d05-w03-c2",
              "contextLabel": "CARD-05 · Row 03 Starts",
              "text": "03:00"
            },
            {
              "pinId": "d05-w03-c3",
              "contextLabel": "CARD-05 · Row 03 Runs for",
              "text": "10 minutes"
            },
            {
              "pinId": "d05-w03-c4",
              "contextLabel": "CARD-05 · Row 03 What it does",
              "text": "Blows warm, but not for long enough to warm the cave."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d05-w04-c1",
              "contextLabel": "CARD-05 · Row 04 Machine",
              "text": "Sensor 1"
            },
            {
              "pinId": "d05-w04-c2",
              "contextLabel": "CARD-05 · Row 04 Starts",
              "text": "When the door opens"
            },
            {
              "pinId": "d05-w04-c3",
              "contextLabel": "CARD-05 · Row 04 Runs for",
              "text": "Until it is shut"
            },
            {
              "pinId": "d05-w04-c4",
              "contextLabel": "CARD-05 · Row 04 What it does",
              "text": "Listens for thieves, and for Hector."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d05-w05-c1",
              "contextLabel": "CARD-05 · Row 05 Machine",
              "text": "Sensor 2"
            },
            {
              "pinId": "d05-w05-c2",
              "contextLabel": "CARD-05 · Row 05 Starts",
              "text": "When it is very damp"
            },
            {
              "pinId": "d05-w05-c3",
              "contextLabel": "CARD-05 · Row 05 Runs for",
              "text": "Until it is less damp"
            },
            {
              "pinId": "d05-w05-c4",
              "contextLabel": "CARD-05 · Row 05 What it does",
              "text": "Sends one alarm."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d05-w06-c1",
              "contextLabel": "CARD-05 · Row 06 Machine",
              "text": "Sensor 3"
            },
            {
              "pinId": "d05-w06-c2",
              "contextLabel": "CARD-05 · Row 06 Starts",
              "text": "Above 13 degrees"
            },
            {
              "pinId": "d05-w06-c3",
              "contextLabel": "CARD-05 · Row 06 Runs for",
              "text": "Until it is cool"
            },
            {
              "pinId": "d05-w06-c4",
              "contextLabel": "CARD-05 · Row 06 What it does",
              "text": "Sends an alarm, and another every hour."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d05-w07-c1",
              "contextLabel": "CARD-05 · Row 07 Machine",
              "text": "Radio"
            },
            {
              "pinId": "d05-w07-c2",
              "contextLabel": "CARD-05 · Row 07 Starts",
              "text": "06:00"
            },
            {
              "pinId": "d05-w07-c3",
              "contextLabel": "CARD-05 · Row 07 Runs for",
              "text": "While Hector is in"
            },
            {
              "pinId": "d05-w07-c4",
              "contextLabel": "CARD-05 · Row 07 What it does",
              "text": "Brass bands."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Emails with Duskwarden",
      "providerName": "Cold Ottery Cheese, office",
      "description": "What was said after the first two nights, and after the cheese was lost.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Card on the cave wall",
      "providerName": "Cold Ottery Cheese, the cave",
      "description": "Which machines run in the cave, and when.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Bernice Talloway",
      "role": "Night Desk",
      "organisation": "Duskwarden Ltd",
      "location": "By telephone, before her shift",
      "look": { "skin": 5, "hair": "bun", "tone": "grey", "top": "cardigan", "colour": "violet", "specs": "half", "lines": true },
      "bio": "Has worked nights for 19 years. Knits between alarms.",
      "openingLine": "Is this about the cheese? How are they?",
      "defaultPinReaction": "I would have to look that up. Everything after midnight runs together.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Why do you say hello to the cheese?",
          "response": "You get 412 sites, and most of them only turn up when something is wrong. Cold Ottery comes on every night, just after two. You get used to a face.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Bernice Talloway on the Cheese"
        },
        {
          "id": "p01-q02",
          "prompt": "How long do you have for each alarm?",
          "response": "Ten seconds, and then the box goes red. I see the name of the site first. The rest is in small print underneath. I have never had a red box.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Bernice Talloway on Ten Seconds"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-e06",
            "d02-e07",
            "d02-e08",
            "d03-n04",
            "d03-n05",
            "d03-n06",
            "d03-n07",
            "d05-w06-c1",
            "d04-m04-p01"
          ],
          "reaction": "Just a minute. I’ve got Thursday here. Sensor 3, three times. I got as far as Cold Ottery. I never read the number underneath. Oh, those poor cheeses.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Bernice Talloway shown Thursday Morning",
          "early": {
            "questionId": "p01-q02",
            "reaction": "Caves have their moods, and so do cheeses. It was a long night, and I got a whole sleeve done. I should like to know how they are getting on.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Bernice Talloway shown the Night"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-e01",
            "d02-e02",
            "d02-e03",
            "d02-e05",
            "d02-e09",
            "d02-e10",
            "d05-w01-c1",
            "d05-w01-c2",
            "d05-w01-c4",
            "d04-m02-p01",
            "d05-w05-c1"
          ],
          "reaction": "That is only the damp. Mr Peverstock told us that it was a chatty cave, and not to ring.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Bernice Talloway shown the Two O’clock Alarm"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a person looks into every alarm, and rings if there is no good reason for it."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it aims to close an alarm in ten seconds."
      },
      {
        "id": "c-03",
        "text": "The supplier says that three sensors watch the cave."
      },
      {
        "id": "c-04",
        "text": "The supplier says that the cave is watched by day as well as by night."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A broken sensor goes off at the same time each night."
      },
      {
        "id": "e-02",
        "text": "No alarm reached the desk on the night when the cave got warm."
      },
      {
        "id": "e-03",
        "text": "The desk took too long to ring when somebody opened the cave door."
      },
      {
        "id": "e-04",
        "text": "Some alarms were closed in seconds, and nobody checked what had set them off."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A thief could empty the shelves before anybody rang."
      },
      {
        "id": "m-02",
        "text": "The cheese could spoil while a working alarm goes off and the owner sleeps."
      },
      {
        "id": "m-03",
        "text": "The keyholder could be woken every night for nothing, and switch the alarm off."
      },
      {
        "id": "m-04",
        "text": "Visitors could walk in by day, and nobody would know."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A new sensor 2 is fitted, and it stays quiet for a week, before we sign."
    },
    {
      "id": "k-02",
      "text": "Any alarm from sensor 3 is rung through to the keyholder within five minutes, tested at night, before we sign."
    },
    {
      "id": "k-03",
      "text": "Duskwarden gives our cave the attention it deserves, and rings when it seems right."
    },
    {
      "id": "k-04",
      "text": "No alarm is closed until the desk has written down which sensor it was and why it went off, starting before we sign."
    },
    {
      "id": "k-05",
      "text": "Sensor 2 is paused from 02:00 to 02:30, and at no other time, so that the nightly alarm stops, before we sign."
    },
    {
      "id": "k-06",
      "text": "The door alarm is rung through to the keyholder within five minutes, tested at night, before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
