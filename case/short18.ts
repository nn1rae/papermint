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
  "encodedSolution": "dd1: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"
};
