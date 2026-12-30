import type { CaseDefinition } from '../src/engine/types';

export const SHORT_26: CaseDefinition = {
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
  "id": "tabwhistle-beginners-2029",
  "title": "The Horse Is Not Speaking to Itself",
  "clientOrganisation": "The Thrupsea Hippodrome",
  "clientSector": "Pantomime, twice a day until February",
  "supplierName": "Tabwhistle Ltd",
  "proposedService": "Beginners, which tells the company when they are wanted and what they were paid",
  "dataHeldSummary": "Names, call times and wages of forty people, two of whom are a horse",
  "contractValueSummary": "£1,920 a year",
  "decisionDeadlineSummary": "Friday 5 January 2029, 17:00",
  "briefLeadText": "We are doing Humpty Dumpty. All the King’s horses are one horse, for reasons of money, and she is two men. Hubert is the front and Maurice is the back, and in eleven winters they had never had a cross word. Then on New Year’s Day the back wrote to me, and he knew to the pound what I pay the front. On Tuesday, in the middle of the gallop, he sat down. The front did not. Beginners has done our wages and call times on trial since December, and it swears that it told him nothing. So does Hubert. I have a house at two, and the horse is not speaking to itself. May I sign?",
  "managerName": "Teddy Thrapstone",
  "managerRole": "Proprietor, and Dame",
  "places": [
    {
      "id": "place-01",
      "name": "The Hippodrome",
      "kindLabel": "THEATRE · 1,012 SEATS, ONE HORSE",
      "city": "Thrupsea",
      "summary": "It smells of oranges and hot dust. There is egg on the front row, and there has been since 1911.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Tabwhistle",
      "kindLabel": "SUPPLIER · STAGE DOOR SOFTWARE",
      "city": "Loughborough",
      "summary": "Six people over a wig shop. All of them used to be stage managers, and they still whisper.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Questions about Beginners",
      "subtitle": "Asked by the theatre, answered by Tabwhistle",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "27 November 2028",
      "author": "Fern Orwick",
      "respondentOrg": "Tabwhistle Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signed",
        "text": "Answered by Fern Orwick, who was a stage manager for nineteen years, on Monday 27 November 2028. Beginners looks after 63 theatres, two circuses and, at Christmas, a cathedral."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "Signing in",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 · Q1 Question",
            "text": "What does each person get?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 · Q1 Answer",
            "text": "Their call times and their pay slip"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 · Q1 Comment",
            "text": "On their own telephone, or on the tablet in your green room. It says when they are wanted, and what they were paid. It does not say well done."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "The horse",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 · Q2 Question",
            "text": "We have a horse. How would you list her?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 · Q2 Answer",
            "text": "As one horse and two people"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Comment",
            "text": "Duchess has a sign-in of her own, because her two halves are always wanted at the same time. It shows call times and nothing else. For pay, each half signs in as himself."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "Pay",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "Can anybody learn what somebody else is paid?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Comment",
            "text": "A pay slip opens for its owner, and for your proprietor, who has to find the money. Nobody else gets a figure from us that is not their own."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "The Sunday sheet",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 · Q4 Question",
            "text": "What will the whole company see about money?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 · Q4 Answer",
            "text": "What each group cost that week"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 · Q4 Comment",
            "text": "You asked for this, after the company decided last year that you had bought a coach. It shows groups and never names. It goes to everybody at six on Sunday."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Small groups",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "FORM-01 · Q5 Question",
            "text": "What if a group is very small?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "FORM-01 · Q5 Answer",
            "text": "It gets a dash"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "FORM-01 · Q5 Comment",
            "text": "Fewer than three people, and the sheet will not show the figure. We brought it in after a harpist."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "The Monday note",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "FORM-01 · Q6 Question",
            "text": "Who decides what goes in the Monday note?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "FORM-01 · Q6 Answer",
            "text": "You do"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "FORM-01 · Q6 Comment",
            "text": "There are 22 things, and you tick the ones that you like. If somebody asks for one more, you tick it, it goes in the next one, and they go away. Everybody gets it at nine."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "LETTERS-02",
      "title": "Both Ends of the Horse",
      "subtitle": "Letters to the proprietor, 1 to 3 January",
      "categoryLabel": "EMAIL",
      "date": "3 January 2029",
      "author": "Printed by Teddy Thrapstone",
      "messages": [
        {
          "messageId": "m01",
          "from": "Maurice Titchmere",
          "to": "Teddy Thrapstone",
          "sentAt": "1 January 2029, 17:10",
          "subject": "The front of me",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "LETTERS-02 · Letter 1 Heading",
            "text": "Maurice Titchmere to Teddy Thrapstone, 1 January 2029, 17:10. Subject: The front of me"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 1",
              "text": "Dear Teddy, I have been the back of Duchess for eleven winters, and I have never asked what the front gets. I now find that Hubert gets £780 a week. I get £560."
            },
            {
              "pinId": "d02-m01-p02",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 2",
              "text": "I do not say that there is nothing to do at the front. He has the eyelids. But I have the tail, two knees and, when she rears, Hubert. From two o’clock until ten to five I see nothing but his belt."
            },
            {
              "pinId": "d02-m01-p03",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 3",
              "text": "I should like £220 more, or a reason."
            }
          ],
          "signature": "M. Titchmere (rear)"
        },
        {
          "messageId": "m02",
          "from": "Hubert Pluckrose",
          "to": "Teddy Thrapstone",
          "sentAt": "1 January 2029, 22:50",
          "subject": "RE: The front of me",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "LETTERS-02 · Letter 2 Heading",
            "text": "Hubert Pluckrose to Teddy Thrapstone, 1 January 2029, 22:50. Subject: RE: The front of me"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "LETTERS-02 · Letter 2, Paragraph 1",
              "text": "Teddy, I have told nobody. You asked me not to in 2018, and you said that the extra was for the eyelids. I have not even told my wife, and she thinks that I am on a good deal less."
            },
            {
              "pinId": "d02-m02-p02",
              "contextLabel": "LETTERS-02 · Letter 2, Paragraph 2",
              "text": "He did not see it on my telephone. I have never opened that pay slip. The code is still in its envelope, behind my clock. All he said to me was, “I hope that you are comfortable up there.” I was in the head at the time, and I could not turn round."
            }
          ],
          "signature": "Hubert"
        },
        {
          "messageId": "m03",
          "from": "Sidney Quantick",
          "to": "Teddy Thrapstone",
          "sentAt": "2 January 2029, 17:20",
          "subject": "Your horse",
          "headerPin": {
            "pinId": "d02-m03-h",
            "contextLabel": "LETTERS-02 · Letter 3 Heading",
            "text": "Sidney Quantick to Teddy Thrapstone, 2 January 2029, 17:20. Subject: Your horse"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m03-p01",
              "contextLabel": "LETTERS-02 · Letter 3, Paragraph 1",
              "text": "I speak as your King. It is that tablet. The horse has one sign-in between the two of them. Two men, one password, and one of them has found out something about the other. I have played detectives."
            },
            {
              "pinId": "d02-m03-p02",
              "contextLabel": "LETTERS-02 · Letter 3, Paragraph 2",
              "text": "I had to walk to my own wedding this afternoon. My train was on the horse."
            }
          ],
          "signature": "S. Quantick"
        },
        {
          "messageId": "m04",
          "from": "Fern Orwick, Tabwhistle",
          "to": "Teddy Thrapstone",
          "sentAt": "3 January 2029, 09:30",
          "subject": "RE: How did he know?",
          "headerPin": {
            "pinId": "d02-m04-h",
            "contextLabel": "LETTERS-02 · Letter 4 Heading",
            "text": "Fern Orwick, Tabwhistle to Teddy Thrapstone, 3 January 2029, 09:30. Subject: RE: How did he know?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m04-p01",
              "contextLabel": "LETTERS-02 · Letter 4, Paragraph 1",
              "text": "I have looked, and Mr Titchmere did not get it from Beginners. In my experience, when two people share a hook, a bus home and a horse, one of them has said something."
            }
          ],
          "signature": "Fern Orwick"
        },
        {
          "messageId": "m05",
          "from": "Maurice Titchmere",
          "to": "Teddy Thrapstone",
          "sentAt": "3 January 2029, 11:05",
          "subject": "RE: RE: The front of me",
          "headerPin": {
            "pinId": "d02-m05-h",
            "contextLabel": "LETTERS-02 · Letter 5 Heading",
            "text": "Maurice Titchmere to Teddy Thrapstone, 3 January 2029, 11:05. Subject: RE: RE: The front of me"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m05-p01",
              "contextLabel": "LETTERS-02 · Letter 5, Paragraph 1",
              "text": "You ask who told me. Nobody told me. I am not a man who looks in another man’s envelope."
            },
            {
              "pinId": "d02-m05-p02",
              "contextLabel": "LETTERS-02 · Letter 5, Paragraph 2",
              "text": "I am told a number of things every week, the same as everybody else. I dare say that the others do not have as long to think about them."
            }
          ],
          "signature": "M. Titchmere (rear)"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "SUNDAY-03",
      "title": "Where the Money Goes",
      "subtitle": "The Sunday sheet, two weeks of it",
      "categoryLabel": "WAGES SHEET",
      "date": "31 December 2028",
      "author": "Sent by Beginners to the whole company",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "SUNDAY-03 · Heading",
        "text": "Wages only. The egg, the wall and the glitter are paid for elsewhere. Mr Thrapstone, who owns the theatre and plays the Dame, is not on this sheet. He gets what is left. A dash means that the group is too small to be discreet."
      },
      "columns": [
        "Group",
        "People",
        "Week to 23 December",
        "Week to 30 December",
        "What for"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "SUNDAY-03 · Row 01 Group",
              "text": "The principals"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "SUNDAY-03 · Row 01 People",
              "text": "5"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "SUNDAY-03 · Row 01 Week to 23 December",
              "text": "£4,900"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "SUNDAY-03 · Row 01 Week to 30 December",
              "text": "£4,900"
            },
            {
              "pinId": "d03-w01-c5",
              "contextLabel": "SUNDAY-03 · Row 01 What for",
              "text": "Humpty, the King, the Princess, the Fairy and the Wicked Cook"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "SUNDAY-03 · Row 02 Group",
              "text": "The villagers"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "SUNDAY-03 · Row 02 People",
              "text": "8"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "SUNDAY-03 · Row 02 Week to 23 December",
              "text": "£4,640"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "SUNDAY-03 · Row 02 Week to 30 December",
              "text": "£4,640"
            },
            {
              "pinId": "d03-w02-c5",
              "contextLabel": "SUNDAY-03 · Row 02 What for",
              "text": "Also soldiers, snow and wedding guests"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "SUNDAY-03 · Row 03 Group",
              "text": "All the King’s men"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "SUNDAY-03 · Row 03 People",
              "text": "3"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "SUNDAY-03 · Row 03 Week to 23 December",
              "text": "£1,770"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "SUNDAY-03 · Row 03 Week to 30 December",
              "text": "£1,770"
            },
            {
              "pinId": "d03-w03-c5",
              "contextLabel": "SUNDAY-03 · Row 03 What for",
              "text": "There were going to be twelve"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "SUNDAY-03 · Row 04 Group",
              "text": "All the King’s horses"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "SUNDAY-03 · Row 04 People",
              "text": "2"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "SUNDAY-03 · Row 04 Week to 23 December",
              "text": "–"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "SUNDAY-03 · Row 04 Week to 30 December",
              "text": "–"
            },
            {
              "pinId": "d03-w04-c5",
              "contextLabel": "SUNDAY-03 · Row 04 What for",
              "text": "Duchess"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "SUNDAY-03 · Row 05 Group",
              "text": "The band"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "SUNDAY-03 · Row 05 People",
              "text": "4"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "SUNDAY-03 · Row 05 Week to 23 December",
              "text": "£2,560"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "SUNDAY-03 · Row 05 Week to 30 December",
              "text": "£2,560"
            },
            {
              "pinId": "d03-w05-c5",
              "contextLabel": "SUNDAY-03 · Row 05 What for",
              "text": "The drummer is also the thunder"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "SUNDAY-03 · Row 06 Group",
              "text": "Stage and lights"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "SUNDAY-03 · Row 06 People",
              "text": "6"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "SUNDAY-03 · Row 06 Week to 23 December",
              "text": "£3,630"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "SUNDAY-03 · Row 06 Week to 30 December",
              "text": "£3,630"
            },
            {
              "pinId": "d03-w06-c5",
              "contextLabel": "SUNDAY-03 · Row 06 What for",
              "text": "Includes clearing up the egg, twice a day"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "SUNDAY-03 · Row 07 Group",
              "text": "Wardrobe and wigs"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "SUNDAY-03 · Row 07 People",
              "text": "3"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "SUNDAY-03 · Row 07 Week to 23 December",
              "text": "£1,740"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "SUNDAY-03 · Row 07 Week to 30 December",
              "text": "£1,740"
            },
            {
              "pinId": "d03-w07-c5",
              "contextLabel": "SUNDAY-03 · Row 07 What for",
              "text": "One of them does nothing but hooves"
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d03-w08-c1",
              "contextLabel": "SUNDAY-03 · Row 08 Group",
              "text": "Front of house"
            },
            {
              "pinId": "d03-w08-c2",
              "contextLabel": "SUNDAY-03 · Row 08 People",
              "text": "9"
            },
            {
              "pinId": "d03-w08-c3",
              "contextLabel": "SUNDAY-03 · Row 08 Week to 23 December",
              "text": "£1,980"
            },
            {
              "pinId": "d03-w08-c4",
              "contextLabel": "SUNDAY-03 · Row 08 Week to 30 December",
              "text": "£2,050"
            },
            {
              "pinId": "d03-w08-c5",
              "contextLabel": "SUNDAY-03 · Row 08 What for",
              "text": "Coats, ice creams, and finding out whose child it is"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "SHOW-04",
      "title": "Show Reports",
      "subtitle": "Humpty Dumpty, 30 December to 3 January",
      "categoryLabel": "STAGE NOTES",
      "date": "3 January 2029",
      "author": "Beryl Slaughden, Stage Manager",
      "meetingLocation": "The corner, stage left",
      "attendeesPin": {
        "pinId": "d04-who",
        "contextLabel": "SHOW-04 · Present",
        "text": "Forty in the company. One Dame. One egg for each house."
      },
      "agendaItems": [
        {
          "heading": "Saturday 30 December, second house",
          "entries": [
            {
              "pinId": "d04-sat-1",
              "contextLabel": "SHOW-04 · Saturday 30 December, second house, Line 1",
              "text": "Egg fell on cue and broke on cue. Row A wiped down."
            },
            {
              "pinId": "d04-sat-2",
              "contextLabel": "SHOW-04 · Saturday 30 December, second house, Line 2",
              "text": "19:52. Duchess tried to use the tablet in the green room, in costume. It would not take a hoof. She had nine goes, and then she asked a soldier when she was on."
            }
          ]
        },
        {
          "heading": "Monday 1 January, first house",
          "entries": [
            {
              "pinId": "d04-mon-1",
              "contextLabel": "SHOW-04 · Monday 1 January, first house, Line 1",
              "text": "Company in at one. Tea. Most of them on their telephones. Band very pleased about something."
            },
            {
              "pinId": "d04-mon-2",
              "contextLabel": "SHOW-04 · Monday 1 January, first house, Line 2",
              "text": "Maurice borrowed my pencil at twenty past one. Got it back in the interval. He had sharpened it."
            },
            {
              "pinId": "d04-mon-3",
              "contextLabel": "SHOW-04 · Monday 1 January, first house, Line 3",
              "text": "Duchess took her bow in two directions."
            }
          ]
        },
        {
          "heading": "Monday 1 January, second house",
          "entries": [
            {
              "pinId": "d04-eve-1",
              "contextLabel": "SHOW-04 · Monday 1 January, second house, Line 1",
              "text": "King asked Duchess to kneel. She did it in instalments."
            },
            {
              "pinId": "d04-eve-2",
              "contextLabel": "SHOW-04 · Monday 1 January, second house, Line 2",
              "text": "Sweets thrown from the stage in the kitchen scene. A satsuma came back. It was a good throw."
            }
          ]
        },
        {
          "heading": "Tuesday 2 January, first house",
          "entries": [
            {
              "pinId": "d04-tue-1",
              "contextLabel": "SHOW-04 · Tuesday 2 January, first house, Line 1",
              "text": "The gallop. The back half of Duchess sat down. The front half went on for as far as the costume allows, which is four feet. Band played the gallop three more times. King left on foot."
            },
            {
              "pinId": "d04-tue-2",
              "contextLabel": "SHOW-04 · Tuesday 2 January, first house, Line 2",
              "text": "Biggest laugh of the run. A man in Row F stood up."
            },
            {
              "pinId": "d04-tue-3",
              "contextLabel": "SHOW-04 · Tuesday 2 January, first house, Line 3",
              "text": "There is no understudy for the back half. The front half has offered to do both."
            }
          ]
        },
        {
          "heading": "Wednesday 3 January",
          "entries": [
            {
              "pinId": "d04-wed-1",
              "contextLabel": "SHOW-04 · Wednesday 3 January, Line 1",
              "text": "Halves of Duchess came in by separate doors. They have asked for separate hooks. There is one costume."
            },
            {
              "pinId": "d04-wed-2",
              "contextLabel": "SHOW-04 · Wednesday 3 January, Line 2",
              "text": "The Wicked Cook has offered to sit them both down and talk it through. Nobody asked her."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-a01",
          "contextLabel": "SHOW-04 · To Do 1",
          "text": "Ask Wardrobe if a horse can have a zip across the middle. Wardrobe says no."
        },
        {
          "pinId": "d04-a02",
          "contextLabel": "SHOW-04 · To Do 2",
          "text": "Buy another pencil."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-05",
      "code": "RECORD-05",
      "title": "Who Opened What",
      "subtitle": "Pay, and the horse, 30 December to 3 January",
      "categoryLabel": "SYSTEM LOG",
      "date": "3 January 2029",
      "author": "Tabwhistle Ltd",
      "systemName": "Beginners",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "RECORD-05 · What This Covers",
        "text": "Everything to do with pay, everything that Duchess did, and everything that Mr Titchmere opened, from Saturday 30 December 2028 to Wednesday 3 January 2029."
      },
      "entries": [
        {
          "pinId": "d05-e01",
          "contextLabel": "RECORD-05 · Row 01",
          "timestamp": "Sat 30 Dec, 19:52",
          "actor": "Duchess",
          "sourceIp": "Green room tablet",
          "action": "SIGN IN",
          "target": "Call times",
          "outcome": "REFUSED",
          "detail": "Nine tries. Four touches at once, each time. Not a finger."
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "RECORD-05 · Row 02",
          "timestamp": "Sun 31 Dec, 18:00",
          "actor": "Beginners",
          "sourceIp": "Automatic",
          "action": "SUNDAY SHEET",
          "target": "All 40",
          "outcome": "SENT",
          "detail": "Week to 30 December. One dash, for the horse, who is fewer than three."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "RECORD-05 · Row 03",
          "timestamp": "Sun 31 Dec, 18:04",
          "actor": "M. Titchmere",
          "sourceIp": "Own telephone",
          "action": "PAY SLIP",
          "target": "M. Titchmere",
          "outcome": "OPENED",
          "detail": "£560. Shut again after four seconds."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "RECORD-05 · Row 04",
          "timestamp": "Sun 31 Dec, 18:22",
          "actor": "S. Quantick",
          "sourceIp": "Own telephone",
          "action": "PAY SLIP",
          "target": "The Fairy",
          "outcome": "REFUSED",
          "detail": "Not his. Fourth Sunday running."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "RECORD-05 · Row 05",
          "timestamp": "Mon 1 Jan, 09:00",
          "actor": "Beginners",
          "sourceIp": "Automatic",
          "action": "MONDAY NOTE",
          "target": "All 40",
          "outcome": "SENT",
          "detail": "Five things ticked. One of them is new."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "RECORD-05 · Row 06",
          "timestamp": "Mon 1 Jan, 13:21",
          "actor": "M. Titchmere",
          "sourceIp": "Own telephone",
          "action": "MONDAY NOTE",
          "target": "All 40",
          "outcome": "OPENED",
          "detail": "Open until 13:50."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "RECORD-05 · Row 07",
          "timestamp": "Mon 1 Jan, 13:22",
          "actor": "M. Titchmere",
          "sourceIp": "Own telephone",
          "action": "SUNDAY SHEET",
          "target": "All 40",
          "outcome": "OPENED",
          "detail": "Open until 13:50."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "RECORD-05 · Row 08",
          "timestamp": "Mon 1 Jan, 13:54",
          "actor": "Duchess",
          "sourceIp": "Green room tablet",
          "action": "CALL TIMES",
          "target": "Duchess",
          "outcome": "OPENED",
          "detail": "Wanted at 14:20 and at 15:35."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "RECORD-05 · Row 09",
          "timestamp": "Mon 1 Jan, 17:31",
          "actor": "T. Thrapstone",
          "sourceIp": "Office",
          "action": "PAY SLIP",
          "target": "H. Pluckrose",
          "outcome": "OPENED",
          "detail": "£780. First time that anybody has opened it."
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "RECORD-05 · Row 10",
          "timestamp": "Tue 2 Jan, 13:50",
          "actor": "Duchess",
          "sourceIp": "Green room tablet",
          "action": "CALL TIMES",
          "target": "Duchess",
          "outcome": "OPENED",
          "detail": "Wanted at 14:20 and at 15:35."
        },
        {
          "pinId": "d05-e11",
          "contextLabel": "RECORD-05 · Row 11",
          "timestamp": "Wed 3 Jan, 09:12",
          "actor": "F. Orwick",
          "sourceIp": "Tabwhistle",
          "action": "CHECK",
          "target": "H. Pluckrose",
          "outcome": "DONE",
          "detail": "His code went out on 4 December. It has not been used."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-06",
      "code": "MONDAY-06",
      "title": "The Monday Note",
      "subtitle": "Three of them, as they were sent",
      "categoryLabel": "NOTICE",
      "date": "1 January 2029",
      "author": "Beginners, for Teddy Thrapstone",
      "messages": [
        {
          "messageId": "m01",
          "from": "Beginners",
          "to": "The whole company",
          "sentAt": "18 December 2028, 09:00",
          "subject": "Your Monday note",
          "headerPin": {
            "pinId": "d06-m01-h",
            "contextLabel": "MONDAY-06 · Letter 1 Heading",
            "text": "Beginners to The whole company, 18 December 2028, 09:00. Subject: Your Monday note"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-m01-p01",
              "contextLabel": "MONDAY-06 · Letter 1, Paragraph 1",
              "text": "Good morning to all forty of you."
            },
            {
              "pinId": "d06-m01-p02",
              "contextLabel": "MONDAY-06 · Letter 1, Paragraph 2",
              "text": "Tickets last week, 9,412. Ice creams, 3,118. Lost gloves, 14, and every one of them is a left. Sweets thrown from the stage, 2,200. Sweets thrown back, 1."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "Beginners",
          "to": "The whole company",
          "sentAt": "25 December 2028, 09:00",
          "subject": "Your Monday note",
          "headerPin": {
            "pinId": "d06-m02-h",
            "contextLabel": "MONDAY-06 · Letter 2 Heading",
            "text": "Beginners to The whole company, 25 December 2028, 09:00. Subject: Your Monday note"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-m02-p01",
              "contextLabel": "MONDAY-06 · Letter 2, Paragraph 1",
              "text": "A happy Christmas to all forty of you. There is no show today. The egg is having a rest."
            },
            {
              "pinId": "d06-m02-p02",
              "contextLabel": "MONDAY-06 · Letter 2, Paragraph 2",
              "text": "Tickets last week, 10,206. Ice creams, 3,540. Lost gloves, 11. Sweets thrown, 2,250."
            },
            {
              "pinId": "d06-m02-p03",
              "contextLabel": "MONDAY-06 · Letter 2, Paragraph 3",
              "text": "The band asks if the note could say more about money, as the Sunday sheet comes when they are on the bus. Mr Thrapstone says that he will tick something."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Beginners",
          "to": "The whole company",
          "sentAt": "1 January 2029, 09:00",
          "subject": "Your Monday note",
          "headerPin": {
            "pinId": "d06-m03-h",
            "contextLabel": "MONDAY-06 · Letter 3 Heading",
            "text": "Beginners to The whole company, 1 January 2029, 09:00. Subject: Your Monday note"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-m03-p01",
              "contextLabel": "MONDAY-06 · Letter 3, Paragraph 1",
              "text": "A happy new year to all forty of you."
            },
            {
              "pinId": "d06-m03-p02",
              "contextLabel": "MONDAY-06 · Letter 3, Paragraph 2",
              "text": "Tickets last week, 9,870. Ice creams, 3,406. Lost gloves, 9. Sweets thrown, 2,400, and a satsuma."
            },
            {
              "pinId": "d06-m03-p03",
              "contextLabel": "MONDAY-06 · Letter 3, Paragraph 3",
              "text": "New this week, for the band: wages last week, for all forty of you, £22,630."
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
      "title": "Who opened what",
      "providerName": "Tabwhistle Ltd",
      "description": "What Beginners wrote down about pay, about Maurice, and about the horse.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "The last three Monday notes",
      "providerName": "The Thrupsea Hippodrome, stage door",
      "description": "What the whole company was sent at nine each Monday. Somebody has pinned them up by the kettle.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Maurice Titchmere",
      "role": "Back Legs",
      "organisation": "The Thrupsea Hippodrome",
      "location": "In the green room, by the other door",
      "look": {
        "skin": 2,
        "hair": "side",
        "tone": "grey",
        "top": "waistcoat",
        "colour": "brown",
        "face": "long",
        "beard": "moustache",
        "specs": "half",
        "lines": true
      },
      "bio": "Spent 31 years in the rates office at Thrupsea Town Hall. Took up the horse to meet people, and has mostly met Hubert.",
      "openingLine": "I shall stand, thank you. I have been sitting down, and there has been talk.",
      "defaultPinReaction": "I have no view on that. I have very little view of anything, from where I am.",
      "ownWork": {
        "sourceOrPinIds": [
          "d02-m01-h",
          "d02-m01-p01",
          "d02-m01-p02",
          "d02-m01-p03",
          "d02-m05-h",
          "d02-m05-p01",
          "d02-m05-p02"
        ],
        "reaction": "I wrote both of those letters, and I kept a copy of each. I sign as the rear so that there can be no confusion."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Who told you what Hubert is paid?",
          "response": "Nobody. I have said so in writing. I did not ask him, and I did not look in his coat, which hangs on mine. Everything I know, I was sent. Thirty-nine other people were sent it too, and I do not believe that one of them borrowed a pencil.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Maurice Titchmere on Who Told Him"
        },
        {
          "id": "p01-q02",
          "prompt": "What do you think about in there?",
          "response": "Sums. There is nothing else to look at but Hubert’s belt. I used to do a whole street of rates in my head. The wages were never any good to me, because they were always short of a total. Then on Monday morning there it was in the note, for all forty of us.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Maurice Titchmere on Being in There"
        },
        {
          "id": "p01-q03",
          "prompt": "Why did you sit down on Tuesday?",
          "response": "I am not proud of it. There were eleven coaches in, and some of those children were six. But Hubert had asked me at the tea urn if I could not just put it behind me. I am behind it. I have been behind it for eleven winters.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Maurice Titchmere on Sitting Down"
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
            "d03-w04-c5",
            "d02-m01-p01",
            "d05-e02",
            "d06-m03-p03"
          ],
          "reaction": "That is the only dash on the sheet, and I can tell you how wide it is. It is £1,340. I take my own £560 out of it, and what is left is Hubert.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Maurice Titchmere shown the Figures",
          "early": {
            "questionId": "p01-q01",
            "reaction": "That is money. My mother never discussed it, and she ran a post office.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Maurice Titchmere first shown the Figures"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d04-sat-2",
            "d05-e01"
          ],
          "reaction": "It wants a finger. Wardrobe has sewn all of ours in. Hubert pressed and I leaned, and in the end we asked a soldier.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Maurice Titchmere shown the Tablet"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d01-r02-a",
            "d01-r02-c",
            "d02-m03-p01",
            "d05-e08",
            "d05-e10"
          ],
          "reaction": "She has one sign-in, and it tells her when to be a horse. It has never told either of us anything else. Mr Quantick has played one detective, and he was the body by the interval.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Maurice Titchmere shown the Shared Sign-in"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d02-m02-p01",
            "d02-m02-p02",
            "d05-e09",
            "d05-e11"
          ],
          "reaction": "He says that he never told me, and that is quite true. I have never said that he did. He has taken it as an accusation, and it is pulling at the seams.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Maurice Titchmere shown Hubert’s Side of It"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d04-mon-2",
            "d05-e06",
            "d05-e07"
          ],
          "reaction": "I gave it back, and I had sharpened it. I needed something to write on. It is on the lining of Duchess, above the tail, and I would be obliged if you did not tell Wardrobe.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Maurice Titchmere shown the Pencil"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d04-tue-1",
            "d04-tue-2"
          ],
          "reaction": "I could not see it, of course. I heard it. I would call it a warm laugh. I felt Hubert carry on, and then I felt him find out.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Maurice Titchmere shown the Gallop"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d01-r03-a",
            "d01-r03-c",
            "d01-r05-a",
            "d01-r05-c"
          ],
          "reaction": "They were very careful about it. They left out one thing. I had been sent all the others.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Maurice Titchmere shown the Promise about Pay"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that nobody can learn from Beginners what somebody else is paid."
      },
      {
        "id": "c-02",
        "text": "The supplier says that the horse’s own sign-in shows call times and nothing else."
      },
      {
        "id": "c-03",
        "text": "The supplier says that a pay slip opens only for its owner and the proprietor."
      },
      {
        "id": "c-04",
        "text": "The supplier says that the sheet has a dash for any group of fewer than three."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Hubert’s pay slip was opened on the green room tablet, and Hubert was not the one who opened it."
      },
      {
        "id": "e-02",
        "text": "Somebody who knew what Hubert is paid had told Maurice, or had left it where he could see it."
      },
      {
        "id": "e-03",
        "text": "The horse’s sign-in showed one half of her what the other half is paid."
      },
      {
        "id": "e-04",
        "text": "Two messages to the whole company held the missing figure between them."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Either half of the horse could know what the other is paid, and know it again whenever it changes."
      },
      {
        "id": "m-02",
        "text": "Both halves of the horse could miss their call, because nobody had told them when they were on."
      },
      {
        "id": "m-03",
        "text": "People who have left the company could go on reading its call times."
      },
      {
        "id": "m-04",
        "text": "Wages could go to the wrong half of the horse, and nobody would notice until the next week."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before we sign, somebody who can add takes everything that the company has been sent, and tries to fill in the dash."
    },
    {
      "id": "k-02",
      "text": "Beginners takes all reasonable care with private figures, on Sundays and on Mondays."
    },
    {
      "id": "k-03",
      "text": "Each half of the horse gets a sign-in of his own for call times, starting this Sunday."
    },
    {
      "id": "k-04",
      "text": "Every pay slip needs a second code, sent to its owner’s telephone, starting on the day that we sign."
    },
    {
      "id": "k-05",
      "text": "The Monday note gives no total for wages, starting this Monday."
    },
    {
      "id": "k-06",
      "text": "The Sunday sheet shows how each pound is shared, to the nearest five pence, and gives no sums of money. It starts this Sunday."
    }
  ],
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
