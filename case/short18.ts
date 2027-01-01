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
            "text": "The housekeeper’s May request was verified on a second call at 16:00."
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
            "text": "The expenses desk has requested a photograph for the file."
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
            "text": "One correction to the July run. Reported and processed on 2 August."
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
          "pinId": "d03-e13",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "Fri 28 Apr, 08:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "ARCHIVE",
          "target": "April run",
          "outcome": "FILED",
          "detail": "12 lines. Total £11,247.00."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Tue 16 May, 14:05",
          "actor": "Bank desk",
          "sourceIp": "Wickersedge",
          "action": "CALL",
          "target": "Staff no. 6",
          "outcome": "NO ANSWER",
          "detail": "Bank change. Called number on file. Retry 16:00."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Tue 16 May, 16:00",
          "actor": "Bank desk",
          "sourceIp": "Wickersedge",
          "action": "CALL",
          "target": "Staff no. 6",
          "outcome": "CHECKED",
          "detail": "Second call. Earlier absence: housekeeper on ladder. Identity confirmed. Account updated."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 06",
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
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "Tue 23 May, 12:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "RELEASE",
          "target": "May run",
          "outcome": "APPROVED",
          "detail": "No STOP by 12:00. Payday Wed 31 May."
        },
        {
          "pinId": "d03-e14",
          "contextLabel": "LOG-03 · Row 08",
          "timestamp": "Wed 31 May, 08:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "ARCHIVE",
          "target": "May run",
          "outcome": "FILED",
          "detail": "12 lines. Total £11,247.00."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "LOG-03 · Row 09",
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
          "contextLabel": "LOG-03 · Row 10",
          "timestamp": "Fri 23 Jun, 12:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "RELEASE",
          "target": "June run",
          "outcome": "APPROVED",
          "detail": "No STOP by 12:00. Payday Fri 30 June."
        },
        {
          "pinId": "d03-e15",
          "contextLabel": "LOG-03 · Row 11",
          "timestamp": "Fri 30 Jun, 08:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "ARCHIVE",
          "target": "June run",
          "outcome": "FILED",
          "detail": "12 lines. Total £11,247.00."
        },
        {
          "pinId": "d03-e09",
          "contextLabel": "LOG-03 · Row 12",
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
          "contextLabel": "LOG-03 · Row 13",
          "timestamp": "Mon 24 Jul, 12:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "RELEASE",
          "target": "July run",
          "outcome": "APPROVED",
          "detail": "No STOP by 12:00. Payday Mon 31 July."
        },
        {
          "pinId": "d03-e16",
          "contextLabel": "LOG-03 · Row 14",
          "timestamp": "Mon 31 Jul, 08:00",
          "actor": "Brownpacket",
          "sourceIp": "Wickersedge",
          "action": "ARCHIVE",
          "target": "July run",
          "outcome": "FILED",
          "detail": "12 lines. Total £13,479.00."
        },
        {
          "pinId": "d03-e11",
          "contextLabel": "LOG-03 · Row 15",
          "timestamp": "Wed 2 Aug, 11:20",
          "actor": "Hankerby",
          "sourceIp": "Wickersedge",
          "action": "REPORT",
          "target": "Staff no. 11",
          "outcome": "RECEIVED",
          "detail": "Telephone notification. July hours incorrect."
        },
        {
          "pinId": "d03-e12",
          "contextLabel": "LOG-03 · Row 16",
          "timestamp": "Wed 2 Aug, 15:10",
          "actor": "Pay desk",
          "sourceIp": "Wickersedge",
          "action": "CORRECT",
          "target": "Staff no. 11",
          "outcome": "DONE",
          "detail": "Hours corrected. Pending next HMRC report."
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
          "text": "Issue 1, Monday 3 April 2028"
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "SETUP-06 · Filled In By",
          "text": "Osbert Twinnery"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "SETUP-06 · Changes",
          "text": "Replacements take effect at the next run."
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "SETUP-06 · Who It Is For",
          "text": "Wickersedge and Hankerby Museum"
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
              "text": "1.2 Staff count as supplied: “Eleven, and one.”"
            },
            {
              "pinId": "d06-s13",
              "contextLabel": "SETUP-06 · Line 1.3",
              "text": "1.3 Source: Blanche’s timesheets. Entry by payroll desk."
            },
            {
              "pinId": "d06-p13",
              "contextLabel": "SETUP-06 · Line 1.4",
              "text": "1.4 Currency: GBP. Show two decimal places on the run total."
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
              "text": "2.3 Send the request to the approver at 09:00 five working days before payday. Use the address on the museum website."
            },
            {
              "pinId": "d06-p14",
              "contextLabel": "SETUP-06 · Line 2.3a",
              "text": "2.3a Approval request layout: largest monthly change on first line. Include run total."
            },
            {
              "pinId": "d06-s24",
              "contextLabel": "SETUP-06 · Line 2.4",
              "text": "2.4 Receipt of STOP places the run on hold. Release at noon if no objection is received."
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
