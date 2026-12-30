import type { CaseDefinition } from '../src/engine/types';

export const SHORT_36: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04"
  ],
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
  "id": "dilworth-dropaline-2035",
  "title": "My Late Husband Can Do Thursday",
  "clientOrganisation": "The Quiet Room",
  "clientSector": "Sittings with the departed, over a launderette",
  "supplierName": "Dilworth Ltd",
  "proposedService": "Dropaline, which reminds everybody on a booking, and passes on what they say",
  "dataHeldSummary": "The names and numbers of 34 people who come to sittings, the names of those whom they hope to hear from, and what is said",
  "contractValueSummary": "£290 a year, with a month’s notice",
  "decisionDeadlineSummary": "Friday 9 November 2035, 17:00",
  "briefLeadText": "I have sat with the departed since 1994, on Tuesdays and Thursdays, over a launderette. They are a quiet lot. They are at peace, and they would like somebody to have the clock. In September I took Dropaline on trial. It sends a reminder to everybody on the booking, and passes on what they say. On 1 October it told Mrs Gosling that her husband could not do Tuesday, but he could do Thursday. Harold Gosling died in March of last year. He has also told her that it is dark, that he is on his back, and that he cannot move his arms. Last week he asked for sixty pounds. Dilworth has checked, and it is his number. His telephone was buried with him. She is expecting him on Monday, between eight and one. May I sign?",
  "managerName": "Ianthe Halliwell",
  "managerRole": "Proprietor and medium",
  "places": [
    {
      "id": "place-01",
      "name": "The Quiet Room",
      "kindLabel": "SITTINGS · TUESDAYS AND THURSDAYS",
      "city": "Market Sallow",
      "summary": "One round table, eight chairs and a bell. The floor is warm, because of the dryers, so a sudden chill has to be earned.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "Dilworth",
      "kindLabel": "SUPPLIER · 900 DENTISTS",
      "city": "Kettering",
      "summary": "Half a floor beside the ring road. They have sent us a toothbrush.",
      "tileAccent": "mint"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "About Dropaline",
      "subtitle": "Your questions, answered by Dilworth",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "10 September 2035",
      "author": "Marcus Dilworth",
      "respondentOrg": "Dilworth Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signed",
        "text": "Marcus Dilworth, Dilworth Ltd, Monday 10 September 2035. We look after nine hundred dentists, a zoo and now you."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "What it is",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 · Q1 Question",
            "text": "What does it do?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 · Q1 Answer",
            "text": "It reminds people"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 · Q1 Comment",
            "text": "Everybody with a number on the booking card hears from us the day before. We began with dentists. There are two people on a dentist’s card, and one of them is usually hoping to get out of it."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Replies",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 · Q2 Question",
            "text": "What if somebody answers?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 · Q2 Answer",
            "text": "We pass it on"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Comment",
            "text": "It goes to everybody else on the card within a minute, under the name that the card gives. Nobody here reads it, and nobody here could write one."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "Names",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "How do you know who is answering?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "By the number"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Comment",
            "text": "You give us a name and a number, and the one goes with the other. If it comes from Mr Smith’s number, it comes from Mr Smith."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Mistakes",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 · Q4 Question",
            "text": "What if we give you the wrong number?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 · Q4 Answer",
            "text": "You will not"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 · Q4 Comment",
            "text": "You type each one twice, and we do not take it until the two agree. In eleven years we have never sent anything to a number that was not on the card."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Stopping",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "FORM-01 · Q5 Question",
            "text": "What if somebody has had enough?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "FORM-01 · Q5 Answer",
            "text": "They say STOP"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "FORM-01 · Q5 Comment",
            "text": "That number comes off within the minute, and it never hears from us again. People have written to thank us for never writing."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Keeping",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "FORM-01 · Q6 Question",
            "text": "How long do you keep a number?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "FORM-01 · Q6 Answer",
            "text": "For life"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "FORM-01 · Q6 Comment",
            "text": "It stays on the card until you take it off. People do not like to be asked for the same thing twice."
          }
        },
        {
          "rowId": "row-07",
          "refCode": "Q7",
          "domain": "Money",
          "questionPin": {
            "pinId": "d01-r07-q",
            "contextLabel": "FORM-01 · Q7 Question",
            "text": "How long do we sign for?"
          },
          "answerPin": {
            "pinId": "d01-r07-a",
            "contextLabel": "FORM-01 · Q7 Answer",
            "text": "A year"
          },
          "commentaryPin": {
            "pinId": "d01-r07-c",
            "contextLabel": "FORM-01 · Q7 Comment",
            "text": "It is £290. You may leave at any time with a month’s notice. Two dentists have, and they were married to each other."
          }
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-02",
      "code": "MESSAGES-02",
      "title": "Harold and Enid",
      "subtitle": "Everything on Mrs Gosling’s card",
      "categoryLabel": "DROPALINE RECORD",
      "date": "7 November 2035",
      "author": "Dilworth Ltd",
      "systemName": "Dropaline, for The Quiet Room",
      "sourceHeading": "Number",
      "queryWindowPin": {
        "pinId": "d02-qw",
        "contextLabel": "MESSAGES-02 · What this covers",
        "text": "Monday 1 October to Wednesday 7 November. The number is the one that the message came from. The name is the one on the card. Only the reminder is ours."
      },
      "entries": [
        {
          "pinId": "d02-e01",
          "contextLabel": "MESSAGES-02 · Row 01",
          "timestamp": "Mon 1 Oct, 09:00",
          "actor": "Dropaline",
          "sourceIp": "Ours",
          "action": "REMIND",
          "target": "Harold and Enid",
          "outcome": "SENT",
          "detail": "“Hello HAROLD. ENID is hoping to see you at THE QUIET ROOM on Tue 2 Oct, 19:00. If you can’t, please say when you can.”"
        },
        {
          "pinId": "d02-e02",
          "contextLabel": "MESSAGES-02 · Row 02",
          "timestamp": "Mon 1 Oct, 12:34",
          "actor": "Harold",
          "sourceIp": "07700 900142",
          "action": "ANSWER",
          "target": "Enid",
          "outcome": "PASSED ON",
          "detail": "“Can’t do Tuesday. Can do Thursday.”"
        },
        {
          "pinId": "d02-e03",
          "contextLabel": "MESSAGES-02 · Row 03",
          "timestamp": "Mon 1 Oct, 12:36",
          "actor": "Enid",
          "sourceIp": "07700 900318",
          "action": "ANSWER",
          "target": "Harold",
          "outcome": "PASSED ON",
          "detail": "“Is it really you?”"
        },
        {
          "pinId": "d02-e04",
          "contextLabel": "MESSAGES-02 · Row 04",
          "timestamp": "Mon 1 Oct, 12:37",
          "actor": "Harold",
          "sourceIp": "07700 900142",
          "action": "ANSWER",
          "target": "Enid",
          "outcome": "PASSED ON",
          "detail": "“Yes. Is it the boiler?”"
        },
        {
          "pinId": "d02-e05",
          "contextLabel": "MESSAGES-02 · Row 05",
          "timestamp": "Thu 4 Oct, 15:10",
          "actor": "Enid",
          "sourceIp": "07700 900318",
          "action": "ANSWER",
          "target": "Harold",
          "outcome": "PASSED ON",
          "detail": "“Are you at peace?”"
        },
        {
          "pinId": "d02-e06",
          "contextLabel": "MESSAGES-02 · Row 06",
          "timestamp": "Thu 4 Oct, 15:12",
          "actor": "Harold",
          "sourceIp": "07700 900142",
          "action": "ANSWER",
          "target": "Enid",
          "outcome": "PASSED ON",
          "detail": "“On my back in the dark. Can’t move my arms. Be done by four.”"
        },
        {
          "pinId": "d02-e07",
          "contextLabel": "MESSAGES-02 · Row 07",
          "timestamp": "Thu 4 Oct, 18:20",
          "actor": "Harold",
          "sourceIp": "07700 900142",
          "action": "ANSWER",
          "target": "Enid",
          "outcome": "PASSED ON",
          "detail": "“Held up. Water coming in from above. Will let you know.”"
        },
        {
          "pinId": "d02-e08",
          "contextLabel": "MESSAGES-02 · Row 08",
          "timestamp": "Sun 14 Oct, 16:00",
          "actor": "Enid",
          "sourceIp": "07700 900318",
          "action": "ANSWER",
          "target": "Harold",
          "outcome": "PASSED ON",
          "detail": "“Have you seen Mother?”"
        },
        {
          "pinId": "d02-e09",
          "contextLabel": "MESSAGES-02 · Row 09",
          "timestamp": "Mon 15 Oct, 08:05",
          "actor": "Harold",
          "sourceIp": "07700 900142",
          "action": "ANSWER",
          "target": "Enid",
          "outcome": "PASSED ON",
          "detail": "“Not this week.”"
        },
        {
          "pinId": "d02-e10",
          "contextLabel": "MESSAGES-02 · Row 10",
          "timestamp": "Wed 31 Oct, 17:40",
          "actor": "Harold",
          "sourceIp": "07700 900142",
          "action": "ANSWER",
          "target": "Enid",
          "outcome": "PASSED ON",
          "detail": "“It’s £60 to come out. After that it’s by the hour. Cash is best.”"
        },
        {
          "pinId": "d02-e11",
          "contextLabel": "MESSAGES-02 · Row 11",
          "timestamp": "Wed 31 Oct, 17:52",
          "actor": "Enid",
          "sourceIp": "07700 900318",
          "action": "ANSWER",
          "target": "Harold",
          "outcome": "PASSED ON",
          "detail": "“You never used to charge me.”"
        },
        {
          "pinId": "d02-e12",
          "contextLabel": "MESSAGES-02 · Row 12",
          "timestamp": "Wed 31 Oct, 17:53",
          "actor": "Harold",
          "sourceIp": "07700 900142",
          "action": "ANSWER",
          "target": "Enid",
          "outcome": "PASSED ON",
          "detail": "“Everybody says that.”"
        },
        {
          "pinId": "d02-e13",
          "contextLabel": "MESSAGES-02 · Row 13",
          "timestamp": "Tue 6 Nov, 19:30",
          "actor": "Enid",
          "sourceIp": "07700 900318",
          "action": "ANSWER",
          "target": "Harold",
          "outcome": "PASSED ON",
          "detail": "“I have waited twenty months.”"
        },
        {
          "pinId": "d02-e14",
          "contextLabel": "MESSAGES-02 · Row 14",
          "timestamp": "Tue 6 Nov, 19:31",
          "actor": "Harold",
          "sourceIp": "07700 900142",
          "action": "ANSWER",
          "target": "Enid",
          "outcome": "PASSED ON",
          "detail": "“Sorry about that. We’re very short-handed. Monday, between eight and one. Don’t light anything. x”"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "BOOK-03",
      "title": "The Sitters’ Book",
      "subtitle": "Those who gave me a number, and one who could not",
      "categoryLabel": "BOOKINGS",
      "date": "8 November 2035",
      "author": "Ianthe Halliwell",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "BOOK-03 · Heading",
        "text": "There is a space on the card for whom you hope to hear from, and another for their number. It was only meant for the living. People will fill in a form. The pencil is mine. I.H."
      },
      "columns": [
        "Who comes",
        "Hoping to hear from",
        "The number",
        "What came back",
        "In pencil"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "BOOK-03 · Row 01 Who comes",
              "text": "Mrs Enid Gosling"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "BOOK-03 · Row 01 Hoping to hear from",
              "text": "Harold, her husband. Died 9 March 2034"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "BOOK-03 · Row 01 The number",
              "text": "07700 900142"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "BOOK-03 · Row 01 What came back",
              "text": "“Can do Thursday.”"
            },
            {
              "pinId": "d03-w01-c5",
              "contextLabel": "BOOK-03 · Row 01 In pencil",
              "text": "In forty-one years I had never once been given a day."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "BOOK-03 · Row 02 Who comes",
              "text": "Captain Ansell"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "BOOK-03 · Row 02 Hoping to hear from",
              "text": "His brother, the Major"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "BOOK-03 · Row 02 The number",
              "text": "07700 900577"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "BOOK-03 · Row 02 What came back",
              "text": "“STOP”"
            },
            {
              "pinId": "d03-w02-c5",
              "contextLabel": "BOOK-03 · Row 02 In pencil",
              "text": "They had not spoken since 1988. He says that it is just like him."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "BOOK-03 · Row 03 Who comes",
              "text": "Miss Ada Minchin"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "BOOK-03 · Row 03 Hoping to hear from",
              "text": "Her mother"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "BOOK-03 · Row 03 The number",
              "text": "01632 960204"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "BOOK-03 · Row 03 What came back",
              "text": "“This number is not in service.”"
            },
            {
              "pinId": "d03-w03-c5",
              "contextLabel": "BOOK-03 · Row 03 In pencil",
              "text": "She never did like to be rung."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "BOOK-03 · Row 04 Who comes",
              "text": "Mrs Dolly Wetherall"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "BOOK-03 · Row 04 Hoping to hear from",
              "text": "Her second husband"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "BOOK-03 · Row 04 The number",
              "text": "07700 900405"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "BOOK-03 · Row 04 What came back",
              "text": "“Wrong number.”"
            },
            {
              "pinId": "d03-w04-c5",
              "contextLabel": "BOOK-03 · Row 04 In pencil",
              "text": "It was. She had given me the first husband’s. She keeps them on the same page."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "BOOK-03 · Row 05 Who comes",
              "text": "The Trotter twins"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "BOOK-03 · Row 05 Hoping to hear from",
              "text": "Their father"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "BOOK-03 · Row 05 The number",
              "text": "07700 900863"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "BOOK-03 · Row 05 What came back",
              "text": "Nothing"
            },
            {
              "pinId": "d03-w05-c5",
              "contextLabel": "BOOK-03 · Row 05 In pencil",
              "text": "They say that he will be thinking it over."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "BOOK-03 · Row 06 Who comes",
              "text": "Mr Ringrose"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "BOOK-03 · Row 06 Hoping to hear from",
              "text": "His wife"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "BOOK-03 · Row 06 The number",
              "text": "07700 900219"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "BOOK-03 · Row 06 What came back",
              "text": "“Who is this?”"
            },
            {
              "pinId": "d03-w06-c5",
              "contextLabel": "BOOK-03 · Row 06 In pencil",
              "text": "He says that she always answered it like that."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "BOOK-03 · Row 07 Who comes",
              "text": "Mr Cheeseman, from the launderette"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "BOOK-03 · Row 07 Hoping to hear from",
              "text": "His whippet"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "BOOK-03 · Row 07 The number",
              "text": "None"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "BOOK-03 · Row 07 What came back",
              "text": "Nothing"
            },
            {
              "pinId": "d03-w07-c5",
              "contextLabel": "BOOK-03 · Row 07 In pencil",
              "text": "He did ask. I said that we could try a whistle."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-04",
      "code": "LETTERS-04",
      "title": "Three Letters About Harold",
      "subtitle": "From his widow, and from the supplier",
      "categoryLabel": "LETTERS",
      "date": "7 November 2035",
      "author": "Printed by Mrs Halliwell",
      "messages": [
        {
          "messageId": "m01",
          "from": "Enid Gosling <enid@gosling.example>",
          "to": "Ianthe Halliwell <ianthe@thequietroom.example>",
          "sentAt": "8 October 2035, 10:15",
          "subject": "His number",
          "headerPin": {
            "pinId": "d04-m01-h",
            "contextLabel": "LETTERS-04 · Letter 1 Heading",
            "text": "Enid Gosling <enid@gosling.example> to Ianthe Halliwell <ianthe@thequietroom.example>, 8 October 2035, 10:15. Subject: His number"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m01-p01",
              "contextLabel": "LETTERS-04 · Letter 1, Paragraph 1",
              "text": "You asked me to be quite sure about the number. I am. Harold’s is 07700 900142, and I have known it by heart since 1999. I could not tell you my own."
            },
            {
              "pinId": "d04-m01-p02",
              "contextLabel": "LETTERS-04 · Letter 1, Paragraph 2",
              "text": "Nobody can have picked up his telephone, dear. It was in his top pocket when we buried him. He had asked for it. He never liked to miss anything."
            },
            {
              "pinId": "d04-m01-p03",
              "contextLabel": "LETTERS-04 · Letter 1, Paragraph 3",
              "text": "I went on paying for it for two months after he died, and then I told them to stop, because he was not using it. The girl was very kind. She said not to upset myself, and that the number would find a good home."
            },
            {
              "pinId": "d04-m01-p04",
              "contextLabel": "LETTERS-04 · Letter 1, Paragraph 4",
              "text": "It is him. Who else would have asked about the boiler? It has been knocking since the day he went."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "Marcus Dilworth <marcus@dilworth.example>",
          "to": "Ianthe Halliwell <ianthe@thequietroom.example>",
          "sentAt": "2 November 2035, 09:40",
          "subject": "Your Mr Gosling",
          "headerPin": {
            "pinId": "d04-m02-h",
            "contextLabel": "LETTERS-04 · Letter 2 Heading",
            "text": "Marcus Dilworth <marcus@dilworth.example> to Ianthe Halliwell <ianthe@thequietroom.example>, 2 November 2035, 09:40. Subject: Your Mr Gosling"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m02-p01",
              "contextLabel": "LETTERS-04 · Letter 2, Paragraph 1",
              "text": "You were worried by the sixty pounds, so I have looked into Mr Gosling. I checked his number against your card, one digit at a time, and it is right. Every answer came from that number, over the ordinary telephone network. Not one of them was written here."
            },
            {
              "pinId": "d04-m02-p02",
              "contextLabel": "LETTERS-04 · Letter 2, Paragraph 2",
              "text": "So it is not a mistake, and it is not one of us. I am not sure what that leaves. Dentists never ask us this."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Enid Gosling <enid@gosling.example>",
          "to": "Ianthe Halliwell <ianthe@thequietroom.example>",
          "sentAt": "7 November 2035, 08:30",
          "subject": "Monday",
          "headerPin": {
            "pinId": "d04-m03-h",
            "contextLabel": "LETTERS-04 · Letter 3 Heading",
            "text": "Enid Gosling <enid@gosling.example> to Ianthe Halliwell <ianthe@thequietroom.example>, 7 November 2035, 08:30. Subject: Monday"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m03-p01",
              "contextLabel": "LETTERS-04 · Letter 3, Paragraph 1",
              "text": "He has said Monday, between eight and one. He was never any good in the mornings. I have had my hair done, and I have put the sixty pounds in the clock."
            },
            {
              "pinId": "d04-m03-p02",
              "contextLabel": "LETTERS-04 · Letter 3, Paragraph 2",
              "text": "He does not want anything lit, so you had better leave the candle. He has put a kiss at the end. He never did that when he was alive, so something must be agreeing with him."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "GOODBYE-05",
      "title": "A Letter from Larkspur",
      "subtitle": "It was in the clock",
      "categoryLabel": "LETTER",
      "date": "14 May 2034",
      "author": "Larkspur Mobile",
      "messages": [
        {
          "messageId": "m01",
          "from": "Larkspur Mobile <goodbyes@larkspur.example>",
          "to": "Enid Gosling <enid@gosling.example>",
          "sentAt": "14 May 2034, 11:00",
          "subject": "07700 900142",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "GOODBYE-05 · Letter 1 Heading",
            "text": "Larkspur Mobile <goodbyes@larkspur.example> to Enid Gosling <enid@gosling.example>, 14 May 2034, 11:00. Subject: 07700 900142"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "GOODBYE-05 · Letter 1, Paragraph 1",
              "text": "We are sorry to hear about Mr Gosling. As you asked, we have closed 07700 900142 today, and there is nothing more to pay. You are welcome to keep the telephone."
            },
            {
              "pinId": "d05-m01-p02",
              "contextLabel": "GOODBYE-05 · Letter 1, Paragraph 2",
              "text": "The number belongs to us. We let it rest for six months, and then we give it to a new customer. They will not know that anybody has had it before."
            },
            {
              "pinId": "d05-m01-p03",
              "contextLabel": "GOODBYE-05 · Letter 1, Paragraph 3",
              "text": "Please tell his bank, his doctor, and anybody else who writes to him on it. We cannot do that for you, because we do not know who they are. Nor will they."
            },
            {
              "pinId": "d05-m01-p04",
              "contextLabel": "GOODBYE-05 · Letter 1, Paragraph 4",
              "text": "If you would sooner that nobody else had it, you may keep it for £4 a month. Please write to us by 14 November."
            },
            {
              "pinId": "d05-m01-p05",
              "contextLabel": "GOODBYE-05 · Letter 1, Paragraph 5",
              "text": "(Underneath, in pencil.) Did not like to make a fuss. E.G."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-06",
      "code": "PAGE-06",
      "title": "Inside the Back Cover",
      "subtitle": "Market Sallow Parish Magazine, November",
      "categoryLabel": "SMALL ADVERTISEMENTS",
      "date": "1 November 2035",
      "author": "The Parish Office",
      "headerNotePin": {
        "pinId": "d06-head",
        "contextLabel": "PAGE-06 · Heading",
        "text": "A pound a line. Yours runs until you tell us to stop, or until somebody tells us that you have."
      },
      "columns": [
        "Who",
        "What they say",
        "Telephone",
        "First printed"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d06-w01-c1",
              "contextLabel": "PAGE-06 · Row 01 Who",
              "text": "The Quiet Room"
            },
            {
              "pinId": "d06-w01-c2",
              "contextLabel": "PAGE-06 · Row 01 What they say",
              "text": "Sittings with the departed. Please use the side door. The front door is for washing."
            },
            {
              "pinId": "d06-w01-c3",
              "contextLabel": "PAGE-06 · Row 01 Telephone",
              "text": "01632 960340"
            },
            {
              "pinId": "d06-w01-c4",
              "contextLabel": "PAGE-06 · Row 01 First printed",
              "text": "May 1994"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d06-w02-c1",
              "contextLabel": "PAGE-06 · Row 02 Who",
              "text": "Miss Peake"
            },
            {
              "pinId": "d06-w02-c2",
              "contextLabel": "PAGE-06 · Row 02 What they say",
              "text": "Piano lessons. You must supply your own patience."
            },
            {
              "pinId": "d06-w02-c3",
              "contextLabel": "PAGE-06 · Row 02 Telephone",
              "text": "01632 960118"
            },
            {
              "pinId": "d06-w02-c4",
              "contextLabel": "PAGE-06 · Row 02 First printed",
              "text": "January 1997"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d06-w03-c1",
              "contextLabel": "PAGE-06 · Row 03 Who",
              "text": "The Vicar"
            },
            {
              "pinId": "d06-w03-c2",
              "contextLabel": "PAGE-06 · Row 03 What they say",
              "text": "Wanted: sopranos. Anything considered."
            },
            {
              "pinId": "d06-w03-c3",
              "contextLabel": "PAGE-06 · Row 03 Telephone",
              "text": "In the vestry"
            },
            {
              "pinId": "d06-w03-c4",
              "contextLabel": "PAGE-06 · Row 03 First printed",
              "text": "March 2009"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d06-w04-c1",
              "contextLabel": "PAGE-06 · Row 04 Who",
              "text": "Ron Tidy"
            },
            {
              "pinId": "d06-w04-c2",
              "contextLabel": "PAGE-06 · Row 04 What they say",
              "text": "Lent: one ladder, to Harold Gosling. He knows who he is."
            },
            {
              "pinId": "d06-w04-c3",
              "contextLabel": "PAGE-06 · Row 04 Telephone",
              "text": "01632 960771"
            },
            {
              "pinId": "d06-w04-c4",
              "contextLabel": "PAGE-06 · Row 04 First printed",
              "text": "February 2034"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d06-w05-c1",
              "contextLabel": "PAGE-06 · Row 05 Who",
              "text": "G. Stubbins"
            },
            {
              "pinId": "d06-w05-c2",
              "contextLabel": "PAGE-06 · Row 05 What they say",
              "text": "Plumbing and boilers. £60 to come out, and after that by the hour. Cash preferred."
            },
            {
              "pinId": "d06-w05-c3",
              "contextLabel": "PAGE-06 · Row 05 Telephone",
              "text": "07700 900142"
            },
            {
              "pinId": "d06-w05-c4",
              "contextLabel": "PAGE-06 · Row 05 First printed",
              "text": "June 2035"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d06-w06-c1",
              "contextLabel": "PAGE-06 · Row 06 Who",
              "text": "Mr Cheeseman"
            },
            {
              "pinId": "d06-w06-c2",
              "contextLabel": "PAGE-06 · Row 06 What they say",
              "text": "For sale: whippet’s coat. Tartan. Hardly worn."
            },
            {
              "pinId": "d06-w06-c3",
              "contextLabel": "PAGE-06 · Row 06 Telephone",
              "text": "Ask at the launderette"
            },
            {
              "pinId": "d06-w06-c4",
              "contextLabel": "PAGE-06 · Row 06 First printed",
              "text": "August 2035"
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-05",
      "title": "The letter in the clock",
      "providerName": "Mrs Gosling",
      "description": "She had it from Harold’s telephone company in the spring of last year, and put it somewhere safe.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "The parish magazine",
      "providerName": "The launderette",
      "description": "This month’s small advertisements. There is a pile of them by the dryers.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Whoever Answers",
      "role": "On Harold Gosling’s number",
      "organisation": "Not known",
      "location": "By telephone. There is an echo.",
      "look": {
        "skin": 2,
        "hair": "short",
        "tone": "brown",
        "top": "jumper",
        "colour": "navy",
        "face": "round",
        "beard": "stubble"
      },
      "bio": "We could simply ring it. Nobody has. Mrs Halliwell says that it is not how it is done.",
      "openingLine": "Hello? You’ll have to be quick. I’ve only got the one arm free.",
      "defaultPinReaction": "Couldn’t tell you. I can’t see my own hand in here.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Am I speaking to Harold Gosling?",
          "response": "I’m Gary. I do get Harold, though, and I’ve had Keith. One lady has me down as “Drips”. I only got the number this May, when I set up on my own. It came in a packet from the shop. If people are nice about it, I don’t argue.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "Whoever Answers · Answer 1"
        },
        {
          "id": "p01-q02",
          "prompt": "What did you think Mrs Gosling wanted?",
          "response": "Her boiler doing. It was October. It’s always the boiler. Then she asked if I was at peace, and I thought, well, that makes a change. Mostly they ask if I’ll do it for forty.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "Whoever Answers · Answer 2"
        },
        {
          "id": "p01-q03",
          "prompt": "Didn’t her messages strike you as odd?",
          "response": "You’ve not met my customers. There’s a man in Mill Lane who wants me to have a word with his radiator. She said she’d been waiting twenty months. I thought somebody must have let her down. So I put a kiss. I don’t, as a rule.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "Whoever Answers · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-e05",
            "d02-e06",
            "d02-e07"
          ],
          "reaction": "That was under a sink in Station Road. You go in on your back, with the torch in your teeth. I was done by four. Then the bath upstairs came through.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "Whoever Answers · On the dark"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-e10",
            "d02-e11",
            "d02-e12",
            "d04-m03-p01",
            "d06-w05-c1",
            "d06-w05-c2",
            "d06-w05-c3",
            "d06-w05-c4"
          ],
          "reaction": "Sixty to come out. Same for everybody. It’s in the magazine. The Vicar’s paid it twice. He will keep trying to do it himself.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "Whoever Answers · On the sixty pounds"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d05-m01-h",
            "d05-m01-p01",
            "d05-m01-p02",
            "d05-m01-p03",
            "d05-m01-p04",
            "d05-m01-p05",
            "d04-m01-p01",
            "d04-m01-p03",
            "d06-w04-c1",
            "d06-w04-c2",
            "d06-w04-c3",
            "d06-w04-c4"
          ],
          "reaction": "So it was his before it was mine, and I’ve only had it since May. That explains the dentist. And there’s a man called Ron who wants his ladder back. I told him I’d never had it. He said I always say that.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "Whoever Answers · On the number"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-w01-c1",
            "d03-w01-c2",
            "d03-w01-c3",
            "d03-w01-c4",
            "d03-w01-c5",
            "d04-m01-p02"
          ],
          "reaction": "Died? What, before all this? Oh, no. She asked me if I’d seen her mother. I told her we were short-handed. I’m still going on Monday, though. You can’t leave a boiler like that.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "Whoever Answers · On Harold",
          "early": {
            "questionId": "p01-q03",
            "reaction": "Harold, yes. That’s what she has me down as. I’ve never liked to say anything.",
            "reactionPinId": "p01-r04e-pin",
            "reactionContextLabel": "Whoever Answers · On being Harold"
          }
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d02-e01",
            "d02-e02",
            "d02-e03",
            "d01-r01-a",
            "d01-r01-c",
            "d01-r03-a",
            "d01-r03-c"
          ],
          "reaction": "It had a day on it, a place, and a lady’s name. That’s all I ever get. I’d never been to a Quiet Room. I was hoping for a library.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "Whoever Answers · On the reminder"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d02-e08",
            "d02-e09"
          ],
          "reaction": "I thought the mother was another customer. I do a lot of mothers.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "Whoever Answers · On her mother"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d02-e13",
            "d02-e14",
            "d04-m03-p02"
          ],
          "reaction": "Nobody lights anything until I’ve had a look at it. I always tell them. Nobody said there’d be a candle.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "Whoever Answers · On lighting things"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that nobody in its office reads the answers."
      },
      {
        "id": "c-02",
        "text": "The supplier says that a number never hears from it again after somebody says STOP."
      },
      {
        "id": "c-03",
        "text": "The supplier says that if an answer comes from a person’s number, it comes from that person."
      },
      {
        "id": "c-04",
        "text": "The supplier says that it has never written to a number that was not on the card."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Somebody at Dilworth had read the card, and was writing to Mrs Gosling as Harold, to get money out of her."
      },
      {
        "id": "e-02",
        "text": "Harold’s number was written down wrongly, so a stranger got the messages, and has been answering them."
      },
      {
        "id": "e-03",
        "text": "The number was Harold’s, but it was passed on after he died, and somebody else has been answering."
      },
      {
        "id": "e-04",
        "text": "Somebody had got hold of Harold’s old telephone, and was using it to answer his wife."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Somebody could miss a sitting, because the reminder never reached them."
      },
      {
        "id": "m-02",
        "text": "Private words could go to a stranger, and the stranger could be taken for somebody else."
      },
      {
        "id": "m-03",
        "text": "The supplier’s staff could read what people say to the departed, and repeat it."
      },
      {
        "id": "m-04",
        "text": "The Quiet Room could go on paying for reminders that nobody had sent."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before Dropaline passes anything on, it asks whoever has the number for a name, without saying which. If the name does not fit the card, it stops."
    },
    {
      "id": "k-02",
      "text": "Every number is typed three times instead of twice."
    },
    {
      "id": "k-03",
      "text": "Dropaline holds back any message that asks for money."
    },
    {
      "id": "k-04",
      "text": "Twice a year Dilworth asks everybody if their number is still theirs, and takes off any number that nobody answers for."
    },
    {
      "id": "k-05",
      "text": "Harold’s number comes off Mrs Gosling’s card today, and Dilworth writes to say that it is sorry."
    },
    {
      "id": "k-06",
      "text": "Dropaline writes only to people who have asked it to, and the card loses its space for the number of the departed."
    }
  ],
  "encodedSolution": "dd1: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"
};
