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
