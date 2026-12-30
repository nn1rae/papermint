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
        "text": "Answered by Beatrix Sockett on Friday 1 August 2031. Edgewise looks after the members of fourteen lending libraries. Nine lend jigsaws, four lend cake tins, and one lends hats."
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
            "text": "It goes along the shelf, and steps over whatever a member cannot bear. Mostly that is windmills. You would be surprised how many windmills there are."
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
            "text": "They stay off"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Comment",
            "text": "Once you have taken a name off the list, that is that. Edgewise sends nothing to anybody who is not on it, however nicely they write."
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
            "text": "We have seven more"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Comment",
            "text": "It makes a copy every night, and keeps a week of them. We have never lost a member. We did lose Droitwich for an afternoon, but we do not do it that way any more."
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
            "text": "A member sees what is coming next, and nothing else. For a while they could leave a remark for whoever had the box after them. A lady in Frome told everybody what the picture was."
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
            "text": "The scales will say"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "FORM-01 · Q5 Comment",
            "text": "Every box has a weight. Put it on the scales, and Edgewise tells you how many pieces are in it. Please take off the lid first, and the cat."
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
            "text": "Whoever is at your desk"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "FORM-01 · Q6 Comment",
            "text": "It asks for their initials, and it keeps them. We have ended two family arguments that way, and started one."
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
      "title": "What Edgewise Has Down",
      "subtitle": "The members’ list at Thackway’s, 16 September to 7 October",
      "categoryLabel": "SYSTEM LOG",
      "date": "8 October 2031",
      "author": "Sockett Ltd",
      "systemName": "Edgewise",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "RECORD-05 · What This Covers",
        "text": "The list at Thackway’s from Tuesday 16 September to Tuesday 7 October 2031, with most of the labels left out. There is nothing down for Thursday 18, Friday 19 or Saturday 20 September. We take it that you were closed."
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
          "pinId": "d05-e03",
          "contextLabel": "RECORD-05 · Row 03",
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
          "contextLabel": "RECORD-05 · Row 04",
          "timestamp": "Sun 21 Sep, 11:40",
          "actor": "B. Sockett",
          "sourceIp": "Ormskirk",
          "action": "COPY PUT BACK",
          "target": "The list",
          "outcome": "DONE",
          "detail": "The one from Wed 17 Sep, 23:00. 619 members. Saints correct."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "RECORD-05 · Row 05",
          "timestamp": "Mon 22 Sep, 08:00",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "GOOD MORNING",
          "target": "The desk",
          "outcome": "SENT",
          "detail": "“Good morning. 619 members.”"
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "RECORD-05 · Row 06",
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
          "contextLabel": "RECORD-05 · Row 07",
          "timestamp": "Tue 23 Sep, 08:05",
          "actor": "Edgewise",
          "sourceIp": "Automatic",
          "action": "LABEL",
          "target": "Revd T. Wimbush",
          "outcome": "PRINTED",
          "detail": "No. 1,204, The Judgement of Paris. Likes the classics."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "RECORD-05 · Row 08",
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
          "contextLabel": "RECORD-05 · Row 09",
          "timestamp": "Fri 26 Sep, 11:15",
          "actor": "H. Thackway",
          "sourceIp": "Desk",
          "action": "LIKES",
          "target": "Revd T. Wimbush",
          "outcome": "CHANGED",
          "detail": "No unclothed persons."
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "RECORD-05 · Row 10",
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
          "contextLabel": "RECORD-05 · Row 11",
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
      "title": "Start with the Corners",
      "subtitle": "How to get on with Edgewise",
      "categoryLabel": "GUIDE",
      "date": "1 June 2031",
      "author": "Beatrix Sockett",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "GUIDE-06 · Version",
          "text": "Third. The second was in 500 pieces, for a joke, and nobody read it."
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
          "text": "Anybody with a desk and a list"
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
              "text": "1.1 To put a member on, type the name and your initials. Edgewise will not take one without the other."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "GUIDE-06 · Line 1.2",
              "text": "1.2 To take a member off, press OFF. It asks if you are sure, and then it asks again. This has saved at least one marriage. Then it prints a small card, to say goodbye."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Likes",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "GUIDE-06 · Line 2.1",
              "text": "2.1 Put down what each member cannot bear. The usual ones are windmills, clowns and sky."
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
              "text": "3.1 On parcel days Edgewise prints a label for every member who is due a box. It goes by the list as it is that morning."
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
              "text": "4.1 At eleven each night Edgewise copies the whole list. That is the names, the addresses, the likes, and the record of who did what."
            },
            {
              "pinId": "d06-s42",
              "contextLabel": "GUIDE-06 · Line 4.2",
              "text": "4.2 If the list goes wrong, we put back the last copy from before it went wrong. We put it back whole. We did once try to pick out the good bits, and that was Droitwich."
            },
            {
              "pinId": "d06-s43",
              "contextLabel": "GUIDE-06 · Line 4.3",
              "text": "4.3 Anything that you have done since that copy will have to be done again. We used to say so when we wrote to you. It worried people, so now we just say that it is mended."
            }
          ]
        },
        {
          "number": "5.",
          "heading": "Good morning",
          "clauses": [
            {
              "pinId": "d06-s51",
              "contextLabel": "GUIDE-06 · Line 5.1",
              "text": "5.1 Each morning at eight it tells you how many members you have. It is only being friendly."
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
      "title": "What Edgewise has down",
      "providerName": "Sockett Ltd",
      "description": "What was done to the members’ list at Thackway’s, and by whom, over three weeks in September and October.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "Start with the Corners",
      "providerName": "Sockett Ltd",
      "description": "The guide that comes with Edgewise. Thackway’s has a copy somewhere, and Humphrey is fairly sure that he knows where.",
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
