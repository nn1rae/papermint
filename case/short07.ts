import type { CaseDefinition } from '../src/engine/types';

export const SHORT_07: CaseDefinition = {
  "isShort": true,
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
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "id": "hollerby-bookings-2027",
  "title": "Father Christmas Has Changed His Bank Details",
  "clientOrganisation": "Sprockley Green Garden Centre",
  "clientSector": "Garden centre, with a grotto",
  "supplierName": "Hollerby Bookings Ltd",
  "proposedService": "Booking and paying the nine people who play Father Christmas",
  "dataHeldSummary": "Names, telephone numbers and bank details of nine performers",
  "contractValueSummary": "£1,980 for the season, on top of the performers’ pay",
  "decisionDeadlineSummary": "Friday 17 September 2027, 17:00",
  "briefLeadText": "The grotto opens on Saturday 20 November, and no one man can sit in that chair for five weeks. We have nine. Hollerby would book them and pay them, and last week it paid the deposits as a trial. My clerk says that it went smoothly. The wages come next, so tell me if I can sign.",
  "managerName": "Verena Tutchbury",
  "managerRole": "Owner",
  "places": [
    {
      "id": "place-01",
      "name": "Sprockley Green",
      "kindLabel": "GARDEN CENTRE · ONE GROTTO",
      "city": "Sprockley Green",
      "summary": "Compost, a café and a sleigh that lives behind the sheds until October.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Hollerby Bookings",
      "kindLabel": "SUPPLIER · SIX PEOPLE",
      "city": "Halesowen",
      "summary": "Books brass bands, face painters and people in costume.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Supplier Answers",
      "subtitle": "Filled in by Hollerby Bookings",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "13 September 2027",
      "author": "Tamar Winspole",
      "respondentOrg": "Hollerby Bookings Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signature",
        "text": "Answered by Tamar Winspole, who runs the booking desk, 13 September 2027."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "New accounts",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 [Q1] Question",
            "text": "What happens when a performer changes his bank details?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 [Q1] Answer",
            "text": "WE CHECK WITH HIM"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 [Q1] Note",
            "text": "We used to ring and ask who was speaking. They all said Father Christmas. Now we text a code to his mobile, and he sends it back. Until then, the old account stays."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Paying twice",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 [Q2] Question",
            "text": "Could anybody be paid twice for one booking?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 [Q2] Answer",
            "text": "NO"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 [Q2] Note",
            "text": "One booking, one payment. We check the total against the bookings before any money leaves."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "Telling you",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 [Q3] Question",
            "text": "Will you tell us when bank details change?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 [Q3] Answer",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 [Q3] Note",
            "text": "You get one notice for each change, on the same day. It gives the name that the performer signs with."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Privacy",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 [Q4] Question",
            "text": "Can one performer see another’s details?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 [Q4] Answer",
            "text": "NO"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 [Q4] Note",
            "text": "They have nothing to sign in to. They write to the desk, and we do the rest."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "MAIL-02",
      "title": "Which of You Was It?",
      "subtitle": "The garden centre and its performers",
      "categoryLabel": "EMAIL",
      "date": "9 September 2027",
      "author": "Gordon Applecott",
      "messages": [
        {
          "messageId": "m01",
          "from": "Hollerby Bookings",
          "to": "Gordon Applecott",
          "sentAt": "8 September 2027, 16:30",
          "subject": "A change of details",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "MAIL-02 · Email 1 Heading",
            "text": "Hollerby Bookings to Gordon Applecott, 8 September 2027, 16:30. Subject: A change of details"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "MAIL-02 · Email 1, Paragraph 1",
              "text": "Father Christmas has changed his bank details. If you were expecting this, there is nothing to do."
            }
          ],
          "signature": "Hollerby Bookings"
        },
        {
          "messageId": "m02",
          "from": "Gordon Applecott",
          "to": "All nine",
          "sentAt": "9 September 2027, 09:05",
          "subject": "Which of you was it?",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "MAIL-02 · Email 2 Heading",
            "text": "Gordon Applecott to All nine, 9 September 2027, 09:05. Subject: Which of you was it?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "MAIL-02 · Email 2, Paragraph 1",
              "text": "Hollerby tells me that Father Christmas has changed his bank details. It told me twice, in the same words, so I think that it wants an answer."
            },
            {
              "pinId": "d02-m02-p02",
              "contextLabel": "MAIL-02 · Email 2, Paragraph 2",
              "text": "Which of you was it? Please go on signing as Father Christmas. Children do see these."
            }
          ],
          "signature": "Gordon Applecott, office"
        },
        {
          "messageId": "m03",
          "from": "Father Christmas",
          "to": "Gordon Applecott",
          "sentAt": "9 September 2027, 09:31",
          "subject": "RE: Which of you was it?",
          "headerPin": {
            "pinId": "d02-m03-h",
            "contextLabel": "MAIL-02 · Email 3 Heading",
            "text": "Father Christmas to Gordon Applecott, 9 September 2027, 09:31. Subject: RE: Which of you was it?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m03-p01",
              "contextLabel": "MAIL-02 · Email 3, Paragraph 1",
              "text": "It was me. New account, same beard."
            }
          ],
          "signature": "Father Christmas"
        },
        {
          "messageId": "m04",
          "from": "Father Christmas",
          "to": "Gordon Applecott",
          "sentAt": "9 September 2027, 10:12",
          "subject": "RE: Which of you was it?",
          "headerPin": {
            "pinId": "d02-m04-h",
            "contextLabel": "MAIL-02 · Email 4 Heading",
            "text": "Father Christmas to Gordon Applecott, 9 September 2027, 10:12. Subject: RE: Which of you was it?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m04-p01",
              "contextLabel": "MAIL-02 · Email 4, Paragraph 1",
              "text": "Not me. I have had the same bank since 1971. If it is urgent, ring the house once the goats are in."
            }
          ],
          "signature": "Father Christmas"
        },
        {
          "messageId": "m05",
          "from": "Father Christmas",
          "to": "Gordon Applecott",
          "sentAt": "9 September 2027, 10:40",
          "subject": "RE: Which of you was it?",
          "headerPin": {
            "pinId": "d02-m05-h",
            "contextLabel": "MAIL-02 · Email 5 Heading",
            "text": "Father Christmas to Gordon Applecott, 9 September 2027, 10:40. Subject: RE: Which of you was it?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m05-p01",
              "contextLabel": "MAIL-02 · Email 5, Paragraph 1",
              "text": "I have moved house, but I have not moved bank. Does that count?"
            }
          ],
          "signature": "Father Christmas"
        },
        {
          "messageId": "m06",
          "from": "Gordon Applecott",
          "to": "All nine",
          "sentAt": "9 September 2027, 11:00",
          "subject": "RE: Which of you was it?",
          "headerPin": {
            "pinId": "d02-m06-h",
            "contextLabel": "MAIL-02 · Email 6 Heading",
            "text": "Gordon Applecott to All nine, 9 September 2027, 11:00. Subject: RE: Which of you was it?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m06-p01",
              "contextLabel": "MAIL-02 · Email 6, Paragraph 1",
              "text": "Thank you, Father Christmas. That is settled, then."
            }
          ],
          "signature": "Gordon Applecott, office"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "LOG-03",
      "title": "The Deposits",
      "subtitle": "Hollerby Bookings, 6 to 10 September",
      "categoryLabel": "SYSTEM LOG",
      "date": "10 September 2027",
      "author": "Hollerby Bookings",
      "systemName": "Hollerby bookings and payments",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Everything done for Sprockley Green from Monday 6 to Friday 10 September 2027. Times are UK time. Performers are shown by number, 1 to 9."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "Mon 6 Sep, 10:00",
          "actor": "desk",
          "sourceIp": "Halesowen",
          "action": "ADD PERFORMERS",
          "target": "Numbers 1 to 9",
          "outcome": "DONE",
          "detail": "From the garden centre’s list, with a telephone number and a bank account for each."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "Tue 7 Sep, 11:40",
          "actor": "desk",
          "sourceIp": "Halesowen",
          "action": "CHANGE BANK",
          "target": "Number 6",
          "outcome": "WAITING",
          "detail": "Code texted 11:41."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "Wed 8 Sep, 11:20",
          "actor": "desk",
          "sourceIp": "Halesowen",
          "action": "CHANGE BANK",
          "target": "Number 2",
          "outcome": "DONE",
          "detail": "Code texted 11:22, back 13:47."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Wed 8 Sep, 11:41",
          "actor": "system",
          "sourceIp": "Halesowen",
          "action": "CLOSE CHANGE",
          "target": "Number 6",
          "outcome": "NOT DONE",
          "detail": "No code in 24 hours. Old account stays."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Wed 8 Sep, 14:05",
          "actor": "desk",
          "sourceIp": "Halesowen",
          "action": "CHANGE BANK",
          "target": "Number 7",
          "outcome": "DONE",
          "detail": "Code texted 14:07, back 14:08."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "Wed 8 Sep, 16:30",
          "actor": "system",
          "sourceIp": "Halesowen",
          "action": "SEND NOTICES",
          "target": "Garden centre",
          "outcome": "DONE",
          "detail": "2 sent."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "Fri 10 Sep, 10:00",
          "actor": "system",
          "sourceIp": "Halesowen",
          "action": "CHECK TOTAL",
          "target": "Deposits",
          "outcome": "DONE",
          "detail": "9 bookings, 9 payments, £1,350."
        },
        {
          "pinId": "d03-e08",
          "contextLabel": "LOG-03 · Row 08",
          "timestamp": "Fri 10 Sep, 10:05",
          "actor": "system",
          "sourceIp": "Halesowen",
          "action": "PAY",
          "target": "Numbers 1 to 9",
          "outcome": "DONE",
          "detail": "£150 each, to 8 accounts."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "LIST-04",
      "title": "The Nine",
      "subtitle": "Gordon’s list",
      "categoryLabel": "STAFF LIST",
      "date": "14 September 2027",
      "author": "Gordon Applecott",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "LIST-04 · Heading",
        "text": "Who sits in the chair, and how to get hold of them. Brought up to date on Tuesday 14 September 2027. The numbers and days are on our website, so that children can ask for their favourite. It also says that Hollerby does the bookings."
      },
      "columns": [
        "No.",
        "Name",
        "In the chair",
        "Telephone",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "LIST-04 · Row 01 No.",
              "text": "1"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "LIST-04 · Row 01 Name",
              "text": "Clive"
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "LIST-04 · Row 01 In the chair",
              "text": "Mondays"
            },
            {
              "pinId": "d04-w01-c4",
              "contextLabel": "LIST-04 · Row 01 Telephone",
              "text": "Mobile, ends 640"
            },
            {
              "pinId": "d04-w01-c5",
              "contextLabel": "LIST-04 · Row 01 Remarks",
              "text": "Own beard."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "LIST-04 · Row 02 No.",
              "text": "2"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "LIST-04 · Row 02 Name",
              "text": "Derek"
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "LIST-04 · Row 02 In the chair",
              "text": "Tuesdays"
            },
            {
              "pinId": "d04-w02-c4",
              "contextLabel": "LIST-04 · Row 02 Telephone",
              "text": "Mobile, ends 318"
            },
            {
              "pinId": "d04-w02-c5",
              "contextLabel": "LIST-04 · Row 02 Remarks",
              "text": "Own boots."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "LIST-04 · Row 03 No.",
              "text": "3"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "LIST-04 · Row 03 Name",
              "text": "Winston"
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "LIST-04 · Row 03 In the chair",
              "text": "Wednesdays"
            },
            {
              "pinId": "d04-w03-c4",
              "contextLabel": "LIST-04 · Row 03 Telephone",
              "text": "Mobile, ends 905"
            },
            {
              "pinId": "d04-w03-c5",
              "contextLabel": "LIST-04 · Row 03 Remarks",
              "text": "Does the voice all year."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "LIST-04 · Row 04 No.",
              "text": "4"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "LIST-04 · Row 04 Name",
              "text": "Barry"
            },
            {
              "pinId": "d04-w04-c3",
              "contextLabel": "LIST-04 · Row 04 In the chair",
              "text": "Thursdays"
            },
            {
              "pinId": "d04-w04-c4",
              "contextLabel": "LIST-04 · Row 04 Telephone",
              "text": "Mobile, ends 227"
            },
            {
              "pinId": "d04-w04-c5",
              "contextLabel": "LIST-04 · Row 04 Remarks",
              "text": "Moved house in August."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d04-w05-c1",
              "contextLabel": "LIST-04 · Row 05 No.",
              "text": "5"
            },
            {
              "pinId": "d04-w05-c2",
              "contextLabel": "LIST-04 · Row 05 Name",
              "text": "Jean"
            },
            {
              "pinId": "d04-w05-c3",
              "contextLabel": "LIST-04 · Row 05 In the chair",
              "text": "Fridays"
            },
            {
              "pinId": "d04-w05-c4",
              "contextLabel": "LIST-04 · Row 05 Telephone",
              "text": "Mobile, ends 562"
            },
            {
              "pinId": "d04-w05-c5",
              "contextLabel": "LIST-04 · Row 05 Remarks",
              "text": "Married to Number 2. They share a car and a bank account."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d04-w06-c1",
              "contextLabel": "LIST-04 · Row 06 No.",
              "text": "6"
            },
            {
              "pinId": "d04-w06-c2",
              "contextLabel": "LIST-04 · Row 06 Name",
              "text": "Idwal"
            },
            {
              "pinId": "d04-w06-c3",
              "contextLabel": "LIST-04 · Row 06 In the chair",
              "text": "Saturday mornings"
            },
            {
              "pinId": "d04-w06-c4",
              "contextLabel": "LIST-04 · Row 06 Telephone",
              "text": "Mobile, ends 183"
            },
            {
              "pinId": "d04-w06-c5",
              "contextLabel": "LIST-04 · Row 06 Remarks",
              "text": "Walking in Wales from 7 to 12 September. No signal."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d04-w07-c1",
              "contextLabel": "LIST-04 · Row 07 No.",
              "text": "7"
            },
            {
              "pinId": "d04-w07-c2",
              "contextLabel": "LIST-04 · Row 07 Name",
              "text": "Norman"
            },
            {
              "pinId": "d04-w07-c3",
              "contextLabel": "LIST-04 · Row 07 In the chair",
              "text": "Saturday afternoons"
            },
            {
              "pinId": "d04-w07-c4",
              "contextLabel": "LIST-04 · Row 07 Telephone",
              "text": "House telephone only"
            },
            {
              "pinId": "d04-w07-c5",
              "contextLabel": "LIST-04 · Row 07 Remarks",
              "text": "Keeps goats. Rang today about his deposit. I told him that it was paid on Friday."
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d04-w08-c1",
              "contextLabel": "LIST-04 · Row 08 No.",
              "text": "8"
            },
            {
              "pinId": "d04-w08-c2",
              "contextLabel": "LIST-04 · Row 08 Name",
              "text": "Terence"
            },
            {
              "pinId": "d04-w08-c3",
              "contextLabel": "LIST-04 · Row 08 In the chair",
              "text": "Sunday mornings"
            },
            {
              "pinId": "d04-w08-c4",
              "contextLabel": "LIST-04 · Row 08 Telephone",
              "text": "Mobile, ends 471"
            },
            {
              "pinId": "d04-w08-c5",
              "contextLabel": "LIST-04 · Row 08 Remarks",
              "text": "Not good with elves."
            }
          ]
        },
        {
          "rowId": "row-09",
          "cells": [
            {
              "pinId": "d04-w09-c1",
              "contextLabel": "LIST-04 · Row 09 No.",
              "text": "9"
            },
            {
              "pinId": "d04-w09-c2",
              "contextLabel": "LIST-04 · Row 09 Name",
              "text": "Ravi"
            },
            {
              "pinId": "d04-w09-c3",
              "contextLabel": "LIST-04 · Row 09 In the chair",
              "text": "Sunday afternoons"
            },
            {
              "pinId": "d04-w09-c4",
              "contextLabel": "LIST-04 · Row 09 Telephone",
              "text": "Mobile, ends 836"
            },
            {
              "pinId": "d04-w09-c5",
              "contextLabel": "LIST-04 · Row 09 Remarks",
              "text": "New this year."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "DESK-05",
      "title": "Messages to the Desk",
      "subtitle": "Hollerby Bookings, about Sprockley Green",
      "categoryLabel": "DESK NOTES",
      "date": "8 September 2027",
      "author": "Tamar Winspole",
      "meetingLocation": "Booking desk, Halesowen",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "DESK-05 · Present",
        "text": "Taken down by Tamar Winspole, 7 and 8 September 2027. Each message gave a number from 1 to 9, and is filed under it."
      },
      "agendaItems": [
        {
          "heading": "Number 6, Tuesday 7 September",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "DESK-05 · Number 6, Tuesday 7 September, Line 1",
              "text": "His email says: “My branch has shut, so I have a new account. I am off walking after lunch. Father Christmas.”"
            },
            {
              "pinId": "d05-n02",
              "contextLabel": "DESK-05 · Number 6, Tuesday 7 September, Line 2",
              "text": "11:41. Code sent to mobile ending 183."
            }
          ]
        },
        {
          "heading": "Number 2, Wednesday 8 September",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "DESK-05 · Number 2, Wednesday 8 September, Line 1",
              "text": "His email says: “Please pay me with Number 5 from now on. We have talked about it. Father Christmas.”"
            },
            {
              "pinId": "d05-n04",
              "contextLabel": "DESK-05 · Number 2, Wednesday 8 September, Line 2",
              "text": "11:22. Code sent to mobile ending 318. Number 5 has written to say yes as well."
            }
          ]
        },
        {
          "heading": "Number 7, Wednesday 8 September",
          "entries": [
            {
              "pinId": "d05-n05",
              "contextLabel": "DESK-05 · Number 7, Wednesday 8 September, Line 1",
              "text": "His email says: “I have a new bank and a new mobile, ending 771. Please use them both from today. Father Christmas.”"
            },
            {
              "pinId": "d05-n06",
              "contextLabel": "DESK-05 · Number 7, Wednesday 8 September, Line 2",
              "text": "14:07. Code sent to mobile ending 771."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "DESK-05 · Action 1",
          "text": "Tell the garden centre about both changes."
        },
        {
          "pinId": "d05-a02",
          "contextLabel": "DESK-05 · Action 2",
          "text": "Ask whether Father Christmas goes under F or C."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "List of the nine performers",
      "providerName": "Sprockley Green, office",
      "description": "Who they are, when they work and how the office reaches them.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Messages about bank details",
      "providerName": "Hollerby Bookings, booking desk",
      "description": "What the performers wrote on 7 and 8 September.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Tamar Winspole",
      "role": "Runs the Booking Desk",
      "organisation": "Hollerby Bookings Ltd",
      "location": "By telephone",
      "look": { "skin": 3, "hair": "bun", "tone": "black", "top": "blazer", "colour": "orange", "extra": "earrings" },
      "bio": "Has booked 212 performers, and has met four of them out of costume.",
      "openingLine": "Hollerby Bookings, Tamar speaking. If it is about the bagpipes, he has said sorry.",
      "defaultPinReaction": "I have nothing to add to that. I would tell you if I had.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Which telephone do you text the code to?",
          "response": "The one that he asks us to use. People drop them in ponds. It is no good texting a pond.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Tamar Winspole on the Code"
        },
        {
          "id": "p01-q02",
          "prompt": "Do you hold a telephone number for all nine?",
          "response": "Yes. The garden centre sent a list on the first day. It’s in my drawer. If a performer writes in with a new number, I pencil it in and use that.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Tamar Winspole on the List"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-e05",
            "d05-n05",
            "d05-n06",
            "d04-w07-c4",
            "d04-w07-c5"
          ],
          "reaction": "Number 7? I used the mobile in his email. I had the code back before I’d put the list away. The others take hours, because they have to find their glasses. No, I didn’t ring the house.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Tamar Winspole shown Number 7",
          "early": {
            "questionId": "p01-q02",
            "reaction": "They are all Father Christmas to me until January, and we treat every one of them the same. It is a busy desk in September.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Tamar Winspole shown the Performer"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e08",
            "d04-w05-c5",
            "d05-n03",
            "d05-n04",
            "d03-e03"
          ],
          "reaction": "Eight accounts is right. Numbers 2 and 5 are married, and they both wrote to me. One booking apiece, £150 each. They like separate slips.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Tamar Winspole shown the Eight Accounts"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a new account is used only after the performer has sent back a code."
      },
      {
        "id": "c-02",
        "text": "The supplier says that nobody is paid twice for one booking."
      },
      {
        "id": "c-03",
        "text": "The supplier says that one performer cannot see another’s details."
      },
      {
        "id": "c-04",
        "text": "The supplier says that the centre is told on the same day when bank details change."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A new account was used although no code had come back."
      },
      {
        "id": "e-02",
        "text": "One person took two deposits by using two numbers."
      },
      {
        "id": "e-03",
        "text": "One change was confirmed on a telephone number that arrived with the request."
      },
      {
        "id": "e-04",
        "text": "Two accounts were changed, and the centre was sent a notice about only one."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Performers could read each other’s bank details."
      },
      {
        "id": "m-02",
        "text": "Pay can go to a stranger, while the person who earned it is told that it has been paid."
      },
      {
        "id": "m-03",
        "text": "The centre could pay for days that nobody worked."
      },
      {
        "id": "m-04",
        "text": "Weeks could pass before the office heard about a change."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A change is confirmed by ringing the number that was on file before the request came, shown to us on one change, before we sign."
    },
    {
      "id": "k-02",
      "text": "Each notice gives the performer’s number, from 1 to 9, and no money goes to a new account until we have said yes, starting with the next payment."
    },
    {
      "id": "k-03",
      "text": "Each performer has a separate bank account, with proof in writing, before we sign."
    },
    {
      "id": "k-04",
      "text": "Hollerby checks every account with its owner, by the telephone numbers on our own list, before the first wages are paid."
    },
    {
      "id": "k-05",
      "text": "Hollerby takes extra care over bank details, and tells us about anything unusual."
    },
    {
      "id": "k-06",
      "text": "No account is changed unless a code comes back, tested with one performer, before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
