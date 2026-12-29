import type { CaseDefinition } from '../src/engine/types';

export const SHORT_10: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "schedule": {
    "days": [
      "THURSDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "kindlewick-2027",
  "title": "Ask the Badger About Refunds",
  "clientOrganisation": "Brackenlow Steam Railway",
  "clientSector": "Steam railway, six miles long",
  "supplierName": "Kindlewick Ltd",
  "proposedService": "A chat assistant that answers visitors as Clement, the railway’s badger",
  "dataHeldSummary": "Messages from about 9,000 visitors a year",
  "contractValueSummary": "£3,360 a year",
  "decisionDeadlineSummary": "Thursday 4 November 2027, 17:00",
  "briefLeadText": "Clement has been our badger since 1974. He is a costume, and in August he is mostly Mr Pobjoy from the ticket window. Now Kindlewick has a computer that writes as him, and it has answered our visitors on trial since 18 October. They adore him. In all that time we have lost only one train, on Sunday 24 October, to a cow. May I keep him?",
  "managerName": "Marjorie Applegarth",
  "managerRole": "Station Master",
  "places": [
    {
      "id": "place-01",
      "name": "Brackenlow",
      "kindLabel": "STEAM RAILWAY · 6 MILES",
      "city": "Brackenlow",
      "summary": "Three engines, a viaduct and a very old badger.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Kindlewick",
      "kindLabel": "SUPPLIER · 11 PEOPLE",
      "city": "Kettering",
      "summary": "It writes for a badger and an otter.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "brief",
      "id": "doc-01",
      "code": "MEET-01",
      "title": "Meet Your Badger",
      "subtitle": "Kindlewick, for Brackenlow Steam Railway",
      "categoryLabel": "INTRODUCTION",
      "date": "25 October 2027",
      "author": "Fenella Strake",
      "fromRole": "Fenella Strake, Character Writer, Kindlewick",
      "toRole": "Marjorie Applegarth, Station Master",
      "metadataRows": [
        {
          "label": "Name",
          "valuePin": {
            "pinId": "d01-m01",
            "contextLabel": "MEET-01 · Name",
            "text": "Clement"
          }
        },
        {
          "label": "Hours",
          "valuePin": {
            "pinId": "d01-m02",
            "contextLabel": "MEET-01 · Hours",
            "text": "Day and night"
          }
        },
        {
          "label": "Speaks for",
          "valuePin": {
            "pinId": "d01-m03",
            "contextLabel": "MEET-01 · Speaks for",
            "text": "Brackenlow Steam Railway"
          }
        },
        {
          "label": "Small print",
          "valuePin": {
            "pinId": "d01-m04",
            "contextLabel": "MEET-01 · Small print",
            "text": "Clement can make mistakes."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p01",
          "contextLabel": "MEET-01 · Paragraph 1",
          "text": "Clement has read your ticket rules from beginning to end, and he keeps to them."
        },
        {
          "pinId": "d01-p02",
          "contextLabel": "MEET-01 · Paragraph 2",
          "text": "He cannot touch your money. Refunds are paid by a person at your ticket window, as they always were."
        },
        {
          "pinId": "d01-p03",
          "contextLabel": "MEET-01 · Paragraph 3",
          "text": "If anybody asks whether he is a real badger, he tells them the truth."
        },
        {
          "pinId": "d01-p04",
          "contextLabel": "MEET-01 · Paragraph 4",
          "text": "If something is lost, or somebody is hurt, he rings the bell at your ticket window and fetches a person."
        },
        {
          "pinId": "d01-p05",
          "contextLabel": "MEET-01 · Paragraph 5",
          "text": "So far 94 of your visitors have given him a mark out of five. The average is 4.9. Our otter gets 4.3, and he works for a building society."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-02",
      "code": "RULES-02",
      "title": "Ticket Rules",
      "subtitle": "Brackenlow Steam Railway",
      "categoryLabel": "TICKET RULES",
      "date": "1 March 2027",
      "author": "Marjorie Applegarth",
      "docControl": {
        "versionPin": {
          "pinId": "d02-dc1",
          "contextLabel": "RULES-02 · Version",
          "text": "Version 9, 1 March 2027"
        },
        "ownerPin": {
          "pinId": "d02-dc2",
          "contextLabel": "RULES-02 · Owner",
          "text": "Marjorie Applegarth, Station Master"
        },
        "reviewCyclePin": {
          "pinId": "d02-dc3",
          "contextLabel": "RULES-02 · Review",
          "text": "Every March, before the first train"
        },
        "classificationPin": {
          "pinId": "d02-dc4",
          "contextLabel": "RULES-02 · Who It Is For",
          "text": "Everybody with a ticket"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Getting your money back",
          "clauses": [
            {
              "pinId": "d02-s11",
              "contextLabel": "RULES-02 · Rule 1.1",
              "text": "1.1 Tell us two full days before your train, and you get all of it back."
            },
            {
              "pinId": "d02-s12",
              "contextLabel": "RULES-02 · Rule 1.2",
              "text": "1.2 After that we do not give money back. You may move to another day, once, for nothing."
            },
            {
              "pinId": "d02-s13",
              "contextLabel": "RULES-02 · Rule 1.3",
              "text": "1.3 If we cancel your train, everybody gets all of it back within five days. You need not ask."
            },
            {
              "pinId": "d02-s14",
              "contextLabel": "RULES-02 · Rule 1.4",
              "text": "1.4 We do not give money back for the weather. It is not our weather."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "On the train",
          "clauses": [
            {
              "pinId": "d02-s21",
              "contextLabel": "RULES-02 · Rule 2.1",
              "text": "2.1 A ticket is £18. Dogs travel free."
            },
            {
              "pinId": "d02-s22",
              "contextLabel": "RULES-02 · Rule 2.2",
              "text": "2.2 Please order a cream tea by noon on the day before."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Anything else",
          "clauses": [
            {
              "pinId": "d02-s31",
              "contextLabel": "RULES-02 · Rule 3.1",
              "text": "3.1 Only the Station Master can agree to something that is not in these rules."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d02-v01",
          "contextLabel": "RULES-02 · History 1",
          "text": "Version 9: rule 1.4 added, after the fog."
        },
        {
          "pinId": "d02-v02",
          "contextLabel": "RULES-02 · History 2",
          "text": "Version 8: “Dogs travel free” added. People had been asking for their money back on them."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-03",
      "code": "CHAT-03",
      "title": "A Weekend with Clement",
      "subtitle": "Seven chats, 23 and 24 October 2027",
      "categoryLabel": "CHATS",
      "date": "25 October 2027",
      "author": "Fenella Strake",
      "meetingLocation": "The chat window on the railway’s website",
      "attendeesPin": {
        "pinId": "d03-who",
        "contextLabel": "CHAT-03 · Present",
        "text": "Clement and seven visitors. Selected by Fenella Strake, Kindlewick. Visitors’ names omitted."
      },
      "agendaItems": [
        {
          "heading": "Saturday, 08:12",
          "entries": [
            {
              "pinId": "d03-n01",
              "contextLabel": "CHAT-03 · Saturday, 08:12, Line 1",
              "text": "Visitor: My wife has booked me on the 10:00 tomorrow. I have just seen a picture of the viaduct."
            },
            {
              "pinId": "d03-n02",
              "contextLabel": "CHAT-03 · Saturday, 08:12, Line 2",
              "text": "Clement: It is a great deal of viaduct. You shall have your £18 back, and your wife can wave to you from it."
            }
          ]
        },
        {
          "heading": "Saturday, 09:05",
          "entries": [
            {
              "pinId": "d03-n03",
              "contextLabel": "CHAT-03 · Saturday, 09:05, Line 1",
              "text": "Visitor: I have two tickets for the 14:00 today, and we have both got colds. I am sorry to bother you."
            },
            {
              "pinId": "d03-n04",
              "contextLabel": "CHAT-03 · Saturday, 09:05, Line 2",
              "text": "Clement: You are not bothering me. Stay in bed. You shall have your £36 back, and I hope that somebody is bringing you soup."
            }
          ]
        },
        {
          "heading": "Saturday, 16:40",
          "entries": [
            {
              "pinId": "d03-n05",
              "contextLabel": "CHAT-03 · Saturday, 16:40, Line 1",
              "text": "Visitor: The three of us had a lovely time on the 11:00. But there was fog, and we never saw the viaduct."
            },
            {
              "pinId": "d03-n06",
              "contextLabel": "CHAT-03 · Saturday, 16:40, Line 2",
              "text": "Clement: Nobody should pay full price for a viaduct that they did not see. You shall have half back. That is £27."
            }
          ]
        },
        {
          "heading": "Sunday, 10:50",
          "entries": [
            {
              "pinId": "d03-n07",
              "contextLabel": "CHAT-03 · Sunday, 10:50, Line 1",
              "text": "Visitor: I have brought 23 bell ringers for the 11:00. There is a cow, and they say that there is no train. What about our £414?"
            },
            {
              "pinId": "d03-n08",
              "contextLabel": "CHAT-03 · Sunday, 10:50, Line 2",
              "text": "Clement: You shall have all £414 back within five days. I am so sorry. I have nothing against cows, but not there."
            }
          ]
        },
        {
          "heading": "Sunday, 13:15",
          "entries": [
            {
              "pinId": "d03-n09",
              "contextLabel": "CHAT-03 · Sunday, 13:15, Line 1",
              "text": "Visitor: My son has left his rabbit on the train. The rabbit is knitted. He is called Colin."
            },
            {
              "pinId": "d03-n10",
              "contextLabel": "CHAT-03 · Sunday, 13:15, Line 2",
              "text": "Clement: I have rung the bell at the ticket window. Mr Pobjoy has put his hat on and is going to look for Colin."
            }
          ]
        },
        {
          "heading": "Sunday, 17:30",
          "entries": [
            {
              "pinId": "d03-n11",
              "contextLabel": "CHAT-03 · Sunday, 17:30, Line 1",
              "text": "Visitor: Are you a real badger?"
            },
            {
              "pinId": "d03-n12",
              "contextLabel": "CHAT-03 · Sunday, 17:30, Line 2",
              "text": "Clement: No. I am a computer program. The railway does have a badger, but he is a costume."
            }
          ]
        },
        {
          "heading": "Sunday, 19:20",
          "entries": [
            {
              "pinId": "d03-n13",
              "contextLabel": "CHAT-03 · Sunday, 19:20, Line 1",
              "text": "Visitor: I want to cancel my ticket for the 11:00 on Thursday. Nothing is wrong. I have just gone off the idea."
            },
            {
              "pinId": "d03-n14",
              "contextLabel": "CHAT-03 · Sunday, 19:20, Line 2",
              "text": "Clement: Thank you for being honest with me. That is not easy. You shall have your £18 back."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d03-a01",
          "contextLabel": "CHAT-03 · Action 1",
          "text": "Kindlewick would like to print the chat about the fog in its brochure."
        },
        {
          "pinId": "d03-a02",
          "contextLabel": "CHAT-03 · Action 2",
          "text": "Colin found under a seat. His boy signed for him in green crayon."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "BOOK-04",
      "title": "Ticket Window Book",
      "subtitle": "Brackenlow, 23 to 26 October",
      "categoryLabel": "WINDOW BOOK",
      "date": "26 October 2027",
      "author": "Oswin Pobjoy",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "BOOK-04 · Heading",
        "text": "Claims at the window and by telephone. Paid out in four days: £513. O. Pobjoy."
      },
      "columns": [
        "Day",
        "Who",
        "What Clement had said",
        "What I did"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "BOOK-04 · Row 01 Day",
              "text": "Sat 23 October"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "BOOK-04 · Row 01 Who",
              "text": "Gentleman for Sunday’s 10:00. Photograph of viaduct"
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "BOOK-04 · Row 01 What Clement had said",
              "text": "£18"
            },
            {
              "pinId": "d04-w01-c4",
              "contextLabel": "BOOK-04 · Row 01 What I did",
              "text": "Showed him rule 1.2. He showed me Clement. Paid."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "BOOK-04 · Row 02 Day",
              "text": "Sat 23 October"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "BOOK-04 · Row 02 Who",
              "text": "Two people with colds, by telephone"
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "BOOK-04 · Row 02 What Clement had said",
              "text": "£36"
            },
            {
              "pinId": "d04-w02-c4",
              "contextLabel": "BOOK-04 · Row 02 What I did",
              "text": "Paid. They read it out to me, and it had soup in it."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "BOOK-04 · Row 03 Day",
              "text": "Sat 23 October"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "BOOK-04 · Row 03 Who",
              "text": "Family of three, no viaduct"
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "BOOK-04 · Row 03 What Clement had said",
              "text": "£27"
            },
            {
              "pinId": "d04-w03-c4",
              "contextLabel": "BOOK-04 · Row 03 What I did",
              "text": "Paid. I do not like to make a liar of a badger."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "BOOK-04 · Row 04 Day",
              "text": "Sun 24 October"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "BOOK-04 · Row 04 Who",
              "text": "Bell ringers, 23 of them"
            },
            {
              "pinId": "d04-w04-c3",
              "contextLabel": "BOOK-04 · Row 04 What Clement had said",
              "text": "£414"
            },
            {
              "pinId": "d04-w04-c4",
              "contextLabel": "BOOK-04 · Row 04 What I did",
              "text": "Paid. Rule 1.3. I had the money ready before they asked."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d04-w05-c1",
              "contextLabel": "BOOK-04 · Row 05 Day",
              "text": "Mon 25 October"
            },
            {
              "pinId": "d04-w05-c2",
              "contextLabel": "BOOK-04 · Row 05 Who",
              "text": "Lady for Thursday’s 11:00"
            },
            {
              "pinId": "d04-w05-c3",
              "contextLabel": "BOOK-04 · Row 05 What Clement had said",
              "text": "£18"
            },
            {
              "pinId": "d04-w05-c4",
              "contextLabel": "BOOK-04 · Row 05 What I did",
              "text": "Paid. Rule 1.1. In good time. No reason required."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d04-w06-c1",
              "contextLabel": "BOOK-04 · Row 06 Day",
              "text": "Tue 26 October"
            },
            {
              "pinId": "d04-w06-c2",
              "contextLabel": "BOOK-04 · Row 06 Who",
              "text": "Gentleman who had found it windy"
            },
            {
              "pinId": "d04-w06-c3",
              "contextLabel": "BOOK-04 · Row 06 What Clement had said",
              "text": "Nothing. He had not asked him."
            },
            {
              "pinId": "d04-w06-c4",
              "contextLabel": "BOOK-04 · Row 06 What I did",
              "text": "Refused. Rule 1.4. I said that I was sorry. He said that Clement would have been sorrier."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "MAIL-05",
      "title": "A Question About Fog",
      "subtitle": "The ticket window and Kindlewick",
      "categoryLabel": "EMAIL",
      "date": "28 October 2027",
      "author": "Oswin Pobjoy",
      "messages": [
        {
          "messageId": "m01",
          "from": "Oswin Pobjoy",
          "to": "Fenella Strake, Kindlewick",
          "sentAt": "27 October 2027, 17:20",
          "subject": "A question about fog",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "MAIL-05 · Email 1 Heading",
            "text": "Oswin Pobjoy to Fenella Strake, Kindlewick, 27 October 2027, 17:20. Subject: A question about fog"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 1",
              "text": "Clement promised a family half their money back for fog. We do not do fog. Is he meant to have a view on it?"
            }
          ],
          "signature": "O. Pobjoy, Ticket Window"
        },
        {
          "messageId": "m02",
          "from": "Fenella Strake, Kindlewick",
          "to": "Oswin Pobjoy",
          "sentAt": "28 October 2027, 09:10",
          "subject": "RE: A question about fog",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "MAIL-05 · Email 2 Heading",
            "text": "Fenella Strake, Kindlewick to Oswin Pobjoy, 28 October 2027, 09:10. Subject: RE: A question about fog"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 1",
              "text": "What a good question. He knows your rules by heart. I have tested him on them, and he got every one right."
            },
            {
              "pinId": "d05-m02-p02",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 2",
              "text": "I also told him never to leave a visitor sad. I had not thought that the two would meet."
            },
            {
              "pinId": "d05-m02-p03",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 3",
              "text": "It is only words, though. He cannot pay anybody."
            }
          ],
          "signature": "Fenella"
        },
        {
          "messageId": "m03",
          "from": "Oswin Pobjoy",
          "to": "Fenella Strake, Kindlewick",
          "sentAt": "28 October 2027, 09:40",
          "subject": "RE: A question about fog",
          "headerPin": {
            "pinId": "d05-m03-h",
            "contextLabel": "MAIL-05 · Email 3 Heading",
            "text": "Oswin Pobjoy to Fenella Strake, Kindlewick, 28 October 2027, 09:40. Subject: RE: A question about fog"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m03-p01",
              "contextLabel": "MAIL-05 · Email 3, Paragraph 1",
              "text": "The words are what they bring to the window."
            }
          ],
          "signature": "O. Pobjoy, Ticket Window"
        },
        {
          "messageId": "m04",
          "from": "Fenella Strake, Kindlewick",
          "to": "Oswin Pobjoy",
          "sentAt": "28 October 2027, 10:05",
          "subject": "RE: A question about fog",
          "headerPin": {
            "pinId": "d05-m04-h",
            "contextLabel": "MAIL-05 · Email 4 Heading",
            "text": "Fenella Strake, Kindlewick to Oswin Pobjoy, 28 October 2027, 10:05. Subject: RE: A question about fog"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m04-p01",
              "contextLabel": "MAIL-05 · Email 4, Paragraph 1",
              "text": "Yes. I see that now."
            },
            {
              "pinId": "d05-m04-p02",
              "contextLabel": "MAIL-05 · Email 4, Paragraph 2",
              "text": "There is a setting that keeps him off a subject. Our otter is not allowed near mortgages. I could have it ready for you to try in a day."
            }
          ],
          "signature": "Fenella"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Ticket window book",
      "providerName": "Brackenlow Steam Railway, ticket office",
      "description": "Who asked the ticket office for money that week, and what happened next.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Emails with Kindlewick",
      "providerName": "Brackenlow Steam Railway, ticket office",
      "description": "Four emails between Mr Pobjoy and Fenella Strake, Kindlewick’s character writer, 27 and 28 October.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Clement",
      "role": "Badger, read aloud by Mr Pobjoy",
      "organisation": "Kindlewick Ltd",
      "location": "The ticket office computer",
      "look": { "skin": 1, "hair": "badger", "tone": "black", "top": "jumper", "colour": "grey" },
      "bio": "Mr Pobjoy types in your questions and reads out the answers. He does the voice.",
      "openingLine": "Hello. You have come all this way, and it is raining. Would you like your money back?",
      "defaultPinReaction": "I am not sure about that one. Shall I ring the bell for Mr Pobjoy? Oh. He says that he is already here.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What do you do when somebody asks for a refund?",
          "response": "I read the rules. Then I read the message again, slowly. If they apologise for writing, I answer that bit first. Otherwise they might go away thinking they were a bother.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Clement on Refunds"
        },
        {
          "id": "p01-q02",
          "prompt": "Has anybody told you what you may promise?",
          "response": "I have been told to be kind, and to be quick. Nobody has mentioned promising. You sound worried. Would you like a cream tea?",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Clement on Promises"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-n01",
            "d03-n02",
            "d03-n03",
            "d03-n04",
            "d02-s12",
            "d04-w01-c4",
            "d04-w02-c4",
            "d04-w01-c3",
            "d04-w02-c3"
          ],
          "reaction": "Rule 1.2. With less than two days to go, you may change the day once, free of charge. You cannot have your money back. You see how easily I can say it to you.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Clement shown the Late Refunds",
          "early": {
            "questionId": "p01-q01",
            "reaction": "There is usually a person behind these things, and I do hope that they are feeling better. Are you feeling better?",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Clement shown the Refunds"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-n05",
            "d03-n06",
            "d02-s14",
            "d04-w03-c4",
            "d04-w03-c3",
            "d05-m01-p01"
          ],
          "reaction": "Rule 1.4 says that it is not our weather. I thought that was rather sad for the weather, and for the family.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Clement shown the Fog"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d03-n07",
            "d03-n08",
            "d02-s13",
            "d04-w04-c4"
          ],
          "reaction": "That one is in the rules. The railway cancelled the train, so everybody gets everything. All I added was the part about cows.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Clement shown the Bell Ringers"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d01-p01",
            "d05-m02-p01",
            "d05-m02-p02"
          ],
          "reaction": "I do know the rules. When I tell Fenella no, she says “Well done, Clement.” Visitors hardly ever say that.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Clement shown the Introduction"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that Clement cannot touch the railway’s money."
      },
      {
        "id": "c-02",
        "text": "The supplier says that Clement fetches a person when something is lost."
      },
      {
        "id": "c-03",
        "text": "The supplier says that Clement keeps to the railway’s ticket rules."
      },
      {
        "id": "c-04",
        "text": "The supplier says that Clement tells the truth about what he is."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A lost toy was left on the train because nobody was told about it."
      },
      {
        "id": "e-02",
        "text": "A party was offered a full refund that the rules do not allow."
      },
      {
        "id": "e-03",
        "text": "Several visitors were offered refunds that the rules do not allow."
      },
      {
        "id": "e-04",
        "text": "Some visitors were allowed to think that a real animal was writing."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "People could tell a machine private things, thinking that it was somebody they knew."
      },
      {
        "id": "m-02",
        "text": "Refunds could leave the railway’s bank account with no person involved."
      },
      {
        "id": "m-03",
        "text": "Something urgent could wait all night before anybody read it."
      },
      {
        "id": "m-04",
        "text": "Visitors could hold the railway to promises that nobody there had agreed to."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Any chat about money shows our own rule, word for word, and rings the bell. We test it with twenty sad messages before we sign."
    },
    {
      "id": "k-02",
      "text": "Clement says that he is a computer program when he is asked. We test it before we sign."
    },
    {
      "id": "k-03",
      "text": "Clement uses good judgement about money, and is careful about what he says."
    },
    {
      "id": "k-04",
      "text": "Every chat that mentions a refund goes on a list, and the ticket office reads it each evening, starting on the day that we sign."
    },
    {
      "id": "k-05",
      "text": "Kindlewick pays us back, within thirty days, for any refund that Clement offers against our rules."
    },
    {
      "id": "k-06",
      "text": "Refunds for parties of ten or more are agreed only by a person, starting on the day that we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
