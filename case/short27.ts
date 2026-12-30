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
            "text": "Writers sign in from home. They find their own jokes, and nobody else’s. They can add one, or tidy one, without troubling your office. Humorists ring up a good deal, if you let them."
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
            "text": "Can anything get into a cracker without her?"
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
