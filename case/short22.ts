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
