import type { CaseDefinition } from '../src/engine/types';

export const SHORT_18: CaseDefinition = {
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
  "id": "wickersedge-2028",
  "title": "The Cat Is on the Payroll",
  "clientOrganisation": "Hankerby Museum of String",
  "clientSector": "Museum of string, twine and knots",
  "supplierName": "Wickersedge Payroll Bureau Ltd",
  "proposedService": "Brownpacket, which works out the pay each month and sends it to the bank",
  "dataHeldSummary": "The names, addresses, pay and bank details of 11 people, and one line for fish",
  "contractValueSummary": "£1,140 a year",
  "decisionDeadlineSummary": "Friday 18 August 2028, 17:00",
  "briefLeadText": "You will smell us before you see us. It is tar, mostly, and jute, and rain. For years I did the museum’s pay on my kitchen table, among the marmalade. Wickersedge has done it on trial since April, and it has made one mistake, which came back in a bread bag. We are eleven people and a cat. The cat has had a staff number since 1987. Blanche Ottaway, our treasurer, asks that somebody other than Blanche looks at all this before I sign. The August run is on Wednesday. May I?",
  "managerName": "Osbert Twinnery",
  "managerRole": "Director",
  "places": [
    {
      "id": "place-01",
      "name": "Hankerby",
      "kindLabel": "MUSEUM · FOUR ROOMS OF STRING",
      "city": "Hankerby",
      "summary": "It has the largest ball of string in the county, and the second largest.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Wickersedge",
      "kindLabel": "SUPPLIER · PAYROLL BUREAU",
      "city": "Huddersfield",
      "summary": "It pays 6,200 people for other people.",
      "tileAccent": "mint"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Questions for a Payroll Bureau",
      "subtitle": "Asked by the museum, answered by Wickersedge",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "9 August 2028",
      "author": "Georgina Placket",
      "respondentOrg": "Wickersedge Payroll Bureau Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signed",
        "text": "Answered by Georgina Placket, client manager, on Wednesday 9 August 2028."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "BEFORE PAYDAY",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 · Q1 Question",
            "text": "Does anybody here look at the pay before it goes out?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 · Q1 Answer",
            "text": "Yes. A senior member of your own staff approves every run before anybody is paid."
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 · Q1 Note",
            "text": "All four of your runs were approved on the day we asked. Each request had the month’s largest change on its top line. We have never paid anybody late."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "BANK DETAILS",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 · Q2 Question",
            "text": "What do you do if somebody writes in with a new bank account?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 · Q2 Answer",
            "text": "We ring that person, on the number that we already hold, before we change anything."
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Note",
            "text": "We did it in May for your housekeeper. She was up a ladder. We rang again at four."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "THE KEEPER",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "What have you done about the Keeper of Mice?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "The Keeper is not on the payroll as a person. It is an expense of £13.00 a month, and we do not report it to HMRC as anybody’s wages."
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Note",
            "text": "Our expenses desk looks after that line. They have asked for a photograph."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "MISTAKES",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 · Q4 Question",
            "text": "What happens when you get something wrong?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 · Q4 Answer",
            "text": "We correct the record on the day that we are told, and the change goes to HMRC in our next report."
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 · Q4 Note",
            "text": "There has been one, in July. We do need to be told."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "LIST-02",
      "title": "Staff List",
      "subtitle": "Hankerby Museum of String",
      "categoryLabel": "STAFF LIST",
      "date": "7 August 2028",
      "author": "Osbert Twinnery",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "LIST-02 · Heading",
        "text": "Everybody with a staff number, by surname. Volunteers are not on it, or I would have to pay Blanche. O.T."
      },
      "columns": [
        "No.",
        "Name",
        "What they do",
        "Started",
        "Pay"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "LIST-02 · Row 01 No.",
              "text": "No. 11"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "LIST-02 · Row 01 Name",
              "text": "Len Cudworthy"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "LIST-02 · Row 01 What They Do",
              "text": "Gutters and downpipes, once a month"
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "LIST-02 · Row 01 Started",
              "text": "5 March 2007"
            },
            {
              "pinId": "d02-w01-c5",
              "contextLabel": "LIST-02 · Row 01 Pay",
              "text": "£16 an hour"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "LIST-02 · Row 02 No.",
              "text": "No. 4"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "LIST-02 · Row 02 Name",
              "text": "Ravel"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "LIST-02 · Row 02 What They Do",
              "text": "Keeper of Mice. Nights, mostly"
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "LIST-02 · Row 02 Started",
              "text": "1 April 1987"
            },
            {
              "pinId": "d02-w02-c5",
              "contextLabel": "LIST-02 · Row 02 Pay",
              "text": "£3 a week"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "LIST-02 · Row 03 No.",
              "text": "No. 8"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "LIST-02 · Row 03 Name",
              "text": "Osbert Twinnery"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "LIST-02 · Row 03 What They Do",
              "text": "Director. Smells the new arrivals"
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "LIST-02 · Row 03 Started",
              "text": "4 May 1999"
            },
            {
              "pinId": "d02-w03-c5",
              "contextLabel": "LIST-02 · Row 03 Pay",
              "text": "£2,650 a month"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "LIST-02 · Row 04 No.",
              "text": "No. 6"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "LIST-02 · Row 04 Name",
              "text": "Gwenda Umpleby"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "LIST-02 · Row 04 What They Do",
              "text": "Housekeeper. Does the high dusting and buys the fish"
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "LIST-02 · Row 04 Started",
              "text": "9 September 1996"
            },
            {
              "pinId": "d02-w04-c5",
              "contextLabel": "LIST-02 · Row 04 Pay",
              "text": "£1,240 a month"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "LIST-02 · Row 05 No.",
              "text": "No. 5"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "LIST-02 · Row 05 Name",
              "text": "Jabez Unthank"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "LIST-02 · Row 05 What They Do",
              "text": "Walks the rope on the second Sunday of the month, to show how it was done"
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "LIST-02 · Row 05 Started",
              "text": "2 July 1989"
            },
            {
              "pinId": "d02-w05-c5",
              "contextLabel": "LIST-02 · Row 05 Pay",
              "text": "£96 a month"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d02-w06-c1",
              "contextLabel": "LIST-02 · Row 06 No.",
              "text": "No. 18"
            },
            {
              "pinId": "d02-w06-c2",
              "contextLabel": "LIST-02 · Row 06 Name",
              "text": "Gideon Uttley"
            },
            {
              "pinId": "d02-w06-c3",
              "contextLabel": "LIST-02 · Row 06 What They Do",
              "text": "Grows the flax behind the car park"
            },
            {
              "pinId": "d02-w06-c4",
              "contextLabel": "LIST-02 · Row 06 Started",
              "text": "12 April 2021"
            },
            {
              "pinId": "d02-w06-c5",
              "contextLabel": "LIST-02 · Row 06 Pay",
              "text": "£640 a month"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d02-w07-c1",
              "contextLabel": "LIST-02 · Row 07 No.",
              "text": "No. 13"
            },
            {
              "pinId": "d02-w07-c2",
              "contextLabel": "LIST-02 · Row 07 Name",
              "text": "Keith Venner"
            },
            {
              "pinId": "d02-w07-c3",
              "contextLabel": "LIST-02 · Row 07 What They Do",
              "text": "Front desk, weekends"
            },
            {
              "pinId": "d02-w07-c4",
              "contextLabel": "LIST-02 · Row 07 Started",
              "text": "18 May 2013"
            },
            {
              "pinId": "d02-w07-c5",
              "contextLabel": "LIST-02 · Row 07 Pay",
              "text": "£420 a month"
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d02-w08-c1",
              "contextLabel": "LIST-02 · Row 08 No.",
              "text": "No. 16"
            },
            {
              "pinId": "d02-w08-c2",
              "contextLabel": "LIST-02 · Row 08 Name",
              "text": "Stanley Wharfe"
            },
            {
              "pinId": "d02-w08-c3",
              "contextLabel": "LIST-02 · Row 08 What They Do",
              "text": "Runs the twine machine at two o’clock, and sweeps up the thrums, which are the ends"
            },
            {
              "pinId": "d02-w08-c4",
              "contextLabel": "LIST-02 · Row 08 Started",
              "text": "6 June 2016"
            },
            {
              "pinId": "d02-w08-c5",
              "contextLabel": "LIST-02 · Row 08 Pay",
              "text": "£1,120 a month"
            }
          ]
        },
        {
          "rowId": "row-09",
          "cells": [
            {
              "pinId": "d02-w09-c1",
              "contextLabel": "LIST-02 · Row 09 No.",
              "text": "No. 14"
            },
            {
              "pinId": "d02-w09-c2",
              "contextLabel": "LIST-02 · Row 09 Name",
              "text": "Pearl Wigglesworth"
            },
            {
              "pinId": "d02-w09-c3",
              "contextLabel": "LIST-02 · Row 09 What They Do",
              "text": "Tea room. Ties up every cake box with a knot of her own"
            },
            {
              "pinId": "d02-w09-c4",
              "contextLabel": "LIST-02 · Row 09 Started",
              "text": "1 September 2014"
            },
            {
              "pinId": "d02-w09-c5",
              "contextLabel": "LIST-02 · Row 09 Pay",
              "text": "£980 a month"
            }
          ]
        },
        {
          "rowId": "row-10",
          "cells": [
            {
              "pinId": "d02-w10-c1",
              "contextLabel": "LIST-02 · Row 10 No.",
              "text": "No. 12"
            },
            {
              "pinId": "d02-w10-c2",
              "contextLabel": "LIST-02 · Row 10 Name",
              "text": "Maisie Wimpenny"
            },
            {
              "pinId": "d02-w10-c3",
              "contextLabel": "LIST-02 · Row 10 What They Do",
              "text": "Front desk. Opens the post"
            },
            {
              "pinId": "d02-w10-c4",
              "contextLabel": "LIST-02 · Row 10 Started",
              "text": "7 February 2011"
            },
            {
              "pinId": "d02-w10-c5",
              "contextLabel": "LIST-02 · Row 10 Pay",
              "text": "£1,050 a month"
            }
          ]
        },
        {
          "rowId": "row-11",
          "cells": [
            {
              "pinId": "d02-w11-c1",
              "contextLabel": "LIST-02 · Row 11 No.",
              "text": "No. 9"
            },
            {
              "pinId": "d02-w11-c2",
              "contextLabel": "LIST-02 · Row 11 Name",
              "text": "Ursula Yarwood"
            },
            {
              "pinId": "d02-w11-c3",
              "contextLabel": "LIST-02 · Row 11 What They Do",
              "text": "Unpicker. Undoes what people send us, and writes down how it was tied"
            },
            {
              "pinId": "d02-w11-c4",
              "contextLabel": "LIST-02 · Row 11 Started",
              "text": "11 October 2004"
            },
            {
              "pinId": "d02-w11-c5",
              "contextLabel": "LIST-02 · Row 11 Pay",
              "text": "£1,480 a month"
            }
          ]
        },
        {
          "rowId": "row-12",
          "cells": [
            {
              "pinId": "d02-w12-c1",
              "contextLabel": "LIST-02 · Row 12 No.",
              "text": "No. 17"
            },
            {
              "pinId": "d02-w12-c2",
              "contextLabel": "LIST-02 · Row 12 Name",
              "text": "Primrose Yelland"
            },
            {
              "pinId": "d02-w12-c3",
              "contextLabel": "LIST-02 · Row 12 What They Do",
              "text": "Schools. Has taught 9,000 children the reef knot"
            },
            {
              "pinId": "d02-w12-c4",
              "contextLabel": "LIST-02 · Row 12 Started",
              "text": "4 September 2017"
            },
            {
              "pinId": "d02-w12-c5",
              "contextLabel": "LIST-02 · Row 12 Pay",
              "text": "£1,310 a month"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "LOG-03",
      "title": "Pay Run Record",
      "subtitle": "Hankerby, April to August 2028",
      "categoryLabel": "SYSTEM LOG",
      "date": "9 August 2028",
      "author": "Wickersedge Payroll Bureau Ltd",
      "systemName": "Brownpacket",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Every pay run, change and correction for Hankerby since the trial began. A run is one month’s pay for everybody. Once it is released, it goes to the bank."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "Fri 21 Apr, 09:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "ASK",
          "target": "Approver on file",
          "outcome": "SENT",
          "detail": "April run. 12 lines, £11,247.00."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "Fri 21 Apr, 12:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "RELEASE",
          "target": "April run",
          "outcome": "APPROVED",
          "detail": "No STOP by 12:00. Payday Fri 28 April."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "Tue 16 May, 14:05",
          "actor": "Bank desk",
          "sourceIp": "Wickersedge",
          "action": "CALL",
          "target": "Staff no. 6",
          "outcome": "NO ANSWER",
          "detail": "New bank account. Rang the number that we hold. Will ring again at four."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Tue 16 May, 16:00",
          "actor": "Bank desk",
          "sourceIp": "Wickersedge",
          "action": "CALL",
          "target": "Staff no. 6",
          "outcome": "CHECKED",
          "detail": "Rang again. She confirmed it. Account changed."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Tue 23 May, 09:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "ASK",
          "target": "Approver on file",
          "outcome": "SENT",
          "detail": "May run. 12 lines, £11,247.00."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "Tue 23 May, 12:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "RELEASE",
          "target": "May run",
          "outcome": "APPROVED",
          "detail": "No STOP by 12:00. Payday Wed 31 May."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "Fri 23 Jun, 09:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "ASK",
          "target": "Approver on file",
          "outcome": "SENT",
          "detail": "June run. 12 lines, £11,247.00."
        },
        {
          "pinId": "d03-e08",
          "contextLabel": "LOG-03 · Row 08",
          "timestamp": "Fri 23 Jun, 12:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "RELEASE",
          "target": "June run",
          "outcome": "APPROVED",
          "detail": "No STOP by 12:00. Payday Fri 30 June."
        },
        {
          "pinId": "d03-e09",
          "contextLabel": "LOG-03 · Row 09",
          "timestamp": "Mon 24 Jul, 09:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "ASK",
          "target": "Approver on file",
          "outcome": "SENT",
          "detail": "July run. 12 lines, £13,479.00."
        },
        {
          "pinId": "d03-e10",
          "contextLabel": "LOG-03 · Row 10",
          "timestamp": "Mon 24 Jul, 12:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "RELEASE",
          "target": "July run",
          "outcome": "APPROVED",
          "detail": "No STOP by 12:00. Payday Mon 31 July."
        },
        {
          "pinId": "d03-e11",
          "contextLabel": "LOG-03 · Row 11",
          "timestamp": "Wed 2 Aug, 11:20",
          "actor": "Hankerby",
          "sourceIp": "Wickersedge",
          "action": "REPORT",
          "target": "Staff no. 11",
          "outcome": "RECEIVED",
          "detail": "The museum rang. July hours are wrong."
        },
        {
          "pinId": "d03-e12",
          "contextLabel": "LOG-03 · Row 12",
          "timestamp": "Wed 2 Aug, 15:10",
          "actor": "Pay desk",
          "sourceIp": "Wickersedge",
          "action": "CORRECT",
          "target": "Staff no. 11",
          "outcome": "DONE",
          "detail": "Hours corrected. The change goes in our next report to HMRC."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "MINS-04",
      "title": "The Trustees Meet",
      "subtitle": "Hankerby Museum of String",
      "categoryLabel": "MINUTES",
      "date": "10 August 2028",
      "author": "Honor Vickery",
      "meetingLocation": "Room Two, beside the Second Largest Ball",
      "attendeesPin": {
        "pinId": "d04-who",
        "contextLabel": "MINS-04 · Present",
        "text": "Honor Vickery in the chair. Blanche Ottaway, Godfrey Wadge and Osbert Twinnery. Ravel was on the agenda, and could not be moved."
      },
      "agendaItems": [
        {
          "heading": "Item 1. New arrivals",
          "entries": [
            {
              "pinId": "d04-n01",
              "contextLabel": "MINS-04 · New Arrivals",
              "text": "A hank of brown cord went round the table. The Director smelled it, and said hemp, tarred, about 1880, kept for some years near kippers. The label inside said 1881. He asked us to minute that he had not seen the label."
            }
          ]
        },
        {
          "heading": "Item 2. Pay",
          "entries": [
            {
              "pinId": "d04-n02",
              "contextLabel": "MINS-04 · Pay, Line 1",
              "text": "Blanche Ottaway made three points. One: Len Cudworthy does the same gutters every month, and it takes him 15.5 hours, and her timesheet said so. Two: at £16 an hour, that is £248. Three: for July he was put down for £2,480."
            },
            {
              "pinId": "d04-n03",
              "contextLabel": "MINS-04 · Pay, Line 2",
              "text": "He came in on Wednesday 2 August with the extra in a bread bag, all of it that had reached him, and asked for a receipt. Some had gone to HMRC, and Wickersedge is putting that right. He said: “I have done your gutters. I have not done them that well.”"
            },
            {
              "pinId": "d04-n04",
              "contextLabel": "MINS-04 · Pay, Line 3",
              "text": "The Director thanked Blanche Ottaway for seeing to the approvals every month. She looked surprised, smiled, and thanked him."
            }
          ]
        },
        {
          "heading": "Item 3. The Keeper",
          "entries": [
            {
              "pinId": "d04-n05",
              "contextLabel": "MINS-04 · The Keeper, Line 1",
              "text": "Godfrey Wadge, who is new, asked why we pay a cat. The Chair read out the minute of 1 April 1987: “That the Keeper of Mice be paid £3 a week, in fish. The Post Office has paid its cats since 1868.”"
            },
            {
              "pinId": "d04-n06",
              "contextLabel": "MINS-04 · The Keeper, Line 2",
              "text": "Blanche Ottaway said that £3 a week is £13.00 a month. It goes to Gwenda Umpleby, on top of her own pay, and she buys the fish. The fishmonger’s receipts come to £13.00 every month. He knows when to stop."
            },
            {
              "pinId": "d04-n07",
              "contextLabel": "MINS-04 · The Keeper, Line 3",
              "text": "Godfrey Wadge asked how a cat can have worked here for 41 years. The Chair said that the answer is on the card over his basket."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-a01",
          "contextLabel": "MINS-04 · Action 1",
          "text": "Blanche Ottaway to keep the bread bag, for the file."
        },
        {
          "pinId": "d04-a02",
          "contextLabel": "MINS-04 · Action 2",
          "text": "The Director to measure the Second Largest Ball. It may have grown."
        },
        {
          "pinId": "d04-a03",
          "contextLabel": "MINS-04 · Action 3",
          "text": "Godfrey Wadge to be introduced to the Keeper when he wakes."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "POST-05",
      "title": "The Keeper’s Post",
      "subtitle": "Kept by the front desk",
      "categoryLabel": "LETTERS",
      "date": "11 August 2028",
      "author": "Maisie Wimpenny",
      "messages": [
        {
          "messageId": "m01",
          "from": "Arlo, aged 7",
          "to": "The Keeper of Mice",
          "sentAt": "23 July 2028, 16:40",
          "subject": "holidays",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "POST-05 · Letter 1 Heading",
            "text": "Arlo, aged 7 to The Keeper of Mice, 23 July 2028, 16:40. Subject: holidays"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "POST-05 · Letter 1, Paragraph 1",
              "text": "Dear Keeper of Mice, do you get holidays? I have got six weeks. My dad has got two, and he had to ask."
            },
            {
              "pinId": "d05-m01-p02",
              "contextLabel": "POST-05 · Letter 1, Paragraph 2",
              "text": "Who do you have to ask? I can do a bowline now. It is the one with the rabbit and the tree."
            }
          ],
          "signature": "from Arlo"
        },
        {
          "messageId": "m02",
          "from": "Maisie Wimpenny, by hand",
          "to": "Arlo",
          "sentAt": "25 July 2028, 10:15",
          "subject": "RE: holidays",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "POST-05 · Letter 2 Heading",
            "text": "Maisie Wimpenny, by hand to Arlo, 25 July 2028, 10:15. Subject: RE: holidays"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "POST-05 · Letter 2, Paragraph 1",
              "text": "Dear Arlo, Thank you for your letter. The Keeper of Mice is very pleased with it, and is now asleep on it."
            },
            {
              "pinId": "d05-m02-p02",
              "contextLabel": "POST-05 · Letter 2, Paragraph 2",
              "text": "He takes his holidays between meals, and he does not ask anybody. A bowline is very good for seven. When you come, ask for Miss Yelland, and she will show you the one with two rabbits."
            }
          ],
          "signature": "Maisie Wimpenny, Front Desk"
        },
        {
          "messageId": "m03",
          "from": "Maisie Wimpenny, Front Desk",
          "to": "Osbert Twinnery",
          "sentAt": "11 August 2028, 09:30",
          "subject": "The height of the basket",
          "headerPin": {
            "pinId": "d05-m03-h",
            "contextLabel": "POST-05 · Letter 3 Heading",
            "text": "Maisie Wimpenny, Front Desk to Osbert Twinnery, 11 August 2028, 09:30. Subject: The height of the basket"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m03-p01",
              "contextLabel": "POST-05 · Letter 3, Paragraph 1",
              "text": "You asked why the Keeper’s basket is getting taller. It is the post. His address is on the website, for the children. I print whatever comes to it, and I put it in the basket. He likes paper, and he likes a firm base."
            },
            {
              "pinId": "d05-m03-p02",
              "contextLabel": "POST-05 · Letter 3, Paragraph 2",
              "text": "Monday 24 July was a good day. He had two from schools, one from a lady in Hull, and one from Brownpacket, marked for his attention by noon. He was on all four by ten."
            },
            {
              "pinId": "d05-m03-p03",
              "contextLabel": "POST-05 · Letter 3, Paragraph 3",
              "text": "I answer the children. Anything else is addressed to him, so I leave it with him."
            },
            {
              "pinId": "d05-m03-p04",
              "contextLabel": "POST-05 · Letter 3, Paragraph 4",
              "text": "The card over the basket wants repainting. It says: “KEEPERS OF MICE. Bobbin 1987. Hank 1994. Twill 2003. Selvedge 2012. Ravel 2020. The number stays with the basket.”"
            }
          ],
          "signature": "Maisie Wimpenny"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "SETUP-06",
      "title": "Set-Up Sheet",
      "subtitle": "How Brownpacket pays Hankerby",
      "categoryLabel": "SET-UP SHEET",
      "date": "3 April 2028",
      "author": "Osbert Twinnery",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "SETUP-06 · Version",
          "text": "First and only, Monday 3 April 2028"
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "SETUP-06 · Filled In By",
          "text": "Osbert Twinnery, at the kitchen table"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "SETUP-06 · Changes",
          "text": "Send us a new sheet at any time. It counts from the next run."
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "SETUP-06 · Who It Is For",
          "text": "Wickersedge and the museum. There is marmalade on page two."
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Paying people",
          "clauses": [
            {
              "pinId": "d06-s11",
              "contextLabel": "SETUP-06 · Line 1.1",
              "text": "1.1 Payday is the last working day of the month."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "SETUP-06 · Line 1.2",
              "text": "1.2 Number of staff: “Eleven, and one.”"
            },
            {
              "pinId": "d06-s13",
              "contextLabel": "SETUP-06 · Line 1.3",
              "text": "1.3 Hours come from: “Blanche’s timesheets, which are never wrong.” Our pay desk types them in."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Approving a run",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "SETUP-06 · Line 2.1",
              "text": "2.1 Approver: ____________. In the margin, in pencil: “I am not sure whose job this is. I shall ask.” O.T."
            },
            {
              "pinId": "d06-s22",
              "contextLabel": "SETUP-06 · Line 2.2",
              "text": "2.2 If the box is left blank, the system fills it from the staff list, by length of service."
            },
            {
              "pinId": "d06-s23",
              "contextLabel": "SETUP-06 · Line 2.3",
              "text": "2.3 We write to the approver at 09:00, five working days before payday. We use the address on your website."
            },
            {
              "pinId": "d06-s24",
              "contextLabel": "SETUP-06 · Line 2.4",
              "text": "2.4 The word STOP holds the run. If there is no objection by noon it goes, so that nobody is paid late."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d06-v01",
          "contextLabel": "SETUP-06 · Margin of Page Two",
          "text": "In pencil: “Ask what the brown packet is made of. It smells of 1970.” O.T."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Minutes of the August meeting",
      "providerName": "Hankerby Museum of String, the trustees",
      "description": "What the trustees said on 10 August about new arrivals, pay and the Keeper.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Letters to the Keeper of Mice",
      "providerName": "Hankerby Museum of String, the front desk",
      "description": "What has come for him this summer, and what the front desk does with it.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-06",
      "title": "Set-up sheet for the pay",
      "providerName": "Wickersedge Payroll Bureau Ltd",
      "description": "The form that the Director filled in before the trial, with his notes in the margin.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Georgina Placket",
      "role": "Client Manager",
      "organisation": "Wickersedge Payroll Bureau Ltd",
      "location": "By video from Huddersfield",
      "look": { "skin": 1, "hair": "bob", "tone": "brown", "top": "blazer", "colour": "navy", "extra": "pearls" },
      "bio": "Looks after 58 clients from a very clean desk. Her father was often paid late, and she has not forgotten it.",
      "openingLine": "Hello. I have your file, a pencil and a glass of water. Hankerby is my favourite client, if one may have one. You never query a thing.",
      "defaultPinReaction": "I expect that is in order. Most things are.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Who approves our runs?",
          "response": "A senior member of your own staff. I did not choose them, and I only ever see a number. We have never spoken. There has been no need.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Georgina Placket on the Approver"
        },
        {
          "id": "p01-q02",
          "prompt": "What happens if nobody answers?",
          "response": "Then it goes at noon. People are on holiday, or at the dentist, and I will not have somebody’s rent bounce because of it. My father was paid late more often than he was paid. So if they are quiet, we take it as a yes. Your approver is always quiet.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Georgina Placket on No Answer"
        },
        {
          "id": "p01-q03",
          "prompt": "What went wrong in July?",
          "response": "We typed a man’s hours without the point. 15.5 became 155. That was us, and I have apologised to him. The system did notice. It put him on the top line of what it sent for approval. Nobody said STOP, so I took it that you knew about the gutters.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Georgina Placket on July"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-e01",
            "d03-e02",
            "d03-e05",
            "d03-e06",
            "d03-e07",
            "d03-e08",
            "d03-e10",
            "d03-e09",
            "d01-r01-a",
            "d01-r01-c",
            "d02-w02-c1",
            "d02-w02-c2",
            "d02-w02-c3",
            "d02-w02-c4",
            "d02-w02-c5"
          ],
          "reaction": "The approver is number four. I have your list here in the drawer. Number four is the Keeper. Of. Mice. But that is the fish. Expenses do the fish. May I ask you something? Does he have a deputy?",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Georgina Placket shown the Approver’s Number",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Ah, yes. Very senior. Has never once raised an objection. I wish that they were all like that.",
            "reactionPinId": "p01-r01-pin-a",
            "reactionContextLabel": "INT · Georgina Placket on Seniority"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e11",
            "d03-e12",
            "d04-n02",
            "d04-n03",
            "d01-r04-a",
            "d01-r04-c",
            "d02-w01-c1",
            "d02-w01-c2",
            "d02-w01-c3",
            "d02-w01-c4",
            "d02-w01-c5"
          ],
          "reaction": "Up £2,232, on the top line of the request, where nobody could miss it. I did think that they must be very long gutters. He brought it back in a bread bag? I should like to write to him.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Georgina Placket shown the Gutters"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d05-m03-p01",
            "d05-m03-p02",
            "d05-m03-p03"
          ],
          "reaction": "Marked for his attention by noon. Yes, that is how we word it. I had always pictured an in-tray.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Georgina Placket shown the Basket"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d06-s21",
            "d06-s22",
            "d06-s24",
            "d06-s23"
          ],
          "reaction": "About one client in five leaves that box empty. The system fills it, and the pay goes out on time. I have never had to look into who it picks.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Georgina Placket shown the Empty Box"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d01-r03-a",
            "d01-r03-c",
            "d04-n05",
            "d04-n06"
          ],
          "reaction": "Three pounds a week, 52 weeks, divided by twelve. £13.00. There is a minute and there are receipts. It is the tidiest expense that we have.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Georgina Placket shown the Fish"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d01-r02-a",
            "d01-r02-c",
            "d03-e03",
            "d03-e04"
          ],
          "reaction": "We would have rung a third time. A letter can come from anybody. She knew the last four figures, and she told me about the cobwebs.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Georgina Placket shown the Ladder"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d05-m02-p01",
            "d05-m02-p02",
            "d05-m01-p01",
            "d05-m01-p02"
          ],
          "reaction": "I am glad that he was pleased with it. Very few people are pleased with a letter. Mostly they ring me.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Georgina Placket shown the Child’s Letter"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a senior member of staff approves every run before anybody is paid."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it corrects a mistake on the day that it is told."
      },
      {
        "id": "c-03",
        "text": "The supplier says that it rings people before it changes a bank account."
      },
      {
        "id": "c-04",
        "text": "The supplier says that the Keeper’s £13.00 is an expense, and not somebody’s wages."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Each request went to staff no. 12, and a yes came back without a look."
      },
      {
        "id": "e-02",
        "text": "Each request went to staff no. 4, and silence was taken as a yes."
      },
      {
        "id": "e-03",
        "text": "Each request went to staff no. 8, and silence was taken as a yes."
      },
      {
        "id": "e-04",
        "text": "Each request went to the treasurer, and a yes came back without a look."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A wrong amount leaves the bank before anybody at the museum has seen it."
      },
      {
        "id": "m-02",
        "text": "Reports to HMRC leave out wages that somebody is being paid."
      },
      {
        "id": "m-03",
        "text": "Somebody’s pay is moved to another account by a letter from a stranger."
      },
      {
        "id": "m-04",
        "text": "The museum goes on paying for a post that nobody holds."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Blanche Ottaway approves each run, or a named deputy does, and nobody else’s word counts, from Wednesday 23 August."
    },
    {
      "id": "k-02",
      "text": "Gwenda Umpleby is rung once more about her new bank account, and confirms it, before Wednesday 23 August."
    },
    {
      "id": "k-03",
      "text": "The Keeper of Mice comes off the system altogether, before the run of Wednesday 23 August."
    },
    {
      "id": "k-04",
      "text": "Wickersedge holds a run until it has a written yes, and rings us at noon if there is none, from Wednesday 23 August."
    },
    {
      "id": "k-05",
      "text": "Wickersedge puts the largest change on the top line of every request, from Wednesday 23 August."
    },
    {
      "id": "k-06",
      "text": "Wickersedge rings us about any line that has changed by more than a fifth, and does not pay it until we have agreed, from Wednesday 23 August."
    }
  ],
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
