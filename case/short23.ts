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
          "pinId": "d02-e08",
          "contextLabel": "LOG-02 · Row 01",
          "timestamp": "2028-12-03 00:21:08",
          "actor": "beacon:R-019",
          "sourceIp": "10.40.2.19",
          "action": "POSITION",
          "target": "A6184",
          "outcome": "OK",
          "detail": "Signed point received. Queue 0."
        },
        {
          "pinId": "d02-e01",
          "contextLabel": "LOG-02 · Row 02",
          "timestamp": "2028-12-03 00:22:08",
          "actor": "beacon:R-019",
          "sourceIp": "10.40.2.19",
          "action": "SIGNAL_LOST",
          "target": "A6184 Kestrel Fell Tunnel",
          "outcome": "BUFFERED",
          "detail": "Carrier lost · local signed GPS buffer active · rider chime 15 min · controller escalation 20 min"
        },
        {
          "pinId": "d02-e02",
          "contextLabel": "LOG-02 · Row 03",
          "timestamp": "2028-12-03 00:41:14",
          "actor": "beacon:R-019",
          "sourceIp": "10.40.2.19",
          "action": "BATCH_FLUSH",
          "target": "A6184 Tarnhead Summit",
          "outcome": "OK",
          "detail": "19 signed one-minute GPS points uploaded · rider chime acknowledged 00:37 · escalation threshold 20 min, not reached"
        },
        {
          "pinId": "d02-e09",
          "contextLabel": "LOG-02 · Row 04",
          "timestamp": "2028-12-03 00:42:14",
          "actor": "beacon:R-019",
          "sourceIp": "10.40.2.19",
          "action": "POSITION",
          "target": "A6184",
          "outcome": "OK",
          "detail": "Signed point received. Queue 0."
        },
        {
          "pinId": "d02-e03",
          "contextLabel": "LOG-02 · Row 05",
          "timestamp": "2028-12-03 01:42:33",
          "actor": "badge:R-088",
          "sourceIp": "203.0.113.18",
          "action": "CONSIGNMENT_CLOSE",
          "target": "NHS-4419",
          "outcome": "OK",
          "detail": "weekend_controller · FIDO2 key #WHN-088 verified · fields: consignment code, shift handset · bank and patient fields 0"
        },
        {
          "pinId": "d02-e10",
          "contextLabel": "LOG-02 · Row 06",
          "timestamp": "2028-12-04 02:50:02",
          "actor": "depot-sync-01",
          "sourceIp": "203.0.113.18",
          "action": "HEARTBEAT",
          "target": "whinshaw-depot-gw",
          "outcome": "OK",
          "detail": "Primary WAN. Latency 27 ms."
        },
        {
          "pinId": "d02-e04",
          "contextLabel": "LOG-02 · Row 07",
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
          "contextLabel": "LOG-02 · Row 08",
          "timestamp": "2028-12-04 03:18:11",
          "actor": "svc-night-mirror",
          "sourceIp": "198.51.100.44",
          "action": "GET /api/v2/riders/emergency-roster",
          "target": "whinshaw-roster-mirror",
          "outcome": "200 OK",
          "detail": "214 rows · ciphertext (age key_id=WHN-OFFLINE-2028, SHA-256 9f4c...b201) · mTLS CN=depot-sync-01.whinshaw-bloodbikes.example verified · allow-list entry #2"
        },
        {
          "pinId": "d02-e06",
          "contextLabel": "LOG-02 · Row 09",
          "timestamp": "2028-12-04 03:27:49",
          "actor": "anonymous",
          "sourceIp": "192.0.2.91",
          "action": "GET /api/v2/riders/emergency-roster",
          "target": "whinshaw-roster-mirror",
          "outcome": "403 DENY",
          "detail": "mTLS gateway · depot allow-list match none · valid client certificate absent"
        },
        {
          "pinId": "d02-e07",
          "contextLabel": "LOG-02 · Row 10",
          "timestamp": "2028-12-04 04:42:19",
          "actor": "depot-sync-01",
          "sourceIp": "203.0.113.18",
          "action": "HEARTBEAT_RESTORED",
          "target": "whinshaw-depot-gw",
          "outcome": "OK",
          "detail": "Primary depot WAN 203.0.113.18 restored; failover link returned to standby."
        },
        {
          "pinId": "d02-e11",
          "contextLabel": "LOG-02 · Row 11",
          "timestamp": "2028-12-04 04:45:02",
          "actor": "depot-sync-01",
          "sourceIp": "203.0.113.18",
          "action": "HEARTBEAT",
          "target": "whinshaw-depot-gw",
          "outcome": "OK",
          "detail": "Primary WAN. Latency 24 ms."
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
