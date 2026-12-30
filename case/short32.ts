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
