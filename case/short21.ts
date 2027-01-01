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
              "text": "AV-4B is the internal housing designation for the current Weirtally AV9 chassis. The commissioning certificate confirms full factory spares and firmware support through 2033."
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
        "text": "Selected boot records, firmware checks, weather pulls, mains alerts, sensor readings and faults from Tuesday 14 November to Monday 27 November 2028."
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
          "target": "ota.vestermark-controls.example",
          "outcome": "FAILED (NXDOMAIN)",
          "detail": "DNS lookup returned NXDOMAIN (retry 2 of 2 since commissioning; last signed update check: 2024-05-19)."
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
          "target": "Duty Manager mobile",
          "outcome": "DELIVERED",
          "detail": "Mains-loss SMS dispatched via cellular modem (+15s from power loss)."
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
