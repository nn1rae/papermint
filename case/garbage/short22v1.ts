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
  "briefLeadText": "The brass plate on the church hall says we’re open to visitors on Mondays and Wednesdays. According to the bill we also had a visitor at eight on Sunday evening, from Leeds. We’re trying Pouchtally at £660 a year. I’ve got 410 listeners, 410 rows going to Frankfurt every Wednesday and a security certificate in somebody else’s name. I need to know who can see the addresses on those yellow pouches. We can still do Friday’s post by hand if we have to. The committee meets at five.",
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
              "text": "1.2 Address slips print in the studio from Manchester. The local printer saves a picture of each finished slip, including name, address and exemption, in Tray B for seven days for reprints. No record pairs a listener with a wallet number."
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
              "text": "2.2 Only the Studio Manager may issue a 30-minute support pass. Permit hardware checks only. Mask the subscriber database, keep slip previews for studio volunteers alone and revoke the pass on sign-out."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d01-v01",
          "contextLabel": "POL-01 · Revision Note",
          "text": "Version 2.1 (2 November 2028). Tray B replaces the file of spare slips. The wicker basket remains in use."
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
          "meta": "On approval · Bench Plus · 30 minutes",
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
          "meta": "Wallet tag, weight and tariff only · weekly",
          "parentId": "n1",
          "tier": 1
        }
      ],
      "footnotes": [
        {
          "pinId": "d02-f1",
          "contextLabel": "ORG-02 · Footnote 1",
          "text": "Support cannot see subscriber details. The Manchester database is masked for both support grades. Bench checks hardware. Bench Plus also permits viewing the contents of Tray B on the studio printer."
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
              "text": "Nikhil’s username appears on our Sunday sheet, 20:06 to 20:20, with “Bench Plus” in the margin. What did he need at that hour?"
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
              "text": "Mrs Kettleby, the Frankfurt file is the same three columns every week. Neither support grade gets a name or an address. I’ve put the access schedule and our certificate aside for you."
            },
            {
              "pinId": "d03-m02-p02",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 2",
              "text": "You can have plain Bench at the same price. It does the drive checks too. I can restrict the studio to that grade and run a trial with dummy slips on Wednesday afternoon if you’d like to watch from the hall."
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
              "text": "That was me, Muriel. Tea beside the third duplicator on Saturday, drive fault on Sunday. I authorised a hardware check at 20:04, ticket 884. The receipt says Bench Plus, same as the pre-selected box. He had the bank running in fourteen minutes. I’ve moved my mug."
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
              "text": "All 410 wallets back in the basket. I’ve printed a replacement slip from Tray B for the lady whose address smudged last Wednesday. You can read the whole thing on the screen. Another peppermint in W-114. Until we start keeping a list of who gets which pouch I shall have to thank everybody."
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
              "text": "410 slips from Manchester printed locally. Tray B stored 410 previews. Purge due 22 Nov at 14:15. External calls: 0."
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
              "text": "Previous run purged. 410 new slips from Manchester printed locally. Tray B stored 410 previews until 29 Nov at 14:15. External calls: 0."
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
              "text": "Gavin approved 30 minutes for USB diagnostics. Pass BG-419 issued to n.bhamra with default profile BENCH PLUS. Subscriber database: DENY."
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
              "text": "USB bank 3 reset. Tray B preview permission: READ. Previews opened: 0. Database reads: 0. Signed out at 20:20."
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
              "text": "BG-419 revoked at sign-out. No standing access. New pass default: BENCH PLUS. Other available profile: BENCH (hardware only)."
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
      "date": "12 October 2028",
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
        "text": "Design, UK hosting and support of Pouchtally Dispatch for charity talking newspapers, including local printing and access management."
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
        "text": "UKAS-accredited certification body No. 4912. Franking fields sampled in October were wallet number, weight and tariff. Individual studio profiles are set on installation."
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
      "description": "Frankfurt fields and print jobs for both Wednesdays, the support pass issued on Sunday and the session record.",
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
          "response": "The wallet number buys us a postage mark. We send it with the weight and tariff. Enid can put any slip in any pouch once she’s printed them. I’ve seen her do it with a dozen still in the basket and the postman at the door.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Zuleika Mansoor on the Frankfurt Transfer"
        },
        {
          "id": "p01-q02",
          "prompt": "What permissions came with the pass Gavin issued on Sunday?",
          "response": "Bench Plus, half an hour, database masked. I told Muriel he couldn’t see a listener’s details. What he actually did was reset a drive. We keep a count of every preview somebody opens.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Zuleika Mansoor on Sunday’s Support Session"
        },
        {
          "id": "p01-q03",
          "prompt": "Why does the security certificate carry the name Brimwick Audio Services Ltd instead of Pouchtally?",
          "response": "The company number is 11948203. Brimwick Audio Services is the name on the register and Pouchtally is what we answer the telephone to. The assessor came back in October, before we fitted the kit at Tarnstowe.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Zuleika Mansoor on the Certificate Name"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d01-s11",
            "d02-n4",
            "d03-m01-p01",
            "d04-w01-c4",
            "d04-w03-c4"
          ],
          "reaction": "Read our outbound franking schedule beside Tarnstowe’s own pouch procedure: Frankfurt gets W-001 to W-410, 85 grams and Articles-for-the-Blind, and nobody—not even Tarnstowe—tracks which plastic pouch goes to which listener. All 410 names and addresses print locally in the church hall from Manchester.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Zuleika Mansoor shown the Frankfurt Payload and Pouch Rule"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d01-s21",
            "d01-s22",
            "d02-n3",
            "d02-f1",
            "d03-m01-p02",
            "d03-m02-p01",
            "d03-m02-p02",
            "d03-m03-p01",
            "d04-w04-c4",
            "d04-w05-c4",
            "d04-w06-c4",
            "d04-w07-c4",
            "d01-s12",
            "d03-m04-p01",
            "d01-v01"
          ],
          "reaction": "I was thinking of the Manchester screen. Plus lets you look at the printer’s own copies as well. His count was zero. I can limit Tarnstowe to plain Bench and show Gavin exactly what comes up when we try to open a test slip.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Zuleika Mansoor shown Sunday’s Break-Glass Log",
          "early": {
            "questionId": "p01-q02",
            "reaction": "We keep the pass receipt with the job number. I can talk you through how we issue them.",
            "reactionPinId": "p01-r02-early",
            "reactionContextLabel": "INT · Zuleika Mansoor on support paperwork"
          }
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
          "reaction": "Same number on the register and the certificate. The assessor saw the platform in October. Your particular installation came later.",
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
        "text": "The supplier says engineers cannot see listener details during authorised hardware checks."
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
        "text": "Sunday’s pass included permission to view saved address slips despite the database mask."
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
        "text": "Frankfurt could receive names and disability details in the weekly postage file."
      },
      {
        "id": "m-02",
        "text": "An engineer could read home addresses and exemption details during a routine repair."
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
      "text": "Brimwick obtains a replacement certificate in the trading name before signature."
    },
    {
      "id": "k-02",
      "text": "Gavin witnesses a new support pass being refused access to both a dummy slip and the database before signature."
    },
    {
      "id": "k-03",
      "text": "Pouchtally gives the charity a settings export before signature showing Tarnstowe is restricted to the basic Bench grade."
    },
    {
      "id": "k-04",
      "text": "The committee receives a repair log showing a drive reset under Bench with Tray B access denied before signature."
    },
    {
      "id": "k-05",
      "text": "The engineer signs a promise to respect listener privacy before each support visit."
    },
    {
      "id": "k-06",
      "text": "The treasurer signs off a sample Frankfurt payload before each Wednesday run."
    }
  ],
  "encodedSolution": "dd1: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"
};
