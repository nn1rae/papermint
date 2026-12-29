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
