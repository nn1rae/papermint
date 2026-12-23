import type { CaseDefinition } from '../src/engine/types';

export const SHORT_07: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
              "text": "Code sent to the usual mobile."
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
              "text": "Code sent to the usual mobile. Number 5 has written to say yes as well."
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
              "text": "Code sent to 771."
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
      "tileAccent": "amber",
      "portraitVariant": 4,
      "bio": "Has booked 212 performers, and has met four of them out of costume.",
      "openingLine": "Hollerby Bookings, Tamar speaking. If it is about the bagpipes, he has said sorry.",
      "defaultPinReaction": "That is what I have here as well. I would tell you if it were not.",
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
          "response": "Yes. The garden centre sent a list on the first day. It is in my drawer. If a performer tells me something newer, I use that.",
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
          "reaction": "Number 7 was very quick. The others take hours, because they have to find their glasses. I did not try the number on your list. He had given us a new one.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Tamar Winspole shown Number 7"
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
          "reaction": "Eight accounts is right. Numbers 2 and 5 are married, and they both wrote to me. He had one booking and she had one booking.",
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
