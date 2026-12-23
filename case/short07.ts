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
