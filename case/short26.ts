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
  "encodedSolution": "dd1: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"
};
