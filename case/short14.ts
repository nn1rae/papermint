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
      "tileAccent": "coral",
      "portraitVariant": 4,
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
            "d06-m01-p01"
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
            "d02-n10",
            "d01-m05-p02",
            "d01-m06-p01"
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
