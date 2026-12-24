import type { CaseDefinition } from '../src/engine/types';

export const CASE_15: CaseDefinition = {
  "id": "dapplemere-beckon-2028",
  "title": "The Third Ghost Is Not Ours",
  "clientOrganisation": "Dapplemere’s House of Shades",
  "clientSector": "Haunted house on a seaside promenade, open since 1931",
  "supplierName": "Murmurstage Ltd",
  "proposedService": "Beckon: doors, fog, sounds, the performers’ rota and the guests’ leave button",
  "dataHeldSummary": "Guests’ names and booking answers, every press of the leave button, and the hours of two ghosts",
  "contractValueSummary": "£27,000 over three years",
  "decisionDeadlineSummary": "Friday 13 October 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "The House of Shades employs two ghosts. Since a new system took over the doors, the fog and the voices, the guests have been praising a third. She stands in the wall and she cries, and they say that she is the best thing in the house. The owner did not hire her. The supplier did not make her. Everybody is delighted, and the contract is to be signed on Friday the thirteenth.",
  "managerName": "Araminta Dapplemere",
  "managerRole": "Owner",
  "schedule": {
    "days": [
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY"
    ],
    "slotsPerDay": 3,
    "slotLabels": [
      "09:00 SWEEPING",
      "12:30 CHIPS",
      "15:30 BEFORE DOORS"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The House of Shades",
      "kindLabel": "HAUNTED HOUSE · 1931",
      "city": "Grimsell Sands",
      "summary": "Five rooms, one passage and a shop. Smells of paraffin, wet rope and fried onions.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "The prompt corner",
      "kindLabel": "WHERE BLESSING SITS",
      "city": "Behind the Hall",
      "summary": "A stool, a rope, a shaded lamp and three servants’ bells on a black board.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "The bench",
      "kindLabel": "OUTSIDE THE SHOP",
      "city": "The Promenade",
      "summary": "Faces the sea. Taken on Thursdays.",
      "tileAccent": "mint"
    },
    {
      "id": "place-04",
      "name": "Murmurstage",
      "kindLabel": "SUPPLIER",
      "city": "Hull",
      "summary": "A workshop up a flight of stone stairs. There is always somebody making a noise like a door.",
      "tileAccent": "coral"
    }
  ],
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04",
    "doc-05",
    "doc-06",
    "doc-07",
    "doc-08",
    "doc-09"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Before You Go In",
      "subtitle": "Read this in the foyer, where it is warm",
      "categoryLabel": "INTERNAL MEMO",
      "date": "9 Oct 2028",
      "author": "Araminta Dapplemere",
      "fromRole": "Araminta Dapplemere, owner",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Murmurstage Ltd, Hull"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Beckon: doors, fog, sounds, the performers’ rota and the guests’ leave button"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£27,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 13 October 2028, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The house",
          "text": "My grandfather bought this house in 1931 with the takings from a waxwork show. It stands on the promenade at Grimsell Sands between a rock shop and the lifeboat. You will smell it before you see it: paraffin, wet rope, fog juice and fried onions. You go in by the front door, eight at a time, and a ghost takes you round. It lasts twenty-eight minutes and it has frightened four generations."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The ghosts",
          "text": "We employ two ghosts. Leopold Farthingdale is the Drowned Captain and has been for thirty-one years. Shabnam Orrell is the Grey Lady. She moves, and the voice you hear in the Nursery belongs to Vivienne Lillistone, who made the part. Vivienne recorded it for us in 1998, gave up the stage in 2003 and died in 2019. She was my best friend for some of that time."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The trial",
          "text": "Beckon ran the house on trial from 1 to 30 September. Before that we had ropes, bells and Blessing. We open from Wednesday to Sunday. The theatre word for a closed night is dark, and we are dark on Mondays and Tuesdays. Mr Dunnock has left it switched on, so it is running the house this week too, until I sign or send it back. I am told that the house has never run so smoothly. The reviews are the best that we have had since the War."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The third one",
          "text": "There is one thing. The guests have begun to praise a third ghost. They say that there is somebody in the wall. I counted my ghosts on Friday and I have two. Mr Dunnock of Murmurstage says that the third is not theirs either, and that I should put it on the poster."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · Money",
          "text": "I am seventy-one. The roof is older. The Promenade Fund will give us £12,000 if I can show a signed contract for “modern show control” by five o’clock on Friday. It would pay for the first year and the lead on the west gable. Without it I do not know how we get through another winter."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · My people",
          "text": "Be kind to Leopold, he is damp. Do not discuss kettles with him. Blessing will talk to you in cues and you will get used to it. Noreen will say good morning to the building before she says it to you. Take no offence. The house was here first."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · What I want",
          "text": "I was sawn in half about eleven hundred times, by four different magicians, and I was never once hurt, because I always knew how the box worked. I do not know how this one works. Find out. Then tell me whether I may put my guests in it."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Beckon",
      "subtitle": "Answers from Murmurstage Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "2 Oct 2028",
      "author": "Perrin Dunnock",
      "respondentOrg": "Murmurstage Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Perrin Dunnock, founder and managing director, on 2 October 2028. I have answered as I would to a friend with a nervous aunt."
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "LEV-01",
          "domain": "Leaving early",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · LEV-01 question",
            "text": "What happens when a guest presses “I would like to leave now”?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · LEV-01 response",
            "text": "Every request is answered in under half a second."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · LEV-01 notes",
            "text": "We are proud of this one. In September the average time from the press to an open door was 75 seconds. A house with a bell and somebody to run cannot match it."
          }
        },
        {
          "rowId": "q-02",
          "refCode": "LEV-02",
          "domain": "Leaving early",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · LEV-02 question",
            "text": "What does the guest see?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · LEV-02 response",
            "text": "The button turns green, so that they know they have been heard."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · LEV-02 notes",
            "text": "We tried a voice. People answered it."
          }
        },
        {
          "rowId": "q-03",
          "refCode": "FOG-01",
          "domain": "Fog and fire",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · FOG-01 question",
            "text": "Fog sets off smoke detectors. What do you do about it?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · FOG-01 response",
            "text": "The Cellar’s detectors rest while the show runs. The last cue of the evening puts them back."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · FOG-01 notes",
            "text": "Tested on twelve complete shows before we opened. They came back twelve times out of twelve. The other three zones are never touched."
          }
        },
        {
          "rowId": "q-04",
          "refCode": "DOR-01",
          "domain": "Doors",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · DOR-01 question",
            "text": "Do your locks fail safe?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · DOR-01 response",
            "text": "Yes. All six locks fail open."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · DOR-01 notes",
            "text": "They are magnets. No power, no magnet. Tested on 21 March 2028 by an independent locksmith. The certificate is in the data room."
          }
        },
        {
          "rowId": "q-05",
          "refCode": "DOR-02",
          "domain": "Doors",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · DOR-02 question",
            "text": "What if Beckon itself has stopped?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · DOR-02 response",
            "text": "A green box beside every door cuts the power to that lock."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · DOR-02 notes",
            "text": "It does not go through us at all. You could throw our desk in the sea and the green boxes would work."
          }
        },
        {
          "rowId": "q-06",
          "refCode": "VOX-01",
          "domain": "Voices",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · VOX-01 question",
            "text": "Whose voice does the Grey Lady have?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · VOX-01 response",
            "text": "Vivienne Lillistone’s own, from the tape of 1998, cleaned."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · VOX-01 notes",
            "text": "It was a lovely old tape with thirty years of hiss on it. Tobit Flaxbourne took off the hiss and left everything else. Her widower gave us leave."
          }
        },
        {
          "rowId": "q-07",
          "refCode": "VOX-02",
          "domain": "Voices",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · VOX-02 question",
            "text": "Guests speak of a third figure in the house. Is it an effect of yours?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · VOX-02 response",
            "text": "No. There are two ghosts and one wax figure in the show, and nothing else."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · VOX-02 notes",
            "text": "We have looked. We have no projector in the building. If somebody finds out who she is, please ask her what she charges."
          }
        },
        {
          "rowId": "q-08",
          "refCode": "ROT-01",
          "domain": "Performers",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · ROT-01 question",
            "text": "Do the performers get their legal rest?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · ROT-01 response",
            "text": "Yes. The rota page gives each person one break of 25 minutes, in one piece, and shows it in green when the law is met."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · ROT-01 notes",
            "text": "It stayed green on every night of the trial."
          }
        },
        {
          "rowId": "q-09",
          "refCode": "BOK-01",
          "domain": "Bookings",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · BOK-01 question",
            "text": "What do you do with the answers that guests give when they book?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · BOK-01 response",
            "text": "They help us to look after the guest: steps, seats and birthdays."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · BOK-01 notes",
            "text": "The box office reads them. Our desk is sent the first name and the number in the party, and nobody at Murmurstage reads any of it."
          }
        },
        {
          "rowId": "q-10",
          "refCode": "BOK-02",
          "domain": "Bookings",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · BOK-02 question",
            "text": "Do you hold card numbers?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · BOK-02 response",
            "text": "No. Payment happens on the bank’s page and we are told only “paid”."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · BOK-02 notes",
            "text": "We do not want them."
          }
        },
        {
          "rowId": "q-11",
          "refCode": "MIC-01",
          "domain": "Listening",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · MIC-01 question",
            "text": "Are there microphones or cameras in the house?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · MIC-01 response",
            "text": "No."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · MIC-01 notes",
            "text": "It has been suggested. A frightened person is entitled to look silly in private."
          }
        },
        {
          "rowId": "q-12",
          "refCode": "REM-01",
          "domain": "Remote work",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · REM-01 question",
            "text": "Can you work the house from Hull?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · REM-01 response",
            "text": "Only with the stage manager’s leave, and never with guests in it."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · REM-01 notes",
            "text": "She has to say yes each time. She says it in cues."
          }
        },
        {
          "rowId": "q-13",
          "refCode": "DEC-01",
          "domain": "Ownership",
          "questionPin": {
            "pinId": "d02-p38",
            "contextLabel": "SAQ · DEC-01 question",
            "text": "Who decides what Beckon does?"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "contextLabel": "SAQ · DEC-01 response",
            "text": "We do. We are a Hull company and we decide in Hull."
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "contextLabel": "SAQ · DEC-01 notes",
            "text": "Schemerhuys of Ghent has owned us since last year. They make beautiful haunted houses. They love the stories and leave the machine to us."
          }
        },
        {
          "rowId": "q-14",
          "refCode": "EXI-01",
          "domain": "Leaving us",
          "questionPin": {
            "pinId": "d02-p41",
            "contextLabel": "SAQ · EXI-01 question",
            "text": "Can we end the contract?"
          },
          "answerPin": {
            "pinId": "d02-p42",
            "contextLabel": "SAQ · EXI-01 response",
            "text": "Yes, on 60 days’ notice, and your cues come with you as plain text."
          },
          "commentaryPin": {
            "pinId": "d02-p43",
            "contextLabel": "SAQ · EXI-01 notes",
            "text": "Nobody has yet."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "What Pulls Which String",
      "subtitle": "Beckon in the House of Shades",
      "categoryLabel": "SYSTEM PLAN",
      "date": "28 Aug 2028",
      "author": "Milena Tovey",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Beckon for Dapplemere’s House of Shades. Drawn by M. Tovey, 28 August 2028, fourth issue."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 628,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone PROMPT CORNER",
          "label": "PROMPT CORNER",
          "sublabel": "The Beckon desk, 10.40.0.10",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 592
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone UNDER THE STAIRS",
          "label": "UNDER THE STAIRS",
          "sublabel": "Boxes and wires",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 592
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone THE HOUSE",
          "label": "THE HOUSE",
          "sublabel": "What the guests meet",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 592
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Lamps page",
          "label": "Lamps page",
          "sublabel": "Cues for light",
          "nodeType": "compute",
          "x": 30,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Doors page",
          "label": "Doors page",
          "sublabel": "Cues, leave buttons",
          "nodeType": "compute",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Fog page",
          "label": "Fog page",
          "sublabel": "Cues for fog",
          "nodeType": "compute",
          "x": 30,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Sound page",
          "label": "Sound page",
          "sublabel": "Cues for voices",
          "nodeType": "compute",
          "x": 30,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Alarm page",
          "label": "Alarm page",
          "sublabel": "Zone 4 only",
          "nodeType": "compute",
          "x": 30,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a6",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Guests page",
          "label": "Guests page",
          "sublabel": "Tonight’s parties",
          "nodeType": "data",
          "x": 30,
          "y": 524,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-b1",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Dimmer rack",
          "label": "Dimmer rack",
          "sublabel": "Line 1, first box",
          "nodeType": "edge",
          "x": 386,
          "y": 74,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b2",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Relay box",
          "label": "Relay box",
          "sublabel": "Line 3, by itself",
          "nodeType": "edge",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b3",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Fog switch",
          "label": "Fog switch",
          "sublabel": "Line 1, second box",
          "nodeType": "edge",
          "x": 386,
          "y": 254,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b4",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Sound rack",
          "label": "Sound rack",
          "sublabel": "Line 2, door contacts too",
          "nodeType": "edge",
          "x": 386,
          "y": 344,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b5",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Red box",
          "label": "Red box",
          "sublabel": "Fire panel, own battery",
          "nodeType": "ops",
          "x": 386,
          "y": 434,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b6",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Booking list",
          "label": "Booking list",
          "sublabel": "Copied at noon",
          "nodeType": "data",
          "x": 386,
          "y": 524,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-c1",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Lamps 1 to 24",
          "label": "Lamps 1 to 24",
          "sublabel": "All rooms, passage",
          "nodeType": "client",
          "x": 756,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c2",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Locks D1 to D6",
          "label": "Locks D1 to D6",
          "sublabel": "Magnets",
          "nodeType": "client",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c3",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Fog machine",
          "label": "Fog machine",
          "sublabel": "Cellar",
          "nodeType": "client",
          "x": 756,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c4",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Box Speakers",
          "label": "Speakers",
          "sublabel": "Eleven, two in the wax",
          "nodeType": "client",
          "x": 756,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c5",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Box Smoke detectors",
          "label": "Smoke detectors",
          "sublabel": "Zone 4 is the Cellar",
          "nodeType": "client",
          "x": 756,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c6",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Box Booking page",
          "label": "Booking page",
          "sublabel": "203.0.113.20",
          "nodeType": "external",
          "x": 756,
          "y": 524,
          "width": 194,
          "height": 70
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link 01 Light levels",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Light levels",
          "protocol": "40 a second"
        },
        {
          "id": "e-02",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link 02 Current",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Current",
          "protocol": "Mains"
        },
        {
          "id": "e-03",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link 03 Open or shut",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "Open or shut",
          "protocol": "40 a second"
        },
        {
          "id": "e-04",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Link 04 Hold or let go",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "Hold or let go",
          "protocol": "24 volts"
        },
        {
          "id": "e-05",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Link 05 On or off",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "On or off",
          "protocol": "40 a second"
        },
        {
          "id": "e-06",
          "pinId": "d03-p28",
          "contextLabel": "Plan · Link 06 Current",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "Current",
          "protocol": "Mains"
        },
        {
          "id": "e-07",
          "pinId": "d03-p29",
          "contextLabel": "Plan · Link 07 Voices",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Voices",
          "protocol": "Network"
        },
        {
          "id": "e-08",
          "pinId": "d03-p30",
          "contextLabel": "Plan · Link 08 Sound",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Sound",
          "protocol": "Speaker wire"
        },
        {
          "id": "e-09",
          "pinId": "d03-p31",
          "contextLabel": "Plan · Link 09 Rest or wake",
          "fromNodeId": "n-a5",
          "toNodeId": "n-b5",
          "label": "Rest or wake",
          "protocol": "Own wire"
        },
        {
          "id": "e-10",
          "pinId": "d03-p32",
          "contextLabel": "Plan · Link 10 Watching",
          "fromNodeId": "n-b5",
          "toNodeId": "n-c5",
          "label": "Watching",
          "protocol": "Own wire"
        },
        {
          "id": "e-11",
          "pinId": "d03-p33",
          "contextLabel": "Plan · Link 11 Asks for names",
          "fromNodeId": "n-a6",
          "toNodeId": "n-b6",
          "label": "Asks for names",
          "protocol": "Network"
        },
        {
          "id": "e-12",
          "pinId": "d03-p34",
          "contextLabel": "Plan · Link 12 Fetches first names",
          "fromNodeId": "n-b6",
          "toNodeId": "n-c6",
          "label": "Fetches first names",
          "protocol": "Encrypted"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p35",
          "contextLabel": "Plan · Note on Line 1",
          "text": "Line 1 is one lighting cable that goes from the dimmer rack to the fog switch. Each box listens forty times a second. If a box hears nothing, it goes on doing the last thing that it was told. This is so that a loose plug does not black out a scene. The locks are on Line 3, by themselves. If the relay box hears nothing for two seconds, it lets go of all six."
        },
        {
          "pinId": "d03-p36",
          "contextLabel": "Plan · Note on the way out",
          "text": "The Parlour, the Nursery, the Seance and the Cellar share one way out. It is a passage of eleven steps behind the Parlour, and it ends at D6 on the promenade. From the Hall a guest walks back to the foyer."
        },
        {
          "pinId": "d03-p37",
          "contextLabel": "Plan · Note on buttons",
          "text": "Leave buttons: six, one in each room and one on the landing. All six come to the doors page."
        },
        {
          "pinId": "d03-p38",
          "contextLabel": "Plan · Note on green boxes",
          "text": "Green boxes are not on this plan because they are not ours. Each one breaks the supply to its own lock."
        },
        {
          "pinId": "d03-p39",
          "contextLabel": "Plan · Note on fire",
          "text": "If the red box rings, it drops all six locks by itself."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "register",
      "code": "BOOK-04",
      "title": "The Guest Book, September",
      "subtitle": "On the shop counter, with a pencil on a string",
      "categoryLabel": "GUEST BOOK",
      "date": "30 Sep 2028",
      "author": "The guests",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Guest book · Heading",
        "text": "Copied by the box office for the owner. Spelling put right. The party is the time at which the guests went in."
      },
      "columns": [
        "Day and party",
        "Signed",
        "What they wrote"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Guest book · Row 01, Day and party",
              "text": "Fri 1 Sep, 17:15"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Guest book · Row 01, Signed",
              "text": "Pam and Derek"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "Guest book · Row 01, What they wrote",
              "text": "Forty years since we came. The Captain is damper."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Guest book · Row 02, Day and party",
              "text": "Sat 2 Sep, 19:15"
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Guest book · Row 02, Signed",
              "text": "The Tuesday walking group"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Guest book · Row 02, What they wrote",
              "text": "There are THREE ghosts! The board outside says two. The one in the wall was the best. She just stood there and shook."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p08",
              "contextLabel": "Guest book · Row 03, Day and party",
              "text": "Sun 3 Sep, 18:30"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Guest book · Row 03, Signed",
              "text": "Yusuf, 9"
            },
            {
              "pinId": "d04-p10",
              "contextLabel": "Guest book · Row 03, What they wrote",
              "text": "I was not scared of the wax lady. I was scared of her eye."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p11",
              "contextLabel": "Guest book · Row 04, Day and party",
              "text": "Wed 6 Sep, 20:00"
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Guest book · Row 04, Signed",
              "text": "Norma"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Guest book · Row 04, What they wrote",
              "text": "Lovely. Bit draughty in the seance."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Guest book · Row 05, Day and party",
              "text": "Fri 8 Sep, 20:30"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Guest book · Row 05, Signed",
              "text": "Girls from the bakery"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Guest book · Row 05, What they wrote",
              "text": "The third ghost was the image of our Sheila, who had slipped out and missed it. We told her so at the bus stop and she would not speak to us."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p17",
              "contextLabel": "Guest book · Row 06, Day and party",
              "text": "Sat 9 Sep, 17:45"
            },
            {
              "pinId": "d04-p18",
              "contextLabel": "Guest book · Row 06, Signed",
              "text": "Class 6, first eight"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Guest book · Row 06, What they wrote",
              "text": "We saw two ghosts and a skeleton of a fish. Two is what it says on the board. Correct."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p20",
              "contextLabel": "Guest book · Row 07, Day and party",
              "text": "Sun 10 Sep, 18:15"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Guest book · Row 07, Signed",
              "text": "A. and J."
            },
            {
              "pinId": "d04-p22",
              "contextLabel": "Guest book · Row 07, What they wrote",
              "text": "The Grey Lady asked if we had got home all right last time. We have never been before. We think about it a lot."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p23",
              "contextLabel": "Guest book · Row 08, Day and party",
              "text": "Thu 14 Sep, 20:15"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "Guest book · Row 08, Signed",
              "text": "Office outing"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Guest book · Row 08, What they wrote",
              "text": "The gentleman behind the wallpaper!! In a good overcoat, looking at his watch. We howled. He is wasted in there."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p26",
              "contextLabel": "Guest book · Row 09, Day and party",
              "text": "Sat 16 Sep, 21:00"
            },
            {
              "pinId": "d04-p27",
              "contextLabel": "Guest book · Row 09, Signed",
              "text": "Priya"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "Guest book · Row 09, What they wrote",
              "text": "My friend said that there would be a third ghost. There was not. Captain very good."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d04-p29",
              "contextLabel": "Guest book · Row 10, Day and party",
              "text": "Sun 17 Sep, 19:45"
            },
            {
              "pinId": "d04-p30",
              "contextLabel": "Guest book · Row 10, Signed",
              "text": "Big Tone"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "Guest book · Row 10, What they wrote",
              "text": "Captain winked at me out of his box."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d04-p32",
              "contextLabel": "Guest book · Row 11, Day and party",
              "text": "Fri 22 Sep, 19:00"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "Guest book · Row 11, Signed",
              "text": "Mr and Mrs, 32 years today"
            },
            {
              "pinId": "d04-p34",
              "contextLabel": "Guest book · Row 11, What they wrote",
              "text": "The lady in the wall is in a green anorak. Very modern. My husband wanted to go and help her and I told him, Roy, it is acting."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d04-p35",
              "contextLabel": "Guest book · Row 12, Day and party",
              "text": "Sat 23 Sep, 17:00"
            },
            {
              "pinId": "d04-p36",
              "contextLabel": "Guest book · Row 12, Signed",
              "text": "Josh’s mum"
            },
            {
              "pinId": "d04-p37",
              "contextLabel": "Guest book · Row 12, What they wrote",
              "text": "The wax lady asked if anybody knew a person beginning with M. Josh said McDonald’s."
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d04-p38",
              "contextLabel": "Guest book · Row 13, Day and party",
              "text": "Sat 23 Sep, 19:45"
            },
            {
              "pinId": "d04-p39",
              "contextLabel": "Guest book · Row 13, Signed",
              "text": "Bev"
            },
            {
              "pinId": "d04-p40",
              "contextLabel": "Guest book · Row 13, What they wrote",
              "text": "THE BRIDE IN THE WALL. Real tears, veil on sideways. We clapped until she stopped. Best thing in the house."
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d04-p41",
              "contextLabel": "Guest book · Row 14, Day and party",
              "text": "Thu 28 Sep, 18:00"
            },
            {
              "pinId": "d04-p42",
              "contextLabel": "Guest book · Row 14, Signed",
              "text": "E. L."
            },
            {
              "pinId": "d04-p43",
              "contextLabel": "Guest book · Row 14, What they wrote",
              "text": "Thank you. Same time next week."
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d04-p44",
              "contextLabel": "Guest book · Row 15, Day and party",
              "text": "Sat 30 Sep, 21:45"
            },
            {
              "pinId": "d04-p45",
              "contextLabel": "Guest book · Row 15, Signed",
              "text": "Two nurses"
            },
            {
              "pinId": "d04-p46",
              "contextLabel": "Guest book · Row 15, What they wrote",
              "text": "Came for the crying one in the wall that everybody is on about. Did not get her. Asked for our money back, as a joke, mostly."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "register",
      "code": "SHOW-05",
      "title": "Show Sheet: Once Round the House",
      "subtitle": "Times are minutes and seconds after a party goes in",
      "categoryLabel": "SHOW SHEET",
      "date": "1 Sep 2028",
      "author": "Blessing Adeyinka-Platt",
      "headerNotePin": {
        "pinId": "d05-p01",
        "contextLabel": "Show sheet · Heading",
        "text": "A party of up to eight goes in every fifteen minutes, from 16:30 to 22:00. That is twenty-three parties, and there are two in the house for most of the evening. Every scene ends with a door. When a ghost is at tea, Miss Dapplemere goes on. If you do not know where you are, stand still and listen for the clock."
      },
      "columns": [
        "Scene",
        "From",
        "To",
        "Who works it",
        "What happens"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Show sheet · Row 01, Scene",
              "text": "Hall"
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Show sheet · Row 01, From",
              "text": "0:00"
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Show sheet · Row 01, To",
              "text": "4:00"
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Show sheet · Row 01, Who works it",
              "text": "Captain"
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Show sheet · Row 01, What happens",
              "text": "Dark, wet rope, a ship’s lamp. He comes up through the floor and counts the party. He always makes it one too many."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d05-p07",
              "contextLabel": "Show sheet · Row 02, Scene",
              "text": "Parlour"
            },
            {
              "pinId": "d05-p08",
              "contextLabel": "Show sheet · Row 02, From",
              "text": "4:00"
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Show sheet · Row 02, To",
              "text": "11:00"
            },
            {
              "pinId": "d05-p10",
              "contextLabel": "Show sheet · Row 02, Who works it",
              "text": "Grey Lady"
            },
            {
              "pinId": "d05-p11",
              "contextLabel": "Show sheet · Row 02, What happens",
              "text": "A room laid for tea in 1887. Lavender, cold toast. She pours for somebody who does not come."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d05-p12",
              "contextLabel": "Show sheet · Row 03, Scene",
              "text": "Nursery"
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Show sheet · Row 03, From",
              "text": "11:00"
            },
            {
              "pinId": "d05-p14",
              "contextLabel": "Show sheet · Row 03, To",
              "text": "16:30"
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Show sheet · Row 03, Who works it",
              "text": "Grey Lady"
            },
            {
              "pinId": "d05-p16",
              "contextLabel": "Show sheet · Row 03, What happens",
              "text": "Rocking horse, one candle. She stands at the cot and the voice says the speech. Grown men have asked for their mothers."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d05-p17",
              "contextLabel": "Show sheet · Row 04, Scene",
              "text": "Seance"
            },
            {
              "pinId": "d05-p18",
              "contextLabel": "Show sheet · Row 04, From",
              "text": "16:30"
            },
            {
              "pinId": "d05-p19",
              "contextLabel": "Show sheet · Row 04, To",
              "text": "24:30"
            },
            {
              "pinId": "d05-p20",
              "contextLabel": "Show sheet · Row 04, Who works it",
              "text": "Madame Orsolya"
            },
            {
              "pinId": "d05-p21",
              "contextLabel": "Show sheet · Row 04, What happens",
              "text": "Eight chairs at a round table. She turns her head and speaks. No other performer is in the room."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d05-p22",
              "contextLabel": "Show sheet · Row 05, Scene",
              "text": "Cellar"
            },
            {
              "pinId": "d05-p23",
              "contextLabel": "Show sheet · Row 05, From",
              "text": "24:30"
            },
            {
              "pinId": "d05-p24",
              "contextLabel": "Show sheet · Row 05, To",
              "text": "28:00"
            },
            {
              "pinId": "d05-p25",
              "contextLabel": "Show sheet · Row 05, Who works it",
              "text": "Captain"
            },
            {
              "pinId": "d05-p26",
              "contextLabel": "Show sheet · Row 05, What happens",
              "text": "Fog to the knee, the sea coming in, and nobody there. Then he holds up his lamp and shows them the stairs to the shop."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d05-p27",
              "contextLabel": "Show sheet · Row 06, Scene",
              "text": "Foyer"
            },
            {
              "pinId": "d05-p28",
              "contextLabel": "Show sheet · Row 06, From",
              "text": "4:00"
            },
            {
              "pinId": "d05-p29",
              "contextLabel": "Show sheet · Row 06, To",
              "text": "9:30"
            },
            {
              "pinId": "d05-p30",
              "contextLabel": "Show sheet · Row 06, Who works it",
              "text": "Captain"
            },
            {
              "pinId": "d05-p31",
              "contextLabel": "Show sheet · Row 06, What happens",
              "text": "For the next party while it queues, and last of all for whoever has come to fetch somebody. He is laid out in the coffin with the glass lid. He breathes once a minute and they count."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "register",
      "code": "ROTA-06",
      "title": "The Rota Page",
      "subtitle": "One night, as Beckon plans it",
      "categoryLabel": "ROTA",
      "date": "29 Sep 2028",
      "author": "Beckon rota page, approved by A. Dapplemere",
      "headerNotePin": {
        "pinId": "d06-p01",
        "contextLabel": "Rota · Heading",
        "text": "As planned for each of the 22 nights of the trial. Green: a person who works more than six hours has at least 20 minutes of rest in one piece, on a chair, away from the guests. Pay is what each takes home for a week of five nights."
      },
      "columns": [
        "Name",
        "Shift",
        "Rest",
        "Rest in all",
        "Page shows",
        "Pay for a week"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Rota · Row 01, Name",
              "text": "Farthingdale, L. (Captain)"
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Rota · Row 01, Shift",
              "text": "16:00 to 22:45"
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Rota · Row 01, Rest",
              "text": "Tea, 25 min, at 18:50. Miss Dapplemere goes on"
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Rota · Row 01, Rest in all",
              "text": "25 min"
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Rota · Row 01, Page shows",
              "text": "GREEN"
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Rota · Row 01, Pay for a week",
              "text": "£620"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d06-p08",
              "contextLabel": "Rota · Row 02, Name",
              "text": "Orrell, S. (Grey Lady)"
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Rota · Row 02, Shift",
              "text": "16:00 to 22:45"
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Rota · Row 02, Rest",
              "text": "Tea, 25 min, at 21:00. Miss Dapplemere goes on"
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Rota · Row 02, Rest in all",
              "text": "25 min"
            },
            {
              "pinId": "d06-p12",
              "contextLabel": "Rota · Row 02, Page shows",
              "text": "GREEN"
            },
            {
              "pinId": "d06-p13",
              "contextLabel": "Rota · Row 02, Pay for a week",
              "text": "£560"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d06-p14",
              "contextLabel": "Rota · Row 03, Name",
              "text": "Orsolya, Mme (Medium)"
            },
            {
              "pinId": "d06-p15",
              "contextLabel": "Rota · Row 03, Shift",
              "text": "Every show"
            },
            {
              "pinId": "d06-p16",
              "contextLabel": "Rota · Row 03, Rest",
              "text": "None"
            },
            {
              "pinId": "d06-p17",
              "contextLabel": "Rota · Row 03, Rest in all",
              "text": "None"
            },
            {
              "pinId": "d06-p18",
              "contextLabel": "Rota · Row 03, Page shows",
              "text": "NOT CHECKED. No National Insurance number, no date of birth"
            },
            {
              "pinId": "d06-p19",
              "contextLabel": "Rota · Row 03, Pay for a week",
              "text": "£0"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d06-p20",
              "contextLabel": "Rota · Row 04, Name",
              "text": "Adeyinka-Platt, B. (Stage manager)"
            },
            {
              "pinId": "d06-p21",
              "contextLabel": "Rota · Row 04, Shift",
              "text": "15:30 to 23:00"
            },
            {
              "pinId": "d06-p22",
              "contextLabel": "Rota · Row 04, Rest",
              "text": "Tea, 25 min, at 18:20. Box office minds the desk"
            },
            {
              "pinId": "d06-p23",
              "contextLabel": "Rota · Row 04, Rest in all",
              "text": "25 min"
            },
            {
              "pinId": "d06-p24",
              "contextLabel": "Rota · Row 04, Page shows",
              "text": "GREEN"
            },
            {
              "pinId": "d06-p25",
              "contextLabel": "Rota · Row 04, Pay for a week",
              "text": "Salaried"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d06-p26",
              "contextLabel": "Rota · Row 05, Name",
              "text": "Fennibank, D. (Box office and shop)"
            },
            {
              "pinId": "d06-p27",
              "contextLabel": "Rota · Row 05, Shift",
              "text": "15:45 to 22:45"
            },
            {
              "pinId": "d06-p28",
              "contextLabel": "Rota · Row 05, Rest",
              "text": "Tea, 25 min, at 17:00"
            },
            {
              "pinId": "d06-p29",
              "contextLabel": "Rota · Row 05, Rest in all",
              "text": "25 min"
            },
            {
              "pinId": "d06-p30",
              "contextLabel": "Rota · Row 05, Page shows",
              "text": "GREEN"
            },
            {
              "pinId": "d06-p31",
              "contextLabel": "Rota · Row 05, Pay for a week",
              "text": "£540"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d06-p32",
              "contextLabel": "Rota · Row 06, Name",
              "text": "Spurrell, N. (Cleaner)"
            },
            {
              "pinId": "d06-p33",
              "contextLabel": "Rota · Row 06, Shift",
              "text": "07:45 to 11:15"
            },
            {
              "pinId": "d06-p34",
              "contextLabel": "Rota · Row 06, Rest",
              "text": "None needed, under six hours"
            },
            {
              "pinId": "d06-p35",
              "contextLabel": "Rota · Row 06, Rest in all",
              "text": "None"
            },
            {
              "pinId": "d06-p36",
              "contextLabel": "Rota · Row 06, Page shows",
              "text": "GREEN"
            },
            {
              "pinId": "d06-p37",
              "contextLabel": "Rota · Row 06, Pay for a week",
              "text": "£310"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "email",
      "code": "NOTE-07",
      "title": "A Letter About September",
      "subtitle": "Murmurstage to the House of Shades",
      "categoryLabel": "LETTER",
      "date": "3 Oct 2028",
      "author": "Perrin Dunnock",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Perrin Dunnock, Murmurstage, Hull",
          "to": "Araminta Dapplemere",
          "sentAt": "3 October 2028",
          "subject": "What a month",
          "headerPin": {
            "pinId": "d07-p01",
            "contextLabel": "September letter · Heading",
            "text": "From Perrin Dunnock, Murmurstage, Hull, 3 October 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "contextLabel": "September letter · Greeting",
              "text": "Dear Miss Dapplemere, When I was nine I pulled a rabbit out of a hat at the Grimsell Sands Pavilion, and it bit me, and you were in the front row and did not laugh. I have wanted to work in your house ever since. So forgive me if this letter bounces."
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "September letter · The figures",
              "text": "Twenty-two nights. Not one late start. The rota was green every night. The fog has never set off the alarm. Our review score has gone from 4.1 to 4.8 out of five."
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "September letter · Leaving",
              "text": "Thirty-two requests to leave in the month, and all thirty-two were answered in under half a second. The average time from the press to the open door was 75 seconds. I had hoped for two minutes."
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "September letter · The third ghost",
              "text": "And then there is your third ghost. The five best reviews of the month are all about her, or him, because they do not agree. I have asked everyone here and she is not ours. If she is one of yours having a joke, do not tell her to stop. If the house has grown one by itself, I shall believe in it for life."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "September letter · Halloween",
              "text": "Halloween week begins on Friday 27 October. You are sold out already. I would dearly like Beckon to be there."
            }
          ],
          "signature": "Perrin Dunnock, founder. Once The Astonishing Perrin, aged nine and three quarters"
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "orgchart",
      "code": "TREE-08",
      "title": "Who Is Who at Murmurstage",
      "subtitle": "From the supplier’s welcome pack",
      "categoryLabel": "STAFF CHART",
      "date": "4 Sep 2028",
      "author": "Murmurstage Ltd",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "Staff chart · Heading",
        "text": "Murmurstage Ltd, Herring Stairs, Hull. Eleven people. Part of Schemerhuys NV, Ghent."
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d08-p02",
          "contextLabel": "Staff chart · Post Owner",
          "roleTitle": "Owner",
          "holderName": "Schemerhuys NV",
          "department": "Ghent",
          "meta": "Haunted houses in six countries",
          "tier": 0
        },
        {
          "id": "o-2",
          "pinId": "d08-p03",
          "contextLabel": "Staff chart · Post Creative board",
          "roleTitle": "Creative board",
          "holderName": "L. Eeckhaerdt, secretary",
          "department": "Ghent",
          "meta": "Five members. Looks after the guest’s story",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-3",
          "pinId": "d08-p04",
          "contextLabel": "Staff chart · Post Managing director",
          "roleTitle": "Managing director",
          "holderName": "Perrin Dunnock",
          "department": "Hull",
          "meta": "Founder",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-4",
          "pinId": "d08-p05",
          "contextLabel": "Staff chart · Post Show programmer",
          "roleTitle": "Show programmer",
          "holderName": "Milena Tovey",
          "department": "Hull",
          "meta": "Cues, plans, changes",
          "parentId": "o-3",
          "tier": 2
        },
        {
          "id": "o-5",
          "pinId": "d08-p06",
          "contextLabel": "Staff chart · Post Sound library",
          "roleTitle": "Sound library",
          "holderName": "Tobit Flaxbourne",
          "department": "Hull",
          "meta": "Voices, weather, animals",
          "parentId": "o-3",
          "tier": 2
        },
        {
          "id": "o-6",
          "pinId": "d08-p07",
          "contextLabel": "Staff chart · Post Workshop",
          "roleTitle": "Workshop",
          "holderName": "Six people",
          "department": "Hull",
          "meta": "Boxes and wires",
          "parentId": "o-3",
          "tier": 2
        },
        {
          "id": "o-7",
          "pinId": "d08-p08",
          "contextLabel": "Staff chart · Post Accounts",
          "roleTitle": "Accounts",
          "holderName": "Two people",
          "department": "Hull",
          "meta": "Invoices",
          "parentId": "o-3",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p09",
          "contextLabel": "Staff chart · Footnote on dates",
          "text": "Creative board in 2028: 14 March, 13 June, 12 September, 12 December. On its own subjects nobody in Hull may sign for it."
        },
        {
          "pinId": "d08-p10",
          "contextLabel": "Staff chart · Footnote on help",
          "text": "Show nights: ring Milena. If she does not answer she is up a ladder. Ring again."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "policy",
      "code": "RULE-09",
      "title": "When a Guest Wants to Leave",
      "subtitle": "The house rule, before Beckon and with it",
      "categoryLabel": "HOUSE RULE",
      "date": "1 Sep 2028",
      "author": "Blessing Adeyinka-Platt",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "contextLabel": "Leave rule · Version",
          "text": "Second version. The first was painted on the wall of the prompt corner."
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "contextLabel": "Leave rule · Owner",
          "text": "Stage manager"
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "contextLabel": "Leave rule · Review",
          "text": "After the trial"
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "contextLabel": "Leave rule · Readers",
          "text": "Everybody who works here, and wax"
        }
      },
      "sections": [
        {
          "number": "A",
          "heading": "The old rule, until 31 August 2028",
          "clauses": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Leave rule · A1",
              "text": "There is a bell pull in every room, and a notice: PULL IF YOU HAVE HAD ENOUGH."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Leave rule · A2",
              "text": "The pull rings the third bell in the prompt corner. The first bell calls the Captain and the second calls the Lady. The third is for the guests."
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Leave rule · A3",
              "text": "The bell rings and the door is opened. Whoever is nearest goes. Do not wait for the scene."
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "Leave rule · A4",
              "text": "Take the torch and point it at the floor."
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Leave rule · A5",
              "text": "Walk them to the promenade. Ask if they are all right. Wait for the answer."
            }
          ]
        },
        {
          "number": "B",
          "heading": "The new rule, from 1 September 2028",
          "clauses": [
            {
              "pinId": "d09-p10",
              "contextLabel": "Leave rule · B1",
              "text": "There is a button in every room. It says I WOULD LIKE TO LEAVE NOW. The bell pulls have been tied up."
            },
            {
              "pinId": "d09-p11",
              "contextLabel": "Leave rule · B2",
              "text": "The request is answered at once by a green light."
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "Leave rule · B3",
              "text": "The passage lamps come up by themselves, so that nobody trips."
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Leave rule · B4",
              "text": "The guest goes through the little door into the passage, and is let out at D6 when the story allows."
            },
            {
              "pinId": "d09-p14",
              "contextLabel": "Leave rule · B5",
              "text": "Staff stay at their places. Beckon looks after the guest."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d09-p15",
          "contextLabel": "Leave rule · Revision note",
          "text": "Section B was supplied by Murmurstage. I have typed it as I was given it. B. A.-P."
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "certificate",
      "code": "CERT-10",
      "title": "Lock Test Certificate",
      "subtitle": "Six magnetic locks, House of Shades",
      "categoryLabel": "TEST CERTIFICATE",
      "date": "21 Mar 2028",
      "author": "Osric Eddlethorpe",
      "issuerName": "Eddlethorpe Locks, Bridlington",
      "standardTitle": "Test of locks on fitting",
      "certificateNumberPin": {
        "pinId": "d10-p01",
        "contextLabel": "Lock test · Number",
        "text": "Certificate 0417, Tuesday 21 March 2028"
      },
      "registeredEntityPin": {
        "pinId": "d10-p02",
        "contextLabel": "Lock test · Customer",
        "text": "Miss A. Dapplemere, House of Shades, The Promenade, Grimsell Sands"
      },
      "scopeStatementPin": {
        "pinId": "d10-p03",
        "contextLabel": "Lock test · What was done",
        "text": "Mains supply cut at the main switch with all six doors shut. All six locks let go in under one second. Done three times. A child could have pushed the doors open, and one did."
      },
      "coveredLocationsPin": {
        "pinId": "d10-p04",
        "contextLabel": "Lock test · Green boxes",
        "text": "D1 foyer to Hall, D2 Hall to Parlour, D3 Parlour to Nursery, D4 Nursery to Seance, D5 Seance to Cellar, D6 passage to promenade. The green box beside each door was pressed in turn with the mains on. Each lock let go within two seconds. The fire panel was then rung and dropped all six."
      },
      "validityDatesPin": {
        "pinId": "d10-p05",
        "contextLabel": "Lock test · Next test",
        "text": "Test again by 21 March 2029."
      },
      "accreditationNotePin": {
        "pinId": "d10-p06",
        "contextLabel": "Lock test · Remarks",
        "text": "The house was empty for the winter and the show desk had not been delivered. Locks worked from a hand switch on the day. Good strong magnets."
      },
      "signatory": "Osric Eddlethorpe"
    },
    {
      "id": "doc-11",
      "kind": "log",
      "code": "LEAVE-11",
      "title": "Leave Button Log, September",
      "subtitle": "Every press in the trial",
      "categoryLabel": "BUTTON LOG",
      "date": "1 Oct 2028",
      "author": "Beckon doors page",
      "systemName": "Beckon doors page, 10.40.0.10",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "Leave log · Range",
        "text": "Friday 1 September to Saturday 30 September 2028. 32 presses. “D6 open” is when the door to the promenade was let go."
      },
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "Leave log · Line 01",
          "timestamp": "Sat 2 Sep 19:18:20",
          "actor": "Party of 19:00",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed",
          "target": "Seance",
          "outcome": "GREEN 0.4 s",
          "detail": "Passage lamps up 19:18:20. D6 open 19:24:30."
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "Leave log · Line 02",
          "timestamp": "Tue 5 Sep 10:05",
          "actor": "No show running",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed, 6 times",
          "target": "All six buttons",
          "outcome": "GREEN 0.4 s",
          "detail": "Six presses inside a minute, one on each button. D6 open 1 second after each."
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "Leave log · Line 03",
          "timestamp": "Fri 8 Sep 20:36:12",
          "actor": "Party of 20:30",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed",
          "target": "Parlour",
          "outcome": "GREEN 0.4 s",
          "detail": "Passage lamps up 20:36:12. D6 open 20:41:00."
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "Leave log · Line 04",
          "timestamp": "Sat 9 Sep 17:43:05",
          "actor": "Party of 17:30",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed",
          "target": "Nursery",
          "outcome": "GREEN 0.4 s",
          "detail": "Passage lamps up 17:43:05. D6 open 17:46:30."
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "Leave log · Line 05",
          "timestamp": "Tue 12 Sep 10:05",
          "actor": "No show running",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed, 6 times",
          "target": "All six buttons",
          "outcome": "GREEN 0.4 s",
          "detail": "Six presses inside a minute, one on each button. D6 open 1 second after each."
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "Leave log · Line 06",
          "timestamp": "Thu 14 Sep 20:17:40",
          "actor": "Party of 20:00",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed",
          "target": "Seance",
          "outcome": "GREEN 0.4 s",
          "detail": "Passage lamps up 20:17:40. D6 open 20:24:30."
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "Leave log · Line 07",
          "timestamp": "Sat 16 Sep 21:26:40",
          "actor": "Party of 21:00",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed",
          "target": "Cellar",
          "outcome": "GREEN 0.4 s",
          "detail": "Passage lamps up 21:26:40. D6 open 21:28:00."
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "Leave log · Line 08",
          "timestamp": "Tue 19 Sep 10:05",
          "actor": "No show running",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed, 6 times",
          "target": "All six buttons",
          "outcome": "GREEN 0.4 s",
          "detail": "Six presses inside a minute, one on each button. D6 open 1 second after each."
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "Leave log · Line 09",
          "timestamp": "Fri 22 Sep 19:02:30",
          "actor": "Party of 18:45",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed",
          "target": "Seance",
          "outcome": "GREEN 0.4 s",
          "detail": "Passage lamps up 19:02:30. D6 open 19:09:30."
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "Leave log · Line 10",
          "timestamp": "Sat 23 Sep 19:50:15",
          "actor": "Party of 19:30",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed",
          "target": "Seance",
          "outcome": "GREEN 0.4 s",
          "detail": "Passage lamps up 19:50:15. D6 open 19:54:30."
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "Leave log · Line 11",
          "timestamp": "Tue 26 Sep 10:05",
          "actor": "No show running",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed, 6 times",
          "target": "All six buttons",
          "outcome": "GREEN 0.4 s",
          "detail": "Six presses inside a minute, one on each button. D6 open 1 second after each."
        },
        {
          "pinId": "d11-p13",
          "contextLabel": "Leave log · Line 12",
          "timestamp": "Sat 30 Sep 22:18:30",
          "actor": "Party of 22:00",
          "sourceIp": "10.40.0.10",
          "action": "Leave pressed",
          "target": "Seance",
          "outcome": "GREEN 0.4 s",
          "detail": "Passage lamps up 22:18:30. D6 open 22:24:30."
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "notes",
      "code": "RPT-12",
      "title": "Show Reports",
      "subtitle": "Twelve nights out of twenty-two",
      "categoryLabel": "STAGE MANAGER’S REPORTS",
      "date": "1 Oct 2028",
      "author": "Blessing Adeyinka-Platt",
      "meetingLocation": "Prompt corner",
      "attendeesPin": {
        "pinId": "d12-p01",
        "contextLabel": "Show report · How to read these",
        "text": "I tie one knot in the rope for each guest who goes in. Dulcie Fennibank unties one for each who comes out, by the shop or by D6. Stubs are the torn tickets. The ghost light is the one lamp that I leave on when I lock up, lamp 1, at the foot of the stairs. Every theatre has one."
      },
      "agendaItems": [
        {
          "heading": "Friday 1 September",
          "entries": [
            {
              "pinId": "d12-p02",
              "contextLabel": "Show report · 1 Sep, count",
              "text": "Knots tied 162. Knots untied 162. Stubs 162."
            },
            {
              "pinId": "d12-p03",
              "contextLabel": "Show report · 1 Sep, note 1",
              "text": "First night with the new desk. Party one in at 16:30:00 exactly. I have never seen that before and I did not like it."
            },
            {
              "pinId": "d12-p04",
              "contextLabel": "Show report · 1 Sep, note 2",
              "text": "Coffin lid squeaks in E flat. Candle wax on order."
            }
          ]
        },
        {
          "heading": "Saturday 2 September",
          "entries": [
            {
              "pinId": "d12-p05",
              "contextLabel": "Show report · 2 Sep, count",
              "text": "Knots tied 181. Knots untied 181. Stubs 181."
            },
            {
              "pinId": "d12-p06",
              "contextLabel": "Show report · 2 Sep, note 1",
              "text": "One untied at D6, 19:24. Lady, sixty or so. Dulcie gave her fudge. She said that it was very realistic and that she would like to go home."
            },
            {
              "pinId": "d12-p07",
              "contextLabel": "Show report · 2 Sep, note 2",
              "text": "Sea over the wall at high water."
            }
          ]
        },
        {
          "heading": "Thursday 7 September",
          "entries": [
            {
              "pinId": "d12-p08",
              "contextLabel": "Show report · 7 Sep, count",
              "text": "Knots tied 118. Knots untied 118. Stubs 118."
            },
            {
              "pinId": "d12-p09",
              "contextLabel": "Show report · 7 Sep, note 1",
              "text": "A gentleman in the last party went down on one knee in the Cellar and could not get up again. She said yes. Show stopped by hand at 22:26 and everybody walked out over the top."
            },
            {
              "pinId": "d12-p10",
              "contextLabel": "Show report · 7 Sep, note 2",
              "text": "Mr Lillistone in for his Thursday."
            }
          ]
        },
        {
          "heading": "Friday 8 September",
          "entries": [
            {
              "pinId": "d12-p11",
              "contextLabel": "Show report · 8 Sep, count",
              "text": "Knots tied 149. Knots untied 149. Stubs 149."
            },
            {
              "pinId": "d12-p12",
              "contextLabel": "Show report · 8 Sep, note 1",
              "text": "One untied at D6, 20:41. Young woman. Would not take fudge. Walked straight past her friends."
            }
          ]
        },
        {
          "heading": "Saturday 9 September",
          "entries": [
            {
              "pinId": "d12-p13",
              "contextLabel": "Show report · 9 Sep, count",
              "text": "Knots tied 184. Knots untied 184. Stubs 184."
            },
            {
              "pinId": "d12-p14",
              "contextLabel": "Show report · 9 Sep, note 1",
              "text": "Two on one press, 17:46. Mother and a small boy. The boy says that he will come back when he is five."
            },
            {
              "pinId": "d12-p15",
              "contextLabel": "Show report · 9 Sep, note 2",
              "text": "Full house. Every ticket sold."
            }
          ]
        },
        {
          "heading": "Thursday 14 September",
          "entries": [
            {
              "pinId": "d12-p16",
              "contextLabel": "Show report · 14 Sep, count",
              "text": "Knots tied 121. Knots untied 121. Stubs 121."
            },
            {
              "pinId": "d12-p17",
              "contextLabel": "Show report · 14 Sep, note 1",
              "text": "One untied at D6, 20:24. Gentleman, good overcoat. Said that he was perfectly all right. Asked twice which way the sea was."
            },
            {
              "pinId": "d12-p18",
              "contextLabel": "Show report · 14 Sep, note 2",
              "text": "Mr Lillistone in. Stayed on the bench after."
            }
          ]
        },
        {
          "heading": "Saturday 16 September",
          "entries": [
            {
              "pinId": "d12-p19",
              "contextLabel": "Show report · 16 Sep, count",
              "text": "Knots tied 179. Knots untied 179. Stubs 179."
            },
            {
              "pinId": "d12-p20",
              "contextLabel": "Show report · 16 Sep, note 1",
              "text": "One untied at D6, 21:28. Ran for the tram and caught it."
            }
          ]
        },
        {
          "heading": "Sunday 17 September",
          "entries": [
            {
              "pinId": "d12-p21",
              "contextLabel": "Show report · 17 Sep, count",
              "text": "Knots tied 132. Knots untied 132. Stubs 132."
            },
            {
              "pinId": "d12-p22",
              "contextLabel": "Show report · 17 Sep, note 1",
              "text": "Seance went blue at 21:39 and stayed blue. Doors carried on, to the second. Fog in the Cellar up to my knees and still coming, with the party of 21:15 in it. Brought them back through D5 with the green box, then the 21:30 party out of the Nursery with the other one. Show stopped by hand at 21:44. Last two parties sent home with their money."
            },
            {
              "pinId": "d12-p23",
              "contextLabel": "Show report · 17 Sep, note 2",
              "text": "Found the plug at 22:05, hanging out of the back of the dimmer rack. The lighting cable runs behind the Nursery wardrobe and Leopold hangs his coat on it. Pushed home. Lamps and fog woke up together. I have moved the coat."
            },
            {
              "pinId": "d12-p24",
              "contextLabel": "Show report · 17 Sep, note 3",
              "text": "M. T. asks leave to try D5 from Hull at ten past four in the morning. House empty. Leave given. She calls it SYLLABUB."
            }
          ]
        },
        {
          "heading": "Friday 22 September",
          "entries": [
            {
              "pinId": "d12-p25",
              "contextLabel": "Show report · 22 Sep, count",
              "text": "Knots tied 157. Knots untied 157. Stubs 157."
            },
            {
              "pinId": "d12-p26",
              "contextLabel": "Show report · 22 Sep, note 1",
              "text": "One untied at D6, 19:09. Lady in a green anorak. Dulcie ran after her to ask if she was all right, and she did not turn round."
            }
          ]
        },
        {
          "heading": "Saturday 23 September",
          "entries": [
            {
              "pinId": "d12-p27",
              "contextLabel": "Show report · 23 Sep, count",
              "text": "Knots tied 184. Knots untied 184. Stubs 184."
            },
            {
              "pinId": "d12-p28",
              "contextLabel": "Show report · 23 Sep, note 1",
              "text": "One untied at D6, 19:54. A bride. Dulcie sat her in the box office with the blind down and a cup of tea. She did not want to be found yet."
            },
            {
              "pinId": "d12-p29",
              "contextLabel": "Show report · 23 Sep, note 2",
              "text": "Full house again."
            }
          ]
        },
        {
          "heading": "Wednesday 27 September",
          "entries": [
            {
              "pinId": "d12-p30",
              "contextLabel": "Show report · 27 Sep, count",
              "text": "Knots tied 96. Knots untied 96. Stubs 96."
            },
            {
              "pinId": "d12-p31",
              "contextLabel": "Show report · 27 Sep, note 1",
              "text": "A gull walked in through the foyer at 20:10 and got into the Hall. It would not take a cue. Show stopped by hand at 20:12. Gull out at 21:30, of its own accord, by the front door."
            }
          ]
        },
        {
          "heading": "Saturday 30 September",
          "entries": [
            {
              "pinId": "d12-p32",
              "contextLabel": "Show report · 30 Sep, count",
              "text": "Knots tied 183. Knots untied 183. Stubs 183."
            },
            {
              "pinId": "d12-p33",
              "contextLabel": "Show report · 30 Sep, note 1",
              "text": "Four untied at D6, 22:24, on one press. A family. The father thanked me. I do not know what for."
            },
            {
              "pinId": "d12-p34",
              "contextLabel": "Show report · 30 Sep, note 2",
              "text": "Last night of the trial. The ghost light is on. Goodnight, house."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d12-p35",
          "contextLabel": "Show report · To do",
          "text": "Candle wax. Oil for the coffin. Ask Hull what “when the story allows” means."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "register",
      "code": "CARD-13",
      "title": "Noreen’s Morning Card",
      "subtitle": "Kept on a nail by the back door",
      "categoryLabel": "MORNING CARD",
      "date": "30 Sep 2028",
      "author": "Noreen Spurrell",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Morning card · Heading",
        "text": "Eight o’clock every day but Sunday. Good morning, house. Ghost light off. Then I look round."
      },
      "columns": [
        "Morning",
        "Found",
        "Did"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Morning card · Row 01, Morning",
              "text": "Fri 1 Sep"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Morning card · Row 01, Found",
              "text": "Sand on the stairs."
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Morning card · Row 01, Did",
              "text": "Swept."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p05",
              "contextLabel": "Morning card · Row 02, Morning",
              "text": "Sat 2 Sep"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Morning card · Row 02, Found",
              "text": "One child’s shoe."
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Morning card · Row 02, Did",
              "text": "On the shelf with the others."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p08",
              "contextLabel": "Morning card · Row 03, Morning",
              "text": "Mon 4 Sep"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Morning card · Row 03, Found",
              "text": "Sea in the yard, second step."
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Morning card · Row 03, Did",
              "text": "Mopped. It will be back."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p11",
              "contextLabel": "Morning card · Row 04, Morning",
              "text": "Tue 5 Sep"
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Morning card · Row 04, Found",
              "text": "Brass day."
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Morning card · Row 04, Did",
              "text": "Bell plate, stair rods, six buttons. Did the buttons with the duster at five past ten, same as always. They go green."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p14",
              "contextLabel": "Morning card · Row 05, Morning",
              "text": "Wed 6 Sep"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Morning card · Row 05, Found",
              "text": "Nothing."
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Morning card · Row 05, Did",
              "text": "Sat down for a minute."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p17",
              "contextLabel": "Morning card · Row 06, Morning",
              "text": "Thu 7 Sep"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Morning card · Row 06, Found",
              "text": "Fudge in the cot."
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Morning card · Row 06, Did",
              "text": "Threw it."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p20",
              "contextLabel": "Morning card · Row 07, Morning",
              "text": "Fri 8 Sep"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Morning card · Row 07, Found",
              "text": "Yellow light on the red box."
            },
            {
              "pinId": "d13-p22",
              "contextLabel": "Morning card · Row 07, Did",
              "text": "Told the book. Damp, I expect."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d13-p23",
              "contextLabel": "Morning card · Row 08, Morning",
              "text": "Sat 9 Sep"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Morning card · Row 08, Found",
              "text": "Hairpins, eleven."
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Morning card · Row 08, Did",
              "text": "Kept."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d13-p26",
              "contextLabel": "Morning card · Row 09, Morning",
              "text": "Mon 11 Sep"
            },
            {
              "pinId": "d13-p27",
              "contextLabel": "Morning card · Row 09, Found",
              "text": "Sand."
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Morning card · Row 09, Did",
              "text": "Swept."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d13-p29",
              "contextLabel": "Morning card · Row 10, Morning",
              "text": "Tue 12 Sep"
            },
            {
              "pinId": "d13-p30",
              "contextLabel": "Morning card · Row 10, Found",
              "text": "Brass day. Sea in the yard, third step, worst this year."
            },
            {
              "pinId": "d13-p31",
              "contextLabel": "Morning card · Row 10, Did",
              "text": "Buttons, rods. Bailed."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d13-p32",
              "contextLabel": "Morning card · Row 11, Morning",
              "text": "Wed 13 Sep"
            },
            {
              "pinId": "d13-p33",
              "contextLabel": "Morning card · Row 11, Found",
              "text": "Yard still wet."
            },
            {
              "pinId": "d13-p34",
              "contextLabel": "Morning card · Row 11, Did",
              "text": "Swept it out."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d13-p35",
              "contextLabel": "Morning card · Row 12, Morning",
              "text": "Thu 14 Sep"
            },
            {
              "pinId": "d13-p36",
              "contextLabel": "Morning card · Row 12, Found",
              "text": "Wax lady’s eye on the floor."
            },
            {
              "pinId": "d13-p37",
              "contextLabel": "Morning card · Row 12, Did",
              "text": "Put it back in. Brown one."
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d13-p38",
              "contextLabel": "Morning card · Row 13, Morning",
              "text": "Fri 15 Sep"
            },
            {
              "pinId": "d13-p39",
              "contextLabel": "Morning card · Row 13, Found",
              "text": "Nothing."
            },
            {
              "pinId": "d13-p40",
              "contextLabel": "Morning card · Row 13, Did",
              "text": "Did the lamp glasses."
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d13-p41",
              "contextLabel": "Morning card · Row 14, Morning",
              "text": "Sat 16 Sep"
            },
            {
              "pinId": "d13-p42",
              "contextLabel": "Morning card · Row 14, Found",
              "text": "A walking stick."
            },
            {
              "pinId": "d13-p43",
              "contextLabel": "Morning card · Row 14, Did",
              "text": "How did they get home?"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d13-p44",
              "contextLabel": "Morning card · Row 15, Morning",
              "text": "Mon 18 Sep"
            },
            {
              "pinId": "d13-p45",
              "contextLabel": "Morning card · Row 15, Found",
              "text": "Yellow light on the red box. Cellar smells of fog."
            },
            {
              "pinId": "d13-p46",
              "contextLabel": "Morning card · Row 15, Did",
              "text": "Opened the hatch."
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d13-p47",
              "contextLabel": "Morning card · Row 16, Morning",
              "text": "Tue 19 Sep"
            },
            {
              "pinId": "d13-p48",
              "contextLabel": "Morning card · Row 16, Found",
              "text": "Yellow light. Brass day."
            },
            {
              "pinId": "d13-p49",
              "contextLabel": "Morning card · Row 16, Did",
              "text": "Buttons, rods, bell plate."
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d13-p50",
              "contextLabel": "Morning card · Row 17, Morning",
              "text": "Wed 20 Sep"
            },
            {
              "pinId": "d13-p51",
              "contextLabel": "Morning card · Row 17, Found",
              "text": "Yellow light, still."
            },
            {
              "pinId": "d13-p52",
              "contextLabel": "Morning card · Row 17, Did",
              "text": "Gave the red box a wipe."
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d13-p53",
              "contextLabel": "Morning card · Row 18, Morning",
              "text": "Thu 21 Sep"
            },
            {
              "pinId": "d13-p54",
              "contextLabel": "Morning card · Row 18, Found",
              "text": "Nothing on the box. Sand."
            },
            {
              "pinId": "d13-p55",
              "contextLabel": "Morning card · Row 18, Did",
              "text": "Swept."
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d13-p56",
              "contextLabel": "Morning card · Row 19, Morning",
              "text": "Fri 22 Sep"
            },
            {
              "pinId": "d13-p57",
              "contextLabel": "Morning card · Row 19, Found",
              "text": "Sea in the yard, second step."
            },
            {
              "pinId": "d13-p58",
              "contextLabel": "Morning card · Row 19, Did",
              "text": "Mopped."
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d13-p59",
              "contextLabel": "Morning card · Row 20, Morning",
              "text": "Sat 23 Sep"
            },
            {
              "pinId": "d13-p60",
              "contextLabel": "Morning card · Row 20, Found",
              "text": "One glove, green wool."
            },
            {
              "pinId": "d13-p61",
              "contextLabel": "Morning card · Row 20, Did",
              "text": "On the shelf."
            }
          ]
        },
        {
          "rowId": "r-21",
          "cells": [
            {
              "pinId": "d13-p62",
              "contextLabel": "Morning card · Row 21, Morning",
              "text": "Mon 25 Sep"
            },
            {
              "pinId": "d13-p63",
              "contextLabel": "Morning card · Row 21, Found",
              "text": "Confetti. A veil."
            },
            {
              "pinId": "d13-p64",
              "contextLabel": "Morning card · Row 21, Did",
              "text": "Hung it on the Captain’s hook."
            }
          ]
        },
        {
          "rowId": "r-22",
          "cells": [
            {
              "pinId": "d13-p65",
              "contextLabel": "Morning card · Row 22, Morning",
              "text": "Tue 26 Sep"
            },
            {
              "pinId": "d13-p66",
              "contextLabel": "Morning card · Row 22, Found",
              "text": "Brass day."
            },
            {
              "pinId": "d13-p67",
              "contextLabel": "Morning card · Row 22, Did",
              "text": "Six buttons and the rest."
            }
          ]
        },
        {
          "rowId": "r-23",
          "cells": [
            {
              "pinId": "d13-p68",
              "contextLabel": "Morning card · Row 23, Morning",
              "text": "Wed 27 Sep"
            },
            {
              "pinId": "d13-p69",
              "contextLabel": "Morning card · Row 23, Found",
              "text": "Nothing."
            },
            {
              "pinId": "d13-p70",
              "contextLabel": "Morning card · Row 23, Did",
              "text": "Said so."
            }
          ]
        },
        {
          "rowId": "r-24",
          "cells": [
            {
              "pinId": "d13-p71",
              "contextLabel": "Morning card · Row 24, Morning",
              "text": "Thu 28 Sep"
            },
            {
              "pinId": "d13-p72",
              "contextLabel": "Morning card · Row 24, Found",
              "text": "Yellow light on the red box. Feathers."
            },
            {
              "pinId": "d13-p73",
              "contextLabel": "Morning card · Row 24, Did",
              "text": "Swept. Asked the house what it had been up to."
            }
          ]
        },
        {
          "rowId": "r-25",
          "cells": [
            {
              "pinId": "d13-p74",
              "contextLabel": "Morning card · Row 25, Morning",
              "text": "Fri 29 Sep"
            },
            {
              "pinId": "d13-p75",
              "contextLabel": "Morning card · Row 25, Found",
              "text": "Sea in the yard, first step."
            },
            {
              "pinId": "d13-p76",
              "contextLabel": "Morning card · Row 25, Did",
              "text": "Left it. Fair play."
            }
          ]
        },
        {
          "rowId": "r-26",
          "cells": [
            {
              "pinId": "d13-p77",
              "contextLabel": "Morning card · Row 26, Morning",
              "text": "Sat 30 Sep"
            },
            {
              "pinId": "d13-p78",
              "contextLabel": "Morning card · Row 26, Found",
              "text": "Sand."
            },
            {
              "pinId": "d13-p79",
              "contextLabel": "Morning card · Row 26, Did",
              "text": "Swept."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "CUES-14",
      "title": "Beckon Cue Sheet",
      "subtitle": "Twenty-two lines out of 124",
      "categoryLabel": "CUE SHEET",
      "date": "28 Sep 2028",
      "author": "Milena Tovey",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Cue sheet · Heading",
        "text": "Times in a scene are minutes and seconds after the party goes in. Times marked HOUSE are by the clock, with the last one on a full evening. Square brackets are filled by the guests page."
      },
      "columns": [
        "Cue",
        "Where",
        "When",
        "What",
        "Note"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Cue sheet · Row 01, Cue",
              "text": "Cue 003"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Cue sheet · Row 01, Where",
              "text": "HOUSE"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Cue sheet · Row 01, When",
              "text": "16:15"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Cue sheet · Row 01, What",
              "text": "ALARM: zone 4 to rest. Fog may start."
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Cue sheet · Row 01, Note",
              "text": "Once a night"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p07",
              "contextLabel": "Cue sheet · Row 02, Cue",
              "text": "Cue 005"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Cue sheet · Row 02, Where",
              "text": "HOUSE"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Cue sheet · Row 02, When",
              "text": "16:20"
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Cue sheet · Row 02, What",
              "text": "LAMP: ghost light off. Foyer lamps to half."
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Cue sheet · Row 02, Note",
              "text": "Blessing has the switch"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p12",
              "contextLabel": "Cue sheet · Row 03, Cue",
              "text": "Cue 011"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Cue sheet · Row 03, Where",
              "text": "Hall"
            },
            {
              "pinId": "d14-p14",
              "contextLabel": "Cue sheet · Row 03, When",
              "text": "0:00"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Cue sheet · Row 03, What",
              "text": "SOUND: rope, water, one bell a long way off."
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Cue sheet · Row 03, Note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p17",
              "contextLabel": "Cue sheet · Row 04, Cue",
              "text": "Cue 014"
            },
            {
              "pinId": "d14-p18",
              "contextLabel": "Cue sheet · Row 04, Where",
              "text": "Hall"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Cue sheet · Row 04, When",
              "text": "0:40"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Cue sheet · Row 04, What",
              "text": "DOOR: floor trap. CAPTAIN rises."
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Cue sheet · Row 04, Note",
              "text": "Wait for his hat"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "Cue sheet · Row 05, Cue",
              "text": "Cue 022"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Cue sheet · Row 05, Where",
              "text": "Hall"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Cue sheet · Row 05, When",
              "text": "4:00"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Cue sheet · Row 05, What",
              "text": "DOOR: D2 open."
            },
            {
              "pinId": "d14-p26",
              "contextLabel": "Cue sheet · Row 05, Note",
              "text": "End of scene"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p27",
              "contextLabel": "Cue sheet · Row 06, Cue",
              "text": "Cue 029"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "Cue sheet · Row 06, Where",
              "text": "Parlour"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "Cue sheet · Row 06, When",
              "text": "6:30"
            },
            {
              "pinId": "d14-p30",
              "contextLabel": "Cue sheet · Row 06, What",
              "text": "SOUND: one teaspoon."
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "Cue sheet · Row 06, Note",
              "text": "Do not move this cue. People jump"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p32",
              "contextLabel": "Cue sheet · Row 07, Cue",
              "text": "Cue 037"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "Cue sheet · Row 07, Where",
              "text": "Parlour"
            },
            {
              "pinId": "d14-p34",
              "contextLabel": "Cue sheet · Row 07, When",
              "text": "11:00"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "Cue sheet · Row 07, What",
              "text": "DOOR: D3 open."
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "Cue sheet · Row 07, Note",
              "text": "End of scene"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p37",
              "contextLabel": "Cue sheet · Row 08, Cue",
              "text": "Cue 052"
            },
            {
              "pinId": "d14-p38",
              "contextLabel": "Cue sheet · Row 08, Where",
              "text": "Nursery"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "Cue sheet · Row 08, When",
              "text": "12:10"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "Cue sheet · Row 08, What",
              "text": "VOICE, LADY: “There was a child here once” to “go to sleep.” 38.0 seconds."
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "Cue sheet · Row 08, Note",
              "text": "Tape of 1998, four pieces. Leave her breaths in"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p42",
              "contextLabel": "Cue sheet · Row 09, Cue",
              "text": "Cue 061"
            },
            {
              "pinId": "d14-p43",
              "contextLabel": "Cue sheet · Row 09, Where",
              "text": "Nursery"
            },
            {
              "pinId": "d14-p44",
              "contextLabel": "Cue sheet · Row 09, When",
              "text": "16:05"
            },
            {
              "pinId": "d14-p45",
              "contextLabel": "Cue sheet · Row 09, What",
              "text": "VOICE, DULCIE: “The shop is on your way out, my darlings. There is fudge.” 4.1 seconds."
            },
            {
              "pinId": "d14-p46",
              "contextLabel": "Cue sheet · Row 09, Note",
              "text": "New for this house, August 2028. Dulcie Fennibank, first try"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p47",
              "contextLabel": "Cue sheet · Row 10, Cue",
              "text": "Cue 062"
            },
            {
              "pinId": "d14-p48",
              "contextLabel": "Cue sheet · Row 10, Where",
              "text": "Nursery"
            },
            {
              "pinId": "d14-p49",
              "contextLabel": "Cue sheet · Row 10, When",
              "text": "16:30"
            },
            {
              "pinId": "d14-p50",
              "contextLabel": "Cue sheet · Row 10, What",
              "text": "DOOR: D4 open."
            },
            {
              "pinId": "d14-p51",
              "contextLabel": "Cue sheet · Row 10, Note",
              "text": "End of scene"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d14-p52",
              "contextLabel": "Cue sheet · Row 11, Cue",
              "text": "Cue 083"
            },
            {
              "pinId": "d14-p53",
              "contextLabel": "Cue sheet · Row 11, Where",
              "text": "Seance"
            },
            {
              "pinId": "d14-p54",
              "contextLabel": "Cue sheet · Row 11, When",
              "text": "17:00"
            },
            {
              "pinId": "d14-p55",
              "contextLabel": "Cue sheet · Row 11, What",
              "text": "WAX: head turns to seat 2, then to seat 1."
            },
            {
              "pinId": "d14-p56",
              "contextLabel": "Cue sheet · Row 11, Note",
              "text": "Slowly. It clicks"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d14-p57",
              "contextLabel": "Cue sheet · Row 12, Cue",
              "text": "Cue 084"
            },
            {
              "pinId": "d14-p58",
              "contextLabel": "Cue sheet · Row 12, Where",
              "text": "Seance"
            },
            {
              "pinId": "d14-p59",
              "contextLabel": "Cue sheet · Row 12, When",
              "text": "17:05"
            },
            {
              "pinId": "d14-p60",
              "contextLabel": "Cue sheet · Row 12, What",
              "text": "VOICE, ORSOLYA: “Good evening, [B1]. You have been expected.”"
            },
            {
              "pinId": "d14-p61",
              "contextLabel": "Cue sheet · Row 12, Note",
              "text": "To seat 1"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d14-p62",
              "contextLabel": "Cue sheet · Row 13, Cue",
              "text": "Cue 085"
            },
            {
              "pinId": "d14-p63",
              "contextLabel": "Cue sheet · Row 13, Where",
              "text": "Seance"
            },
            {
              "pinId": "d14-p64",
              "contextLabel": "Cue sheet · Row 13, When",
              "text": "17:12"
            },
            {
              "pinId": "d14-p65",
              "contextLabel": "Cue sheet · Row 13, What",
              "text": "VOICE, ORSOLYA: “[B2] came in together. I count one more.”"
            },
            {
              "pinId": "d14-p66",
              "contextLabel": "Cue sheet · Row 13, Note",
              "text": "To the table"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d14-p67",
              "contextLabel": "Cue sheet · Row 14, Cue",
              "text": "Cue 086"
            },
            {
              "pinId": "d14-p68",
              "contextLabel": "Cue sheet · Row 14, Where",
              "text": "Seance"
            },
            {
              "pinId": "d14-p69",
              "contextLabel": "Cue sheet · Row 14, When",
              "text": "17:20"
            },
            {
              "pinId": "d14-p70",
              "contextLabel": "Cue sheet · Row 14, What",
              "text": "VOICE, ORSOLYA: “I have a name here. It begins with M. Does anybody know an M?”"
            },
            {
              "pinId": "d14-p71",
              "contextLabel": "Cue sheet · Row 14, Note",
              "text": "To the table. There is always an M"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d14-p72",
              "contextLabel": "Cue sheet · Row 15, Cue",
              "text": "Cue 087"
            },
            {
              "pinId": "d14-p73",
              "contextLabel": "Cue sheet · Row 15, Where",
              "text": "Seance"
            },
            {
              "pinId": "d14-p74",
              "contextLabel": "Cue sheet · Row 15, When",
              "text": "17:40"
            },
            {
              "pinId": "d14-p75",
              "contextLabel": "Cue sheet · Row 15, What",
              "text": "VOICE, ORSOLYA: “The dead have nothing to say to you. Lucky you.”"
            },
            {
              "pinId": "d14-p76",
              "contextLabel": "Cue sheet · Row 15, Note",
              "text": "To the table"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d14-p77",
              "contextLabel": "Cue sheet · Row 16, Cue",
              "text": "Cue 098"
            },
            {
              "pinId": "d14-p78",
              "contextLabel": "Cue sheet · Row 16, Where",
              "text": "Cellar"
            },
            {
              "pinId": "d14-p79",
              "contextLabel": "Cue sheet · Row 16, When",
              "text": "24:15"
            },
            {
              "pinId": "d14-p80",
              "contextLabel": "Cue sheet · Row 16, What",
              "text": "FOG: on. Off at 24:35."
            },
            {
              "pinId": "d14-p81",
              "contextLabel": "Cue sheet · Row 16, Note",
              "text": "Starts early so that it is waiting for them"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d14-p82",
              "contextLabel": "Cue sheet · Row 17, Cue",
              "text": "Cue 099"
            },
            {
              "pinId": "d14-p83",
              "contextLabel": "Cue sheet · Row 17, Where",
              "text": "Seance"
            },
            {
              "pinId": "d14-p84",
              "contextLabel": "Cue sheet · Row 17, When",
              "text": "24:30"
            },
            {
              "pinId": "d14-p85",
              "contextLabel": "Cue sheet · Row 17, What",
              "text": "DOOR: D5 open."
            },
            {
              "pinId": "d14-p86",
              "contextLabel": "Cue sheet · Row 17, Note",
              "text": "End of scene"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d14-p87",
              "contextLabel": "Cue sheet · Row 18, Cue",
              "text": "Cue 104"
            },
            {
              "pinId": "d14-p88",
              "contextLabel": "Cue sheet · Row 18, Where",
              "text": "Cellar"
            },
            {
              "pinId": "d14-p89",
              "contextLabel": "Cue sheet · Row 18, When",
              "text": "25:00"
            },
            {
              "pinId": "d14-p90",
              "contextLabel": "Cue sheet · Row 18, What",
              "text": "SOUND: the sea comes in."
            },
            {
              "pinId": "d14-p91",
              "contextLabel": "Cue sheet · Row 18, Note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d14-p92",
              "contextLabel": "Cue sheet · Row 19, Cue",
              "text": "Cue 110"
            },
            {
              "pinId": "d14-p93",
              "contextLabel": "Cue sheet · Row 19, Where",
              "text": "Cellar"
            },
            {
              "pinId": "d14-p94",
              "contextLabel": "Cue sheet · Row 19, When",
              "text": "28:00"
            },
            {
              "pinId": "d14-p95",
              "contextLabel": "Cue sheet · Row 19, What",
              "text": "LAMP: stairs to shop."
            },
            {
              "pinId": "d14-p96",
              "contextLabel": "Cue sheet · Row 19, Note",
              "text": "End of scene"
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d14-p97",
              "contextLabel": "Cue sheet · Row 20, Cue",
              "text": "Cue 118"
            },
            {
              "pinId": "d14-p98",
              "contextLabel": "Cue sheet · Row 20, Where",
              "text": "HOUSE"
            },
            {
              "pinId": "d14-p99",
              "contextLabel": "Cue sheet · Row 20, When",
              "text": "22:30"
            },
            {
              "pinId": "d14-p100",
              "contextLabel": "Cue sheet · Row 20, What",
              "text": "HOUSE OUT. ALARM: zone 4 awake. Foyer lamps up. Doors shut."
            },
            {
              "pinId": "d14-p101",
              "contextLabel": "Cue sheet · Row 20, Note",
              "text": "Follows cue 110 of the last party"
            }
          ]
        },
        {
          "rowId": "r-21",
          "cells": [
            {
              "pinId": "d14-p102",
              "contextLabel": "Cue sheet · Row 21, Cue",
              "text": "Cue 0T1"
            },
            {
              "pinId": "d14-p103",
              "contextLabel": "Cue sheet · Row 21, Where",
              "text": "TEST"
            },
            {
              "pinId": "d14-p104",
              "contextLabel": "Cue sheet · Row 21, When",
              "text": "By hand"
            },
            {
              "pinId": "d14-p105",
              "contextLabel": "Cue sheet · Row 21, What",
              "text": "TREACLE SPONGE: all sounds, one after another."
            },
            {
              "pinId": "d14-p106",
              "contextLabel": "Cue sheet · Row 21, Note",
              "text": "Not in show"
            }
          ]
        },
        {
          "rowId": "r-22",
          "cells": [
            {
              "pinId": "d14-p107",
              "contextLabel": "Cue sheet · Row 22, Cue",
              "text": "Cue 0T4"
            },
            {
              "pinId": "d14-p108",
              "contextLabel": "Cue sheet · Row 22, Where",
              "text": "TEST"
            },
            {
              "pinId": "d14-p109",
              "contextLabel": "Cue sheet · Row 22, When",
              "text": "By hand"
            },
            {
              "pinId": "d14-p110",
              "contextLabel": "Cue sheet · Row 22, What",
              "text": "SYLLABUB: D5 open, D5 shut."
            },
            {
              "pinId": "d14-p111",
              "contextLabel": "Cue sheet · Row 22, Note",
              "text": "Not in show"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "LIST-15",
      "title": "Booking List, September",
      "subtitle": "One booking from each of twelve parties",
      "categoryLabel": "BOOKING LIST",
      "date": "1 Oct 2028",
      "author": "Beckon guests page",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Booking list · Heading",
        "text": "Copied from the booking page at noon each day. B1: your first name. B2: how many of you. B3: is there anything that would make your visit special? B3 is printed for the box office and is not sent to the desk. The person who books is given seat 1. Payment: the bank’s page sends the word “paid” and nothing else."
      },
      "columns": [
        "Party",
        "B1",
        "B2",
        "B3",
        "Payment"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Booking list · Row 01, Party",
              "text": "Sat 2 Sep, 19:00"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Booking list · Row 01, B1",
              "text": "Maureen"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Booking list · Row 01, B2",
              "text": "2"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Booking list · Row 01, B3",
              "text": "My mum always wanted to come and I kept putting it off. She died at Easter."
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Booking list · Row 01, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p07",
              "contextLabel": "Booking list · Row 02, Party",
              "text": "Fri 8 Sep, 20:30"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Booking list · Row 02, B1",
              "text": "Kelly"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Booking list · Row 02, B2",
              "text": "8"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Booking list · Row 02, B3",
              "text": "Girls from work. One of us is not keen but she is being brave."
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Booking list · Row 02, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p12",
              "contextLabel": "Booking list · Row 03, Party",
              "text": "Sat 9 Sep, 17:30"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Booking list · Row 03, B1",
              "text": "Joanne"
            },
            {
              "pinId": "d15-p14",
              "contextLabel": "Booking list · Row 03, B2",
              "text": "3"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Booking list · Row 03, B3",
              "text": "My son is four and says that he is not frightened of anything."
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Booking list · Row 03, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p17",
              "contextLabel": "Booking list · Row 04, Party",
              "text": "Sun 10 Sep, 18:00"
            },
            {
              "pinId": "d15-p18",
              "contextLabel": "Booking list · Row 04, B1",
              "text": "Mirabel"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Booking list · Row 04, B2",
              "text": "2"
            },
            {
              "pinId": "d15-p20",
              "contextLabel": "Booking list · Row 04, B3",
              "text": "Two seats together please. It is my first evening out since my brother Clarence died in May. We had had words."
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Booking list · Row 04, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p22",
              "contextLabel": "Booking list · Row 05, Party",
              "text": "Thu 14 Sep, 18:00"
            },
            {
              "pinId": "d15-p23",
              "contextLabel": "Booking list · Row 05, B1",
              "text": "Edgar"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Booking list · Row 05, B2",
              "text": "1"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Booking list · Row 05, B3",
              "text": "(blank)"
            },
            {
              "pinId": "d15-p26",
              "contextLabel": "Booking list · Row 05, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p27",
              "contextLabel": "Booking list · Row 06, Party",
              "text": "Thu 14 Sep, 20:00"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Booking list · Row 06, B1",
              "text": "Graham"
            },
            {
              "pinId": "d15-p29",
              "contextLabel": "Booking list · Row 06, B2",
              "text": "3"
            },
            {
              "pinId": "d15-p30",
              "contextLabel": "Booking list · Row 06, B3",
              "text": "A treat for my wife’s sister. And for me, I suppose. We lost Jean in the spring."
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Booking list · Row 06, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p32",
              "contextLabel": "Booking list · Row 07, Party",
              "text": "Fri 15 Sep, 19:15"
            },
            {
              "pinId": "d15-p33",
              "contextLabel": "Booking list · Row 07, B1",
              "text": "Ted"
            },
            {
              "pinId": "d15-p34",
              "contextLabel": "Booking list · Row 07, B2",
              "text": "6"
            },
            {
              "pinId": "d15-p35",
              "contextLabel": "Booking list · Row 07, B3",
              "text": "Ted is 80 today and thinks that he has seen everything."
            },
            {
              "pinId": "d15-p36",
              "contextLabel": "Booking list · Row 07, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p37",
              "contextLabel": "Booking list · Row 08, Party",
              "text": "Sat 16 Sep, 21:00"
            },
            {
              "pinId": "d15-p38",
              "contextLabel": "Booking list · Row 08, B1",
              "text": "Priya"
            },
            {
              "pinId": "d15-p39",
              "contextLabel": "Booking list · Row 08, B2",
              "text": "4"
            },
            {
              "pinId": "d15-p40",
              "contextLabel": "Booking list · Row 08, B3",
              "text": "One of us must be on the 21:40 tram."
            },
            {
              "pinId": "d15-p41",
              "contextLabel": "Booking list · Row 08, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p42",
              "contextLabel": "Booking list · Row 09, Party",
              "text": "Fri 22 Sep, 18:45"
            },
            {
              "pinId": "d15-p43",
              "contextLabel": "Booking list · Row 09, B1",
              "text": "Alison"
            },
            {
              "pinId": "d15-p44",
              "contextLabel": "Booking list · Row 09, B2",
              "text": "1"
            },
            {
              "pinId": "d15-p45",
              "contextLabel": "Booking list · Row 09, B3",
              "text": "Just me. I miss my husband Martin. He proposed to me on this promenade."
            },
            {
              "pinId": "d15-p46",
              "contextLabel": "Booking list · Row 09, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p47",
              "contextLabel": "Booking list · Row 10, Party",
              "text": "Sat 23 Sep, 17:00"
            },
            {
              "pinId": "d15-p48",
              "contextLabel": "Booking list · Row 10, B1",
              "text": "Leanne"
            },
            {
              "pinId": "d15-p49",
              "contextLabel": "Booking list · Row 10, B2",
              "text": "3"
            },
            {
              "pinId": "d15-p50",
              "contextLabel": "Booking list · Row 10, B3",
              "text": "We may be late. Dad is parking."
            },
            {
              "pinId": "d15-p51",
              "contextLabel": "Booking list · Row 10, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d15-p52",
              "contextLabel": "Booking list · Row 11, Party",
              "text": "Sat 23 Sep, 19:30"
            },
            {
              "pinId": "d15-p53",
              "contextLabel": "Booking list · Row 11, B1",
              "text": "Steph"
            },
            {
              "pinId": "d15-p54",
              "contextLabel": "Booking list · Row 11, B2",
              "text": "8"
            },
            {
              "pinId": "d15-p55",
              "contextLabel": "Booking list · Row 11, B3",
              "text": "Hen party! Please frighten the bride."
            },
            {
              "pinId": "d15-p56",
              "contextLabel": "Booking list · Row 11, Payment",
              "text": "Paid"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d15-p57",
              "contextLabel": "Booking list · Row 12, Party",
              "text": "Sat 30 Sep, 22:00"
            },
            {
              "pinId": "d15-p58",
              "contextLabel": "Booking list · Row 12, B1",
              "text": "Terence"
            },
            {
              "pinId": "d15-p59",
              "contextLabel": "Booking list · Row 12, B2",
              "text": "4"
            },
            {
              "pinId": "d15-p60",
              "contextLabel": "Booking list · Row 12, B3",
              "text": "We lost our dog Biscuit on Tuesday. The children need a nice time."
            },
            {
              "pinId": "d15-p61",
              "contextLabel": "Booking list · Row 12, Payment",
              "text": "Paid"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "email",
      "code": "POST-16",
      "title": "Letters to the House",
      "subtitle": "From the box office drawer",
      "categoryLabel": "LETTERS",
      "date": "2 Oct 2028",
      "author": "Dulcie Fennibank",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Mirabel Quillfeather, Grimsell Sands",
          "to": "The owner",
          "sentAt": "12 September 2028",
          "subject": "Your medium",
          "headerPin": {
            "pinId": "d16-p01",
            "contextLabel": "Letters · Quillfeather, heading",
            "text": "From Mirabel Quillfeather, Grimsell Sands, 12 September 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Letters · Quillfeather, the seats",
              "text": "I came on Sunday at six with Basil Threadgold, who is a friend from bowls. I have known him for five weeks. There was a wicked draught on my chair in the seance, so we changed places."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Letters · Quillfeather, the words",
              "text": "Your wax woman turned her head to Mr Threadgold and said, “Good evening, Mirabel. You have been expected.” He was very polite about it. Then she asked whether anybody knew an M. I thought of my brother, but he was a Clarence. We buried him in May."
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Letters · Quillfeather, the question",
              "text": "I should like to know who told her my name. I do not believe in it. I laughed on the way home, and I had not done that since the spring. Would you please see to the draught."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "The Promenade Fund",
          "to": "Araminta Dapplemere",
          "sentAt": "18 September 2028",
          "subject": "Your application",
          "headerPin": {
            "pinId": "d16-p05",
            "contextLabel": "Letters · Fund, heading",
            "text": "From the Promenade Fund, Town Hall, 18 September 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p06",
              "contextLabel": "Letters · Fund, the terms",
              "text": "We can offer £12,000 towards modern show control. We must see a signed contract by 17:00 on Friday 13 October. The panel chairman asks me to add that he was sick in your Cellar in 1974 and has never forgotten it."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Alison",
          "to": "The box office",
          "sentAt": "26 September 2028",
          "subject": "A glove",
          "headerPin": {
            "pinId": "d16-p07",
            "contextLabel": "Letters · Alison, heading",
            "text": "From Alison, 26 September 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p08",
              "contextLabel": "Letters · Alison, the glove",
              "text": "I left a green glove with you on Friday 22 September. Please would you post it. I would rather not come in. I had plenty of time to take it off, standing at that little door, and I suppose that I did not think to put it on again."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Letters · Alison, the noise",
              "text": "I am sure that it is a very good show. The people on the other side seemed to be having a lovely time."
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Class 6",
          "to": "The Captain",
          "sentAt": "19 September 2028",
          "subject": "Thank you",
          "headerPin": {
            "pinId": "d16-p10",
            "contextLabel": "Letters · Class 6, heading",
            "text": "From Class 6, 19 September 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p11",
              "contextLabel": "Letters · Class 6, thanks",
              "text": "Thank you for having us. Please tell the Captain that he has a hole in his left boot. We are not being rude. We were at the front."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "notes",
      "code": "VIV-17",
      "title": "Vivienne’s Page",
      "subtitle": "From the prompt book of 1998, with a letter",
      "categoryLabel": "PROMPT BOOK",
      "date": "4 May 1998",
      "author": "Vivienne Lillistone",
      "meetingLocation": "Nursery, House of Shades",
      "attendeesPin": {
        "pinId": "d17-p01",
        "contextLabel": "Prompt book · Inside the cover",
        "text": "This book belongs to V. Lillistone. If found in the wings, leave it there. I have had one lung since 1971 and I know exactly what I can do with it. A tick means breathe. Do NOT breathe on “murder”."
      },
      "agendaItems": [
        {
          "heading": "Page 31, the speech at the cot",
          "entries": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Prompt book · Speech, line 1",
              "text": "There was a child here once, who would not sleep. ✓ (7 seconds)"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Prompt book · Speech, line 2",
              "text": "She said that somebody was standing in the wall, and her mother told her that it was only the sea. ✓ (11 seconds. All I have.)"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Prompt book · Speech, line 3",
              "text": "In the morning they called it murder, and they bricked up the door. ✓ (8 seconds)"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Prompt book · Speech, line 4",
              "text": "So close your eyes, my darlings, and if you hear her, go to sleep. (9 seconds)"
            }
          ]
        },
        {
          "heading": "In the margins",
          "entries": [
            {
              "pinId": "d17-p06",
              "contextLabel": "Prompt book · Margin, turning",
              "text": "The Lady never looks behind her. If they stare past you, let them. It means that they are seeing things, and you are doing it right."
            },
            {
              "pinId": "d17-p07",
              "contextLabel": "Prompt book · Margin, Araminta",
              "text": "A. says take it faster. A. has two lungs and no poetry."
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Prompt book · Margin, the horse",
              "text": "Touch the rocking horse on the way in. It steadies you. It steadied me."
            }
          ]
        },
        {
          "heading": "Letter pinned to the page, 4 May 1998",
          "entries": [
            {
              "pinId": "d17-p09",
              "contextLabel": "Prompt book · Letter, the tape",
              "text": "Dear Araminta, You have your tape. Three minutes and forty seconds, and I had to lie down after. You may play it in this house for as long as the house stands."
            },
            {
              "pinId": "d17-p10",
              "contextLabel": "Prompt book · Letter, the terms",
              "text": "As it is, mind. In this house and in no other. I will not advertise and I will not be improved. If you want something new said, get somebody who is alive."
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Prompt book · Letter, Edgar",
              "text": "When I am gone, ask Edgar. He says yes to everything, so ask him twice. V."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d17-p12",
          "contextLabel": "Prompt book · Written later",
          "text": "Shabnam, if you are reading this and I am dead: more shoulders, less face. (June 2018)"
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "register",
      "code": "CHNG-18",
      "title": "Change List for Beckon",
      "subtitle": "What was asked for in 2028, and what became of it",
      "categoryLabel": "CHANGE LIST",
      "date": "6 Oct 2028",
      "author": "Milena Tovey",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Change list · Heading",
        "text": "All dates are 2028. I write everything down in the order in which it comes. The mark is put on by the desk."
      },
      "columns": [
        "No.",
        "Raised",
        "By",
        "Change",
        "Mark",
        "Closed",
        "Answer"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Change list · Row 01, No.",
              "text": "No. 12"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Change list · Row 01, Raised",
              "text": "11 January"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Change list · Row 01, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Change list · Row 01, Change",
              "text": "Name the doors D1 to D6 on the page"
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "Change list · Row 01, Mark",
              "text": "–"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Change list · Row 01, Closed",
              "text": "13 January"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Change list · Row 01, Answer",
              "text": "Done."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p09",
              "contextLabel": "Change list · Row 02, No.",
              "text": "No. 15"
            },
            {
              "pinId": "d18-p10",
              "contextLabel": "Change list · Row 02, Raised",
              "text": "28 January"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Change list · Row 02, By",
              "text": "P. Dunnock"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Change list · Row 02, Change",
              "text": "New end for the Hall: the Captain counts one too many"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Change list · Row 02, Mark",
              "text": "G"
            },
            {
              "pinId": "d18-p14",
              "contextLabel": "Change list · Row 02, Closed",
              "text": "14 March"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Change list · Row 02, Answer",
              "text": "Carried. We shivered."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p16",
              "contextLabel": "Change list · Row 03, No.",
              "text": "No. 19"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Change list · Row 03, Raised",
              "text": "21 February"
            },
            {
              "pinId": "d18-p18",
              "contextLabel": "Change list · Row 03, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Change list · Row 03, Change",
              "text": "Hall down from five minutes to four"
            },
            {
              "pinId": "d18-p20",
              "contextLabel": "Change list · Row 03, Mark",
              "text": "G"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Change list · Row 03, Closed",
              "text": "14 March"
            },
            {
              "pinId": "d18-p22",
              "contextLabel": "Change list · Row 03, Answer",
              "text": "Carried."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p23",
              "contextLabel": "Change list · Row 04, No.",
              "text": "No. 22"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Change list · Row 04, Raised",
              "text": "3 April"
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Change list · Row 04, By",
              "text": "Workshop"
            },
            {
              "pinId": "d18-p26",
              "contextLabel": "Change list · Row 04, Change",
              "text": "New fan for the sound rack"
            },
            {
              "pinId": "d18-p27",
              "contextLabel": "Change list · Row 04, Mark",
              "text": "–"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Change list · Row 04, Closed",
              "text": "6 April"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Change list · Row 04, Answer",
              "text": "Done."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p30",
              "contextLabel": "Change list · Row 05, No.",
              "text": "No. 26"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Change list · Row 05, Raised",
              "text": "8 May"
            },
            {
              "pinId": "d18-p32",
              "contextLabel": "Change list · Row 05, By",
              "text": "P. Dunnock"
            },
            {
              "pinId": "d18-p33",
              "contextLabel": "Change list · Row 05, Change",
              "text": "Let somebody mention the shop. Not the Grey Lady"
            },
            {
              "pinId": "d18-p34",
              "contextLabel": "Change list · Row 05, Mark",
              "text": "G"
            },
            {
              "pinId": "d18-p35",
              "contextLabel": "Change list · Row 05, Closed",
              "text": "13 June"
            },
            {
              "pinId": "d18-p36",
              "contextLabel": "Change list · Row 05, Answer",
              "text": "Carried. Charming."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p37",
              "contextLabel": "Change list · Row 06, No.",
              "text": "No. 27"
            },
            {
              "pinId": "d18-p38",
              "contextLabel": "Change list · Row 06, Raised",
              "text": "9 May"
            },
            {
              "pinId": "d18-p39",
              "contextLabel": "Change list · Row 06, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p40",
              "contextLabel": "Change list · Row 06, Change",
              "text": "Second thunderclap in the Nursery"
            },
            {
              "pinId": "d18-p41",
              "contextLabel": "Change list · Row 06, Mark",
              "text": "G"
            },
            {
              "pinId": "d18-p42",
              "contextLabel": "Change list · Row 06, Closed",
              "text": "13 June"
            },
            {
              "pinId": "d18-p43",
              "contextLabel": "Change list · Row 06, Answer",
              "text": "Not carried. One is loneliness. Two is weather."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d18-p44",
              "contextLabel": "Change list · Row 07, No.",
              "text": "No. 29"
            },
            {
              "pinId": "d18-p45",
              "contextLabel": "Change list · Row 07, Raised",
              "text": "5 June"
            },
            {
              "pinId": "d18-p46",
              "contextLabel": "Change list · Row 07, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p47",
              "contextLabel": "Change list · Row 07, Change",
              "text": "Rota page: show rest in green"
            },
            {
              "pinId": "d18-p48",
              "contextLabel": "Change list · Row 07, Mark",
              "text": "–"
            },
            {
              "pinId": "d18-p49",
              "contextLabel": "Change list · Row 07, Closed",
              "text": "7 June"
            },
            {
              "pinId": "d18-p50",
              "contextLabel": "Change list · Row 07, Answer",
              "text": "Done."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d18-p51",
              "contextLabel": "Change list · Row 08, No.",
              "text": "No. 31"
            },
            {
              "pinId": "d18-p52",
              "contextLabel": "Change list · Row 08, Raised",
              "text": "19 June"
            },
            {
              "pinId": "d18-p53",
              "contextLabel": "Change list · Row 08, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p54",
              "contextLabel": "Change list · Row 08, Change",
              "text": "Leave button: open D6 at once"
            },
            {
              "pinId": "d18-p55",
              "contextLabel": "Change list · Row 08, Mark",
              "text": "G"
            },
            {
              "pinId": "d18-p56",
              "contextLabel": "Change list · Row 08, Closed",
              "text": "12 September"
            },
            {
              "pinId": "d18-p57",
              "contextLabel": "Change list · Row 08, Answer",
              "text": "Not carried, five to none. The guest should stay in the story. This is not to be put to us again."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d18-p58",
              "contextLabel": "Change list · Row 09, No.",
              "text": "No. 34"
            },
            {
              "pinId": "d18-p59",
              "contextLabel": "Change list · Row 09, Raised",
              "text": "10 July"
            },
            {
              "pinId": "d18-p60",
              "contextLabel": "Change list · Row 09, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p61",
              "contextLabel": "Change list · Row 09, Change",
              "text": "Booking box B3: allow 200 letters"
            },
            {
              "pinId": "d18-p62",
              "contextLabel": "Change list · Row 09, Mark",
              "text": "–"
            },
            {
              "pinId": "d18-p63",
              "contextLabel": "Change list · Row 09, Closed",
              "text": "11 July"
            },
            {
              "pinId": "d18-p64",
              "contextLabel": "Change list · Row 09, Answer",
              "text": "Done."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d18-p65",
              "contextLabel": "Change list · Row 10, No.",
              "text": "No. 38"
            },
            {
              "pinId": "d18-p66",
              "contextLabel": "Change list · Row 10, Raised",
              "text": "21 August"
            },
            {
              "pinId": "d18-p67",
              "contextLabel": "Change list · Row 10, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p68",
              "contextLabel": "Change list · Row 10, Change",
              "text": "Passage lamps up on a leave press. Somebody will trip"
            },
            {
              "pinId": "d18-p69",
              "contextLabel": "Change list · Row 10, Mark",
              "text": "–"
            },
            {
              "pinId": "d18-p70",
              "contextLabel": "Change list · Row 10, Closed",
              "text": "23 August"
            },
            {
              "pinId": "d18-p71",
              "contextLabel": "Change list · Row 10, Answer",
              "text": "Done. M. T."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d18-p72",
              "contextLabel": "Change list · Row 11, No.",
              "text": "No. 41"
            },
            {
              "pinId": "d18-p73",
              "contextLabel": "Change list · Row 11, Raised",
              "text": "7 September"
            },
            {
              "pinId": "d18-p74",
              "contextLabel": "Change list · Row 11, By",
              "text": "P. Dunnock"
            },
            {
              "pinId": "d18-p75",
              "contextLabel": "Change list · Row 11, Change",
              "text": "Leave button: a kinder green"
            },
            {
              "pinId": "d18-p76",
              "contextLabel": "Change list · Row 11, Mark",
              "text": "–"
            },
            {
              "pinId": "d18-p77",
              "contextLabel": "Change list · Row 11, Closed",
              "text": "11 September"
            },
            {
              "pinId": "d18-p78",
              "contextLabel": "Change list · Row 11, Answer",
              "text": "Done."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d18-p79",
              "contextLabel": "Change list · Row 12, No.",
              "text": "No. 43"
            },
            {
              "pinId": "d18-p80",
              "contextLabel": "Change list · Row 12, Raised",
              "text": "18 September"
            },
            {
              "pinId": "d18-p81",
              "contextLabel": "Change list · Row 12, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p82",
              "contextLabel": "Change list · Row 12, Change",
              "text": "SYLLABUB: try D5 from Hull"
            },
            {
              "pinId": "d18-p83",
              "contextLabel": "Change list · Row 12, Mark",
              "text": "–"
            },
            {
              "pinId": "d18-p84",
              "contextLabel": "Change list · Row 12, Closed",
              "text": "18 September"
            },
            {
              "pinId": "d18-p85",
              "contextLabel": "Change list · Row 12, Answer",
              "text": "Done at 04:10. House empty, B. A.-P. gave leave."
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d18-p86",
              "contextLabel": "Change list · Row 13, No.",
              "text": "No. 44"
            },
            {
              "pinId": "d18-p87",
              "contextLabel": "Change list · Row 13, Raised",
              "text": "25 September"
            },
            {
              "pinId": "d18-p88",
              "contextLabel": "Change list · Row 13, By",
              "text": "M. Tovey"
            },
            {
              "pinId": "d18-p89",
              "contextLabel": "Change list · Row 13, Change",
              "text": "Leave button: open D6 at once (31 again)"
            },
            {
              "pinId": "d18-p90",
              "contextLabel": "Change list · Row 13, Mark",
              "text": "G"
            },
            {
              "pinId": "d18-p91",
              "contextLabel": "Change list · Row 13, Closed",
              "text": "2 October"
            },
            {
              "pinId": "d18-p92",
              "contextLabel": "Change list · Row 13, Answer",
              "text": "Sent back without a vote. The answer to 31 is final. L. Eeckhaerdt, for the board."
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d18-p93",
              "contextLabel": "Change list · Row 14, No.",
              "text": "No. 45"
            },
            {
              "pinId": "d18-p94",
              "contextLabel": "Change list · Row 14, Raised",
              "text": "2 October"
            },
            {
              "pinId": "d18-p95",
              "contextLabel": "Change list · Row 14, By",
              "text": "P. Dunnock"
            },
            {
              "pinId": "d18-p96",
              "contextLabel": "Change list · Row 14, Change",
              "text": "More bats for Halloween"
            },
            {
              "pinId": "d18-p97",
              "contextLabel": "Change list · Row 14, Mark",
              "text": "G"
            },
            {
              "pinId": "d18-p98",
              "contextLabel": "Change list · Row 14, Closed",
              "text": "–"
            },
            {
              "pinId": "d18-p99",
              "contextLabel": "Change list · Row 14, Answer",
              "text": "Waiting."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "register",
      "code": "COMP-19",
      "title": "Company Extract: Murmurstage Ltd",
      "subtitle": "From the public register of companies",
      "categoryLabel": "COMPANY EXTRACT",
      "date": "5 Oct 2028",
      "author": "Public register",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "Company extract · Heading",
        "text": "Murmurstage Ltd. Registered office: Herring Stairs, Hull. Active."
      },
      "columns": [
        "Filed",
        "What",
        "In short"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Company extract · Row 01, Filed",
              "text": "14 June 2012"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Company extract · Row 01, What",
              "text": "Formed"
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Company extract · Row 01, In short",
              "text": "One share. Director: P. Dunnock."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Company extract · Row 02, Filed",
              "text": "30 September 2025"
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Company extract · Row 02, What",
              "text": "Accounts"
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Company extract · Row 02, In short",
              "text": "Loss of £41,200. The auditor doubts that the company can go on without new money."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p08",
              "contextLabel": "Company extract · Row 03, Filed",
              "text": "17 March 2027"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Company extract · Row 03, What",
              "text": "Change of owner"
            },
            {
              "pinId": "d19-p10",
              "contextLabel": "Company extract · Row 03, In short",
              "text": "Schemerhuys NV, Ghent, Belgium, holds all of the shares."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p11",
              "contextLabel": "Company extract · Row 04, Filed",
              "text": "18 March 2027"
            },
            {
              "pinId": "d19-p12",
              "contextLabel": "Company extract · Row 04, What",
              "text": "New articles"
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Company extract · Row 04, In short",
              "text": "Article 9 lists the matters on which the owner’s creative board votes. The first is “the experience of the guest”. No director may agree to anything on the list without the board, and a contract that says otherwise does not bind the company."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Company extract · Row 05, Filed",
              "text": "19 March 2027"
            },
            {
              "pinId": "d19-p15",
              "contextLabel": "Company extract · Row 05, What",
              "text": "Loan paid off"
            },
            {
              "pinId": "d19-p16",
              "contextLabel": "Company extract · Row 05, In short",
              "text": "The bank’s charge over the workshop is lifted."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d19-p17",
              "contextLabel": "Company extract · Row 06, Filed",
              "text": "29 September 2027"
            },
            {
              "pinId": "d19-p18",
              "contextLabel": "Company extract · Row 06, What",
              "text": "Accounts"
            },
            {
              "pinId": "d19-p19",
              "contextLabel": "Company extract · Row 06, In short",
              "text": "Profit of £6,900. Schemerhuys NV promises support until the end of 2029."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d19-p20",
              "contextLabel": "Company extract · Row 07, Filed",
              "text": "17 March 2028"
            },
            {
              "pinId": "d19-p21",
              "contextLabel": "Company extract · Row 07, What",
              "text": "Yearly statement"
            },
            {
              "pinId": "d19-p22",
              "contextLabel": "Company extract · Row 07, In short",
              "text": "No changes."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "log",
      "code": "EVT-20",
      "title": "Event Log, Sunday 17 September",
      "subtitle": "From the last hour of the show to the next morning",
      "categoryLabel": "EVENT LOG",
      "date": "18 Sep 2028",
      "author": "Beckon desk",
      "systemName": "Beckon desk, 10.40.0.10",
      "queryWindowPin": {
        "pinId": "d20-p01",
        "contextLabel": "Event log · Range",
        "text": "Sunday 17 September 21:30 to Monday 18 September 08:05, 2028. DONE means that the thing itself changed. SENT means that the desk has spoken and nothing has been seen to change."
      },
      "entries": [
        {
          "pinId": "d20-p02",
          "contextLabel": "Event log · Line 01",
          "timestamp": "17 Sep 21:31:30",
          "actor": "Doors page",
          "sourceIp": "10.40.0.10",
          "action": "Open",
          "target": "D4",
          "outcome": "DONE",
          "detail": "Party of 21:15 into the Seance. Contact says open, then shut."
        },
        {
          "pinId": "d20-p03",
          "contextLabel": "Event log · Line 02",
          "timestamp": "17 Sep 21:34:00",
          "actor": "Doors page",
          "sourceIp": "10.40.0.10",
          "action": "Open",
          "target": "D2",
          "outcome": "DONE",
          "detail": "Party of 21:30 into the Parlour. Contact says open, then shut."
        },
        {
          "pinId": "d20-p04",
          "contextLabel": "Event log · Line 03",
          "timestamp": "17 Sep 21:39:05",
          "actor": "Lamps page",
          "sourceIp": "10.40.0.10",
          "action": "Seance to blue",
          "target": "Lamps 13 to 17",
          "outcome": "DONE",
          "detail": "Fade over five seconds."
        },
        {
          "pinId": "d20-p05",
          "contextLabel": "Event log · Line 04",
          "timestamp": "17 Sep 21:39:08",
          "actor": "Fog page",
          "sourceIp": "10.40.0.10",
          "action": "On",
          "target": "Fog machine",
          "outcome": "DONE",
          "detail": "By hand from the desk, seven seconds early. Off due at 21:39:28."
        },
        {
          "pinId": "d20-p06",
          "contextLabel": "Event log · Line 05",
          "timestamp": "17 Sep 21:39:12",
          "actor": "Lamps page",
          "sourceIp": "10.40.0.10",
          "action": "Seance to amber",
          "target": "Lamps 13 to 17",
          "outcome": "SENT",
          "detail": "No change seen on the light meter. Sent again, 40 a second."
        },
        {
          "pinId": "d20-p07",
          "contextLabel": "Event log · Line 06",
          "timestamp": "17 Sep 21:39:28",
          "actor": "Fog page",
          "sourceIp": "10.40.0.10",
          "action": "Off",
          "target": "Fog machine",
          "outcome": "SENT",
          "detail": "Machine still drawing current."
        },
        {
          "pinId": "d20-p08",
          "contextLabel": "Event log · Line 07",
          "timestamp": "17 Sep 21:39:30",
          "actor": "Doors page",
          "sourceIp": "10.40.0.10",
          "action": "Open",
          "target": "D5",
          "outcome": "DONE",
          "detail": "Party of 21:15 into the Cellar. Contact says open, then shut."
        },
        {
          "pinId": "d20-p09",
          "contextLabel": "Event log · Line 08",
          "timestamp": "17 Sep 21:39:31",
          "actor": "Sound page",
          "sourceIp": "10.40.0.10",
          "action": "Voice",
          "target": "Speakers",
          "outcome": "DONE",
          "detail": "ORSOLYA: “You may go.” Played."
        },
        {
          "pinId": "d20-p10",
          "contextLabel": "Event log · Line 09",
          "timestamp": "17 Sep 21:40:00",
          "actor": "Desk",
          "sourceIp": "10.40.0.10",
          "action": "Read mains",
          "target": "Meter",
          "outcome": "231 V",
          "detail": "Steady all evening."
        },
        {
          "pinId": "d20-p11",
          "contextLabel": "Event log · Line 10",
          "timestamp": "17 Sep 21:41:00",
          "actor": "Doors page",
          "sourceIp": "10.40.0.10",
          "action": "Open",
          "target": "D3",
          "outcome": "DONE",
          "detail": "Party of 21:30 into the Nursery. Contact says open, then shut."
        },
        {
          "pinId": "d20-p12",
          "contextLabel": "Event log · Line 11",
          "timestamp": "17 Sep 21:41:50",
          "actor": "Door contact",
          "sourceIp": "10.40.0.10",
          "action": "Says open",
          "target": "D5",
          "outcome": "NOTED",
          "detail": "Not sent by the desk."
        },
        {
          "pinId": "d20-p13",
          "contextLabel": "Event log · Line 12",
          "timestamp": "17 Sep 21:42:40",
          "actor": "Door contact",
          "sourceIp": "10.40.0.10",
          "action": "Says open",
          "target": "D3",
          "outcome": "NOTED",
          "detail": "Not sent by the desk."
        },
        {
          "pinId": "d20-p14",
          "contextLabel": "Event log · Line 13",
          "timestamp": "17 Sep 21:44:20",
          "actor": "Stage manager",
          "sourceIp": "10.40.0.10",
          "action": "Stop",
          "target": "Show",
          "outcome": "STOPPED",
          "detail": "By hand. Cues after this point not played."
        },
        {
          "pinId": "d20-p15",
          "contextLabel": "Event log · Line 14",
          "timestamp": "17 Sep 22:05:10",
          "actor": "Lamps page",
          "sourceIp": "10.40.0.10",
          "action": "Seance to amber",
          "target": "Lamps 13 to 17",
          "outcome": "DONE",
          "detail": "Fog answers again in the same second."
        },
        {
          "pinId": "d20-p16",
          "contextLabel": "Event log · Line 15",
          "timestamp": "17 Sep 22:48:00",
          "actor": "Wall switch",
          "sourceIp": "10.40.0.10",
          "action": "On",
          "target": "Lamp 1",
          "outcome": "NOTED",
          "detail": "Full. All other lamps off. Front door shut 22:49."
        },
        {
          "pinId": "d20-p17",
          "contextLabel": "Event log · Line 16",
          "timestamp": "18 Sep 04:10:00",
          "actor": "Hull, 198.51.100.40",
          "sourceIp": "198.51.100.40",
          "action": "SYLLABUB",
          "target": "D5",
          "outcome": "DONE",
          "detail": "Open, shut. Signed in 04:06, signed out 04:12."
        },
        {
          "pinId": "d20-p18",
          "contextLabel": "Event log · Line 17",
          "timestamp": "18 Sep 08:01:00",
          "actor": "Wall switch",
          "sourceIp": "10.40.0.10",
          "action": "Off",
          "target": "Lamp 1",
          "outcome": "NOTED",
          "detail": "Back door opened 07:58."
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "register",
      "code": "SND-21",
      "title": "Murmurstage Sound Catalogue",
      "subtitle": "Autumn 2028, for the trade",
      "categoryLabel": "CATALOGUE",
      "date": "1 Sep 2028",
      "author": "Tobit Flaxbourne",
      "headerNotePin": {
        "pinId": "d21-p01",
        "contextLabel": "Sound catalogue · Heading",
        "text": "Hear anything before you buy it. Ring me and I will play it down the telephone. I do the seagulls myself."
      },
      "columns": [
        "Item",
        "What it is",
        "Made from",
        "Houses that use it",
        "Price a year"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Sound catalogue · Row 01, Item",
              "text": "W-03 Rain on a skylight"
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Sound catalogue · Row 01, What it is",
              "text": "40 minutes, no join that you can hear"
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Sound catalogue · Row 01, Made from",
              "text": "My own skylight"
            },
            {
              "pinId": "d21-p05",
              "contextLabel": "Sound catalogue · Row 01, Houses that use it",
              "text": "31"
            },
            {
              "pinId": "d21-p06",
              "contextLabel": "Sound catalogue · Row 01, Price a year",
              "text": "£20"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d21-p07",
              "contextLabel": "Sound catalogue · Row 02, Item",
              "text": "W-09 The sea, disappointed"
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "Sound catalogue · Row 02, What it is",
              "text": "22 minutes"
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "Sound catalogue · Row 02, Made from",
              "text": "Withernsea, a Tuesday"
            },
            {
              "pinId": "d21-p10",
              "contextLabel": "Sound catalogue · Row 02, Houses that use it",
              "text": "14"
            },
            {
              "pinId": "d21-p11",
              "contextLabel": "Sound catalogue · Row 02, Price a year",
              "text": "£20"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d21-p12",
              "contextLabel": "Sound catalogue · Row 03, Item",
              "text": "A-02 Large dog, two rooms away"
            },
            {
              "pinId": "d21-p13",
              "contextLabel": "Sound catalogue · Row 03, What it is",
              "text": "3 minutes"
            },
            {
              "pinId": "d21-p14",
              "contextLabel": "Sound catalogue · Row 03, Made from",
              "text": "A large dog"
            },
            {
              "pinId": "d21-p15",
              "contextLabel": "Sound catalogue · Row 03, Houses that use it",
              "text": "19"
            },
            {
              "pinId": "d21-p16",
              "contextLabel": "Sound catalogue · Row 03, Price a year",
              "text": "£15"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d21-p17",
              "contextLabel": "Sound catalogue · Row 04, Item",
              "text": "D-11 Door that should have been oiled"
            },
            {
              "pinId": "d21-p18",
              "contextLabel": "Sound catalogue · Row 04, What it is",
              "text": "6 seconds"
            },
            {
              "pinId": "d21-p19",
              "contextLabel": "Sound catalogue · Row 04, Made from",
              "text": "My sister’s house"
            },
            {
              "pinId": "d21-p20",
              "contextLabel": "Sound catalogue · Row 04, Houses that use it",
              "text": "44"
            },
            {
              "pinId": "d21-p21",
              "contextLabel": "Sound catalogue · Row 04, Price a year",
              "text": "£10"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d21-p22",
              "contextLabel": "Sound catalogue · Row 05, Item",
              "text": "V-04 Child laughing"
            },
            {
              "pinId": "d21-p23",
              "contextLabel": "Sound catalogue · Row 05, What it is",
              "text": "9 seconds"
            },
            {
              "pinId": "d21-p24",
              "contextLabel": "Sound catalogue · Row 05, Made from",
              "text": "My niece, now an accountant"
            },
            {
              "pinId": "d21-p25",
              "contextLabel": "Sound catalogue · Row 05, Houses that use it",
              "text": "2. I advise against it"
            },
            {
              "pinId": "d21-p26",
              "contextLabel": "Sound catalogue · Row 05, Price a year",
              "text": "£15"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d21-p27",
              "contextLabel": "Sound catalogue · Row 06, Item",
              "text": "V-07 Lady in grey, English"
            },
            {
              "pinId": "d21-p28",
              "contextLabel": "Sound catalogue · Row 06, What it is",
              "text": "New lines on request, two weeks. She likes to rehearse"
            },
            {
              "pinId": "d21-p29",
              "contextLabel": "Sound catalogue · Row 06, Made from",
              "text": "My aunt Winifred, who is paid each time"
            },
            {
              "pinId": "d21-p30",
              "contextLabel": "Sound catalogue · Row 06, Houses that use it",
              "text": "3: Fallowfen Mill, Eelpit Priory, Ebbsworth Gaol"
            },
            {
              "pinId": "d21-p31",
              "contextLabel": "Sound catalogue · Row 06, Price a year",
              "text": "£180"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d21-p32",
              "contextLabel": "Sound catalogue · Row 07, Item",
              "text": "V-08 Medium, Hungarian, cross"
            },
            {
              "pinId": "d21-p33",
              "contextLabel": "Sound catalogue · Row 07, What it is",
              "text": "Set lines, with gaps for names"
            },
            {
              "pinId": "d21-p34",
              "contextLabel": "Sound catalogue · Row 07, Made from",
              "text": "Mrs Flaxbourne, two afternoons"
            },
            {
              "pinId": "d21-p35",
              "contextLabel": "Sound catalogue · Row 07, Houses that use it",
              "text": "1"
            },
            {
              "pinId": "d21-p36",
              "contextLabel": "Sound catalogue · Row 07, Price a year",
              "text": "£90"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d21-p37",
              "contextLabel": "Sound catalogue · Row 08, Item",
              "text": "V-12 Drowned man, bubbles"
            },
            {
              "pinId": "d21-p38",
              "contextLabel": "Sound catalogue · Row 08, What it is",
              "text": "40 seconds"
            },
            {
              "pinId": "d21-p39",
              "contextLabel": "Sound catalogue · Row 08, Made from",
              "text": "Me, in the bath"
            },
            {
              "pinId": "d21-p40",
              "contextLabel": "Sound catalogue · Row 08, Houses that use it",
              "text": "6"
            },
            {
              "pinId": "d21-p41",
              "contextLabel": "Sound catalogue · Row 08, Price a year",
              "text": "£15"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "register",
      "code": "NEWS-22",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Murmurstage”, “Murmur Staging” and “Beckon”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "9 Oct 2028",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d22-p01",
        "contextLabel": "News · Heading",
        "text": "Every result, newest first."
      },
      "columns": [
        "Headline",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d22-p02",
              "contextLabel": "News · Row 01, Headline",
              "text": "The third ghost of Grimsell Sands"
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "News · Row 01, Extract",
              "text": "Who is the weeping figure in the wall at Dapplemere’s? The owner says that she does not know. The makers of the new show system, Murmurstage of Hull, say the same. Our reporter went twice and saw only two."
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "News · Row 01, Source",
              "text": "The Grimsell Packet"
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "News · Row 01, Published",
              "text": "29 Sep 2028"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p06",
              "contextLabel": "News · Row 02, Headline",
              "text": "Stand builder fined after collapse"
            },
            {
              "pinId": "d22-p07",
              "contextLabel": "News · Row 02, Extract",
              "text": "Murmur Staging Ltd, of Stockport, must pay £24,000. An exhibition stand came down on a display of patio doors. Nobody was hurt."
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "News · Row 02, Source",
              "text": "The Stockport Bugle"
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "News · Row 02, Published",
              "text": "14 Sep 2028"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p10",
              "contextLabel": "News · Row 03, Headline",
              "text": "Autumn meetings"
            },
            {
              "pinId": "d22-p11",
              "contextLabel": "News · Row 03, Extract",
              "text": "Schemerhuys NV: creative board 12 September and 12 December, Ghent, 10:00."
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "News · Row 03, Source",
              "text": "Vlaamse Vermaakskalender"
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "News · Row 03, Published",
              "text": "1 Sep 2028"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p14",
              "contextLabel": "News · Row 04, Headline",
              "text": "Beckon goes to the seaside"
            },
            {
              "pinId": "d22-p15",
              "contextLabel": "News · Row 04, Extract",
              "text": "“A house that looks after its guests by itself,” says Perrin Dunnock of Murmurstage. The trial at Dapplemere’s House of Shades starts on Friday."
            },
            {
              "pinId": "d22-p16",
              "contextLabel": "News · Row 04, Source",
              "text": "Haunt Trade Monthly"
            },
            {
              "pinId": "d22-p17",
              "contextLabel": "News · Row 04, Published",
              "text": "30 Aug 2028"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p18",
              "contextLabel": "News · Row 05, Headline",
              "text": "News release: Beckon at Dapplemere’s"
            },
            {
              "pinId": "d22-p19",
              "contextLabel": "News · Row 05, Extract",
              "text": "“A house that looks after its guests by itself,” says Perrin Dunnock of Murmurstage. The trial at Dapplemere’s House of Shades starts on Friday. Issued by Murmurstage Ltd."
            },
            {
              "pinId": "d22-p20",
              "contextLabel": "News · Row 05, Source",
              "text": "Coastal Newswire"
            },
            {
              "pinId": "d22-p21",
              "contextLabel": "News · Row 05, Published",
              "text": "29 Aug 2028"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d22-p22",
              "contextLabel": "News · Row 06, Headline",
              "text": "What’s on in the marshes"
            },
            {
              "pinId": "d22-p23",
              "contextLabel": "News · Row 06, Extract",
              "text": "Fallowfen Mill, Kent. Lantern tours at eight. With a talking lady in grey, who will greet your party by its own name. System by Murmurstage."
            },
            {
              "pinId": "d22-p24",
              "contextLabel": "News · Row 06, Source",
              "text": "The Marsh Visitor"
            },
            {
              "pinId": "d22-p25",
              "contextLabel": "News · Row 06, Published",
              "text": "12 Jul 2028"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d22-p26",
              "contextLabel": "News · Row 07, Headline",
              "text": "Railings"
            },
            {
              "pinId": "d22-p27",
              "contextLabel": "News · Row 07, Extract",
              "text": "The promenade railings at Grimsell Sands will be painted in October. Beckon Street is closed on the 11th and 12th."
            },
            {
              "pinId": "d22-p28",
              "contextLabel": "News · Row 07, Source",
              "text": "Grimsell Sands Town Hall"
            },
            {
              "pinId": "d22-p29",
              "contextLabel": "News · Row 07, Published",
              "text": "3 Jul 2028"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "LEDG-23",
      "title": "The House Ledger",
      "subtitle": "What we own and what we pay, September pages",
      "categoryLabel": "LEDGER",
      "date": "30 Sep 2028",
      "author": "Araminta Dapplemere",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "House ledger · Heading",
        "text": "In my own hand since 1989. Things on the left-hand pages, money on the right."
      },
      "columns": [
        "Entry",
        "What",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "contextLabel": "House ledger · Row 01, Entry",
              "text": "Medium, wax"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "House ledger · Row 01, What",
              "text": "Madame Orsolya, 1931. One eye replaced"
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "House ledger · Row 01, Remark",
              "text": "Grandfather won her at cards. The new voice went in this August."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p05",
              "contextLabel": "House ledger · Row 02, Entry",
              "text": "Eye, glass"
            },
            {
              "pinId": "d23-p06",
              "contextLabel": "House ledger · Row 02, What",
              "text": "Spare, one"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "House ledger · Row 02, Remark",
              "text": "Green. We need brown."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p08",
              "contextLabel": "House ledger · Row 03, Entry",
              "text": "Back wall of the Parlour"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "House ledger · Row 03, What",
              "text": "Gauze, painted as brick, 1963"
            },
            {
              "pinId": "d23-p10",
              "contextLabel": "House ledger · Row 03, Remark",
              "text": "As good as a wall while the light is in front of it. Never put a lamp behind it, or they will see the mop bucket."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p11",
              "contextLabel": "House ledger · Row 04, Entry",
              "text": "Coffin"
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "House ledger · Row 04, What",
              "text": "Oak, glass lid, on wheels"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "House ledger · Row 04, Remark",
              "text": "So that the queue has something to look at. Complaints fell by half."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "House ledger · Row 05, Entry",
              "text": "Servants’ bells"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "House ledger · Row 05, What",
              "text": "Three, on a black board"
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "House ledger · Row 05, Remark",
              "text": "CAPTAIN. LADY. The third has a blank label. It has not rung since August."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p17",
              "contextLabel": "House ledger · Row 06, Entry",
              "text": "Hat, silk"
            },
            {
              "pinId": "d23-p18",
              "contextLabel": "House ledger · Row 06, What",
              "text": "Mine"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "House ledger · Row 06, Remark",
              "text": "Not to be lent."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d23-p20",
              "contextLabel": "House ledger · Row 07, Entry",
              "text": "Kettle, green"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "House ledger · Row 07, What",
              "text": "V. L.’s. In the box marked PROPS"
            },
            {
              "pinId": "d23-p22",
              "contextLabel": "House ledger · Row 07, Remark",
              "text": "Leave it where it is, Leopold."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d23-p23",
              "contextLabel": "House ledger · Row 08, Entry",
              "text": "Shop counter"
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "House ledger · Row 08, What",
              "text": "Bought second-hand. Shop opened at Easter 2021"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "House ledger · Row 08, Remark",
              "text": "Fudge has paid for two windows."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d23-p26",
              "contextLabel": "House ledger · Row 09, Entry",
              "text": "Tape, one reel"
            },
            {
              "pinId": "d23-p27",
              "contextLabel": "House ledger · Row 09, What",
              "text": "Grey Lady, nursery, 4 May 1998. The only one"
            },
            {
              "pinId": "d23-p28",
              "contextLabel": "House ledger · Row 09, Remark",
              "text": "Lent to Mr Dunnock in November 2027. Came back in tissue paper. He had asked Edgar twice."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d23-p29",
              "contextLabel": "House ledger · Row 10, Entry",
              "text": "Friday 1 September"
            },
            {
              "pinId": "d23-p30",
              "contextLabel": "House ledger · Row 10, What",
              "text": "Ghost walks. £1,180"
            },
            {
              "pinId": "d23-p31",
              "contextLabel": "House ledger · Row 10, Remark",
              "text": "Cash from the shop safe."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d23-p32",
              "contextLabel": "House ledger · Row 11, Entry",
              "text": "Friday 8 September"
            },
            {
              "pinId": "d23-p33",
              "contextLabel": "House ledger · Row 11, What",
              "text": "Ghost walks. £1,180"
            },
            {
              "pinId": "d23-p34",
              "contextLabel": "House ledger · Row 11, Remark",
              "text": "Cash from the shop safe."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d23-p35",
              "contextLabel": "House ledger · Row 12, Entry",
              "text": "Friday 15 September"
            },
            {
              "pinId": "d23-p36",
              "contextLabel": "House ledger · Row 12, What",
              "text": "Ghost walks. £1,180"
            },
            {
              "pinId": "d23-p37",
              "contextLabel": "House ledger · Row 12, Remark",
              "text": "Cash from the shop safe."
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d23-p38",
              "contextLabel": "House ledger · Row 13, Entry",
              "text": "Friday 22 September"
            },
            {
              "pinId": "d23-p39",
              "contextLabel": "House ledger · Row 13, What",
              "text": "Ghost walks. £1,180"
            },
            {
              "pinId": "d23-p40",
              "contextLabel": "House ledger · Row 13, Remark",
              "text": "Cash. Two envelopes, as ever."
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d23-p41",
              "contextLabel": "House ledger · Row 14, Entry",
              "text": "Friday 29 September"
            },
            {
              "pinId": "d23-p42",
              "contextLabel": "House ledger · Row 14, What",
              "text": "Ghost walks. £1,180"
            },
            {
              "pinId": "d23-p43",
              "contextLabel": "House ledger · Row 14, Remark",
              "text": "Cash from the shop safe."
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d23-p44",
              "contextLabel": "House ledger · Row 15, Entry",
              "text": "Saturday 30 September"
            },
            {
              "pinId": "d23-p45",
              "contextLabel": "House ledger · Row 15, What",
              "text": "Fudge, 14 kg"
            },
            {
              "pinId": "d23-p46",
              "contextLabel": "House ledger · Row 15, Remark",
              "text": "Dulcie says that she is not eating it."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "SHIP-24",
      "title": "The Captain’s Log",
      "subtitle": "Things said over me while dead",
      "categoryLabel": "PRIVATE LOG",
      "date": "30 Sep 2028",
      "author": "Leopold Farthingdale",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Captain’s log · Heading",
        "text": "Set down each night with a warm drink. I do not complain. I record."
      },
      "columns": [
        "Night",
        "Heard through the glass",
        "Remark by the deceased"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Captain’s log · Row 01, Night",
              "text": "Fri 1 Sep"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Captain’s log · Row 01, Heard through the glass",
              "text": "“Is he real?” “He’s breathing.” “So’s our fridge.”"
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Captain’s log · Row 01, Remark by the deceased",
              "text": "A fair opening."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p05",
              "contextLabel": "Captain’s log · Row 02, Night",
              "text": "Sun 3 Sep"
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Captain’s log · Row 02, Heard through the glass",
              "text": "“They’ve got him on a timer, look. Breathes every minute.”"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "Captain’s log · Row 02, Remark by the deceased",
              "text": "I am the timer, madam."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p08",
              "contextLabel": "Captain’s log · Row 03, Night",
              "text": "Fri 8 Sep"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Captain’s log · Row 03, Heard through the glass",
              "text": "A child of about six: “He needs a wee.”"
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "Captain’s log · Row 03, Remark by the deceased",
              "text": "He did."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p11",
              "contextLabel": "Captain’s log · Row 04, Night",
              "text": "Sun 10 Sep"
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "Captain’s log · Row 04, Heard through the glass",
              "text": "Thirty seconds of a trombone case being rested on my lid."
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Captain’s log · Row 04, Remark by the deceased",
              "text": "I have learned to sneeze with my ears."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "Captain’s log · Row 05, Night",
              "text": "Thu 14 Sep"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Captain’s log · Row 05, Heard through the glass",
              "text": "“That’s Leopold. He used to do my mother’s bins.”"
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Captain’s log · Row 05, Remark by the deceased",
              "text": "One must eat."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p17",
              "contextLabel": "Captain’s log · Row 06, Night",
              "text": "Sun 17 Sep"
            },
            {
              "pinId": "d24-p18",
              "contextLabel": "Captain’s log · Row 06, Heard through the glass",
              "text": "Nothing. The last two parties had been sent home. I had gone back to my box to wait, and nobody said."
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Captain’s log · Row 06, Remark by the deceased",
              "text": "My best reviews."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d24-p20",
              "contextLabel": "Captain’s log · Row 07, Night",
              "text": "Thu 21 Sep"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Captain’s log · Row 07, Heard through the glass",
              "text": "Forty-one faces in one lying-down. I counted them through my lashes."
            },
            {
              "pinId": "d24-p22",
              "contextLabel": "Captain’s log · Row 07, Remark by the deceased",
              "text": "Araminta went by and said, “Breathe quieter.” Not a word about the kettle."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d24-p23",
              "contextLabel": "Captain’s log · Row 08, Night",
              "text": "Sat 23 Sep"
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "Captain’s log · Row 08, Heard through the glass",
              "text": "Seven girls and a sash: “Where’s Gemma?” “She was behind us at the wax woman.”"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "Captain’s log · Row 08, Remark by the deceased",
              "text": "I wanted to sit up. One does not sit up."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d24-p26",
              "contextLabel": "Captain’s log · Row 09, Night",
              "text": "Sun 24 Sep"
            },
            {
              "pinId": "d24-p27",
              "contextLabel": "Captain’s log · Row 09, Heard through the glass",
              "text": "“Imagine having that for a job. Lying down all night.”"
            },
            {
              "pinId": "d24-p28",
              "contextLabel": "Captain’s log · Row 09, Remark by the deceased",
              "text": "I have sat on a chair once since four o’clock, and it was for tea."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d24-p29",
              "contextLabel": "Captain’s log · Row 10, Night",
              "text": "Fri 29 Sep"
            },
            {
              "pinId": "d24-p30",
              "contextLabel": "Captain’s log · Row 10, Heard through the glass",
              "text": "An old gentleman, very low: “You’re in my light, Leo.” It was only Edgar’s joke. Vivienne used to say it."
            },
            {
              "pinId": "d24-p31",
              "contextLabel": "Captain’s log · Row 10, Remark by the deceased",
              "text": "It was a Friday. He had come back for his scarf."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-10",
      "title": "The lock test certificate",
      "providerName": "Eddlethorpe Locks",
      "description": "What the locksmith tested in March, and how.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "The leave button log",
      "providerName": "Beckon doors page",
      "description": "Every press of a leave button in September, with the time at which the door opened.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "The stage manager’s show reports",
      "providerName": "Blessing Adeyinka-Platt",
      "description": "Twelve nights of the trial: knots in the rope, who came out where, and anything that went wrong.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "The cleaner’s morning card",
      "providerName": "Noreen Spurrell",
      "description": "What she found at eight o’clock each morning, and what she did about it.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Pages from the cue sheet",
      "providerName": "Milena Tovey",
      "description": "What Beckon does and when: doors, fog, lamps, alarms and voices.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "The booking list",
      "providerName": "Beckon guests page",
      "description": "Twelve bookings from September, with the guests’ answers.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Letters to the house",
      "providerName": "Dulcie Fennibank",
      "description": "Four from September, out of the box office drawer. One is a complaint.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "A page of the prompt book of 1998",
      "providerName": "Shabnam Orrell",
      "description": "The Nursery speech in Vivienne Lillistone’s hand, and the letter that came with her tape.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "The change list",
      "providerName": "Milena Tovey",
      "description": "What people asked Beckon to do differently in 2028, and the answers.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Register of companies",
      "providerName": "Public register",
      "description": "Who owns Murmurstage Ltd, since when, and on what terms.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "The desk’s record of 17 September",
      "providerName": "Beckon desk",
      "description": "One Sunday night and the morning after it, line by line.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "The trade catalogue of sounds",
      "providerName": "Tobit Flaxbourne",
      "description": "Weather, dogs, doors and voices that Murmurstage rents to other houses.",
      "slotCost": 2
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "The owner’s ledger",
      "providerName": "Araminta Dapplemere",
      "description": "What the house is made of, thing by thing, and what it paid out in September.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "Leopold’s private log",
      "providerName": "Leopold Farthingdale",
      "description": "What people say over a man in a coffin, and what he thinks about it. He asks that you do not laugh.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Araminta Dapplemere",
      "role": "Owner",
      "organisation": "Dapplemere’s House of Shades",
      "location": "The office, behind the ticket window",
      "tileAccent": "coral",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Seventy-one. Was a magician’s assistant and has been sawn in half about eleven hundred times. Approves of people who hold still.",
      "openingLine": "Sit there. Not there, that one is a trick chair. You may have ten minutes, and you may have a peppermint.",
      "defaultPinReaction": "Dear, I have nothing to say about that, and I am looking straight at it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "doc-06",
          "doc-23"
        ],
        "reaction": "Dear, my name is on it. I never add to a thing once I have signed it."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "What was it like before Beckon?",
          "response": "Bells, ropes and shoe leather. A guest pulled the bell and somebody trotted. In August we had six who wanted out, and I do not think that any of them waited a minute. They used to come out laughing, mostly. Now I come to think of it, I have not seen one come out laughing since.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Araminta · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "What do you think that the third ghost is?",
          "response": "When I was in the box, dear, people used to shout that they had seen my real feet. They had seen the other girl’s. There were always two girls. I have spent forty years looking for the other girl in things, and I cannot find her in this one.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Araminta · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "Why did you and Vivienne fall out?",
          "response": "Over a hat. That is what everybody will tell you. In 2003 I told her that she had no breath left and that I would not watch her die on my stairs. She told me that she had breath enough to say what she thought of me, and she did. She was wearing my hat at the time.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Araminta · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d06-p14",
            "d23-p02"
          ],
          "reaction": "Madame Orsolya? She is wax, dear. The page would not let us have a voice in the show without a performer, so Milena put her on the rota. My grandfather won her at cards. I have often thought that she is the only one of us who has never asked for anything.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Araminta · Shown item 01"
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d16-p03",
            "d16-p02"
          ],
          "reaction": "She has a list, dear. All mediums have a list, John and Mary and somebody whose name begins with M. I worked with one in Skegness who did very well out of Margaret. Ours gets the first name off the booking, and nothing else. I have seen what people write in that third box. I would not have it read out in my house.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Araminta · Shown item 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d23-p29",
            "d23-p32",
            "d23-p35",
            "d23-p38",
            "d23-p41"
          ],
          "reaction": "The ghost walks on Fridays. Actors have said it for two hundred years. One envelope for Leopold and one for Shabnam, and neither has ever counted it in front of me.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Araminta · Shown item 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d23-p20",
            "d24-p20"
          ],
          "reaction": "It is her kettle. He carried her home the night that she fell ill, and he thinks that I should have gone round. I did go round. I stood at the gate. He may have the kettle when he asks me what I was doing at the gate.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Araminta · Shown item 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d06-p02",
            "d24-p08",
            "d24-p26",
            "d23-p11"
          ],
          "reaction": "I go on for them, dear, twenty-five minutes each. I lie down for him and I pour for her. In his hat I am a very good corpse. Nobody has ever noticed, and I have not decided whether to be pleased.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Araminta · Shown item 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d14-p42",
            "d18-p30"
          ],
          "reaction": "That is Dulcie. She did it in one go with a pencil in her hair. Mr Dunnock wanted Vivienne to say it. Milena wrote back to him that she could not, as she was dead. I thought that very well put.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Araminta · Shown item 06"
        },
        {
          "id": "i01-r7",
          "triggerPinIds": [
            "d20-p16",
            "d13-p01"
          ],
          "reaction": "That is the ghost light. Blessing leaves one lamp for the house, so that it does not have to be alone. If you want the sensible reason, it is so that nobody breaks their neck.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "Araminta · Shown item 07"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Blessing Adeyinka-Platt",
      "role": "Stage manager",
      "organisation": "Dapplemere’s House of Shades",
      "location": "Prompt corner",
      "tileAccent": "mint",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Fifty-four. Dresses in black, carries three pencils and talks in cues. Does not trust anything that cannot be tied to a rope.",
      "openingLine": "Stand by, visitor. Visitor, go. Mind the cable. That is the good chair, so you can’t have it.",
      "defaultPinReaction": "Nothing to add on that. Next cue.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-05",
          "doc-09",
          "doc-12"
        ],
        "reaction": "That’s my paperwork. It’s called as written. Next cue."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "Do you always know where everybody is?",
          "response": "I know who went in and I know who came out. The rope tells me that, and the rope is never wrong. In between, I used to hear the third bell and go. Now I’ve got a green light on a page and a note that says “staff stay at their places”. So I stay at my place. I don’t like it.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Blessing · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "What do guests most often misunderstand about the house?",
          "response": "Walls. Half of this house is cloth. You put your light on the front of a painted gauze and it’s bricks. You bring a light up behind it and the bricks are gone and you’re looking at whatever’s there. Best trick in the theatre, and it’s only a lamp.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Blessing · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "What do you make of the system so far?",
          "response": "It’s on time. I’ll give it that. It’s on time the way that a lift is on time. What I want is one night when I know where everybody is and nobody has to tell me a number.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Blessing · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d20-p08",
            "d20-p11",
            "d12-p22",
            "d20-p12",
            "d20-p07"
          ],
          "reaction": "Twenty-one thirty-nine. I had power. I had sound. I had doors, and a kettle on. The lamps were stuck and the fog was stuck, all in one breath. I didn’t stop to wonder. I went in with my thumb out and hit the green boxes, because I don’t wait for a cue when there’s people in fog. Then I followed the cable on my hands and knees until I came to the plug.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Blessing · Shown item 01"
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d11-p02",
            "d11-p04",
            "d11-p07",
            "d11-p10",
            "d11-p11",
            "d11-p13"
          ],
          "reaction": "That’s minutes. Those are minutes, not seconds. I’ve got every one of them in my book as “out by D6”. I never had anybody down as “in the passage”. Nobody asked me for that. Stand by to be cross.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Blessing · Shown item 02"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d09-p12",
            "d18-p65",
            "d09-p08"
          ],
          "reaction": "I taught every one of them: torch, floor, dark. I never wrote down why. It was that obvious. Milena’s from Hull. She saw a dark passage and she thought that somebody would trip. It’s what a kind person would do.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Blessing · Shown item 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d14-p97",
            "d13-p44",
            "d13-p20",
            "d13-p71",
            "d14-p02"
          ],
          "reaction": "House Out. It follows the last cue of the last party. If I stop a show there isn’t a last cue. Hold on. I’m running it in my head. Oh, I don’t like that at all.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Blessing · Shown item 04"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d06-p20",
            "d06-p02",
            "d06-p08",
            "d06-p26",
            "d02-p24",
            "d02-p25"
          ],
          "reaction": "My tea is twenty-five minutes, sat down, door shut, all in one go. That’s the law, you know: one piece, twenty minutes at least, and nobody wanting anything from you. The first page they sent us added up bits. Two minutes on the stairs, five in the coffin. I sent it back in August with a pencil through it, and now the ghosts get what I get.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Blessing · Shown item 05"
        },
        {
          "id": "i02-r6",
          "triggerPinIds": [
            "d20-p17",
            "d18-p79"
          ],
          "reaction": "SYLLABUB. She rang me at home and asked. I said, “Syllabub, go.” Then I lay there and listened to the clock until she rang to say that the door was shut.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "Blessing · Shown item 06"
        },
        {
          "id": "i02-r7",
          "triggerPinIds": [
            "d11-p03",
            "d11-p06",
            "d11-p09",
            "d11-p12"
          ],
          "reaction": "Five past ten on a Tuesday? There’s nobody in but Noreen.",
          "reactionPinId": "i02-p10",
          "reactionContextLabel": "Blessing · Shown item 07"
        },
        {
          "id": "i02-r8",
          "triggerPinIds": [
            "d04-p32"
          ],
          "reaction": "A green anorak. I’ve got a green anorak in my book. Say the date again.",
          "reactionPinId": "i02-p11",
          "reactionContextLabel": "Blessing · Shown item 08"
        },
        {
          "id": "i02-r9",
          "triggerPinIds": [
            "d04-p05",
            "d04-p14",
            "d04-p23",
            "d04-p38"
          ],
          "reaction": "Say the date again. (She turns a page.) I had somebody out by D6 that night. I’ve got the knot. I never thought to put the two books side by side.",
          "reactionPinId": "i02-p12",
          "reactionContextLabel": "Blessing · Shown item 09"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Leopold Farthingdale",
      "role": "The Drowned Captain",
      "organisation": "Dapplemere’s House of Shades",
      "location": "The green room, by the heater",
      "tileAccent": "ultraviolet",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Sixty-three. Grand, courteous and damp. Dries his boots with the racing pages. Will not complain, and then does it in blank verse.",
      "openingLine": "Come in, come in. Forgive the boots. That is Saturday at Redcar you can smell. It never ran so well as when it dried a boot.",
      "defaultPinReaction": "I am a simple drowned man, my friend. Ask me something in my own depth.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-24"
        ],
        "reaction": "My log, my friend! Every word in my own hand. I have no more words."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What do you do between the Hall and the Cellar?",
          "response": "I am dead. I go from the Hall to the foyer and I lie down under glass with a face like a wet Sunday, and the next party looks in at me until it is time to go below. I breathe once a minute. A child put a lolly on the lid in August. Then at ten to seven Araminta takes my hat, and I am alive for twenty-five minutes.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Leopold · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "When did you last sit down?",
          "response": "At ten to seven, for my tea. Twenty-five minutes, in a chair, with the door shut. Araminta lies in my coffin. She is better at it than I am, and she has told me so.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Leopold · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "What is the matter with the kettle?",
          "response": "There is nothing the matter with the kettle. It is a very good kettle. It was Vivienne’s, and it is in a box marked PROPS, as if she had been one. I carried her home in 2003. She weighed about as much as the coat. I would like a cup of tea from it once before I die properly.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Leopold · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d06-p02",
            "d06-p01",
            "d02-p24",
            "d02-p25",
            "d05-p27"
          ],
          "reaction": "Quite correct. Twenty-five minutes, by the clock, and a sausage roll. They tried at first to tell me that I was resting in the coffin. Blessing had a word. I heard the word from two floors up.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Leopold · Shown item 01",
          "early": {
            "questionId": "i03-q1",
            "reaction": "I am told that I am extremely well rested. It is in green. Who am I to argue with green? I have never missed a cue in thirty-one years.",
            "reactionPinId": "i03-p05",
            "reactionContextLabel": "Leopold · First reply 01"
          }
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d04-p38",
            "d24-p23",
            "d11-p11",
            "d12-p28"
          ],
          "reaction": "There were seven girls round my box looking for an eighth. I took it for high spirits. My dear friend, if that was the same girl, I lay there with my eyes shut and I let them laugh.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Leopold · Shown item 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d23-p29",
            "d23-p32",
            "d23-p35",
            "d23-p38",
            "d23-p41"
          ],
          "reaction": "The ghost walks! Two ghosts, two envelopes. Six hundred and twenty for me. I will not tell you what the lady gets, because I have told Araminta that it should be the same.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Leopold · Shown item 03"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d12-p22",
            "d20-p05"
          ],
          "reaction": "I was in the Cellar with my lamp up and eight guests in front of me. The fog reached my belt, and then it reached theirs. I thought, well, here it is at last. Then Blessing put her head round the door and spoiled it.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Leopold · Shown item 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d15-p22"
          ],
          "reaction": "Edgar? Every Thursday. He will not take a free ticket. He says that she would never have let him in for nothing.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Leopold · Shown item 05"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Shabnam Orrell",
      "role": "The Grey Lady",
      "organisation": "Dapplemere’s House of Shades",
      "location": "The Nursery, before the show",
      "tileAccent": "white",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Twenty-nine. A trained dancer with the softest voice in the building. Learned the part from Vivienne’s prompt book and talks to its margins. Notices a good deal, and waits to be asked.",
      "openingLine": "Hello. You’ll have to come closer, I’m sorry. Did you get home all right last time? Oh, you haven’t been. I ask everybody.",
      "defaultPinReaction": "I don’t think I can add to that. I’m sorry. I could ask the book.",
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "What is it like in the Parlour?",
          "response": "It’s seven minutes and I don’t speak. I pour the tea. Some nights I hear somebody crying in the wall. I thought that it was a cue. I even started to pour on it. And the guests stop looking at me, and they look over my shoulder. I don’t turn round. The Lady never does.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Shabnam · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "How do you work with a voice that is not yours?",
          "response": "I breathe where she breathed. The book has ticks. You can hear it on the tape, a little catch, like somebody lifting a heavy bag. That’s how I know when to move. They took off the hiss and they left that in. I was so glad.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Shabnam · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "Do guests ever talk to you afterwards?",
          "response": "At the door. I ask if they got home all right. There was a lady who came back for her umbrella, and I asked her, and she said, “I did, once I was let.” I laughed. She didn’t.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Shabnam · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d23-p08",
            "d09-p08",
            "d09-p12",
            "d04-p32",
            "d04-p38",
            "d11-p10"
          ],
          "reaction": "Behind me? The whole time, behind me? I was pouring tea.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Shabnam · Shown item 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d06-p08"
          ],
          "reaction": "I have mine at nine, with my feet up. Miss Dapplemere pours for me. She doesn’t pour like the Lady. She pours like somebody who has paid for the tea.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Shabnam · Shown item 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d14-p37",
            "d21-p27",
            "d17-p03"
          ],
          "reaction": "It’s her. I’ve counted it against the book, every tick. Eleven seconds and then she stops. The one in the catalogue is Mr Flaxbourne’s aunt. She’s very good, but she’s got two lungs.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Shabnam · Shown item 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d16-p03",
            "d14-p67",
            "d15-p17",
            "d15-p27"
          ],
          "reaction": "It isn’t us. Leopold and I don’t know anybody’s name. The desk gives her the one off the ticket, and then she asks for an M. I listen at the wall sometimes to see where she’s got to. There’s always an M.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Shabnam · Shown item 04"
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d06-p14"
          ],
          "reaction": "She’s wax. I dust her. It’s nice to have her on the rota, though. It was only two of us before.",
          "reactionPinId": "i04-p08",
          "reactionContextLabel": "Shabnam · Shown item 05"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d17-p06"
          ],
          "reaction": "“You are doing it right.” I read that every night before I went on in September.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Shabnam · Shown item 06"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Edgar Lillistone",
      "role": "Widower of the first Grey Lady",
      "organisation": "Guest, every Thursday",
      "location": "The bench outside the shop",
      "tileAccent": "amber",
      "portraitVariant": 3,
      "slotCost": 1,
      "bio": "Eighty-two. A retired tram fitter. Buys a full ticket every Thursday, stands in the Nursery for five and a half minutes, and goes home for his tea.",
      "openingLine": "Sit down, there’s room. That’s her side but she won’t mind. Do you want half a sandwich? It’s only paste.",
      "defaultPinReaction": "I haven’t got my glasses for that. I’ll take your word.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "What do you do on a Thursday?",
          "response": "I go round with the party. I let the others go in front. Then we get to the Nursery and I stand by the rocking horse and I have her for a bit. I’ve a photograph at home, but she doesn’t say anything.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Edgar · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "Has anything changed since September?",
          "response": "She’s clearer. There used to be a noise on it like frying. There’s a place after “only the sea” where she stops, and you can hear her go and fetch the next bit. I do it with her. I don’t suppose that anybody notices.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Edgar · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "What was she like?",
          "response": "Bossy. One lung, and she never wasted a puff of it on being polite. She’d not advertise. A man came from the pier with twenty pounds once, for her to say something about ice cream. She told him that she was a tragic actress and he could lick it himself.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Edgar · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d14-p37",
            "d21-p27",
            "d17-p03",
            "d02-p18"
          ],
          "reaction": "(He looks at the wall for a while and his lips move.) Nine, ten, eleven. And there she stops. That’s all there was. That’s my girl. I’d know it anywhere, and I do, every Thursday.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Edgar · Shown item 01",
          "early": {
            "questionId": "i05-q1",
            "reaction": "She does sound clear, doesn’t she? It’s a marvel what they can do.",
            "reactionPinId": "i05-p05",
            "reactionContextLabel": "Edgar · First reply 01"
          }
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d14-p42",
            "d18-p30",
            "d23-p23"
          ],
          "reaction": "That’s young Dulcie, about the fudge. The first Thursday in September. It made me jump. I bought some. I thought that I’d better.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Edgar · Shown item 02"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d17-p10",
            "d17-p11",
            "d17-p09"
          ],
          "reaction": "“Ask him twice.” That’s her all over. He did, you know, that Mr Dunnock. He came to the house with a cake. I said yes, and he said, was I sure? I said, you’ve read the letter, haven’t you.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "Edgar · Shown item 03"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d23-p20"
          ],
          "reaction": "That’s ours, that kettle. She took it down there in 1990 because the one they had tasted of rope. Tell Leo that he can have it. Tell Araminta as well. She could have come in, you know. I saw her at the gate.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "Edgar · Shown item 04"
        },
        {
          "id": "i05-r5",
          "triggerPinIds": [
            "d22-p22"
          ],
          "reaction": "Kent? That’ll be some other lady. She never went to Kent.",
          "reactionPinId": "i05-p09",
          "reactionContextLabel": "Edgar · Shown item 05"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Milena Tovey",
      "role": "Show programmer",
      "organisation": "Murmurstage Ltd",
      "location": "Hull, by telephone from a ladder",
      "tileAccent": "ultraviolet",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Thirty-eight. Exact and tired. Will tell the truth to anybody who asks an exact question. Names her test cues after puddings.",
      "openingLine": "Yes. Hello. I am up a ladder, but it is a good ladder. Ask me things that have an answer.",
      "defaultPinReaction": "I have nothing to add. I would have to measure it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-14",
          "doc-18"
        ],
        "reaction": "I wrote this. I have nothing to add to it."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "What does Beckon do when somebody presses the leave button?",
          "response": "It turns the button green. That takes 0.4 seconds. It brings up the passage lamps. Then it puts “D6 open” into the list of cues, with the other doors. The list is always in order. You are the first person to ask me what happens after the green.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Milena · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "Who decides what goes into Beckon?",
          "response": "The change list is mine. I write down what people want and I do it. If it is a fan or a name, I do it on the same day or the next. Some things take longer than that.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Milena · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "What did you test before the trial?",
          "response": "Twelve complete shows, beginning to end. On all twelve, House Out played and zone 4 woke up. I have the sheet. I tested the show.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Milena · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d18-p51",
            "d18-p86",
            "d08-p09",
            "d08-p03",
            "d19-p11"
          ],
          "reaction": "I will read you the mark. It is a G. G is for guest. (She stops.) G is for Ghent. I have a finished cue for that door. It took me forty minutes in June. They voted on it in September, and they have written since to say that the answer is final. I may not switch it on, and Perrin may not sign to say that we will. He has not told you that. He says that they are romantics.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Milena · Shown item 01",
          "early": {
            "questionId": "i06-q2",
            "reaction": "It is a queue. Things go in and things come out. Thirty-one was not carried. I raised it again. That is what a list is for.",
            "reactionPinId": "i06-p05",
            "reactionContextLabel": "Milena · First reply 01"
          }
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d11-p10",
            "d11-p07",
            "d11-p11",
            "d11-p02",
            "d04-p32",
            "d16-p08"
          ],
          "reaction": "I raised 31 because of a test at another house. I had left a microphone running in the passage. There was a person in there for five minutes, and I listened to all of it. I put in the lamps myself in August. I thought that at least they would not be in the dark.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Milena · Shown item 02"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d12-p09",
            "d12-p22",
            "d12-p31",
            "d13-p20",
            "d13-p44",
            "d13-p71",
            "d14-p97"
          ],
          "reaction": "If she stops by hand, the list is thrown away, and House Out is in the list. So zone 4 rests until the next full evening ends. After a Sunday that would be three days. Perrin believes what he wrote. Nobody has told him. Please ask somebody to look at the red box now. I will wait.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Milena · Shown item 03"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d20-p08",
            "d20-p06",
            "d20-p07",
            "d03-p35",
            "d03-p12",
            "d20-p10"
          ],
          "reaction": "Everything on Line 1 did the last thing that it was told. For a lamp that is correct. For a door it would not be, so the doors have a line of their own, and if it goes quiet they let go. The locksmith tested the locks with a switch in his hand, before our desk came. So I pulled out Line 3 myself in August. Twice. All six let go.",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Milena · Shown item 04"
        },
        {
          "id": "i06-r5",
          "triggerPinIds": [
            "d14-p67",
            "d14-p57",
            "d14-p62",
            "d15-p01",
            "d16-p03"
          ],
          "reaction": "B1 and B2 are boxes on the booking form. I made two gaps. The story note from the board asked for a third one, for B3, and said that the medium should “find the wound”. I read one evening’s answers. Then I took B3 off the wire, and I told them that the desk cannot read it. That is true now.",
          "reactionPinId": "i06-p09",
          "reactionContextLabel": "Milena · Shown item 05"
        },
        {
          "id": "i06-r6",
          "triggerPinIds": [
            "d20-p17",
            "d18-p79"
          ],
          "reaction": "That was me. Ten past four, door five, open and shut. The stage manager gave leave. I name them after puddings so that nobody will ever play one in a show by mistake. Nobody has ever called a scene SYLLABUB.",
          "reactionPinId": "i06-p10",
          "reactionContextLabel": "Milena · Shown item 06"
        },
        {
          "id": "i06-r7",
          "triggerPinIds": [
            "d14-p37",
            "d14-p42",
            "d21-p27"
          ],
          "reaction": "It is the tape, in four pieces. Tobit took off the hiss. Perrin asked him whether she could be made to say a new line, and Tobit showed him the letter. So Dulcie said it.",
          "reactionPinId": "i06-p11",
          "reactionContextLabel": "Milena · Shown item 07"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Noreen Spurrell",
      "role": "Cleaner",
      "organisation": "Dapplemere’s House of Shades",
      "location": "The back step",
      "tileAccent": "mint",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Sixty-six. First in every morning but Sunday. Knows every lamp and stain in the place. Does not believe in ghosts, and says good morning to the house in case.",
      "openingLine": "Wipe your feet. Not on that, that’s a prop. Have you said good morning to it? Well, go on.",
      "defaultPinReaction": "I don’t do paper, love. I do floors.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-13"
        ],
        "reaction": "That’s my card, love. If it’s on there, that’s all I’ve got on it."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "What do you do on a Tuesday?",
          "response": "Brass. Bell plate, stair rods, buttons. Little buttons in every room, I go round them with the duster. They light up green when you rub them, bless them, and something goes clunk by the sea door. I’m done by ten past ten.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Noreen · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "What do you notice when you come in?",
          "response": "Smell first. Then the lamp, I turn that off. Then the red box by the cellar hatch. It’s got a green light as a rule. Some mornings there’s a yellow one as well, and it beeps until I press the button. I put it down to the damp. But I’ve had the sea in up to the third step, and it was as good as gold that day.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Noreen · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "Do you believe in ghosts?",
          "response": "No. I’ve cleaned in here for nineteen years, and I’ve never seen one, and I’ve told it so. It’s only manners to say good morning.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Noreen · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d13-p44",
            "d13-p47",
            "d13-p50",
            "d14-p97"
          ],
          "reaction": "Three mornings that one, Monday, Tuesday and Wednesday. I told Blessing’s book. Thursday it had cleared up on its own.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Noreen · Shown item 01"
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d20-p16",
            "d20-p18"
          ],
          "reaction": "That’s the ghost light. I turn it off at eight. I say thank you to it.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Noreen · Shown item 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d11-p03",
            "d11-p06",
            "d11-p09",
            "d11-p12"
          ],
          "reaction": "That’s me! That’s my duster. Have I been wanting to leave? Six a week. Well, I never. Have I spoiled somebody’s sums?",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Noreen · Shown item 03"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d16-p08",
            "d13-p59"
          ],
          "reaction": "That was in the passage, behind the Parlour, not in the room. Lying by the sea door. And there was a mark on the paint, low down, where somebody had been leaning.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Noreen · Shown item 04"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d13-p05"
          ],
          "reaction": "There’s nineteen odd shoes on that shelf. I’d like to know how you go home in one shoe and don’t notice.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "Noreen · Shown item 05"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The cleaner says that damp turns on the yellow light."
      },
      {
        "id": "c-02",
        "text": "The new house rule says that staff stay at their places."
      },
      {
        "id": "c-03",
        "text": "The owner says that each ghost is paid in cash every Friday."
      },
      {
        "id": "c-04",
        "text": "The rota page lists a third performer who is paid nothing."
      },
      {
        "id": "c-05",
        "text": "The stage manager says that the rope is never wrong."
      },
      {
        "id": "c-06",
        "text": "The supplier says that a guest who asks to leave is at an open door in 75 seconds."
      },
      {
        "id": "c-07",
        "text": "The supplier says that all six locks fail open."
      },
      {
        "id": "c-08",
        "text": "The supplier says that booking answers are used for steps, seats and birthdays."
      },
      {
        "id": "c-09",
        "text": "The supplier says that every performer gets the legal rest."
      },
      {
        "id": "c-10",
        "text": "The supplier says that every request to leave is answered in under half a second."
      },
      {
        "id": "c-11",
        "text": "The supplier says that it decides in Hull what Beckon does."
      },
      {
        "id": "c-12",
        "text": "The supplier says that it holds no card numbers."
      },
      {
        "id": "c-13",
        "text": "The supplier says that it works the house from Hull only with leave and never with guests inside."
      },
      {
        "id": "c-14",
        "text": "The supplier says that review scores rose during the trial."
      },
      {
        "id": "c-15",
        "text": "The supplier says that the contract can be ended on 60 days’ notice."
      },
      {
        "id": "c-16",
        "text": "The supplier says that the green boxes work without Beckon."
      },
      {
        "id": "c-17",
        "text": "The supplier says that the Grey Lady speaks with the cleaned tape of 1998."
      },
      {
        "id": "c-18",
        "text": "The supplier says that the last cue of the evening puts the smoke detectors back."
      },
      {
        "id": "c-19",
        "text": "The supplier says that the third ghost is nothing of its making."
      },
      {
        "id": "c-20",
        "text": "The supplier says that there are no microphones or cameras in the house."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A door can stay shut because its magnet has stuck."
      },
      {
        "id": "e-02",
        "text": "A door can stay shut because somebody in Hull has signed in."
      },
      {
        "id": "e-03",
        "text": "A door can stay shut because the desk cannot reach it."
      },
      {
        "id": "e-04",
        "text": "A door can stay shut because the power has failed."
      },
      {
        "id": "e-05",
        "text": "Changes to what a guest goes through wait for a vote in Ghent."
      },
      {
        "id": "e-06",
        "text": "Changes to what a guest goes through wait for the stage manager’s leave."
      },
      {
        "id": "e-07",
        "text": "Changes to what a guest goes through wait until the show programmer has time."
      },
      {
        "id": "e-08",
        "text": "Detectors in the Cellar come back every evening, and the yellow light is a fault in the panel."
      },
      {
        "id": "e-09",
        "text": "Detectors in the Cellar stay off after an evening of bad weather."
      },
      {
        "id": "e-10",
        "text": "Detectors in the Cellar stay off after an evening that is stopped early."
      },
      {
        "id": "e-11",
        "text": "Fewer guests came out of the house than went in on the evenings that were stopped."
      },
      {
        "id": "e-12",
        "text": "Madame Orsolya is given names by the two performers."
      },
      {
        "id": "e-13",
        "text": "Madame Orsolya is given what guests say to one another in the queue."
      },
      {
        "id": "e-14",
        "text": "Madame Orsolya is given what guests wrote about their families when they booked."
      },
      {
        "id": "e-15",
        "text": "Madame Orsolya works through a list of common names."
      },
      {
        "id": "e-16",
        "text": "One lamp burns all night because Beckon does not switch it off."
      },
      {
        "id": "e-17",
        "text": "One lamp burns all night because the stage manager leaves it on."
      },
      {
        "id": "e-18",
        "text": "Rest for the ghosts comes in one piece, and it is put at the end of the shift."
      },
      {
        "id": "e-19",
        "text": "Rest for the ghosts comes in pieces of a few minutes, and some of it is spent on show."
      },
      {
        "id": "e-20",
        "text": "Rest for the ghosts is long enough, and it is the stage manager who has none."
      },
      {
        "id": "e-21",
        "text": "Somebody in Hull opened a door at night with leave, and the house was empty."
      },
      {
        "id": "e-22",
        "text": "Somebody in Hull opened a door at night without telling the house."
      },
      {
        "id": "e-23",
        "text": "The figure in the wall is a guest who has asked to leave."
      },
      {
        "id": "e-24",
        "text": "The figure in the wall is a light effect that the supplier has left out of its answers."
      },
      {
        "id": "e-25",
        "text": "The figure in the wall is a stranger who gets in by the sea door."
      },
      {
        "id": "e-26",
        "text": "The figure in the wall is a third performer who is on the rota and not on the payroll."
      },
      {
        "id": "e-27",
        "text": "The number of guests who came out matches the number who went in."
      },
      {
        "id": "e-28",
        "text": "The voice in the Nursery is a copy that can be made to say anything."
      },
      {
        "id": "e-29",
        "text": "The voice in the Nursery is another recording that the first Grey Lady made for the pier."
      },
      {
        "id": "e-30",
        "text": "The voice in the Nursery is Shabnam Orrell’s, altered to sound older."
      },
      {
        "id": "e-31",
        "text": "The voice in the Nursery is the old tape with the hiss and the pauses taken out."
      },
      {
        "id": "e-32",
        "text": "The way out opens at once, and guests take a long time to walk to it."
      },
      {
        "id": "e-33",
        "text": "The way out opens when a member of staff has seen the green light."
      },
      {
        "id": "e-34",
        "text": "The way out opens when the scene ends, however long that takes."
      },
      {
        "id": "e-35",
        "text": "Twenty-four presses in September were made by guests who were let in early."
      },
      {
        "id": "e-36",
        "text": "Twenty-four presses in September were made by the cleaner."
      },
      {
        "id": "e-37",
        "text": "Weekly payments of £1,180 are the two performers’ wages."
      },
      {
        "id": "e-38",
        "text": "Weekly payments of £1,180 go to somebody who is not on the rota."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A fire could start in an empty building and nobody would be told."
      },
      {
        "id": "m-02",
        "text": "A frightened person could be laughed at and applauded when they need help."
      },
      {
        "id": "m-03",
        "text": "A guest who feels ill could be kept inside for minutes after asking to go."
      },
      {
        "id": "m-04",
        "text": "A whole party could be shut in one room until somebody came by hand."
      },
      {
        "id": "m-05",
        "text": "A woman’s voice could be sold and used in ways that she refused in writing."
      },
      {
        "id": "m-06",
        "text": "An intruder could walk about in the house during a show."
      },
      {
        "id": "m-07",
        "text": "Card numbers could be stolen and used."
      },
      {
        "id": "m-08",
        "text": "Doors could be opened from far away by somebody who should not have the power."
      },
      {
        "id": "m-09",
        "text": "Electricity could be wasted every night of the year."
      },
      {
        "id": "m-10",
        "text": "Guests could go missing in the building and nobody would know."
      },
      {
        "id": "m-11",
        "text": "Private grief could be spoken aloud in front of strangers."
      },
      {
        "id": "m-12",
        "text": "Private talk in the queue could be recorded and kept."
      },
      {
        "id": "m-13",
        "text": "Reviews could be written by people who were never there."
      },
      {
        "id": "m-14",
        "text": "Seats could be sold twice on a busy evening."
      },
      {
        "id": "m-15",
        "text": "The house could be tied to a supplier that it cannot leave."
      },
      {
        "id": "m-16",
        "text": "The house could owe tax on wages that it did not declare."
      },
      {
        "id": "m-17",
        "text": "Tired people could have accidents, and the house would answer for breaking the law on breaks."
      },
      {
        "id": "m-18",
        "text": "Urgent safety changes could be refused or put off for months by people who are not there."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "All six magnetic locks are replaced with a new make before the contract starts, and each one is tested by cutting the mains."
    },
    {
      "id": "k-02",
      "text": "Beckon switches off every lamp in the building at 23:00, and Murmurstage reports each night on which one was found burning."
    },
    {
      "id": "k-03",
      "text": "D6 opens within two seconds of any press in every scene. Twenty presses in a live show prove it, and Ghent signs for it, before the contract starts."
    },
    {
      "id": "k-04",
      "text": "Murmurstage puts the house’s requests to its owner in a positive spirit and passes on any news as soon as it reasonably can."
    },
    {
      "id": "k-05",
      "text": "Murmurstage takes the comfort of guests seriously and works to make leaving the show a better experience."
    },
    {
      "id": "k-06",
      "text": "The passage lamps stay off while a party is in the Parlour, and somebody with a torch goes at once to every guest who presses a button, from the first night of the contract."
    },
    {
      "id": "k-07",
      "text": "What guests write in box B3 is taken out of the Seance before the next show, and the September answers are deleted by 31 October with written proof."
    },
    {
      "id": "k-08",
      "text": "Zone 4 wakes by a clock in the red box at 23:00 whether or not the show was stopped, and the cleaner signs for a plain green light each morning for 30 days."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-05",
    "email": {
      "subject": "Mr Lillistone is going to Whitby",
      "body": [
        "A note for your diary. Mr Lillistone goes to his daughter in Whitby on Wednesday night and will be there until the end of next week. He says that he will miss two Thursdays, and that he has told her so.",
        "He can still be booked until the end of Wednesday. He will be on the bench. If you had not planned to see him, nothing changes."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
