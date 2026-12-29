import type { CaseDefinition } from '../src/engine/types';

export const SHORT_21: CaseDefinition = {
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
  "briefLeadText": "One hundred and eighty arthritis and post-surgery patients rely on our warm hydrotherapy pool every week, and if the chlorine dosing slips we either burn swimmers or close the doors. Cisternwick fitted a trial Weirtally controller a fortnight ago at £6,800 on their Community Pool rate. Since then I noticed a 42-minute telemetry gap on Sunday morning (26 November), an outside weather box on our plant-room drawing, and a stamped steel plate inside the cabinet door that does not match the model on our certificate. Our manual dosing log still runs cleanly, and local contractor Tallowgate Switchgear quoted £7,200 to fit a current UK-supported unit next month with no multi-year tie-in. Shall I sign with Cisternwick?",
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
        "text": "Battery-backed mains failure SMS alert tested on installation; weather cover-timer receiver confirmed electrically separate from chemical dosing relays."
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
          "sublabel": "Outer: AV9 / Plate: AV-4B · 2017",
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
          "contextLabel": "PLAN-02 · Box Duty Manager SMS",
          "label": "Duty Manager SMS",
          "sublabel": "Power-cut notification",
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
          "text": "Outer cabinet vinyl label reads AV9-2028-441. Stamped steel maker’s plate riveted inside the cabinet door reads Vestermark Controls AB — Model AV-4B, Board Rev 2017, Firmware 1.4.2."
        },
        {
          "pinId": "d02-note2",
          "contextLabel": "PLAN-02 · Note 2",
          "text": "Weather receiver feeds the overnight pool-cover pre-warm timer on a separate rail; it has no wire or network path to the chlorine or pH dosing pumps."
        },
        {
          "pinId": "d02-note3",
          "contextLabel": "PLAN-02 · Note 3",
          "text": "Mains isolator switch sits beside the deep-end filter tank for dry maintenance work."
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
              "text": "Mr Bowyer — On Sunday morning (26 November) the plant-room summary showed a 42-minute telemetry gap from 07:10 to 07:52, and a trustee has asked whether the external weather receiver can reach the dosing pumps."
            },
            {
              "pinId": "d03-m02-p02",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 2",
              "text": "Our electrician also noted a stamped plate inside the cabinet door reading AV-4B rather than AV9-2028-441. Could you clarify before our committee meets on Tuesday 28 November?"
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
              "text": "Sybil — Rest easy on all three! AV-4B is simply our internal housing designation for the current Weirtally AV9 chassis; as our commissioning certificate sets out, you have full factory spares and firmware support right through to 2033."
            },
            {
              "pinId": "d03-m03-p02",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 2",
              "text": "The weather box is strictly read-only for the cover timer, and our Coventry office has uploaded both the trial telemetry log and our Community Pool maintenance schedule for your analyst."
            }
          ],
          "signature": "Kenrick Bowyer, Managing Director"
        },
        {
          "messageId": "m04",
          "from": "Trevor Gaskill, Electrical Contractor",
          "to": "Sybil Tredwell, Lido Manager",
          "sentAt": "27 November 2028, 14:15",
          "subject": "Sunday grouting switch-off & manual lookup",
          "headerPin": {
            "pinId": "d03-m04-h",
            "contextLabel": "MAIL-03 · Email 4 Heading",
            "text": "Trevor Gaskill, Electrical Contractor to Sybil Tredwell, Lido Manager, 27 November 2028, 14:15. Subject: Sunday grouting switch-off & manual lookup"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m04-p01",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 1",
              "text": "Afternoon Sybil — Sunday’s 07:10 to 07:52 gap was me throwing the plant-room mains isolator while I re-grouted the deep-end steps before opening. Your battery text buzzed on your mobile in fifteen seconds flat, so that alarm did its job."
            },
            {
              "pinId": "d03-m04-p02",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 2",
              "text": "By the way, I looked up Vestermark Controls AB to download an AV-4B wiring manual—the Swedish company register shows they were dissolved in June 2024, so I will have to trace the terminal block by hand if we keep it."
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
        "text": "Controller boot records, firmware update checks, weather-receiver pulls, mains alerts and sensor faults from Tuesday 14 November to Monday 27 November 2028."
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
          "detail": "HW: Vestermark AV-4B (Mfg 2017-10) | FW: 1.4.2-unsigned (2019-11-08) | Commissioning power-on."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "LOG-04 · Row 02",
          "timestamp": "Wed 15 Nov, 03:00",
          "actor": "ota-daemon",
          "sourceIp": "10.14.2.8",
          "action": "OTA CHECK",
          "target": "ota.vestermark-controls.example",
          "outcome": "FAILED (NXDOMAIN)",
          "detail": "DNS lookup returned NXDOMAIN (retry 2 of 2 since commissioning; last signed update check: 2024-05-19)."
        },
        {
          "pinId": "d04-e03",
          "contextLabel": "LOG-04 · Row 03",
          "timestamp": "Thu 16 Nov, 06:00",
          "actor": "cover-timer",
          "sourceIp": "10.14.3.12",
          "action": "WEATHER PULL",
          "target": "forecast.ukmet-feed.example (198.51.100.24)",
          "outcome": "200 OK",
          "detail": "GET /daily-air-temp -> 6C (cover-timer rail). Inbound listener: disabled; dosing relay bus: disconnected."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "LOG-04 · Row 04",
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
          "contextLabel": "LOG-04 · Row 05",
          "timestamp": "Sun 26 Nov, 07:10:15",
          "actor": "sms-gw",
          "sourceIp": "10.14.2.9",
          "action": "SMS ALERT",
          "target": "Duty Manager mobile",
          "outcome": "DELIVERED",
          "detail": "Mains-loss SMS dispatched via cellular modem (+15s from power loss)."
        },
        {
          "pinId": "d04-e06",
          "contextLabel": "LOG-04 · Row 06",
          "timestamp": "Sun 26 Nov, 07:52:04",
          "actor": "mains-mon",
          "sourceIp": "10.14.2.9",
          "action": "MAINS ON",
          "target": "Plant-room isolator",
          "outcome": "RESTORED",
          "detail": "240V AC restored after 42m 04s; dosing loop resumed at 1.5 mg/L, pH 7.3, 34.5C."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "LOG-04 · Row 07",
          "timestamp": "Mon 27 Nov, 08:12",
          "actor": "dosing-loop",
          "sourceIp": "10.14.2.8",
          "action": "PROBE FAULT",
          "target": "Chlorine sensor ch1",
          "outcome": "WATCHDOG RESET",
          "detail": "ERR_SENSOR_STALL (FW 1.4.2): dosing paused 09m 00s before watchdog reboot; ota.vestermark-controls.example unreachable (NXDOMAIN)."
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
              "text": "1.1 Each installation includes a 12V battery-backed SMS alert triggered within 30 seconds of a mains power cut."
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
              "text": "2.1 Community Pool (£6,800) installations are supplied on a reconditioned heritage-platform basis (Series 4B control module fitted inside an AV9 enclosure) and sold as-is after commissioning."
            },
            {
              "pinId": "d05-s22",
              "contextLabel": "TERMS-05 · Clause 2.2",
              "text": "2.2 Firmware updates are passed on solely where still published by the original module manufacturer. Where an original manufacturer ceases trading, replacement modules are supplied strictly subject to remaining Coventry warehouse shelf stock on a first-come basis, with no fee refund if stock is exhausted."
            },
            {
              "pinId": "d05-s23",
              "contextLabel": "TERMS-05 · Clause 2.3",
              "text": "2.3 Community Pool agreements run for a fixed non-cancellable 36-month term. Cisternwick is not an authorised reseller for third-party current-production dosing controllers and offers no hardware upgrade path under this tariff."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d05-v01",
          "contextLabel": "TERMS-05 · Revision History",
          "text": "Version 3.1 (1 October 2028): Appendix B Coventry shelf count for Series 4B replacement modules updated from 5 to 2 (dispatches: Bridgnorth 2, Oundle 1)."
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
      "description": "Controller boot records, firmware update checks, weather pulls, Sunday’s mains events and sensor faults from 14 to 27 November.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Community Pool maintenance & spares schedule (v3.1)",
      "providerName": "Cisternwick Pool Systems Ltd",
      "description": "Standard contractual schedule covering hardware platform basis, firmware updates, spare modules and the 36-month term.",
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
          "response": "Every Community Pool client receives our Weirtally AV9 package with the certificate on file—freshly calibrated probes, smart powder-coated cabinet, and full support right through to 2033.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Kenrick Bowyer on the AV9 Controller"
        },
        {
          "id": "p01-q02",
          "prompt": "If Keldstowe’s committee asks for a different, current-production manufacturer’s dosing controller under this contract, could Cisternwick supply one?",
          "response": "I will be straight with you: no. Cisternwick is not an authorised reseller for any current-production third-party controller maker—our entire Community Pool rate is built solely around our own Coventry stock of Series 4B hardware. If your committee will not take a Series 4B unit, we have nothing else to offer.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Kenrick Bowyer on Supplying Current Hardware"
        },
        {
          "id": "p01-q03",
          "prompt": "What happened during Sunday’s 42-minute telemetry gap, and can the external weather box touch the chlorine pump?",
          "response": "Sunday’s gap was your own electrician isolating the mains at 07:10 to grout the steps, and our battery box texted Sybil in fifteen seconds flat. As for the weather receiver, it only fetches an air forecast for the pool cover—zero inbound listeners and physically isolated from the chemical relays.",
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
            "d03-m04-p02",
            "d04-e01",
            "d04-e02",
            "d04-e07",
            "d05-s21",
            "d05-s22",
            "d05-s23",
            "d05-v01"
          ],
          "reaction": "You have read the fine print properly, haven’t you. Yes—we bought eighteen Vestermark AV-4B boards from closing council baths, fitted them inside AV9 cabinets, and when Vestermark folded in 2024 the firmware updates stopped for good. We have two replacement boards left on the Coventry shelf, no firmware source code, and no active manufacturer agency to swap them out.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Kenrick Bowyer shown the AV-4B Plate and Schedule Terms",
          "early": {
            "questionId": "p01-q01",
            "reaction": "We put everything on our standard Community Pool certificate and commercial schedule—internal part codes and factory references always look fussy on paper, nothing unusual there.",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Kenrick Bowyer on First Seeing the Hardware Reference"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-m02-p01",
            "d03-m04-p01",
            "d04-e04",
            "d04-e05",
            "d04-e06"
          ],
          "reaction": "Fifteen seconds on the battery SMS when Trevor pulled the mains for grouting! That bit really does work like a charm.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Kenrick Bowyer shown Sunday’s Isolator Shut-off"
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
        "text": "The supplier says that the warm pool holds steady at 34.5°C for physiotherapy sessions."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The battery unit failed to send an alert when the plant-room mains went off on Sunday."
      },
      {
        "id": "e-02",
        "text": "The external weather feed sent inbound commands directly to the chlorine dosing pump."
      },
      {
        "id": "e-03",
        "text": "The cabinet holds a reconditioned 2017 AV-4B board from a dissolved maker with two spares left."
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
        "text": "A silent power cut could go unnoticed until swimmers arrived on Monday morning."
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
      "text": "Cisternwick replaces the reconditioned AV-4B board with a current, manufacturer-supported controller carrying signed firmware updates, verified by commissioning log before we sign."
    },
    {
      "id": "k-02",
      "text": "Cisternwick treats Keldstowe’s hydrotherapy patients with care and keeps the warm pool reliable throughout the contract."
    },
    {
      "id": "k-03",
      "text": "The battery-backed mains failure alarm texts the duty manager within thirty seconds of a power cut, proved by a test before we sign."
    },
    {
      "id": "k-04",
      "text": "The contract removes the 36-month lock-in and guarantees manufacturer-backed spares and firmware patches for five years, confirmed in writing before we sign."
    },
    {
      "id": "k-05",
      "text": "The external weather receiver is disconnected permanently so the pool cover cannot be pre-warmed on cold mornings."
    },
    {
      "id": "k-06",
      "text": "Written confirmation from an active controller manufacturer guarantees five years of firmware patches and replacement boards for the installed unit before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
