import type { CaseDefinition } from '../src/engine/types';

export const REPLAY: CaseDefinition = {
  "replayVersion": 1,
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "schedule": {
    "days": [
      "TUESDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "cisternwick-weirtally-2028",
  "title": "The Deep End Went Quiet on Sunday",
  "clientOrganisation": "Keldstowe Community Lido",
  "clientSector": "Open-air lido and indoor warm hydrotherapy pool",
  "supplierName": "Cisternwick Pool Systems Ltd",
  "proposedService": "Weirtally, an automated chlorine, pH and temperature controller for the warm hydrotherapy pool",
  "dataHeldSummary": "Chlorine dosing, pH and water-temperature controls for an indoor hydrotherapy pool used by 180 physiotherapy patients a week",
  "contractValueSummary": "£6,800 installed, plus £120 a month for 36 months",
  "decisionDeadlineSummary": "Tuesday 28 November 2028, 17:00",
  "briefLeadText": "The first minibus gets here at eight on Sunday. Six people get off it in dressing gowns. I’d like to know before they leave home if we’ve lost the warm pool. We’ve had Cisternwick’s kit since 14 November. There’s a gap of forty-two minutes on Sunday’s chart, an old plate inside the cabinet and a weather box on the drawing. We can manage until the December fitting on the manual rota, though it means paying for an extra early shift. Tallowgate Switchgear can fit a supported unit with direct duty alerts in December for £7,200 and £120 a month, cancellable monthly. Shall I take the deal in front of me?",
  "managerName": "Sybil Tredwell",
  "managerRole": "Lido Manager",
  "places": [
    {
      "id": "place-01",
      "name": "Keldstowe Lido",
      "kindLabel": "COMMUNITY POOL · 180 PATIENTS",
      "city": "Keldstowe",
      "summary": "A 1936 open-air lido with an indoor warm hydrotherapy pool held at 34.5°C and a tiled plant room behind the changing cubicles.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Cisternwick",
      "kindLabel": "SUPPLIER · POOL CONTROLS",
      "city": "Coventry",
      "summary": "A small industrial unit near the canal. Crisp brochures, smart powder-coated cabinets, and a very persuasive sales director.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "certificate",
      "id": "doc-01",
      "code": "CERT-01",
      "title": "Equipment Supply & Calibration Certificate",
      "subtitle": "Keldstowe Community Lido warm-pool trial",
      "categoryLabel": "CERTIFICATE",
      "date": "14 November 2028",
      "author": "Kenrick Bowyer",
      "issuerName": "Cisternwick Pool Systems Ltd",
      "standardTitle": "UKCA Pool Water Dosing Controller — Commissioning & Support Certificate",
      "certificateNumberPin": {
        "pinId": "d01-cert",
        "contextLabel": "CERT-01 · Supplied Model & Serial",
        "text": "Certificate CW-2028-441 · Supplied unit: Weirtally AV9-2028-441 (current production build), calibrated at 1.5 mg/L free chlorine, pH 7.3, 34.5°C."
      },
      "registeredEntityPin": {
        "pinId": "d01-ent",
        "contextLabel": "CERT-01 · Supplier Entity",
        "text": "Cisternwick Pool Systems Ltd (Companies House No. 10482917), Unit 4 Canal Wharf, Coventry."
      },
      "scopeStatementPin": {
        "pinId": "d01-scope",
        "contextLabel": "CERT-01 · Warranty & Support Scope",
        "text": "Supplied as brand-new current-generation hardware carrying five-year original-manufacturer spares availability and signed automatic firmware security updates."
      },
      "coveredLocationsPin": {
        "pinId": "d01-loc",
        "contextLabel": "CERT-01 · Installation Site",
        "text": "Indoor Warm Hydrotherapy Pool Plant Room, Keldstowe Community Lido."
      },
      "validityDatesPin": {
        "pinId": "d01-valid",
        "contextLabel": "CERT-01 · Support Period",
        "text": "Commissioned Tuesday 14 November 2028 · Original-manufacturer hardware warranty and firmware maintenance valid through 14 November 2033."
      },
      "accreditationNotePin": {
        "pinId": "d01-acc",
        "contextLabel": "CERT-01 · Sign-off Note",
        "text": "Battery-backed mains alarm tested on installation. On every power cut the duty manager receives an SMS within 30 seconds, seven days a week. Weather receiver isolated from dosing relays."
      },
      "signatory": "Kenrick Bowyer, Managing Director, Cisternwick Pool Systems Ltd"
    },
    {
      "kind": "diagram",
      "id": "doc-02",
      "code": "PLAN-02",
      "title": "Warm Pool Plant-Room Control Diagram",
      "subtitle": "Wiring and isolation check during trial commissioning",
      "categoryLabel": "SITE PLAN",
      "date": "15 November 2028",
      "author": "Trevor Gaskill",
      "revisionPin": {
        "pinId": "d02-rev",
        "contextLabel": "PLAN-02 · Drawing Revision",
        "text": "Plant-room commissioning check by Trevor Gaskill, Electrical Contractor, Wednesday 15 November 2028."
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 332,
      "zones": [
        {
          "id": "z1",
          "pinId": "d02-z1",
          "contextLabel": "PLAN-02 · Area PLANT ROOM",
          "label": "PLANT ROOM",
          "sublabel": "Behind changing cubicles",
          "x": 16,
          "y": 16,
          "width": 446,
          "height": 300
        },
        {
          "id": "z2",
          "pinId": "d02-z2",
          "contextLabel": "PLAN-02 · Area WALL BOXES",
          "label": "WALL BOXES",
          "sublabel": "Separate low-voltage rails",
          "x": 482,
          "y": 16,
          "width": 186,
          "height": 300
        },
        {
          "id": "z3",
          "pinId": "d02-z3",
          "contextLabel": "PLAN-02 · Area OUTSIDE LINKS",
          "label": "OUTSIDE LINKS",
          "sublabel": "Mobile & forecast feed",
          "x": 778,
          "y": 16,
          "width": 186,
          "height": 300
        }
      ],
      "nodes": [
        {
          "id": "n1",
          "pinId": "d02-n1",
          "contextLabel": "PLAN-02 · Box Dosing Controller",
          "label": "Dosing Controller",
          "sublabel": "AV9-2028-441 · door AV-4B",
          "nodeType": "compute",
          "x": 26,
          "y": 204,
          "width": 164,
          "height": 84
        },
        {
          "id": "n2",
          "pinId": "d02-n2",
          "contextLabel": "PLAN-02 · Box Chlorine & pH Pumps",
          "label": "Chlorine & pH Pumps",
          "sublabel": "Direct 24V relay · no outside link",
          "nodeType": "ops",
          "x": 288,
          "y": 204,
          "width": 164,
          "height": 84
        },
        {
          "id": "n3",
          "pinId": "d02-n3",
          "contextLabel": "PLAN-02 · Box Battery Alert Box",
          "label": "Battery Alert Box",
          "sublabel": "12V backup · mains-loss SMS",
          "nodeType": "edge",
          "x": 494,
          "y": 76,
          "width": 162,
          "height": 80
        },
        {
          "id": "n4",
          "pinId": "d02-n4",
          "contextLabel": "PLAN-02 · Box Weather Receiver",
          "label": "Weather Receiver",
          "sublabel": "Cover timer only · isolated",
          "nodeType": "edge",
          "x": 494,
          "y": 206,
          "width": 162,
          "height": 80
        },
        {
          "id": "n5",
          "pinId": "d02-n5",
          "contextLabel": "PLAN-02 · Box SMS destination",
          "label": "SMS destination",
          "sublabel": "CW2 · sole recipient",
          "nodeType": "client",
          "x": 790,
          "y": 76,
          "width": 162,
          "height": 80
        },
        {
          "id": "n6",
          "pinId": "d02-n6",
          "contextLabel": "PLAN-02 · Box Weather Feed",
          "label": "Weather Feed",
          "sublabel": "forecast.ukmet-feed.example",
          "nodeType": "external",
          "x": 790,
          "y": 206,
          "width": 162,
          "height": 80
        }
      ],
      "edges": [
        {
          "id": "e1",
          "pinId": "d02-e1",
          "contextLabel": "PLAN-02 · Link Dosing loop",
          "fromNodeId": "n1",
          "toNodeId": "n2",
          "label": "Dosing loop",
          "protocol": "24V local"
        },
        {
          "id": "e2",
          "pinId": "d02-e2",
          "contextLabel": "PLAN-02 · Link Mains alert",
          "fromNodeId": "n3",
          "toNodeId": "n5",
          "label": "Mains alert",
          "protocol": "SMS"
        },
        {
          "id": "e3",
          "pinId": "d02-e3",
          "contextLabel": "PLAN-02 · Link Air forecast",
          "fromNodeId": "n4",
          "toNodeId": "n6",
          "label": "Air forecast",
          "protocol": "HTTPS out"
        }
      ],
      "notes": [
        {
          "pinId": "d02-note1",
          "contextLabel": "PLAN-02 · Note 1",
          "text": "AV-4B (2017) stamped on the removable door, above four empty screw holes. New controller fixed to backplate. Serial on the board itself reads AV9-2028-441."
        },
        {
          "pinId": "d02-note2",
          "contextLabel": "PLAN-02 · Note 2",
          "text": "Weather receiver feeds the overnight pool-cover pre-warm timer on a separate rail; it has no wire or network path to the chlorine or pH dosing pumps."
        },
        {
          "pinId": "d02-note3",
          "contextLabel": "PLAN-02 · Note 3",
          "text": "Battery box sends to CW2 only. No second number, local sounder or connection to the reception panel. The isolator is beside the deep-end filter."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-03",
      "code": "MAIL-03",
      "title": "Emails from the Trial Fortnight",
      "subtitle": "Keldstowe Community Lido and Cisternwick",
      "categoryLabel": "EMAIL",
      "date": "27 November 2028",
      "author": "Sybil Tredwell",
      "messages": [
        {
          "messageId": "m01",
          "from": "Tamsin Pennell, Head Physiotherapist",
          "to": "Sybil Tredwell, Lido Manager",
          "sentAt": "24 November 2028, 11:20",
          "subject": "Warm pool temperature and that little weather box",
          "headerPin": {
            "pinId": "d03-m01-h",
            "contextLabel": "MAIL-03 · Email 1 Heading",
            "text": "Tamsin Pennell, Head Physiotherapist to Sybil Tredwell, Lido Manager, 24 November 2028, 11:20. Subject: Warm pool temperature and that little weather box"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m01-p01",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 1",
              "text": "The warm pool has held a lovely steady 34.5°C for all 180 patients this week. One of the trustees spotted “Weather Feed” on Trevor’s drawing and asked whether an outside forecast server can alter our chlorine level—worth checking before Tuesday 28 November."
            }
          ],
          "signature": "Tamsin Pennell"
        },
        {
          "messageId": "m02",
          "from": "Sybil Tredwell, Lido Manager",
          "to": "Kenrick Bowyer, Cisternwick Pool Systems Ltd",
          "sentAt": "26 November 2028, 16:40",
          "subject": "Three questions before Tuesday’s committee vote (28 Nov)",
          "headerPin": {
            "pinId": "d03-m02-h",
            "contextLabel": "MAIL-03 · Email 2 Heading",
            "text": "Sybil Tredwell, Lido Manager to Kenrick Bowyer, Cisternwick Pool Systems Ltd, 26 November 2028, 16:40. Subject: Three questions before Tuesday’s committee vote (28 Nov)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m02-p01",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 1",
              "text": "Mr Bowyer, I had the duty mobile (K7) all weekend. Nothing on it between Friday’s handover and a request for more blue overshoes at nine on Sunday. Can you account for the blank chart from 07:10 to 07:52 that morning?"
            },
            {
              "pinId": "d03-m02-p02",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 2",
              "text": "Trevor found AV-4B stamped inside the door. What have we bought? And can the weather box on his plan do anything to the chlorine?"
            }
          ],
          "signature": "Sybil Tredwell, Lido Manager"
        },
        {
          "messageId": "m03",
          "from": "Kenrick Bowyer, Cisternwick Pool Systems Ltd",
          "to": "Sybil Tredwell, Lido Manager",
          "sentAt": "27 November 2028, 09:15",
          "subject": "RE: Three questions before Tuesday’s committee vote (28 Nov)",
          "headerPin": {
            "pinId": "d03-m03-h",
            "contextLabel": "MAIL-03 · Email 3 Heading",
            "text": "Kenrick Bowyer, Cisternwick Pool Systems Ltd to Sybil Tredwell, Lido Manager, 27 November 2028, 09:15. Subject: RE: Three questions before Tuesday’s committee vote (28 Nov)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m03-p01",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 1",
              "text": "Sybil, that door came off the old cupboard. We kept it because the tiled surround is cut to the hinges. Check the serial on the board against the certificate. The weather unit can only ask for a forecast."
            },
            {
              "pinId": "d03-m03-p02",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 2",
              "text": "Our delivery receipt says fifteen seconds. CW2 is the Coventry service desk. We clear that inbox from eight to six, Monday to Friday. I can include a direct text to K7 on the seven-day rate for another £90 a month. Both the log and the schedule are with your analyst."
            }
          ],
          "signature": "Kenrick Bowyer, Managing Director"
        },
        {
          "messageId": "m04",
          "from": "Trevor Gaskill, Electrical Contractor",
          "to": "Sybil Tredwell, Lido Manager",
          "sentAt": "27 November 2028, 14:15",
          "subject": "Sunday grouting and the early shift",
          "headerPin": {
            "pinId": "d03-m04-h",
            "contextLabel": "MAIL-03 · Email 4 Heading",
            "text": "Trevor Gaskill, Electrical Contractor to Sybil Tredwell, Lido Manager, 27 November 2028, 14:15. Subject: Sunday grouting and the early shift"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m04-p01",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 1",
              "text": "I pulled the isolator at 07:10 on Sunday for the grouting and put it back at 07:52. We were still closed. I signed the work book in reception before I went in."
            },
            {
              "pinId": "d03-m04-p02",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 2",
              "text": "I can do the early checks until the December installation date, as agreed. After that I’m back on school boilers. Please tell the driver the red bucket is for grout. He’s put the overshoes in it again."
            }
          ],
          "signature": "Trevor"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-04",
      "code": "LOG-04",
      "title": "Weirtally Controller Boot & Telemetry Log",
      "subtitle": "Keldstowe warm pool, 14 to 27 November 2028",
      "categoryLabel": "SYSTEM LOG",
      "date": "27 November 2028",
      "author": "Cisternwick Pool Systems Ltd",
      "systemName": "Weirtally Controller",
      "queryWindowPin": {
        "pinId": "d04-qw",
        "contextLabel": "LOG-04 · What This Covers",
        "text": "Selected commissioning records, update checks, weather pulls, alert receipts and sensor checks, 14 to 27 November 2028."
      },
      "entries": [
        {
          "pinId": "d04-e01",
          "contextLabel": "LOG-04 · Row 01",
          "timestamp": "Tue 14 Nov, 08:15",
          "actor": "ctrl-boot",
          "sourceIp": "10.14.2.8",
          "action": "BOOT",
          "target": "Plant-room cabinet",
          "outcome": "STARTED",
          "detail": "Weirtally AV9-2028-441 | Board manufacture 2028-09 | First boot | FW 9.2 signature valid."
        },
        {
          "pinId": "d04-e08",
          "contextLabel": "LOG-04 · Row 02",
          "timestamp": "Tue 14 Nov, 08:16",
          "actor": "dosing-loop",
          "sourceIp": "10.14.2.8",
          "action": "SAMPLE",
          "target": "Chlorine sensor ch1",
          "outcome": "OK",
          "detail": "1.5 mg/L, pH 7.3, 34.5C."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "LOG-04 · Row 03",
          "timestamp": "Wed 15 Nov, 03:00",
          "actor": "ota-daemon",
          "sourceIp": "10.14.2.8",
          "action": "OTA CHECK",
          "target": "updates.cisternwick.example",
          "outcome": "CURRENT",
          "detail": "AV9-2028-441 | Signed firmware 9.2 verified | Maintenance to 14 Nov 2033."
        },
        {
          "pinId": "d04-e09",
          "contextLabel": "LOG-04 · Row 04",
          "timestamp": "Wed 15 Nov, 06:00",
          "actor": "cover-timer",
          "sourceIp": "10.14.3.12",
          "action": "WEATHER PULL",
          "target": "forecast.ukmet-feed.example (198.51.100.24)",
          "outcome": "200 OK",
          "detail": "GET /daily-air-temp -> 7C."
        },
        {
          "pinId": "d04-e03",
          "contextLabel": "LOG-04 · Row 05",
          "timestamp": "Thu 16 Nov, 06:00",
          "actor": "cover-timer",
          "sourceIp": "10.14.3.12",
          "action": "WEATHER PULL",
          "target": "forecast.ukmet-feed.example (198.51.100.24)",
          "outcome": "200 OK",
          "detail": "GET /daily-air-temp -> 6C (cover-timer rail). Inbound listener: disabled; dosing relay bus: disconnected."
        },
        {
          "pinId": "d04-e10",
          "contextLabel": "LOG-04 · Row 06",
          "timestamp": "Mon 20 Nov, 08:00",
          "actor": "dosing-loop",
          "sourceIp": "10.14.2.8",
          "action": "SAMPLE",
          "target": "Chlorine sensor ch1",
          "outcome": "OK",
          "detail": "1.5 mg/L, pH 7.3, 34.4C."
        },
        {
          "pinId": "d04-e11",
          "contextLabel": "LOG-04 · Row 07",
          "timestamp": "Sun 26 Nov, 06:00",
          "actor": "cover-timer",
          "sourceIp": "10.14.3.12",
          "action": "WEATHER PULL",
          "target": "forecast.ukmet-feed.example (198.51.100.24)",
          "outcome": "200 OK",
          "detail": "GET /daily-air-temp -> 5C."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "LOG-04 · Row 08",
          "timestamp": "Sun 26 Nov, 07:10:00",
          "actor": "mains-mon",
          "sourceIp": "10.14.2.9",
          "action": "MAINS OFF",
          "target": "Plant-room isolator",
          "outcome": "BATTERY ACTIVE",
          "detail": "240V AC lost on plant-room feed; switched to 12V backup cell."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "LOG-04 · Row 09",
          "timestamp": "Sun 26 Nov, 07:10:15",
          "actor": "sms-gw",
          "sourceIp": "10.14.2.9",
          "action": "SMS ALERT",
          "target": "CW2",
          "outcome": "DELIVERED",
          "detail": "Receipt returned +15s. Destinations: 1. Automatic forwarding: off."
        },
        {
          "pinId": "d04-e06",
          "contextLabel": "LOG-04 · Row 10",
          "timestamp": "Sun 26 Nov, 07:52:04",
          "actor": "mains-mon",
          "sourceIp": "10.14.2.9",
          "action": "MAINS ON",
          "target": "Plant-room isolator",
          "outcome": "RESTORED",
          "detail": "240V AC restored after 42m 04s; dosing loop resumed at 1.5 mg/L, pH 7.3, 34.5C."
        },
        {
          "pinId": "d04-e12",
          "contextLabel": "LOG-04 · Row 11",
          "timestamp": "Mon 27 Nov, 08:00",
          "actor": "dosing-loop",
          "sourceIp": "10.14.2.8",
          "action": "SAMPLE",
          "target": "Chlorine sensor ch1",
          "outcome": "OK",
          "detail": "1.5 mg/L, pH 7.3, 34.5C."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "LOG-04 · Row 12",
          "timestamp": "Mon 27 Nov, 08:12",
          "actor": "service-desk",
          "sourceIp": "10.14.3.2",
          "action": "INBOX REVIEW",
          "target": "CW2",
          "outcome": "CLOSED",
          "detail": "Sunday mains ticket first opened 08:12 Monday. Power already restored. Probe readings normal. No call placed."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-05",
      "code": "TERMS-05",
      "title": "Community Pool Maintenance & Spares Schedule",
      "subtitle": "Cisternwick Pool Systems Ltd — Standard Commercial Terms",
      "categoryLabel": "TERMS",
      "date": "1 October 2028",
      "author": "Cisternwick Commercial Operations",
      "docControl": {
        "versionPin": {
          "pinId": "d05-dc1",
          "contextLabel": "TERMS-05 · Version",
          "text": "Version 3.1, effective 1 October 2028"
        },
        "ownerPin": {
          "pinId": "d05-dc2",
          "contextLabel": "TERMS-05 · Owner",
          "text": "Commercial Operations, Cisternwick Pool Systems Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d05-dc3",
          "contextLabel": "TERMS-05 · Review",
          "text": "Annual; Section 2 terms are fixed for all Community Pool (£6,800) contracts"
        },
        "classificationPin": {
          "pinId": "d05-dc4",
          "contextLabel": "TERMS-05 · Scope",
          "text": "Standard schedule incorporated into all Weirtally Community Pool agreements"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Alerts and pool-cover timer",
          "clauses": [
            {
              "pinId": "d05-s11",
              "contextLabel": "TERMS-05 · Clause 1.1",
              "text": "1.1 The battery unit sends each Community Pool alert to the Coventry desk (CW2). Staff telephone the site during desk hours, 08:00–18:00 Monday to Friday. Messages outside those hours wait for the next shift."
            },
            {
              "pinId": "d05-s12",
              "contextLabel": "TERMS-05 · Clause 1.2",
              "text": "1.2 The optional weather receiver pulls an outbound read-only air forecast for the cover timer and remains physically isolated from chemical dosing."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Hardware platform, firmware and spares",
          "clauses": [
            {
              "pinId": "d05-s21",
              "contextLabel": "TERMS-05 · Clause 2.1",
              "text": "2.1 Each site receives a new AV9 board. Existing doors and surrounds may be retained. The serial on the controller board governs warranty claims."
            },
            {
              "pinId": "d05-s22",
              "contextLabel": "TERMS-05 · Clause 2.2",
              "text": "2.2 Cisternwick manufactures the AV9 and guarantees replacement boards and signed automatic firmware updates for five years from commissioning."
            },
            {
              "pinId": "d05-s23",
              "contextLabel": "TERMS-05 · Clause 2.3",
              "text": "2.3 The term is 36 months without a break. Direct SMS to a site handset requires the seven-day supplement (£90 per month for the full term), selected before signature. The standard desk route cannot be redirected."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d05-v01",
          "contextLabel": "TERMS-05 · Revision History",
          "text": "Version 3.1 (1 October 2028). Seven-day supplement now includes a witnessed test to the nominated duty handset before signature, with delivery time recorded."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Weirtally controller boot & telemetry log",
      "providerName": "Cisternwick Pool Systems Ltd",
      "description": "First boot, firmware checks, weather pulls, power events and the service desk’s ticket history for the fortnight.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Community Pool maintenance & spares schedule (v3.1)",
      "providerName": "Cisternwick Pool Systems Ltd",
      "description": "Commercial terms for call handling, controller supply, firmware, spares and the 36-month commitment.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Kenrick Bowyer",
      "role": "Managing Director",
      "organisation": "Cisternwick Pool Systems Ltd",
      "location": "By telephone from Coventry",
      "look": {
        "skin": 2,
        "hair": "side",
        "tone": "grey",
        "top": "blazer",
        "colour": "navy",
        "face": "square",
        "lines": true
      },
      "bio": "Thirty years selling pool plant across the Midlands. Speaks warmly of municipal baths and keeps his best brochures at the front of his briefcase.",
      "openingLine": "Good morning! Always happy to talk to a thorough analyst—Keldstowe is a grand old lido and we want to look after them properly.",
      "defaultPinReaction": "I have nothing further to add to that item.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "d03-m03-h",
          "d03-m03-p01",
          "d03-m03-p02"
        ],
        "reaction": "I signed that myself. Ask me a straight question if you want anything clarified, though I have nothing else to add on that line."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Is the controller installed at Keldstowe a brand-new AV9 unit with five-year original-manufacturer spares and firmware support?",
          "response": "Yes. We make the AV9 in Coventry. Take the number off the board and I’ll give you the build month and the end of cover. The joiner will have to answer for the door.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Kenrick Bowyer on the AV9 Controller"
        },
        {
          "id": "p01-q02",
          "prompt": "How does the alarm reach whoever is on duty when the pool is shut?",
          "response": "We promise the duty manager a text inside thirty seconds. Our commissioning chap timed it. He’s very particular about that half minute.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Kenrick Bowyer on the duty rota"
        },
        {
          "id": "p01-q03",
          "prompt": "What happened during Sunday’s 42-minute telemetry gap, and can the external weather box touch the chlorine pump?",
          "response": "Trevor wanted the mains off to do the steps. Forty-two minutes is quite good going for that much grout. The forecast just sets the cover timer on its own circuit.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Kenrick Bowyer on Sunday’s Gap and Weather Box"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d01-cert",
            "d01-scope",
            "d01-valid",
            "d02-n1",
            "d02-note1",
            "d03-m03-p01",
            "d04-e01",
            "d04-e02",
            "d05-s21",
            "d05-s22"
          ],
          "reaction": "September 2028, board 441. The old AV-4B went out with the rest of the cupboard fittings. We kept the door and the little hook for Trevor’s keys.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Kenrick Bowyer on the cabinet"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d01-acc",
            "d02-n3",
            "d02-n5",
            "d02-e2",
            "d02-note3",
            "d03-m02-p01",
            "d03-m03-p02",
            "d03-m04-p01",
            "d04-e04",
            "d04-e05",
            "d04-e06",
            "d04-e07",
            "d05-s11",
            "d05-s23",
            "d05-v01"
          ],
          "reaction": "I’ve pulled the ticket. That receipt was for our desk in Coventry. Nobody sits there on Sundays. I quoted Sybil for direct delivery to K7 yesterday morning. I can do the test before she signs, but I can’t give her seven days for the price of five.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Kenrick Bowyer on the alert receipt",
          "early": {
            "questionId": "p01-q02",
            "reaction": "We put the times on the service ticket. We used to round them to the minute, which made for some very short arguments.",
            "reactionPinId": "p01-r02-early",
            "reactionContextLabel": "INT · Kenrick Bowyer on the service record"
          }
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-n4",
            "d02-n6",
            "d02-e3",
            "d02-note2",
            "d04-e03"
          ],
          "reaction": "The weather box sits on its own rail just to pre-warm the cover on frosty mornings. It could not command a chlorine pump even if somebody tried.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Kenrick Bowyer shown the Weather Receiver"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that the battery alert texts the duty manager within 30 seconds of a mains power cut."
      },
      {
        "id": "c-02",
        "text": "The supplier says that the external weather receiver is read-only and physically isolated from the dosing pumps."
      },
      {
        "id": "c-03",
        "text": "The supplier says that the controller is a brand-new AV9 with five years of original-manufacturer spares and signed firmware."
      },
      {
        "id": "c-04",
        "text": "The supplier says the controller holds the pool at 34.5°C during clinics."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Sunday’s alert went only to a weekday desk while the duty handset stayed silent."
      },
      {
        "id": "e-02",
        "text": "The external weather feed sent inbound commands directly to the chlorine dosing pump."
      },
      {
        "id": "e-03",
        "text": "The AV-4B stamp identifies a reconditioned 2017 controller behind the AV9 label."
      },
      {
        "id": "e-04",
        "text": "The warm pool dropped below 30°C during weekday physiotherapy sessions."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "An outside weather server could alter chemical dosing in the hydrotherapy pool."
      },
      {
        "id": "m-02",
        "text": "Unsupported hardware and exhausted spares could close the warm pool or cause unsafe dosing under a 36-month lock-in."
      },
      {
        "id": "m-03",
        "text": "Staff could discover a power cut too late to warn patients travelling to a cancelled clinic."
      },
      {
        "id": "m-04",
        "text": "Patients could cancel physiotherapy clinics because the pool water was too cold."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Cisternwick adds direct seven-day delivery to K7 at an agreed price in the schedule before signature."
    },
    {
      "id": "k-02",
      "text": "Cisternwick records a successful firmware check against the board serial before we sign."
    },
    {
      "id": "k-03",
      "text": "Cisternwick tests the battery at the next annual service and sends a report to the committee."
    },
    {
      "id": "k-04",
      "text": "The electrician verifies the weather circuit is separate from both pumps before signature."
    },
    {
      "id": "k-05",
      "text": "The installer gives Sybil a routing record showing K7 receives every mains alert independently of desk hours before signature."
    },
    {
      "id": "k-06",
      "text": "The supplier demonstrates a simulated Sunday cut with timed receipt on the duty mobile within thirty seconds before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
