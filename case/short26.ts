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
