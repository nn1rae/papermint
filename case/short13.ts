import type { CaseDefinition } from '../src/engine/types';

export const SHORT_13: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
      "tileAccent": "coral",
      "portraitVariant": 4,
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
            "d04-e03"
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
            "d01-r04-c"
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
  "encodedSolution": "dd1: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"
};
