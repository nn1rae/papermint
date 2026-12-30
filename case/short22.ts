import type { CaseDefinition } from '../src/engine/types';

export const SHORT_22: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "schedule": {
    "days": [
      "WEDNESDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "brimwick-pouchtally-2028",
  "title": "Four Hundred and Ten Rows to Frankfurt",
  "clientOrganisation": "Tarnstowe Talking News",
  "clientSector": "Charity audio newspaper for 410 blind and partially-sighted listeners",
  "supplierName": "Pouchtally",
  "proposedService": "Pouchtally Dispatch, for studio pouch tracking, local label printing and volunteer sign-ins",
  "dataHeldSummary": "410 blind and partially-sighted listeners: home addresses, visual-impairment exemptions (UK GDPR Article 9) and postal preferences",
  "contractValueSummary": "£660 a year",
  "decisionDeadlineSummary": "Wednesday 29 November 2028, 17:00",
  "briefLeadText": "Four hundred and ten blind and partially-sighted residents depend on our yellow postal pouches every Friday morning, and our register holds their home addresses alongside UK GDPR Article 9 visual-impairment exemptions. Pouchtally has run our studio trial for two weeks at £660 a year, promising that personal data never leaves the UK. Yet every Wednesday at two o’clock our billing summary shows 410 rows sent to a company in Frankfurt. Worse, an engineer in Leeds signed into our studio system for fourteen minutes on Sunday evening while the church hall was locked, and their security certificate carries a different company name altogether. Our committee votes at five. Shall I sign?",
  "managerName": "Muriel Kettleby",
  "managerRole": "Honorary Treasurer",
  "places": [
    {
      "id": "place-01",
      "name": "Tarnstowe Studio",
      "kindLabel": "CHARITY · 410 LISTENERS",
      "city": "Tarnstowe",
      "summary": "Two microphones above the church hall, a USB duplicator, a wicker laundry basket of yellow pouches, and an honorary treasurer who reads every invoice.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Pouchtally",
      "kindLabel": "SUPPLIER · CHARITY AUDIO OPS",
      "city": "Leeds",
      "summary": "Seven people on Wharf Lane building dispatch tools for twelve talking newspapers. Fond of plain tables and short emails.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "policy",
      "id": "doc-01",
      "code": "POL-01",
      "title": "Tarnstowe Studio Pouch & Data Handling Procedure",
      "subtitle": "Operational rules for the November Pouchtally trial",
      "categoryLabel": "PROCEDURE",
      "date": "2 November 2028",
      "author": "Gavin Peebles",
      "docControl": {
        "versionPin": {
          "pinId": "d01-dc1",
          "contextLabel": "POL-01 · Version",
          "text": "Version 2.1, effective 2 November 2028"
        },
        "ownerPin": {
          "pinId": "d01-dc2",
          "contextLabel": "POL-01 · Owner",
          "text": "Gavin Peebles, Studio Manager, Tarnstowe Talking News"
        },
        "reviewCyclePin": {
          "pinId": "d01-dc3",
          "contextLabel": "POL-01 · Review",
          "text": "Reviewed before every AGM and software trial"
        },
        "classificationPin": {
          "pinId": "d01-dc4",
          "contextLabel": "POL-01 · Applies To",
          "text": "All 28 Tarnstowe studio volunteers and external support partners"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Yellow postal pouches and address slips",
          "clauses": [
            {
              "pinId": "d01-s11",
              "contextLabel": "POL-01 · Rule 1.1",
              "text": "1.1 Our 410 reusable yellow plastic pouches carry outer barcodes W-001 to W-410. Returned pouches are emptied into the communal wicker basket each Tuesday and drawn strictly at random for Wednesday’s packing."
            },
            {
              "pinId": "d01-s12",
              "contextLabel": "POL-01 · Rule 1.2",
              "text": "1.2 Listener names, home addresses and visual-impairment exemptions stay solely in the UK-hosted subscriber database and are printed locally onto reversible cardboard address slips by the studio’s thermal printer. The system never records which pouch barcode W-001 to W-410 holds which listener’s slip."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Remote support and break-glass access",
          "clauses": [
            {
              "pinId": "d01-s21",
              "contextLabel": "POL-01 · Rule 2.1",
              "text": "2.1 Pouchtally support engineers hold zero standing access to Tarnstowe’s studio equipment or subscriber database."
            },
            {
              "pinId": "d01-s22",
              "contextLabel": "POL-01 · Rule 2.2",
              "text": "2.2 If studio hardware fails before dispatch, the Studio Manager may approve a one-time 30-minute break-glass token for hardware diagnostics only, with the subscriber database completely masked and the token revoked automatically on sign-out."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d01-v01",
          "contextLabel": "POL-01 · Revision Note",
          "text": "Version 2.1 (2 November 2028): Confirmed communal wicker-basket rotation keeps pouch barcodes unlinked from listener records."
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-02",
      "code": "ORG-02",
      "title": "Pouchtally Team & Service Structure",
      "subtitle": "Legal entity, UK hosting, support desk and franking partner",
      "categoryLabel": "ORG CHART",
      "date": "6 November 2028",
      "author": "Zuleika Mansoor",
      "entityHeaderPin": {
        "pinId": "d02-hdr",
        "contextLabel": "ORG-02 · Legal Entity",
        "text": "Brimwick Audio Services Ltd (Companies House No. 11948203), trading as Pouchtally since April 2026. Registered office: 14 Wharf Lane, Leeds LS1."
      },
      "nodes": [
        {
          "id": "n1",
          "pinId": "d02-n1",
          "contextLabel": "ORG-02 · Founder & Operations Lead",
          "roleTitle": "Founder & Operations Lead",
          "holderName": "Zuleika Mansoor",
          "department": "Leeds HQ",
          "meta": "14 Wharf Lane, Leeds · 7 UK staff",
          "tier": 0
        },
        {
          "id": "n2",
          "pinId": "d02-n2",
          "contextLabel": "ORG-02 · UK Subscriber Vault",
          "roleTitle": "UK Subscriber Hosting",
          "holderName": "Pennine Vault (Manchester)",
          "department": "Infrastructure",
          "meta": "UK-only AES-256 database · UK GDPR DPA signed",
          "parentId": "n1",
          "tier": 1
        },
        {
          "id": "n3",
          "pinId": "d02-n3",
          "contextLabel": "ORG-02 · On-Call Hardware Support",
          "roleTitle": "On-Call Hardware Support",
          "holderName": "Nikhil Bhamra",
          "department": "Leeds Support Desk",
          "meta": "Zero standing access · charity-approved 30-min break-glass only",
          "parentId": "n1",
          "tier": 1
        },
        {
          "id": "n4",
          "pinId": "d02-n4",
          "contextLabel": "ORG-02 · External Franking Partner",
          "roleTitle": "Postage Barcode API",
          "holderName": "Keller-Frankier GmbH",
          "department": "Frankfurt, Germany",
          "meta": "Weekly Articles-for-the-Blind franking barcode service",
          "parentId": "n1",
          "tier": 1
        }
      ],
      "footnotes": [
        {
          "pinId": "d02-f1",
          "contextLabel": "ORG-02 · Footnote 1",
          "text": "Listener names, addresses and Article 9 exemptions never leave Manchester hosting or the charity’s local thermal label printer."
        },
        {
          "pinId": "d02-f2",
          "contextLabel": "ORG-02 · Footnote 2",
          "text": "External security certifications are issued to the registered legal name Brimwick Audio Services Ltd (Co. No. 11948203)."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-03",
      "code": "MAIL-03",
      "title": "Emails About the November Trial",
      "subtitle": "Tarnstowe Talking News and Pouchtally",
      "categoryLabel": "EMAIL",
      "date": "28 November 2028",
      "author": "Muriel Kettleby",
      "messages": [
        {
          "messageId": "m01",
          "from": "Muriel Kettleby, Honorary Treasurer",
          "to": "Zuleika Mansoor, Pouchtally",
          "sentAt": "27 November 2028, 09:10",
          "subject": "410 rows to Frankfurt, Sunday’s login and your certificate",
          "headerPin": {
            "pinId": "d03-m01-h",
            "contextLabel": "MAIL-03 · Email 1 Heading",
            "text": "Muriel Kettleby, Honorary Treasurer to Zuleika Mansoor, Pouchtally, 27 November 2028, 09:10. Subject: 410 rows to Frankfurt, Sunday’s login and your certificate"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m01-p01",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 1",
              "text": "Miss Mansoor — Every Wednesday at 14:00, our trial billing sheet shows 410 rows sent to franking.keller-frankier.example in Frankfurt. Four hundred and ten is our exact number of blind and partially-sighted listeners, whose addresses and Article 9 exemptions you promised would stay in the UK."
            },
            {
              "pinId": "d03-m01-p02",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 2",
              "text": "In addition, n.bhamra logged into our studio system from Leeds for fourteen minutes on Sunday 26 November (20:06 to 20:20) while the church hall was locked."
            },
            {
              "pinId": "d03-m01-p03",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 3",
              "text": "Finally, your security certificate is made out to Brimwick Audio Services Ltd rather than Pouchtally. Please explain before Wednesday."
            }
          ],
          "signature": "Muriel Kettleby, Honorary Treasurer"
        },
        {
          "messageId": "m02",
          "from": "Zuleika Mansoor, Pouchtally",
          "to": "Muriel Kettleby, Honorary Treasurer",
          "sentAt": "27 November 2028, 10:45",
          "subject": "RE: 410 rows to Frankfurt, Sunday’s login and your certificate",
          "headerPin": {
            "pinId": "d03-m02-h",
            "contextLabel": "MAIL-03 · Email 2 Heading",
            "text": "Zuleika Mansoor, Pouchtally to Muriel Kettleby, Honorary Treasurer, 27 November 2028, 10:45. Subject: RE: 410 rows to Frankfurt, Sunday’s login and your certificate"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m02-p01",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 1",
              "text": "Mrs Kettleby — Every one of those three points is sensible to check. Our outbound franking and break-glass schedule, along with our ISO certificate, are ready for your analyst to inspect in full."
            },
            {
              "pinId": "d03-m02-p02",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 2",
              "text": "I am at my desk in Leeds all Wednesday morning if your analyst wishes to ring and go through the figures aloud."
            }
          ],
          "signature": "Zuleika Mansoor, Founder & Operations Lead"
        },
        {
          "messageId": "m03",
          "from": "Gavin Peebles, Studio Manager",
          "to": "Muriel Kettleby, Honorary Treasurer",
          "sentAt": "27 November 2028, 12:20",
          "subject": "Confession about Sunday evening",
          "headerPin": {
            "pinId": "d03-m03-h",
            "contextLabel": "MAIL-03 · Email 3 Heading",
            "text": "Gavin Peebles, Studio Manager to Muriel Kettleby, Honorary Treasurer, 27 November 2028, 12:20. Subject: Confession about Sunday evening"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m03-p01",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 1",
              "text": "My fault completely, Muriel! I knocked half a mug of tea beside USB duplicator bank 3 on Saturday, and when it threw a drive-controller fault on Sunday night I raised Ticket #884 at 20:04 and clicked Approve on my phone for Nikhil’s 30-minute break-glass hardware check. He cleared bank 3 in fourteen minutes, so Monday’s recording went ahead on time."
            }
          ],
          "signature": "Gavin"
        },
        {
          "messageId": "m04",
          "from": "Enid Throstle, Volunteer Packer",
          "to": "Muriel Kettleby, Honorary Treasurer",
          "sentAt": "28 November 2028, 08:50",
          "subject": "Tuesday pouch basket (and W-114)",
          "headerPin": {
            "pinId": "d03-m04-h",
            "contextLabel": "MAIL-03 · Email 4 Heading",
            "text": "Enid Throstle, Volunteer Packer to Muriel Kettleby, Honorary Treasurer, 28 November 2028, 08:50. Subject: Tuesday pouch basket (and W-114)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m04-p01",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 1",
              "text": "All 410 returned yellow wallets are tipped into the wicker laundry basket and wiped clean for tomorrow’s packing. Somebody left a wrapped peppermint in W-114 again—the third time since harvest, and because nobody records who gets which wallet number, the culprit remains at large."
            }
          ],
          "signature": "Enid"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "REG-04",
      "title": "Outbound Franking Payload & Break-Glass Schedule",
      "subtitle": "Tarnstowe trial network & support records, 15 to 27 November 2028",
      "categoryLabel": "ACCESS SCHEDULE",
      "date": "28 November 2028",
      "author": "Pouchtally",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "REG-04 · Heading",
        "text": "Outbound payload fields transmitted to franking.keller-frankier.example (203.0.113.40), local print runs and Leeds support sessions during the Tarnstowe trial."
      },
      "columns": [
        "Time",
        "Event",
        "Endpoint / Actor",
        "Payload fields & outcome"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "REG-04 · Row 01 Time",
              "text": "Wed 15 Nov, 14:00"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "REG-04 · Row 01 Event",
              "text": "WEEKLY-FRANK"
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "REG-04 · Row 01 Endpoint",
              "text": "franking.keller-frankier.example (Frankfurt)"
            },
            {
              "pinId": "d04-w01-c4",
              "contextLabel": "REG-04 · Row 01 Payload",
              "text": "410 rows · Fields sent: wallet_tag (W-001..W-410), weight_g (85), tariff (ARTICLES_FOR_BLIND). Returned 410 Royal Mail franking barcodes."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "REG-04 · Row 02 Time",
              "text": "Wed 15 Nov, 14:15"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "REG-04 · Row 02 Event",
              "text": "LOCAL-PRINT"
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "REG-04 · Row 02 Endpoint",
              "text": "Studio thermal printer (Tarnstowe, UK)"
            },
            {
              "pinId": "d04-w02-c4",
              "contextLabel": "REG-04 · Row 02 Payload",
              "text": "410 reversible cardboard address slips printed directly from Pennine Vault Manchester (10.24.4.12); zero external calls."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "REG-04 · Row 03 Time",
              "text": "Wed 22 Nov, 14:00"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "REG-04 · Row 03 Event",
              "text": "WEEKLY-FRANK"
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "REG-04 · Row 03 Endpoint",
              "text": "franking.keller-frankier.example (Frankfurt)"
            },
            {
              "pinId": "d04-w03-c4",
              "contextLabel": "REG-04 · Row 03 Payload",
              "text": "410 rows · Fields sent: wallet_tag (W-001..W-410), weight_g (85), tariff (ARTICLES_FOR_BLIND). Returned 410 Royal Mail franking barcodes."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "REG-04 · Row 04 Time",
              "text": "Wed 22 Nov, 14:15"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "REG-04 · Row 04 Event",
              "text": "LOCAL-PRINT"
            },
            {
              "pinId": "d04-w04-c3",
              "contextLabel": "REG-04 · Row 04 Endpoint",
              "text": "Studio thermal printer (Tarnstowe, UK)"
            },
            {
              "pinId": "d04-w04-c4",
              "contextLabel": "REG-04 · Row 04 Payload",
              "text": "410 reversible cardboard address slips printed directly from Pennine Vault Manchester (10.24.4.12); zero external calls."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d04-w05-c1",
              "contextLabel": "REG-04 · Row 05 Time",
              "text": "Sun 26 Nov, 20:04"
            },
            {
              "pinId": "d04-w05-c2",
              "contextLabel": "REG-04 · Row 05 Event",
              "text": "TICKET-884"
            },
            {
              "pinId": "d04-w05-c3",
              "contextLabel": "REG-04 · Row 05 Actor",
              "text": "Gavin Peebles (Studio Manager)"
            },
            {
              "pinId": "d04-w05-c4",
              "contextLabel": "REG-04 · Row 05 Detail",
              "text": "Approved 30-minute break-glass token #BG-419 for n.bhamra (USB duplicator diagnostics). Subscriber DB scope: MASKED (DENIED)."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d04-w06-c1",
              "contextLabel": "REG-04 · Row 06 Time",
              "text": "Sun 26 Nov, 20:06–20:20"
            },
            {
              "pinId": "d04-w06-c2",
              "contextLabel": "REG-04 · Row 06 Event",
              "text": "BREAK-GLASS"
            },
            {
              "pinId": "d04-w06-c3",
              "contextLabel": "REG-04 · Row 06 Actor",
              "text": "n.bhamra (Leeds Support Desk)"
            },
            {
              "pinId": "d04-w06-c4",
              "contextLabel": "REG-04 · Row 06 Detail",
              "text": "14-minute session on USB duplicator bank 3; cleared drive-controller fault; signed out at 20:20 (token revoked). Listener records viewed: 0 of 410."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d04-w07-c1",
              "contextLabel": "REG-04 · Row 07 Time",
              "text": "Sun 26 Nov, 20:21"
            },
            {
              "pinId": "d04-w07-c2",
              "contextLabel": "REG-04 · Row 07 Event",
              "text": "AUTH-CHECK"
            },
            {
              "pinId": "d04-w07-c3",
              "contextLabel": "REG-04 · Row 07 Actor",
              "text": "n.bhamra (Leeds Support Desk)"
            },
            {
              "pinId": "d04-w07-c4",
              "contextLabel": "REG-04 · Row 07 Detail",
              "text": "Token #BG-419 confirmed revoked; standing vendor access remains disabled."
            }
          ]
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-05",
      "code": "CERT-05",
      "title": "ISO/IEC 27001:2022 Information Security Certificate",
      "subtitle": "Independent UKAS-accredited assurance record",
      "categoryLabel": "CERTIFICATE",
      "date": "17 March 2028",
      "author": "Caldercrest Assurance Ltd",
      "issuerName": "Caldercrest Assurance Ltd",
      "standardTitle": "ISO/IEC 27001:2022 Information Security Management System",
      "certificateNumberPin": {
        "pinId": "d05-cert",
        "contextLabel": "CERT-05 · Certificate Number",
        "text": "Certificate No. CA-UK-27001-88412 · Surveillance audit completed Thursday 12 October 2028 with 0 non-conformities."
      },
      "registeredEntityPin": {
        "pinId": "d05-ent",
        "contextLabel": "CERT-05 · Certified Legal Entity",
        "text": "Brimwick Audio Services Ltd (Companies House No. 11948203), trading as Pouchtally."
      },
      "scopeStatementPin": {
        "pinId": "d05-scope",
        "contextLabel": "CERT-05 · Certified Scope",
        "text": "Design, UK hosting and support of the Pouchtally Dispatch platform for charity talking newspapers, including local-only personal data printing and masked break-glass diagnostics."
      },
      "coveredLocationsPin": {
        "pinId": "d05-loc",
        "contextLabel": "CERT-05 · Covered Sites",
        "text": "14 Wharf Lane, Leeds LS1 (HQ & Support Desk) and Pennine Vault Data Centre, Manchester (UK primary & encrypted UK backup)."
      },
      "validityDatesPin": {
        "pinId": "d05-valid",
        "contextLabel": "CERT-05 · Validity",
        "text": "Issued Friday 17 March 2028 · Valid until 16 March 2031."
      },
      "accreditationNotePin": {
        "pinId": "d05-acc",
        "contextLabel": "CERT-05 · Assessor Verification Note",
        "text": "UKAS-accredited certification body No. 4912. Outbound franking integration audited and confirmed to transmit wallet tags and weight bands only."
      },
      "signatory": "Ivor Bramhall, Lead Assessor, Caldercrest Assurance Ltd"
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Outbound franking payload & break-glass schedule",
      "providerName": "Pouchtally",
      "description": "Exact fields sent to Frankfurt on 15 and 22 November, local print runs, and the full Sunday break-glass access record.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "ISO/IEC 27001:2022 information security certificate",
      "providerName": "Caldercrest Assurance Ltd",
      "description": "Independent UKAS-accredited certificate showing legal entity, Companies House number, audited scope and surveillance result.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Zuleika Mansoor",
      "role": "Founder & Operations Lead",
      "organisation": "Pouchtally",
      "location": "By telephone from Leeds",
      "look": {
        "skin": 4,
        "hair": "waves",
        "tone": "black",
        "top": "cardigan",
        "colour": "mint",
        "specs": "round",
        "extra": "earrings"
      },
      "bio": "Former BBC local radio engineer who built Pouchtally after volunteering for her grandfather’s talking newspaper in Bradford.",
      "openingLine": "Hello! Muriel is quite right to ask awkward questions on behalf of 410 listeners—fire away and I will show you every table we keep.",
      "defaultPinReaction": "I have nothing further to add to that item.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "d03-m02-h",
          "d03-m02-p01",
          "d03-m02-p02"
        ],
        "reaction": "I wrote that myself. It stands as written."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Why are 410 rows sent every Wednesday to Keller-Frankier in Frankfurt when you promised listeners’ personal data stays in the UK?",
          "response": "Because not a single listener’s name, address, postcode or exemption is in those 410 rows. We only send the plastic wallet tag—W-001 to W-410—an 85-gram weight and the Articles-for-the-Blind tariff so Frankfurt sends back Royal Mail franking barcodes. And because Tarnstowe tips all 410 wallets into a wicker basket and draws them at random without ever linking a wallet number to a listener in the database, those tags are not even pseudonymised personal data.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Zuleika Mansoor on the Frankfurt Transfer"
        },
        {
          "id": "p01-q02",
          "prompt": "Why did Nikhil Bhamra sign into Tarnstowe’s studio system for fourteen minutes on Sunday evening?",
          "response": "Gavin spilled tea near USB duplicator bank 3 on Saturday and raised Ticket #884 at 20:04 on Sunday night so Monday’s recording could go ahead. He approved a 30-minute break-glass token on his mobile; Nikhil cleared the drive-controller fault between 20:06 and 20:20 with the subscriber database completely masked, viewed zero listener records, and his token expired when he logged out.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Zuleika Mansoor on Sunday’s Support Session"
        },
        {
          "id": "p01-q03",
          "prompt": "Why does the security certificate carry the name Brimwick Audio Services Ltd instead of Pouchtally?",
          "response": "Brimwick Audio Services Ltd—Companies House number 11948203—is our registered company name. We started trading as Pouchtally in April 2026 because nobody could spell Brimwick over the phone. Both our org chart and Caldercrest’s certificate carry the exact same company number, and the certificate explicitly covers Pouchtally Dispatch through March 2031.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Zuleika Mansoor on the Certificate Name"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d01-s11",
            "d01-s12",
            "d02-n4",
            "d03-m01-p01",
            "d03-m04-p01",
            "d04-w01-c4",
            "d04-w03-c4"
          ],
          "reaction": "Read our outbound franking schedule beside Tarnstowe’s own pouch procedure: Frankfurt gets W-001 to W-410, 85 grams and Articles-for-the-Blind, and nobody—not even Tarnstowe—tracks which plastic pouch goes to which listener. All 410 names and addresses print locally in the church hall from Manchester.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Zuleika Mansoor shown the Frankfurt Payload and Pouch Rule",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Yes, Keller-Frankier in Frankfurt handles our weekly 410-item franking barcode batch every Wednesday at 14:00—we list them openly on our structure sheet.",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Zuleika Mansoor on First Seeing the Frankfurt Batch"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d01-s21",
            "d01-s22",
            "d03-m01-p02",
            "d03-m03-p01",
            "d04-w05-c4",
            "d04-w06-c4",
            "d04-w07-c4"
          ],
          "reaction": "Ticket #884 approved by Gavin at 20:04, fourteen minutes clearing the bank-3 drive controller, subscriber database masked, zero listener rows touched, token dead at 20:20. I did suggest moving his mug onto the filing cabinet.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Zuleika Mansoor shown Sunday’s Break-Glass Log"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-hdr",
            "d02-f2",
            "d03-m01-p03",
            "d05-ent",
            "d05-cert"
          ],
          "reaction": "Company number 11948203 on both sheets, same Leeds wharf address, and zero non-conformities at October’s surveillance audit. We just trade as Pouchtally so volunteers don’t have to spell Brimwick.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Zuleika Mansoor shown the Certificate Entity Name"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that Pouchtally Dispatch is covered by an active UKAS-accredited ISO 27001 certificate."
      },
      {
        "id": "c-02",
        "text": "The supplier says that engineers hold zero standing access and can connect only with Studio Manager approval and masked subscriber records."
      },
      {
        "id": "c-03",
        "text": "The supplier says that listener names, addresses and Article 9 visual-impairment exemptions never leave the UK."
      },
      {
        "id": "c-04",
        "text": "The supplier says that weekly address slips print locally at the studio from Manchester hosting."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "An engineer used standing vendor credentials on Sunday evening to view listener records while the hall was locked."
      },
      {
        "id": "e-02",
        "text": "The security certificate belongs to an unrelated company and does not cover Pouchtally Dispatch."
      },
      {
        "id": "e-03",
        "text": "Weekly label printing was routed through an overseas printer outside Manchester and Tarnstowe."
      },
      {
        "id": "e-04",
        "text": "Weekly exports sent 410 blind listeners’ addresses and disability details to Keller-Frankier in Frankfurt."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Listener names, addresses and UK GDPR Article 9 disability exemptions could be transferred unlawfully outside the UK."
      },
      {
        "id": "m-02",
        "text": "Support staff could browse vulnerable residents’ home addresses without the charity’s knowledge."
      },
      {
        "id": "m-03",
        "text": "The charity could rely on a borrowed certificate that never audited the studio platform."
      },
      {
        "id": "m-04",
        "text": "Weekly audio editions could be delayed if overseas label printing failed."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Brimwick Audio Services Ltd re-registers its ISO 27001 certificate under the Pouchtally trading name before we sign."
    },
    {
      "id": "k-02",
      "text": "Keller-Frankier’s weekly franking call is turned off so volunteers hand-stamp all 410 yellow pouches each Wednesday."
    },
    {
      "id": "k-03",
      "text": "No Pouchtally engineer holds standing access to Tarnstowe’s subscriber records, confirmed in writing before we sign."
    },
    {
      "id": "k-04",
      "text": "Pouchtally handles blind and partially-sighted listeners’ personal details with appropriate sensitivity."
    },
    {
      "id": "k-05",
      "text": "Remote break-glass support is permanently disabled, including for studio hardware faults approved by the Studio Manager."
    },
    {
      "id": "k-06",
      "text": "Weekly billing summaries display the exported field list alongside the row count so committee members can see zero personal fields are included."
    }
  ],
  "encodedSolution": "dd1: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"
};
