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
