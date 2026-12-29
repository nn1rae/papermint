import type { CaseDefinition } from '../src/engine/types';

export const SHORT_14: CaseDefinition = {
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
  "id": "vesperline-skystave-2028",
  "title": "The Last Firework Is Always Red",
  "clientOrganisation": "Mallender & Daughters, Fireworks",
  "clientSector": "Family firework displays, since 1926",
  "supplierName": "Vesperline Cueworks Ltd",
  "proposedService": "Skystave, which plans each display and fires every cue in time with the music",
  "dataHeldSummary": "The plan, the music and the firing log of every display",
  "contractValueSummary": "£5,200 a year",
  "decisionDeadlineSummary": "Friday 24 March 2028, 17:00",
  "briefLeadText": "We have made fireworks in this yard since 1926. Every display ends on one red, and we have never told a customer why. Now I want to buy Skystave, which fires the whole show in time with the music. Everybody asks me if it will all go off at once. It will not. We have had it out twice, and the crew liked it. Aunt Philadelphia did not. She would not say why. She only said that it is all in the Book, and that we have all read it. I have read it. Now you read it, and tell me if I can sign.",
  "managerName": "Sybil Mallender",
  "managerRole": "Head of the firm",
  "places": [
    {
      "id": "place-01",
      "name": "The Mallender yard",
      "kindLabel": "FIREWORKS · SINCE 1926",
      "city": "Near Harkdown airfield",
      "summary": "Brown paper, string, woodsmoke and a flock of geese.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Vesperline",
      "kindLabel": "SUPPLIER · SKYSTAVE",
      "city": "Above an old cinema",
      "summary": "Eleven computers and a piano.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "email",
      "id": "doc-01",
      "code": "POST-01",
      "title": "Letters About the Red",
      "subtitle": "From the blue folder in the yard office",
      "categoryLabel": "LETTERS",
      "date": "14 January 2028",
      "author": "Philadelphia Mallender",
      "messages": [
        {
          "messageId": "m01",
          "from": "Mrs Hotchkin",
          "to": "Miss Philadelphia Mallender",
          "sentAt": "4 June 2019",
          "subject": "My daughter’s wedding",
          "headerPin": {
            "pinId": "d01-m01-h",
            "contextLabel": "POST-01 · Letter 1 Heading",
            "text": "Mrs Hotchkin to Miss Philadelphia Mallender, 4 June 2019. Subject: My daughter’s wedding"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m01-p01",
              "contextLabel": "POST-01 · Letter 1, Paragraph 1",
              "text": "Dear Miss Mallender, My daughter will be married on Saturday 14 September 2019. Everything is to be sage and ivory. The cushions are sage. The horse is ivory."
            },
            {
              "pinId": "d01-m01-p02",
              "contextLabel": "POST-01 · Letter 1, Paragraph 2",
              "text": "I understand that your displays end on a red one. Could ours end on ivory instead? Red will go with nothing."
            }
          ],
          "signature": "Mrs Hotchkin"
        },
        {
          "messageId": "m02",
          "from": "Miss Philadelphia Mallender",
          "to": "Mrs Hotchkin",
          "sentAt": "7 June 2019",
          "subject": "RE: My daughter’s wedding",
          "headerPin": {
            "pinId": "d01-m02-h",
            "contextLabel": "POST-01 · Letter 2 Heading",
            "text": "Miss Philadelphia Mallender to Mrs Hotchkin, 7 June 2019. Subject: RE: My daughter’s wedding"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m02-p01",
              "contextLabel": "POST-01 · Letter 2, Paragraph 1",
              "text": "Dear Mrs Hotchkin, You shall have forty ivory ones, and they will look very well above the horse. The last one is red."
            }
          ],
          "signature": "P. Mallender"
        },
        {
          "messageId": "m03",
          "from": "Mrs Hotchkin",
          "to": "Miss Philadelphia Mallender",
          "sentAt": "11 June 2019",
          "subject": "RE: My daughter’s wedding",
          "headerPin": {
            "pinId": "d01-m03-h",
            "contextLabel": "POST-01 · Letter 3 Heading",
            "text": "Mrs Hotchkin to Miss Philadelphia Mallender, 11 June 2019. Subject: RE: My daughter’s wedding"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m03-p01",
              "contextLabel": "POST-01 · Letter 3, Paragraph 1",
              "text": "Dear Miss Mallender, Would it consider a dusty pink?"
            }
          ],
          "signature": "Mrs Hotchkin"
        },
        {
          "messageId": "m04",
          "from": "Miss Philadelphia Mallender",
          "to": "Mrs Hotchkin",
          "sentAt": "14 June 2019",
          "subject": "RE: My daughter’s wedding",
          "headerPin": {
            "pinId": "d01-m04-h",
            "contextLabel": "POST-01 · Letter 4 Heading",
            "text": "Miss Philadelphia Mallender to Mrs Hotchkin, 14 June 2019. Subject: RE: My daughter’s wedding"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m04-p01",
              "contextLabel": "POST-01 · Letter 4, Paragraph 1",
              "text": "Dear Mrs Hotchkin, No. I am sorry about the cushions."
            }
          ],
          "signature": "P. Mallender"
        },
        {
          "messageId": "m05",
          "from": "Mrs Hotchkin",
          "to": "Miss Philadelphia Mallender",
          "sentAt": "17 September 2019",
          "subject": "After the wedding",
          "headerPin": {
            "pinId": "d01-m05-h",
            "contextLabel": "POST-01 · Letter 5 Heading",
            "text": "Mrs Hotchkin to Miss Philadelphia Mallender, 17 September 2019. Subject: After the wedding"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m05-p01",
              "contextLabel": "POST-01 · Letter 5, Paragraph 1",
              "text": "Dear Miss Mallender, The ivory ones were beautiful. I cried, and it was not on the schedule."
            },
            {
              "pinId": "d01-m05-p02",
              "contextLabel": "POST-01 · Letter 5, Paragraph 2",
              "text": "Then it was dark for a full four minutes. People began to find their coats. The horse was put away. And then up went your red. What were we waiting for?"
            }
          ],
          "signature": "Mrs Hotchkin"
        },
        {
          "messageId": "m06",
          "from": "Miss Philadelphia Mallender",
          "to": "Mrs Hotchkin",
          "sentAt": "20 September 2019",
          "subject": "RE: After the wedding",
          "headerPin": {
            "pinId": "d01-m06-h",
            "contextLabel": "POST-01 · Letter 6 Heading",
            "text": "Miss Philadelphia Mallender to Mrs Hotchkin, 20 September 2019. Subject: RE: After the wedding"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m06-p01",
              "contextLabel": "POST-01 · Letter 6, Paragraph 1",
              "text": "Dear Mrs Hotchkin, We were waiting for the red. It is always last."
            }
          ],
          "signature": "P. Mallender"
        },
        {
          "messageId": "m07",
          "from": "Mrs Hotchkin",
          "to": "Miss Philadelphia Mallender",
          "sentAt": "24 September 2019",
          "subject": "RE: After the wedding",
          "headerPin": {
            "pinId": "d01-m07-h",
            "contextLabel": "POST-01 · Letter 7 Heading",
            "text": "Mrs Hotchkin to Miss Philadelphia Mallender, 24 September 2019. Subject: RE: After the wedding"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m07-p01",
              "contextLabel": "POST-01 · Letter 7, Paragraph 1",
              "text": "Dear Miss Mallender, It was a very good red."
            }
          ],
          "signature": "Mrs Hotchkin"
        },
        {
          "messageId": "m08",
          "from": "Auberon Pipewell, Vesperline",
          "to": "Miss Philadelphia Mallender",
          "sentAt": "11 January 2028",
          "subject": "Your last firework",
          "headerPin": {
            "pinId": "d01-m08-h",
            "contextLabel": "POST-01 · Letter 8 Heading",
            "text": "Auberon Pipewell, Vesperline to Miss Philadelphia Mallender, 11 January 2028. Subject: Your last firework"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m08-p01",
              "contextLabel": "POST-01 · Letter 8, Paragraph 1",
              "text": "Dear Miss Mallender, I am setting your displays to music, so that each shell opens on its beat. Nothing can be fired until two people have turned their keys, and Hold stops the music and the cues together."
            },
            {
              "pinId": "d01-m08-p02",
              "contextLabel": "POST-01 · Letter 8, Paragraph 2",
              "text": "Your firm’s order form says: “Finale: one red. Tradition. Not to be altered.” I would not dream of it. But I played the organ in a cinema for nineteen years, and I always ask people about their endings. Is there anything that I should know about the red?"
            }
          ],
          "signature": "Auberon Pipewell"
        },
        {
          "messageId": "m09",
          "from": "Miss Philadelphia Mallender",
          "to": "Auberon Pipewell, Vesperline",
          "sentAt": "14 January 2028",
          "subject": "RE: Your last firework",
          "headerPin": {
            "pinId": "d01-m09-h",
            "contextLabel": "POST-01 · Letter 9 Heading",
            "text": "Miss Philadelphia Mallender to Auberon Pipewell, Vesperline, 14 January 2028. Subject: RE: Your last firework"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m09-p01",
              "contextLabel": "POST-01 · Letter 9, Paragraph 1",
              "text": "Dear Mr Pipewell, It has been red since 1926. My father never discussed it with anybody outside the yard, and I do not propose to start."
            }
          ],
          "signature": "P. Mallender"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-02",
      "code": "BOOK-02",
      "title": "The Field Book",
      "subtitle": "November 2027 to March 2028",
      "categoryLabel": "FIELD BOOK",
      "date": "12 March 2028",
      "author": "Nat Mallender",
      "meetingLocation": "In the van, in a cake tin",
      "attendeesPin": {
        "pinId": "d02-who",
        "contextLabel": "BOOK-02 · Who Keeps It",
        "text": "Written up after every display by Nat Mallender, aged 19. The crew is Sybil, Hetty Cragg, who drives the van, Aunt Philadelphia and me."
      },
      "agendaItems": [
        {
          "heading": "Friday 5 November 2027, the parish bonfire",
          "entries": [
            {
              "pinId": "d02-n01",
              "contextLabel": "BOOK-02 · Friday 5 November 2027, the parish bonfire, Line 1",
              "text": "Fired by hand, 96 tubes, standing in their racks like milk bottles, with one shell in each. The field smelled of toffee, wet wool and gunpowder, which I believe is what being happy smells of."
            },
            {
              "pinId": "d02-n02",
              "contextLabel": "BOOK-02 · Friday 5 November 2027, the parish bonfire, Line 2",
              "text": "For anybody who reads this later: Aunt Philadelphia presses the red herself. She sits in a folding chair with a board on her knee and a stub of pencil, and she will not be spoken to."
            },
            {
              "pinId": "d02-n03",
              "contextLabel": "BOOK-02 · Friday 5 November 2027, the parish bonfire, Line 3",
              "text": "We bet on how long she will keep us waiting. Whoever is furthest out folds the wet tarpaulin."
            },
            {
              "pinId": "d02-n04",
              "contextLabel": "BOOK-02 · Friday 5 November 2027, the parish bonfire, Line 4",
              "text": "Every tube empty. The red came 45 seconds after the last gold. Hetty had said one minute, and won."
            }
          ]
        },
        {
          "heading": "Saturday 13 November 2027, a golden wedding",
          "entries": [
            {
              "pinId": "d02-n05",
              "contextLabel": "BOOK-02 · Saturday 13 November 2027, a golden wedding, Line 1",
              "text": "Fired by hand, 60 tubes, behind the rugby club. They had asked for willows. A willow is the gold kind that hangs in the air and comes down slowly, as though it would rather not. They held hands the whole way through."
            },
            {
              "pinId": "d02-n06",
              "contextLabel": "BOOK-02 · Saturday 13 November 2027, a golden wedding, Line 2",
              "text": "The red came at 3 minutes 10. Two tubes had not gone. She had both of them on her board, so we walked round them and left them for the morning."
            },
            {
              "pinId": "d02-n07",
              "contextLabel": "BOOK-02 · Saturday 13 November 2027, a golden wedding, Line 3",
              "text": "I asked her how she knew. She said that a tube which does not go is louder than one which does."
            }
          ]
        },
        {
          "heading": "Friday 31 December 2027, the quay",
          "entries": [
            {
              "pinId": "d02-n08",
              "contextLabel": "BOOK-02 · Friday 31 December 2027, the quay, Line 1",
              "text": "Fired by hand, 120 tubes, in the rain. It was like being told off for an hour. Everything smelled of tar and chips."
            },
            {
              "pinId": "d02-n09",
              "contextLabel": "BOOK-02 · Friday 31 December 2027, the quay, Line 2",
              "text": "The red came at 6 minutes 30. In the fifth minute a man shouted, “Is that it?” Then up it went, and everybody on that wet quay had the same colour face. Sybil had said six minutes, and won."
            },
            {
              "pinId": "d02-n10",
              "contextLabel": "BOOK-02 · Friday 31 December 2027, the quay, Line 3",
              "text": "Five tubes had not gone. It took us until noon on New Year’s Day to bring everything home."
            }
          ]
        },
        {
          "heading": "Saturday 26 February 2028, first trial of Skystave",
          "entries": [
            {
              "pinId": "d02-n11",
              "contextLabel": "BOOK-02 · Saturday 26 February 2028, first trial of Skystave, Line 1",
              "text": "Our own paddock, 60 tubes, for an audience of geese. The computer pressed everything. It was like watching a film."
            },
            {
              "pinId": "d02-n12",
              "contextLabel": "BOOK-02 · Saturday 26 February 2028, first trial of Skystave, Line 2",
              "text": "Every tube empty. The red came at 2 seconds, before Hetty had got the tin out for the bets. Aunt Philadelphia had brought her chair. She folded it up again."
            }
          ]
        },
        {
          "heading": "Saturday 11 March 2028, second trial, the Lantern Supper",
          "entries": [
            {
              "pinId": "d02-n13",
              "contextLabel": "BOOK-02 · Saturday 11 March 2028, second trial, the Lantern Supper, Line 1",
              "text": "The cricket ground, 188 tubes, music, four hundred paper lanterns and a hog roast. I would like my own wedding to smell like that. The computer sent every shell up before its beat, some by a second and some by four. I was counting."
            },
            {
              "pinId": "d02-n14",
              "contextLabel": "BOOK-02 · Saturday 11 March 2028, second trial, the Lantern Supper, Line 2",
              "text": "At seven minutes past nine a heron walked out in front of the racks. Sybil pressed Hold. The music stopped, the fireworks stopped, and four hundred people watched a heron think. Then it all went on from the same note."
            },
            {
              "pinId": "d02-n15",
              "contextLabel": "BOOK-02 · Saturday 11 March 2028, second trial, the Lantern Supper, Line 3",
              "text": "The red came at 2 seconds. We have given up the bets. There is no sport in it. We were over the rope with torches by 21:21."
            },
            {
              "pinId": "d02-n16",
              "contextLabel": "BOOK-02 · Saturday 11 March 2028, second trial, the Lantern Supper, Line 4",
              "text": "I stood beside rack 4 with a flask of soup and shone my torch along it. It was like the top table after a wedding. Most of the glasses were empty, and some were not."
            },
            {
              "pinId": "d02-n17",
              "contextLabel": "BOOK-02 · Saturday 11 March 2028, second trial, the Lantern Supper, Line 5",
              "text": "Aunt Philadelphia had stayed in the van with her board, because nobody had asked her for it. She got out and called me by my whole name, in front of the caterers. She has not done that since the goose."
            }
          ]
        },
        {
          "heading": "Inside the back cover, the rules of 1926",
          "entries": [
            {
              "pinId": "d02-n18",
              "contextLabel": "BOOK-02 · Inside the back cover, the rules of 1926, Line 1",
              "text": "String is to be kept. There is no such thing as a short piece of string."
            },
            {
              "pinId": "d02-n19",
              "contextLabel": "BOOK-02 · Inside the back cover, the rules of 1926, Line 2",
              "text": "Cotton or wool in the sheds. If your shirt crackles when you take it off, it stays at home."
            },
            {
              "pinId": "d02-n20",
              "contextLabel": "BOOK-02 · Inside the back cover, the rules of 1926, Line 3",
              "text": "No one is to cross the rope before the red, whatever the weather."
            },
            {
              "pinId": "d02-n21",
              "contextLabel": "BOOK-02 · Inside the back cover, the rules of 1926, Line 4",
              "text": "Geese are to be shut in before dusk. They hold it against you."
            },
            {
              "pinId": "d02-n22",
              "contextLabel": "BOOK-02 · Inside the back cover, the rules of 1926, Line 5",
              "text": "If a customer asks about the red, be civil and say nothing. They have paid to look up."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d02-a01",
          "contextLabel": "BOOK-02 · To Do 1",
          "text": "The Harbour Supper is on Saturday 15 April. Bring the big tarpaulin."
        },
        {
          "pinId": "d02-a02",
          "contextLabel": "BOOK-02 · To Do 2",
          "text": "Buy Aunt Philadelphia a new pencil. That one is an inch long."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "LOG-03",
      "title": "Firing Log",
      "subtitle": "The Lantern Supper, 11 March",
      "categoryLabel": "SYSTEM LOG",
      "date": "11 March 2028",
      "author": "Vesperline Cueworks Ltd",
      "systemName": "Skystave",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Part of the log for Saturday 11 March 2028. A cue is one instruction to one tube. The brackets show what came back, and a dash means that nothing did. The 181 cues left out all came back GONE."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "17:30:00",
          "actor": "skystave",
          "sourceIp": "Office",
          "action": "MESSAGE OUT",
          "target": "tower@harkdown.example",
          "outcome": "–",
          "detail": "Place, start time and greatest height."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "20:52:10",
          "actor": "n.mallender",
          "sourceIp": "North end",
          "action": "KEY TURNED",
          "target": "All racks",
          "outcome": "LOCKED",
          "detail": "One key of two."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "20:52:41",
          "actor": "s.mallender",
          "sourceIp": "South end",
          "action": "KEY TURNED",
          "target": "All racks",
          "outcome": "READY",
          "detail": "Two keys of two."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "21:00:00",
          "actor": "s.mallender",
          "sourceIp": "Desk",
          "action": "START",
          "target": "Music",
          "outcome": "PLAYING",
          "detail": "188 cues to send."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "21:04:12",
          "actor": "skystave",
          "sourceIp": "Rack 4",
          "action": "CUE 61",
          "target": "Tube 11",
          "outcome": "–",
          "detail": "Due at 21:04:15."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "21:04:13",
          "actor": "skystave",
          "sourceIp": "Rack 4",
          "action": "CUE 62",
          "target": "Tube 12",
          "outcome": "–",
          "detail": "Due at 21:04:15."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "21:04:14",
          "actor": "skystave",
          "sourceIp": "Rack 5",
          "action": "CUE 63",
          "target": "Tube 1",
          "outcome": "GONE",
          "detail": "Due at 21:04:15."
        },
        {
          "pinId": "d03-e08",
          "contextLabel": "LOG-03 · Row 08",
          "timestamp": "21:07:10",
          "actor": "s.mallender",
          "sourceIp": "Desk",
          "action": "HOLD",
          "target": "Music and cues",
          "outcome": "STOPPED",
          "detail": "Reason given: heron."
        },
        {
          "pinId": "d03-e09",
          "contextLabel": "LOG-03 · Row 09",
          "timestamp": "21:07:50",
          "actor": "s.mallender",
          "sourceIp": "Desk",
          "action": "GO ON",
          "target": "Music and cues",
          "outcome": "PLAYING",
          "detail": "Held for 40 seconds. In step."
        },
        {
          "pinId": "d03-e10",
          "contextLabel": "LOG-03 · Row 10",
          "timestamp": "21:10:59",
          "actor": "skystave",
          "sourceIp": "Rack 6",
          "action": "CUE 118",
          "target": "Tube 9",
          "outcome": "GONE",
          "detail": "Due at 21:11:00."
        },
        {
          "pinId": "d03-e11",
          "contextLabel": "LOG-03 · Row 11",
          "timestamp": "21:14:31",
          "actor": "skystave",
          "sourceIp": "Rack 4",
          "action": "CUE 140",
          "target": "Tube 20",
          "outcome": "–",
          "detail": "Due at 21:14:35."
        },
        {
          "pinId": "d03-e12",
          "contextLabel": "LOG-03 · Row 12",
          "timestamp": "21:19:24",
          "actor": "skystave",
          "sourceIp": "Rack 7",
          "action": "CUE 187",
          "target": "Tube 24",
          "outcome": "GONE",
          "detail": "Due at 21:19:28."
        },
        {
          "pinId": "d03-e13",
          "contextLabel": "LOG-03 · Row 13",
          "timestamp": "21:19:27",
          "actor": "skystave",
          "sourceIp": "Rack 8",
          "action": "CUE 188",
          "target": "Tube 1, red",
          "outcome": "GONE",
          "detail": "Due at 21:19:30."
        },
        {
          "pinId": "d03-e14",
          "contextLabel": "LOG-03 · Row 14",
          "timestamp": "21:19:28",
          "actor": "skystave",
          "sourceIp": "Desk",
          "action": "LAST CHORD",
          "target": "Music",
          "outcome": "–",
          "detail": "Played to the end."
        },
        {
          "pinId": "d03-e15",
          "contextLabel": "LOG-03 · Row 15",
          "timestamp": "21:19:31",
          "actor": "skystave",
          "sourceIp": "Desk",
          "action": "FINAL REPORT",
          "target": "The whole display",
          "outcome": "COMPLETE",
          "detail": "188 of 188 cues sent."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "TRIAL-04",
      "title": "Report on Two Trials",
      "subtitle": "Vesperline to the Mallender yard",
      "categoryLabel": "TRIAL REPORT",
      "date": "13 March 2028",
      "author": "Auberon Pipewell",
      "meetingLocation": "The paddock and the cricket ground",
      "attendeesPin": {
        "pinId": "d04-who",
        "contextLabel": "TRIAL-04 · Present",
        "text": "Sybil, Nat and Miss Philadelphia Mallender, Hetty Cragg, Auberon Pipewell and a heron."
      },
      "agendaItems": [
        {
          "heading": "What went well",
          "entries": [
            {
              "pinId": "d04-n01",
              "contextLabel": "TRIAL-04 · What went well, Line 1",
              "text": "On 26 February Skystave sent 60 cues of 60. On 11 March it sent 188 of 188. Both displays were complete."
            },
            {
              "pinId": "d04-n02",
              "contextLabel": "TRIAL-04 · What went well, Line 2",
              "text": "The first gold palm opened on the first note of the waltz, and four hundred people breathed in together. I have waited all my life for an audience to do that on time."
            },
            {
              "pinId": "d04-n03",
              "contextLabel": "TRIAL-04 · What went well, Line 3",
              "text": "The heron cost us forty seconds and not one beat."
            }
          ]
        },
        {
          "heading": "What we have improved",
          "entries": [
            {
              "pinId": "d04-n04",
              "contextLabel": "TRIAL-04 · What we have improved, Line 1",
              "text": "The ending. In the old displays there was an awkward gap before the red. I am told that it was sometimes six minutes. I have sat in the dark in front of a full house, and I know how long six minutes is."
            },
            {
              "pinId": "d04-n05",
              "contextLabel": "TRIAL-04 · What we have improved, Line 2",
              "text": "We have closed the gap. The red now opens two seconds after the last chord, at every display, and nobody has to think about it."
            },
            {
              "pinId": "d04-n06",
              "contextLabel": "TRIAL-04 · What we have improved, Line 3",
              "text": "The red itself is exactly as ordered. We have not touched the colour."
            }
          ]
        },
        {
          "heading": "What is left to do",
          "entries": [
            {
              "pinId": "d04-n07",
              "contextLabel": "TRIAL-04 · What is left to do, Line 1",
              "text": "One loudspeaker by the pavilion needs a longer cable."
            },
            {
              "pinId": "d04-n08",
              "contextLabel": "TRIAL-04 · What is left to do, Line 2",
              "text": "Miss Mallender watched from the van. I asked her what she thought of the ending. She said that it was very punctual."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-a01",
          "contextLabel": "TRIAL-04 · Next 1",
          "text": "Auberon to choose music for the Harbour Supper on 15 April. No sea shanties. Sybil was firm."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-05",
      "code": "CUES-05",
      "title": "Cue Sheet",
      "subtitle": "The Lantern Supper, 7 cues of 188",
      "categoryLabel": "CUE SHEET",
      "date": "8 March 2028",
      "author": "Auberon Pipewell",
      "headerNotePin": {
        "pinId": "d05-head",
        "contextLabel": "CUES-05 · Heading",
        "text": "Times are minutes and seconds of music. Rise is how long a shell climbs before it opens, so it has to leave the tube that much sooner. From the order form: “Finale: one red. Tradition. Not to be altered.”"
      },
      "columns": [
        "Cue",
        "Seen at",
        "What people see",
        "Rise",
        "Leaves at"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d05-w01-c1",
              "contextLabel": "CUES-05 · Row 01 Cue",
              "text": "61"
            },
            {
              "pinId": "d05-w01-c2",
              "contextLabel": "CUES-05 · Row 01 Seen at",
              "text": "4:15"
            },
            {
              "pinId": "d05-w01-c3",
              "contextLabel": "CUES-05 · Row 01 What people see",
              "text": "A silver palm, for the trumpets"
            },
            {
              "pinId": "d05-w01-c4",
              "contextLabel": "CUES-05 · Row 01 Rise",
              "text": "3 seconds"
            },
            {
              "pinId": "d05-w01-c5",
              "contextLabel": "CUES-05 · Row 01 Leaves at",
              "text": "4:12"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d05-w02-c1",
              "contextLabel": "CUES-05 · Row 02 Cue",
              "text": "62"
            },
            {
              "pinId": "d05-w02-c2",
              "contextLabel": "CUES-05 · Row 02 Seen at",
              "text": "4:15"
            },
            {
              "pinId": "d05-w02-c3",
              "contextLabel": "CUES-05 · Row 02 What people see",
              "text": "A green peony, which is round and has no tail"
            },
            {
              "pinId": "d05-w02-c4",
              "contextLabel": "CUES-05 · Row 02 Rise",
              "text": "2 seconds"
            },
            {
              "pinId": "d05-w02-c5",
              "contextLabel": "CUES-05 · Row 02 Leaves at",
              "text": "4:13"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d05-w03-c1",
              "contextLabel": "CUES-05 · Row 03 Cue",
              "text": "63"
            },
            {
              "pinId": "d05-w03-c2",
              "contextLabel": "CUES-05 · Row 03 Seen at",
              "text": "4:15"
            },
            {
              "pinId": "d05-w03-c3",
              "contextLabel": "CUES-05 · Row 03 What people see",
              "text": "A gold comet, straight up"
            },
            {
              "pinId": "d05-w03-c4",
              "contextLabel": "CUES-05 · Row 03 Rise",
              "text": "1 second"
            },
            {
              "pinId": "d05-w03-c5",
              "contextLabel": "CUES-05 · Row 03 Leaves at",
              "text": "4:14"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d05-w04-c1",
              "contextLabel": "CUES-05 · Row 04 Cue",
              "text": "118"
            },
            {
              "pinId": "d05-w04-c2",
              "contextLabel": "CUES-05 · Row 04 Seen at",
              "text": "10:20"
            },
            {
              "pinId": "d05-w04-c3",
              "contextLabel": "CUES-05 · Row 04 What people see",
              "text": "Small white crackle, like frying"
            },
            {
              "pinId": "d05-w04-c4",
              "contextLabel": "CUES-05 · Row 04 Rise",
              "text": "1 second"
            },
            {
              "pinId": "d05-w04-c5",
              "contextLabel": "CUES-05 · Row 04 Leaves at",
              "text": "10:19"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d05-w05-c1",
              "contextLabel": "CUES-05 · Row 05 Cue",
              "text": "140"
            },
            {
              "pinId": "d05-w05-c2",
              "contextLabel": "CUES-05 · Row 05 Seen at",
              "text": "13:55"
            },
            {
              "pinId": "d05-w05-c3",
              "contextLabel": "CUES-05 · Row 05 What people see",
              "text": "A gold willow. Hold the slow tune under it"
            },
            {
              "pinId": "d05-w05-c4",
              "contextLabel": "CUES-05 · Row 05 Rise",
              "text": "4 seconds"
            },
            {
              "pinId": "d05-w05-c5",
              "contextLabel": "CUES-05 · Row 05 Leaves at",
              "text": "13:51"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d05-w06-c1",
              "contextLabel": "CUES-05 · Row 06 Cue",
              "text": "187"
            },
            {
              "pinId": "d05-w06-c2",
              "contextLabel": "CUES-05 · Row 06 Seen at",
              "text": "18:48"
            },
            {
              "pinId": "d05-w06-c3",
              "contextLabel": "CUES-05 · Row 06 What people see",
              "text": "The biggest gold willow, on the last chord"
            },
            {
              "pinId": "d05-w06-c4",
              "contextLabel": "CUES-05 · Row 06 Rise",
              "text": "4 seconds"
            },
            {
              "pinId": "d05-w06-c5",
              "contextLabel": "CUES-05 · Row 06 Leaves at",
              "text": "18:44"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d05-w07-c1",
              "contextLabel": "CUES-05 · Row 07 Cue",
              "text": "188"
            },
            {
              "pinId": "d05-w07-c2",
              "contextLabel": "CUES-05 · Row 07 Seen at",
              "text": "18:50"
            },
            {
              "pinId": "d05-w07-c3",
              "contextLabel": "CUES-05 · Row 07 What people see",
              "text": "The red. Two seconds after the last chord"
            },
            {
              "pinId": "d05-w07-c4",
              "contextLabel": "CUES-05 · Row 07 Rise",
              "text": "3 seconds"
            },
            {
              "pinId": "d05-w07-c5",
              "contextLabel": "CUES-05 · Row 07 Leaves at",
              "text": "18:47"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-06",
      "code": "MAIL-06",
      "title": "Messages with the Tower",
      "subtitle": "The yard and Harkdown airfield",
      "categoryLabel": "EMAIL",
      "date": "13 March 2028",
      "author": "Sybil Mallender",
      "messages": [
        {
          "messageId": "m01",
          "from": "Skystave, for Mallender & Daughters",
          "to": "The tower, Harkdown",
          "sentAt": "11 March 2028, 17:30",
          "subject": "Fireworks tonight",
          "headerPin": {
            "pinId": "d06-m01-h",
            "contextLabel": "MAIL-06 · Email 1 Heading",
            "text": "Skystave, for Mallender & Daughters to The tower, Harkdown, 11 March 2028, 17:30. Subject: Fireworks tonight"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-m01-p01",
              "contextLabel": "MAIL-06 · Email 1, Paragraph 1",
              "text": "Fireworks at the cricket ground, two miles west of you, at 21:00 tonight. This message gives the place, the start time and the greatest height. It was sent by a computer."
            }
          ],
          "signature": "Skystave"
        },
        {
          "messageId": "m02",
          "from": "The tower, Harkdown",
          "to": "Sybil Mallender",
          "sentAt": "11 March 2028, 17:52",
          "subject": "RE: Fireworks tonight",
          "headerPin": {
            "pinId": "d06-m02-h",
            "contextLabel": "MAIL-06 · Email 2 Heading",
            "text": "The tower, Harkdown to Sybil Mallender, 11 March 2028, 17:52. Subject: RE: Fireworks tonight"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-m02-p01",
              "contextLabel": "MAIL-06 · Email 2, Paragraph 1",
              "text": "Thank you. Your grandfather used to ring us up, and then your aunt did. The computer spells better. This has been in our diary since January. Nothing is due in after eight, so the sky is yours."
            },
            {
              "pinId": "d06-m02-p02",
              "contextLabel": "MAIL-06 · Email 2, Paragraph 2",
              "text": "Could the green ones go up a bit slower? We would like to look at them for longer."
            }
          ],
          "signature": "The tower"
        },
        {
          "messageId": "m03",
          "from": "Sybil Mallender",
          "to": "The tower, Harkdown",
          "sentAt": "11 March 2028, 18:10",
          "subject": "RE: Fireworks tonight",
          "headerPin": {
            "pinId": "d06-m03-h",
            "contextLabel": "MAIL-06 · Email 3 Heading",
            "text": "Sybil Mallender to The tower, Harkdown, 11 March 2028, 18:10. Subject: RE: Fireworks tonight"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-m03-p01",
              "contextLabel": "MAIL-06 · Email 3, Paragraph 1",
              "text": "They go up at the speed they go up."
            }
          ],
          "signature": "Sybil"
        },
        {
          "messageId": "m04",
          "from": "The tower, Harkdown",
          "to": "Sybil Mallender",
          "sentAt": "13 March 2028, 08:15",
          "subject": "RE: Fireworks tonight",
          "headerPin": {
            "pinId": "d06-m04-h",
            "contextLabel": "MAIL-06 · Email 4 Heading",
            "text": "The tower, Harkdown to Sybil Mallender, 13 March 2028, 08:15. Subject: RE: Fireworks tonight"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-m04-p01",
              "contextLabel": "MAIL-06 · Email 4, Paragraph 1",
              "text": "Lovely greens. One heron came past us at 21:12, flying low and looking pleased with itself."
            },
            {
              "pinId": "d06-m04-p02",
              "contextLabel": "MAIL-06 · Email 4, Paragraph 2",
              "text": "We usually put the kettle on after the last bang, and drink our tea while we wait for the red. On Saturday we had not found the matches. Is everything all right?"
            }
          ],
          "signature": "The tower"
        },
        {
          "messageId": "m05",
          "from": "Sybil Mallender",
          "to": "The tower, Harkdown",
          "sentAt": "13 March 2028, 08:40",
          "subject": "RE: Fireworks tonight",
          "headerPin": {
            "pinId": "d06-m05-h",
            "contextLabel": "MAIL-06 · Email 5 Heading",
            "text": "Sybil Mallender to The tower, Harkdown, 13 March 2028, 08:40. Subject: RE: Fireworks tonight"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-m05-p01",
              "contextLabel": "MAIL-06 · Email 5, Paragraph 1",
              "text": "Thank you for asking. It is on a computer now."
            }
          ],
          "signature": "Sybil"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Vesperline’s report on the trials",
      "providerName": "Vesperline Cueworks Ltd",
      "description": "What the supplier thought of the displays on 26 February and 11 March.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Cue sheet for the Lantern Supper",
      "providerName": "Vesperline Cueworks Ltd",
      "description": "When each shell leaves, when it opens, and what people see.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-06",
      "title": "Messages to and from Harkdown",
      "providerName": "The Mallender yard office",
      "description": "What the airfield saw on 11 March, and what the yard replied.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Auberon Pipewell",
      "role": "Display Designer",
      "organisation": "Vesperline Cueworks Ltd",
      "location": "At the piano in the Vesperline workshop",
      "look": { "skin": 1, "hair": "side", "tone": "white", "top": "suit", "colour": "black", "specs": "round", "bowTie": true, "lines": true },
      "bio": "Played the organ in a cinema for nineteen years. Hums the bit that he is explaining.",
      "openingLine": "Come in, sit down. That bang was only the piano lid.",
      "defaultPinReaction": "I am afraid that I have nothing to add to that one. Not a note.",
      "ownWork": {
        "sourceOrPinIds": [
          "d01-m08-h",
          "d01-m08-p01",
          "d01-m08-p02",
          "doc-04",
          "doc-05"
        ],
        "reaction": "That is my own composition. I never explain a finished piece."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How do you decide when the red goes up?",
          "response": "I count it from the last chord. Dum, and two, and red. Two seconds is as long as a full house can hold its breath. Before we came, it wandered. I am told that it might be one minute or it might be six. I wrote and asked Miss Mallender about it, and she told me that it was red in 1926.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Auberon Pipewell on the Red"
        },
        {
          "id": "p01-q02",
          "prompt": "What does “complete” mean on your final report?",
          "response": "That Skystave has sent every cue. It counts them out, and it has never miscounted. If a tube does not answer, it puts a dash in the log, and anybody can look it up in the morning. You do not stop the organ because one pipe is dumb.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Auberon Pipewell on the Final Report"
        },
        {
          "id": "p01-q03",
          "prompt": "What did Miss Mallender say to you at the trials?",
          "response": "I took her a cup of tea in the van. She asked me how many had gone, and I said all of them. She asked me how I knew. I said that it was on the screen. She gave me back the tea.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Auberon Pipewell on Miss Mallender"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-e05",
            "d03-e06",
            "d03-e11",
            "d03-e15",
            "d02-n16",
            "d02-n15",
            "d02-n20"
          ],
          "reaction": "Rack 4. Three of them. (He was humming. He has stopped.) And that boy was out there with soup. I brought the red in on two because I was ashamed of the gap. I never asked what she was doing in it.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Auberon Pipewell shown Rack 4",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Yes, there are always one or two that sulk. It was a heavy dew. But we sent all one hundred and eighty-eight. I counted them out myself, and the report is perfectly correct.",
            "reactionPinId": "p01-r01-pin-b",
            "reactionContextLabel": "INT · Auberon Pipewell on 188 Cues"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-n13",
            "d03-e07",
            "d03-e10",
            "d03-e12",
            "d05-w01-c4",
            "d05-w02-c4",
            "d05-w03-c4",
            "d05-w04-c4",
            "d05-w05-c4",
            "d05-w06-c4",
            "d05-head"
          ],
          "reaction": "An organ pipe speaks a little after you press the key, so you learn to play ahead of what you hear. A shell is the same. It has to climb before it can open. The big ones want four seconds. The little ones want one.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Auberon Pipewell on Playing Ahead"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-n14",
            "d03-e08",
            "d03-e09"
          ],
          "reaction": "The heron! I had my hand over my eyes. Forty seconds, and we came back in on the same note. I have known orchestras that could not do that.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Auberon Pipewell on the Heron"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-e01",
            "d06-m01-p01",
            "d06-m02-p01"
          ],
          "reaction": "That is the airfield, two miles off. Anybody who puts fireworks up beside an airfield ought to tell it first. The family always did it by telephone.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Auberon Pipewell on the Tower"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d01-m08-p01",
            "d01-m08-p02",
            "d01-m09-p01"
          ],
          "reaction": "I have that letter pinned up over the piano. I had asked her about the ending, and she answered me about the colour. I thought that it was the same question.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Auberon Pipewell on Her Letter"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d02-n04",
            "d02-n06",
            "d02-n09",
            "d02-n02",
            "d02-n03",
            "d01-m05-p02",
            "d01-m06-p01",
            "d06-m04-p02"
          ],
          "reaction": "Minutes! In the dark, with people looking for their gloves. I took it to be part of the tradition.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Auberon Pipewell on the Old Wait"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that Hold stops the music and the cues together."
      },
      {
        "id": "c-02",
        "text": "The supplier says that nothing can be fired until two people have turned their keys."
      },
      {
        "id": "c-03",
        "text": "The supplier says that the display on 11 March was complete."
      },
      {
        "id": "c-04",
        "text": "The supplier says that the shells open in time with the music."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Each shell was sent up before the beat that it was meant for."
      },
      {
        "id": "e-02",
        "text": "More tubes are left full under Skystave than when the family fires by hand."
      },
      {
        "id": "e-03",
        "text": "The final report counted some cues that had not been sent."
      },
      {
        "id": "e-04",
        "text": "The red was sent by the clock at both trials."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Displays could grow thinner, as more and more tubes fail to go."
      },
      {
        "id": "m-02",
        "text": "Shells could open out of step with the tune, in front of a full house."
      },
      {
        "id": "m-03",
        "text": "The crew could go out to the racks too soon, at the end of a display."
      },
      {
        "id": "m-04",
        "text": "The crew could start a display while somebody is still at the racks."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A named person presses the red, and only when every tube has answered or is written down as full. We see this done on a dry field before the next booking."
    },
    {
      "id": "k-02",
      "text": "Before any more displays are planned, the order form says what each fixed cue is for, and Vesperline signs to say that it has understood."
    },
    {
      "id": "k-03",
      "text": "From the next display, the final report names every tube that has not answered, and cannot say “complete” until one of us has signed for each."
    },
    {
      "id": "k-04",
      "text": "Skystave waits six minutes after the last chord before it sends the red, at every display. We see this done before the next booking."
    },
    {
      "id": "k-05",
      "text": "Vesperline finds out why some tubes did not go on 11 March, and makes its cues as reliable as it can."
    },
    {
      "id": "k-06",
      "text": "Vesperline stops sending the time and place of our displays to anybody outside the firm, from the day we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
