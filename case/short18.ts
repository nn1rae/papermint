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
