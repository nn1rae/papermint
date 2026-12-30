import type { CaseDefinition } from '../src/engine/types';

export const SHORT_34: CaseDefinition = {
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
  "id": "ditchett-plainsay-2033",
  "title": "The Vicar Has Failed the Lie Detector",
  "clientOrganisation": "The Honest Men’s Club",
  "clientSector": "Telling lies, on Thursdays, with supper",
  "supplierName": "Ditchett Ltd",
  "proposedService": "Plainsay, a box that listens, and lights a green lamp for the truth and a red one for a lie",
  "dataHeldSummary": "A sample of each member’s voice, with a name, and which lamp came on",
  "contractValueSummary": "£640 a year",
  "decisionDeadlineSummary": "Friday 7 October 2033, 17:00",
  "briefLeadText": "We are a club for telling lies, and every October we give a copper kettle for the best one. Last year it went to a story about a goose, which turned out to be true. There was a great deal of feeling. So in September I took Plainsay on trial. It is a box that listens, and it lights a green lamp for the truth and a red one for a lie. It has believed nearly everything that we have told it, including the whale. On the first night it caught one person, and that was the vicar, who had only come to say grace. Now the parish council would like to borrow it on Monday, to ask him about the roof fund. The kettle is on the 22nd. May I sign? Please excuse the pencil. I am in the bus shelter.",
  "managerName": "Hortensia Blewitt",
  "managerRole": "President, and three times winner of the kettle",
  "places": [
    {
      "id": "place-01",
      "name": "The Honest Men’s Club",
      "kindLabel": "CLUB · FOUNDED TWICE",
      "city": "Little Hobbling",
      "summary": "A dining room, a snug and a lawn. Over the fire there is a forty-one-pound pike, in a glass case five inches long.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Ditchett",
      "kindLabel": "SUPPLIER · 26 BOXES",
      "city": "Stevenage",
      "summary": "A workshop behind a tile showroom. There is a box in the window, and it is always green.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "About Plainsay",
      "subtitle": "Your questions, answered by Ditchett",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "2 September 2033",
      "author": "Rowland Ditchett",
      "respondentOrg": "Ditchett Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SHEET-01 · Signed",
        "text": "Rowland Ditchett, Ditchett Ltd, Friday 2 September 2033. I have read this sheet out loud to one of our own boxes, and it was green all the way down."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The lamps",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "SHEET-01 · Q1 Question",
            "text": "What does it do?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "SHEET-01 · Q1 Answer",
            "text": "It listens"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "SHEET-01 · Q1 Comment",
            "text": "It stands on the mantelpiece and listens to whoever is talking. A green lamp means that they are telling the truth. A red one means that they are not."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "The trick",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "SHEET-01 · Q2 Question",
            "text": "How can it tell?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "SHEET-01 · Q2 Answer",
            "text": "It compares"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "SHEET-01 · Q2 Comment",
            "text": "It cannot read a mind. It knows how you sound when you are telling the truth. If you sound the same tonight, you are green. If you sound different, you are red."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "New voices",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "SHEET-01 · Q3 Question",
            "text": "How does it learn a voice?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "SHEET-01 · Q3 Answer",
            "text": "Two plain facts"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "SHEET-01 · Q3 Comment",
            "text": "We sit you down and ask what you had for breakfast, and what the weather is doing. The box keeps that as the sound of your truth. We chose those two because nobody has any reason to get them wrong."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Guests",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "SHEET-01 · Q4 Question",
            "text": "What about a guest?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "SHEET-01 · Q4 Answer",
            "text": "It goes by the room"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "SHEET-01 · Q4 Comment",
            "text": "If it has no sample of somebody, it uses the average of everybody who has given one. In most rooms that is very fair."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "By telephone",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "SHEET-01 · Q5 Question",
            "text": "Can you take a voice by telephone?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "SHEET-01 · Q5 Answer",
            "text": "Yes"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "SHEET-01 · Q5 Comment",
            "text": "It makes no difference. We did a trawler captain that way, in a gale, and he has been green ever since."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "What it keeps",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "SHEET-01 · Q6 Question",
            "text": "Does it keep what we say?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "SHEET-01 · Q6 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "SHEET-01 · Q6 Comment",
            "text": "It keeps a sample of each voice, a name, the time and the lamp. The words are gone as soon as they are said. You will have to write down the good ones yourselves."
          }
        },
        {
          "rowId": "row-07",
          "refCode": "Q7",
          "domain": "Other boxes",
          "questionPin": {
            "pinId": "d01-r07-q",
            "contextLabel": "SHEET-01 · Q7 Question",
            "text": "Who else has one?"
          },
          "answerPin": {
            "pinId": "d01-r07-a",
            "contextLabel": "SHEET-01 · Q7 Answer",
            "text": "Twenty-six so far"
          },
          "commentaryPin": {
            "pinId": "d01-r07-c",
            "contextLabel": "SHEET-01 · Q7 Comment",
            "text": "An insurer, a school and eleven golf clubs. The golf clubs have all sent theirs back. Not one of them said that it was wrong."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "LAMP-02",
      "title": "What the Lamp Said",
      "subtitle": "Four Thursday suppers, copied out for you",
      "categoryLabel": "LAMP SHEET",
      "date": "6 October 2033",
      "author": "Hortensia Blewitt",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "LAMP-02 · Heading",
        "text": "The lamps are the box’s, the words are Mrs Trewhitt’s, and the pencil is mine. A story that goes green is out of the running for the kettle. Copied out in the bus shelter. H. Blewitt."
      },
      "columns": [
        "Evening",
        "Who",
        "What they said",
        "Lamp",
        "In pencil"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "LAMP-02 · Row 01 Evening",
              "text": "Thursday 15 September"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "LAMP-02 · Row 01 Who",
              "text": "Mr Thrale"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "LAMP-02 · Row 01 What they said",
              "text": "That he was married to a lighthouse for three years, and that the fault was his."
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "LAMP-02 · Row 01 Lamp",
              "text": "Green"
            },
            {
              "pinId": "d02-w01-c5",
              "contextLabel": "LAMP-02 · Row 01 In pencil",
              "text": "Out. Poor man."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "LAMP-02 · Row 02 Evening",
              "text": "Thursday 15 September"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "LAMP-02 · Row 02 Who",
              "text": "Mr Lomax"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "LAMP-02 · Row 02 What they said",
              "text": "That a whale swallowed him off Skegness, and put him out at Hull."
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "LAMP-02 · Row 02 Lamp",
              "text": "Green"
            },
            {
              "pinId": "d02-w02-c5",
              "contextLabel": "LAMP-02 · Row 02 In pencil",
              "text": "Out."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "LAMP-02 · Row 03 Evening",
              "text": "Thursday 15 September"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "LAMP-02 · Row 03 Who",
              "text": "The vicar"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "LAMP-02 · Row 03 What they said",
              "text": "That there is £4,112.60 in the roof fund."
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "LAMP-02 · Row 03 Lamp",
              "text": "Red"
            },
            {
              "pinId": "d02-w03-c5",
              "contextLabel": "LAMP-02 · Row 03 In pencil",
              "text": "Oh dear."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "LAMP-02 · Row 04 Evening",
              "text": "Thursday 15 September"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "LAMP-02 · Row 04 Who",
              "text": "The vicar"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "LAMP-02 · Row 04 What they said",
              "text": "That the soup was delicious."
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "LAMP-02 · Row 04 Lamp",
              "text": "Green"
            },
            {
              "pinId": "d02-w04-c5",
              "contextLabel": "LAMP-02 · Row 04 In pencil",
              "text": "Well, that is something."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "LAMP-02 · Row 05 Evening",
              "text": "Thursday 22 September"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "LAMP-02 · Row 05 Who",
              "text": "Mrs Sable"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "LAMP-02 · Row 05 What they said",
              "text": "That she lost the Isle of Man at cards, and won it back before breakfast."
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "LAMP-02 · Row 05 Lamp",
              "text": "Green"
            },
            {
              "pinId": "d02-w05-c5",
              "contextLabel": "LAMP-02 · Row 05 In pencil",
              "text": "Out. Ought we to tell them?"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d02-w06-c1",
              "contextLabel": "LAMP-02 · Row 06 Evening",
              "text": "Thursday 22 September"
            },
            {
              "pinId": "d02-w06-c2",
              "contextLabel": "LAMP-02 · Row 06 Who",
              "text": "Miss Loveday"
            },
            {
              "pinId": "d02-w06-c3",
              "contextLabel": "LAMP-02 · Row 06 What they said",
              "text": "That she had taught a heron to drive a van."
            },
            {
              "pinId": "d02-w06-c4",
              "contextLabel": "LAMP-02 · Row 06 Lamp",
              "text": "Red"
            },
            {
              "pinId": "d02-w06-c5",
              "contextLabel": "LAMP-02 · Row 06 In pencil",
              "text": "Still in. She has asked for her coat."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d02-w07-c1",
              "contextLabel": "LAMP-02 · Row 07 Evening",
              "text": "Thursday 29 September"
            },
            {
              "pinId": "d02-w07-c2",
              "contextLabel": "LAMP-02 · Row 07 Who",
              "text": "Mr Lomax, on a chair"
            },
            {
              "pinId": "d02-w07-c3",
              "contextLabel": "LAMP-02 · Row 07 What they said",
              "text": "That the chimney was on fire."
            },
            {
              "pinId": "d02-w07-c4",
              "contextLabel": "LAMP-02 · Row 07 Lamp",
              "text": "Red"
            },
            {
              "pinId": "d02-w07-c5",
              "contextLabel": "LAMP-02 · Row 07 In pencil",
              "text": "It was."
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d02-w08-c1",
              "contextLabel": "LAMP-02 · Row 08 Evening",
              "text": "Thursday 6 October"
            },
            {
              "pinId": "d02-w08-c2",
              "contextLabel": "LAMP-02 · Row 08 Who",
              "text": "Miss Loveday, on a chair"
            },
            {
              "pinId": "d02-w08-c3",
              "contextLabel": "LAMP-02 · Row 08 What they said",
              "text": "That somebody had left their car lights on."
            },
            {
              "pinId": "d02-w08-c4",
              "contextLabel": "LAMP-02 · Row 08 Lamp",
              "text": "Green"
            },
            {
              "pinId": "d02-w08-c5",
              "contextLabel": "LAMP-02 · Row 08 In pencil",
              "text": "They had. It was her."
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "VOICE-03",
      "title": "The Voices",
      "subtitle": "Seven lines, from before supper",
      "categoryLabel": "BOX RECORD",
      "date": "8 September 2033",
      "author": "Ditchett Ltd",
      "systemName": "Plainsay, at the Honest Men’s Club",
      "sourceHeading": "Taken",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "VOICE-03 · What is kept",
        "text": "Thursday 8 September. Each line is one person telling the truth. Every lamp since that evening was lit by comparing a voice with these. Set up by D. Fenn, for Ditchett."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "VOICE-03 · Line 01",
          "timestamp": "18:40:10",
          "actor": "Mrs Blewitt",
          "sourceIp": "In the snug",
          "action": "SAMPLE",
          "target": "Breakfast and weather",
          "outcome": "KEPT",
          "detail": "“I had a boiled egg. It is raining.”"
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "VOICE-03 · Line 02",
          "timestamp": "18:44:32",
          "actor": "Mr Ottway",
          "sourceIp": "In the snug",
          "action": "SAMPLE",
          "target": "Breakfast and weather",
          "outcome": "KEPT",
          "detail": "“I had porridge. It is coming down in sheets.”"
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "VOICE-03 · Line 03",
          "timestamp": "18:49:05",
          "actor": "Mr Thrale",
          "sourceIp": "In the snug",
          "action": "SAMPLE",
          "target": "Breakfast and weather",
          "outcome": "KEPT",
          "detail": "“I could not face breakfast. It is pouring.”"
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "VOICE-03 · Line 04",
          "timestamp": "18:53:41",
          "actor": "Mr Lomax",
          "sourceIp": "In the snug",
          "action": "SAMPLE",
          "target": "Breakfast and weather",
          "outcome": "KEPT",
          "detail": "“Two sausages. There is a bit of drizzle.”"
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "VOICE-03 · Line 05",
          "timestamp": "18:58:17",
          "actor": "Miss Loveday",
          "sourceIp": "By telephone",
          "action": "SAMPLE",
          "target": "Breakfast and weather",
          "outcome": "KEPT",
          "detail": "“Burnt toast. There is not a cloud in the sky, and my train is late.”"
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "VOICE-03 · Line 06",
          "timestamp": "19:02:50",
          "actor": "Mrs Sable",
          "sourceIp": "In the snug",
          "action": "SAMPLE",
          "target": "Breakfast and weather",
          "outcome": "KEPT",
          "detail": "“I had half a melon. It is raining.”"
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "VOICE-03 · Line 07",
          "timestamp": "19:04:00",
          "actor": "The box",
          "sourceIp": "From lines 1 to 6",
          "action": "AVERAGE",
          "target": "The room",
          "outcome": "KEPT",
          "detail": "For anybody who has not given a sample."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-04",
      "code": "POST-04",
      "title": "Three Letters About a Lamp",
      "subtitle": "The supplier, the vicar and the parish clerk",
      "categoryLabel": "LETTERS",
      "date": "5 October 2033",
      "author": "Printed by Mrs Blewitt",
      "messages": [
        {
          "messageId": "m01",
          "from": "Rowland Ditchett <rowland@ditchett.example>",
          "to": "Hortensia Blewitt <hortensia@honestmen.example>",
          "sentAt": "30 September 2033, 09:20",
          "subject": "Your lamps",
          "headerPin": {
            "pinId": "d04-m01-h",
            "contextLabel": "POST-04 · Letter 1 Heading",
            "text": "Rowland Ditchett <rowland@ditchett.example> to Hortensia Blewitt <hortensia@honestmen.example>, 30 September 2033, 09:20. Subject: Your lamps"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m01-p01",
              "contextLabel": "POST-04 · Letter 1, Paragraph 1",
              "text": "I hear that you had a fire. It is not a smoke alarm, and it says so on the lid. Fenn and I have been through your lamps, and we can think of two things."
            },
            {
              "pinId": "d04-m01-p02",
              "contextLabel": "POST-04 · Letter 1, Paragraph 2",
              "text": "The first is practice. Your members have told lies every Thursday for years, and there may be no difference left to hear. We had a man like that at one of the golf clubs."
            },
            {
              "pinId": "d04-m01-p03",
              "contextLabel": "POST-04 · Letter 1, Paragraph 3",
              "text": "The second is that Fenn put the lamps in the wrong way round. I can send him back with a screwdriver. It takes a minute, and after that it will say the opposite of whatever it says now."
            },
            {
              "pinId": "d04-m01-p04",
              "contextLabel": "POST-04 · Letter 1, Paragraph 4",
              "text": "As for the vicar, I would say nothing to him yet. In our experience, the red ones always deny it."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "The Reverend Hugo Merriman <vicar@littlehobbling.example>",
          "to": "Hortensia Blewitt <hortensia@honestmen.example>",
          "sentAt": "4 October 2033, 10:05",
          "subject": "The fifteenth",
          "headerPin": {
            "pinId": "d04-m02-h",
            "contextLabel": "POST-04 · Letter 2 Heading",
            "text": "The Reverend Hugo Merriman <vicar@littlehobbling.example> to Hortensia Blewitt <hortensia@honestmen.example>, 4 October 2033, 10:05. Subject: The fifteenth"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m02-p01",
              "contextLabel": "POST-04 · Letter 2, Paragraph 1",
              "text": "I am told that I was red. I said that there was £4,112.60 in the roof fund, because there is."
            },
            {
              "pinId": "d04-m02-p02",
              "contextLabel": "POST-04 · Letter 2, Paragraph 2",
              "text": "I have since gone over the whole evening on my knees. I told one lie, and it was about the soup."
            },
            {
              "pinId": "d04-m02-p03",
              "contextLabel": "POST-04 · Letter 2, Paragraph 3",
              "text": "I should very much like to come and say grace again. I could bring a sandwich."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Lydia Sorrel <clerk@littlehobbling.example>",
          "to": "Hortensia Blewitt <hortensia@honestmen.example>",
          "sentAt": "5 October 2033, 16:30",
          "subject": "Monday, item 6",
          "headerPin": {
            "pinId": "d04-m03-h",
            "contextLabel": "POST-04 · Letter 3 Heading",
            "text": "Lydia Sorrel <clerk@littlehobbling.example> to Hortensia Blewitt <hortensia@honestmen.example>, 5 October 2033, 16:30. Subject: Monday, item 6"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m03-p01",
              "contextLabel": "POST-04 · Letter 3, Paragraph 1",
              "text": "The parish council would like to borrow your box on Monday 10 October, for item 6. Item 6 is the vicar."
            },
            {
              "pinId": "d04-m03-p02",
              "contextLabel": "POST-04 · Letter 3, Paragraph 2",
              "text": "I have the bank statement here. It says £4,112.60, and so does he. But the lamp says otherwise, and the council feels that the lamp has no reason to take sides."
            },
            {
              "pinId": "d04-m03-p03",
              "contextLabel": "POST-04 · Letter 3, Paragraph 3",
              "text": "It would also save us the cost of the audit."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "STEWARD-05",
      "title": "The Steward’s Book",
      "subtitle": "Five Thursdays, and what was left on the plates",
      "categoryLabel": "DAY BOOK",
      "date": "6 October 2033",
      "author": "Ada Trewhitt",
      "meetingLocation": "The kitchen",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "STEWARD-05 · Kept by",
        "text": "Ada Trewhitt, Steward. I do the suppers and write down what happened. Somebody has to."
      },
      "agendaItems": [
        {
          "heading": "Thursday 8 September",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "STEWARD-05 · Thursday 8 September",
              "text": "Supper on the lawn, the last of the year. No rain since the middle of August, and none today. The water butt is empty, so the dahlias had the bath."
            },
            {
              "pinId": "d05-n02",
              "contextLabel": "STEWARD-05 · Thursday 8 September",
              "text": "Before that, young Mr Fenn had them into the snug one at a time, to learn their voices. He thanked each one of them. Lovely manners."
            },
            {
              "pinId": "d05-n03",
              "contextLabel": "STEWARD-05 · Thursday 8 September",
              "text": "Miss Loveday rang from Hobbling Halt, which is half a mile off. I held the receiver up to the box for her."
            }
          ]
        },
        {
          "heading": "Thursday 15 September",
          "entries": [
            {
              "pinId": "d05-n04",
              "contextLabel": "STEWARD-05 · Thursday 15 September",
              "text": "Oxtail. The vicar said grace, and they kept him to supper. He told the whole table that the soup was delicious. He had put his in the fern."
            },
            {
              "pinId": "d05-n05",
              "contextLabel": "STEWARD-05 · Thursday 15 September",
              "text": "Mr Thrale did the lighthouse. He has never been married. He has a budgerigar, and he talks to it on the bus."
            }
          ]
        },
        {
          "heading": "Thursday 22 September",
          "entries": [
            {
              "pinId": "d05-n06",
              "contextLabel": "STEWARD-05 · Thursday 22 September",
              "text": "Miss Loveday went red over her heron, and went home before the cheese. She has won that kettle four times. She thinks that she has lost her touch. Mrs Sable had two helpings, and did the Isle of Man."
            }
          ]
        },
        {
          "heading": "Thursday 29 September",
          "entries": [
            {
              "pinId": "d05-n07",
              "contextLabel": "STEWARD-05 · Thursday 29 September",
              "text": "Smoke in the dining room at twenty to nine. Mr Lomax got up on his chair and told them that the chimney was on fire. The lamp went red, so they all sat down again. I rang the brigade from the kitchen."
            },
            {
              "pinId": "d05-n08",
              "contextLabel": "STEWARD-05 · Thursday 29 September",
              "text": "Crumble spoiled. It was the hoses."
            }
          ]
        },
        {
          "heading": "Thursday 6 October",
          "entries": [
            {
              "pinId": "d05-n09",
              "contextLabel": "STEWARD-05 · Thursday 6 October",
              "text": "Miss Loveday got up on her chair, to say that somebody had left their lights on. Green. They all went out to look. It was her own car, and the battery was flat."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a1",
          "contextLabel": "STEWARD-05 · To do 1",
          "text": "New fern."
        },
        {
          "pinId": "d05-a2",
          "contextLabel": "STEWARD-05 · To do 2",
          "text": "Ask Mr Ottway if he wants the sweep. Catch him in the street."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "RULES-06",
      "title": "The Rules of the Club",
      "subtitle": "Two pages, framed, in the hall",
      "categoryLabel": "RULES",
      "date": "3 October 2032",
      "author": "Cornelius Ottway",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "RULES-06 · Version",
          "text": "The ninth. There have been two."
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "RULES-06 · Owner",
          "text": "The Secretary"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "RULES-06 · Review",
          "text": "Every October, in the bus shelter"
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "RULES-06 · Who may read it",
          "text": "Anybody who asks. Nobody has."
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "The Club",
          "clauses": [
            {
              "pinId": "d06-s11",
              "contextLabel": "RULES-06 · 1.1",
              "text": "1.1 The Club is for honest men. Nearly half of them are women."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "RULES-06 · 1.2",
              "text": "1.2 It was founded in 1788. It was founded again in 1911, by the people who made up the first one."
            },
            {
              "pinId": "d06-s13",
              "contextLabel": "RULES-06 · 1.3",
              "text": "1.3 Subscriptions are due in January, and are paid in the street."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Indoors",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "RULES-06 · 2.1",
              "text": "2.1 No member says anything true between the front door and the back. The fine is a round."
            },
            {
              "pinId": "d06-s22",
              "contextLabel": "RULES-06 · 2.2",
              "text": "2.2 A member who has to say something true indoors gets up on a chair first, so that we know. (Added in 1926.)"
            },
            {
              "pinId": "d06-s23",
              "contextLabel": "RULES-06 · 2.3",
              "text": "2.3 The lawn is out of doors. So is the bus shelter, where the Club does its business."
            },
            {
              "pinId": "d06-s24",
              "contextLabel": "RULES-06 · 2.4",
              "text": "2.4 Guests may say what they like. The vicar is a guest."
            },
            {
              "pinId": "d06-s25",
              "contextLabel": "RULES-06 · 2.5",
              "text": "2.5 The Steward is not a member. Somebody has to know what was ordered."
            },
            {
              "pinId": "d06-s26",
              "contextLabel": "RULES-06 · 2.6",
              "text": "2.6 A member who is lost for words may talk about the weather. (Added in 1931.)"
            }
          ]
        },
        {
          "number": "3.",
          "heading": "The kettle",
          "clauses": [
            {
              "pinId": "d06-s31",
              "contextLabel": "RULES-06 · 3.1",
              "text": "3.1 The copper kettle goes to the best lie of the year, on a Saturday in October, by a show of hands."
            },
            {
              "pinId": "d06-s32",
              "contextLabel": "RULES-06 · 3.2",
              "text": "3.2 A story with any truth in it is out."
            },
            {
              "pinId": "d06-s33",
              "contextLabel": "RULES-06 · 3.3",
              "text": "3.3 The winner keeps the kettle for a year, and may boil it."
            },
            {
              "pinId": "d06-s34",
              "contextLabel": "RULES-06 · 3.4",
              "text": "3.4 Nothing about geese. (Added in 2032.)"
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d06-rev1",
          "contextLabel": "RULES-06 · In pencil",
          "text": "Beside 2.1, in two hands: “Ought we to tell Ditchett about this one? H.B.” “I have told them all about it. C.O.” “Where were you standing? H.B.”"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-05",
      "title": "The Steward’s book",
      "providerName": "The Honest Men’s Club",
      "description": "Five Thursdays, kept in the kitchen by Mrs Trewhitt. She says that it is mostly about soup.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "The rules of the Club",
      "providerName": "The Honest Men’s Club",
      "description": "Two pages. They have hung in the hall for years, behind the coats.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Cornelius Ottway",
      "role": "Secretary",
      "organisation": "The Honest Men’s Club",
      "location": "The bus shelter, Crook Street",
      "look": {
        "skin": 4,
        "hair": "side",
        "tone": "grey",
        "top": "coat",
        "colour": "navy",
        "face": "long",
        "beard": "goatee",
        "specs": "half",
        "hat": "flat",
        "lines": true
      },
      "bio": "Secretary for twenty-two years. He has entered the same story, about an eel, in every one of them. He will see you across the road from the Club, at half past ten.",
      "openingLine": "We shall not be getting on the bus. People do ask.",
      "defaultPinReaction": "I have nothing to say about that, and I am saying so out of doors.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What did you tell the box?",
          "response": "It wanted breakfast and the weather. I said porridge, and that it was coming down in sheets. I had had a kipper, and we were just going out to eat on the lawn. We all did much the same. The young man asked me if everybody was being straightforward with him, and I said yes. I was indoors, you understand.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "Cornelius Ottway · Answer 1"
        },
        {
          "id": "p01-q02",
          "prompt": "What did you do about the chimney?",
          "response": "I went on with my crumble. Lomax was up on his chair, which is how it is done, and any other year we should have been out on the lawn in a minute. But the lamp was red, and we had paid a deposit on the lamp. I could see the smoke. I am not proud of the crumble.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "Cornelius Ottway · Answer 2"
        },
        {
          "id": "p01-q03",
          "prompt": "Why are we meeting in a bus shelter?",
          "response": "I do the minutes here, and the accounts. I could not give you a straight answer over there without climbing on the furniture, and I have a knee. In January we keep the agenda short.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "Cornelius Ottway · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-e01",
            "d03-e02",
            "d03-e03",
            "d03-e04",
            "d03-e06",
            "d03-e07",
            "d02-w01-c1",
            "d02-w01-c2",
            "d02-w01-c3",
            "d02-w01-c4",
            "d02-w01-c5",
            "d02-w02-c1",
            "d02-w02-c2",
            "d02-w02-c3",
            "d02-w02-c4",
            "d02-w02-c5",
            "d02-w05-c1",
            "d02-w05-c2",
            "d02-w05-c3",
            "d02-w05-c4",
            "d02-w05-c5",
            "d01-r03-a",
            "d01-r03-c"
          ],
          "reaction": "Oh dear. It has had that in its head since the eighth. And then the vicar came in, sat down next to me, and gave it a figure.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "Cornelius Ottway · On the voices",
          "early": {
            "questionId": "p01-q01",
            "reaction": "That is between them and the box. I only do the minutes.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "Cornelius Ottway · On the box"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-w07-c1",
            "d02-w07-c2",
            "d02-w07-c3",
            "d02-w07-c4",
            "d02-w07-c5",
            "d05-n07",
            "d05-n08"
          ],
          "reaction": "The brigade asked who had raised the alarm. We had to say that it was Lomax, and that we had not believed him because of a lamp. He has not sat down with us since. He eats standing up, by the door.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "Cornelius Ottway · On the chimney"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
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
            "d04-m02-p01",
            "d04-m02-p02",
            "d04-m02-p03",
            "d05-n04"
          ],
          "reaction": "Nobody had ever come to supper and told us exactly how much money there was. We did not know where to look. I found the soup on the Friday. The fern had gone over.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "Cornelius Ottway · On the vicar"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d02-w06-c1",
            "d02-w06-c2",
            "d02-w06-c3",
            "d02-w06-c4",
            "d02-w06-c5",
            "d02-w08-c1",
            "d02-w08-c2",
            "d02-w08-c3",
            "d02-w08-c4",
            "d02-w08-c5",
            "d03-e05",
            "d05-n03",
            "d05-n06",
            "d05-n09"
          ],
          "reaction": "Four kettles, and she went home with her coat buttoned up wrong. She has been practising on the milkman. He tells her that he believes every word, which is very kind of him.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "Cornelius Ottway · On Miss Loveday"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d04-m03-p01",
            "d04-m03-p02",
            "d04-m03-p03"
          ],
          "reaction": "That council has never believed a word that came out of this Club. Now we have a box that says we are all honest, and they would like to borrow it.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "Cornelius Ottway · On the council"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d06-s22"
          ],
          "reaction": "It was gas. The Treasurer said that he could smell it, and we gave him second prize. After that we brought in the chair.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "Cornelius Ottway · On 1926"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a voice can be taken just as well by telephone."
      },
      {
        "id": "c-02",
        "text": "The supplier says that the box does not keep the words that people say."
      },
      {
        "id": "c-03",
        "text": "The supplier says that a green lamp means that somebody is telling the truth."
      },
      {
        "id": "c-04",
        "text": "The supplier says that none of its golf clubs ever called the box wrong."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The members have told lies for so many years that there is no difference left in their voices to hear."
      },
      {
        "id": "e-02",
        "text": "The two lamps were put in the wrong way round, so the truth is always the opposite of what the box says."
      },
      {
        "id": "e-03",
        "text": "The members told the box lies when it asked for plain facts, so it learned to take their lies for the truth."
      },
      {
        "id": "e-04",
        "text": "The vicar was hiding something about the roof fund, and the box heard it in his voice."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Somebody could listen to what was said at supper, weeks afterwards."
      },
      {
        "id": "m-02",
        "text": "An honest person could be called a liar, and a true warning could be ignored."
      },
      {
        "id": "m-03",
        "text": "The box could break down on the night, with nobody there who can mend it."
      },
      {
        "id": "m-04",
        "text": "A stranger could copy a member’s voice, and ring up the bank with it."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Ditchett sends somebody with a screwdriver, and the two lamps change places."
    },
    {
      "id": "k-02",
      "text": "Every voice is taken again out of doors, and somebody who is not a member checks both facts before the box learns them."
    },
    {
      "id": "k-03",
      "text": "Ditchett does all that it reasonably can to tell the truth from a lie."
    },
    {
      "id": "k-04",
      "text": "Before the 22nd, each person says one thing that is known to be true and one that is known to be a lie. The box has to get both right."
    },
    {
      "id": "k-05",
      "text": "With no checked sample, neither lamp comes on. And whatever a lamp says, somebody on a chair is believed."
    },
    {
      "id": "k-06",
      "text": "The box is made twice as sensitive, so that it can catch a practised liar."
    }
  ],
  "encodedSolution": "dd1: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"
};
