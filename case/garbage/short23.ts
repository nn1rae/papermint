import type { CaseDefinition } from '../src/engine/types';

export const SHORT_23: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "schedule": {
    "days": [
      "THURSDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "whinshaw-spokeward-2028",
  "title": "Two Hundred and Fourteen at Three in the Morning",
  "clientOrganisation": "Whinshaw Blood Bikes",
  "clientSector": "Charity volunteer medical courier relay, 214 riders and controllers",
  "supplierName": "Spokeward Dispatch Ltd",
  "proposedService": "Spokeward Relay, for volunteer rider dispatch, lone-worker check-ins and offline emergency rosters",
  "dataHeldSummary": "214 unpaid volunteers: home postcodes, next-of-kin emergency phone numbers, motorcycle licence checks and NHS hospital consignment codes (no patient names, no bank details)",
  "contractValueSummary": "£840 a year",
  "decisionDeadlineSummary": "Thursday 7 December 2028, 17:00",
  "briefLeadText": "Two hundred and fourteen unpaid volunteers ride through the dark for Whinshaw Blood Bikes carrying donor breast milk and urgent NHS pathology boxes between three rural hospitals. Spokeward Dispatch Ltd ran our fortnight trial at £840 a year on a rolling annual term, while our old two-way radio and clipboard desk still works cleanly if we walk away. Three things from Sunday and Monday have our trustees uneasy: at 03:18 on Monday morning, an automated account exported all 214 rider emergency-contact rows to an IP address that is not our Mill Lane fibre line; a rider who retired in August signed off an overnight consignment at 01:42 just hours before another rider got a suspicious text asking for a bank sort code; and one rider’s lone-worker beacon went blank for nineteen minutes on the Tarnhead Hospital run. Our committee votes at five. Shall I sign?",
  "managerName": "Nora Clapperton",
  "managerRole": "Chair of Trustees",
  "places": [
    {
      "id": "place-01",
      "name": "Whinshaw Depot",
      "kindLabel": "CHARITY · 214 VOLUNTEERS",
      "city": "Whinshaw",
      "summary": "A converted lock-up off Mill Lane with six liveried motorcycles, a humming fire-safe PC, a wall of yellow hi-vis jackets and a kettle that never cools down.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Spokeward",
      "kindLabel": "SUPPLIER · DISPATCH SOFTWARE",
      "city": "Carlisle",
      "summary": "A four-person outfit in Lowther Yard building radio-backup and lone-worker tools for mountain rescue teams and blood-bike charities.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "brief",
      "id": "doc-01",
      "code": "BRF-01",
      "title": "Chair’s Procurement Instruction & Trial Concerns",
      "subtitle": "Committee review ahead of Thursday’s Spokeward Relay vote",
      "categoryLabel": "BRIEF",
      "date": "6 December 2028",
      "author": "Nora Clapperton",
      "fromRole": "Nora Clapperton, Chair of Trustees",
      "toRole": "External Risk Analyst",
      "metadataRows": [
        {
          "label": "Proposed Contract",
          "valuePin": {
            "pinId": "d01-m01",
            "contextLabel": "BRF-01 · Contract Terms",
            "text": "Spokeward Dispatch Ltd (Companies House No. 11938462) · Spokeward Relay at £840 a year (rolling annual term, 30 days’ notice). Our manual radio and clipboard sheets remain operational if we decline."
          }
        },
        {
          "label": "Depot Primary Broadband",
          "valuePin": {
            "pinId": "d01-m02",
            "contextLabel": "BRF-01 · Primary Fibre",
            "text": "Mill Lane Depot, Whinshaw: primary fibre line FIB-WHN-01, static IP 203.0.113.18. Offline emergency rosters are permitted only from an authorised depot egress IP."
          }
        },
        {
          "label": "Records in Scope",
          "valuePin": {
            "pinId": "d01-m03",
            "contextLabel": "BRF-01 · Volunteer Data",
            "text": "214 active volunteers: home postcodes, next-of-kin emergency numbers, charity shift-handset numbers and NHS consignment codes (no patient names, no volunteer bank details)."
          }
        },
        {
          "label": "Decision Deadline",
          "valuePin": {
            "pinId": "d01-m04",
            "contextLabel": "BRF-01 · Committee Vote",
            "text": "Thursday 7 December 2028, 17:00."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p01",
          "contextLabel": "BRF-01 · Operational Context",
          "text": "Every winter night our controllers dispatch riders between St Jude’s, Tarnhead Hospital and the regional blood bank. If the cloud ever goes down during a gale, our depot fire-safe PC keeps an encrypted overnight copy of the 214-volunteer emergency roster so duty controllers can still telephone riders and next of kin."
        },
        {
          "pinId": "d01-p02",
          "contextLabel": "BRF-01 · Concern 1 (03:18 Export)",
          "text": "On Monday 4 December at 03:18 UTC, Spokeward’s audit log recorded service account svc-night-mirror exporting all 214 rider emergency-contact rows to external IP 198.51.100.44. That is not our Mill Lane fibre IP (203.0.113.18), and nobody at Wednesday’s finance huddle remembered approving a broadband change."
        },
        {
          "pinId": "d01-p03",
          "contextLabel": "BRF-01 · Concern 2 (Retired Badge & Scam Text)",
          "text": "Earlier, on Sunday 3 December at 01:42 UTC, badge R-088 (Horace Crummock, who retired from night motorcycle riding in August) closed consignment NHS-4419 in the system. On Monday morning at 07:14, Rider R-019 (Sonia Vellanki) received a text message demanding a bank sort code—raising committee fears that volunteer details had leaked."
        },
        {
          "pinId": "d01-p04",
          "contextLabel": "BRF-01 · Concern 3 (19-Minute Beacon Silence)",
          "text": "During that same Sunday run, Rider R-019’s lone-worker GPS beacon went silent for nineteen minutes between 00:22 and 00:41 UTC on the A6184 to Tarnhead Hospital without triggering a controller emergency alert. Please verify whether Spokeward Relay is safe to sign."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-02",
      "code": "LOG-02",
      "title": "Spokeward Relay Audit & Beacon Telemetry Export",
      "subtitle": "Tenant whinshaw-bloodbikes · Sunday 3 to Monday 4 December 2028",
      "categoryLabel": "SYSTEM LOG",
      "date": "5 December 2028",
      "author": "Alasdair Pethick",
      "systemName": "Spokeward Relay UK-London Audit Stream",
      "queryWindowPin": {
        "pinId": "d02-win",
        "contextLabel": "LOG-02 · Query Window",
        "text": "2028-12-03 00:00 UTC to 2028-12-04 06:00 UTC · Tenant: whinshaw-bloodbikes (London region, immutable append-only log)."
      },
      "entries": [
        {
          "pinId": "d02-e01",
          "contextLabel": "LOG-02 · 00:22 Signal Drop (R-019)",
          "timestamp": "2028-12-03 00:22:08",
          "actor": "beacon:R-019",
          "sourceIp": "10.40.2.19",
          "action": "SIGNAL_LOST",
          "target": "A6184 Kestrel Fell Tunnel",
          "outcome": "BUFFERED",
          "detail": "Carrier dropped entering tunnel dead zone; local signed GPS buffer active (15-min rider chime armed, 20-min controller escalation armed)."
        },
        {
          "pinId": "d02-e02",
          "contextLabel": "LOG-02 · 00:41 Batch Flush (R-019)",
          "timestamp": "2028-12-03 00:41:14",
          "actor": "beacon:R-019",
          "sourceIp": "10.40.2.19",
          "action": "BATCH_FLUSH",
          "target": "A6184 Tarnhead Summit",
          "outcome": "OK",
          "detail": "Uploaded 19 signed one-minute GPS points on signal recovery; rider acknowledged 15-min chime at 00:37; escalation threshold (20 min) not reached."
        },
        {
          "pinId": "d02-e03",
          "contextLabel": "LOG-02 · 01:42 Consignment Close (R-088)",
          "timestamp": "2028-12-03 01:42:33",
          "actor": "badge:R-088",
          "sourceIp": "203.0.113.18",
          "action": "CONSIGNMENT_CLOSE",
          "target": "NHS-4419",
          "outcome": "OK",
          "detail": "Role: weekend_controller; MFA: FIDO2 key #WHN-088 verified; consignment code and shift handset only (schema holds zero bank or patient fields)."
        },
        {
          "pinId": "d02-e04",
          "contextLabel": "LOG-02 · 02:56 Primary WAN Drop",
          "timestamp": "2028-12-04 02:56:02",
          "actor": "depot-sync-01",
          "sourceIp": "203.0.113.18",
          "action": "HEARTBEAT_MISS",
          "target": "whinshaw-depot-gw",
          "outcome": "WARN",
          "detail": "Primary depot WAN 203.0.113.18 missed 3 consecutive keepalives."
        },
        {
          "pinId": "d02-e05",
          "contextLabel": "LOG-02 · 03:18 Nightly Roster Export",
          "timestamp": "2028-12-04 03:18:11",
          "actor": "svc-night-mirror",
          "sourceIp": "198.51.100.44",
          "action": "GET /api/v2/riders/emergency-roster",
          "target": "whinshaw-roster-mirror",
          "outcome": "200 OK",
          "detail": "Exported 214 rows as ciphertext (age key_id=WHN-OFFLINE-2028, SHA-256 9f4c...b201); mTLS verified CN=depot-sync-01.whinshaw-bloodbikes.example on allow-list entry #2."
        },
        {
          "pinId": "d02-e06",
          "contextLabel": "LOG-02 · 03:27 Rejected External Probe",
          "timestamp": "2028-12-04 03:27:49",
          "actor": "anonymous",
          "sourceIp": "192.0.2.91",
          "action": "GET /api/v2/riders/emergency-roster",
          "target": "whinshaw-roster-mirror",
          "outcome": "403 DENY",
          "detail": "Rejected by mTLS gateway: IP 192.0.2.91 not on depot allow-list and no valid client certificate presented."
        },
        {
          "pinId": "d02-e07",
          "contextLabel": "LOG-02 · 04:42 Primary WAN Restored",
          "timestamp": "2028-12-04 04:42:19",
          "actor": "depot-sync-01",
          "sourceIp": "203.0.113.18",
          "action": "HEARTBEAT_RESTORED",
          "target": "whinshaw-depot-gw",
          "outcome": "OK",
          "detail": "Primary depot WAN 203.0.113.18 restored; failover link returned to standby."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-03",
      "code": "MIN-03",
      "title": "Whinshaw Depot Night-Shift Handover Minutes",
      "subtitle": "Overnight logbook review · Monday 4 December 2028, 07:30",
      "categoryLabel": "MINUTES",
      "date": "4 December 2028",
      "author": "Ivor Palfreyman",
      "meetingLocation": "Mill Lane Depot Kitchen Table, Whinshaw",
      "attendeesPin": {
        "pinId": "d03-att",
        "contextLabel": "MIN-03 · Attendees",
        "text": "Ivor Palfreyman (Night Duty Controller), Horace Crummock (Sunday Telephone Controller), Sonia Vellanki (Rider R-019)."
      },
      "agendaItems": [
        {
          "heading": "1. Sunday overnight hospital consignments",
          "entries": [
            {
              "pinId": "d03-a11",
              "contextLabel": "MIN-03 · Kestrel Fell Tunnel Run",
              "text": "Sonia Vellanki (R-019) delivered donor breast milk consignment NHS-4419 to Tarnhead Hospital on time in heavy sleet. A6184 Kestrel Fell Tunnel and its fourteen-mile dead zone dropped mobile signal for nineteen minutes as usual; the handset buzzed its 15-minute reassurance chime cleanly at 00:37, Sonia tapped OK, and the full signed track uploaded at the summit at 00:41."
            },
            {
              "pinId": "d03-a12",
              "contextLabel": "MIN-03 · Horace Crummock’s Shift",
              "text": "Horace Crummock (badge R-088, who hung up his motorcycle helmet in August because of his knees) worked his regular Sunday 00:00–04:00 telephone duty desk shift at Mill Lane and closed NHS-4419 with his controller FIDO2 key."
            }
          ]
        },
        {
          "heading": "2. Monday 02:55–04:40 Mill Lane fibre cut",
          "entries": [
            {
              "pinId": "d03-a21",
              "contextLabel": "MIN-03 · Mill Lane Roadworks Failover",
              "text": "Openreach ducting work outside the bakery on Mill Lane knocked out primary fibre FIB-WHN-01 between 02:55 and 04:40 on Monday morning. Our depot gateway switched straight over to the standby 4G box (SIM-WHN-02) with no interruption to overnight dispatch."
            },
            {
              "pinId": "d03-a22",
              "contextLabel": "MIN-03 · Offline Roster Arrival",
              "text": "The 03:18 encrypted offline roster landed on the depot fire-safe PC on schedule over the 4G failover link, so Ivor did not have to wake Nora."
            }
          ]
        },
        {
          "heading": "3. Any other business",
          "entries": [
            {
              "pinId": "d03-a31",
              "contextLabel": "MIN-03 · Parcel Scam Text",
              "text": "Over breakfast Sonia mentioned a scam text on her personal phone asking for a bank sort code to pay a £2.99 Royal Mail fee. Her charity shift Nokia stayed on her jacket clip and received nothing; her private number is not registered in Spokeward."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d03-act1",
          "contextLabel": "MIN-03 · Action Item",
          "text": "Beryl Flitcroft to pull the Depot Communications & Key Register before Thursday’s committee vote so trustees have both Mill Lane egress IP addresses in front of them."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "REG-04",
      "title": "Whinshaw Depot Communications & Key Register",
      "subtitle": "Authorised egress lines, offline decryption key and controller tokens",
      "categoryLabel": "REGISTER",
      "date": "5 December 2028",
      "author": "Beryl Flitcroft",
      "headerNotePin": {
        "pinId": "d04-hdr",
        "contextLabel": "REG-04 · Register Header",
        "text": "Maintained by Beryl Flitcroft, Volunteer Coordinator. Both Mill Lane depot egress lines were registered on Spokeward’s mTLS allow-list during September 2028 commissioning."
      },
      "columns": [
        "Asset Ref",
        "Equipment / Link",
        "Registered Address / Key",
        "Authorised Scope & Custody"
      ],
      "rows": [
        {
          "rowId": "row-1",
          "cells": [
            {
              "pinId": "d04-r1-c1",
              "contextLabel": "REG-04 · FIB-WHN-01 Ref",
              "text": "FIB-WHN-01"
            },
            {
              "pinId": "d04-r1-c2",
              "contextLabel": "REG-04 · FIB-WHN-01 Link",
              "text": "Mill Lane Primary Fibre"
            },
            {
              "pinId": "d04-r1-c3",
              "contextLabel": "REG-04 · FIB-WHN-01 IP",
              "text": "203.0.113.18"
            },
            {
              "pinId": "d04-r1-c4",
              "contextLabel": "REG-04 · FIB-WHN-01 Scope",
              "text": "Spokeward depot allow-list entry #1; primary dispatch and controller desk traffic."
            }
          ]
        },
        {
          "rowId": "row-2",
          "cells": [
            {
              "pinId": "d04-r2-c1",
              "contextLabel": "REG-04 · SIM-WHN-02 Ref",
              "text": "SIM-WHN-02"
            },
            {
              "pinId": "d04-r2-c2",
              "contextLabel": "REG-04 · SIM-WHN-02 Link",
              "text": "Standby 4G Failover Router"
            },
            {
              "pinId": "d04-r2-c3",
              "contextLabel": "REG-04 · SIM-WHN-02 IP",
              "text": "198.51.100.44"
            },
            {
              "pinId": "d04-r2-c4",
              "contextLabel": "REG-04 · SIM-WHN-02 Scope",
              "text": "Spokeward depot allow-list entry #2 (installed 14 September 2028 for winter fibre cuts); static carrier IP paired with depot mTLS client cert CN=depot-sync-01.whinshaw-bloodbikes.example."
            }
          ]
        },
        {
          "rowId": "row-3",
          "cells": [
            {
              "pinId": "d04-r3-c1",
              "contextLabel": "REG-04 · Offline Key Ref",
              "text": "WHN-OFFLINE-2028"
            },
            {
              "pinId": "d04-r3-c2",
              "contextLabel": "REG-04 · Offline Key Device",
              "text": "Offline Roster Age Key (YubiKey)"
            },
            {
              "pinId": "d04-r3-c3",
              "contextLabel": "REG-04 · Offline Key ID",
              "text": "Key ID WHN-OFFLINE-2028"
            },
            {
              "pinId": "d04-r3-c4",
              "contextLabel": "REG-04 · Offline Key Custody",
              "text": "Private decryption key locked in Mill Lane depot fire-safe; Spokeward holds only the public encryption key and cannot decrypt the mirrored roster bundle."
            }
          ]
        },
        {
          "rowId": "row-4",
          "cells": [
            {
              "pinId": "d04-r4-c1",
              "contextLabel": "REG-04 · Handsets Ref",
              "text": "HANDSET-POOL"
            },
            {
              "pinId": "d04-r4-c2",
              "contextLabel": "REG-04 · Handsets Device",
              "text": "Charity Shift Nokias (214 units)"
            },
            {
              "pinId": "d04-r4-c3",
              "contextLabel": "REG-04 · Handsets Numbers",
              "text": "Charity shift SIMs only"
            },
            {
              "pinId": "d04-r4-c4",
              "contextLabel": "REG-04 · Handsets Scope",
              "text": "Spokeward stores shift handset numbers and emergency next-of-kin only; zero private mobiles, zero patient names and zero volunteer bank details exist in Spokeward."
            }
          ]
        },
        {
          "rowId": "row-5",
          "cells": [
            {
              "pinId": "d04-r5-c1",
              "contextLabel": "REG-04 · FIDO2 Key Ref",
              "text": "KEY-WHN-088"
            },
            {
              "pinId": "d04-r5-c2",
              "contextLabel": "REG-04 · FIDO2 Key Holder",
              "text": "Horace Crummock (R-088)"
            },
            {
              "pinId": "d04-r5-c3",
              "contextLabel": "REG-04 · FIDO2 Key Role",
              "text": "weekend_controller"
            },
            {
              "pinId": "d04-r5-c4",
              "contextLabel": "REG-04 · FIDO2 Key Scope",
              "text": "Reassigned from rider to weekend telephone duty controller on 19 August 2028; FIDO2 hardware key required for every login."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "EML-05",
      "title": "Volunteer Coordinator & Technical Support Emails",
      "subtitle": "Checks on R-088, Sonia Vellanki’s text message and the 03:27 probe",
      "categoryLabel": "EMAIL",
      "date": "5 December 2028",
      "author": "Beryl Flitcroft",
      "messages": [
        {
          "messageId": "m01",
          "from": "Sonia Vellanki <r019@whinshaw-bloodbikes.example>",
          "to": "Beryl Flitcroft <coordinator@whinshaw-bloodbikes.example>",
          "sentAt": "Monday 4 December 2028, 09:05",
          "subject": "Re: That odd text this morning",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "EML-05 · Message 1 Header",
            "text": "From Sonia Vellanki to Beryl Flitcroft, 4 December 2028 09:05 — Re: That odd text this morning."
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "EML-05 · Sonia on the Scam SMS",
              "text": "Morning Beryl — screenshot attached. It was one of those generic ‘Royal Mail: £2.99 customs fee unpaid, enter bank sort code’ texts from 07700 900412, and it arrived on my private mobile."
            },
            {
              "pinId": "d05-m01-p02",
              "contextLabel": "EML-05 · Private Phone Not in Spokeward",
              "text": "My private mobile is not in Spokeward anywhere—only my charity shift Nokia is, and that handset did not get a single spam text. Nothing to do with the blood-bike system."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "Beryl Flitcroft <coordinator@whinshaw-bloodbikes.example>",
          "to": "Nora Clapperton <chair@whinshaw-bloodbikes.example>",
          "sentAt": "Tuesday 5 December 2028, 10:20",
          "subject": "Horace Crummock (R-088) and volunteer records",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "EML-05 · Message 2 Header",
            "text": "From Beryl Flitcroft to Nora Clapperton, 5 December 2028 10:20 — Horace Crummock (R-088) and volunteer records."
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "EML-05 · Horace’s Controller Role",
              "text": "Nora, Horace did not leave the charity in August—he gave up night motorcycling because of his knees and switched onto the Sunday 00:00–04:00 telephone desk. I changed his badge R-088 to weekend_controller on 19 August and issued him FIDO2 key #WHN-088."
            },
            {
              "pinId": "d05-m02-p02",
              "contextLabel": "EML-05 · No Bank Details Held",
              "text": "All 214 riders are unpaid, and fuel reimbursements still live solely on the Treasurer’s separate desktop spreadsheet—Spokeward has never held a single sort code."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Alasdair Pethick <a.pethick@spokeward.example>",
          "to": "Beryl Flitcroft <coordinator@whinshaw-bloodbikes.example>",
          "sentAt": "Tuesday 5 December 2028, 14:15",
          "subject": "Re: Audit log export and 03:27 deny entry",
          "headerPin": {
            "pinId": "d05-m03-h",
            "contextLabel": "EML-05 · Message 3 Header",
            "text": "From Alasdair Pethick to Beryl Flitcroft, 5 December 2028 14:15 — Re: Audit log export and 03:27 deny entry."
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m03-p01",
              "contextLabel": "EML-05 · Schema Minimisation",
              "text": "Confirmed: our Relay database schema does not contain columns for NHS patient names, volunteer bank details or personal phone numbers."
            },
            {
              "pinId": "d05-m03-p02",
              "contextLabel": "EML-05 · 03:27 Probe Blocked",
              "text": "The 03:27 hit from 192.0.2.91 was a routine internet scanner probing our API endpoint; our mTLS gateway rejected it outright (403 DENY) because it lacked both an allow-listed depot IP and Whinshaw’s client certificate."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Whinshaw Depot Communications & Key Register",
      "providerName": "Whinshaw Blood Bikes",
      "description": "Registered Mill Lane depot egress IPs, offline encryption key custody, shift handsets and controller FIDO2 token assignments.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Volunteer Coordinator & Technical Support Emails",
      "providerName": "Whinshaw Blood Bikes",
      "description": "Emails checking Sonia Vellanki’s parcel scam text, Horace Crummock’s August role change and the rejected 03:27 scanner probe.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Alasdair Pethick",
      "role": "Technical Director",
      "organisation": "Spokeward Dispatch Ltd",
      "location": "By telephone from Carlisle",
      "look": {
        "skin": 2,
        "hair": "short",
        "tone": "brown",
        "top": "jumper",
        "colour": "green",
        "specs": "square",
        "beard": "stubble"
      },
      "bio": "Former mountain-rescue radio engineer who writes plain SQL, hates bloated dashboards and keeps his own winter failover checklists.",
      "openingLine": "Morning! Nora’s trustees are quite right to check a 3 a.m. export—ask away and I will walk you through every line of our log.",
      "defaultPinReaction": "I have nothing further to add to that item.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "d05-m03-h",
          "d05-m03-p01",
          "d05-m03-p02"
        ],
        "reaction": "I wrote and signed off on that myself. It stands as written."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Why did svc-night-mirror export all 214 volunteer emergency records at 03:18 on Monday to IP 198.51.100.44 instead of Mill Lane’s fibre IP 203.0.113.18?",
          "response": "Because 198.51.100.44 is Whinshaw’s own standby 4G failover router—allow-list entry #2, which Beryl registered with us in September for winter fibre cuts. When Mill Lane fibre dropped at 02:56, your depot gateway switched to SIM-WHN-02, presented Whinshaw’s own mTLS certificate, and pulled the scheduled encrypted roster locked to your fire-safe YubiKey. Nine minutes later an unauthenticated probe from 192.0.2.91 tried the same URL and was rejected outright by our mTLS gateway.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Alasdair Pethick on the 03:18 Failover Export"
        },
        {
          "id": "p01-q02",
          "prompt": "Why was retired rider badge R-088 active at 01:42 on Sunday, and could Spokeward have exposed a rider’s bank or personal phone details?",
          "response": "Badge R-088 belongs to Horace Crummock, who moved to weekend_controller in August and authenticated with his FIDO2 hardware key from the Mill Lane office. And Spokeward could not leak a bank sort code or private mobile if we tried—our database schema does not even have columns for bank details, patient names or personal phones.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Alasdair Pethick on R-088 and Data Minimisation"
        },
        {
          "id": "p01-q03",
          "prompt": "Why did Rider R-019’s lone-worker GPS beacon go blank for nineteen minutes on Sunday morning without raising an alarm?",
          "response": "Because Kestrel Fell Tunnel and the fell pass have fourteen miles of zero mobile coverage. Our app buffered all nineteen signed GPS points locally, buzzed Sonia’s 15-minute reassurance chime—which she tapped at 00:37—and flushed the whole batch cleanly at 00:41 on clearing the summit, one minute inside the 20-minute controller escalation window.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Alasdair Pethick on the Kestrel Fell Tunnel Buffer"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d01-m02",
            "d01-p02",
            "d02-e04",
            "d02-e05",
            "d02-e06",
            "d03-a21",
            "d03-a22",
            "d03-act1",
            "d04-hdr",
            "d04-r2-c1",
            "d04-r2-c2",
            "d04-r2-c3",
            "d04-r2-c4",
            "d04-r3-c1",
            "d04-r3-c2",
            "d04-r3-c3",
            "d04-r3-c4"
          ],
          "reaction": "Put our log beside Ivor’s handover minutes and Beryl’s register: Openreach cut Mill Lane fibre at 02:55, your own 4G box SIM-WHN-02 (198.51.100.44) authenticated with Whinshaw’s mTLS certificate at 03:18, and the bundle was encrypted to your fire-safe YubiKey. We should probably print the friendly link label next to the IP in our audit export so nobody spills their tea.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Alasdair Pethick shown the 03:18 Export and Failover Record",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Yes, our nightly mirror runs at 03:18 UTC every morning for Whinshaw’s 214 volunteer records—only pre-registered depot endpoints with a valid client certificate can reach it.",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Alasdair Pethick on First Seeing the 03:18 Entry"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d01-m03",
            "d01-p03",
            "d02-e03",
            "d03-a12",
            "d03-a31",
            "d04-r4-c2",
            "d04-r4-c3",
            "d04-r4-c4",
            "d04-r5-c2",
            "d04-r5-c3",
            "d04-r5-c4",
            "d05-m01-p01",
            "d05-m01-p02",
            "d05-m02-p01",
            "d05-m02-p02"
          ],
          "reaction": "Horace’s FIDO2 key logged in from Mill Lane as weekend_controller, and Sonia’s parcel scam hit her personal mobile, which we do not store. Even our test fixtures have zero bank-detail columns.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Alasdair Pethick shown R-088 and the Scam Text"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d01-p04",
            "d02-e01",
            "d02-e02",
            "d03-a11"
          ],
          "reaction": "Kestrel Fell Tunnel has been a signal black hole since mobile phones were invented. Buffering locally, chiming at fifteen minutes and flushing nineteen signed points at the summit is the lone-worker safety design working properly.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Alasdair Pethick shown the 19-Minute Beacon Log"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that controller accounts enforce individual FIDO2 hardware keys and least-privilege roles."
      },
      {
        "id": "c-02",
        "text": "The supplier says that nightly offline emergency rosters are restricted to authorised Whinshaw depot egress IPs with mTLS and client-held encryption."
      },
      {
        "id": "c-03",
        "text": "The supplier says that the lone-worker beacon buffers through rural dead zones and escalates to controllers only after twenty minutes without check-in."
      },
      {
        "id": "c-04",
        "text": "The supplier says that Spokeward stores shift handset numbers and emergency next-of-kin only, with zero volunteer bank details or personal mobiles."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "An unrevoked retired rider’s credentials were used without MFA to download volunteer bank sort codes."
      },
      {
        "id": "e-02",
        "text": "At 03:18 on Monday, svc-night-mirror exported all 214 volunteer emergency records in plaintext to an unauthorised external IP."
      },
      {
        "id": "e-03",
        "text": "The lone-worker safety app silently crashed for nineteen minutes on Sunday morning and lost the rider’s GPS track."
      },
      {
        "id": "e-04",
        "text": "Spokeward leaked a volunteer’s private mobile number and bank sort code to a Royal Mail phishing ring."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Volunteers’ home postcodes and next-of-kin phone numbers could be exposed to an external attacker overnight."
      },
      {
        "id": "m-02",
        "text": "Former riders could still alter NHS hospital consignments or view sensitive banking records."
      },
      {
        "id": "m-03",
        "text": "An injured night rider in a rural dead zone could go missing without any controller escalation."
      },
      {
        "id": "m-04",
        "text": "Volunteers could be targeted with bank-fraud phishing using data stolen from the dispatch platform."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Automatic failover to standby 4G box SIM-WHN-02 is disabled so offline rosters can only ever run over Mill Lane fibre."
    },
    {
      "id": "k-02",
      "text": "Badge R-088 is permanently revoked so retired rider Horace Crummock can no longer sign into the Sunday controller desk."
    },
    {
      "id": "k-03",
      "text": "Live continuous cellular GPS tracking is maintained inside Kestrel Fell Tunnel with zero gaps on the Tarnhead Hospital run."
    },
    {
      "id": "k-04",
      "text": "Routine audit summaries print the friendly depot link label (FIB-WHN-01 or SIM-WHN-02) beside the egress IP address."
    },
    {
      "id": "k-05",
      "text": "Spokeward Dispatch Ltd handles Whinshaw Blood Bikes’ volunteer emergency records responsibly throughout the contract."
    },
    {
      "id": "k-06",
      "text": "Spokeward’s database holds no NHS patient names, volunteer bank sort codes or private mobile numbers, confirmed in writing before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
