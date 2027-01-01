import type { CaseDefinition } from '../src/engine/types';

export const SHORT_28: CaseDefinition = {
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
  "id": "sockett-edgewise-2031",
  "title": "Norfolk Is Missing Again",
  "clientOrganisation": "Thackway’s Lending Library",
  "clientSector": "Jigsaws, lent by post since 1936",
  "supplierName": "Sockett Ltd",
  "proposedService": "Edgewise, which looks after the members, chooses what each one gets next and prints the labels",
  "dataHeldSummary": "The addresses of some 600 people, and what each of them cannot bear in a jigsaw",
  "contractValueSummary": "£380 a year",
  "decisionDeadlineSummary": "Friday 10 October 2031, 17:00",
  "briefLeadText": "We have lent out jigsaws by post since 1936, and we count every piece. In September we struck off Mr Quilter, who has had 212 jigsaws from us and has kept one piece of each. On Tuesday he sent back The Counties of England, which he should never have had, and Norfolk was not in it. Edgewise has looked after our members on trial since August. It says that, as far as it knows, he has never been away. My nephew Humphrey says that he took him off himself. Humphrey is a truthful boy, but he did once post his own lunch to a lady in Thirsk. The next parcels go on Tuesday. May I sign?",
  "managerName": "Dora Thackway",
  "managerRole": "Librarian",
  "places": [
    {
      "id": "place-01",
      "name": "Thackway’s",
      "kindLabel": "LIBRARY · 3,100 JIGSAWS",
      "city": "Little Cutting",
      "summary": "A tall shop with ladders in it. Every box has been done at least once by a Thackway, to be sure.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Sockett",
      "kindLabel": "SUPPLIER · LISTS FOR LENDERS",
      "city": "Ormskirk",
      "summary": "Two sisters and a cousin, over a hat shop. They used to do the football pools.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Questions about Edgewise",
      "subtitle": "Asked by Thackway’s, answered by Sockett",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "1 August 2031",
      "author": "Beatrix Sockett",
      "respondentOrg": "Sockett Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signed",
        "text": "Answered by Beatrix Sockett on Friday 1 August 2031. Edgewise looks after the members of fourteen lending libraries."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "Choosing",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 · Q1 Question",
            "text": "How does it choose what to send?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 · Q1 Answer",
            "text": "Whatever is next in turn"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 · Q1 Comment",
            "text": "Allocation follows shelf order and excludes the member’s recorded dislikes."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Striking off",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 · Q2 Question",
            "text": "What happens when we strike a member off?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 · Q2 Answer",
            "text": "Permanent removal"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Comment",
            "text": "Removal is permanent. No dispatch is made to anyone absent from the list."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "Copies",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "What if the list is lost?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "Seven backup copies"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Comment",
            "text": "The membership list is copied nightly. Seven daily copies are retained. No members have been lost."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Privacy",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 · Q4 Question",
            "text": "Can members find out about one another?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 · Q4 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 · Q4 Comment",
            "text": "Members can view only their next allocation. The facility to leave a message for the next recipient has been withdrawn."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Pieces",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "FORM-01 · Q5 Question",
            "text": "How will we know if a piece is missing?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "FORM-01 · Q5 Answer",
            "text": "Weight check"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "FORM-01 · Q5 Comment",
            "text": "Edgewise calculates the piece count from the registered box weight. Weigh without the lid."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Joining",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "FORM-01 · Q6 Question",
            "text": "Who can put a name on the list?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "FORM-01 · Q6 Answer",
            "text": "Desk staff"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "FORM-01 · Q6 Comment",
            "text": "Desk staff must enter their initials. These are retained with the entry."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "LETTERS-02",
      "title": "Letters In",
      "subtitle": "To the library, 22 September to 8 October",
      "categoryLabel": "LETTERS",
      "date": "8 October 2031",
      "author": "Kept by Dora Thackway",
      "messages": [
        {
          "messageId": "m01",
          "from": "Beatrix Sockett, Sockett Ltd",
          "to": "Dora Thackway",
          "sentAt": "22 September 2031, 09:10",
          "subject": "Street Albans",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "LETTERS-02 · Letter 1 Heading",
            "text": "Beatrix Sockett, Sockett Ltd to Dora Thackway, 22 September 2031, 09:10. Subject: Street Albans"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 1",
              "text": "On Thursday morning we taught Edgewise that St is short for Street. By Friday it was printing labels for Street Albans, Street Ives and Bury Street Edmunds. I have had a stiff note from a convent."
            },
            {
              "pinId": "d02-m01-p02",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 2",
              "text": "It was mended yesterday. You had 619 members on Wednesday night, and you have 619 this morning. Nobody has been lost, and we are rather proud of that."
            }
          ],
          "signature": "Beatrix Sockett"
        },
        {
          "messageId": "m02",
          "from": "Osgood Quilter",
          "to": "Miss Thackway and Mr Humphrey Thackway",
          "sentAt": "25 September 2031, by post",
          "subject": "With thanks",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "LETTERS-02 · Letter 2 Heading",
            "text": "Osgood Quilter to Miss Thackway and Mr Humphrey Thackway, 25 September 2031, by post. Subject: With thanks"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "LETTERS-02 · Letter 2, Paragraph 1",
              "text": "The Counties of England came this morning. I had not expected it, as I took your letter to be final. I have never been forgiven by post before. It was very well packed."
            },
            {
              "pinId": "d02-m02-p02",
              "contextLabel": "LETTERS-02 · Letter 2, Paragraph 2",
              "text": "I would rather not say anything yet about Norfolk."
            }
          ],
          "signature": "O. Quilter"
        },
        {
          "messageId": "m03",
          "from": "The Reverend Tristram Wimbush",
          "to": "Thackway’s",
          "sentAt": "26 September 2031, 10:30",
          "subject": "The three ladies",
          "headerPin": {
            "pinId": "d02-m03-h",
            "contextLabel": "LETTERS-02 · Letter 3 Heading",
            "text": "The Reverend Tristram Wimbush to Thackway’s, 26 September 2031, 10:30. Subject: The three ladies"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m03-p01",
              "contextLabel": "LETTERS-02 · Letter 3, Paragraph 1",
              "text": "I rang last Friday to ask for no more unclothed persons. Yesterday you sent me The Judgement of Paris, in a thousand pieces. There are three of them, and Mrs Rudkin had done most of two before I came in."
            },
            {
              "pinId": "d02-m03-p02",
              "contextLabel": "LETTERS-02 · Letter 3, Paragraph 2",
              "text": "She says that it would be a pity to stop now."
            }
          ],
          "signature": "Tristram Wimbush"
        },
        {
          "messageId": "m04",
          "from": "Thora Peverell",
          "to": "Thackway’s",
          "sentAt": "29 September 2031, 08:50",
          "subject": "I have moved",
          "headerPin": {
            "pinId": "d02-m04-h",
            "contextLabel": "LETTERS-02 · Letter 4 Heading",
            "text": "Thora Peverell to Thackway’s, 29 September 2031, 08:50. Subject: I have moved"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m04-p01",
              "contextLabel": "LETTERS-02 · Letter 4, Paragraph 1",
              "text": "I told you that I had moved. My jigsaw went to Spalding all the same. The people in my old house rang me last night. They had done it over the weekend, and they particularly liked the lighthouse. I had not known that there was a lighthouse."
            }
          ],
          "signature": "Thora Peverell (Mrs)"
        },
        {
          "messageId": "m05",
          "from": "Beatrix Sockett, Sockett Ltd",
          "to": "Dora Thackway",
          "sentAt": "8 October 2031, 15:20",
          "subject": "RE: Mr Quilter",
          "headerPin": {
            "pinId": "d02-m05-h",
            "contextLabel": "LETTERS-02 · Letter 5 Heading",
            "text": "Beatrix Sockett, Sockett Ltd to Dora Thackway, 8 October 2031, 15:20. Subject: RE: Mr Quilter"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m05-p01",
              "contextLabel": "LETTERS-02 · Letter 5, Paragraph 1",
              "text": "I have been through our record for Mr Quilter. Nobody has put him back. When a name goes on we keep the initials of whoever did it, and his are your father’s, off the old card, from 2009. As far as Edgewise knows, he has never been away."
            },
            {
              "pinId": "d02-m05-p02",
              "contextLabel": "LETTERS-02 · Letter 5, Paragraph 2",
              "text": "I hesitate to say this. It is an easy thing to mean to do, and then not do. I understand that there was once something about a lunch."
            }
          ],
          "signature": "Beatrix Sockett"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-03",
      "code": "DESK-03",
      "title": "The Desk Book",
      "subtitle": "Some days out of it, September and October",
      "categoryLabel": "DAY BOOK",
      "date": "8 October 2031",
      "author": "Humphrey Thackway",
      "meetingLocation": "The front desk, by the scales",
      "attendeesPin": {
        "pinId": "d03-who",
        "contextLabel": "DESK-03 · Kept By",
        "text": "Humphrey Thackway, in pencil, as he goes along. Aunt Dora reads it on Sundays, and puts in the commas."
      },
      "agendaItems": [
        {
          "heading": "Thursday 18 September",
          "entries": [
            {
              "pinId": "d03-s18-1",
              "contextLabel": "DESK-03 · Thursday 18 September, Line 1",
              "text": "Aunt Dora and I struck off Mr Quilter. He has had 212 jigsaws, and has kept one piece of each. She wrote the letter, and we both signed it."
            },
            {
              "pinId": "d03-s18-2",
              "contextLabel": "DESK-03 · Thursday 18 September, Line 2",
              "text": "Took him off in Edgewise at five past four. It asks if you are sure, and then it asks again. It said, “618 members.”"
            },
            {
              "pinId": "d03-s18-3",
              "contextLabel": "DESK-03 · Thursday 18 September, Line 3",
              "text": "Put a stamp in with the letter. Aunt Dora asked what it was for. I said that it must have stuck. Looked twice before I posted it, to see that it was the letter."
            }
          ]
        },
        {
          "heading": "Friday 19 September",
          "entries": [
            {
              "pinId": "d03-s19-1",
              "contextLabel": "DESK-03 · Friday 19 September, Line 1",
              "text": "The Vicar rang. No more unclothed persons, please, as his housekeeper does the edges. Put it in."
            },
            {
              "pinId": "d03-s19-2",
              "contextLabel": "DESK-03 · Friday 19 September, Line 2",
              "text": "All the labels say Street for Saint. One is for a Mr Street John Pettigrew, of Street Ives. We have no such person. Put his parcel behind the clock."
            }
          ]
        },
        {
          "heading": "Saturday 20 September",
          "entries": [
            {
              "pinId": "d03-s20-1",
              "contextLabel": "DESK-03 · Saturday 20 September, Line 1",
              "text": "Mrs Peverell has moved from Spalding to Kettering. Put in the new house. Miss Ormerod, who is new, does not do windmills. Put that in as well."
            }
          ]
        },
        {
          "heading": "Monday 22 September",
          "entries": [
            {
              "pinId": "d03-s22-1",
              "contextLabel": "DESK-03 · Monday 22 September, Line 1",
              "text": "Edgewise is itself again. It said, “Good morning. 619 members.” It is nice to be wished good morning."
            }
          ]
        },
        {
          "heading": "Tuesday 23 September",
          "entries": [
            {
              "pinId": "d03-s23-1",
              "contextLabel": "DESK-03 · Tuesday 23 September, Line 1",
              "text": "Forty-one parcels. Tobias did them all before school. He does not read the labels. He says that it slows him down."
            }
          ]
        },
        {
          "heading": "Friday 26 September",
          "entries": [
            {
              "pinId": "d03-s26-1",
              "contextLabel": "DESK-03 · Friday 26 September, Line 1",
              "text": "Letter from the Vicar. Put in “no unclothed persons” again. I must have dreamt the first time. I would rather that I had not."
            }
          ]
        },
        {
          "heading": "Monday 29 September",
          "entries": [
            {
              "pinId": "d03-s29-1",
              "contextLabel": "DESK-03 · Monday 29 September, Line 1",
              "text": "Mrs Peverell wrote. Put in Kettering again. Aunt Dora has bought me a diary."
            }
          ]
        },
        {
          "heading": "Tuesday 7 October",
          "entries": [
            {
              "pinId": "d03-o07-1",
              "contextLabel": "DESK-03 · Tuesday 7 October, Line 1",
              "text": "The Counties of England came back from Mr Quilter, beautifully packed. No Norfolk. I was sure that I had taken him off. But I was sure about the Vicar."
            }
          ]
        },
        {
          "heading": "Wednesday 8 October",
          "entries": [
            {
              "pinId": "d03-o08-1",
              "contextLabel": "DESK-03 · Wednesday 8 October, Line 1",
              "text": "Found a letter from Mr Quilter in the drawer marked Compliments. Nobody had thought to look in there."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d03-t1",
          "contextLabel": "DESK-03 · To Do 1",
          "text": "Norfolk. Ask him nicely."
        },
        {
          "pinId": "d03-t2",
          "contextLabel": "DESK-03 · To Do 2",
          "text": "Behind the clock: one parcel, for nobody."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "PIECES-04",
      "title": "The Book of Missing Pieces",
      "subtitle": "A few lines out of it, 1941 to now",
      "categoryLabel": "LOST PIECES",
      "date": "7 October 2031",
      "author": "Dora Thackway",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "PIECES-04 · Heading",
        "text": "Begun by my grandfather in 1936. We write a piece down on the day that we miss it. Since 2009 a good deal of it has been Mr Quilter, and I gave up putting in his one by one."
      },
      "columns": [
        "Date",
        "Jigsaw",
        "What has gone",
        "What we did"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "PIECES-04 · Row 01 Date",
              "text": "1941"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "PIECES-04 · Row 01 Jigsaw",
              "text": "No. 12, The Flying Scotsman"
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "PIECES-04 · Row 01 What has gone",
              "text": "The driver"
            },
            {
              "pinId": "d04-w01-c4",
              "contextLabel": "PIECES-04 · Row 01 What we did",
              "text": "“Called up,” Grandfather wrote. He was down the side of the sofa until 1946."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "PIECES-04 · Row 02 Date",
              "text": "April 1974"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "PIECES-04 · Row 02 Jigsaw",
              "text": "No. 88, The Counties of England"
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "PIECES-04 · Row 02 What has gone",
              "text": "Rutland"
            },
            {
              "pinId": "d04-w02-c4",
              "contextLabel": "PIECES-04 · Row 02 What we did",
              "text": "Abolished. Father took it out, and kept it in an envelope."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "PIECES-04 · Row 03 Date",
              "text": "1988"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "PIECES-04 · Row 03 Jigsaw",
              "text": "No. 340, A Basket of Kittens"
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "PIECES-04 · Row 03 What has gone",
              "text": "One face"
            },
            {
              "pinId": "d04-w03-c4",
              "contextLabel": "PIECES-04 · Row 03 What we did",
              "text": "Withdrawn. It was upsetting people."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "PIECES-04 · Row 04 Date",
              "text": "April 1997"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "PIECES-04 · Row 04 Jigsaw",
              "text": "No. 88, The Counties of England"
            },
            {
              "pinId": "d04-w04-c3",
              "contextLabel": "PIECES-04 · Row 04 What has gone",
              "text": "Nothing"
            },
            {
              "pinId": "d04-w04-c4",
              "contextLabel": "PIECES-04 · Row 04 What we did",
              "text": "Rutland was brought back, so Father put it in again. 39 of 39."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d04-w05-c1",
              "contextLabel": "PIECES-04 · Row 05 Date",
              "text": "2019"
            },
            {
              "pinId": "d04-w05-c2",
              "contextLabel": "PIECES-04 · Row 05 Jigsaw",
              "text": "No. 88, The Counties of England"
            },
            {
              "pinId": "d04-w05-c3",
              "contextLabel": "PIECES-04 · Row 05 What has gone",
              "text": "Norfolk"
            },
            {
              "pinId": "d04-w05-c4",
              "contextLabel": "PIECES-04 · Row 05 What we did",
              "text": "Mr Quilter. Father cut another out of a tea chest, by eye. It is a little on the large side."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d04-w06-c1",
              "contextLabel": "PIECES-04 · Row 06 Date",
              "text": "2024"
            },
            {
              "pinId": "d04-w06-c2",
              "contextLabel": "PIECES-04 · Row 06 Jigsaw",
              "text": "No. 57, Dogs at Cards"
            },
            {
              "pinId": "d04-w06-c3",
              "contextLabel": "PIECES-04 · Row 06 What has gone",
              "text": "The ace of spades"
            },
            {
              "pinId": "d04-w06-c4",
              "contextLabel": "PIECES-04 · Row 06 What we did",
              "text": "Not Mr Quilter. It was our own dog."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d04-w07-c1",
              "contextLabel": "PIECES-04 · Row 07 Date",
              "text": "18 September 2031"
            },
            {
              "pinId": "d04-w07-c2",
              "contextLabel": "PIECES-04 · Row 07 Jigsaw",
              "text": "212 jigsaws"
            },
            {
              "pinId": "d04-w07-c3",
              "contextLabel": "PIECES-04 · Row 07 What has gone",
              "text": "One piece of each"
            },
            {
              "pinId": "d04-w07-c4",
              "contextLabel": "PIECES-04 · Row 07 What we did",
              "text": "Mr Quilter. Struck off, by letter."
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d04-w08-c1",
              "contextLabel": "PIECES-04 · Row 08 Date",
              "text": "7 October 2031"
            },
            {
              "pinId": "d04-w08-c2",
              "contextLabel": "PIECES-04 · Row 08 Jigsaw",
              "text": "No. 88, The Counties of England"
            },
            {
              "pinId": "d04-w08-c3",
              "contextLabel": "PIECES-04 · Row 08 What has gone",
              "text": "Norfolk, the new one"
            },
            {
              "pinId": "d04-w08-c4",
              "contextLabel": "PIECES-04 · Row 08 What we did",
              "text": "Mr Quilter. It was sent to him on 23 September. I do not know how."
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-05",
      "code": "RECORD-05",
      "title": "Edgewise activity log",
      "subtitle": "Thackway’s, 16 September to 7 October",
      "categoryLabel": "SYSTEM LOG",
      "date": "8 October 2031",
      "author": "Sockett Ltd",
      "systemName": "Edgewise",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "RECORD-05 · What This Covers",
        "text": "Thackway’s membership list, 16 September–7 October 2031. Sample of label records included. No entries in this list for 18–20 September."
      },
      "entries": [
        {
          "pinId": "d05-e01",
          "contextLabel": "RECORD-05 · Row 01",
          "timestamp": "Tue 16 Sep, 09:05",
          "actor": "D. Thackway",
          "sourceIp": "Desk",
          "action": "PUT ON",
          "target": "Miss P. Ormerod",
          "outcome": "ADDED",
          "detail": "Initials D.T. 619 members."
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "RECORD-05 · Row 02",
          "timestamp": "Tue 16 Sep, 10:30",
          "actor": "Scales",
          "sourceIp": "Packing table",
          "action": "BACK",
          "target": "Mr O. Quilter",
          "outcome": "SHORT",
          "detail": "No. 902, Swans at Evening. 499 of 500."
        },
        {
          "pinId": "d05-e12",
          "contextLabel": "RECORD-05 · Row 03",
          "timestamp": "Tue 16 Sep, 23:00",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "COPY",
          "target": "The list",
          "outcome": "KEPT",
          "detail": "619 members."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "RECORD-05 · Row 04",
          "timestamp": "Wed 17 Sep, 23:00",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "COPY",
          "target": "The list",
          "outcome": "KEPT",
          "detail": "619 members."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "RECORD-05 · Row 05",
          "timestamp": "Sun 21 Sep, 11:40",
          "actor": "B. Sockett",
          "sourceIp": "Ormskirk",
          "action": "COPY PUT BACK",
          "target": "The list",
          "outcome": "DONE",
          "detail": "Source 17 Sep 23:00. Members 619. Saints verified."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "RECORD-05 · Row 06",
          "timestamp": "Mon 22 Sep, 08:00",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "GOOD MORNING",
          "target": "The desk",
          "outcome": "SENT",
          "detail": "“Good morning. 619 members.”"
        },
        {
          "pinId": "d05-e13",
          "contextLabel": "RECORD-05 · Row 07",
          "timestamp": "Mon 22 Sep, 23:00",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "COPY",
          "target": "The list",
          "outcome": "KEPT",
          "detail": "619 members."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "RECORD-05 · Row 08",
          "timestamp": "Tue 23 Sep, 08:05",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "LABEL",
          "target": "Mr O. Quilter",
          "outcome": "PRINTED",
          "detail": "No. 88, The Counties of England. Next in turn."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "RECORD-05 · Row 09",
          "timestamp": "Tue 23 Sep, 08:05",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "LABEL",
          "target": "Revd T. Wimbush",
          "outcome": "PRINTED",
          "detail": "No. 1,204, The Judgement of Paris. Preference: classics."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "RECORD-05 · Row 10",
          "timestamp": "Tue 23 Sep, 08:06",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "LABEL",
          "target": "Mrs T. Peverell",
          "outcome": "PRINTED",
          "detail": "No. 310, Harbour with Lighthouse. To Spalding."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "RECORD-05 · Row 11",
          "timestamp": "Fri 26 Sep, 11:15",
          "actor": "H. Thackway",
          "sourceIp": "Desk",
          "action": "LIKES",
          "target": "Revd T. Wimbush",
          "outcome": "CHANGED",
          "detail": "No unclothed persons."
        },
        {
          "pinId": "d05-e14",
          "contextLabel": "RECORD-05 · Row 12",
          "timestamp": "Fri 26 Sep, 23:00",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "COPY",
          "target": "The list",
          "outcome": "KEPT",
          "detail": "619 members."
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "RECORD-05 · Row 13",
          "timestamp": "Mon 29 Sep, 09:40",
          "actor": "H. Thackway",
          "sourceIp": "Desk",
          "action": "ADDRESS",
          "target": "Mrs T. Peverell",
          "outcome": "CHANGED",
          "detail": "Spalding to Kettering."
        },
        {
          "pinId": "d05-e11",
          "contextLabel": "RECORD-05 · Row 14",
          "timestamp": "Tue 7 Oct, 10:15",
          "actor": "Scales",
          "sourceIp": "Packing table",
          "action": "BACK",
          "target": "Mr O. Quilter",
          "outcome": "SHORT",
          "detail": "No. 88, The Counties of England. 38 of 39."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "GUIDE-06",
      "title": "Edgewise operating guide",
      "subtitle": "Membership and dispatch procedures",
      "categoryLabel": "GUIDE",
      "date": "1 June 2031",
      "author": "Beatrix Sockett",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "GUIDE-06 · Version",
          "text": "Edition 3"
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "GUIDE-06 · Looked After By",
          "text": "Beatrix Sockett, Sockett Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "GUIDE-06 · Looked At Again",
          "text": "Every June"
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "GUIDE-06 · Who It Is For",
          "text": "Membership desk staff"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Members",
          "clauses": [
            {
              "pinId": "d06-s11",
              "contextLabel": "GUIDE-06 · Line 1.1",
              "text": "1.1 Enter the member’s name and operator initials. Both fields are mandatory."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "GUIDE-06 · Line 1.2",
              "text": "1.2 Select OFF to remove a member. Confirm twice. Edgewise prints a closure card."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Preferences",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "GUIDE-06 · Line 2.1",
              "text": "2.1 Record the subjects excluded by each member. Common entries include windmills, clowns and sky."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Labels",
          "clauses": [
            {
              "pinId": "d06-s31",
              "contextLabel": "GUIDE-06 · Line 3.1",
              "text": "3.1 On dispatch days Edgewise prints a label for each member due a box, using that morning’s list."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Copies",
          "clauses": [
            {
              "pinId": "d06-s41",
              "contextLabel": "GUIDE-06 · Line 4.1",
              "text": "4.1 At 23:00 Edgewise copies the entire list including names, addresses, preferences and activity history."
            },
            {
              "pinId": "d06-s42",
              "contextLabel": "GUIDE-06 · Line 4.2",
              "text": "4.2 In the event of a list error, restore the most recent copy preceding the error in full. Partial restoration has been discontinued."
            },
            {
              "pinId": "d06-s43",
              "contextLabel": "GUIDE-06 · Line 4.3",
              "text": "4.3 Repeat all changes made after the copy date. The standard completion notice confirms restoration only."
            }
          ]
        },
        {
          "number": "5.",
          "heading": "Daily report",
          "clauses": [
            {
              "pinId": "d06-s51",
              "contextLabel": "GUIDE-06 · Line 5.1",
              "text": "5.1 The membership total is issued daily at 08:00."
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
      "title": "Edgewise activity log",
      "providerName": "Sockett Ltd",
      "description": "What was done to the members’ list at Thackway’s, and by whom, over three weeks in September and October.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "Edgewise operating guide",
      "providerName": "Sockett Ltd",
      "description": "List maintenance, parcel labels, copies and daily totals.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Osgood Quilter",
      "role": "Former member, no. 1,127",
      "organisation": "Struck off",
      "location": "At his dining table, which is in use",
      "look": {
        "skin": 4,
        "hair": "side",
        "tone": "white",
        "top": "suit",
        "colour": "black",
        "face": "long",
        "beard": "moustache",
        "lines": true
      },
      "bio": "Buried four thousand people in forty-one years, and was never late for one of them. Lives alone, with a good light.",
      "openingLine": "Do come in. I am very sorry for your loss. It is Norfolk, I think?",
      "defaultPinReaction": "I would rather not say. In my work, one learnt when not to.",
      "ownWork": {
        "sourceOrPinIds": [
          "d02-m02-h",
          "d02-m02-p01",
          "d02-m02-p02"
        ],
        "reaction": "Yes, I wrote that. I did a draft first. One should, for a thank-you."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Why do you keep one piece of each?",
          "response": "I was an undertaker for forty-one years. Everything that I did was finished by half past three. When I retired my sister gave me Lake Windermere, in five hundred pieces. I got down to the last one, and I found that I could not do it. I put it in a tin. After that it did not seem fair on the others.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Osgood Quilter on Keeping a Piece"
        },
        {
          "id": "p01-q02",
          "prompt": "Did you ask them to have you back?",
          "response": "No. They had both signed the letter, and there was a little card in with it, out of the machine. “Goodbye, Mr O. Quilter. 18 September, 16:05.” I have ordered a good many cards, and I never saw one with the time on. I took up the piano. A week later the Counties of England came to the door. I thought that it was mercy.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Osgood Quilter on Coming Back"
        },
        {
          "id": "p01-q03",
          "prompt": "What did the parcel say about it?",
          "response": "There was a label with my name on it, and inside there was England. I looked through the box for a note. I wrote to thank them, and nobody answered, so I took it that they were embarrassed. People often are, when they have been kind.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Osgood Quilter on What Was in the Parcel"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d04-w05-c1",
            "d04-w05-c2",
            "d04-w05-c3",
            "d04-w05-c4",
            "d04-w08-c1",
            "d04-w08-c2",
            "d04-w08-c3",
            "d04-w08-c4",
            "d03-o07-1",
            "d05-e11"
          ],
          "reaction": "I have both of them. The first is the better Norfolk. But somebody cut the second one by hand, and he did the coast from memory. I did mean to send that one home. I got as far as the envelope.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Osgood Quilter shown Norfolk",
          "early": {
            "questionId": "p01-q01",
            "reaction": "It is a low sort of county. One can see a very long way in it.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Osgood Quilter first shown Norfolk"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d04-head",
            "d04-w07-c1",
            "d04-w07-c2",
            "d04-w07-c3",
            "d04-w07-c4",
            "d05-e02",
            "d03-s18-1"
          ],
          "reaction": "There are 213 now, with the new Norfolk. I only ever keep the last one, and most people leave the sky until last. So do I. One wet Sunday I laid them all out on this table, and they fitted. I am told that they should not. It is a very large sky, with Norfolk under it, twice.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Osgood Quilter shown the Two Hundred and Twelve"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d03-s18-3"
          ],
          "reaction": "It was first class. I had it on the mantelpiece for a week. Then the parcel came, and I used it to thank them.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Osgood Quilter shown the Stamp"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d02-m05-p01",
            "d02-m05-p02"
          ],
          "reaction": "Never been away? I have their letter in the bureau. I have buried people with less paper.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Osgood Quilter shown What Edgewise Knows"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d02-m03-p01",
            "d02-m03-p02",
            "d03-s19-1",
            "d05-e07"
          ],
          "reaction": "I had that one in 2016. I kept a small cloud. I should like it noted that there was a choice.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Osgood Quilter shown the Vicar’s Jigsaw"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d05-e06",
            "d06-s31"
          ],
          "reaction": "So it only knew that I was due. I had thought that I was forgiven, and I was next.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Osgood Quilter shown the Label"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d05-e04",
            "d06-s42",
            "d06-s43"
          ],
          "reaction": "On that Wednesday I was a member, and I had been one for twenty-two years. Their letter came on the Friday. I would give a good deal, some weeks, to be put back to the Wednesday.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Osgood Quilter shown the Copy"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a member who has been struck off stays off."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it has never lost a member."
      },
      {
        "id": "c-03",
        "text": "The supplier says that members cannot find out about one another."
      },
      {
        "id": "c-04",
        "text": "The supplier says that its scales can tell when a piece is missing."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Humphrey meant to take Mr Quilter off, and never did, so he was on the list all the time."
      },
      {
        "id": "e-02",
        "text": "Somebody at the library felt sorry for Mr Quilter, and put his name on again."
      },
      {
        "id": "e-03",
        "text": "An older copy of the list was put back after Mr Quilter had been struck off, and he came back with it."
      },
      {
        "id": "e-04",
        "text": "Mr Quilter wrote to the supplier, which let him in again without asking the library."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A member could drop off the list, and never be sent another jigsaw."
      },
      {
        "id": "m-02",
        "text": "What the library has put right could go wrong again, with nobody there any the wiser."
      },
      {
        "id": "m-03",
        "text": "One member could learn where another one lives, and what they cannot bear."
      },
      {
        "id": "m-04",
        "text": "A jigsaw could go out a piece short, and the next member would get the blame."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Edgewise makes a copy of the list at noon as well, so that there are two every day."
    },
    {
      "id": "k-02",
      "text": "Before Tuesday’s labels are printed, everything in our desk book for 18, 19 and 20 September goes into Edgewise again, and two of us check it."
    },
    {
      "id": "k-03",
      "text": "Only Miss Thackway can strike a member off, with a password of her own."
    },
    {
      "id": "k-04",
      "text": "If an older copy of the list is ever put back, Sockett tells us that day which night it is from. No label is printed until we have put in what we have done since."
    },
    {
      "id": "k-05",
      "text": "Before we sign, we take off a member whom we have made up, and Sockett puts back the copy from the night before. We put in our changes, and see that no label is printed for them."
    },
    {
      "id": "k-06",
      "text": "Sockett takes every care of our list, and tells us promptly about anything important."
    }
  ],
  "encodedSolution": "dd1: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"
};
