import type { CaseDefinition } from '../src/engine/types';

export const SHORT_18: CaseDefinition = {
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
      "tileAccent": "mint",
      "portraitVariant": 4,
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
