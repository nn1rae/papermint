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
