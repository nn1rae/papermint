import type { CaseDefinition } from '../src/engine/types';

export const SHORT_13: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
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
  "id": "featherfrank-2028",
  "title": "Please Stop Replying to the Tortoise",
  "clientOrganisation": "Nettlebourne Tortoise Sanctuary",
  "clientSector": "Looking after 64 tortoises, at present asleep",
  "supplierName": "Featherfrank Ltd",
  "proposedService": "The Slow Postbag: a monthly letter to each sponsor from their tortoise",
  "dataHeldSummary": "Names, addresses and letters of 212 sponsors, and the winter weights of 64 tortoises",
  "contractValueSummary": "£2,340 a year",
  "decisionDeadlineSummary": "Friday 14 January 2028, 17:00",
  "briefLeadText": "Our tortoises spend the winter asleep in eleven second-hand fridges, and sponsors pay for the electricity. Since December, The Slow Postbag has sent each of them a letter from their tortoise, on trial. They adore it, and they write back at length. A Mr Stagg is playing chess with one. Then on 3 January it telephoned Ida, our Winter Warden, and told her to wake Agatha at once. Ida did, and Agatha was perfectly well. She is about seventy, she is in Ida’s kitchen, and she is not speaking to anybody. May I still sign?",
  "managerName": "Prudence Inchbold",
  "managerRole": "Head of the Sanctuary",
  "places": [
    {
      "id": "place-01",
      "name": "Nettlebourne",
      "kindLabel": "SANCTUARY · 64 TORTOISES",
      "city": "Nettlebourne",
      "summary": "A walled garden and a brick apple store. Eleven fridges hum in it, and it smells of apples and cardboard.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Featherfrank",
      "kindLabel": "SUPPLIER · 41 ANIMAL HOMES",
      "city": "Hay-on-Wye",
      "summary": "Two rooms over a bookshop. One of them is full of hospital romances.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "About The Slow Postbag",
      "subtitle": "Your questions, answered by Featherfrank",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "15 November 2027",
      "author": "Belinda Drabblethorpe",
      "respondentOrg": "Featherfrank Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SHEET-01 · Signed",
        "text": "Belinda Drabblethorpe, Office Manager, 15 November 2027. The Slow Postbag was made for a donkey home in 2023. It now writes for 41 homes. Yours is the first that keeps its animals in a fridge."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The letters",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "SHEET-01 · Q1 Question",
            "text": "What do the sponsors get?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "SHEET-01 · Q1 Answer",
            "text": "A letter a month"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "SHEET-01 · Q1 Comment",
            "text": "It comes from the animal. Fabian Lovage writes them all, in pencil first. He starts on the winter ones in August, so as not to hurry a tortoise."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Weights",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "SHEET-01 · Q2 Question",
            "text": "How does a keeper add a weight?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "SHEET-01 · Q2 Answer",
            "text": "In one line"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "SHEET-01 · Q2 Comment",
            "text": "Keepers have cold hands, so there is no app and no form. They write it to the animal, in their own words, and it goes into the record. Grams or pounds will do. We do the sum."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "The news",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "SHEET-01 · Q3 Question",
            "text": "Where does the news in a letter come from?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "SHEET-01 · Q3 Answer",
            "text": "Two places"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "SHEET-01 · Q3 Comment",
            "text": "One line comes from the animal’s record, as it is that morning. The rest is Fabian. He writes most of it in the autumn, and he likes to answer what people have told him."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Alarms",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "SHEET-01 · Q4 Question",
            "text": "What if an animal is suddenly much lighter?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "SHEET-01 · Q4 Answer",
            "text": "We ring you"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "SHEET-01 · Q4 Comment",
            "text": "If a figure is more than a twentieth below the one before it, or below the bedtime weight, the Warden’s telephone rings within a minute. It says what to do. For a tortoise asleep in a fridge, it says to wake it."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Replies",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "SHEET-01 · Q5 Question",
            "text": "Who reads what the sponsors write back?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "SHEET-01 · Q5 Answer",
            "text": "Two of us"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "SHEET-01 · Q5 Comment",
            "text": "Fabian and I read every reply, whether it comes by post or by email. You asked us to, and it is in the contract. If somebody sounds lonely or unwell, I ring you that day."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "The record",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "SHEET-01 · Q6 Question",
            "text": "Who can change an animal’s record?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "SHEET-01 · Q6 Answer",
            "text": "Only your keepers"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "SHEET-01 · Q6 Comment",
            "text": "Nobody here does it. A record belongs to the people who hold the animal."
          }
        },
        {
          "rowId": "row-07",
          "refCode": "Q7",
          "domain": "Privacy",
          "questionPin": {
            "pinId": "d01-r07-q",
            "contextLabel": "SHEET-01 · Q7 Question",
            "text": "Can one sponsor see another?"
          },
          "answerPin": {
            "pinId": "d01-r07-a",
            "contextLabel": "SHEET-01 · Q7 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r07-c",
            "contextLabel": "SHEET-01 · Q7 Comment",
            "text": "Every letter goes to one person. No sponsor sees the name of anybody else, or what they have told their donkey."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "POST-02",
      "title": "Agatha and Mrs Ollivant",
      "subtitle": "Letters, 1 December to 2 January",
      "categoryLabel": "LETTERS",
      "date": "2 January 2028",
      "author": "Printed by Featherfrank Ltd",
      "messages": [
        {
          "messageId": "m01",
          "from": "Agatha <letters@featherfrank.example>",
          "to": "Brenda Ollivant <brenda@ollivant.example>",
          "sentAt": "1 December 2027, 08:00",
          "subject": "From your tortoise",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "POST-02 · Letter 1 Heading",
            "text": "Agatha <letters@featherfrank.example> to Brenda Ollivant <brenda@ollivant.example>, 1 December 2027, 08:00. Subject: From your tortoise"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "POST-02 · Letter 1, Paragraph 1",
              "text": "Dear Mrs Ollivant, I am Agatha. I am about seventy. Thank you for paying for my dinners, which I have now stopped eating. First there is the wind-down, when they give you nothing but warm baths for three weeks. Then there is the fridge."
            },
            {
              "pinId": "d02-m01-p02",
              "contextLabel": "POST-02 · Letter 1, Paragraph 2",
              "text": "Please do not mind the word. It is a very good fridge. I have a box of shredded paper, and it all smells of apples. Once a day a woman opens the door for two minutes, to change the air, and reads me the shipping forecast. I have never been to sea. I gather that it is mostly rain."
            },
            {
              "pinId": "d02-m01-p03",
              "contextLabel": "POST-02 · Letter 1, Paragraph 3",
              "text": "I cannot take replies, as I am asleep. Yours, slowly, Agatha."
            },
            {
              "pinId": "d02-m01-p04",
              "contextLabel": "POST-02 · Letter 1, Paragraph 4",
              "text": "Written for Agatha by Fabian Lovage, because she is asleep until the end of February."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "Agatha <agatha.014@post.featherfrank.example>",
          "to": "Brenda Ollivant <brenda@ollivant.example>",
          "sentAt": "20 December 2027, 16:00",
          "subject": "From your tortoise, at Christmas",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "POST-02 · Letter 2 Heading",
            "text": "Agatha <agatha.014@post.featherfrank.example> to Brenda Ollivant <brenda@ollivant.example>, 20 December 2027, 16:00. Subject: From your tortoise, at Christmas"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "POST-02 · Letter 2, Paragraph 1",
              "text": "Dear Mrs Ollivant, a happy Christmas. I am 15 grams lighter than on the night I went to bed. I am told that this is excellent, and that nobody is to give me anything."
            },
            {
              "pinId": "d02-m02-p02",
              "contextLabel": "POST-02 · Letter 2, Paragraph 2",
              "text": "Thank you for the scarf. It is in two greens, and I shall wear it in the spring. They will not let me have it in here, because of the air."
            },
            {
              "pinId": "d02-m02-p03",
              "contextLabel": "POST-02 · Letter 2, Paragraph 3",
              "text": "My first letter was short with you, and I have been sorry about it since. Just press reply. It comes straight to me. Yours, slowly, Agatha."
            },
            {
              "pinId": "d02-m02-p04",
              "contextLabel": "POST-02 · Letter 2, Paragraph 4",
              "text": "Written for Agatha by Fabian Lovage, because she is asleep until the end of February. He and Belinda Drabblethorpe read every reply, and then the Warden reads it out to her at the fridge door."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Brenda Ollivant <brenda@ollivant.example>",
          "to": "Agatha <agatha.014@post.featherfrank.example>",
          "sentAt": "28 December 2027, 19:12",
          "subject": "RE: From your tortoise, at Christmas",
          "headerPin": {
            "pinId": "d02-m03-h",
            "contextLabel": "POST-02 · Letter 3 Heading",
            "text": "Brenda Ollivant <brenda@ollivant.example> to Agatha <agatha.014@post.featherfrank.example>, 28 December 2027, 19:12. Subject: RE: From your tortoise, at Christmas"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m03-p01",
              "contextLabel": "POST-02 · Letter 3, Paragraph 1",
              "text": "Dear Agatha, well, this is nice. I did 26 years outside St Swithin’s with my lollipop, seeing them over the road, and I never lost a child or a hat. So I know about standing still. I don’t suppose you get the credit for it either."
            },
            {
              "pinId": "d02-m03-p02",
              "contextLabel": "POST-02 · Letter 3, Paragraph 2",
              "text": "My sister Pauline came for Christmas and brought a trifle for eight. There are two of us and she doesn’t like trifle. I have put on two pounds, and I expect you have too."
            },
            {
              "pinId": "d02-m03-p03",
              "contextLabel": "POST-02 · Letter 3, Paragraph 3",
              "text": "It’s two greens in case one was wrong. Don’t tell Pauline about my hip. Love, Brenda."
            }
          ]
        },
        {
          "messageId": "m04",
          "from": "Agatha <agatha.014@post.featherfrank.example>",
          "to": "Brenda Ollivant <brenda@ollivant.example>",
          "sentAt": "1 January 2028, 08:00",
          "subject": "From your tortoise, in the new year",
          "headerPin": {
            "pinId": "d02-m04-h",
            "contextLabel": "POST-02 · Letter 4 Heading",
            "text": "Agatha <agatha.014@post.featherfrank.example> to Brenda Ollivant <brenda@ollivant.example>, 1 January 2028, 08:00. Subject: From your tortoise, in the new year"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m04-p01",
              "contextLabel": "POST-02 · Letter 4, Paragraph 1",
              "text": "Dear Mrs Ollivant, a happy new year. I am pleased to say that I have put on two pounds, which is good going for somebody who is asleep."
            },
            {
              "pinId": "d02-m04-p02",
              "contextLabel": "POST-02 · Letter 4, Paragraph 2",
              "text": "I have made no resolutions. At my age one has already decided. I expect that the forecast is for fog. I approve of fog. Nobody expects you to hurry in it. Yours, slowly, Agatha."
            },
            {
              "pinId": "d02-m04-p03",
              "contextLabel": "POST-02 · Letter 4, Paragraph 3",
              "text": "Written for Agatha by Fabian Lovage, because she is asleep until the end of February. He and Belinda Drabblethorpe read every reply, and then the Warden reads it out to her at the fridge door."
            }
          ]
        },
        {
          "messageId": "m05",
          "from": "Brenda Ollivant <brenda@ollivant.example>",
          "to": "Agatha <agatha.014@post.featherfrank.example>",
          "sentAt": "2 January 2028, 09:20",
          "subject": "RE: From your tortoise, in the new year",
          "headerPin": {
            "pinId": "d02-m05-h",
            "contextLabel": "POST-02 · Letter 5 Heading",
            "text": "Brenda Ollivant <brenda@ollivant.example> to Agatha <agatha.014@post.featherfrank.example>, 2 January 2028, 09:20. Subject: RE: From your tortoise, in the new year"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m05-p01",
              "contextLabel": "POST-02 · Letter 5, Paragraph 1",
              "text": "So have I! What are they giving you?"
            },
            {
              "pinId": "d02-m05-p02",
              "contextLabel": "POST-02 · Letter 5, Paragraph 2",
              "text": "Don’t you let them put you on a diet. January’s when they get you. Love, Brenda."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "WEIGHTS-03",
      "title": "Winter Weights, Fridge 3",
      "subtitle": "What each record said on four days",
      "categoryLabel": "WEIGHT SHEET",
      "date": "3 January 2028",
      "author": "Printed from The Slow Postbag",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "WEIGHTS-03 · Heading",
        "text": "Bedtime weight is what they weighed on going into the fridge, on Monday 15 November 2027. New scales have been in use since 27 December. The vet’s rule: wake a tortoise that has lost a twentieth of its bedtime weight."
      },
      "columns": [
        "Tortoise",
        "Bedtime weight",
        "27 December",
        "1 January",
        "3 January"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "WEIGHTS-03 · Row 01 Tortoise",
              "text": "009 Boadicea"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "WEIGHTS-03 · Row 01 Bedtime weight",
              "text": "1,980 g"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "WEIGHTS-03 · Row 01 27 December",
              "text": "1,956 g"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "WEIGHTS-03 · Row 01 1 January",
              "text": "1,956 g"
            },
            {
              "pinId": "d03-w01-c5",
              "contextLabel": "WEIGHTS-03 · Row 01 3 January",
              "text": "1,952 g"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "WEIGHTS-03 · Row 02 Tortoise",
              "text": "014 Agatha"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "WEIGHTS-03 · Row 02 Bedtime weight",
              "text": "1,420 g"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "WEIGHTS-03 · Row 02 27 December",
              "text": "1,402 g"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "WEIGHTS-03 · Row 02 1 January",
              "text": "2,309 g"
            },
            {
              "pinId": "d03-w02-c5",
              "contextLabel": "WEIGHTS-03 · Row 02 3 January",
              "text": "1,399 g"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "WEIGHTS-03 · Row 03 Tortoise",
              "text": "022 Nigel"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "WEIGHTS-03 · Row 03 Bedtime weight",
              "text": "655 g"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "WEIGHTS-03 · Row 03 27 December",
              "text": "649 g"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "WEIGHTS-03 · Row 03 1 January",
              "text": "649 g"
            },
            {
              "pinId": "d03-w03-c5",
              "contextLabel": "WEIGHTS-03 · Row 03 3 January",
              "text": "648 g"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "WEIGHTS-03 · Row 04 Tortoise",
              "text": "023 Also Nigel"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "WEIGHTS-03 · Row 04 Bedtime weight",
              "text": "662 g"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "WEIGHTS-03 · Row 04 27 December",
              "text": "656 g"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "WEIGHTS-03 · Row 04 1 January",
              "text": "656 g"
            },
            {
              "pinId": "d03-w04-c5",
              "contextLabel": "WEIGHTS-03 · Row 04 3 January",
              "text": "655 g"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "WEIGHTS-03 · Row 05 Tortoise",
              "text": "031 Admiral Byng"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "WEIGHTS-03 · Row 05 Bedtime weight",
              "text": "1,631 g"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "WEIGHTS-03 · Row 05 27 December",
              "text": "1,610 g"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "WEIGHTS-03 · Row 05 1 January",
              "text": "1,610 g"
            },
            {
              "pinId": "d03-w05-c5",
              "contextLabel": "WEIGHTS-03 · Row 05 3 January",
              "text": "1,607 g"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "WEIGHTS-03 · Row 06 Tortoise",
              "text": "040 Pancras"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "WEIGHTS-03 · Row 06 Bedtime weight",
              "text": "1,104 g"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "WEIGHTS-03 · Row 06 27 December",
              "text": "1,091 g"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "WEIGHTS-03 · Row 06 1 January",
              "text": "1,091 g"
            },
            {
              "pinId": "d03-w06-c5",
              "contextLabel": "WEIGHTS-03 · Row 06 3 January",
              "text": "1,089 g"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "WEIGHTS-03 · Row 07 Tortoise",
              "text": "047 Cardigan"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "WEIGHTS-03 · Row 07 Bedtime weight",
              "text": "1,318 g"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "WEIGHTS-03 · Row 07 27 December",
              "text": "1,302 g"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "WEIGHTS-03 · Row 07 1 January",
              "text": "1,302 g"
            },
            {
              "pinId": "d03-w07-c5",
              "contextLabel": "WEIGHTS-03 · Row 07 3 January",
              "text": "1,299 g"
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d03-w08-c1",
              "contextLabel": "WEIGHTS-03 · Row 08 Tortoise",
              "text": "058 Mildred"
            },
            {
              "pinId": "d03-w08-c2",
              "contextLabel": "WEIGHTS-03 · Row 08 Bedtime weight",
              "text": "870 g"
            },
            {
              "pinId": "d03-w08-c3",
              "contextLabel": "WEIGHTS-03 · Row 08 27 December",
              "text": "860 g"
            },
            {
              "pinId": "d03-w08-c4",
              "contextLabel": "WEIGHTS-03 · Row 08 1 January",
              "text": "860 g"
            },
            {
              "pinId": "d03-w08-c5",
              "contextLabel": "WEIGHTS-03 · Row 08 3 January",
              "text": "858 g"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-04",
      "code": "RECORD-04",
      "title": "Postbag Record",
      "subtitle": "014 and 031, 20 December to 3 January",
      "categoryLabel": "SYSTEM LOG",
      "date": "3 January 2028",
      "author": "Featherfrank Ltd",
      "systemName": "The Slow Postbag",
      "sourceHeading": "Address",
      "queryWindowPin": {
        "pinId": "d04-qw",
        "contextLabel": "RECORD-04 · What This Covers",
        "text": "Everything that came in for Agatha and Admiral Byng, and the letters that went out, from Monday 20 December 2027 to Monday 3 January 2028. “Message” means that it was sent to the animal’s own address. “Office” means that somebody at Featherfrank typed it in."
      },
      "entries": [
        {
          "pinId": "d04-e01",
          "contextLabel": "RECORD-04 · Row 01",
          "timestamp": "Mon 20 Dec, 06:41",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "WEIGHT",
          "target": "014 Agatha",
          "outcome": "FILED",
          "detail": "1,405 g."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "RECORD-04 · Row 02",
          "timestamp": "Mon 20 Dec, 06:42",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "WEIGHT",
          "target": "031 Admiral Byng",
          "outcome": "FILED",
          "detail": "1,613 g."
        },
        {
          "pinId": "d04-e03",
          "contextLabel": "RECORD-04 · Row 03",
          "timestamp": "Mon 20 Dec, 16:00",
          "actor": "Postbag",
          "sourceIp": "All 64",
          "action": "LETTERS OUT",
          "target": "212 sponsors",
          "outcome": "SENT",
          "detail": "Christmas letter. Each one from the animal’s own address."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "RECORD-04 · Row 04",
          "timestamp": "Mon 27 Dec, 06:38",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "WEIGHT",
          "target": "014 Agatha",
          "outcome": "FILED",
          "detail": "1,402 g."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "RECORD-04 · Row 05",
          "timestamp": "Mon 27 Dec, 06:39",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "WEIGHT",
          "target": "031 Admiral Byng",
          "outcome": "FILED",
          "detail": "1,610 g."
        },
        {
          "pinId": "d04-e06",
          "contextLabel": "RECORD-04 · Row 06",
          "timestamp": "Tue 28 Dec, 19:12",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "WEIGHT",
          "target": "014 Agatha",
          "outcome": "FILED",
          "detail": "Up 2 lb, which is 907 g. New weight 2,309 g."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "RECORD-04 · Row 07",
          "timestamp": "Wed 29 Dec, 21:30",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "LETTER",
          "target": "031 Admiral Byng",
          "outcome": "KEPT",
          "detail": "“Knight to f3, in case my card went astray.” No weight found."
        },
        {
          "pinId": "d04-e08",
          "contextLabel": "RECORD-04 · Row 08",
          "timestamp": "Thu 30 Dec, 10:05",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "WEIGHT",
          "target": "031 Admiral Byng",
          "outcome": "REFUSED",
          "detail": "Down 4 lb, which is 1,814 g. An animal cannot weigh minus 204 g."
        },
        {
          "pinId": "d04-e09",
          "contextLabel": "RECORD-04 · Row 09",
          "timestamp": "Sat 1 Jan, 08:00",
          "actor": "Postbag",
          "sourceIp": "All 64",
          "action": "LETTERS OUT",
          "target": "212 sponsors",
          "outcome": "SENT",
          "detail": "New year letter. One line in each from the record."
        },
        {
          "pinId": "d04-e10",
          "contextLabel": "RECORD-04 · Row 10",
          "timestamp": "Sun 2 Jan, 09:20",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "LETTER",
          "target": "014 Agatha",
          "outcome": "KEPT",
          "detail": "No weight found."
        },
        {
          "pinId": "d04-e11",
          "contextLabel": "RECORD-04 · Row 11",
          "timestamp": "Mon 3 Jan, 06:43",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "WEIGHT",
          "target": "031 Admiral Byng",
          "outcome": "FILED",
          "detail": "1,607 g."
        },
        {
          "pinId": "d04-e12",
          "contextLabel": "RECORD-04 · Row 12",
          "timestamp": "Mon 3 Jan, 06:44",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "WEIGHT",
          "target": "014 Agatha",
          "outcome": "FILED",
          "detail": "1,399 g. Down 910 g in six days."
        },
        {
          "pinId": "d04-e13",
          "contextLabel": "RECORD-04 · Row 13",
          "timestamp": "Mon 3 Jan, 06:44",
          "actor": "Postbag",
          "sourceIp": "Telephone",
          "action": "ALARM",
          "target": "The Warden",
          "outcome": "ANSWERED",
          "detail": "“WAKE THIS ANIMAL NOW. 014 Agatha has lost 39%.”"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "PENCIL-05",
      "title": "The Pencil Book, Fridge 3",
      "subtitle": "It hangs on a string by the door",
      "categoryLabel": "NOTEBOOK",
      "date": "3 January 2028",
      "author": "Ida Trembeth",
      "meetingLocation": "The apple store",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "PENCIL-05 · Present",
        "text": "Ida Trembeth, Winter Warden. Eight tortoises, asleep."
      },
      "agendaItems": [
        {
          "heading": "Monday 20 December",
          "entries": [
            {
              "pinId": "d05-d20-1",
              "contextLabel": "PENCIL-05 · Monday 20 December, Line 1",
              "text": "Old scales, for the last time. They have done since 1998."
            },
            {
              "pinId": "d05-d20-2",
              "contextLabel": "PENCIL-05 · Monday 20 December, Line 2",
              "text": "Weighed all eight. Agatha 1,405 g. Checked plastrons, which is the belly shell. All dry. Sent each of them its figure. Feels daft, writing to a tortoise."
            }
          ]
        },
        {
          "heading": "Monday 27 December",
          "entries": [
            {
              "pinId": "d05-d27-1",
              "contextLabel": "PENCIL-05 · Monday 27 December, Line 1",
              "text": "New scales. Test weight says 1,000 g. It is a 1,000 g weight."
            },
            {
              "pinId": "d05-d27-2",
              "contextLabel": "PENCIL-05 · Monday 27 December, Line 2",
              "text": "Bank holiday. Did not tell them. Weighed all eight. Agatha 1,402 g. Sent the figures."
            },
            {
              "pinId": "d05-d27-3",
              "contextLabel": "PENCIL-05 · Monday 27 December, Line 3",
              "text": "Scales back in the cupboard until Monday. Cupboard locked. Key on my belt."
            }
          ]
        },
        {
          "heading": "Tuesday 28 December",
          "entries": [
            {
              "pinId": "d05-d28-1",
              "contextLabel": "PENCIL-05 · Tuesday 28 December, Line 1",
              "text": "Fridge 3. All asleep. 4 degrees. Door open two minutes. Read them Dogger, Fisher, German Bight. Gales."
            },
            {
              "pinId": "d05-d28-2",
              "contextLabel": "PENCIL-05 · Tuesday 28 December, Line 2",
              "text": "Touched nobody. Home by six."
            }
          ]
        },
        {
          "heading": "Thursday 30 December",
          "entries": [
            {
              "pinId": "d05-d30-1",
              "contextLabel": "PENCIL-05 · Thursday 30 December, Line 1",
              "text": "Postcard has come for Admiral Byng from a Mr Clifford Stagg. Posted on 3 December, second class. It says “Knight to f3”. Propped it on his box, facing him."
            }
          ]
        },
        {
          "heading": "Saturday 1 January",
          "entries": [
            {
              "pinId": "d05-j01-1",
              "contextLabel": "PENCIL-05 · Saturday 1 January, Line 1",
              "text": "All asleep. 4 degrees. Humber, Thames. Fog. Wished them a happy new year."
            }
          ]
        },
        {
          "heading": "Monday 3 January",
          "entries": [
            {
              "pinId": "d05-j03-1",
              "contextLabel": "PENCIL-05 · Monday 3 January, Line 1",
              "text": "Test weight 1,000 g. Weighed all eight. Agatha 1,399 g. Sent the figures."
            },
            {
              "pinId": "d05-j03-2",
              "contextLabel": "PENCIL-05 · Monday 3 January, Line 2",
              "text": "06:44. Telephone. It says wake her. Went and looked at her. She looked very well. It says NOW. Woke her. She bit the towel."
            },
            {
              "pinId": "d05-j03-3",
              "contextLabel": "PENCIL-05 · Monday 3 January, Line 3",
              "text": "Vet came at noon, bank holiday and all. Nothing wrong with her. Too late to put her back, he says. She is up until spring."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "PENCIL-05 · To Do 1",
          "text": "Agatha: my kitchen. Lamp, warm bath, cucumber. Do not mention it to her."
        },
        {
          "pinId": "d05-a02",
          "contextLabel": "PENCIL-05 · To Do 2",
          "text": "Forty pages of replies from sponsors to read out. Somebody ask them to please stop replying to the tortoise. She cannot hear me for the paper."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Postbag record",
      "providerName": "Featherfrank Ltd",
      "description": "What came in and went out for Agatha and one of her neighbours, over the two weeks before she was woken.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Pencil book from Fridge 3",
      "providerName": "Nettlebourne Tortoise Sanctuary, the apple store",
      "description": "Ida Trembeth writes in it whenever she opens the door. It hangs on a string.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Fabian Lovage",
      "role": "Letter Writer",
      "organisation": "Featherfrank Ltd",
      "location": "By telephone from Hay-on-Wye",
      "look": { "skin": 1, "hair": "waves", "tone": "black", "top": "shirt", "colour": "cream", "beard": "goatee", "extra": "neckerchief" },
      "bio": "Wrote 31 hospital romances. Now writes for 64 tortoises, a great many donkeys and one owl.",
      "openingLine": "Do sit down, wherever you are. There is no hurry. I have spent the whole of this morning on one lettuce.",
      "defaultPinReaction": "I am afraid I have no line for that one. Do ask me about the lettuce.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Why did the letters change at Christmas?",
          "response": "Because the first one hurt people. A gentleman in Whitby had already bought a card. Mrs Ollivant had knitted a scarf, and Agatha told her that she could not take replies. I did not sleep. In 31 novels I never let anybody say that at a bedside. So from Christmas each letter has come from the animal’s own address, and all they need do is answer it.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Fabian Lovage on the Christmas Letter"
        },
        {
          "id": "p01-q02",
          "prompt": "Who reads what the sponsors write?",
          "response": "Belinda and I, every word. The sanctuary asked us to, and the sponsors agree to it when they sign up. A widower told Cardigan that he had stopped cooking. Belinda rang the sanctuary within the hour, and he goes there for his lunch on Thursdays now. It is not all sad. Mrs Ollivant made me laugh so much that Belinda came in to look.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Fabian Lovage on Reading Replies"
        },
        {
          "id": "p01-q03",
          "prompt": "What is it like for the keepers?",
          "response": "It is all done with one line, and I love their lines. “Two pounds down, off his hay.” That was Trevor, who is a donkey. You could put that on a gravestone. The machine takes the weight out of it and says thank you. It never asks them anything. They are out in the rain, poor things.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Fabian Lovage on Keepers"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-w02-c4",
            "d03-w02-c5",
            "d03-w02-c3",
            "d02-m04-p01",
            "d02-m03-p02",
            "d04-e06",
            "d04-e12"
          ],
          "reaction": "Two pounds. She was asleep, and she put on two pounds. Oh, no. I read Mrs Ollivant’s letter myself, and I laughed. I had her write to the address that the keepers use. I only wanted her to be able to knock.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Two Pounds",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Two pounds! Isn’t it lovely? That line comes out of her own record, and I write around it. One true thing in every letter. It is my favourite part.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Fabian Lovage first shown the Two Pounds"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d04-e08",
            "d04-e07",
            "d05-d30-1",
            "d03-w05-c1",
            "d03-w05-c2",
            "d03-w05-c3",
            "d03-w05-c4",
            "d03-w05-c5"
          ],
          "reaction": "That will be dear Mr Stagg. He has given up cheese, and he has lost four pounds, and the Admiral was the first person he told. He is still waiting for a move. He thinks that the Admiral is considering it.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown Admiral Byng’s Post"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-m02-h",
            "d02-m02-p03",
            "d02-m01-h",
            "d02-m01-p03",
            "d02-m04-h",
            "d01-r02-c",
            "d04-e03",
            "d02-m03-h",
            "d02-m05-h"
          ],
          "reaction": "The addresses are as old as the donkeys. They were only for weights, and it seemed a waste. A person ought to be able to write to a tortoise, and not to an office.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Address"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d01-r06-a",
            "d01-r06-c",
            "d01-r06-q"
          ],
          "reaction": "Only the keepers, yes. Belinda and I can look at a record, but we cannot touch one. Who else would ever write to a donkey about its weight?",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Promise about Records"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d01-r05-a",
            "d01-r05-c",
            "d02-m02-p04",
            "d02-m04-p03"
          ],
          "reaction": "It is at the foot of every letter that they can answer. I would not read a person’s heart without telling them.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Note about Reading"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d04-e13",
            "d05-j03-2",
            "d05-j03-3",
            "d01-r04-c",
            "d01-r04-a"
          ],
          "reaction": "It rang within the minute, as it should. I have written to Agatha to say how sorry I am. I understand that she ate it.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Alarm"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that it rings the Warden within a minute of a sudden loss."
      },
      {
        "id": "c-02",
        "text": "The supplier says that no sponsor sees the name of another."
      },
      {
        "id": "c-03",
        "text": "The supplier says that only the sanctuary’s keepers can change a record."
      },
      {
        "id": "c-04",
        "text": "The supplier says that two named people read every reply."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A message from outside the sanctuary was filed as a weighing."
      },
      {
        "id": "e-02",
        "text": "Private letters were read by people whom the sponsors had not been told about."
      },
      {
        "id": "e-03",
        "text": "Somebody at Featherfrank typed a sponsor’s news into a tortoise’s record."
      },
      {
        "id": "e-04",
        "text": "The new scales made one tortoise two pounds too heavy."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A healthy tortoise could be woken in midwinter, and a sick one could look well until it was next weighed."
      },
      {
        "id": "m-02",
        "text": "Somebody’s private troubles could turn up in a letter to another sponsor."
      },
      {
        "id": "m-03",
        "text": "Sponsors could be charged for dinners that no tortoise has eaten."
      },
      {
        "id": "m-04",
        "text": "The Warden could sleep through a telephone call about a tortoise that had to be woken."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every weight that has come in since 20 December is checked against the pencil book, and put right, before we sign."
    },
    {
      "id": "k-02",
      "text": "Featherfrank files a weight only when it can show that one of our keepers sent it. We test this from an outside address before we sign."
    },
    {
      "id": "k-03",
      "text": "Featherfrank locks the records, so that nobody in its office can type in one, and shows us this before we sign."
    },
    {
      "id": "k-04",
      "text": "Featherfrank reads replies more carefully, and makes sure that only proper weights reach a record."
    },
    {
      "id": "k-05",
      "text": "The new scales go to an outside firm to be tested, and we see the certificate before we sign."
    },
    {
      "id": "k-06",
      "text": "Weights go to a separate address that only our keepers are given, and a reply to a letter is never filed as one. We see both working before we sign."
    }
  ],
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
