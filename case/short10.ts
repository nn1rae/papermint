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
