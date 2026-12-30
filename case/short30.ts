import type { CaseDefinition } from '../src/engine/types';

export const SHORT_30: CaseDefinition = {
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
  "id": "crimpstow-undercrust-2032",
  "title": "The Dove Can Only Count to Four",
  "clientOrganisation": "The Society of the Left Sleeve",
  "clientSector": "Forty-three conjurors, over a carpet shop",
  "supplierName": "Crimpstow Ltd",
  "proposedService": "Undercrust, which keeps the Society’s secret methods and lends them out a page at a time",
  "dataHeldSummary": "How 312 tricks are done, and which member has borrowed which",
  "contractValueSummary": "£640 a year",
  "decisionDeadlineSummary": "Friday 20 February 2032, 17:00",
  "briefLeadText": "We are a society of conjurors, so I cannot tell you how the trick is done. There is an egg in it, and a dove. On Saturday five of our members did it at five Valentine’s suppers. Four of them were laughed at, and one of those is in a sling. The fifth had a triumph, and he is standing for President. They had all borrowed the method from Undercrust, which we have on trial. All five swear that they did what the page said, to the letter, and no member may ask another what his page says. Tomorrow night the Great Alfonso is to saw somebody in half. It is me. May I sign?",
  "managerName": "Hilda Arkle",
  "managerRole": "Honorary Secretary",
  "places": [
    {
      "id": "place-01",
      "name": "The Left Sleeve",
      "kindLabel": "SOCIETY · 43 CONJURORS",
      "city": "Pottersby Spa",
      "summary": "One room, one bar and one safe. Every chair in it has been sat on by somebody who was hiding something.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "Crimpstow",
      "kindLabel": "SUPPLIER · KEEPERS OF RECIPES",
      "city": "Melton Mowbray",
      "summary": "Two locked rooms behind a pie shop. Everybody who works there has been asked what is in the pies.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "About Undercrust",
      "subtitle": "Asked by the Left Sleeve, answered by Crimpstow",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "19 January 2032",
      "author": "Ormond Lathbury",
      "respondentOrg": "Crimpstow Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SHEET-01 · Signed",
        "text": "Ormond Lathbury, Keeper of Copies, Monday 19 January 2032. Undercrust keeps secrets for twenty-six pie makers and a man with a mustard. You are our first conjurors. We have not told the pie makers, and we shall not be telling you about the pies."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The cards",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "SHEET-01 · Q1 Question",
            "text": "What happens to our founder’s cards?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "SHEET-01 · Q1 Answer",
            "text": "We read each one once"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "SHEET-01 · Q1 Comment",
            "text": "We scanned the card, and it went back in your safe. Nobody can write on what we hold, and that includes me. There is a comma missing from Method 12, and I have had to leave it."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Borrowing",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "SHEET-01 · Q2 Question",
            "text": "How does a member learn a method?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "SHEET-01 · Q2 Answer",
            "text": "He borrows a page"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "SHEET-01 · Q2 Comment",
            "text": "He asks at the little printer behind your bar, and a page is made for him there and then. It is rice paper. When he knows it, he eats it."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "The reasons",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "SHEET-01 · Q3 Question",
            "text": "Is everything on the card on the page?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "SHEET-01 · Q3 Answer",
            "text": "All but the margins"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "SHEET-01 · Q3 Comment",
            "text": "Your founder put his reasons in the margin. Miss Arkle asked us to leave those out, because a reason is a secret as well. The member gets the steps, as your founder wrote them."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Leaks",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "SHEET-01 · Q4 Question",
            "text": "What if a page gets into the wrong hands?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "SHEET-01 · Q4 Answer",
            "text": "We tell you whose it was"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "SHEET-01 · Q4 Comment",
            "text": "Send us the page, or a photograph of it. It will do if somebody has copied it out by hand, and it will do if forty of you have had the same one. We have done this for three pies, and we were right about all of them."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Members",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "SHEET-01 · Q5 Question",
            "text": "Who may borrow?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "SHEET-01 · Q5 Answer",
            "text": "Forty-two of you"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "SHEET-01 · Q5 Comment",
            "text": "Your list has forty-three names. We queried No. 32, Little Arthur, and Miss Arkle explained that he is a full member and that he is made of pine. We have put him down as unable to borrow."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Privacy",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "SHEET-01 · Q6 Question",
            "text": "Can one member see what another has borrowed?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "SHEET-01 · Q6 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "SHEET-01 · Q6 Comment",
            "text": "He cannot see the page, or that there was one. We find that pie makers sleep better."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "REGRETS-02",
      "title": "The Book of Regrets",
      "subtitle": "It is kept on the bar, under the peanuts",
      "categoryLabel": "MEMBERS’ BOOK",
      "date": "15 February 2032",
      "author": "The members, in their own hands",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "REGRETS-02 · Heading",
        "text": "A member whose trick goes wrong in front of people shall write it here, and buy a round. He shall not say how the trick is done. He shall not blame the audience, except in the last column."
      },
      "columns": [
        "When and where",
        "Member",
        "What happened",
        "Followed the page",
        "Put down to"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "REGRETS-02 · Row 01 When and where",
              "text": "Thursday 12 February, a bowls club"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "REGRETS-02 · Row 01 Member",
              "text": "Reg Pottle, with Little Arthur"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "REGRETS-02 · Row 01 What happened",
              "text": "Little Arthur told everybody where the egg was."
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "REGRETS-02 · Row 01 Followed the page",
              "text": "There was no page. He gets ideas."
            },
            {
              "pinId": "d02-w01-c5",
              "contextLabel": "REGRETS-02 · Row 01 Put down to",
              "text": "His upbringing"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "REGRETS-02 · Row 02 When and where",
              "text": "Saturday 14 February, a golf club"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "REGRETS-02 · Row 02 Member",
              "text": "The Great Alfonso (D. Treadgold)"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "REGRETS-02 · Row 02 What happened",
              "text": "Counted five, and lifted the hat. The dove had been standing on top of it since four, with the ring on."
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "REGRETS-02 · Row 02 Followed the page",
              "text": "To the letter."
            },
            {
              "pinId": "d02-w02-c5",
              "contextLabel": "REGRETS-02 · Row 02 Put down to",
              "text": "Nerves. Hers"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "REGRETS-02 · Row 03 When and where",
              "text": "Saturday 14 February, an oyster bar"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "REGRETS-02 · Row 03 Member",
              "text": "Madame Fontaine (I. Scholey)"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "REGRETS-02 · Row 03 What happened",
              "text": "Borrowed a ring from the second row. Its owner could see straight up my sleeve, and she told the others what was in it."
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "REGRETS-02 · Row 03 Followed the page",
              "text": "To the letter."
            },
            {
              "pinId": "d02-w03-c5",
              "contextLabel": "REGRETS-02 · Row 03 Put down to",
              "text": "Oysters"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "REGRETS-02 · Row 04 When and where",
              "text": "Saturday 14 February, a Masonic hall"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "REGRETS-02 · Row 04 Member",
              "text": "Uncanny Cyril (C. Boothroyd)"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "REGRETS-02 · Row 04 What happened",
              "text": "Tapped the egg three times. It broke at the third, all over a gentleman’s wedding ring."
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "REGRETS-02 · Row 04 Followed the page",
              "text": "To the letter. I read it twice in the car."
            },
            {
              "pinId": "d02-w04-c5",
              "contextLabel": "REGRETS-02 · Row 04 Put down to",
              "text": "The egg"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "REGRETS-02 · Row 05 When and where",
              "text": "Saturday 14 February, a hotel"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "REGRETS-02 · Row 05 Member",
              "text": "Mysterious Maureen (M. Duffield)"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "REGRETS-02 · Row 05 What happened",
              "text": "Dove came out beautifully. Took one pace to the right, to show her off, and went over the table. Wrist."
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "REGRETS-02 · Row 05 Followed the page",
              "text": "To the letter."
            },
            {
              "pinId": "d02-w05-c5",
              "contextLabel": "REGRETS-02 · Row 05 Put down to",
              "text": "New shoes"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d02-w06-c1",
              "contextLabel": "REGRETS-02 · Row 06 When and where",
              "text": "Saturday 14 February, the Grand"
            },
            {
              "pinId": "d02-w06-c2",
              "contextLabel": "REGRETS-02 · Row 06 Member",
              "text": "Rex Sorley"
            },
            {
              "pinId": "d02-w06-c3",
              "contextLabel": "REGRETS-02 · Row 06 What happened",
              "text": "Nothing. Bowed twice, which I do not do as a rule, and they stood up. I enter this only so that it is known."
            },
            {
              "pinId": "d02-w06-c4",
              "contextLabel": "REGRETS-02 · Row 06 Followed the page",
              "text": "To the letter."
            },
            {
              "pinId": "d02-w06-c5",
              "contextLabel": "REGRETS-02 · Row 06 Put down to",
              "text": "Talent"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d02-w07-c1",
              "contextLabel": "REGRETS-02 · Row 07 When and where",
              "text": "Sunday 15 February, the clubroom"
            },
            {
              "pinId": "d02-w07-c2",
              "contextLabel": "REGRETS-02 · Row 07 Member",
              "text": "Rex Sorley"
            },
            {
              "pinId": "d02-w07-c3",
              "contextLabel": "REGRETS-02 · Row 07 What happened",
              "text": "The Tablecloth. Eleven plates. He had not dropped one since 1994. Entered by the cleaner, who counts as an audience."
            },
            {
              "pinId": "d02-w07-c4",
              "contextLabel": "REGRETS-02 · Row 07 Followed the page",
              "text": "He says so."
            },
            {
              "pinId": "d02-w07-c5",
              "contextLabel": "REGRETS-02 · Row 07 Put down to",
              "text": "He would rather not say"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-03",
      "code": "PAGE-03",
      "title": "Method 88, The Obliging Egg",
      "subtitle": "The Great Alfonso’s page, which he had not eaten",
      "categoryLabel": "BORROWED PAGE",
      "date": "9 February 2032",
      "author": "Undercrust, for D. Treadgold",
      "docControl": {
        "versionPin": {
          "pinId": "d03-dc1",
          "contextLabel": "PAGE-03 · Version",
          "text": "Made on Monday 9 February 2032 at 10:14"
        },
        "ownerPin": {
          "pinId": "d03-dc2",
          "contextLabel": "PAGE-03 · Owner",
          "text": "Mr D. Treadgold, and nobody else"
        },
        "reviewCyclePin": {
          "pinId": "d03-dc3",
          "contextLabel": "PAGE-03 · Review",
          "text": "Eat by Saturday 14 February"
        },
        "classificationPin": {
          "pinId": "d03-dc4",
          "contextLabel": "PAGE-03 · Classification",
          "text": "Secret. May contain rice"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "You will need",
          "clauses": [
            {
              "pinId": "d03-n01",
              "contextLabel": "PAGE-03 · You Will Need 1",
              "text": "One hat. One egg. One wand. One small table."
            },
            {
              "pinId": "d03-n02",
              "contextLabel": "PAGE-03 · You Will Need 2",
              "text": "One dove, who has been taught."
            }
          ]
        },
        {
          "number": "2",
          "heading": "What to do",
          "clauses": [
            {
              "pinId": "d03-s01",
              "contextLabel": "PAGE-03 · Step 1",
              "text": "Step 1. Show them the hat. Say that it is empty."
            },
            {
              "pinId": "d03-s02",
              "contextLabel": "PAGE-03 · Step 2",
              "text": "Step 2. Borrow a wedding ring from the third row."
            },
            {
              "pinId": "d03-s03",
              "contextLabel": "PAGE-03 · Step 3",
              "text": "Step 3. Tap the egg twice with the wand."
            },
            {
              "pinId": "d03-s04",
              "contextLabel": "PAGE-03 · Step 4",
              "text": "Step 4. Set the hat over the egg. Count five, out loud, and lift it."
            },
            {
              "pinId": "d03-s05",
              "contextLabel": "PAGE-03 · Step 5",
              "text": "Step 5. Take one pace to the left."
            },
            {
              "pinId": "d03-s06",
              "contextLabel": "PAGE-03 · Step 6",
              "text": "Step 6. Bow once. Give back the ring."
            }
          ]
        },
        {
          "number": "3",
          "heading": "When you know it",
          "clauses": [
            {
              "pinId": "d03-n03",
              "contextLabel": "PAGE-03 · When You Know It 1",
              "text": "The reasons are on the card, and are not lent. If you find that you need one, ask yourself who wants to know."
            },
            {
              "pinId": "d03-n04",
              "contextLabel": "PAGE-03 · When You Know It 2",
              "text": "Eat this page."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "MINUTES-04",
      "title": "An Extraordinary Meeting",
      "subtitle": "About Saturday, as far as it could be discussed",
      "categoryLabel": "MINUTES",
      "date": "16 February 2032",
      "author": "Hilda Arkle",
      "meetingLocation": "The clubroom, over the carpet shop",
      "attendeesPin": {
        "pinId": "d04-who",
        "contextLabel": "MINUTES-04 · Present",
        "text": "Mr Boothroyd, Miss Duffield (in a sling), Mr Pottle, Mrs Scholey, Mr Sorley, Mr Treadgold. The President, who is ninety-one, was in the chair, and was woken for the votes. Little Arthur was in his case. Miss Arkle, who is not a conjuror, took the minutes."
      },
      "agendaItems": [
        {
          "heading": "1. Saturday",
          "entries": [
            {
              "pinId": "d04-n1-1",
              "contextLabel": "MINUTES-04 · Saturday, Line 1",
              "text": "All five had learned The Obliging Egg from the page. Four had then eaten the page. Mr Treadgold had not, because there had been a buffet. Miss Arkle has it in an envelope."
            },
            {
              "pinId": "d04-n1-2",
              "contextLabel": "MINUTES-04 · Saturday, Line 2",
              "text": "Mr Boothroyd asked if anybody else’s had said, and was fined a pound under Rule 1 before he could finish. No member may tell another what is on his page."
            },
            {
              "pinId": "d04-n1-3",
              "contextLabel": "MINUTES-04 · Saturday, Line 3",
              "text": "Miss Duffield asked if she could point. She could not."
            }
          ]
        },
        {
          "heading": "2. The doves",
          "entries": [
            {
              "pinId": "d04-n2-1",
              "contextLabel": "MINUTES-04 · The Doves, Line 1",
              "text": "Mrs Scholey has rung the lady at Thirsk who teaches them. Nothing has been changed. Every dove comes out on four, and has done since 1911. The lady did once try one on six. It is as far as they go."
            }
          ]
        },
        {
          "heading": "3. Mr Sorley",
          "entries": [
            {
              "pinId": "d04-n3-1",
              "contextLabel": "MINUTES-04 · Mr Sorley, Line 1",
              "text": "Mr Sorley said that his own had gone very well. He was asked when he had learned it. He said on Thursday, by himself, after the bar had shut."
            },
            {
              "pinId": "d04-n3-2",
              "contextLabel": "MINUTES-04 · Mr Sorley, Line 2",
              "text": "Mr Boothroyd asked what a man finds to read in here at midnight. Mr Sorley went red. Mr Boothroyd asked whether a member could get at a card that the others all learn from. Nobody looked at Mr Sorley."
            },
            {
              "pinId": "d04-n3-3",
              "contextLabel": "MINUTES-04 · Mr Sorley, Line 3",
              "text": "The vote for President is on Tuesday the 24th. There is one candidate, and there are some doubts."
            }
          ]
        },
        {
          "heading": "4. Saturday next",
          "entries": [
            {
              "pinId": "d04-n4-1",
              "contextLabel": "MINUTES-04 · Saturday Next, Line 1",
              "text": "The Great Alfonso offered to saw Miss Arkle in half on the 21st, as planned, so that people might have confidence in us again. Carried, with nobody against. Miss Arkle would like it minuted that she was writing at the time."
            }
          ]
        },
        {
          "heading": "5. Any other business",
          "entries": [
            {
              "pinId": "d04-n5-1",
              "contextLabel": "MINUTES-04 · Any Other Business, Line 1",
              "text": "The carpet shop has written again about the feathers. The letter was read out. Nobody in the room could think what it meant. Mr Treadgold’s sleeve was asked to be quiet."
            },
            {
              "pinId": "d04-n5-2",
              "contextLabel": "MINUTES-04 · Any Other Business, Line 2",
              "text": "Little Arthur wished to say that the chairs are hard, that the peanuts are old, and that he has been a member for longer than some. Mr Pottle said that he was sorry, and that he had no idea where he gets it. Little Arthur was put back in his case, and could be heard for some time."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-a1",
          "contextLabel": "MINUTES-04 · To Do 1",
          "text": "Mr Treadgold: borrow Method 209, The Lady in Halves, and learn it by Saturday."
        },
        {
          "pinId": "d04-a2",
          "contextLabel": "MINUTES-04 · To Do 2",
          "text": "Miss Arkle: write to PaperMint before that."
        },
        {
          "pinId": "d04-a3",
          "contextLabel": "MINUTES-04 · To Do 3",
          "text": "Somebody: plates."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-05",
      "code": "PAGES-05",
      "title": "What Undercrust Did",
      "subtitle": "For the Left Sleeve, 9 to 20 February",
      "categoryLabel": "SYSTEM LOG",
      "date": "20 February 2032",
      "author": "Crimpstow Ltd",
      "systemName": "Undercrust",
      "sourceHeading": "Mark",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "PAGES-05 · What This Covers",
        "text": "Every page that was made for the Left Sleeve from Monday 9 February to this morning, and anything that was done to a card. “Mark” is how we know a page again. A member keeps his mark for as long as he goes on borrowing that method."
      },
      "entries": [
        {
          "pinId": "d05-e01",
          "contextLabel": "PAGES-05 · Row 01",
          "timestamp": "Mon 9 Feb, 10:14",
          "actor": "D. Treadgold",
          "sourceIp": "88-4-5",
          "action": "PAGE",
          "target": "88 The Obliging Egg",
          "outcome": "MADE",
          "detail": "For a golf club."
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "PAGES-05 · Row 02",
          "timestamp": "Mon 9 Feb, 19:30",
          "actor": "I. Scholey",
          "sourceIp": "88-2-2",
          "action": "PAGE",
          "target": "88 The Obliging Egg",
          "outcome": "MADE",
          "detail": "For an oyster bar."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "PAGES-05 · Row 03",
          "timestamp": "Tue 10 Feb, 12:05",
          "actor": "C. Boothroyd",
          "sourceIp": "88-3-3",
          "action": "PAGE",
          "target": "88 The Obliging Egg",
          "outcome": "MADE",
          "detail": "Made again at 12:09. He had sat on it."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "PAGES-05 · Row 04",
          "timestamp": "Tue 10 Feb, 23:52",
          "actor": "R. Sorley",
          "sourceIp": "4-2-U",
          "action": "PAGE",
          "target": "4 The Tablecloth",
          "outcome": "MADE",
          "detail": "His eighteenth since 7 January."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "PAGES-05 · Row 05",
          "timestamp": "Wed 11 Feb, 14:40",
          "actor": "M. Duffield",
          "sourceIp": "88-5-R",
          "action": "PAGE",
          "target": "88 The Obliging Egg",
          "outcome": "MADE",
          "detail": "For a hotel."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "PAGES-05 · Row 06",
          "timestamp": "Wed 11 Feb, 22:17",
          "actor": "No. 32",
          "sourceIp": "None",
          "action": "PAGE",
          "target": "209 The Lady in Halves",
          "outcome": "REFUSED",
          "detail": "May not borrow. He asked three times, and said please."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "PAGES-05 · Row 07",
          "timestamp": "Thu 12 Feb, 23:52",
          "actor": "R. Sorley",
          "sourceIp": "88-6-2",
          "action": "PAGE",
          "target": "88 The Obliging Egg",
          "outcome": "MADE",
          "detail": "For the Grand."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "PAGES-05 · Row 08",
          "timestamp": "Sun 15 Feb, 23:52",
          "actor": "R. Sorley",
          "sourceIp": "4-2-U",
          "action": "PAGE",
          "target": "4 The Tablecloth",
          "outcome": "MADE",
          "detail": "His nineteenth."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "PAGES-05 · Row 09",
          "timestamp": "Mon 16 Feb, 16:20",
          "actor": "O. Lathbury",
          "sourceIp": "None",
          "action": "CHECK",
          "target": "Card 88",
          "outcome": "UNCHANGED",
          "detail": "The same as on the day that we scanned it, 5 January. It has never been opened for writing."
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "PAGES-05 · Row 10",
          "timestamp": "Fri 20 Feb, 08:47",
          "actor": "D. Treadgold",
          "sourceIp": "209-7-2",
          "action": "PAGE",
          "target": "209 The Lady in Halves",
          "outcome": "MADE",
          "detail": "For tomorrow night."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-06",
      "code": "CARD-06",
      "title": "Card 88",
      "subtitle": "The Obliging Egg, in the founder’s own hand",
      "categoryLabel": "FOUNDER’S CARD",
      "date": "3 March 1911",
      "author": "Obadiah Thripp",
      "headerNotePin": {
        "pinId": "d06-head",
        "contextLabel": "CARD-06 · Heading",
        "text": "Obadiah Thripp, known as the Astonishing Thripp, 3 March 1911. The steps are in black. The margin is in violet, and he has pressed quite hard."
      },
      "columns": [
        "Step",
        "What to do",
        "In the margin"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d06-w01-c1",
              "contextLabel": "CARD-06 · Row 01 Step",
              "text": "1"
            },
            {
              "pinId": "d06-w01-c2",
              "contextLabel": "CARD-06 · Row 01 What to do",
              "text": "Show them the hat. Say that it is empty."
            },
            {
              "pinId": "d06-w01-c3",
              "contextLabel": "CARD-06 · Row 01 In the margin",
              "text": "It is. Enjoy that. It is the last true thing you will say."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d06-w02-c1",
              "contextLabel": "CARD-06 · Row 02 Step",
              "text": "2"
            },
            {
              "pinId": "d06-w02-c2",
              "contextLabel": "CARD-06 · Row 02 What to do",
              "text": "Borrow a wedding ring from the third row."
            },
            {
              "pinId": "d06-w02-c3",
              "contextLabel": "CARD-06 · Row 02 In the margin",
              "text": "The second row can see up the sleeve."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d06-w03-c1",
              "contextLabel": "CARD-06 · Row 03 Step",
              "text": "3"
            },
            {
              "pinId": "d06-w03-c2",
              "contextLabel": "CARD-06 · Row 03 What to do",
              "text": "Tap the egg twice with the wand."
            },
            {
              "pinId": "d06-w03-c3",
              "contextLabel": "CARD-06 · Row 03 In the margin",
              "text": "It is an egg. It will stand two."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d06-w04-c1",
              "contextLabel": "CARD-06 · Row 04 Step",
              "text": "4"
            },
            {
              "pinId": "d06-w04-c2",
              "contextLabel": "CARD-06 · Row 04 What to do",
              "text": "Set the hat over the egg. Count four, out loud, and lift it."
            },
            {
              "pinId": "d06-w04-c3",
              "contextLabel": "CARD-06 · Row 04 In the margin",
              "text": "She comes out on four. I have spoken to her about it, and she will not be moved."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d06-w05-c1",
              "contextLabel": "CARD-06 · Row 05 Step",
              "text": "5"
            },
            {
              "pinId": "d06-w05-c2",
              "contextLabel": "CARD-06 · Row 05 What to do",
              "text": "Take one pace to the left."
            },
            {
              "pinId": "d06-w05-c3",
              "contextLabel": "CARD-06 · Row 05 In the margin",
              "text": "The table is on the right. See Doncaster, 1909."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d06-w06-c1",
              "contextLabel": "CARD-06 · Row 06 Step",
              "text": "6"
            },
            {
              "pinId": "d06-w06-c2",
              "contextLabel": "CARD-06 · Row 06 What to do",
              "text": "Bow once. Give back the ring."
            },
            {
              "pinId": "d06-w06-c3",
              "contextLabel": "CARD-06 · Row 06 In the margin",
              "text": "Twice is begging."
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
      "title": "What Undercrust did",
      "providerName": "Crimpstow Ltd",
      "description": "Its own record of the pages that it has made for members, and of anything done to a card, for the last twelve days.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "Card 88",
      "providerName": "The Left Sleeve, the safe behind the bar",
      "description": "The founder’s card for The Obliging Egg. Miss Arkle has the key. She has never looked at one, because it would not be right.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Ormond Lathbury",
      "role": "Keeper of Copies",
      "organisation": "Crimpstow Ltd",
      "location": "By telephone from Melton Mowbray",
      "look": {
        "skin": 2,
        "hair": "badger",
        "tone": "grey",
        "top": "cardigan",
        "colour": "mustard",
        "face": "long",
        "specs": "half",
        "extra": "pencil",
        "lines": true
      },
      "bio": "Read railway timetables for misprints for thirty-one years. Makes the pages at Crimpstow now, and still wakes at ten to four.",
      "openingLine": "Lathbury speaking. There were two spaces after the full stop in your letter. I have read on regardless.",
      "defaultPinReaction": "I have read that twice, and I have no corrections.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "doc-03",
          "doc-05"
        ],
        "reaction": "That came from us. The spelling is mine, and I stand by it."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How do you know whose page it is?",
          "response": "I read it. A page is like a sheep. They are all the same until you have the care of them. You will want to know what I look for, and I shall not say. You are acting for conjurors. I did not ask them about the egg.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Ormond Lathbury on Whose Page It Is"
        },
        {
          "id": "p01-q02",
          "prompt": "Has anybody been at Card 88?",
          "response": "Nobody. Miss Arkle rang on Monday, and I went and looked. Then I went home, and came back, and looked again. I once let a train leave Crewe at 25:10. It was in print for a year. One does not get over that. The card is what it was on the day we scanned it.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Ormond Lathbury on Card 88"
        },
        {
          "id": "p01-q03",
          "prompt": "Have you ever caught anybody?",
          "response": "Three times. There was a pie in Wigan that tasted very like a pie in Oakham. I had my niece ring up and admire it. They read her the whole recipe, and it said eleven peppercorns. So it was the son-in-law. He is in sausages now.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Ormond Lathbury on Being Caught"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-s04",
            "d02-w02-c1",
            "d02-w02-c2",
            "d02-w02-c3",
            "d02-w02-c4",
            "d02-w02-c5",
            "d02-w03-c1",
            "d02-w03-c2",
            "d02-w03-c3",
            "d02-w03-c4",
            "d02-w03-c5",
            "d02-w04-c1",
            "d02-w04-c2",
            "d02-w04-c3",
            "d02-w04-c4",
            "d02-w04-c5",
            "d02-w05-c1",
            "d02-w05-c2",
            "d02-w05-c3",
            "d02-w05-c4",
            "d02-w05-c5",
            "d02-w06-c1",
            "d02-w06-c2",
            "d02-w06-c3",
            "d02-w06-c4",
            "d02-w06-c5",
            "d05-e01",
            "d05-e02",
            "d05-e03",
            "d05-e05",
            "d05-e07"
          ],
          "reaction": "Yes. That is one of mine. There is one small thing of my own in every page I make, and then I would know it anywhere. A pie does not mind. Ten peppercorns or eleven, it is still a pie. Nobody told me that there was a dove in it, and that she would be counting.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Ormond Lathbury shown Saturday’s Egg",
          "early": {
            "questionId": "p01-q01",
            "reaction": "I had thirty-one years of engine drivers who said that it was the timetable. It was generally the driver. I should ask what they had all had for supper.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Ormond Lathbury first shown Saturday’s Egg"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d01-r04-q",
            "d01-r04-a",
            "d01-r04-c"
          ],
          "reaction": "Ink can be scrubbed off, and paper can be photographed. I wanted something that would still be there when a nephew had typed it out with two fingers. It took me a whole winter. I was very pleased with it.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Ormond Lathbury shown the Answer about Leaks"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d05-e04",
            "d05-e08",
            "d02-w07-c1",
            "d02-w07-c2",
            "d02-w07-c3",
            "d02-w07-c4",
            "d02-w07-c5"
          ],
          "reaction": "Mr Sorley, at eight minutes to midnight. He has had that page every other night since we began, and I took him for an enthusiast. His says to pull the cloth up. There are only three steps in it, and I had to put it somewhere.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Ormond Lathbury shown the Tablecloth"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d05-e06",
            "d01-r05-q",
            "d01-r05-a",
            "d01-r05-c",
            "d02-w01-c1",
            "d02-w01-c2",
            "d02-w01-c3",
            "d02-w01-c4",
            "d02-w01-c5"
          ],
          "reaction": "Number 32. He may not borrow, so he does not. He has written to me to complain of it. For a man who is made of pine, he is very free with a semicolon.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Ormond Lathbury shown Little Arthur"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d06-w01-c1",
            "d06-w01-c2",
            "d06-w01-c3",
            "d06-w02-c1",
            "d06-w02-c2",
            "d06-w02-c3",
            "d06-w03-c1",
            "d06-w03-c2",
            "d06-w03-c3",
            "d06-w04-c1",
            "d06-w04-c2",
            "d06-w04-c3",
            "d06-w05-c1",
            "d06-w05-c2",
            "d06-w05-c3",
            "d06-w06-c1",
            "d06-w06-c2",
            "d06-w06-c3"
          ],
          "reaction": "So that is what was in the margin. I was asked to leave it out, and I do not read what I am asked to leave out. I see that there is a table. Would you tell the lady with the wrist that I did not know about the table?",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Ormond Lathbury shown the Founder’s Card"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d01-r03-q",
            "d01-r03-a",
            "d01-r03-c"
          ],
          "reaction": "I weighed every word of that. Those are the steps, and your founder did write them. If somebody had asked me whether he would know them again, I should have had to think.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Ormond Lathbury shown the Answer about the Steps"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d05-e10"
          ],
          "reaction": "That went out at thirteen minutes to nine. The Lady in Halves, step seven. I think that I had better ring off now, and find Mr Treadgold’s number.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Ormond Lathbury shown This Morning’s Page"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a member gets the steps as the founder wrote them."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it can tell whose page has got out."
      },
      {
        "id": "c-03",
        "text": "The supplier says that nobody can write on a card that it holds."
      },
      {
        "id": "c-04",
        "text": "The supplier says that one member cannot see another’s page."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Another member altered the card, so every page that was made from it was wrong."
      },
      {
        "id": "e-02",
        "text": "The doves had got into bad habits, so a page that was right no longer worked."
      },
      {
        "id": "e-03",
        "text": "The members learned it in a hurry, so they did not do what the page said."
      },
      {
        "id": "e-04",
        "text": "The service changed a step on a member’s page, so the page did not say what the card says."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A member could do exactly as he is told, and somebody on the stage could be hurt."
      },
      {
        "id": "m-02",
        "text": "A secret could get out, and nobody could say whose page it was."
      },
      {
        "id": "m-03",
        "text": "The Society could lose a method for good, because the last copy has been eaten."
      },
      {
        "id": "m-04",
        "text": "The wrong member could be lent a page, and learn a method that he should not."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before anybody gets into a box, every page that is out is read against its card, and any that differs is made again."
    },
    {
      "id": "k-02",
      "text": "Crimpstow puts its mark only where nobody acts on it, such as the border, and we read ten new pages against their cards before we sign."
    },
    {
      "id": "k-03",
      "text": "Crimpstow takes more care that its pages are right."
    },
    {
      "id": "k-04",
      "text": "No page is made with a step that differs from its card unless Miss Arkle has agreed to it in writing, and we try this with one card before we sign."
    },
    {
      "id": "k-05",
      "text": "Nobody borrows a page after ten at night, starting tonight."
    },
    {
      "id": "k-06",
      "text": "The cards are locked, so that no member can alter one, and Crimpstow shows us this before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
