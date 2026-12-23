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
