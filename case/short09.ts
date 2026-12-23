import type { CaseDefinition } from '../src/engine/types';

export const SHORT_09: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
  "dataHeldSummary": "640 whole cheeses worth about £210,000, one door code and the number of the telephone by the bed",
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
      "queryWindowPin": {
        "pinId": "d02-qw",
        "contextLabel": "LOG-02 · What This Covers",
        "text": "Every alarm from Cold Ottery between 22:00 and 06:00, from the morning of Monday 27 September to the morning of Saturday 2 October 2027. Times are UK time. “Closed” means dealt with, and no call made. We aim to close an alarm in ten seconds, at all 412 sites."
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
              "text": "Floor wet. Air good. Turned rows 1 to 6."
            }
          ]
        },
        {
          "heading": "Tuesday 28 September",
          "entries": [
            {
              "pinId": "d03-n02",
              "contextLabel": "CAVE-03 · Tuesday 28 September, Line 1",
              "text": "Turned rows 7 to 12."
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
              "text": "Sixteen degrees at six o’clock. The cooler was blowing warm. I switched it off and on, and it thought better of it."
            },
            {
              "pinId": "d03-n05",
              "contextLabel": "CAVE-03 · Thursday 30 September, Line 2",
              "text": "It cannot have been like that for long, or somebody would have rung."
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
          "subject": "Thursday night",
          "headerPin": {
            "pinId": "d04-m04-h",
            "contextLabel": "MAIL-04 · Email 4 Heading",
            "text": "Hector Mossingham to Roland Peverstock, Duskwarden, 4 October 2027, 10:15. Subject: Thursday night"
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
          "subject": "RE: Thursday night",
          "headerPin": {
            "pinId": "d04-m05-h",
            "contextLabel": "MAIL-04 · Email 5 Heading",
            "text": "Roland Peverstock, Duskwarden to Hector Mossingham, 4 October 2027, 11:40. Subject: RE: Thursday night"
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
      "tileAccent": "mint",
      "portraitVariant": 5,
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
            "d03-n07"
          ],
          "reaction": "That says 3. I saw Cold Ottery come up, and I thought that I knew what it was. I never read the number. Oh, those poor cheeses.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Bernice Talloway shown Thursday Night"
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
            "d05-w01-c4"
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
