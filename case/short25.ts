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
