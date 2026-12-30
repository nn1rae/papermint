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
        "text": "Answered by Rupert Eaglesham, who used to write the insides of sympathy cards, on Monday 19 August 2030. Groan looks after the words for eleven card firms, three cracker firms and a maker of fortune cookies in Hull."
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
            "text": "Writers sign in from home. They find their own jokes, and nobody else’s. They can add one, or tidy one, without troubling your office. It saves a great deal on stamps."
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
            "text": "It takes her password, and a small key that she wears round her neck. We offered her a deputy. She asked us what for."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "The rule",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "Could something get into a cracker that she has not passed?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Comment",
            "text": "Nothing goes in a cracker unless Miss Purslow has passed it. If a joke has no pass, then as far as your printer knows, nobody ever thought of it."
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
            "text": "We tried going by what was funny about them. A joke keeps its number from the day that it comes in until the day that somebody’s uncle reads it out."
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
            "text": "Groan counts the jokes, and then it counts the passes. If the two do not agree, the sheet stays here. Once it has gone, nobody can touch a word."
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
            "text": "One man, for the urn"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "FORM-01 · Q6 Comment",
            "text": "You asked for a joke of the day beside the tea urn. The man who chooses it can read every drawer. He cannot change a word. I gather that he looks for the worst one."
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
              "text": "Derek Allardyce’s mother rang here for him in September, and the office wrote it down on a slip. Same words. Messages go in trays. Jokes used to go in trays. I do not think that we need a computer to tell us what has happened."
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
              "text": "I have looked. It went to the printer in the proper way, with Miss Purslow’s pass on it, dated 3 September."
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
      "title": "What Groan Wrote Down",
      "subtitle": "One writer’s drawer, 29 August to 1 October",
      "categoryLabel": "SYSTEM LOG",
      "date": "4 December 2030",
      "author": "Paperquip Ltd",
      "systemName": "Groan",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "RECORD-05 · What This Covers",
        "text": "Uncle Fizz’s drawer, which is numbers 201 to 240, and the sheet that they went out on, from Thursday 29 August to Tuesday 1 October 2030. The mornings at the tea urn are all alike, so we have left out most of them."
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
          "detail": "Forty jokes. No passes yet."
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "RECORD-05 · Row 02",
          "timestamp": "Tue 3 Sep, 10:31",
          "actor": "H. Purslow",
          "sourceIp": "Works",
          "action": "PASS",
          "target": "201 to 240",
          "outcome": "PASSED",
          "detail": "Forty passes and forty marks, in thirty-one minutes."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "RECORD-05 · Row 03",
          "timestamp": "Wed 4 Sep, 07:50",
          "actor": "D. Allardyce",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "OPENED",
          "detail": "Picked 238."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "RECORD-05 · Row 04",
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
          "contextLabel": "RECORD-05 · Row 05",
          "timestamp": "Mon 16 Sep, 20:15",
          "actor": "Uncle Fizz",
          "sourceIp": "Cleethorpes",
          "action": "TIDY",
          "target": "204",
          "outcome": "SAVED",
          "detail": "One comma in. Pass kept."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "RECORD-05 · Row 06",
          "timestamp": "Thu 19 Sep, 07:50",
          "actor": "D. Allardyce",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "OPENED",
          "detail": "Picked 201, again."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "RECORD-05 · Row 07",
          "timestamp": "Thu 19 Sep, 21:40",
          "actor": "Uncle Fizz",
          "sourceIp": "Cleethorpes",
          "action": "TIDY",
          "target": "217",
          "outcome": "SAVED",
          "detail": "Thirteen words out, five words in. Pass kept."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "RECORD-05 · Row 08",
          "timestamp": "Fri 20 Sep, 07:50",
          "actor": "Nobody",
          "sourceIp": "Tea urn",
          "action": "READ",
          "target": "201 to 240",
          "outcome": "NOT OPENED",
          "detail": "First morning missed."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "RECORD-05 · Row 09",
          "timestamp": "Mon 23 Sep, 09:00",
          "actor": "Groan",
          "sourceIp": "Automatic",
          "action": "MONDAY NOTE",
          "target": "H. Purslow",
          "outcome": "SENT",
          "detail": "“Jokes tidied last week: 2. There is nothing for you to do.”"
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "RECORD-05 · Row 10",
          "timestamp": "Mon 30 Sep, 08:00",
          "actor": "Groan",
          "sourceIp": "Automatic",
          "action": "SHEET",
          "target": "The printer",
          "outcome": "SENT",
          "detail": "240 jokes, 240 passes. Counted twice."
        },
        {
          "pinId": "d05-e11",
          "contextLabel": "RECORD-05 · Row 11",
          "timestamp": "Tue 1 Oct, 18:30",
          "actor": "Uncle Fizz",
          "sourceIp": "Cleethorpes",
          "action": "TIDY",
          "target": "217",
          "outcome": "REFUSED",
          "detail": "Five words out, thirteen words in. The sheet has gone."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "GUIDE-06",
      "title": "Getting Along with Groan",
      "subtitle": "For writers, inspectors and offices",
      "categoryLabel": "GUIDE",
      "date": "1 May 2030",
      "author": "Rupert Eaglesham",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "GUIDE-06 · Version",
          "text": "Fourth. The first three had jokes in them."
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "GUIDE-06 · Looked After By",
          "text": "Rupert Eaglesham, Paperquip Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "GUIDE-06 · Looked At Again",
          "text": "Each spring, and whenever somebody cries"
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "GUIDE-06 · Who It Is For",
          "text": "Anybody who has to be funny by Friday"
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
              "text": "1.1 A new joke gets the next number, and no pass. Please do not take this personally."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "GUIDE-06 · Line 1.2",
              "text": "1.2 One joke to a number. If you have thought of a better one, put it on a number of its own."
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
              "text": "2.1 The inspector reads it and presses PASS. The pass goes on the number, with a name and a date."
            },
            {
              "pinId": "d06-s22",
              "contextLabel": "GUIDE-06 · Line 2.2",
              "text": "2.2 If the inspector presses NO, Groan tells the writer. It has eleven ways of putting it."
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
              "text": "3.1 A writer may tidy a joke until the sheet goes. People find a better word in the bath."
            },
            {
              "pinId": "d06-s32",
              "contextLabel": "GUIDE-06 · Line 3.2",
              "text": "3.2 A tidy keeps its pass. It used not to. A lady in Luton was asked to pass the same penguin eleven times, for commas, and she went to live in Portugal."
            },
            {
              "pinId": "d06-s33",
              "contextLabel": "GUIDE-06 · Line 3.3",
              "text": "3.3 Groan keeps the words as they are now. It does not keep the old ones, but it counts them on the way out."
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
              "text": "4.1 Every number with a pass goes on the sheet. Groan counts them, and then counts them again, because it can."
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
              "text": "5.1 Each Monday the inspector is told how many jokes were tidied. It is only for interest."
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
      "title": "What Groan wrote down",
      "providerName": "Paperquip Ltd",
      "description": "Everything that happened to one writer’s forty jokes, from the day that they came in until the day after the sheet went out.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "Getting Along with Groan",
      "providerName": "Paperquip Ltd",
      "description": "The little guide that comes with it. The office has kept a door open with the works copy since August.",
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
          "response": "On Wednesday. I put my other glasses on. There is 217, with my pass on it, and the third of September. Under that it says, “Tidied, 19 September.” Under that is Derek. I used to stamp the card itself. If anybody had rubbed out a card of mine, I should have seen the hole.",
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
          "reaction": "That is what they told us, and I was pleased. I took it to mean that it would be the same joke at both ends.",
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
        "text": "Miss Purslow passed it herself, among forty others, and did not read it."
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
  "encodedSolution": "dd1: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"
};
