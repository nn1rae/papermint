import type { CaseDefinition } from '../src/engine/types';

export const SHORT_04: CaseDefinition = {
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
  "id": "hoppertide-feeders-2027",
  "title": "The Parrot Has Been Spoken To",
  "clientOrganisation": "Candlewick Hall",
  "clientSector": "Retirement home for parrots",
  "supplierName": "Hoppertide Ltd",
  "proposedService": "A microphone in the sunroom that takes orders for food and changes to feeding",
  "dataHeldSummary": "Recordings of the keepers’ voices, and the diets and medicines of 19 parrots",
  "contractValueSummary": "£5,200 a year",
  "decisionDeadlineSummary": "Friday 4 June 2027, 17:00",
  "briefLeadText": "My keepers have their hands full, usually of parrot. Hoppertide lets them order the food by talking. We have had it on trial, and I now own more mangoes than I can explain. If the keepers can trust it, I shall buy it. If they cannot, I need to know by five.",
  "managerName": "Augusta Pellow",
  "managerRole": "Matron",
  "places": [
    {
      "id": "place-01",
      "name": "Candlewick Hall",
      "kindLabel": "HOME · 19 PARROTS",
      "city": "Nether Plumley",
      "summary": "Large sunroom, small piano. Visiting hours are loud.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Hoppertide",
      "kindLabel": "SUPPLIER · FIVE PEOPLE",
      "city": "Kettering",
      "summary": "Makes feeders for hens, horses and now parrots.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Supplier Answers",
      "subtitle": "Filled in by Hoppertide",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "1 June 2027",
      "author": "Fitzroy Umberslade",
      "respondentOrg": "Hoppertide Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signature",
        "text": "Answered by Fitzroy Umberslade, Director, 1 June 2027. I have kept hens all my life."
      },
      "rows": [
        {
          "rowId": "r01",
          "refCode": "Q1",
          "domain": "Who is speaking",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 [Q1] Question",
            "text": "How do you know who gave an order?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 [Q1] Answer",
            "text": "BY VOICE"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 [Q1] Note",
            "text": "We learn each keeper’s voice. An order goes through only when that keeper is speaking, and the log records their name."
          }
        },
        {
          "rowId": "r02",
          "refCode": "Q2",
          "domain": "Recordings",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 [Q2] Question",
            "text": "Could somebody play a recording of a keeper?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 [Q2] Answer",
            "text": "NO"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 [Q2] Note",
            "text": "The microphone can tell a loudspeaker from a living creature. Loudspeakers are refused."
          }
        },
        {
          "rowId": "r03",
          "refCode": "Q3",
          "domain": "Banned food",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 [Q3] Question",
            "text": "Is there anything it will never order?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 [Q3] Answer",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 [Q3] Note",
            "text": "You gave us a list. Avocado is at the top, because it can kill a parrot. Nobody can order from the list, whoever they are."
          }
        },
        {
          "rowId": "r04",
          "refCode": "Q4",
          "domain": "New voices",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 [Q4] Question",
            "text": "Who decides which voices it obeys?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 [Q4] Answer",
            "text": "YOU DO"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 [Q4] Note",
            "text": "We add a voice when the home asks us in writing. We never add our own."
          }
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-02",
      "code": "BOOK-02",
      "title": "Day Book",
      "subtitle": "Candlewick Hall, one week",
      "categoryLabel": "DAY BOOK",
      "date": "28 May 2027",
      "author": "Nuala Treadgould",
      "meetingLocation": "The kitchen",
      "attendeesPin": {
        "pinId": "d02-who",
        "contextLabel": "BOOK-02 · Present",
        "text": "Keepers: Winnie Applethwaite, Desmond Orrick and Nuala Treadgould. Residents: nineteen."
      },
      "agendaItems": [
        {
          "heading": "Monday 24 May",
          "entries": [
            {
              "pinId": "d02-n01",
              "contextLabel": "BOOK-02 · Monday 24 May, Line 1",
              "text": "Winnie has a cold, and the microphone did not know her. Hoppertide sorted it out before lunch."
            }
          ]
        },
        {
          "heading": "Tuesday 25 May",
          "entries": [
            {
              "pinId": "d02-n02",
              "contextLabel": "BOOK-02 · Tuesday 25 May, Line 1",
              "text": "Desmond asked the microphone for an avocado, for his own sandwich. It said no."
            },
            {
              "pinId": "d02-n03",
              "contextLabel": "BOOK-02 · Tuesday 25 May, Line 2",
              "text": "Winnie left at four for Llandudno and the whist. She is back on Saturday."
            }
          ]
        },
        {
          "heading": "Wednesday 26 May",
          "entries": [
            {
              "pinId": "d02-n04",
              "contextLabel": "BOOK-02 · Wednesday 26 May, Line 1",
              "text": "The Colonel is missing Winnie. He has sat on the piano all morning, coughing her cough."
            },
            {
              "pinId": "d02-n05",
              "contextLabel": "BOOK-02 · Wednesday 26 May, Line 2",
              "text": "Two dozen mangoes came. They are not on the shopping board."
            }
          ]
        },
        {
          "heading": "Thursday 27 May",
          "entries": [
            {
              "pinId": "d02-n06",
              "contextLabel": "BOOK-02 · Thursday 27 May, Line 1",
              "text": "More mangoes. Desmond has made chutney."
            },
            {
              "pinId": "d02-n07",
              "contextLabel": "BOOK-02 · Thursday 27 May, Line 2",
              "text": "I played the microphone a recording of myself, to see what it would do. It was not having it."
            }
          ]
        },
        {
          "heading": "Friday 28 May",
          "entries": [
            {
              "pinId": "d02-n08",
              "contextLabel": "BOOK-02 · Friday 28 May, Line 1",
              "text": "The Colonel answered the telephone as Winnie and told the plumber to come at nine. The plumber came. The parrot has been spoken to."
            },
            {
              "pinId": "d02-n09",
              "contextLabel": "BOOK-02 · Friday 28 May, Line 2",
              "text": "We have now been sent seventy-two mangoes."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d02-a01",
          "contextLabel": "BOOK-02 · Action 1",
          "text": "Desmond to find more jars."
        },
        {
          "pinId": "d02-a02",
          "contextLabel": "BOOK-02 · Action 2",
          "text": "Somebody to apologise to the plumber."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "LOG-03",
      "title": "Orders by Voice",
      "subtitle": "Sunroom microphone, one week",
      "categoryLabel": "ORDER LOG",
      "date": "29 May 2027",
      "author": "Hoppertide Ltd",
      "systemName": "Hoppertide voice orders",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Every order and change at Candlewick Hall, Monday 24 to Friday 28 May 2027. Times are UK time. Voice match is out of 100."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "Mon 24 May, 08:05",
          "actor": "winnie",
          "sourceIp": "192.168.4.11",
          "action": "ORDER",
          "target": "Carrots, 2 kg",
          "outcome": "REFUSED",
          "detail": "Voice match 84. Pass mark 95."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "Mon 24 May, 11:30",
          "actor": "hoppertide",
          "sourceIp": "192.0.2.18",
          "action": "SET PASS MARK",
          "target": "All voices",
          "outcome": "DONE",
          "detail": "From 95 to 80."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "Mon 24 May, 11:42",
          "actor": "winnie",
          "sourceIp": "192.168.4.11",
          "action": "ORDER",
          "target": "Carrots, 2 kg",
          "outcome": "ALLOWED",
          "detail": "Voice match 85. Pass mark 80."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Tue 25 May, 12:50",
          "actor": "desmond",
          "sourceIp": "192.168.4.11",
          "action": "ORDER",
          "target": "Avocado, one",
          "outcome": "REFUSED",
          "detail": "Voice match 98. Banned food."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Wed 26 May, 06:41",
          "actor": "winnie",
          "sourceIp": "192.168.4.11",
          "action": "ORDER",
          "target": "Mangoes, two dozen",
          "outcome": "ALLOWED",
          "detail": "Voice match 82. Pass mark 80."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "Wed 26 May, 14:10",
          "actor": "h.brackwater",
          "sourceIp": "192.168.4.11",
          "action": "CHANGE FEED",
          "target": "Gladys, cockatoo",
          "outcome": "ALLOWED",
          "detail": "Voice match 97. Pass mark 80. No grapes for 14 days."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "Thu 27 May, 06:38",
          "actor": "winnie",
          "sourceIp": "192.168.4.11",
          "action": "ORDER",
          "target": "Mangoes, two dozen",
          "outcome": "ALLOWED",
          "detail": "Voice match 83. Pass mark 80."
        },
        {
          "pinId": "d03-e08",
          "contextLabel": "LOG-03 · Row 08",
          "timestamp": "Thu 27 May, 10:15",
          "actor": "unknown",
          "sourceIp": "192.168.4.11",
          "action": "ORDER",
          "target": "Sunflower seeds, 1 kg",
          "outcome": "REFUSED",
          "detail": "Sound came from a loudspeaker."
        },
        {
          "pinId": "d03-e09",
          "contextLabel": "LOG-03 · Row 09",
          "timestamp": "Fri 28 May, 06:40",
          "actor": "winnie",
          "sourceIp": "192.168.4.11",
          "action": "ORDER",
          "target": "Mangoes, two dozen",
          "outcome": "ALLOWED",
          "detail": "Voice match 82. Pass mark 80."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "LIST-04",
      "title": "Voice List",
      "subtitle": "Kept by the Matron",
      "categoryLabel": "REGISTER",
      "date": "20 May 2027",
      "author": "Augusta Pellow",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "LIST-04 · Heading",
        "text": "Voices that I have asked Hoppertide to add, in writing."
      },
      "columns": [
        "Voice",
        "Who they are",
        "Asked for on",
        "Answer"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "LIST-04 · Row 01 Voice",
              "text": "Winnie Applethwaite"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "LIST-04 · Row 01 Who they are",
              "text": "Keeper, 22 years here"
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "LIST-04 · Row 01 Asked for on",
              "text": "14 May"
            },
            {
              "pinId": "d04-w01-c4",
              "contextLabel": "LIST-04 · Row 01 Answer",
              "text": "Added"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "LIST-04 · Row 02 Voice",
              "text": "Desmond Orrick"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "LIST-04 · Row 02 Who they are",
              "text": "Keeper"
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "LIST-04 · Row 02 Asked for on",
              "text": "14 May"
            },
            {
              "pinId": "d04-w02-c4",
              "contextLabel": "LIST-04 · Row 02 Answer",
              "text": "Added"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "LIST-04 · Row 03 Voice",
              "text": "Nuala Treadgould"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "LIST-04 · Row 03 Who they are",
              "text": "Keeper"
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "LIST-04 · Row 03 Asked for on",
              "text": "14 May"
            },
            {
              "pinId": "d04-w03-c4",
              "contextLabel": "LIST-04 · Row 03 Answer",
              "text": "Added"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "LIST-04 · Row 04 Voice",
              "text": "Dr Hermia Brackwater"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "LIST-04 · Row 04 Who they are",
              "text": "Our vet. Comes on Wednesdays"
            },
            {
              "pinId": "d04-w04-c3",
              "contextLabel": "LIST-04 · Row 04 Asked for on",
              "text": "19 May"
            },
            {
              "pinId": "d04-w04-c4",
              "contextLabel": "LIST-04 · Row 04 Answer",
              "text": "Added"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d04-w05-c1",
              "contextLabel": "LIST-04 · Row 05 Voice",
              "text": "Desmond’s mother"
            },
            {
              "pinId": "d04-w05-c2",
              "contextLabel": "LIST-04 · Row 05 Who they are",
              "text": "Likes to be involved"
            },
            {
              "pinId": "d04-w05-c3",
              "contextLabel": "LIST-04 · Row 05 Asked for on",
              "text": "Not asked for"
            },
            {
              "pinId": "d04-w05-c4",
              "contextLabel": "LIST-04 · Row 05 Answer",
              "text": "No"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "MAIL-05",
      "title": "Winnie’s Cold",
      "subtitle": "Candlewick Hall and Hoppertide",
      "categoryLabel": "EMAIL",
      "date": "25 May 2027",
      "author": "Nuala Treadgould",
      "messages": [
        {
          "messageId": "m01",
          "from": "Nuala Treadgould",
          "to": "Fitzroy Umberslade, Hoppertide",
          "sentAt": "24 May 2027, 11:05",
          "subject": "Winnie’s cold",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "MAIL-05 · Email 1 Heading",
            "text": "Nuala Treadgould to Fitzroy Umberslade, Hoppertide, 24 May 2027, 11:05. Subject: Winnie’s cold"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 1",
              "text": "Winnie has a cold, and your microphone says that she is not Winnie. She has been Winnie for sixty-one years and is taking it badly."
            },
            {
              "pinId": "d05-m01-p02",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 2",
              "text": "Can you help?"
            }
          ],
          "signature": "Nuala, kitchen"
        },
        {
          "messageId": "m02",
          "from": "Fitzroy Umberslade, Hoppertide",
          "to": "Nuala Treadgould",
          "sentAt": "24 May 2027, 11:33",
          "subject": "RE: Winnie’s cold",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "MAIL-05 · Email 2 Heading",
            "text": "Fitzroy Umberslade, Hoppertide to Nuala Treadgould, 24 May 2027, 11:33. Subject: RE: Winnie’s cold"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 1",
              "text": "Poor Winnie. I have lowered the pass mark for everybody, so that nobody feels singled out. Our usual mark is 95. Do remind me to put it back."
            },
            {
              "pinId": "d05-m02-p02",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 2",
              "text": "There is also a badge reader in the base. A keeper taps a badge and then speaks. Yours is switched off, because nobody has asked for it."
            }
          ],
          "signature": "Fitzroy"
        },
        {
          "messageId": "m03",
          "from": "Nuala Treadgould",
          "to": "Fitzroy Umberslade, Hoppertide",
          "sentAt": "25 May 2027, 16:20",
          "subject": "RE: Winnie’s cold",
          "headerPin": {
            "pinId": "d05-m03-h",
            "contextLabel": "MAIL-05 · Email 3 Heading",
            "text": "Nuala Treadgould to Fitzroy Umberslade, Hoppertide, 25 May 2027, 16:20. Subject: RE: Winnie’s cold"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m03-p01",
              "contextLabel": "MAIL-05 · Email 3, Paragraph 1",
              "text": "She has gone to Llandudno and taken the cold with her. Thank you."
            }
          ],
          "signature": "Nuala, kitchen"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Voice list",
      "providerName": "Candlewick Hall, Matron",
      "description": "Whose voices the home asked for, and when.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Emails about Winnie’s cold",
      "providerName": "Candlewick Hall, kitchen",
      "description": "What Hoppertide did on Monday 24 May.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Winnie Applethwaite",
      "role": "Keeper",
      "organisation": "Candlewick Hall",
      "location": "The sunroom",
      "tileAccent": "coral",
      "portraitVariant": 3,
      "bio": "Has looked after the parrots for 22 years. Came second at the whist.",
      "openingLine": "Sit anywhere, love. Not there. That is the Colonel’s.",
      "defaultPinReaction": "I could not tell you, love. I only do the birds.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What did you order while you were in Llandudno?",
          "response": "A pot of tea and a toasted teacake. I do not own a mobile telephone. The birds were Desmond’s worry until Saturday.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Winnie Applethwaite on Llandudno"
        },
        {
          "id": "p01-q02",
          "prompt": "What do you say on your breakfast round?",
          "response": "The same every day. “Morning, my loves. Two dozen mangoes, please.” It is only my joke. I say it with the microphone off, and then I switch it on and order carrots. The Colonel has the front perch. He has never thought it was a joke.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Winnie Applethwaite on Breakfast"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-e05",
            "d03-e07",
            "d03-e09",
            "d02-n04",
            "d02-n08",
            "d01-r01-a",
            "d01-r01-c"
          ],
          "reaction": "I was playing cards by the sea, love. That is not me. That is somebody who sits on the piano and thinks he is owed a mango.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Winnie Applethwaite shown the Winnie Orders"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e06"
          ],
          "reaction": "That is the vet. Gladys had been at the grapes again. Matron asked for the vet to have a voice, so that we would not have to write it all down.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Winnie Applethwaite shown the Grapes"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that it adds a voice only when the home asks in writing."
      },
      {
        "id": "c-02",
        "text": "The supplier says that nobody can order food from the banned list."
      },
      {
        "id": "c-03",
        "text": "The supplier says that an order goes through only when the named keeper is speaking."
      },
      {
        "id": "c-04",
        "text": "The supplier says that a recording of a keeper is refused."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A keeper’s name is on orders that were spoken in the sunroom while she was in another town."
      },
      {
        "id": "e-02",
        "text": "Avocado was ordered by voice, and the order was allowed."
      },
      {
        "id": "e-03",
        "text": "Sound from a loudspeaker was accepted as a living keeper."
      },
      {
        "id": "e-04",
        "text": "The microphone obeyed a voice that the home had never asked for."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Anybody with a telephone and an old message could run the kitchen."
      },
      {
        "id": "m-02",
        "text": "Outsiders could be given control of the feeding, and the home would not be told."
      },
      {
        "id": "m-03",
        "text": "One mistake at the microphone could poison a bird."
      },
      {
        "id": "m-04",
        "text": "Whoever sounds right can change what the birds are given, and the wrong person will be blamed."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A keeper taps a badge before any order or change goes through, and we see one refused without it, before we pay."
    },
    {
      "id": "k-02",
      "text": "Every order shows at once on a screen in the kitchen, where the keeper on duty can cancel it, starting before we pay."
    },
    {
      "id": "k-03",
      "text": "Hoppertide does its best to be sure who is speaking, and improves this when it can."
    },
    {
      "id": "k-04",
      "text": "Loudspeakers are refused, tested with three different telephones, before we pay."
    },
    {
      "id": "k-05",
      "text": "The pass mark goes back to 95 for every voice, and changes only when the Matron agrees in writing, before we pay."
    },
    {
      "id": "k-06",
      "text": "The voice of H. Brackwater is removed, with proof in writing, before we pay."
    }
  ],
  "encodedSolution": "dd1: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"
};
