import type { CaseDefinition } from '../src/engine/types';

export const SHORT_25: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04"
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
  "id": "brindlecombe-howdo-2028",
  "title": "Clive Worked Thirty-One Hours on Tuesday",
  "clientOrganisation": "Mabberley’s Waxworks",
  "clientSector": "Waxworks: kings, queens and a Chamber of Horrors",
  "supplierName": "Brindlecombe Doors Ltd",
  "proposedService": "Howdo, two staff doors that know your face, let you in and start your pay",
  "dataHeldSummary": "The faces of five staff, as 240 measurements each, and the hours of all eight",
  "contractValueSummary": "£4,680 for five years, paid at the start",
  "decisionDeadlineSummary": "Friday 6 October 2028, 17:00",
  "briefLeadText": "We are a waxworks, on the wet side of Skelmouth. We have Henry the Eighth and eight wives, because two of them came in a job lot. In September Brindlecombe fitted two doors that know your face. They say “How do”, let you in and start your pay, and they have been very polite. Then on Tuesday of last week Clive Tidy, who dusts the Chamber of Horrors, worked for thirty-one hours. I have been back through Tuesday, and it was the usual size. Clive says that he went home at four and had a chop. Brindlecombe says that the door does not make mistakes about a face. May I sign?",
  "managerName": "Leonora Mabberley",
  "managerRole": "Proprietor",
  "places": [
    {
      "id": "place-01",
      "name": "Mabberley’s",
      "kindLabel": "WAXWORKS · 60 FIGURES, 8 STAFF",
      "city": "Skelmouth",
      "summary": "It is kept cool, for the sake of the exhibits. The staff wear vests.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Brindlecombe",
      "kindLabel": "SUPPLIER · DOORS",
      "city": "Kettering",
      "summary": "It has fitted 340 doors to offices, gyms and one abattoir.",
      "tileAccent": "mint"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Questions about the Doors",
      "subtitle": "Asked by the waxworks, answered by Brindlecombe",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "2 October 2028",
      "author": "Rodney Spurway",
      "respondentOrg": "Brindlecombe Doors Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signed",
        "text": "Answered by Rodney Spurway, who fitted them, on Monday 2 October 2028. The doors have been on trial since Monday 4 September."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "WHO GETS IN",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 · Q1 Question",
            "text": "Who will the doors open for?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 · Q1 Answer",
            "text": "Only the person that the door has measured. It knows who has come in, and it starts their pay."
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 · Q1 Note",
            "text": "It takes 240 measurements, all round the face. People lend each other a brass disc. Nobody can lend you their face."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "PHOTOGRAPHS",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 · Q2 Question",
            "text": "What if somebody holds up a photograph?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 · Q2 Answer",
            "text": "It stays shut. A photograph is flat, and the door can tell."
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Note",
            "text": "Your ticket desk tries it every Monday. It has been refused every time."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "SHY STAFF",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "What if somebody would rather not be measured?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "They show the door their brass disc. The pay is the same, and nobody has to give a reason."
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Note",
            "text": "Three of your eight have done so. We wrote down the risks with you, and you signed that, before we measured anybody."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "LEAVERS",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 · Q4 Question",
            "text": "What happens to a face when its owner leaves?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 · Q4 Answer",
            "text": "It is wiped by the next working day."
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 · Q4 Note",
            "text": "It is only ever numbers, and it never leaves the door. Your student finished on Friday 22 September, and the door has already forgotten her."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "THE FIRE ROLL",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "FORM-01 · Q5 Question",
            "text": "What happens if the fire bell goes?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "FORM-01 · Q5 Answer",
            "text": "A list is printed at the front desk of everybody who is in, and which door they used."
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "FORM-01 · Q5 Note",
            "text": "You hand it to the fire brigade. It saves anybody having to count heads."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "THE NEXT MODEL",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "FORM-01 · Q6 Question",
            "text": "Is there a better one coming?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "FORM-01 · Q6 Answer",
            "text": "In 2030, we hope. It will look for warmth as well, so it will know you in a scarf."
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "FORM-01 · Q6 Note",
            "text": "It needs a different camera, and it will not fit your doors. Yours are the current model, and they are yours until October 2033."
          }
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-02",
      "code": "LOG-02",
      "title": "Door Record",
      "subtitle": "Monday 25 to Wednesday 27 September",
      "categoryLabel": "SYSTEM LOG",
      "date": "27 September 2028",
      "author": "Brindlecombe Doors Ltd",
      "systemName": "Howdo",
      "sourceHeading": "Door",
      "queryWindowPin": {
        "pinId": "d02-qw",
        "contextLabel": "LOG-02 · What This Covers",
        "text": "Clive Tidy’s comings and goings, and anything that the doors marked as odd. The staff door is on the street. The workshop is a separate building, over the yard. Each door keeps its own hours, and the day’s total adds them up."
      },
      "entries": [
        {
          "pinId": "d02-e01",
          "contextLabel": "LOG-02 · Row 01",
          "timestamp": "Mon 25 Sep, 04:52",
          "actor": "Not known",
          "sourceIp": "Workshop door",
          "action": "IN",
          "target": "Face",
          "outcome": "REFUSED",
          "detail": "Not on file. Tried 11 times."
        },
        {
          "pinId": "d02-e02",
          "contextLabel": "LOG-02 · Row 02",
          "timestamp": "Mon 25 Sep, 09:00",
          "actor": "C. Tidy",
          "sourceIp": "Staff door",
          "action": "IN",
          "target": "Face",
          "outcome": "OPENED",
          "detail": "“How do, Clive.” Pay starts."
        },
        {
          "pinId": "d02-e03",
          "contextLabel": "LOG-02 · Row 03",
          "timestamp": "Mon 25 Sep, 09:05",
          "actor": "Howdo",
          "sourceIp": "Both doors",
          "action": "WIPE",
          "target": "One leaver",
          "outcome": "DONE",
          "detail": "Left on Friday. Face removed."
        },
        {
          "pinId": "d02-e04",
          "contextLabel": "LOG-02 · Row 04",
          "timestamp": "Mon 25 Sep, 10:00",
          "actor": "Ticket desk",
          "sourceIp": "Staff door",
          "action": "WEEKLY TEST",
          "target": "Photograph",
          "outcome": "REFUSED",
          "detail": "A photograph of C. Tidy. Flat."
        },
        {
          "pinId": "d02-e05",
          "contextLabel": "LOG-02 · Row 05",
          "timestamp": "Mon 25 Sep, 16:00",
          "actor": "C. Tidy",
          "sourceIp": "Staff door",
          "action": "OUT",
          "target": "Face",
          "outcome": "OPENED",
          "detail": "“Mind how you go, Clive.” Pay stops. 7 hours."
        },
        {
          "pinId": "d02-e06",
          "contextLabel": "LOG-02 · Row 06",
          "timestamp": "Mon 25 Sep, 17:40",
          "actor": "C. Tidy",
          "sourceIp": "Workshop door",
          "action": "IN",
          "target": "Face",
          "outcome": "OPENED",
          "detail": "“How do, Clive.” Pay starts."
        },
        {
          "pinId": "d02-e07",
          "contextLabel": "LOG-02 · Row 07",
          "timestamp": "Mon 25 Sep, 18:10",
          "actor": "Disc 3",
          "sourceIp": "Workshop door",
          "action": "OUT",
          "target": "Disc",
          "outcome": "ODD",
          "detail": "Went out. Had not come in."
        },
        {
          "pinId": "d02-e08",
          "contextLabel": "LOG-02 · Row 08",
          "timestamp": "Tue 26 Sep, 04:49",
          "actor": "Not known",
          "sourceIp": "Workshop door",
          "action": "IN",
          "target": "Face",
          "outcome": "REFUSED",
          "detail": "Not on file. Tried 9 times."
        },
        {
          "pinId": "d02-e09",
          "contextLabel": "LOG-02 · Row 09",
          "timestamp": "Tue 26 Sep, 09:00",
          "actor": "C. Tidy",
          "sourceIp": "Staff door",
          "action": "IN",
          "target": "Face",
          "outcome": "OPENED",
          "detail": "“How do, Clive.” Pay starts here too. Still in at the workshop."
        },
        {
          "pinId": "d02-e10",
          "contextLabel": "LOG-02 · Row 10",
          "timestamp": "Tue 26 Sep, 11:00",
          "actor": "Howdo",
          "sourceIp": "Both doors",
          "action": "FIRE ROLL",
          "target": "Everybody in",
          "outcome": "PRINTED",
          "detail": "9 lines."
        },
        {
          "pinId": "d02-e11",
          "contextLabel": "LOG-02 · Row 11",
          "timestamp": "Tue 26 Sep, 16:00",
          "actor": "C. Tidy",
          "sourceIp": "Staff door",
          "action": "OUT",
          "target": "Face",
          "outcome": "OPENED",
          "detail": "“Mind how you go, Clive.” Pay stops here. 7 hours."
        },
        {
          "pinId": "d02-e12",
          "contextLabel": "LOG-02 · Row 12",
          "timestamp": "Tue 26 Sep, 23:59",
          "actor": "Howdo",
          "sourceIp": "Both doors",
          "action": "DAY’S TOTAL",
          "target": "C. Tidy",
          "outcome": "FILED",
          "detail": "Staff door, 7 hours. Workshop door, 24 hours. 31 hours, at £14."
        },
        {
          "pinId": "d02-e13",
          "contextLabel": "LOG-02 · Row 13",
          "timestamp": "Wed 27 Sep, 08:40",
          "actor": "C. Tidy",
          "sourceIp": "Workshop door",
          "action": "OUT",
          "target": "Face",
          "outcome": "OPENED",
          "detail": "“Mind how you go, Clive.” Pay stops. 39 hours since Monday."
        },
        {
          "pinId": "d02-e14",
          "contextLabel": "LOG-02 · Row 14",
          "timestamp": "Wed 27 Sep, 08:52",
          "actor": "Disc 3",
          "sourceIp": "Workshop door",
          "action": "IN",
          "target": "Disc",
          "outcome": "ODD",
          "detail": "Came in. Had not gone out."
        },
        {
          "pinId": "d02-e15",
          "contextLabel": "LOG-02 · Row 15",
          "timestamp": "Wed 27 Sep, 09:00",
          "actor": "C. Tidy",
          "sourceIp": "Staff door",
          "action": "IN",
          "target": "Face",
          "outcome": "OPENED",
          "detail": "“How do, Clive.” Pay starts."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "BOARD-03",
      "title": "The Brass Board",
      "subtitle": "It hangs inside the staff door",
      "categoryLabel": "STAFF LIST",
      "date": "2 October 2028",
      "author": "Leonora Mabberley",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "BOARD-03 · Heading",
        "text": "Hang your disc up when you come in, and take it with you when you go. We still do, whatever the doors say. The board has been right since 1911, but for one week in 1953, when somebody swallowed number six. L.M."
      },
      "columns": [
        "Disc",
        "Name",
        "Work",
        "How they came to us",
        "At the new doors"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "BOARD-03 · Row 01 Disc",
              "text": "1"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "BOARD-03 · Row 01 Name",
              "text": "Leonora Mabberley"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "BOARD-03 · Row 01 Work",
              "text": "Proprietor"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "BOARD-03 · Row 01 How they came to us",
              "text": "Born over the gift shop, 1961"
            },
            {
              "pinId": "d03-w01-c5",
              "contextLabel": "BOARD-03 · Row 01 At the new doors",
              "text": "Face"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "BOARD-03 · Row 02 Disc",
              "text": "2"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "BOARD-03 · Row 02 Name",
              "text": "Cecil Tranter"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "BOARD-03 · Row 02 Work",
              "text": "Tickets"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "BOARD-03 · Row 02 How they came to us",
              "text": "Answered an advertisement for a bishop, 1997"
            },
            {
              "pinId": "d03-w02-c5",
              "contextLabel": "BOARD-03 · Row 02 At the new doors",
              "text": "Face"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "BOARD-03 · Row 03 Disc",
              "text": "3"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "BOARD-03 · Row 03 Name",
              "text": "Morwenna Sculthorpe"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "BOARD-03 · Row 03 Work",
              "text": "Modeller. Has the workshop"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "BOARD-03 · Row 03 How they came to us",
              "text": "Came for a week, 1984"
            },
            {
              "pinId": "d03-w03-c5",
              "contextLabel": "BOARD-03 · Row 03 At the new doors",
              "text": "Disc"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "BOARD-03 · Row 04 Disc",
              "text": "4"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "BOARD-03 · Row 04 Name",
              "text": "Hettie Vance"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "BOARD-03 · Row 04 Work",
              "text": "Hair, all of it real"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "BOARD-03 · Row 04 How they came to us",
              "text": "Walked out of a salon, 2003"
            },
            {
              "pinId": "d03-w04-c5",
              "contextLabel": "BOARD-03 · Row 04 At the new doors",
              "text": "Disc"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "BOARD-03 · Row 05 Disc",
              "text": "5"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "BOARD-03 · Row 05 Name",
              "text": "Clive Tidy"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "BOARD-03 · Row 05 Work",
              "text": "Dusts the Chamber of Horrors"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "BOARD-03 · Row 05 How they came to us",
              "text": "Came about the windows, April 2021"
            },
            {
              "pinId": "d03-w05-c5",
              "contextLabel": "BOARD-03 · Row 05 At the new doors",
              "text": "Face"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "BOARD-03 · Row 06 Disc",
              "text": "6"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "BOARD-03 · Row 06 Name",
              "text": "Sunil Bhatt"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "BOARD-03 · Row 06 Work",
              "text": "Ruffs, frocks and boots"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "BOARD-03 · Row 06 How they came to us",
              "text": "Came to measure for curtains, 2011"
            },
            {
              "pinId": "d03-w06-c5",
              "contextLabel": "BOARD-03 · Row 06 At the new doors",
              "text": "Face"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "BOARD-03 · Row 07 Disc",
              "text": "7"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "BOARD-03 · Row 07 Name",
              "text": "Marlene Ormerod"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "BOARD-03 · Row 07 Work",
              "text": "Tea room"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "BOARD-03 · Row 07 How they came to us",
              "text": "Came in out of the rain, 2009"
            },
            {
              "pinId": "d03-w07-c5",
              "contextLabel": "BOARD-03 · Row 07 At the new doors",
              "text": "Disc"
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d03-w08-c1",
              "contextLabel": "BOARD-03 · Row 08 Disc",
              "text": "8"
            },
            {
              "pinId": "d03-w08-c2",
              "contextLabel": "BOARD-03 · Row 08 Name",
              "text": "Jaden Pike"
            },
            {
              "pinId": "d03-w08-c3",
              "contextLabel": "BOARD-03 · Row 08 Work",
              "text": "Lights and thunder"
            },
            {
              "pinId": "d03-w08-c4",
              "contextLabel": "BOARD-03 · Row 08 How they came to us",
              "text": "School placement, 2024. Nobody has told him that it ended"
            },
            {
              "pinId": "d03-w08-c5",
              "contextLabel": "BOARD-03 · Row 08 At the new doors",
              "text": "Face"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-04",
      "code": "POST-04",
      "title": "Letters about Tuesday",
      "subtitle": "Kept by the proprietor",
      "categoryLabel": "EMAIL",
      "date": "29 September 2028",
      "author": "Leonora Mabberley",
      "messages": [
        {
          "messageId": "m01",
          "from": "Leonora Mabberley",
          "to": "Rodney Spurway, Brindlecombe",
          "sentAt": "27 September 2028, 10:15",
          "subject": "Thirty-one hours",
          "headerPin": {
            "pinId": "d04-m01-h",
            "contextLabel": "POST-04 · Letter 1 Heading",
            "text": "Leonora Mabberley to Rodney Spurway, Brindlecombe, 27 September 2028, 10:15. Subject: Thirty-one hours"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m01-p01",
              "contextLabel": "POST-04 · Letter 1, Paragraph 1",
              "text": "Your door says that Clive worked for thirty-one hours yesterday. I pay him £14 an hour to dust murderers. I have known him to linger, but not to that extent."
            }
          ],
          "signature": "L. Mabberley"
        },
        {
          "messageId": "m02",
          "from": "Rodney Spurway, Brindlecombe",
          "to": "Leonora Mabberley",
          "sentAt": "27 September 2028, 12:40",
          "subject": "RE: Thirty-one hours",
          "headerPin": {
            "pinId": "d04-m02-h",
            "contextLabel": "POST-04 · Letter 2 Heading",
            "text": "Rodney Spurway, Brindlecombe to Leonora Mabberley, 27 September 2028, 12:40. Subject: RE: Thirty-one hours"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m02-p01",
              "contextLabel": "POST-04 · Letter 2, Paragraph 1",
              "text": "The door does not guess. It measured Mr Tidy at 240 points, and he was Mr Tidy at all of them. When a day comes out long, it is nearly always a friend at another door. I should ask Mr Tidy who his friends are."
            }
          ],
          "signature": "Rodney Spurway"
        },
        {
          "messageId": "m03",
          "from": "Clive Tidy",
          "to": "Leonora Mabberley",
          "sentAt": "28 September 2028, 07:50",
          "subject": "My Tuesday",
          "headerPin": {
            "pinId": "d04-m03-h",
            "contextLabel": "POST-04 · Letter 3 Heading",
            "text": "Clive Tidy to Leonora Mabberley, 28 September 2028, 07:50. Subject: My Tuesday"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m03-p01",
              "contextLabel": "POST-04 · Letter 3, Paragraph 1",
              "text": "Dear Miss Mabberley, I did seven hours on Tuesday, and I do not want the other twenty-four. If I did do them, I would like to know if I had a lunch."
            },
            {
              "pinId": "d04-m03-p02",
              "contextLabel": "POST-04 · Letter 3, Paragraph 2",
              "text": "I have asked round for whoever it was, and nobody will own up. Yours truly, Clive."
            }
          ],
          "signature": "C. Tidy"
        },
        {
          "messageId": "m04",
          "from": "Marlene Ormerod, Tea Room",
          "to": "Leonora Mabberley",
          "sentAt": "29 September 2028, 09:10",
          "subject": "Clive",
          "headerPin": {
            "pinId": "d04-m04-h",
            "contextLabel": "POST-04 · Letter 4 Heading",
            "text": "Marlene Ormerod, Tea Room to Leonora Mabberley, 29 September 2028, 09:10. Subject: Clive"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m04-p01",
              "contextLabel": "POST-04 · Letter 4, Paragraph 1",
              "text": "I gave Clive his dinner at one on Tuesday, and he had one scone after it. A man who had been up all night would have had two."
            },
            {
              "pinId": "d04-m04-p02",
              "contextLabel": "POST-04 · Letter 4, Paragraph 2",
              "text": "I would not go by his face. He has always looked as if he was planning something, and it is only ever dusting."
            }
          ],
          "signature": "Marlene"
        },
        {
          "messageId": "m05",
          "from": "Watch Manager Joan Akehurst, Skelmouth Fire Station",
          "to": "Leonora Mabberley",
          "sentAt": "29 September 2028, 14:20",
          "subject": "Your fire drill",
          "headerPin": {
            "pinId": "d04-m05-h",
            "contextLabel": "POST-04 · Letter 5 Heading",
            "text": "Watch Manager Joan Akehurst, Skelmouth Fire Station to Leonora Mabberley, 29 September 2028, 14:20. Subject: Your fire drill"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m05-p01",
              "contextLabel": "POST-04 · Letter 5, Paragraph 1",
              "text": "At 11:00 on Tuesday your new roll had nine lines on it. There were eight people in the car park, and eight discs on that old board of yours. The roll had Mr C. Tidy in the workshop, so two of my crew went in for him. A man with a feather duster went with them. He was very worried. It was some minutes before anybody asked him his name."
            },
            {
              "pinId": "d04-m05-p02",
              "contextLabel": "POST-04 · Letter 5, Paragraph 2",
              "text": "My crew found nobody in there to rescue. One of them spoke sharply to a lady who would not move, and would like to apologise to Queen Anne."
            },
            {
              "pinId": "d04-m05-p03",
              "contextLabel": "POST-04 · Letter 5, Paragraph 3",
              "text": "I am glad that it was a drill. If there had been smoke, I would still have sent them in."
            }
          ],
          "signature": "J. Akehurst"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-05",
      "code": "GUIDE-05",
      "title": "Guide to the Chamber of Horrors",
      "subtitle": "The staff copy, with where each face came from",
      "categoryLabel": "CATALOGUE",
      "date": "1 May 2023",
      "author": "Leonora Mabberley",
      "headerNotePin": {
        "pinId": "d05-head",
        "contextLabel": "GUIDE-05 · Heading",
        "text": "Visitors get the first three columns. The last one is for us, and Morwenna fills it in when she remembers. Please do not read it out on tours."
      },
      "columns": [
        "No.",
        "Figure",
        "What they did",
        "Made",
        "Face from"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d05-w01-c1",
              "contextLabel": "GUIDE-05 · Row 01 No.",
              "text": "21"
            },
            {
              "pinId": "d05-w01-c2",
              "contextLabel": "GUIDE-05 · Row 01 Figure",
              "text": "Burke"
            },
            {
              "pinId": "d05-w01-c3",
              "contextLabel": "GUIDE-05 · Row 01 What they did",
              "text": "Sold the dead to surgeons, 1828"
            },
            {
              "pinId": "d05-w01-c4",
              "contextLabel": "GUIDE-05 · Row 01 Made",
              "text": "1912"
            },
            {
              "pinId": "d05-w01-c5",
              "contextLabel": "GUIDE-05 · Row 01 Face from",
              "text": "His own. It was taken after they hanged him"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d05-w02-c1",
              "contextLabel": "GUIDE-05 · Row 02 No.",
              "text": "22"
            },
            {
              "pinId": "d05-w02-c2",
              "contextLabel": "GUIDE-05 · Row 02 Figure",
              "text": "Hare"
            },
            {
              "pinId": "d05-w02-c3",
              "contextLabel": "GUIDE-05 · Row 02 What they did",
              "text": "Helped Burke, and got away with it"
            },
            {
              "pinId": "d05-w02-c4",
              "contextLabel": "GUIDE-05 · Row 02 Made",
              "text": "1912"
            },
            {
              "pinId": "d05-w02-c5",
              "contextLabel": "GUIDE-05 · Row 02 Face from",
              "text": "Burke again, with a beard"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d05-w03-c1",
              "contextLabel": "GUIDE-05 · Row 03 No.",
              "text": "23"
            },
            {
              "pinId": "d05-w03-c2",
              "contextLabel": "GUIDE-05 · Row 03 Figure",
              "text": "The Poisoner of Pinner"
            },
            {
              "pinId": "d05-w03-c3",
              "contextLabel": "GUIDE-05 · Row 03 What they did",
              "text": "Four aunts and a lodger, 1871. Nobody ever saw him clearly"
            },
            {
              "pinId": "d05-w03-c4",
              "contextLabel": "GUIDE-05 · Row 03 Made",
              "text": "April 2021"
            },
            {
              "pinId": "d05-w03-c5",
              "contextLabel": "GUIDE-05 · Row 03 Face from",
              "text": "From life. A man at the window"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d05-w04-c1",
              "contextLabel": "GUIDE-05 · Row 04 No.",
              "text": "24"
            },
            {
              "pinId": "d05-w04-c2",
              "contextLabel": "GUIDE-05 · Row 04 Figure",
              "text": "The executioner"
            },
            {
              "pinId": "d05-w04-c3",
              "contextLabel": "GUIDE-05 · Row 04 What they did",
              "text": "Works the guillotine at ten past every hour"
            },
            {
              "pinId": "d05-w04-c4",
              "contextLabel": "GUIDE-05 · Row 04 Made",
              "text": "1958"
            },
            {
              "pinId": "d05-w04-c5",
              "contextLabel": "GUIDE-05 · Row 04 Face from",
              "text": "From life. He had come to read the meter"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d05-w05-c1",
              "contextLabel": "GUIDE-05 · Row 05 No.",
              "text": "25 to 28"
            },
            {
              "pinId": "d05-w05-c2",
              "contextLabel": "GUIDE-05 · Row 05 Figure",
              "text": "The crowd at the guillotine"
            },
            {
              "pinId": "d05-w05-c3",
              "contextLabel": "GUIDE-05 · Row 05 What they did",
              "text": "Knitting, mostly"
            },
            {
              "pinId": "d05-w05-c4",
              "contextLabel": "GUIDE-05 · Row 05 Made",
              "text": "2023"
            },
            {
              "pinId": "d05-w05-c5",
              "contextLabel": "GUIDE-05 · Row 05 Face from",
              "text": "From life. Whoever was in"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d05-w06-c1",
              "contextLabel": "GUIDE-05 · Row 06 No.",
              "text": "29"
            },
            {
              "pinId": "d05-w06-c2",
              "contextLabel": "GUIDE-05 · Row 06 Figure",
              "text": "The Wicked Earl of Strake"
            },
            {
              "pinId": "d05-w06-c3",
              "contextLabel": "GUIDE-05 · Row 06 What they did",
              "text": "Lost most of Surrey at cards"
            },
            {
              "pinId": "d05-w06-c4",
              "contextLabel": "GUIDE-05 · Row 06 Made",
              "text": "1934"
            },
            {
              "pinId": "d05-w06-c5",
              "contextLabel": "GUIDE-05 · Row 06 Face from",
              "text": "A portrait, which he had paid for"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d05-w07-c1",
              "contextLabel": "GUIDE-05 · Row 07 No.",
              "text": "30"
            },
            {
              "pinId": "d05-w07-c2",
              "contextLabel": "GUIDE-05 · Row 07 Figure",
              "text": "The body on the hearthrug"
            },
            {
              "pinId": "d05-w07-c3",
              "contextLabel": "GUIDE-05 · Row 07 What they did",
              "text": "Was stabbed at a party, 1926. No arrest was made"
            },
            {
              "pinId": "d05-w07-c4",
              "contextLabel": "GUIDE-05 · Row 07 Made",
              "text": "1951"
            },
            {
              "pinId": "d05-w07-c5",
              "contextLabel": "GUIDE-05 · Row 07 Face from",
              "text": "From life. Cecil’s uncle, asleep"
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d05-w08-c1",
              "contextLabel": "GUIDE-05 · Row 08 No.",
              "text": "31"
            },
            {
              "pinId": "d05-w08-c2",
              "contextLabel": "GUIDE-05 · Row 08 Figure",
              "text": "The Vicar"
            },
            {
              "pinId": "d05-w08-c3",
              "contextLabel": "GUIDE-05 · Row 08 What they did",
              "text": "Nothing. He was put here during a flood, and nobody likes to ask him to leave"
            },
            {
              "pinId": "d05-w08-c4",
              "contextLabel": "GUIDE-05 · Row 08 Made",
              "text": "1926"
            },
            {
              "pinId": "d05-w08-c5",
              "contextLabel": "GUIDE-05 · Row 08 Face from",
              "text": "Not known"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-06",
      "code": "DAYBOOK-06",
      "title": "Workshop Day Book",
      "subtitle": "What came in, what went out, and what had come off",
      "categoryLabel": "DAY BOOK",
      "date": "27 September 2028",
      "author": "Morwenna Sculthorpe",
      "meetingLocation": "The workshop, over the yard",
      "attendeesPin": {
        "pinId": "d06-who",
        "contextLabel": "DAYBOOK-06 · Present",
        "text": "Morwenna Sculthorpe. Queen Anne, who has a cracked elbow. Anne Boleyn, in part."
      },
      "agendaItems": [
        {
          "heading": "Friday 22 September",
          "entries": [
            {
              "pinId": "d06-fri-1",
              "contextLabel": "DAYBOOK-06 · Friday 22 September, Line 1",
              "text": "Catherine Howard over the yard for her neck. It is always her neck. Stood in the drizzle with her for ten minutes, hunting for my disc. New door would not hear of either of us until I found it."
            },
            {
              "pinId": "d06-fri-2",
              "contextLabel": "DAYBOOK-06 · Friday 22 September, Line 2",
              "text": "Asked Miss Mabberley again which two of the eight wives are the spares. She says that it is too late to ask, as they have all settled in."
            }
          ]
        },
        {
          "heading": "Monday 25 September",
          "entries": [
            {
              "pinId": "d06-mon-1",
              "contextLabel": "DAYBOOK-06 · Monday 25 September, Line 1",
              "text": "Beak marks low down on the glass of the new door, again. He has seen himself in it, and he will not back down."
            },
            {
              "pinId": "d06-mon-2",
              "contextLabel": "DAYBOOK-06 · Monday 25 September, Line 2",
              "text": "No. 23 has no eyebrows. School parties. They are told not to touch, so they pull."
            },
            {
              "pinId": "d06-mon-3",
              "contextLabel": "DAYBOOK-06 · Monday 25 September, Line 3",
              "text": "Fetched him over after closing, in my arms, in the rain. Could not get at my disc. The door let me in all the same. Very civil."
            }
          ]
        },
        {
          "heading": "Tuesday 26 September",
          "entries": [
            {
              "pinId": "d06-tue-1",
              "contextLabel": "DAYBOOK-06 · Tuesday 26 September, Line 1",
              "text": "No. 23 on the bench. Eyebrows, one hair at a time, 212 a side. Hettie counts."
            },
            {
              "pinId": "d06-tue-2",
              "contextLabel": "DAYBOOK-06 · Tuesday 26 September, Line 2",
              "text": "Eleven o’clock, fire bell. Stood in the car park with my tweezers. When I got back, somebody had turned Queen Anne to face the wall."
            }
          ]
        },
        {
          "heading": "Wednesday 27 September",
          "entries": [
            {
              "pinId": "d06-wed-1",
              "contextLabel": "DAYBOOK-06 · Wednesday 27 September, Line 1",
              "text": "Took No. 23 back over at twenty to nine. He looks surprised. They all do at first."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d06-a01",
          "contextLabel": "DAYBOOK-06 · To Do 1",
          "text": "Turn Queen Anne round."
        },
        {
          "pinId": "d06-a02",
          "contextLabel": "DAYBOOK-06 · To Do 2",
          "text": "Get Clive something nice. No reason."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-05",
      "title": "Staff guide to the Chamber of Horrors",
      "providerName": "Mabberley’s Waxworks, the ticket desk",
      "description": "The eleven figures that Clive dusts, what they did, and where Morwenna found their faces.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "Workshop day book",
      "providerName": "Mabberley’s Waxworks, the workshop",
      "description": "What was on the bench that week. There is wax on most of it.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Morwenna Sculthorpe",
      "role": "Modeller",
      "organisation": "Mabberley’s Waxworks",
      "location": "In the workshop, over the yard",
      "look": {
        "skin": 3,
        "hair": "bun",
        "tone": "grey",
        "top": "apron",
        "colour": "cream",
        "specs": "half",
        "extra": "pencil",
        "lines": true
      },
      "bio": "Came for a week in 1984 and has made heads ever since. She looks at everybody for slightly too long.",
      "openingLine": "Mind the bucket, love. That is most of Anne Boleyn.",
      "defaultPinReaction": "I could not tell you, love. I mostly do heads.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-06"
        ],
        "reaction": "That is my book. I put down what comes in, what goes out, and who has been pulling at it."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What did you fetch on Monday evening?",
          "response": "The Poisoner of Pinner. He had lost both eyebrows, and you cannot poison anybody with a face like that. They would see you coming. I took him over the yard in my arms, like a bride. He is four stone, and he does not help.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Morwenna Sculthorpe on Monday Evening"
        },
        {
          "id": "p01-q02",
          "prompt": "How did you open the workshop door?",
          "response": "I did not. My disc was in my apron, and I had my arms full. I stood there in the wet, and the door spoke up and opened by itself. I thought that it had got to know me. It has never done it when I was on my own.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Morwenna Sculthorpe on the Door"
        },
        {
          "id": "p01-q03",
          "prompt": "Do people know when you use their faces?",
          "response": "The dead ones have never complained. The living ones I do not always mention it to. You tell a man that he would make a lovely strangler, and he goes quiet. There is one that I have been meaning to tell for seven years. It never seems to be the moment.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Morwenna Sculthorpe on Borrowed Faces"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d05-w03-c1",
            "d05-w03-c2",
            "d05-w03-c3",
            "d05-w03-c4",
            "d05-w03-c5",
            "d03-w05-c1",
            "d03-w05-c2",
            "d03-w05-c3",
            "d03-w05-c4",
            "d03-w05-c5"
          ],
          "reaction": "He looked in at me through that window with a cloth in his hand, and I thought: there is my poisoner. I took the cast the same afternoon. I told him that it was for a hat. He still asks after the hat.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Morwenna Sculthorpe shown the Man at the Window",
          "early": {
            "questionId": "p01-q03",
            "reaction": "That is a very good face. I shall not say any more about it.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Morwenna Sculthorpe on a Good Face"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-e06",
            "d02-e13",
            "d02-e12",
            "d02-e09"
          ],
          "reaction": "“How do, Clive.” It said that to me on the Monday, and “Mind how you go, Clive” on the Wednesday. I was the only one there with a pulse. I am five foot one, and I was quite put out.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Morwenna Sculthorpe shown Clive’s Hours"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-e01",
            "d02-e08",
            "d06-mon-1"
          ],
          "reaction": "The door says that he is not known. He is known to me. He is a herring gull. He comes for my sandwiches, and he stays for the fight.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Morwenna Sculthorpe shown the Early Caller"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d04-m05-p01",
            "d04-m05-p02",
            "d04-m05-p03",
            "d02-e10",
            "d06-tue-2"
          ],
          "reaction": "They looked under the bench and behind Queen Anne. The Poisoner was on the bench, with a towel round his neck. One of them said “Excuse me, sir” and reached across him for a torch.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Morwenna Sculthorpe shown the Fire Drill"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d02-e04",
            "d01-r02-a",
            "d01-r02-c",
            "d01-r02-q"
          ],
          "reaction": "Of course it was refused. A photograph is flat. I have spent 44 years putting the rest of it back.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Morwenna Sculthorpe shown the Photograph"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d01-r03-a",
            "d01-r03-c",
            "d01-r03-q",
            "d03-w03-c1",
            "d03-w03-c2",
            "d03-w03-c3",
            "d03-w03-c4",
            "d03-w03-c5"
          ],
          "reaction": "I measure faces for a living, and I do not care to have it done to me. Nobody asked me why. I had an answer ready, too.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Morwenna Sculthorpe shown the Choice of a Disc"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d02-e07",
            "d02-e14"
          ],
          "reaction": "Out without going in, and in without going out. That is me, number three. I had my arms full both times. It makes me sound a good deal more interesting than I am.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Morwenna Sculthorpe shown Disc 3"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a photograph will not open a door."
      },
      {
        "id": "c-02",
        "text": "The supplier says that anybody may use a brass disc instead, at the same pay."
      },
      {
        "id": "c-03",
        "text": "The supplier says that a door opens only for the person that it has measured."
      },
      {
        "id": "c-04",
        "text": "The supplier says that a face is wiped by the working day after somebody leaves."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A friend showed the workshop door Clive’s brass disc, and it opened."
      },
      {
        "id": "e-02",
        "text": "The workshop door opened to Clive’s face, and Clive was not behind it."
      },
      {
        "id": "e-03",
        "text": "A friend held up Clive’s photograph at the workshop door, and it opened."
      },
      {
        "id": "e-04",
        "text": "Clive was in the workshop until Wednesday, and he has not told anybody."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Staff who will not be measured could be paid less than the staff who will."
      },
      {
        "id": "m-02",
        "text": "The faces of people who have left could be copied, and used at the doors of another firm."
      },
      {
        "id": "m-03",
        "text": "Staff could be shut out in the rain, and lose an hour’s pay, by a door that has forgotten them."
      },
      {
        "id": "m-04",
        "text": "Somebody who is not on the staff is let in and paid, and a fire crew goes in to look for them."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Clive Tidy’s face is measured again, with more care, before we sign."
    },
    {
      "id": "k-02",
      "text": "Both doors want a brass disc as well as a face, starting on the day that we sign."
    },
    {
      "id": "k-03",
      "text": "The ticket desk tries the photograph every morning, and not only on Mondays, starting on the day that we sign."
    },
    {
      "id": "k-04",
      "text": "Before we sign, we spend a day trying to get past both doors with anything that we like, and neither of them opens."
    },
    {
      "id": "k-05",
      "text": "Brindlecombe takes all reasonable steps to keep out anybody unusual."
    },
    {
      "id": "k-06",
      "text": "The front desk keeps the hours and the fire roll from the brass board, and not from the doors, starting on the day that we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
