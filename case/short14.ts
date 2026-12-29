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
      "sourceHeading": "From",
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
