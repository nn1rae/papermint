import type { CaseDefinition } from '../src/engine/types';

export const SHORT_32: CaseDefinition = {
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
  "id": "dunnockby-passingtrade-2033",
  "title": "We Came Here to Be Insulted",
  "clientOrganisation": "Miss Scathlock’s Tea Rooms",
  "clientSector": "Cream teas and insults, since 1923",
  "supplierName": "Dunnockby Ltd",
  "proposedService": "Passing Trade, which sends in a customer who is not really a customer, and gives you marks",
  "dataHeldSummary": "What five members of staff said to a stranger, once a month, word for word",
  "contractValueSummary": "£1,140 a year",
  "decisionDeadlineSummary": "Friday 1 July 2033, 17:00",
  "briefLeadText": "People come here to be insulted. My great-aunt told a duke that he had had enough cake, in 1923, and there has been a queue ever since. In January I took Passing Trade on trial. Once a month it sends a stranger in for tea, and gives us marks out of 100 for rudeness. In January we had 52. In June we had 100. I ought to be delighted. But since March I have had nineteen letters to say that my staff are perfectly lovely. Two people were given a cushion. On Monday there is a coach coming from Dundee, and they have been saving up. You look like somebody who reads the small print, and I do not mean that kindly. May I sign?",
  "managerName": "Griselda Scathlock",
  "managerRole": "Owner, and great-niece",
  "places": [
    {
      "id": "place-01",
      "name": "Miss Scathlock’s",
      "kindLabel": "TEA ROOMS · NINE TABLES",
      "city": "Little Umbrage",
      "summary": "Nine tables, a hatch and a very low beam. Since the spring, somebody has tied a cushion to the beam.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Dunnockby",
      "kindLabel": "SUPPLIER · PEOPLE YOU WOULD NOT NOTICE",
      "city": "Crewe",
      "summary": "A brown door between a bank and a shoe shop. You have walked past it.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "About Passing Trade",
      "subtitle": "Asked by Miss Scathlock’s, answered by Dunnockby",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "6 December 2032",
      "author": "Cuthbert Dunnockby",
      "respondentOrg": "Dunnockby Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SHEET-01 · Signed",
        "text": "Cuthbert Dunnockby, Dunnockby Ltd, Monday 6 December 2032. We do banks, garden centres and one crematorium. They all want to know if their staff are polite. I read your letter twice."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The visit",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "SHEET-01 · Q1 Question",
            "text": "What do we get?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "SHEET-01 · Q1 Answer",
            "text": "A visit a month"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "SHEET-01 · Q1 Comment",
            "text": "Somebody comes in, sits down, has tea and pays for it. Then they go and write down what was said to them, while it still hurts. You have the marks on the first of the month."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "The guest",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "SHEET-01 · Q2 Question",
            "text": "Can our staff tell which one is yours?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "SHEET-01 · Q2 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "SHEET-01 · Q2 Comment",
            "text": "Nobody can tell our guests from anybody else. There are four for your part of the country, and they come in no particular order. One of them is my wife. I have walked straight past her in Crewe."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "The day",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "SHEET-01 · Q3 Question",
            "text": "Will you tell us when?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "SHEET-01 · Q3 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "SHEET-01 · Q3 Comment",
            "text": "We tell nobody, and that includes you. You have telephoned three times to ask, and were extremely rude about it. We gave you 88."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Fairness",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "SHEET-01 · Q4 Question",
            "text": "How can we set one month beside the next?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "SHEET-01 · Q4 Answer",
            "text": "We are very dull about it"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "SHEET-01 · Q4 Comment",
            "text": "Whatever can be kept the same, we keep the same. Then, if the marks change, it is you."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "The marks",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "SHEET-01 · Q5 Question",
            "text": "How are the marks worked out?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "SHEET-01 · Q5 Answer",
            "text": "There is a form"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "SHEET-01 · Q5 Comment",
            "text": "It was made for politeness, so we have turned it upside down. “Did they smile?” now loses you points. We had to ask the bank to wait while we did it."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Proof",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "SHEET-01 · Q6 Question",
            "text": "How shall we know that they came?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "SHEET-01 · Q6 Answer",
            "text": "They pay for their tea"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "SHEET-01 · Q6 Comment",
            "text": "Look in your till. It cannot tell you that they enjoyed it."
          }
        },
        {
          "rowId": "row-07",
          "refCode": "Q7",
          "domain": "The letters",
          "questionPin": {
            "pinId": "d01-r07-q",
            "contextLabel": "SHEET-01 · Q7 Question",
            "text": "Do we still have to read our letters?"
          },
          "answerPin": {
            "pinId": "d01-r07-a",
            "contextLabel": "SHEET-01 · Q7 Answer",
            "text": "Most people stop"
          },
          "commentaryPin": {
            "pinId": "d01-r07-c",
            "contextLabel": "SHEET-01 · Q7 Comment",
            "text": "People write when they are cross. We write every month. Most of our customers keep the marks and give up the letters, and they tell us that it is very restful."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "BOOK-02",
      "title": "The Complaints Book",
      "subtitle": "Seven of them, since March. It hangs by the door, on a string",
      "categoryLabel": "COMPLAINTS BOOK",
      "date": "16 June 2033",
      "author": "The customers",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "BOOK-02 · Heading",
        "text": "If you have been disappointed, say how. Nobody will be sorry. G. Scathlock."
      },
      "columns": [
        "When",
        "Who",
        "What was wrong",
        "What you want"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "BOOK-02 · Row 01 When",
              "text": "Saturday 19 March, 14:00"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "BOOK-02 · Row 01 Who",
              "text": "Mr and Mrs Henderson, Leicester"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "BOOK-02 · Row 01 What was wrong",
              "text": "We came ninety miles to be insulted. A lady said that we must be worn out, and found us a cushion."
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "BOOK-02 · Row 01 What you want",
              "text": "Our petrol."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "BOOK-02 · Row 02 When",
              "text": "Tuesday 5 April, 12:10"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "BOOK-02 · Row 02 Who",
              "text": "P. Loake, Walsall"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "BOOK-02 · Row 02 What was wrong",
              "text": "I was told to expect abuse. I was asked about my knee."
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "BOOK-02 · Row 02 What you want",
              "text": "An apology, or the abuse."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "BOOK-02 · Row 03 When",
              "text": "Saturday 23 April, 15:30"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "BOOK-02 · Row 03 Who",
              "text": "A hen party, eleven of us"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "BOOK-02 · Row 03 What was wrong",
              "text": "We had booked the Full Insult. The young one looked at the bride and burst into tears."
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "BOOK-02 · Row 03 What you want",
              "text": "Our deposit. The bride is fine."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "BOOK-02 · Row 04 When",
              "text": "Tuesday 10 May, 16:20"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "BOOK-02 · Row 04 Who",
              "text": "Would rather not say"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "BOOK-02 · Row 04 What was wrong",
              "text": "I asked the older one if that was the best that she could do. She said that she was sorry, and it had been a long week. We talked about her hip."
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "BOOK-02 · Row 04 What you want",
              "text": "I hope that it is better soon."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "BOOK-02 · Row 05 When",
              "text": "Friday 13 May, 11:45"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "BOOK-02 · Row 05 Who",
              "text": "Mrs Tunnicliffe, Leek"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "BOOK-02 · Row 05 What was wrong",
              "text": "My husband has looked forward to this since his operation. Nobody said one word about his ears."
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "BOOK-02 · Row 05 What you want",
              "text": "Something in writing, about his ears."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d02-w06-c1",
              "contextLabel": "BOOK-02 · Row 06 When",
              "text": "Thursday 2 June, 12:50"
            },
            {
              "pinId": "d02-w06-c2",
              "contextLabel": "BOOK-02 · Row 06 Who",
              "text": "The Nantwich Ramblers, all fourteen"
            },
            {
              "pinId": "d02-w06-c3",
              "contextLabel": "BOOK-02 · Row 06 What was wrong",
              "text": "We were told that we were no trouble. We are a great deal of trouble. Ask anywhere."
            },
            {
              "pinId": "d02-w06-c4",
              "contextLabel": "BOOK-02 · Row 06 What you want",
              "text": "To be taken seriously."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d02-w07-c1",
              "contextLabel": "BOOK-02 · Row 07 When",
              "text": "Thursday 16 June, 11:40"
            },
            {
              "pinId": "d02-w07-c2",
              "contextLabel": "BOOK-02 · Row 07 Who",
              "text": "W. Purvis, Little Umbrage"
            },
            {
              "pinId": "d02-w07-c3",
              "contextLabel": "BOOK-02 · Row 07 What was wrong",
              "text": "Nothing. I have come every Thursday since I got my new teeth, and I have not had one civil word. Last week they sent out the washer-up, and she was the best of them."
            },
            {
              "pinId": "d02-w07-c4",
              "contextLabel": "BOOK-02 · Row 07 What you want",
              "text": "The same again."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "MARKS-03",
      "title": "Your Marks for Rudeness",
      "subtitle": "Six visits, January to June",
      "categoryLabel": "MARK SHEET",
      "date": "1 July 2033",
      "author": "Dunnockby Ltd",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "MARKS-03 · Heading",
        "text": "Out of 100. May does not count, because our guest could not keep to the card. Otherwise you have got better every month, and we have never seen anything like it. C. Dunnockby."
      },
      "columns": [
        "When",
        "Guest",
        "What was said to our guest",
        "Marks"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "MARKS-03 · Row 01 When",
              "text": "Wednesday 19 January, 14:05"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "MARKS-03 · Row 01 Guest",
              "text": "No. 1"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "MARKS-03 · Row 01 What was said to our guest",
              "text": "“The menu is on the wall. The door is next to it.” Then she smiled."
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "MARKS-03 · Row 01 Marks",
              "text": "52"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "MARKS-03 · Row 02 When",
              "text": "Tuesday 15 February, 11:20"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "MARKS-03 · Row 02 Guest",
              "text": "No. 4"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "MARKS-03 · Row 02 What was said to our guest",
              "text": "“Some of us have homes to go to.” Then she asked if she had far to go."
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "MARKS-03 · Row 02 Marks",
              "text": "61"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "MARKS-03 · Row 03 When",
              "text": "Saturday 12 March, 15:05"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "MARKS-03 · Row 03 Guest",
              "text": "No. 3"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "MARKS-03 · Row 03 What was said to our guest",
              "text": "“I have seen more life in a wet bus shelter.” Three of them took it in turns."
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "MARKS-03 · Row 03 Marks",
              "text": "96"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "MARKS-03 · Row 04 When",
              "text": "Friday 8 April, 14:40"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "MARKS-03 · Row 04 Guest",
              "text": "No. 2"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "MARKS-03 · Row 04 What was said to our guest",
              "text": "“Is that your coat, or are you minding it for somebody?” Four of them, without a pause."
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "MARKS-03 · Row 04 Marks",
              "text": "98"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "MARKS-03 · Row 05 When",
              "text": "Saturday 14 May, 15:15"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "MARKS-03 · Row 05 Guest",
              "text": "No. 3"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "MARKS-03 · Row 05 What was said to our guest",
              "text": "“You look perished, my love.” Lent her a cardigan."
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "MARKS-03 · Row 05 Marks",
              "text": "31"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "MARKS-03 · Row 06 When",
              "text": "Wednesday 15 June, 12:30"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "MARKS-03 · Row 06 Guest",
              "text": "No. 1"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "MARKS-03 · Row 06 What was said to our guest",
              "text": "“I have seen more life in a wet bus shelter.” All five of them, in order of height."
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "MARKS-03 · Row 06 Marks",
              "text": "100"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "HATCH-04",
      "title": "The Hatch Book",
      "subtitle": "Kept on a nail, between the fire drill and the old lady’s list",
      "categoryLabel": "DAY BOOK",
      "date": "30 June 2033",
      "author": "Sylvia Stobbs",
      "meetingLocation": "The hatch",
      "attendeesPin": {
        "pinId": "d04-who",
        "contextLabel": "HATCH-04 · Kept by",
        "text": "Sylvia Stobbs, Head Waitress. I put down what has run out, and who has."
      },
      "agendaItems": [
        {
          "heading": "Wednesday 19 January",
          "entries": [
            {
              "pinId": "d04-n1-1",
              "contextLabel": "HATCH-04 · Wednesday 19 January",
              "text": "A big man at table four did not know his own mind. Renie told him so. He thanked her."
            }
          ]
        },
        {
          "heading": "Tuesday 15 February",
          "entries": [
            {
              "pinId": "d04-n2-1",
              "contextLabel": "HATCH-04 · Tuesday 15 February",
              "text": "One in the window who did not know her own mind. Told her so, and then felt dreadful. Have had a thought. Told the others over the washing-up."
            }
          ]
        },
        {
          "heading": "Tuesday 1 March",
          "entries": [
            {
              "pinId": "d04-n3-1",
              "contextLabel": "HATCH-04 · Tuesday 1 March",
              "text": "The marks came. Sixty-one. Miss Scathlock says that it is twenty pounds each, every time we get over ninety. Cook needs a strimmer."
            }
          ]
        },
        {
          "heading": "Saturday 12 March",
          "entries": [
            {
              "pinId": "d04-n4-1",
              "contextLabel": "HATCH-04 · Saturday 12 March",
              "text": "T.N.T. at table six. Everybody out. Renie did number 14, off the old lady’s list by the hatch. I did the hair. Cook only had to stand there."
            }
          ]
        },
        {
          "heading": "Thursday 17 March",
          "entries": [
            {
              "pinId": "d04-n5-1",
              "contextLabel": "HATCH-04 · Thursday 17 March",
              "text": "T.N.T. in the corner. Everybody out. It was only Mr Purvis, who has his new teeth. We had started, so we finished. He left a tip."
            }
          ]
        },
        {
          "heading": "Monday 28 March",
          "entries": [
            {
              "pinId": "d04-n6-1",
              "contextLabel": "HATCH-04 · Monday 28 March",
              "text": "A man asked for the wifi. Miss Scathlock came down herself, and told him that it was for people with friends. He laughed so much that we had to find him a chair. She makes it look easy."
            }
          ]
        },
        {
          "heading": "Friday 8 April",
          "entries": [
            {
              "pinId": "d04-n7-1",
              "contextLabel": "HATCH-04 · Friday 8 April",
              "text": "T.N.T. at table two, a lad with a rucksack this time. Everybody out. Had to sit down afterwards. I could not do that all day, not with my hip."
            }
          ]
        },
        {
          "heading": "Friday 22 April",
          "entries": [
            {
              "pinId": "d04-n8-1",
              "contextLabel": "HATCH-04 · Friday 22 April",
              "text": "Read the old lady’s list aloud after closing, for practice. Cook got as far as number 40, and had to go and ring his brother."
            }
          ]
        },
        {
          "heading": "Tuesday 3 May",
          "entries": [
            {
              "pinId": "d04-n9-1",
              "contextLabel": "HATCH-04 · Tuesday 3 May",
              "text": "Bethan is to practise being rude, and was sent out to start on the postman. She has knitted him a hat."
            }
          ]
        },
        {
          "heading": "Saturday 14 May",
          "entries": [
            {
              "pinId": "d04-n10-1",
              "contextLabel": "HATCH-04 · Saturday 14 May",
              "text": "The bread van went into the ditch. No teacakes all day, and nobody out. A lovely quiet Saturday. Lent a lady my cardigan at table six. She had a nice face."
            }
          ]
        },
        {
          "heading": "Wednesday 15 June",
          "entries": [
            {
              "pinId": "d04-n11-1",
              "contextLabel": "HATCH-04 · Wednesday 15 June",
              "text": "T.N.T. at table four. Everybody out, and by height, which was Bethan’s idea. Dot left the sink for it. Number 14 again, because it is a good one."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-a1",
          "contextLabel": "HATCH-04 · To Do 1",
          "text": "Wash the cardigan. She had folded it beautifully."
        },
        {
          "pinId": "d04-a2",
          "contextLabel": "HATCH-04 · To Do 2",
          "text": "Dundee, Monday, eleven o’clock, fifty-two of them. We shall need more cushions."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-05",
      "code": "TILL-05",
      "title": "What Went Through the Till",
      "subtitle": "Ten lines, January to June",
      "categoryLabel": "TILL ROLL",
      "date": "1 July 2033",
      "author": "Miss Scathlock’s Tea Rooms",
      "systemName": "The till",
      "sourceHeading": "Table",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "TILL-05 · Heading",
        "text": "The till prints what was sold, and anything that the waitress has typed. These lines are from the days of the six visits and from four other days."
      },
      "entries": [
        {
          "pinId": "d05-e01",
          "contextLabel": "TILL-05 · Wed 19 Jan, 14:06",
          "timestamp": "Wed 19 Jan, 14:06",
          "actor": "Renie",
          "sourceIp": "Table 4",
          "action": "SOLD",
          "target": "Teacake, toasted",
          "outcome": "£3.40",
          "detail": "Not toasted, he says."
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "TILL-05 · Tue 15 Feb, 11:21",
          "timestamp": "Tue 15 Feb, 11:21",
          "actor": "Sylvia",
          "sourceIp": "Window",
          "action": "SOLD",
          "target": "Teacake, toasted",
          "outcome": "£3.40",
          "detail": "Not toasted. Another one."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "TILL-05 · Sat 12 Mar, 15:06",
          "timestamp": "Sat 12 Mar, 15:06",
          "actor": "Renie",
          "sourceIp": "Table 6",
          "action": "SOLD",
          "target": "Teacake, toasted",
          "outcome": "£3.40",
          "detail": "Not toasted."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "TILL-05 · Thu 17 Mar, 11:02",
          "timestamp": "Thu 17 Mar, 11:02",
          "actor": "Renie",
          "sourceIp": "Corner",
          "action": "SOLD",
          "target": "Teacake, toasted",
          "outcome": "£3.40",
          "detail": "Not toasted. Teeth."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "TILL-05 · Sat 19 Mar, 13:22",
          "timestamp": "Sat 19 Mar, 13:22",
          "actor": "Sylvia",
          "sourceIp": "Table 5",
          "action": "SOLD",
          "target": "Cream tea, two",
          "outcome": "£13.00",
          "detail": "And a cushion. No charge."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "TILL-05 · Fri 8 Apr, 14:41",
          "timestamp": "Fri 8 Apr, 14:41",
          "actor": "Bethan",
          "sourceIp": "Table 2",
          "action": "SOLD",
          "target": "Teacake, toasted",
          "outcome": "£3.40",
          "detail": "Not toasted."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "TILL-05 · Sat 14 May, 15:17",
          "timestamp": "Sat 14 May, 15:17",
          "actor": "Sylvia",
          "sourceIp": "Table 6",
          "action": "SOLD",
          "target": "Scone",
          "outcome": "£3.20",
          "detail": "No teacakes. She was very nice about it."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "TILL-05 · Thu 2 Jun, 12:15",
          "timestamp": "Thu 2 Jun, 12:15",
          "actor": "Sylvia",
          "sourceIp": "Tables 1 to 3",
          "action": "GIVEN",
          "target": "Pot of tea, fourteen",
          "outcome": "£0.00",
          "detail": "Second pots. They were no trouble."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "TILL-05 · Wed 15 Jun, 12:31",
          "timestamp": "Wed 15 Jun, 12:31",
          "actor": "Bethan",
          "sourceIp": "Table 4",
          "action": "SOLD",
          "target": "Teacake, toasted",
          "outcome": "£3.40",
          "detail": "Not toasted."
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "TILL-05 · Thu 16 Jun, 11:01",
          "timestamp": "Thu 16 Jun, 11:01",
          "actor": "Renie",
          "sourceIp": "Corner",
          "action": "SOLD",
          "target": "Teacake, toasted",
          "outcome": "£3.40",
          "detail": "Not toasted. Usual."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "CARD-06",
      "title": "The Guest’s Card",
      "subtitle": "To be learned, and left at home",
      "categoryLabel": "INSTRUCTIONS",
      "date": "4 January 2033",
      "author": "Cuthbert Dunnockby",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "CARD-06 · Version",
          "text": "The sixth. It is the size of a bus ticket."
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "CARD-06 · Owner",
          "text": "Cuthbert Dunnockby"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "CARD-06 · Looked at again",
          "text": "When a guest is recognised. It has not come up."
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "CARD-06 · Who may see it",
          "text": "Our guests, and any customer who asks"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Before you go in",
          "clauses": [
            {
              "pinId": "d06-s11",
              "contextLabel": "CARD-06 · Rule 1.1",
              "text": "1.1 Wear a beige coat, or something like it. Wear nothing that anybody could describe to a policeman."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "CARD-06 · Rule 1.2",
              "text": "1.2 If anybody asks who you are, you are waiting for your sister. She is never on time."
            },
            {
              "pinId": "d06-s13",
              "contextLabel": "CARD-06 · Rule 1.3",
              "text": "1.3 Tell nobody which day it is. If the customer rings up to ask, say no. If she shouts, make a note of it."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "At the table",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "CARD-06 · Rule 2.1",
              "text": "2.1 Sit where you are put."
            },
            {
              "pinId": "d06-s22",
              "contextLabel": "CARD-06 · Rule 2.2",
              "text": "2.2 Ask for a toasted teacake, not toasted. Say it once, and pleasantly, as if it were a thing that people say."
            },
            {
              "pinId": "d06-s23",
              "contextLabel": "CARD-06 · Rule 2.3",
              "text": "2.3 All four of you ask for that teacake, at every visit, so that one month can fairly be set beside another. It was chosen to try anybody’s patience."
            },
            {
              "pinId": "d06-s24",
              "contextLabel": "CARD-06 · Rule 2.4",
              "text": "2.4 If they have none, eat what there is and tell us. That visit will not count."
            },
            {
              "pinId": "d06-s25",
              "contextLabel": "CARD-06 · Rule 2.5",
              "text": "2.5 You are there to be insulted. You are not there to win."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Marks",
          "clauses": [
            {
              "pinId": "d06-s31",
              "contextLabel": "CARD-06 · Rule 3.1",
              "text": "3.1 Forty for what was said, thirty for how soon, and thirty for how long they kept it up."
            },
            {
              "pinId": "d06-s32",
              "contextLabel": "CARD-06 · Rule 3.2",
              "text": "3.2 Take off twenty for a kindness. A cushion is a kindness."
            },
            {
              "pinId": "d06-s33",
              "contextLabel": "CARD-06 · Rule 3.3",
              "text": "3.3 Write it all down in the lane, before you have had time to forgive anybody."
            },
            {
              "pinId": "d06-s34",
              "contextLabel": "CARD-06 · Rule 3.4",
              "text": "3.4 If you find that you are looking forward to it, tell us, and we shall give you a bank."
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
      "title": "What went through the till",
      "providerName": "Miss Scathlock’s Tea Rooms",
      "description": "Ten lines. Six are from the days of the visits. The waitresses can type remarks on it, and nobody has ever stopped them.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "The guest’s card",
      "providerName": "Dunnockby Ltd",
      "description": "What its guests have to learn by heart. He says that no customer has ever asked to see it.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Lettice Peverill",
      "role": "Guest No. 3",
      "organisation": "Dunnockby Ltd",
      "location": "By telephone from Ludlow",
      "look": {
        "skin": 1,
        "hair": "bob",
        "tone": "white",
        "top": "coat",
        "colour": "cream",
        "face": "square",
        "specs": "square",
        "extra": "pearls",
        "lines": true
      },
      "bio": "Inspected schools for twenty-eight years. She has been a guest since 2029. People in tea rooms ask her if the table is free.",
      "openingLine": "Good morning. You may be as rude as you like. I have a form for it.",
      "defaultPinReaction": "I have nothing to put in the margin. You may take that as praise. Schools always did.",
      "ownWork": {
        "sourceOrPinIds": [
          "d03-w03-c1",
          "d03-w03-c2",
          "d03-w03-c3",
          "d03-w03-c4",
          "d03-w05-c1",
          "d03-w05-c2",
          "d03-w05-c3",
          "d03-w05-c4"
        ],
        "reaction": "That is mine. I wrote it in the lane, and I have not softened it since."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "You sit down. Then what?",
          "response": "I ask for a toasted teacake, not toasted. We all do, every time. I say it as if it were a thing that people say. Then I wait. In March it was about nine seconds, and they came through the door like a hockey team.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Lettice Peverill on Sitting Down"
        },
        {
          "id": "p01-q02",
          "prompt": "Could they have known your face?",
          "response": "I do not see how. I have the sort of face that goes with the wall. My own dentist has introduced himself three times. And they had every chance in May, because I had been in March, and sat at the same table. They looked at me as if I had just come in out of the rain. I had.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Lettice Peverill on Her Face"
        },
        {
          "id": "p01-q03",
          "prompt": "So what went wrong in May?",
          "response": "There were no teacakes, so I had a scone. A woman with a bad hip said that I looked perished, and put her own cardigan round me. I took off the marks for it. Then I folded the cardigan, and sat in the car for a while. I am not often asked if I am warm.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Lettice Peverill on May"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d04-n4-1",
            "d04-n5-1",
            "d04-n7-1",
            "d04-n11-1",
            "d02-w07-c1",
            "d02-w07-c2",
            "d02-w07-c3",
            "d02-w07-c4",
            "d05-e04",
            "d05-e10"
          ],
          "reaction": "Everybody out. For a teacake. Then it was never for me. Do you know, every school that I inspected had just been painted? I used to think how well they were all kept. It was eleven years before I leaned on a door.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Lettice Peverill shown the Others",
          "early": {
            "questionId": "p01-q01",
            "reaction": "I never look at another person’s notes until I have given my own. It comes of marking.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Lettice Peverill on Marking"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-w03-c1",
            "d03-w03-c2",
            "d03-w03-c3",
            "d03-w03-c4",
            "d03-w06-c1",
            "d03-w06-c2",
            "d03-w06-c3",
            "d03-w06-c4"
          ],
          "reaction": "The bus shelter. It was beautifully done. She waited a moment before the word “wet”. I hear that my colleague had it too, in June. A good sermon is preached more than once.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Lettice Peverill shown the Bus Shelter"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-w01-c1",
            "d02-w01-c2",
            "d02-w01-c3",
            "d02-w01-c4",
            "d02-w02-c1",
            "d02-w02-c2",
            "d02-w02-c3",
            "d02-w02-c4",
            "d02-w03-c1",
            "d02-w03-c2",
            "d02-w03-c3",
            "d02-w03-c4",
            "d02-w04-c1",
            "d02-w04-c2",
            "d02-w04-c3",
            "d02-w04-c4",
            "d02-w05-c1",
            "d02-w05-c2",
            "d02-w05-c3",
            "d02-w05-c4",
            "d02-w06-c1",
            "d02-w06-c2",
            "d02-w06-c3",
            "d02-w06-c4",
            "d05-e05",
            "d05-e08"
          ],
          "reaction": "A kindness is twenty marks off. And these are the people who come on the other days? I have only ever met those women in a temper, apart from the once. I took it to be their nature.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Lettice Peverill shown the Kindness"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d04-n10-1",
            "d04-a1"
          ],
          "reaction": "I remember it very well. She has put down that I had a nice face? Might I have a copy of that page? It is not for the file.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Lettice Peverill shown the Cardigan"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d01-r02-q",
            "d01-r02-a",
            "d01-r02-c"
          ],
          "reaction": "That is quite true. Nobody ever has. I used to mind.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Lettice Peverill shown the Promise"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d01-r03-q",
            "d01-r03-a",
            "d01-r03-c",
            "d06-s13"
          ],
          "reaction": "That will be Miss Scathlock. She did not get the day out of us. Mr Dunnockby played us the third call at the Christmas lunch, and one or two people asked to hear it again.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Lettice Peverill shown the Telephone Calls"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d04-n3-1"
          ],
          "reaction": "Twenty pounds each? With schools it was a half-holiday. I always hoped that it was for something they had done.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Lettice Peverill shown the Twenty Pounds"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that nobody can tell its guests from anybody else."
      },
      {
        "id": "c-02",
        "text": "The supplier says that its guests pay for their tea, so the till will show that they came."
      },
      {
        "id": "c-03",
        "text": "The supplier says that it tells nobody which day a guest will come."
      },
      {
        "id": "c-04",
        "text": "The supplier says that its guests write down what was said to them."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Somebody told the kitchen beforehand on which days a guest would come."
      },
      {
        "id": "e-02",
        "text": "The kitchen knew the guest’s face from an earlier visit, and came out on sight."
      },
      {
        "id": "e-03",
        "text": "Every guest gives the same odd order, and the kitchen saves its rudeness for whoever gives it."
      },
      {
        "id": "e-04",
        "text": "The same insult was handed in twice, because one of the visits was never made."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "The marks could stay high while everybody else is given something quite different."
      },
      {
        "id": "m-02",
        "text": "The tea rooms could go on paying for visits that did not happen."
      },
      {
        "id": "m-03",
        "text": "Somebody who works there could be dismissed for a thing that she never said."
      },
      {
        "id": "m-04",
        "text": "What a customer says over tea could be passed to a stranger."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before Monday, all the staff sign a promise to be rude to everybody."
    },
    {
      "id": "k-02",
      "text": "Dunnockby gives each guest a different order, taken from what other people have had that month, starting with the July visit."
    },
    {
      "id": "k-03",
      "text": "Dunnockby makes its visits more true to life."
    },
    {
      "id": "k-04",
      "text": "Every month the marks are read beside the letters, and if the two disagree, Miss Scathlock finds out why within a week."
    },
    {
      "id": "k-05",
      "text": "No guest wears the same hat or coat for more than one visit."
    },
    {
      "id": "k-06",
      "text": "On the July visit, somebody else sits nearby and asks for something ordinary, and we compare what was said to each of them."
    }
  ],
  "encodedSolution": "dd1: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"
};
