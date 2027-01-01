import type { CaseDefinition } from '../src/engine/types';

export const SHORT_27: CaseDefinition = {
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
  "id": "paperquip-groan-2030",
  "title": "Derek, Please Ring Your Mother",
  "clientOrganisation": "Tugwell’s Crackers",
  "clientSector": "Christmas crackers, all the year round",
  "supplierName": "Paperquip Ltd",
  "proposedService": "Groan, which collects the jokes, has them passed and sends them to the printer",
  "dataHeldSummary": "240 jokes, and the real names of the five people who write them",
  "contractValueSummary": "£1,450 a year",
  "decisionDeadlineSummary": "Friday 6 December 2030, 17:00",
  "briefLeadText": "We have made crackers since 1888. Each one has a hat, a bang, something small to lose and a joke, and no joke goes in until Miss Purslow has passed it. She has been our Inspector of Jokes for thirty-four years, and has laughed twice. This Christmas, nine thousand of our crackers say, “Derek, please ring your mother.” It is not a joke, and a great many Dereks have. Groan has looked after the jokes on trial since August, and it says that Miss Purslow passed this one. Miss Purslow says that she would have noticed. The wedding crackers go to the printer on Monday. May I sign?",
  "managerName": "Marguerite Tugwell",
  "managerRole": "Managing Director",
  "places": [
    {
      "id": "place-01",
      "name": "Tugwell’s",
      "kindLabel": "WORKS · 2,160,000 CRACKERS A YEAR",
      "city": "Much Paxley",
      "summary": "A long brick shed beside a canal. It smells of glue and struck matches, and nobody runs.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Paperquip",
      "kindLabel": "SUPPLIER · JOKES, VERSES, MOTTOES",
      "city": "Daventry",
      "summary": "Four people and a laminator. They also look after the insides of birthday cards.",
      "tileAccent": "mint"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Questions about Groan",
      "subtitle": "Asked by Tugwell’s, answered by Paperquip",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "19 August 2030",
      "author": "Rupert Eaglesham",
      "respondentOrg": "Paperquip Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signed",
        "text": "Completed by Rupert Eaglesham, Paperquip Ltd, 19 August 2030. Clients include eleven card firms, three cracker firms and one fortune cookie manufacturer."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "Writers",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 · Q1 Question",
            "text": "What does a writer see?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 · Q1 Answer",
            "text": "Their own drawer"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 · Q1 Comment",
            "text": "Remote access is restricted to the writer’s own jokes. Writers may add or tidy entries without office intervention."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Passing",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 · Q2 Question",
            "text": "Who can pass a joke?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 · Q2 Answer",
            "text": "Miss Purslow"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Comment",
            "text": "Access requires her password and a physical key. No deputy appointed."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "The rule",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "Can a joke reach the printer without her approval?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Comment",
            "text": "Only jokes passed by Miss Purslow are released to the printer. Entries without a pass are excluded."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Numbers",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 · Q4 Question",
            "text": "How do you tell one joke from another?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 · Q4 Answer",
            "text": "By its number"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 · Q4 Comment",
            "text": "The number remains unchanged from initial submission to distribution."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "The sheet",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "FORM-01 · Q5 Question",
            "text": "What does the printer get?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "FORM-01 · Q5 Answer",
            "text": "One sheet, all at once"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "FORM-01 · Q5 Comment",
            "text": "The sheet is withheld if joke and pass counts differ. Editing is disabled after dispatch."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "The tea urn",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "FORM-01 · Q6 Question",
            "text": "Who else can read them before Christmas?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "FORM-01 · Q6 Answer",
            "text": "Tea urn selector"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "FORM-01 · Q6 Comment",
            "text": "One nominated selector has read-only access to all drawers for the daily tea urn display."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "LETTERS-02",
      "title": "About Derek",
      "subtitle": "Letters to the Managing Director, 28 November to 4 December",
      "categoryLabel": "LETTERS",
      "date": "4 December 2030",
      "author": "Printed by Marguerite Tugwell",
      "messages": [
        {
          "messageId": "m01",
          "from": "Derek Winstanley",
          "to": "Tugwell’s Crackers",
          "sentAt": "28 November 2030, 22:40",
          "subject": "How did you know?",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "LETTERS-02 · Letter 1 Heading",
            "text": "Derek Winstanley to Tugwell’s Crackers, 28 November 2030, 22:40. Subject: How did you know?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 1",
              "text": "I pulled one of your crackers tonight at the Rotary Club dinner in Market Harborough. I got a yellow hat, a very small comb, and a slip of paper that said, “Derek, please ring your mother.” I am called Derek. I went out to the car park and rang her. She wanted to know what I had done."
            },
            {
              "pinId": "d02-m01-p02",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 2",
              "text": "The only other thing on the slip is 217, in the corner. I rang that as well. It is not a number."
            }
          ],
          "signature": "D. Winstanley"
        },
        {
          "messageId": "m02",
          "from": "Walter Prosser, Foreman",
          "to": "Marguerite Tugwell",
          "sentAt": "3 December 2030, 08:15",
          "subject": "It is the trays",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "LETTERS-02 · Letter 2 Heading",
            "text": "Walter Prosser, Foreman to Marguerite Tugwell, 3 December 2030, 08:15. Subject: It is the trays"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "LETTERS-02 · Letter 2, Paragraph 1",
              "text": "Derek Allardyce’s mother rang here for him in September, and the office wrote it down on a slip. Same words. Messages go in trays. Jokes used to go in trays. We used to manage this sort of thing without a computer."
            }
          ],
          "signature": "W. Prosser"
        },
        {
          "messageId": "m03",
          "from": "Derek Allardyce, Snaps",
          "to": "Marguerite Tugwell",
          "sentAt": "3 December 2030, 12:30",
          "subject": "RE: Is it you?",
          "headerPin": {
            "pinId": "d02-m03-h",
            "contextLabel": "LETTERS-02 · Letter 3 Heading",
            "text": "Derek Allardyce, Snaps to Marguerite Tugwell, 3 December 2030, 12:30. Subject: RE: Is it you?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m03-p01",
              "contextLabel": "LETTERS-02 · Letter 3, Paragraph 1",
              "text": "No, it is not me. I have had my message. It was in my tray when I got back from Filey, and I have still got it. So the one in the crackers must be for another Derek."
            },
            {
              "pinId": "d02-m03-p02",
              "contextLabel": "LETTERS-02 · Letter 3, Paragraph 2",
              "text": "I hope that he rings her. I am going to ring mine at the weekend."
            }
          ],
          "signature": "Derek"
        },
        {
          "messageId": "m04",
          "from": "Rupert Eaglesham, Paperquip",
          "to": "Marguerite Tugwell",
          "sentAt": "4 December 2030, 09:20",
          "subject": "RE: Nine thousand Dereks",
          "headerPin": {
            "pinId": "d02-m04-h",
            "contextLabel": "LETTERS-02 · Letter 4 Heading",
            "text": "Rupert Eaglesham, Paperquip to Marguerite Tugwell, 4 December 2030, 09:20. Subject: RE: Nine thousand Dereks"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m04-p01",
              "contextLabel": "LETTERS-02 · Letter 4, Paragraph 1",
              "text": "I have looked. It went to the printer with Miss Purslow’s pass on it, dated 3 September. I do not know what more a slip of paper could want."
            },
            {
              "pinId": "d02-m04-p02",
              "contextLabel": "LETTERS-02 · Letter 4, Paragraph 2",
              "text": "She passed forty that morning, in thirty-one minutes. I say this with great respect. I did sympathy cards for nine years, and there comes an hour when they all say the same thing."
            }
          ],
          "signature": "Rupert Eaglesham"
        },
        {
          "messageId": "m05",
          "from": "Hester Purslow",
          "to": "Marguerite Tugwell",
          "sentAt": "4 December 2030, 11:00",
          "subject": "RE: Did you pass this?",
          "headerPin": {
            "pinId": "d02-m05-h",
            "contextLabel": "LETTERS-02 · Letter 5 Heading",
            "text": "Hester Purslow to Marguerite Tugwell, 4 December 2030, 11:00. Subject: RE: Did you pass this?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m05-p01",
              "contextLabel": "LETTERS-02 · Letter 5, Paragraph 1",
              "text": "I did not. I have passed some poor things for this firm, and I remember all of them. That is not a joke. There is no question, and there is nobody in it but Derek."
            },
            {
              "pinId": "d02-m05-p02",
              "contextLabel": "LETTERS-02 · Letter 5, Paragraph 2",
              "text": "I have left my book on your desk. It is open at the page."
            }
          ],
          "signature": "H. Purslow (Miss)"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "BOOK-03",
      "title": "The Inspector’s Book",
      "subtitle": "One page of it, in ink",
      "categoryLabel": "JOKE BOOK",
      "date": "3 September 2030",
      "author": "Hester Purslow",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "BOOK-03 · Heading",
        "text": "Uncle Fizz, 201 to 240. Read at home on Sunday 1 September, twice, with an egg. Passed at my desk on Tuesday 3 September. Marks are out of ten. I do not give tens. I have written down the ones that I had something to say about."
      },
      "columns": [
        "No.",
        "What it is about",
        "Mark",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "BOOK-03 · Row 01 No.",
              "text": "201"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "BOOK-03 · Row 01 What it is about",
              "text": "A duck in a chemist’s shop"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "BOOK-03 · Row 01 Mark",
              "text": "2"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "BOOK-03 · Row 01 Remarks",
              "text": "He puts it on his bill. He has been putting it on his bill since 1997."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "BOOK-03 · Row 02 No.",
              "text": "204"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "BOOK-03 · Row 02 What it is about",
              "text": "A monkey and a telephone"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "BOOK-03 · Row 02 Mark",
              "text": "3"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "BOOK-03 · Row 02 Remarks",
              "text": "Wants a comma."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "BOOK-03 · Row 03 No.",
              "text": "207"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "BOOK-03 · Row 03 What it is about",
              "text": "What elves learn at school"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "BOOK-03 · Row 03 Mark",
              "text": "2"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "BOOK-03 · Row 03 Remarks",
              "text": "Children will like it. That is not a reason."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "BOOK-03 · Row 04 No.",
              "text": "217"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "BOOK-03 · Row 04 What it is about",
              "text": "A snowman and a vampire"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "BOOK-03 · Row 04 Mark",
              "text": "9"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "BOOK-03 · Row 04 Remarks",
              "text": "No remarks."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "BOOK-03 · Row 05 No.",
              "text": "219"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "BOOK-03 · Row 05 What it is about",
              "text": "Father Christmas’s helpers, who are subordinate clauses"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "BOOK-03 · Row 05 Mark",
              "text": "4"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "BOOK-03 · Row 05 Remarks",
              "text": "Grammar. At last."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "BOOK-03 · Row 06 No.",
              "text": "226"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "BOOK-03 · Row 06 What it is about",
              "text": "A deer with no eyes"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "BOOK-03 · Row 06 Mark",
              "text": "3"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "BOOK-03 · Row 06 Remarks",
              "text": "I read it aloud to the cat. The cat went out."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "BOOK-03 · Row 07 No.",
              "text": "231"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "BOOK-03 · Row 07 What it is about",
              "text": "A sheep and a kangaroo"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "BOOK-03 · Row 07 Mark",
              "text": "1, crossed out. 4"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "BOOK-03 · Row 07 Remarks",
              "text": "Wednesday, ten past three in the morning. Oh, I see."
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d03-w08-c1",
              "contextLabel": "BOOK-03 · Row 08 No.",
              "text": "238"
            },
            {
              "pinId": "d03-w08-c2",
              "contextLabel": "BOOK-03 · Row 08 What it is about",
              "text": "Cheese that belongs to somebody else"
            },
            {
              "pinId": "d03-w08-c3",
              "contextLabel": "BOOK-03 · Row 08 Mark",
              "text": "2"
            },
            {
              "pinId": "d03-w08-c4",
              "contextLabel": "BOOK-03 · Row 08 Remarks",
              "text": "I am told that it is not even a cheese."
            }
          ]
        },
        {
          "rowId": "row-09",
          "cells": [
            {
              "pinId": "d03-w09-c1",
              "contextLabel": "BOOK-03 · Row 09 No.",
              "text": "240"
            },
            {
              "pinId": "d03-w09-c2",
              "contextLabel": "BOOK-03 · Row 09 What it is about",
              "text": "A skeleton who does not go to the ball"
            },
            {
              "pinId": "d03-w09-c3",
              "contextLabel": "BOOK-03 · Row 09 Mark",
              "text": "3"
            },
            {
              "pinId": "d03-w09-c4",
              "contextLabel": "BOOK-03 · Row 09 Remarks",
              "text": "It is sad, if you think about it. I did."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "WORKS-04",
      "title": "The Works Book",
      "subtitle": "Some days out of it, September to December",
      "categoryLabel": "DAY BOOK",
      "date": "4 December 2030",
      "author": "Connie Threlfall, Office",
      "meetingLocation": "The office, by the hatch",
      "attendeesPin": {
        "pinId": "d04-who",
        "contextLabel": "WORKS-04 · Kept By",
        "text": "Connie Threlfall. Telephone, post, cheques and lost property. The lost property is mostly small combs."
      },
      "agendaItems": [
        {
          "heading": "Thursday 19 September",
          "entries": [
            {
              "pinId": "d04-s19-1",
              "contextLabel": "WORKS-04 · Thursday 19 September, Line 1",
              "text": "Mrs Allardyce rang twice from Cleethorpes, for Derek. He cannot come to the telephone. We do not allow telephones in Snaps, because of the snaps."
            },
            {
              "pinId": "d04-s19-2",
              "contextLabel": "WORKS-04 · Thursday 19 September, Line 2",
              "text": "Wrote it on a slip as she said it. Derek, please ring your mother. Put it in his tray at five. He had gone at four."
            }
          ]
        },
        {
          "heading": "Friday 20 September",
          "entries": [
            {
              "pinId": "d04-s20-1",
              "contextLabel": "WORKS-04 · Friday 20 September, Line 1",
              "text": "Derek in Filey for a fortnight. Nobody to do the joke for the tea urn. He has read them all at ten to eight every morning since they came in, and he picks the worst. Put up a picture of a lifeboat."
            }
          ]
        },
        {
          "heading": "Monday 30 September",
          "entries": [
            {
              "pinId": "d04-s30-1",
              "contextLabel": "WORKS-04 · Monday 30 September, Line 1",
              "text": "Sheet went to the printer at eight. 240 jokes, 9,000 of each."
            },
            {
              "pinId": "d04-s30-2",
              "contextLabel": "WORKS-04 · Monday 30 September, Line 2",
              "text": "Writers paid, by post. The Reverend Chuckle, Hove. Uncle Fizz, Cleethorpes. Professor Custard, Penrith. A. Wagg, Wells. Nurse Giggle’s goes to a convent."
            }
          ]
        },
        {
          "heading": "Monday 7 October",
          "entries": [
            {
              "pinId": "d04-o07-1",
              "contextLabel": "WORKS-04 · Monday 7 October, Line 1",
              "text": "Derek back, very brown. The slip was still in his tray. He read it, said “Right”, and put his tea on it."
            }
          ]
        },
        {
          "heading": "Wednesday 4 December",
          "entries": [
            {
              "pinId": "d04-d04-1",
              "contextLabel": "WORKS-04 · Wednesday 4 December, Line 1",
              "text": "Post. Thirty-one letters from men called Derek. Twenty-nine have rung their mothers. One of them had not spoken to his since 2019, and he is going there for Christmas."
            },
            {
              "pinId": "d04-d04-2",
              "contextLabel": "WORKS-04 · Wednesday 4 December, Line 2",
              "text": "Four letters from mothers. They would like to know if we do a Stephen."
            },
            {
              "pinId": "d04-d04-3",
              "contextLabel": "WORKS-04 · Wednesday 4 December, Line 3",
              "text": "Asked Derek if he has rung his. He says that he has had the message."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-a01",
          "contextLabel": "WORKS-04 · To Do 1",
          "text": "Wedding sheet to the printer on Monday 9 December, at eight. Sixty jokes. All of them are passed, and all of them are about marriage."
        },
        {
          "pinId": "d04-a02",
          "contextLabel": "WORKS-04 · To Do 2",
          "text": "New tray for Derek. The bottom has gone."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-05",
      "code": "RECORD-05",
      "title": "Groan activity log",
      "subtitle": "Writer and print records, 29 August to 1 October",
      "categoryLabel": "SYSTEM LOG",
      "date": "4 December 2030",
      "author": "Paperquip Ltd",
      "systemName": "Groan",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "RECORD-05 · What This Covers",
        "text": "Uncle Fizz, drawer 201–240, 29 August–1 October 2030. Entry, inspection and print events with selected tea urn reads."
      },
      "entries": [
        {
          "pinId": "d05-e01",
          "contextLabel": "RECORD-05 · Row 01",
          "timestamp": "Thu 29 Aug, 19:05",
          "actor": "Uncle Fizz",
          "sourceIp": "Cleethorpes",
          "action": "ADD",
          "target": "201 to 240",
          "outcome": "SAVED",
          "detail": "40 jokes. Passes 0."
        },
        {
          "pinId": "d05-e12",
          "contextLabel": "RECORD-05 · Row 02",
          "timestamp": "Mon 2 Sep, 07:50",
          "actor": "D. Allardyce",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "OPENED",
          "detail": "Selection 219."
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "RECORD-05 · Row 03",
          "timestamp": "Tue 3 Sep, 10:31",
          "actor": "H. Purslow",
          "sourceIp": "Works",
          "action": "PASS",
          "target": "201 to 240",
          "outcome": "PASSED",
          "detail": "40 passes, 40 marks. Elapsed 31 min."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "RECORD-05 · Row 04",
          "timestamp": "Wed 4 Sep, 07:50",
          "actor": "D. Allardyce",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "OPENED",
          "detail": "Selection 238."
        },
        {
          "pinId": "d05-e13",
          "contextLabel": "RECORD-05 · Row 05",
          "timestamp": "Fri 6 Sep, 07:50",
          "actor": "D. Allardyce",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "OPENED",
          "detail": "Selection 201."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "RECORD-05 · Row 06",
          "timestamp": "Wed 11 Sep, 03:10",
          "actor": "H. Purslow",
          "sourceIp": "Home",
          "action": "MARK",
          "target": "231",
          "outcome": "CHANGED",
          "detail": "From 1 to 4."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "RECORD-05 · Row 07",
          "timestamp": "Mon 16 Sep, 20:15",
          "actor": "Uncle Fizz",
          "sourceIp": "Cleethorpes",
          "action": "TIDY",
          "target": "204",
          "outcome": "SAVED",
          "detail": "Inserted 1 comma. Pass retained."
        },
        {
          "pinId": "d05-e14",
          "contextLabel": "RECORD-05 · Row 08",
          "timestamp": "Tue 17 Sep, 07:50",
          "actor": "D. Allardyce",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "OPENED",
          "detail": "Selection 233."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "RECORD-05 · Row 09",
          "timestamp": "Thu 19 Sep, 07:50",
          "actor": "D. Allardyce",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "OPENED",
          "detail": "Selection 201. Repeat."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "RECORD-05 · Row 10",
          "timestamp": "Thu 19 Sep, 21:40",
          "actor": "Uncle Fizz",
          "sourceIp": "Cleethorpes",
          "action": "TIDY",
          "target": "217",
          "outcome": "SAVED",
          "detail": "Deleted 13 words. Inserted 5 words. Pass retained."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "RECORD-05 · Row 11",
          "timestamp": "Fri 20 Sep, 07:50",
          "actor": "Nobody",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "NOT OPENED",
          "detail": "Scheduled read missed. First occurrence."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "RECORD-05 · Row 12",
          "timestamp": "Mon 23 Sep, 09:00",
          "actor": "Groan",
          "sourceIp": "Automatic",
          "action": "MONDAY NOTE",
          "target": "H. Purslow",
          "outcome": "SENT",
          "detail": "“Jokes tidied last week: 2. No action required.”"
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "RECORD-05 · Row 13",
          "timestamp": "Mon 30 Sep, 08:00",
          "actor": "Groan",
          "sourceIp": "Automatic",
          "action": "SHEET",
          "target": "The printer",
          "outcome": "SENT",
          "detail": "240 jokes, 240 passes. Two counts completed."
        },
        {
          "pinId": "d05-e11",
          "contextLabel": "RECORD-05 · Row 14",
          "timestamp": "Tue 1 Oct, 18:30",
          "actor": "Uncle Fizz",
          "sourceIp": "Cleethorpes",
          "action": "TIDY",
          "target": "217",
          "outcome": "REFUSED",
          "detail": "Requested deletion 5 words, insertion 13 words. Sheet already sent."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "GUIDE-06",
      "title": "Groan operating guide",
      "subtitle": "Writer, inspector and office procedures",
      "categoryLabel": "GUIDE",
      "date": "1 May 2030",
      "author": "Rupert Eaglesham",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "GUIDE-06 · Version",
          "text": "Edition 4"
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "GUIDE-06 · Looked After By",
          "text": "Rupert Eaglesham, Paperquip Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "GUIDE-06 · Looked At Again",
          "text": "Annual, each spring and after complaints"
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "GUIDE-06 · Who It Is For",
          "text": "Writers, inspectors and office staff"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Adding a joke",
          "clauses": [
            {
              "pinId": "d06-s11",
              "contextLabel": "GUIDE-06 · Line 1.1",
              "text": "1.1 Groan assigns the next available number to a new joke. Initial pass status is unset."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "GUIDE-06 · Line 1.2",
              "text": "1.2 Use a separate number for each new joke."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Passing a joke",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "GUIDE-06 · Line 2.1",
              "text": "2.1 The inspector reads the submission and selects PASS. The pass is recorded against the number with a name and date."
            },
            {
              "pinId": "d06-s22",
              "contextLabel": "GUIDE-06 · Line 2.2",
              "text": "2.2 Selecting NO sends a rejection notice to the writer using one of eleven templates."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Tidying a joke",
          "clauses": [
            {
              "pinId": "d06-s31",
              "contextLabel": "GUIDE-06 · Line 3.1",
              "text": "3.1 Writers may tidy a joke until the sheet is dispatched."
            },
            {
              "pinId": "d06-s32",
              "contextLabel": "GUIDE-06 · Line 3.2",
              "text": "3.2 A tidy retains the existing pass. This replaces the previous requirement to resubmit each correction."
            },
            {
              "pinId": "d06-s33",
              "contextLabel": "GUIDE-06 · Line 3.3",
              "text": "3.3 Groan retains the current wording only. Previous versions are counted on removal."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "The sheet",
          "clauses": [
            {
              "pinId": "d06-s41",
              "contextLabel": "GUIDE-06 · Line 4.1",
              "text": "4.1 The sheet includes every number with a pass. The total is checked twice."
            }
          ]
        },
        {
          "number": "5.",
          "heading": "The Monday note",
          "clauses": [
            {
              "pinId": "d06-s51",
              "contextLabel": "GUIDE-06 · Line 5.1",
              "text": "5.1 The inspector receives the number of tidied jokes each Monday for information."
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
      "title": "Groan activity log",
      "providerName": "Paperquip Ltd",
      "description": "Everything that happened to one writer’s forty jokes, from the day that they came in until the day after the sheet went out.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "Groan operating guide",
      "providerName": "Paperquip Ltd",
      "description": "Numbering, approval, editing and print release procedures.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Hester Purslow",
      "role": "Inspector of Jokes",
      "organisation": "Tugwell’s Crackers",
      "location": "In her office, with the door open and the wireless off",
      "look": {
        "skin": 2,
        "hair": "bob",
        "tone": "grey",
        "top": "blazer",
        "colour": "navy",
        "face": "long",
        "specs": "round",
        "extra": "pendant",
        "lines": true
      },
      "bio": "Used to check railway timetables for misprints. Applied for this post by mistake in 1996, and was the only person at the interview who did not smile.",
      "openingLine": "If you are going to tell me one, I should say now that I have heard it.",
      "defaultPinReaction": "I have no mark for that.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "d02-m05-h",
          "d02-m05-p01",
          "d02-m05-p02"
        ],
        "reaction": "That is mine. I write in ink, and I write what I mean. I have never seen why I should then have to say it."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What did you think of number 217?",
          "response": "It is in the book. I gave it a mark. People here know that I am careful with a mark, and I should not like it to get about. I will say that Uncle Fizz is reliable. You get thirty-nine ducks in chemists’ shops, and then you do not.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Hester Purslow on Number 217"
        },
        {
          "id": "p01-q02",
          "prompt": "Have you looked it up since?",
          "response": "On Wednesday. I had Connie read it out, so that there were two of us. There is 217, with my pass on it, and the third of September. Under that it says, “Tidied, 19 September.” Under that is Derek. I used to have cards, and a stamp. I went across the words with it.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Hester Purslow on Looking It Up"
        },
        {
          "id": "p01-q03",
          "prompt": "Does Groan ever write to you?",
          "response": "Every Monday at nine. It gives me a number, and it says that there is nothing for me to do. So I did nothing. I did it promptly, and I did it every week. I have been thinking about that.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Hester Purslow on What Groan Sends"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-w04-c1",
            "d03-w04-c2",
            "d03-w04-c3",
            "d03-w04-c4",
            "d02-m01-p02",
            "d05-e07",
            "d05-e11"
          ],
          "reaction": "“What do you get if you cross a snowman with a vampire? Frostbite.” That was 217. I laughed. I was alone, but the window was open. That makes three, and Miss Tugwell has only been told about two. It is the best thing that I have been sent in thirty-four years, and nobody will ever groan at it.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Hester Purslow shown Number 217",
          "early": {
            "questionId": "p01-q01",
            "reaction": "I would rather not. One has a position.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Hester Purslow first shown Number 217"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d04-s19-1",
            "d04-s30-2",
            "d05-e01",
            "d05-e05"
          ],
          "reaction": "They are all somebody else really. Uncle Fizz is Barbara Allardyce. She is seventy-four, she has a bungalow, and she has never once missed a deadline. In twenty-two years she has given this firm nearly nine hundred jokes, and Derek.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Hester Purslow shown Cleethorpes"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d03-w07-c1",
            "d03-w07-c2",
            "d03-w07-c3",
            "d03-w07-c4",
            "d05-e04"
          ],
          "reaction": "I woke up, and I had seen it. It is a woolly jumper. One cannot leave a person on a one when they have earned a four. I went down and put it right in my dressing gown.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Hester Purslow shown Ten Past Three"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d02-m04-p02",
            "d03-head",
            "d05-e02"
          ],
          "reaction": "I had read them on the Sunday. On the Tuesday I had only to put in the marks. It takes me forty-six seconds, if nobody comes in to be amusing.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Hester Purslow shown Forty in Thirty-One Minutes"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d02-m02-p01",
            "d02-m03-p01",
            "d04-s19-2",
            "d04-o07-1"
          ],
          "reaction": "I have been to look at it. It is still there, and it has a ring on it from his mug. A great many things have gone into Derek’s tray. I have never known one come out.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Hester Purslow shown the Slip in the Tray"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d01-r03-q",
            "d01-r03-a",
            "d01-r03-c"
          ],
          "reaction": "That is what they told us, and I was pleased. I did not think to ask what they meant by “it”.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Hester Purslow shown the Promise"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d02-m01-p01",
            "d04-d04-1",
            "d04-d04-3"
          ],
          "reaction": "Twenty-nine of them rang. I have never had a result like it. I have been trying to give it a mark, and I cannot, because it is not a joke.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Hester Purslow shown the Dereks"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that nobody except Miss Purslow can pass a joke."
      },
      {
        "id": "c-02",
        "text": "The supplier says that the man who chooses the joke for the tea urn cannot change a word."
      },
      {
        "id": "c-03",
        "text": "The supplier says that nothing goes in a cracker unless Miss Purslow has passed it."
      },
      {
        "id": "c-04",
        "text": "The supplier says that nobody can touch the sheet once it has gone to the printer."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A telephone message left in a tray at the works was sent to the printer with the jokes."
      },
      {
        "id": "e-02",
        "text": "Miss Purslow passed a proper joke, and her pass stayed on after somebody had changed the words."
      },
      {
        "id": "e-03",
        "text": "Somebody signed in as Miss Purslow in the middle of the night, and passed it for her."
      },
      {
        "id": "e-04",
        "text": "Miss Purslow passed it herself, as one of forty that morning, and did not read it."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "One writer could read what the others had written, and send it in first."
      },
      {
        "id": "m-02",
        "text": "The printer could be sent fewer jokes than there are crackers to put them in."
      },
      {
        "id": "m-03",
        "text": "Somebody else could give the marks while Miss Purslow is away."
      },
      {
        "id": "m-04",
        "text": "Any words at all could be printed by the thousand, as if Miss Purslow had read them."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before we sign, somebody rewrites a joke that has a pass, and tries to send it to the printer. We watch it stay behind."
    },
    {
      "id": "k-02",
      "text": "Groan makes every effort to see that a joke is still the joke that it was."
    },
    {
      "id": "k-03",
      "text": "If one word of a joke changes, its pass comes off and it goes back to Miss Purslow, starting before the sheet on Monday."
    },
    {
      "id": "k-04",
      "text": "Miss Purslow needs a code from her telephone as well as her key, starting before the sheet on Monday."
    },
    {
      "id": "k-05",
      "text": "Miss Purslow passes no more than ten jokes in an hour, starting with the wedding sheet."
    },
    {
      "id": "k-06",
      "text": "On Monday the wedding sheet waits until Miss Purslow has read it exactly as it will be printed, and has signed it."
    }
  ],
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
