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
