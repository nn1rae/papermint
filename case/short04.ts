import type { CaseDefinition } from '../src/engine/types';

export const SHORT_04: CaseDefinition = {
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
      "look": { "skin": 1, "hair": "curls", "tone": "grey", "top": "overalls", "colour": "green", "extra": "parrot", "lines": true },
      "bio": "Has looked after the parrots for 22 years. Came second at the whist.",
      "openingLine": "Sit anywhere, love. Not there. That is the Colonel’s.",
      "defaultPinReaction": "I’ve nothing to add to that, love. I only do the birds.",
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
            "d01-r01-c",
            "d02-n05",
            "d02-n06",
            "d02-n09"
          ],
          "reaction": "I was playing cards by the sea, love. That is not me. That is somebody who sits on the piano and thinks he is owed a mango.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Winnie Applethwaite shown the Winnie Orders",
          "early": {
            "questionId": "p01-q01",
            "reaction": "There is always a noise in that sunroom, love, and always fruit on the floor. I stopped keeping count years ago. Mind your sleeve.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Winnie Applethwaite shown the Sunroom"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e06",
            "d04-w04-c1"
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
