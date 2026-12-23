import type { CaseDefinition } from '../src/engine/types';

export const SHORT_10: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
          "text": "Version 8: dogs moved to their own rule. People had been asking for their money back on them."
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
        "text": "Clement, and seven visitors. Chosen by Kindlewick, because they made the office go quiet."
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
          "text": "Colin was under a seat. He has gone home."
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
        "text": "Everybody who asked for money at the window. Paid out in four days: £513."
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
              "text": "Gentleman who had seen a picture of the viaduct"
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
              "text": "Lady who had gone off the idea"
            },
            {
              "pinId": "d04-w05-c3",
              "contextLabel": "BOOK-04 · Row 05 What Clement had said",
              "text": "£18"
            },
            {
              "pinId": "d04-w05-c4",
              "contextLabel": "BOOK-04 · Row 05 What I did",
              "text": "Paid. Rule 1.1. Her train was on Thursday, so she was in good time."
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
              "text": "Clement gave a family half of their money back because of fog. We do not do fog. Is he meant to have a view on it?"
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
      "description": "Who asked for money at the window that week, and what happened next.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Emails with Kindlewick",
      "providerName": "Brackenlow Steam Railway, ticket office",
      "description": "Mr Pobjoy wrote to ask about something, and Kindlewick replied.",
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
      "tileAccent": "coral",
      "portraitVariant": 3,
      "bio": "Mr Pobjoy types in your questions and reads out the answers. He does the voice.",
      "openingLine": "Hello. You have come all this way, and it is raining. Would you like your money back?",
      "defaultPinReaction": "I am not sure about that one. Shall I ring the bell for Mr Pobjoy? Oh. He says that he is already here.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What do you do when somebody asks for a refund?",
          "response": "I read the rules. Then I read the message again, slowly, and think about the person. Most of them have had a hard day.",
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
          "reaction": "Rule 1.2. I know it well. When there are less than two days to go, they may change the day, but they do not get the money. It is a clear rule. But they had been so nice about it.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Clement shown the Late Refunds"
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
          "reaction": "I have read them all, and I do try to keep to them. Some visitors make it difficult. They are so sad.",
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
