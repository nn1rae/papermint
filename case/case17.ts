import type { CaseDefinition } from '../src/engine/types';

export const CASE_17: CaseDefinition = {
  "id": "marrowbeck-cradlebell-2028",
  "title": "Before the Copper Goes",
  "clientOrganisation": "Marrowbeck Careline Trust",
  "clientSector": "Rural community telecare & emergency pendant alarms, 1,140 residents",
  "supplierName": "Hearthcall Ltd",
  "proposedService": "Cradlebell: digital home alarm hubs, neck pendants, 24/7 alarm receiving and call-handling platform",
  "dataHeldSummary": "Names, home addresses, medical alert notes, GP contacts, front-door key-safe codes and alarm call recordings for 1,140 mostly housebound residents",
  "contractValueSummary": "£138,000 over three years (plus £28,500 one-off hub supply and installation)",
  "decisionDeadlineSummary": "Friday 8 December 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "The copper exchange at Marrowbeck closes at the end of January, and with it go the eighteen lines that have carried our emergency pendants since 1994. Our only national bidder walked away last week because eleven hundred scattered cottages were beneath its minimum patch. Hearthcall Ltd, twenty miles down the road in Thornrigg, answers a live test call in eleven seconds and can start fitting digital hubs on Monday. The trustees want to know whether to sign, sign with firm strings attached, or hold the line on a winter deferral while we start again.",
  "managerName": "Brenda Tattershall",
  "managerRole": "Chief Officer, Marrowbeck Careline Trust",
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
      "09:00 MORNING",
      "13:00 AFTERNOON",
      "17:00 EVENING"
    ],
    "finalDayLabels": ["09:00 MORNING", "13:00 AFTERNOON", "16:30 EVENING"]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The Old Dispensary",
      "kindLabel": "TRUST OFFICE · SWITCHBOARD",
      "city": "Market Hill, Marrowbeck",
      "summary": "Eighteen copper lines, a 1994 switchboard, two kettles and Derek Pillington’s index-card cabinet.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "Garsbeck Dale & Stonerigg Clough",
      "kindLabel": "FOURTEEN PARISHES · 1,140 HOMES",
      "city": "Upper Marrowbeck",
      "summary": "Steep limestone valleys, stone walls three feet thick and patchy masts whenever the mist comes down.",
      "tileAccent": "mint"
    },
    {
      "id": "place-03",
      "name": "Unit 7, Ironworks Yard",
      "kindLabel": "SUPPLIER · CONTROL CENTRE",
      "city": "Thornrigg",
      "summary": "Twenty-six staff, a clean bench workshop, six operator desks and a pallet bay by the shutter.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Kendal Annex",
      "kindLabel": "STANDBY DESK · GENERATOR",
      "city": "Station Approach, Kendal",
      "summary": "Four standby consoles behind a double fire door, tested live in October’s gale.",
      "tileAccent": "amber"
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
      "title": "Before the Copper Goes",
      "subtitle": "Instruction to our risk analyst — please read first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "4 Dec 2028",
      "author": "Brenda Tattershall",
      "fromRole": "Chief Officer, Marrowbeck Careline Trust",
      "toRole": "External Risk Analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Hearthcall Ltd (Co. No. 12487619), Unit 7, Ironworks Yard, Thornrigg MB9 4PL"
          }
        },
        {
          "label": "Proposed service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Cradlebell digital telecare hubs (1,140 units), neck pendants and 24/7 alarm receiving"
          }
        },
        {
          "label": "Contract value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£138,000 over 3 years plus £28,500 hub supply and installation"
          }
        },
        {
          "label": "Hard cutover date",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Exchange closure",
            "text": "Marrowbeck PSTN exchange (EX-MBK-01) closes permanently on Monday 29 January 2029 (8 weeks away; 7 weeks from installation start)"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · Background",
          "text": "Marrowbeck Careline Trust looks after 1,140 mostly elderly or housebound residents across Marrowbeck and fourteen outlying valley parishes. Every home carries a pull-cord or neck pendant linked to our 1994 analogue switchboard in the Old Dispensary. When the copper exchange closes on 29 January 2029, those analogue lines stop carrying alarm tones cleanly."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · Procurement position",
          "text": "Only two firms bid for our digital replacement. Last Monday, 27 November, Bramberstone National Telecare plc withdrew its tender because 1,140 rural connections fell beneath its 5,000-unit regional floor. Running a fresh tender takes at least twenty weeks, pushing any new contract past April 2029."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · Fallback option",
          "text": "If we reject Hearthcall Ltd this Friday, our only stopgap is an emergency PSTN deferral request to the network operator—which is capped at eight weeks, not guaranteed, and covers only 820 lines on intact cabinets—paired with a daily volunteer telephone and warden knock-up rota for the remaining 320 residents through February."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · Scope of review",
          "text": "Hearthcall’s live trial looked brisk: eleven seconds average answer time and courteous operators. Even so, trustees noticed a few oddities in last week’s steering minutes—a Tuesday morning disconnect spike, an unanswered 02:11 alert at Flat 12, and a departed staff member’s username still turning up on spring change tickets. Check what holds up and what does not. Tell us plainly whether to approve, attach specific checkable conditions before cutover, or refuse and take the winter deferral."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-01",
      "title": "Supplier Security & Resilience Questionnaire",
      "subtitle": "Completed for Marrowbeck Careline Trust — Cradlebell Platform",
      "categoryLabel": "VENDOR SAQ",
      "date": "24 Nov 2028",
      "author": "Callum Riggall",
      "respondentOrg": "Hearthcall Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Attestation",
        "text": "I confirm that the answers below accurately represent the Cradlebell hardware, network, data-handling and operational controls offered to Marrowbeck Careline Trust. — Callum Riggall, Managing Director, Hearthcall Ltd, 24 November 2028."
      },
      "rows": [
        {
          "rowId": "r1",
          "refCode": "Q1.1",
          "domain": "Encryption & Alarm Transport",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ Q1.1 · Question",
            "text": "How are live alarm signals and resident status messages protected between home hubs and the control centre?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ Q1.1 · Answer",
            "text": "TLS 1.3 with mutual certificate pinning on every hub connection."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ Q1.1 · Commentary",
            "text": "Independently verified during our September 2028 CREST penetration test by Wrenfield Cyber Testing Ltd."
          }
        },
        {
          "rowId": "r2",
          "refCode": "Q2.3",
          "domain": "Voice Recording & Privacy",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ Q2.3 · Question",
            "text": "Where are alarm call recordings and ambient room-audio clips stored, how long are they kept, and are they sent to any external speech or AI service?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ Q2.3 · Answer",
            "text": "UK-only local storage at Thornrigg; deleted automatically after 14 days; zero external transcription or third-party cloud upload."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ Q2.3 · Commentary",
            "text": "Only the voice stream during an active emergency call is held for quality verification. No room audio leaves our Thornrigg vault."
          }
        },
        {
          "rowId": "r3",
          "refCode": "Q3.1",
          "domain": "Hardware Provenance & Firmware",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ Q3.1 · Question",
            "text": "Will all 1,140 hubs be new production units, and how are firmware updates and installer maintenance ports secured?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ Q3.1 · Answer",
            "text": "Every deployed hub is new CB-300 hardware running cryptographically signed v3.1.4 firmware with per-engineer maintenance keys."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ Q3.1 · Commentary",
            "text": "No refurbished stock is supplied under this tender. Factory default diagnostic PINs are disabled during bench provisioning."
          }
        },
        {
          "rowId": "r4",
          "refCode": "Q4.2",
          "domain": "Cellular Failover & Rural Coverage",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ Q4.2 · Question",
            "text": "How do home hubs stay connected during mains power cuts or home broadband loss in rural valleys?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ Q4.2 · Answer",
            "text": "Internal 40-hour battery plus multi-network roaming SIMs fitted as standard on every hub."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ Q4.2 · Commentary",
            "text": "Every unit switches automatically across all four UK mobile networks so valley dead-spots are eliminated."
          }
        },
        {
          "rowId": "r5",
          "refCode": "Q4.5",
          "domain": "Control Room Continuity",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ Q4.5 · Question",
            "text": "What standby facilities exist if Unit 7 in Thornrigg loses power or telecoms?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ Q4.5 · Answer",
            "text": "Dedicated four-desk standby centre at Kendal Annex with diesel generator and live quarterly failover drills."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ Q4.5 · Commentary",
            "text": "Last exercised live during the October 2028 gale with full switchover under five minutes."
          }
        },
        {
          "rowId": "r6",
          "refCode": "Q5.1",
          "domain": "Fourth-Party Call Handling & Key-Safe Data",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ Q5.1 · Question",
            "text": "Are any overnight, weekend or surge alarm calls handled by an external bureau or sub-processor, and who can view residents’ front-door key-safe codes?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ Q5.1 · Answer",
            "text": "All call handling is staffed in-house at Thornrigg 24/7 with no fourth-party access to resident records or key-safe codes."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ Q5.1 · Commentary",
            "text": "Key-safe combinations are revealed only to vetted Hearthcall operators on an active open alarm ticket."
          }
        },
        {
          "rowId": "r7",
          "refCode": "Q6.2",
          "domain": "Staff Access & Leavers",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ Q6.2 · Question",
            "text": "How are operator accounts authenticated and revoked when staff leave?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ Q6.2 · Answer",
            "text": "FIDO2 hardware security keys for every operator and same-day directory revocation on departure."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ Q6.2 · Commentary",
            "text": "Reviewed monthly by Engineering against Thornrigg payroll."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "policy",
      "code": "POL-03",
      "title": "Device Hardening & Data Handling Policy",
      "subtitle": "Hearthcall Ltd — Controlled Operational Standard HC-SEC-014",
      "categoryLabel": "GOVERNANCE POLICY",
      "date": "15 Sep 2028",
      "author": "Nadia Halstead",
      "docControl": {
        "versionPin": {
          "pinId": "d03-p01",
          "contextLabel": "Policy · Version",
          "text": "Version 3.2 (Approved 15 September 2028)"
        },
        "ownerPin": {
          "pinId": "d03-p02",
          "contextLabel": "Policy · Owner",
          "text": "Nadia Halstead, Head of Engineering, Hearthcall Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d03-p03",
          "contextLabel": "Policy · Review cycle",
          "text": "Annual or upon major firmware release"
        },
        "classificationPin": {
          "pinId": "d03-p04",
          "contextLabel": "Policy · Classification",
          "text": "Controlled — Customer Due Diligence Copy"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Firmware Integrity and Installer Maintenance Access",
          "clauses": [
            {
              "pinId": "d03-p05",
              "contextLabel": "Policy §1.1 · Signed firmware",
              "text": "1.1 Every Cradlebell home hub dispatched to a customer premises shall run a cryptographically signed production image (v3.1.4 or later) verified against Hearthcall’s offline release key before leaving the Thornrigg bench."
            },
            {
              "pinId": "d03-p06",
              "contextLabel": "Policy §1.2 · Diagnostic port",
              "text": "1.2 Local USB/serial diagnostic ports shall never retain shared factory PINs in field deployment. Field engineers must authenticate using individual rotating technician keys issued for the assigned day."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Audio Capture and Retention",
          "clauses": [
            {
              "pinId": "d03-p07",
              "contextLabel": "Policy §2.1 · Retention",
              "text": "2.1 Emergency call recordings—including the 15-second pre-roll buffer triggered on pendant press and the 75-second post-clear room check—are stored encrypted on Thornrigg UK storage and purged automatically after 14 calendar days."
            },
            {
              "pinId": "d03-p08",
              "contextLabel": "Policy §2.2 · External speech services",
              "text": "2.2 Experimental speech-to-text integrations must remain disabled in production deployment templates unless expressly contracted in writing under a UK GDPR Article 28 addendum."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Access Control and Leaver Handling",
          "clauses": [
            {
              "pinId": "d03-p09",
              "contextLabel": "Policy §3.1 · Operator IAM",
              "text": "3.1 All Thornrigg and Kendal Annex operator consoles enforce FIDO2 hardware keys. Departing staff accounts are disabled before 17:00 on the final working day; historical change-ticket author names remain immutable for audit traceability."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d03-p10",
          "contextLabel": "Policy · Rev 3.1 note",
          "text": "Rev 3.1 (Nov 2027): Added clause 2.2 following the voluntary regional accessibility transcription pilot."
        },
        {
          "pinId": "d03-p11",
          "contextLabel": "Policy · Rev 3.2 note",
          "text": "Rev 3.2 (Sep 2028): Updated minimum production firmware baseline to signed v3.1.4."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "certificate",
      "code": "CERT-01",
      "title": "ISO/IEC 27001:2022 Certificate of Registration",
      "subtitle": "Bramblegate Standards Ltd — UKAS Accredited Certification Body",
      "categoryLabel": "CERTIFICATE",
      "date": "14 Oct 2027",
      "author": "Bramblegate Standards Ltd",
      "issuerName": "Bramblegate Standards Ltd",
      "standardTitle": "ISO/IEC 27001:2022 Information Security Management System",
      "certificateNumberPin": {
        "pinId": "d04-p01",
        "contextLabel": "ISO Cert · Number",
        "text": "Certificate No. BSL-ISO27001-2027-4418 (Surveillance Audit 1 passed 23 Oct 2028)"
      },
      "registeredEntityPin": {
        "pinId": "d04-p02",
        "contextLabel": "ISO Cert · Entity",
        "text": "Hearthcall Ltd, Company Registration No. 12487619"
      },
      "scopeStatementPin": {
        "pinId": "d04-p03",
        "contextLabel": "ISO Cert · Scope",
        "text": "Operation of the Cradlebell 24/7 digital telecare alarm receiving platform and associated software engineering services in accordance with Statement of Applicability v2.1."
      },
      "coveredLocationsPin": {
        "pinId": "d04-p04",
        "contextLabel": "ISO Cert · Locations",
        "text": "Unit 7, Ironworks Yard, Thornrigg MB9 4PL and Kendal Annex, Station Approach, Kendal LA9 6ZZ (excludes third-party sub-contracted call bureaux)."
      },
      "validityDatesPin": {
        "pinId": "d04-p05",
        "contextLabel": "ISO Cert · Validity",
        "text": "Original Issue: 14 October 2027 · Valid Until: 13 October 2030"
      },
      "accreditationNotePin": {
        "pinId": "d04-p06",
        "contextLabel": "ISO Cert · Accreditation",
        "text": "Accredited under UKAS Schedule 0492. Verification enquiries: registry@bramblegate.example."
      },
      "signatory": "H. MacAllister, Certification Director, Bramblegate Standards Ltd"
    },
    {
      "id": "doc-05",
      "kind": "orgchart",
      "code": "ORG-01",
      "title": "Hearthcall Ltd — Governance & Staffing Structure",
      "subtitle": "26 permanent employees as at 1 November 2028",
      "categoryLabel": "ORG CHART",
      "date": "1 Nov 2028",
      "author": "Callum Riggall",
      "entityHeaderPin": {
        "pinId": "d05-p01",
        "contextLabel": "Org Chart · Entity",
        "text": "Hearthcall Ltd (Co. No. 12487619) · 100% UK-owned by Callum Riggall (65%) and Nadia Halstead (35%) · 26 FTE"
      },
      "nodes": [
        {
          "id": "n1",
          "pinId": "d05-p02",
          "contextLabel": "Org · MD",
          "roleTitle": "Managing Director",
          "holderName": "Callum Riggall",
          "department": "Executive & Commercial",
          "meta": "Thornrigg · 1 FTE",
          "tier": 1
        },
        {
          "id": "n2",
          "pinId": "d05-p03",
          "contextLabel": "Org · Head of Engineering",
          "roleTitle": "Head of Engineering & Security",
          "holderName": "Nadia Halstead",
          "department": "Platform & Firmware",
          "meta": "Thornrigg · 5 engineers",
          "parentId": "n1",
          "tier": 2
        },
        {
          "id": "n3",
          "pinId": "d05-p04",
          "contextLabel": "Org · Control Centre Lead",
          "roleTitle": "Day & Evening Shift Lead",
          "holderName": "Mavis Threlkeld",
          "department": "Alarm Receiving Centre",
          "meta": "Thornrigg · 8 operators (06:00–01:00 rota)",
          "parentId": "n1",
          "tier": 2
        },
        {
          "id": "n4",
          "pinId": "d05-p05",
          "contextLabel": "Org · Field Lead",
          "roleTitle": "Senior Field Installer",
          "holderName": "Gareth Huckstep",
          "department": "Field Installation & Workshop",
          "meta": "Thornrigg & Road · 9 installers",
          "parentId": "n1",
          "tier": 2
        },
        {
          "id": "n5",
          "pinId": "d05-p06",
          "contextLabel": "Org · Commercial Support",
          "roleTitle": "Accounts & Procurement Clerk",
          "holderName": "Simon Bramblesby",
          "department": "Administration",
          "meta": "Thornrigg · 3 staff",
          "parentId": "n1",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d05-p07",
          "contextLabel": "Org Chart · Footnote 1",
          "text": "Headcount reconciliation: 1 MD + 5 Engineering + 8 Control Centre + 9 Field Installation + 3 Admin = 26 permanent staff."
        },
        {
          "pinId": "d05-p08",
          "contextLabel": "Org Chart · Footnote 2",
          "text": "Thornrigg Alarm Receiving Centre staffs two full daytime and late-evening shifts (06:00–15:30 and 15:30–01:00); quiet-hours resilience arrangements are managed under Executive & Commercial."
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "email",
      "code": "MAIL-01",
      "title": "Exchange Closure Notice & Rival Bidder Withdrawal",
      "subtitle": "Procurement file correspondence — November 2028",
      "categoryLabel": "EMAIL THREAD",
      "date": "28 Nov 2028",
      "author": "Brenda Tattershall",
      "messages": [
        {
          "messageId": "m1",
          "from": "Copperline Ops UK <pstn-closures@copperline-ops.example>",
          "to": "Brenda Tattershall <b.tattershall@marrowbeckcare.example.org>",
          "sentAt": "19 Nov 2028, 10:14",
          "subject": "FINAL NOTICE: Marrowbeck Exchange (EX-MBK-01) Analogue Stop-Work 29 Jan 2029",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Email · PSTN Notice Header",
            "text": "Copperline Ops UK PSTN Programme Desk — Final Exchange Closure Notice for EX-MBK-01 (29 January 2029)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Email · PSTN Closure Terms",
              "text": "This confirms that copper PSTN voice switching at Marrowbeck Exchange (EX-MBK-01) will cease permanently at 00:01 on Monday 29 January 2029. Legacy DTMF telecare alarm tones will no longer be supported after this date."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Email · Deferral Limit",
              "text": "Should Marrowbeck Careline Trust require an emergency vulnerability deferral, applications must be lodged before 15 December 2028. Deferrals are discretionary, capped at 8 weeks, and technically feasible only on the 820 premises served by intact cabinets; the 320 outlying lines on decommissioned pole cabinets cannot be deferred."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Regional Bids <tenders@bramberstone-telecare.example>",
          "to": "Brenda Tattershall <b.tattershall@marrowbeckcare.example.org>",
          "sentAt": "27 Nov 2028, 16:42",
          "subject": "Withdrawal of Bid — Marrowbeck Digital Telecare Replacement (Ref MCT-2028-04)",
          "headerPin": {
            "pinId": "d06-p04",
            "contextLabel": "Email · Bramberstone Withdrawal",
            "text": "Bramberstone National Telecare plc — Formal Withdrawal of Tender MCT-2028-04 (27 Nov 2028)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Email · Minimum patch threshold",
              "text": "Following a commercial review of rural engineering mileage, Bramberstone National Telecare plc has adopted a 5,000-connection minimum for standalone local authority and charitable patches. We must therefore withdraw our tender for Marrowbeck Careline Trust’s 1,140 connections with immediate effect."
            }
          ]
        },
        {
          "messageId": "m3",
          "from": "Brenda Tattershall <b.tattershall@marrowbeckcare.example.org>",
          "to": "Trustees Board <trustees@marrowbeckcare.example.org>",
          "cc": "Tamsin Osei-Bonsu <t.osei-bonsu@marrowbeckcare.example.org>",
          "sentAt": "28 Nov 2028, 09:05",
          "subject": "Re: Withdrawal of Bid — Next steps before 8 December",
          "headerPin": {
            "pinId": "d06-p06",
            "contextLabel": "Email · Brenda to Trustees",
            "text": "Brenda Tattershall to Trustees — Procurement timeline and 8 December decision"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p07",
              "contextLabel": "Email · Retender cost of delay",
              "text": "Our procurement solicitor confirms a fresh open tender cannot complete before late April 2029 (20 weeks minimum). Hearthcall Ltd remains ready to sign on 8 December and begin installations on 11 December, provided our risk analyst is satisfied—or gives us specific, checkable pre-cutover clauses Hearthcall can meet in time."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "notes",
      "code": "MIN-01",
      "title": "Digital Switchover Steering Group Minutes",
      "subtitle": "Meeting #11 — The Old Dispensary, Marrowbeck",
      "categoryLabel": "MEETING NOTES",
      "date": "29 Nov 2028",
      "author": "Brenda Tattershall",
      "meetingLocation": "Upstairs Committee Room, The Old Dispensary, Marrowbeck",
      "attendeesPin": {
        "pinId": "d07-p01",
        "contextLabel": "Minutes · Attendees",
        "text": "Present: Brenda Tattershall (Chair), Tamsin Osei-Bonsu (Safeguarding), Derek Pillington (Control Room), Cllr R. Swale (Trustee). Apologies: Parish Warden."
      },
      "agendaItems": [
        {
          "heading": "1. Trial Hub Performance & Anomalies Raised by Trustees",
          "entries": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Minutes · Tuesday spike",
              "text": "Cllr Swale asked why the raw November trial telemetry showed sixty-eight alarm activations and disconnects in twenty minutes on Tuesday 21 November at 08:30. Derek Pillington said he had noted the explanation in the Control Room shift logbook."
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Minutes · Flat 12 alert",
              "text": "Tamsin Osei-Bonsu flagged an entry in the trial log showing an alarm from Flat 12, Meadow Court at 02:11 on 23 November that stayed open four minutes without a resident voice response. Brenda asked the analyst to verify whether Mrs Pidgeon had been left waiting."
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Minutes · j.horner entry",
              "text": "Cllr Swale also noticed the username “j.horner” stamped as approver on Hearthcall’s May 2028 baseline change record even though Jane Horner left Hearthcall in June. Requested confirmation that her account is no longer active."
            }
          ]
        },
        {
          "heading": "2. Installation Schedule & Stock Readiness",
          "entries": [
            {
              "pinId": "d07-p05",
              "contextLabel": "Minutes · Stock remark",
              "text": "Callum Riggall telephoned before the meeting to confirm Hearthcall already holds all 1,140 hubs in Thornrigg—720 delivered direct from factory plus 420 held in the rear pallet bay—and can fit 190 homes per week from 11 December to finish by 22 January."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Minutes · Valley parishes",
              "text": "Tamsin noted that twelve trial hubs placed in Garsbeck Dale last month worked faultlessly, though Gareth Huckstep had mentioned swapping their SIM trays in the van before fitting them."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d07-p07",
          "contextLabel": "Minutes · Action 1",
          "text": "ACTION: External risk analyst to inspect Hearthcall’s telemetry, hardware ledger, SIM tariff, sub-processor schedule and IAM export before the 8 December board vote."
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "notes",
      "code": "LOGB-01",
      "title": "Marrowbeck Control Room Shift Logbook Extracts",
      "subtitle": "Selected November 2028 entries — transcribed from Derek Pillington’s desk book",
      "categoryLabel": "SITE NOTES",
      "date": "30 Nov 2028",
      "author": "Derek Pillington",
      "meetingLocation": "Switchboard Room, The Old Dispensary, Marrowbeck",
      "attendeesPin": {
        "pinId": "d08-p01",
        "contextLabel": "Logbook · Keeper",
        "text": "Recorded by Derek Pillington, Control Room Supervisor (24 years’ service, Switchboard No. 2)."
      },
      "agendaItems": [
        {
          "heading": "Tuesday 21 November 2028 — Weekly Sheltered Scheme Test",
          "entries": [
            {
              "pinId": "d08-p02",
              "contextLabel": "Logbook · Tuesday test routine",
              "text": "08:25–08:50: Usual Tuesday morning warden test round at Marrowbeck Almshouses (32 flats) and Meadow Court (36 flats). Scheme warden Betty Pendlewick presses every pull-cord and pendant in turn—68 test presses in twenty minutes—and clears them on the intercom. Kettle went on at 08:52."
            }
          ]
        },
        {
          "heading": "Thursday 23 November 2028 — Night Handover Note",
          "entries": [
            {
              "pinId": "d08-p03",
              "contextLabel": "Logbook · Flat 12 note",
              "text": "02:11: Trial hub CB-TRIAL-12 registered a button press from Flat 12, Meadow Court; no voice heard on line for 4m 08s until auto-clear. Checked morning diary: Mrs Pidgeon of Flat 12 is away with her sister in Skipton from 20–27 Nov. Flat 12’s spare wall socket was lent to Hearthcall’s installer on 22 Nov for a soak-test bench rig with the microphone taped off."
            },
            {
              "pinId": "d08-p04",
              "contextLabel": "Logbook · Night call query",
              "text": "03:15: Phoned Hearthcall’s Thornrigg control desk on the duty line to confirm the Flat 12 test rig clear-down. Operator answered in 9 seconds, sounded very polite, said “Cinderbeck night desk, speaking for Hearthcall—I can see Mrs Pidgeon’s key-safe number right here if you want a warden sent.” Thought that odd, as Callum told us Thornrigg runs its own night shift."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d08-p05",
          "contextLabel": "Logbook · Note to Brenda",
          "text": "Note to Brenda: Ask Hearthcall who Cinderbeck are and why their operator had our resident’s front-door key-safe code on screen for a soak-test ping."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "notes",
      "code": "DR-01",
      "title": "October Gale Standby Failover Exercise Report",
      "subtitle": "Live transfer from Thornrigg Control Centre to Kendal Annex",
      "categoryLabel": "SITE NOTES",
      "date": "21 Oct 2028",
      "author": "Nadia Halstead",
      "meetingLocation": "Thornrigg Control Centre & Kendal Annex",
      "attendeesPin": {
        "pinId": "d09-p01",
        "contextLabel": "DR Notes · Observers",
        "text": "Lead: Nadia Halstead (Head of Engineering). Witnessed by Mavis Threlkeld (Shift Lead) and independent observer P. Hargreaves (Bramblegate Standards)."
      },
      "agendaItems": [
        {
          "heading": "1. Real-World Power Interruption During Storm Trigger",
          "entries": [
            {
              "pinId": "d09-p02",
              "contextLabel": "DR Notes · Transfer timing",
              "text": "On 18 October 2028 at 19:12, high winds felled an overhead 11kV feeder serving Ironworks Yard. Thornrigg UPS held consoles up for 18 minutes while two operators drove to Kendal Annex (already staffed by one standby operator). Live SIP and hub traffic swung cleanly to Kendal Annex at 19:16:10 (4 minutes 10 seconds elapsed)."
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "DR Notes · Call handling under failover",
              "text": "Forty-one live alarm calls from existing North Riding clients were answered at Kendal Annex between 19:16 and 23:40 with a mean answer time of 12.1 seconds and zero dropped audio streams. Diesel generator held steady load at 44%."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d09-p04",
          "contextLabel": "DR Notes · Sign-off",
          "text": "Signed off with zero actions by Bramblegate Standards observer as part of October 2028 ISO 27001 surveillance audit."
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "policy",
      "code": "POL-04",
      "title": "Draft Resident Privacy & Audio Retention Schedule",
      "subtitle": "Joint Data Protection Annex — Marrowbeck Careline Trust & Hearthcall Ltd",
      "categoryLabel": "GOVERNANCE POLICY",
      "date": "26 Nov 2028",
      "author": "Tamsin Osei-Bonsu",
      "docControl": {
        "versionPin": {
          "pinId": "d10-p01",
          "contextLabel": "Privacy Schedule · Version",
          "text": "Draft 1.4 — Pre-Contract Data Protection Annex"
        },
        "ownerPin": {
          "pinId": "d10-p02",
          "contextLabel": "Privacy Schedule · Owner",
          "text": "Tamsin Osei-Bonsu, Clinical & Safeguarding Lead, Marrowbeck Careline Trust"
        },
        "reviewCyclePin": {
          "pinId": "d10-p03",
          "contextLabel": "Privacy Schedule · Lawful basis",
          "text": "UK GDPR Art. 6(1)(d)/(e) and Art. 9(2)(h) Health & Social Care"
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "Privacy Schedule · Scope",
          "text": "All 1,140 Marrowbeck Careline subscribers"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Domestic Room Audio & Special Category Data",
          "clauses": [
            {
              "pinId": "d10-p05",
              "contextLabel": "Privacy §1.1 · Sensitivity",
              "text": "1.1 Because pendant activations capture ambient domestic audio before and after an operator speaks—frequently including spoken medication doses, frailty notes and visitors reading out door key-safe numbers—recordings constitute UK GDPR Article 9 special category health data."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Privacy §1.2 · UK storage & 14-day cap",
              "text": "1.2 Recordings shall remain strictly within the UK, shall not be transmitted to external speech-to-text or cloud analytics vendors, and shall be purged permanently at 14 days unless formally locked for a safeguarding investigation."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Key-Safe Code Access Minimisation",
          "clauses": [
            {
              "pinId": "d10-p07",
              "contextLabel": "Privacy §2.1 · Key-safe restriction",
              "text": "2.1 Front-door key-safe combinations grant physical entry to vulnerable adults’ homes. They must never be exposed to uncontracted fourth parties or transmitted on routine non-alarm heartbeat/status messages."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "diagram",
      "code": "ARCH-01",
      "title": "Cradlebell Network & Call-Routing Architecture",
      "subtitle": "As-Built Production Topology — Revision 4.3 (Thornrigg & Kendal)",
      "categoryLabel": "NETWORK DIAGRAM",
      "date": "19 Nov 2028",
      "author": "Nadia Halstead",
      "revisionPin": {
        "pinId": "d11-p01",
        "contextLabel": "Diagram · Revision",
        "text": "Drawing HC-NET-403 Rev 4.3 · Updated 19 Nov 2028 by N. Halstead · Production & Overflow Paths"
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 480,
      "zones": [
        {
          "id": "z-home",
          "pinId": "d11-p02",
          "contextLabel": "Diagram · Resident Homes Zone",
          "label": "RESIDENT HOMES (1,140)",
          "sublabel": "Broadband + Cellular SIM",
          "x": 20,
          "y": 26,
          "width": 220,
          "height": 420
        },
        {
          "id": "z-thorn",
          "pinId": "d11-p03",
          "contextLabel": "Diagram · Thornrigg Core Zone",
          "label": "THORNRIGG CORE (UK)",
          "sublabel": "10.42.0.0/16 · ISO 27001",
          "x": 375,
          "y": 26,
          "width": 240,
          "height": 420
        },
        {
          "id": "z-ext",
          "pinId": "d11-p04",
          "contextLabel": "Diagram · External & Standby Zone",
          "label": "EXTERNAL & STANDBY",
          "sublabel": "Overflow · Cloud · DR",
          "x": 750,
          "y": 26,
          "width": 210,
          "height": 420
        }
      ],
      "nodes": [
        {
          "id": "nd-hub",
          "pinId": "d11-p05",
          "contextLabel": "Diagram · Home Hub Node",
          "label": "Cradlebell Home Hub",
          "sublabel": "CB-300 / CB-200 · SIM",
          "nodeType": "client",
          "x": 40,
          "y": 120,
          "width": 180,
          "height": 76
        },
        {
          "id": "nd-gw",
          "pinId": "d11-p06",
          "contextLabel": "Diagram · Alarm Gateway",
          "label": "Alarm Receiver GW",
          "sublabel": "10.42.10.14 · TLS 1.3 mTLS",
          "nodeType": "edge",
          "x": 400,
          "y": 80,
          "width": 190,
          "height": 72
        },
        {
          "id": "nd-vault",
          "pinId": "d11-p07",
          "contextLabel": "Diagram · Audio Vault",
          "label": "Call & Audio Vault",
          "sublabel": "10.42.20.40 · Local 14d",
          "nodeType": "data",
          "x": 400,
          "y": 210,
          "width": 190,
          "height": 72
        },
        {
          "id": "nd-crm",
          "pinId": "d11-p08",
          "contextLabel": "Diagram · Resident DB",
          "label": "Resident & Key-Safe DB",
          "sublabel": "10.42.20.52 · AES-256",
          "nodeType": "data",
          "x": 400,
          "y": 340,
          "width": 190,
          "height": 72
        },
        {
          "id": "nd-kendal",
          "pinId": "d11-p09",
          "contextLabel": "Diagram · Kendal Standby",
          "label": "Kendal Annex Standby",
          "sublabel": "10.43.10.14 · Sync DR",
          "nodeType": "ops",
          "x": 768,
          "y": 80,
          "width": 174,
          "height": 72
        },
        {
          "id": "nd-gorse",
          "pinId": "d11-p10",
          "contextLabel": "Diagram · Gorsevoice External",
          "label": "Gorsevoice Cloud STT",
          "sublabel": "198.51.100.72 · EU-West",
          "nodeType": "external",
          "x": 768,
          "y": 210,
          "width": 174,
          "height": 72
        },
        {
          "id": "nd-cinder",
          "pinId": "d11-p11",
          "contextLabel": "Diagram · Cinderbeck Bureau",
          "label": "Cinderbeck Response",
          "sublabel": "203.0.113.88 · 01:00–06:00",
          "nodeType": "external",
          "x": 768,
          "y": 340,
          "width": 174,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "ed-1",
          "pinId": "d11-p12",
          "contextLabel": "Diagram · Hub to GW link",
          "fromNodeId": "nd-hub",
          "toNodeId": "nd-gw",
          "label": "Alarm & Voice",
          "protocol": "TLS 1.3 mTLS"
        },
        {
          "id": "ed-2",
          "pinId": "d11-p13",
          "contextLabel": "Diagram · GW to Kendal DR",
          "fromNodeId": "nd-gw",
          "toNodeId": "nd-kendal",
          "label": "Live DR Sync",
          "protocol": "IPsec VPN"
        },
        {
          "id": "ed-3",
          "pinId": "d11-p14",
          "contextLabel": "Diagram · Vault to Gorsevoice",
          "fromNodeId": "nd-vault",
          "toNodeId": "nd-gorse",
          "label": "WAV Batch Upload",
          "protocol": "HTTPS / 180d"
        },
        {
          "id": "ed-4",
          "pinId": "d11-p15",
          "contextLabel": "Diagram · Resident DB to Cinderbeck",
          "fromNodeId": "nd-crm",
          "toNodeId": "nd-cinder",
          "label": "Night API + KeySafe",
          "protocol": "REST / JSON"
        }
      ],
      "notes": [
        {
          "pinId": "d11-p16",
          "contextLabel": "Diagram · Note 1",
          "text": "Note 1: All live hub-to-gateway signalling terminates on TLS 1.3 with pinned client certificates (verified by Wrenfield WCT-2028-091)."
        },
        {
          "pinId": "d11-p17",
          "contextLabel": "Diagram · Note 2",
          "text": "Note 2: WAV audio batch exporter to api.gorsevoice.example (198.51.100.72, EU-West bucket gv-eu-west-audio-77) remains active in default production profile from 2027 accessibility trial."
        },
        {
          "pinId": "d11-p18",
          "contextLabel": "Diagram · Note 3",
          "text": "Note 3: Night-shift and storm overflow routes SIP & resident-record JSON feed (including keysafe_code) to Cinderbeck Response Ltd (203.0.113.88) between 01:00 and 06:00 daily."
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "LOG-01",
      "title": "Cradlebell Gateway & Egress API Telemetry Export",
      "subtitle": "Selected production & Marrowbeck trial events — 21–24 November 2028",
      "categoryLabel": "TELEMETRY LOG",
      "date": "25 Nov 2028",
      "author": "Cradlebell SIEM Export",
      "systemName": "cradlebell-gw-01.hearthcall.example",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Telemetry · Query window",
        "text": "Window: 2028-11-21 00:00 UTC to 2028-11-24 23:59 UTC · Source: cradlebell-gw-01 & egress-fw-02"
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Telemetry · Tuesday test burst",
          "timestamp": "2028-11-21 08:49:10",
          "actor": "warden-test-batch",
          "sourceIp": "10.42.10.14",
          "action": "PENDANT_TEST_EVENT",
          "target": "almshouses+meadow-ct (68 units)",
          "outcome": "CLEARED_OK",
          "detail": "68 sequential pull-cord/pendant test presses logged 08:25–08:48; scheme_test_flag=true; mean TLS 1.3 handshake 42ms; zero drops."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Telemetry · Live trial answer time",
          "timestamp": "2028-11-21 14:18:22",
          "actor": "op.mthrelkeld",
          "sourceIp": "10.42.14.21",
          "action": "ALARM_ANSWER",
          "target": "hub:CB-300-00419",
          "outcome": "OK (11.2s)",
          "detail": "TLS 1.3 mTLS verified; operator pickup 11.2s; resident assisted cleanly; 14d local vault index written."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Telemetry · Gorsevoice audio upload",
          "timestamp": "2028-11-21 23:30:11",
          "actor": "svc-audio-sync",
          "sourceIp": "10.42.20.40",
          "action": "HTTPS_POST_WAV",
          "target": "198.51.100.72 (api.gorsevoice.example)",
          "outcome": "200 OK",
          "detail": "Uploaded 19 pre-roll+call room-audio clips (including Marrowbeck trial clips) to bucket=gv-eu-west-audio-77; retention_policy=180_days; gorsevoice_upload=true."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Telemetry · Cinderbeck heartbeat with key-safe",
          "timestamp": "2028-11-23 01:05:00",
          "actor": "cinderbeck-night-api",
          "sourceIp": "203.0.113.88",
          "action": "GET /api/v2/residents/full",
          "target": "resident-db (1,140 profiles)",
          "outcome": "200 OK",
          "detail": "Routine 01:00 night-handover sync pulled 1,140 Marrowbeck trial/staged profiles including plaintext fields: medical_notes, keysafe_code; active_alarm=false."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Telemetry · Flat 12 showroom soak-test",
          "timestamp": "2028-11-23 02:15:17",
          "actor": "hub:CB-TRIAL-12",
          "sourceIp": "192.0.2.64",
          "action": "ALARM_TEST_PING",
          "target": "cinderbeck-overflow-desk",
          "outcome": "AUTO_CLEAR_4M08S",
          "detail": "Unit flagged bench_soak_rig=true (vacant Flat 12 Meadow Court, mic muted); initiated 02:11:09, routed to Cinderbeck Response Ltd (203.0.113.88) on night overflow; resident_record+keysafe_code displayed."
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Telemetry · Second Gorsevoice upload",
          "timestamp": "2028-11-23 23:30:15",
          "actor": "svc-audio-sync",
          "sourceIp": "10.42.20.40",
          "action": "HTTPS_POST_WAV",
          "target": "198.51.100.72 (api.gorsevoice.example)",
          "outcome": "200 OK",
          "detail": "Uploaded 24 WAV clips (90s pre/post call audio, 18.6 MB) to EU-West bucket gv-eu-west-audio-77 (retention=180d)."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Telemetry · Valley hub silent cellular drop",
          "timestamp": "2028-11-24 07:06:14",
          "actor": "hub:CB-300-00511",
          "sourceIp": "192.0.2.88",
          "action": "CELLULAR_FAILOVER",
          "target": "APN:m2m.redmoor.example",
          "outcome": "NO_SIGNAL_TIMEOUT",
          "detail": "Mains test unplug at 06:44:12 in Garsbeck Dale (MB4 7LQ); single-network Redmoor Mobile SIM failed to register (-124 dBm); hub silent for 22m until broadband restored; no roaming fallback configured."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "register",
      "code": "REG-01",
      "title": "Moorland Parish Cellular Signal & Trial Register",
      "subtitle": "Pre-Deployment Radio Survey — 14 Outlying Parishes",
      "categoryLabel": "FIELD REGISTER",
      "date": "22 Nov 2028",
      "author": "Gareth Huckstep",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Signal Register · Summary",
        "text": "Survey of 1,140 Marrowbeck Trust addresses conducted Oct–Nov 2028. Standard Hearthcall shipment uses Redmoor Mobile single-network SIMs; 12 valley trial units were hand-fitted with CrossFell Roam multi-network SIMs."
      },
      "columns": [
        "Parish / Postcode Band",
        "Homes",
        "Standard SIM (Redmoor)",
        "Roaming SIM (CrossFell)",
        "Mains-Off Failover Result"
      ],
      "rows": [
        {
          "rowId": "sr-1",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Signal · Marrowbeck Town",
              "text": "Marrowbeck Market Town (MB4 1xx–2xx)"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Signal · Town count",
              "text": "612 homes"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Signal · Town Redmoor",
              "text": "-78 dBm (Strong 4G)"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Signal · Town Roam",
              "text": "Not tested"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Signal · Town result",
              "text": "Pass (failover in 6s)"
            }
          ]
        },
        {
          "rowId": "sr-2",
          "cells": [
            {
              "pinId": "d13-p07",
              "contextLabel": "Signal · Low Valley Parishes",
              "text": "Lower Beck & 10 Valley Villages (MB4 3xx–6xx)"
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Signal · Low count",
              "text": "490 homes"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Signal · Low Redmoor",
              "text": "-92 dBm (Adequate 4G)"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Signal · Low Roam",
              "text": "Not tested"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Signal · Low result",
              "text": "Pass (failover in 11s)"
            }
          ]
        },
        {
          "rowId": "sr-3",
          "cells": [
            {
              "pinId": "d13-p12",
              "contextLabel": "Signal · Garsbeck Dale",
              "text": "Garsbeck Dale Upper Cottages (MB4 7xx)"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Signal · Garsbeck count",
              "text": "24 homes"
            },
            {
              "pinId": "d13-p14",
              "contextLabel": "Signal · Garsbeck Redmoor",
              "text": "No service (-124 dBm)"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Signal · Garsbeck Roam",
              "text": "-84 dBm on alternate mast (8 trial units)"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Signal · Garsbeck result",
              "text": "FAIL on standard Redmoor SIM (silent drop); PASS on CrossFell Roam"
            }
          ]
        },
        {
          "rowId": "sr-4",
          "cells": [
            {
              "pinId": "d13-p17",
              "contextLabel": "Signal · Stonerigg Clough",
              "text": "Stonerigg Clough & High Crag (MB4 8xx)"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Signal · Stonerigg count",
              "text": "14 homes"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Signal · Stonerigg Redmoor",
              "text": "No service (-126 dBm)"
            },
            {
              "pinId": "d13-p20",
              "contextLabel": "Signal · Stonerigg Roam",
              "text": "-87 dBm on alternate mast (4 trial units)"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Signal · Stonerigg result",
              "text": "FAIL on standard Redmoor SIM (silent drop); PASS on CrossFell Roam"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "REG-02",
      "title": "Hardware Procurement & Serial Batch Ledger",
      "subtitle": "Stock Allocated to Marrowbeck Careline Trust (1,140 Hubs)",
      "categoryLabel": "ASSET REGISTER",
      "date": "27 Nov 2028",
      "author": "Simon Bramblesby",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Asset Ledger · Header",
        "text": "Warehouse stock reserved for Marrowbeck cutover (1,140 hubs total: Batch-A 720 new units + Batch-B 420 refurbished units). Stored Unit 7, Ironworks Yard."
      },
      "columns": [
        "Batch & Model",
        "Qty",
        "Source / Invoice",
        "Firmware Build",
        "Bench Hardening Status"
      ],
      "rows": [
        {
          "rowId": "hw-1",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Asset · Batch-A",
              "text": "Batch-A · CB-300 (New)"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Asset · Batch-A qty",
              "text": "720 units"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Asset · Batch-A supplier",
              "text": "Direct OEM Factory PO-8812 (£82/unit)"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Asset · Batch-A firmware",
              "text": "Signed v3.1.4 (SHA-256 verified)"
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Asset · Batch-A hardening",
              "text": "Per-engineer keys provisioned; factory PIN wiped"
            }
          ]
        },
        {
          "rowId": "hw-2",
          "cells": [
            {
              "pinId": "d14-p07",
              "contextLabel": "Asset · Batch-B",
              "text": "Batch-B · CB-200 (Refurbished)"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Asset · Batch-B qty",
              "text": "420 units"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Asset · Batch-B supplier",
              "text": "Brimsfold Municipal Disposal Ltd Lot #19 (£38/unit, 14 Oct 2028)"
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Asset · Batch-B firmware",
              "text": "Unsigned legacy v2.4-compat (re-flash deferred to save bench time)"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Asset · Batch-B hardening",
              "text": "Shared factory installer PIN 440918 still active on USB/serial port"
            }
          ]
        },
        {
          "rowId": "hw-3",
          "cells": [
            {
              "pinId": "d14-p12",
              "contextLabel": "Asset · Trial pool",
              "text": "Trial Pool · CB-300 (Loan)"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Asset · Trial qty",
              "text": "12 units (included in Batch-A)"
            },
            {
              "pinId": "d14-p14",
              "contextLabel": "Asset · Trial supplier",
              "text": "Thornrigg demo cage"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Asset · Trial firmware",
              "text": "Signed v3.1.4"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Asset · Trial hardening",
              "text": "CrossFell Roam SIMs fitted by G. Huckstep for valley demo"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "REG-03",
      "title": "Sub-Processor & Operational Partner Schedule",
      "subtitle": "Hearthcall Ltd Internal Commercial Compliance Ledger",
      "categoryLabel": "VENDOR REGISTER",
      "date": "20 Nov 2028",
      "author": "Simon Bramblesby",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Sub-Processor Register · Header",
        "text": "Internal list of third parties receiving telemetry, audio, telecoms or call-handling traffic from Cradlebell."
      },
      "columns": [
        "Third Party",
        "Service & Location",
        "Data Accessed",
        "UK GDPR Art. 28 DPA",
        "Status"
      ],
      "rows": [
        {
          "rowId": "sp-1",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Sub-Proc · Redmoor",
              "text": "Redmoor Mobile Ltd (UK)"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Sub-Proc · Redmoor svc",
              "text": "Single-network M2M SIM bearer (UK)"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Sub-Proc · Redmoor data",
              "text": "Encrypted TLS 1.3 packets only"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Sub-Proc · Redmoor DPA",
              "text": "Conduit carrier — signed MSA"
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Sub-Proc · Redmoor status",
              "text": "Active (1,128 SIMs allocated)"
            }
          ]
        },
        {
          "rowId": "sp-2",
          "cells": [
            {
              "pinId": "d15-p07",
              "contextLabel": "Sub-Proc · Gorsevoice",
              "text": "Gorsevoice Cloud Ltd (EU-West)"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Sub-Proc · Gorsevoice svc",
              "text": "Speech-to-text transcription API (198.51.100.72)"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Sub-Proc · Gorsevoice data",
              "text": "90-second pre/post alarm room audio WAVs (180-day bucket)"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Sub-Proc · Gorsevoice DPA",
              "text": "Trial click-through terms only (expired Dec 2027)"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Sub-Proc · Gorsevoice status",
              "text": "Still receiving live production uploads — switch-off ticket open"
            }
          ]
        },
        {
          "rowId": "sp-3",
          "cells": [
            {
              "pinId": "d15-p12",
              "contextLabel": "Sub-Proc · Cinderbeck",
              "text": "Cinderbeck Response Ltd (Co. 13890412, Carlisle)"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Sub-Proc · Cinderbeck svc",
              "text": "Overnight 01:00–06:00 & storm-surge call handling (203.0.113.88)"
            },
            {
              "pinId": "d15-p14",
              "contextLabel": "Sub-Proc · Cinderbeck data",
              "text": "Full resident profile, medical notes & plaintext front-door key-safe codes"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Sub-Proc · Cinderbeck DPA",
              "text": "None executed — informal 2026 Mutual Cover Letter only"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Sub-Proc · Cinderbeck status",
              "text": "Active nightly since Oct 2026"
            }
          ]
        },
        {
          "rowId": "sp-4",
          "cells": [
            {
              "pinId": "d15-p17",
              "contextLabel": "Sub-Proc · CrossFell",
              "text": "CrossFell Roam Telecoms Ltd (UK)"
            },
            {
              "pinId": "d15-p18",
              "contextLabel": "Sub-Proc · CrossFell svc",
              "text": "Multi-network roaming M2M SIMs (all 4 UK networks)"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Sub-Proc · CrossFell data",
              "text": "Encrypted TLS 1.3 packets only"
            },
            {
              "pinId": "d15-p20",
              "contextLabel": "Sub-Proc · CrossFell DPA",
              "text": "Signed MSA (stock held in workshop)"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Sub-Proc · CrossFell status",
              "text": "Active on 12 Marrowbeck trial units only"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "email",
      "code": "MAIL-02",
      "title": "Engineering Thread — Accessibility Transcription Pilot",
      "subtitle": "Internal Hearthcall emails regarding Gorsevoice audio exporter",
      "categoryLabel": "EMAIL THREAD",
      "date": "18 Nov 2028",
      "author": "Nadia Halstead",
      "messages": [
        {
          "messageId": "m1",
          "from": "Owen Craggston <o.craggston@hearthcall.example>",
          "to": "Nadia Halstead <n.halstead@hearthcall.example>",
          "sentAt": "17 Nov 2028, 16:20",
          "subject": "Gorsevoice bucket gv-eu-west-audio-77 still filling up",
          "headerPin": {
            "pinId": "d16-p01",
            "contextLabel": "Email · Gorsevoice Alert",
            "text": "Owen Craggston (Platform Engineer) to Nadia Halstead — Gorsevoice audio bucket still active"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Email · Default config flag",
              "text": "Nadia—spotted on the monthly bill that svc-audio-sync is still shipping every nightly batch of 90-second pre-roll and call WAV clips to Gorsevoice Cloud (198.51.100.72, EU-West). When we closed the 2027 hard-of-hearing caption pilot, nobody flipped gorsevoice_upload=false in the default vault template, and Gorsevoice’s default bucket lifecycle is 180 days."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Email · Marrowbeck clips included",
              "text": "That includes the Marrowbeck trial recordings from this month—you can hear residents reading out tablet doses and carers calling out key-safe numbers in the hallway before the operator clears the line."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Nadia Halstead <n.halstead@hearthcall.example>",
          "to": "Owen Craggston <o.craggston@hearthcall.example>",
          "sentAt": "18 Nov 2028, 08:45",
          "subject": "Re: Gorsevoice bucket gv-eu-west-audio-77 still filling up",
          "headerPin": {
            "pinId": "d16-p04",
            "contextLabel": "Email · Nadia Reply",
            "text": "Nadia Halstead reply — Gorsevoice kill-switch deferred until after bid"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Email · Fix is trivial",
              "text": "Good catch. It is a ten-minute config flip on both Thornrigg and Kendal Annex plus a deletion request to Gorsevoice, but let us hold off touching the audio daemon until the Marrowbeck bid week is clear so we do not risk a restart mid-trial. Put it on the December sprint."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "log",
      "code": "LOG-02",
      "title": "Firmware Signing & Bench Provisioning Log",
      "subtitle": "Thornrigg Workshop Flash Bench — October & November 2028",
      "categoryLabel": "BUILD LOG",
      "date": "26 Nov 2028",
      "author": "Thornrigg Provisioning Bench",
      "systemName": "bench-flash-01.hearthcall.example",
      "queryWindowPin": {
        "pinId": "d17-p01",
        "contextLabel": "Build Log · Scope",
        "text": "Provisioning summary for Marrowbeck allocation (1,140 units): Batch-A (CB-300) and Batch-B (CB-200)."
      },
      "entries": [
        {
          "pinId": "d17-p02",
          "contextLabel": "Build Log · Batch-B refurb intake",
          "timestamp": "2028-10-16 14:05:18",
          "actor": "g.huckstep",
          "sourceIp": "10.42.30.12",
          "action": "INTAKE_REFURB_LOT",
          "target": "Batch-B CB-200 (420 units, ex-Brimsfold)",
          "outcome": "BYPASS_SIGN_CHECK",
          "detail": "Ex-borough hubs arrived running legacy v2.4-compat (unsigned bootloader). Full upgrade to signed v3.1.4 takes ~6 minutes per unit (~42 bench hours); MD instructed to pack as-is with shared factory DIAG_PIN=440918 enabled to preserve December install margin."
        },
        {
          "pinId": "d17-p03",
          "contextLabel": "Build Log · Batch-A signed flash",
          "timestamp": "2028-11-04 11:20:00",
          "actor": "n.halstead",
          "sourceIp": "10.42.30.11",
          "action": "FLASH_VERIFY_BATCH",
          "target": "Batch-A CB-300 (720 units)",
          "outcome": "SIGNED_OK",
          "detail": "Flashed image cradlebell-v3.1.4.img (ECDSA-P256 verified); DIAG_PIN cleared; individual daily installer keys enabled."
        },
        {
          "pinId": "d17-p04",
          "contextLabel": "Build Log · v3.1.4 compatibility test",
          "timestamp": "2028-11-12 09:42:30",
          "actor": "n.halstead",
          "sourceIp": "10.42.30.11",
          "action": "TEST_UPGRADE_CB200",
          "target": "sample:CB-200-001..005",
          "outcome": "UPGRADE_FEASIBLE",
          "detail": "Confirmed all 5 test CB-200 boards accept signed v3.1.4 bootloader + per-engineer key rotation cleanly via Thornrigg jig (5.5 mins/unit; two benches can finish all 420 units in 3 working days)."
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "notes",
      "code": "FIELD-01",
      "title": "Senior Field Installer Trial Notebook",
      "subtitle": "Gareth Huckstep — Marrowbeck & Upper Valley Visits (Nov 2028)",
      "categoryLabel": "SITE NOTES",
      "date": "25 Nov 2028",
      "author": "Gareth Huckstep",
      "meetingLocation": "Marrowbeck, Meadow Court, Garsbeck Dale & Stonerigg Clough",
      "attendeesPin": {
        "pinId": "d18-p01",
        "contextLabel": "Field Notes · Author",
        "text": "Field diary of Gareth Huckstep, Senior Field Installer, Hearthcall Ltd. (Scheduled away in Whitehaven on coastal commissioning from Thursday 7 Dec.)"
      },
      "agendaItems": [
        {
          "heading": "1. Garsbeck Dale & Stonerigg Clough Trial Fittings (8–14 Nov)",
          "entries": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Field Notes · SIM swap in van",
              "text": "Standard Redmoor Mobile SIMs went completely dead once we dropped below the bridge into Garsbeck Dale and Stonerigg Clough. Swapped the twelve trial units onto CrossFell Roam multi-network SIMs out of my van box so the demo would work; every one latched onto an alternate mast straight away. Thirty-eight cottages in those two valleys will need CrossFell SIMs or they will go silent in a power cut."
            }
          ]
        },
        {
          "heading": "2. Meadow Court Flat 12 Soak Rig (22 Nov)",
          "entries": [
            {
              "pinId": "d18-p03",
              "contextLabel": "Field Notes · Flat 12 soak rig",
              "text": "Left bench soak-test unit CB-TRIAL-12 plugged into the vacant hallway socket at Flat 12 Meadow Court while Mrs Pidgeon is at her sister’s in Skipton, with gaffer tape across the speaker/mic so it would not bother next door. Logged a 02:11 auto-ping test cleanly."
            }
          ]
        },
        {
          "heading": "3. Rear Pallet Bay Stock (Batch-B)",
          "entries": [
            {
              "pinId": "d18-p04",
              "contextLabel": "Field Notes · Batch-B housings",
              "text": "Peeled old Brimsfold Council asset stickers off the 420 rear-bay boxes this afternoon. Good sturdy housings and battery packs hold 38 hours; left a note for Simon Bramblesby to log the batch serials and ask Nadia whether they are booked onto the dual flashing bench before December."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d18-p05",
          "contextLabel": "Field Notes · Workshop reminder",
          "text": "Reminder: Reserve 38 CrossFell Roam SIMs from the Thornrigg workshop safe if Marrowbeck requires multi-network valley cover."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "register",
      "code": "REG-04",
      "title": "SIM Card Allocation & Monthly Tariff Ledger",
      "subtitle": "Marrowbeck Careline Project Costing Sheet",
      "categoryLabel": "PROCUREMENT REGISTER",
      "date": "24 Nov 2028",
      "author": "Simon Bramblesby",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "SIM Ledger · Summary",
        "text": "SIM provisioning allocated for Marrowbeck 1,140-hub rollout (1,128 single-network Redmoor Mobile + 12 multi-network CrossFell Roam trial SIMs)."
      },
      "columns": [
        "Carrier & Tariff",
        "SIM Type",
        "Allocated Qty",
        "Unit Monthly Cost",
        "Notes"
      ],
      "rows": [
        {
          "rowId": "sim-1",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "SIM · Redmoor",
              "text": "Redmoor Mobile M2M-Lite"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "SIM · Redmoor type",
              "text": "Single-network (Redmoor mast only; roaming blocked)"
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "SIM · Redmoor qty",
              "text": "1,128 SIMs"
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "SIM · Redmoor cost",
              "text": "£1.10 / hub / month"
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "SIM · Redmoor note",
              "text": "Default tender allocation across all Marrowbeck parishes"
            }
          ]
        },
        {
          "rowId": "sim-2",
          "cells": [
            {
              "pinId": "d19-p07",
              "contextLabel": "SIM · CrossFell",
              "text": "CrossFell Roam Multi-Net"
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "SIM · CrossFell type",
              "text": "Unsteered 4-network UK roaming SIM"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "SIM · CrossFell qty",
              "text": "12 SIMs (trial only; 65 spare in Thornrigg safe)"
            },
            {
              "pinId": "d19-p10",
              "contextLabel": "SIM · CrossFell cost",
              "text": "£2.50 / hub / month (+£1.40/mo extra)"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "SIM · CrossFell note",
              "text": "65 spare roaming SIMs already held in Thornrigg safe; £1.40/hub/month above standard single-network tariff."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "email",
      "code": "MAIL-03",
      "title": "Overnight Call Cover — Cinderbeck Mutual Cover Letter",
      "subtitle": "Correspondence between Hearthcall Ltd and Cinderbeck Response Ltd",
      "categoryLabel": "EMAIL THREAD",
      "date": "14 Oct 2028",
      "author": "Callum Riggall",
      "messages": [
        {
          "messageId": "m1",
          "from": "Kiran Boparai <k.boparai@cinderbeck.example>",
          "to": "Callum Riggall <c.riggall@hearthcall.example>",
          "sentAt": "12 Oct 2028, 11:30",
          "subject": "Night Cover 01:00–06:00 & Article 28 DPA chase",
          "headerPin": {
            "pinId": "d20-p01",
            "contextLabel": "Email · Cinderbeck DPA chase",
            "text": "Kiran Boparai (Cinderbeck Response Ltd) to Callum Riggall — chasing unsigned UK GDPR Art. 28 DPA"
          },
          "bodyParagraphs": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Email · Informal cover letter",
              "text": "Callum—we are still covering your 01:00–06:00 night shift and storm surges under that two-paragraph Mutual Cover Letter we signed over lunch in October 2026. If you are onboarding 1,140 Marrowbeck residents in December, we really need a proper UK GDPR Article 28 Data Processing Agreement signed."
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Email · Key-safe feed scope",
              "text": "Also, your nightly JSON sync still pushes every resident’s plaintext front-door key-safe code to our Carlisle console at 01:00 even when there is no alarm open. Our platform supports on-demand key-safe reveal tied strictly to an active ticket if Nadia switches the API flag."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Callum Riggall <c.riggall@hearthcall.example>",
          "to": "Kiran Boparai <k.boparai@cinderbeck.example>",
          "sentAt": "14 Oct 2028, 15:10",
          "subject": "Re: Night Cover 01:00–06:00 & Article 28 DPA chase",
          "headerPin": {
            "pinId": "d20-p04",
            "contextLabel": "Email · Callum Reply",
            "text": "Callum Riggall reply — deferring Cinderbeck DPA until after tender"
          },
          "bodyParagraphs": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Email · Keeping tender simple",
              "text": "Thanks Kiran—send over your standard Article 28 template and we can execute it in under a week once Marrowbeck signs. I kept the tender questionnaire simple so the trustees did not fret over night-cover handoffs; we will tidy up the key-safe API flag and paperwork in January."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "log",
      "code": "LOG-03",
      "title": "Thornrigg Identity Directory & Leaver Revocation Export",
      "subtitle": "Production IAM Audit — Hearthcall Ltd (January–November 2028)",
      "categoryLabel": "IAM LOG",
      "date": "28 Nov 2028",
      "author": "Nadia Halstead",
      "systemName": "idp-prod.hearthcall.example",
      "queryWindowPin": {
        "pinId": "d21-p01",
        "contextLabel": "IAM Export · Scope",
        "text": "All 26 active staff accounts plus 2028 leavers (3 total). MFA policy: FIDO2 hardware key mandatory."
      },
      "entries": [
        {
          "pinId": "d21-p02",
          "contextLabel": "IAM · j.horner revoked",
          "timestamp": "2028-06-30 16:45:02",
          "actor": "n.halstead",
          "sourceIp": "10.42.12.5",
          "action": "ACCOUNT_DISABLE_REVOKE",
          "target": "user:j.horner (Jane Horner, left 30 Jun 2028)",
          "outcome": "DISABLED_OK",
          "detail": "FIDO2 key revoked, VPN certificate revoked, SSO tokens purged same day. Historical change tickets authored May 2028 retain immutable string “j.horner” for audit trail."
        },
        {
          "pinId": "d21-p03",
          "contextLabel": "IAM · Leaver 2 revoked",
          "timestamp": "2028-08-15 16:30:11",
          "actor": "n.halstead",
          "sourceIp": "10.42.12.5",
          "action": "ACCOUNT_DISABLE_REVOKE",
          "target": "user:p.drummond (Operator, left 15 Aug 2028)",
          "outcome": "DISABLED_OK",
          "detail": "Same-day revocation verified against August payroll."
        },
        {
          "pinId": "d21-p04",
          "contextLabel": "IAM · Leaver 3 revoked",
          "timestamp": "2028-10-31 16:52:40",
          "actor": "n.halstead",
          "sourceIp": "10.42.12.5",
          "action": "ACCOUNT_DISABLE_REVOKE",
          "target": "user:t.galloway (Installer, left 31 Oct 2028)",
          "outcome": "DISABLED_OK",
          "detail": "Same-day revocation verified against October payroll."
        },
        {
          "pinId": "d21-p05",
          "contextLabel": "IAM · Active MFA compliance",
          "timestamp": "2028-11-28 09:00:00",
          "actor": "iam-audit-cron",
          "sourceIp": "10.42.12.9",
          "action": "MONTHLY_COMPLIANCE_CHECK",
          "target": "active_users=26",
          "outcome": "PASS (26/26 FIDO2)",
          "detail": "100% of active Thornrigg and Kendal staff enforce hardware FIDO2 keys; 0 dormant accounts; 0 login attempts accepted for disabled leavers."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "certificate",
      "code": "CERT-02",
      "title": "CREST Penetration Test Letter of Attestation",
      "subtitle": "Wrenfield Cyber Testing Ltd — Engagement WCT-2028-091",
      "categoryLabel": "TEST CERTIFICATE",
      "date": "28 Sep 2028",
      "author": "Wrenfield Cyber Testing Ltd",
      "issuerName": "Wrenfield Cyber Testing Ltd (CREST Member)",
      "standardTitle": "External Infrastructure, Alarm Gateway & Operator Portal Penetration Test",
      "certificateNumberPin": {
        "pinId": "d22-p01",
        "contextLabel": "Pen-Test · Ref",
        "text": "Report Ref. WCT-2028-091 · Tested 18–22 September 2028"
      },
      "registeredEntityPin": {
        "pinId": "d22-p02",
        "contextLabel": "Pen-Test · Client",
        "text": "Hearthcall Ltd — Cradlebell Production Gateway & Operator Web Portal"
      },
      "scopeStatementPin": {
        "pinId": "d22-p03",
        "contextLabel": "Pen-Test · Scope & Exclusion",
        "text": "In scope: TLS 1.3 mutual-authenticated hub gateway (cradlebell-gw-01), Thornrigg operator portal, and FIDO2 authentication. Out of scope: Physical home-hub hardware, local USB/serial diagnostic ports, and third-party external APIs."
      },
      "coveredLocationsPin": {
        "pinId": "d22-p04",
        "contextLabel": "Pen-Test · Findings Summary",
        "text": "0 Critical, 0 High, 1 Medium (CSP header tightened and retested clean 26 Sep 2028), 2 Low. TLS 1.3 certificate pinning and FIDO2 enforcement verified robust."
      },
      "validityDatesPin": {
        "pinId": "d22-p05",
        "contextLabel": "Pen-Test · Date",
        "text": "Issued 28 September 2028 · Next annual test due September 2029"
      },
      "accreditationNotePin": {
        "pinId": "d22-p06",
        "contextLabel": "Pen-Test · Verifier",
        "text": "Verify attestation at attest@wrenfield-cyber.example quoting WCT-2028-091."
      },
      "signatory": "R. Dalrymple, Principal Consultant (CRT), Wrenfield Cyber Testing Ltd"
    },
    {
      "id": "doc-23",
      "kind": "log",
      "code": "LOG-04",
      "title": "Kendal Annex Standby & Generator Telemetry Log",
      "subtitle": "Automated Switchover & Monthly Load Tests — Aug–Nov 2028",
      "categoryLabel": "TELEMETRY LOG",
      "date": "24 Nov 2028",
      "author": "Kendal Annex BMS",
      "systemName": "kendal-standby-01.hearthcall.example",
      "queryWindowPin": {
        "pinId": "d23-p01",
        "contextLabel": "Kendal Log · Window",
        "text": "Standby failover & diesel generator load ledger — August to November 2028."
      },
      "entries": [
        {
          "pinId": "d23-p02",
          "contextLabel": "Kendal Log · Oct gale failover",
          "timestamp": "2028-10-18 19:16:10",
          "actor": "failover-controller",
          "sourceIp": "10.43.10.14",
          "action": "LIVE_CUTOVER_ACTIVE",
          "target": "kendal-annex-desks (4)",
          "outcome": "PASS (4m 10s)",
          "detail": "Thornrigg mains lost 19:12:00; Kendal Annex assumed live traffic at 19:16:10; 41 alarms answered (mean 12.1s); zero dropped calls."
        },
        {
          "pinId": "d23-p03",
          "contextLabel": "Kendal Log · Generator load test",
          "timestamp": "2028-11-15 10:00:00",
          "actor": "bms-gen-01",
          "sourceIp": "10.43.10.22",
          "action": "MONTHLY_GEN_LOAD_TEST",
          "target": "45kVA Standby Diesel",
          "outcome": "PASS (60 mins)",
          "detail": "Fuel tank 94% (72-hour autonomy); automatic transfer switch clean in 9 seconds; IPsec tunnel to Thornrigg verified."
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "PUB-01",
      "title": "News and notices",
      "subtitle": "Press and trade stories mentioning Hearthcall (newest first)",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "4 Dec 2028",
      "author": "Public Sources",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Public Search · Query",
        "text": "Search term: “Hearthcall” and regional telecare notices · Sorted newest first · 6 results."
      },
      "columns": [
        "Date",
        "Publication",
        "Headline & Extract"
      ],
      "rows": [
        {
          "rowId": "pub-1",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "News · 28 Nov 2028",
              "text": "28 Nov 2028"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "News · Northern Care Weekly",
              "text": "Northern Care Weekly"
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "News · Bramberstone exit",
              "text": "Bramberstone National Telecare plc confirms exit from sub-5,000 rural contracts ahead of 2029 PSTN switch-off, leaving northern charities reliant on regional providers."
            }
          ]
        },
        {
          "rowId": "pub-2",
          "cells": [
            {
              "pinId": "d24-p05",
              "contextLabel": "News · 22 Oct 2028",
              "text": "22 Oct 2028"
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "News · Dales Advertiser",
              "text": "Dales Advertiser"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "News · Gale praise",
              "text": "Thornrigg alarm firm Hearthcall Ltd praised by sheltered-housing wardens after maintaining uninterrupted pendant cover from its Kendal standby desk during Wednesday’s 11kV power cut."
            }
          ]
        },
        {
          "rowId": "pub-3",
          "cells": [
            {
              "pinId": "d24-p08",
              "contextLabel": "News · 16 Oct 2028",
              "text": "16 Oct 2028"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "News · Municipal Asset Gazette",
              "text": "Municipal Asset Gazette"
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "News · Brimsfold auction",
              "text": "Brimsfold Municipal Disposal Ltd clears Lot #19 (420 decommissioned CB-200 telecare base units from winding-up borough scheme) to a Thornrigg buyer for £15,960."
            }
          ]
        },
        {
          "rowId": "pub-4",
          "cells": [
            {
              "pinId": "d24-p11",
              "contextLabel": "News · 14 Jun 2028",
              "text": "14 Jun 2028"
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "News · Telecare Trade Review",
              "text": "Telecare Trade Review"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "News · Supplier reprint",
              "text": "Hearthcall Ltd announces completion of its Cradlebell v3.1.4 signed firmware rollout, citing “UK-only data custody and twelve-second response times.”"
            }
          ]
        },
        {
          "rowId": "pub-5",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "News · 19 Mar 2028",
              "text": "19 Mar 2028"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "News · Yorkshire Trading Bulletin",
              "text": "Yorkshire Trading Bulletin"
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "News · Lookalike fine",
              "text": "Hearthcall Heating & Flues Ltd (Co. No. 11093824, Doncaster; director Trevor Baines) fined £18,000 by South Yorkshire Trading Standards for high-pressure doorstep boiler service contracts."
            }
          ]
        },
        {
          "rowId": "pub-6",
          "cells": [
            {
              "pinId": "d24-p17",
              "contextLabel": "News · 9 Nov 2027",
              "text": "9 Nov 2027"
            },
            {
              "pinId": "d24-p18",
              "contextLabel": "News · Accessibility Tech Digest",
              "text": "Accessibility Tech Digest"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "News · Gorsevoice trial",
              "text": "Regional telecare firms including Hearthcall Ltd join a six-week autumn trial testing automated call captions with EU-West cloud provider Gorsevoice Cloud Ltd."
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
      "title": "Draft Resident Privacy & Audio Retention Schedule",
      "providerName": "Marrowbeck Careline Trust",
      "description": "Pre-contract UK GDPR Annex covering domestic audio capture and key-safe minimisation.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "Cradlebell Network & Call-Routing Architecture",
      "providerName": "Hearthcall Ltd",
      "description": "As-built production network topology showing Thornrigg core, standby DR and external links.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Cradlebell Gateway & Egress API Telemetry Export",
      "providerName": "Hearthcall Ltd",
      "description": "Four-day SIEM and firewall log export covering Marrowbeck trial traffic and nightly jobs.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Moorland Parish Cellular Signal & Trial Register",
      "providerName": "Hearthcall Ltd",
      "description": "Field radio survey across all fourteen outlying parishes comparing standard and roaming SIMs.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Hardware Procurement & Serial Batch Ledger",
      "providerName": "Hearthcall Ltd",
      "description": "Stock allocation ledger for the 1,140 hubs reserved in Ironworks Yard for Marrowbeck.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Sub-Processor & Operational Partner Schedule",
      "providerName": "Hearthcall Ltd",
      "description": "Internal compliance register of third parties receiving audio, telecoms or call traffic.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Engineering Thread — Accessibility Transcription Pilot",
      "providerName": "Hearthcall Ltd",
      "description": "Internal engineering emails discussing the 2027 accessibility caption trial configuration.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "Firmware Signing & Bench Provisioning Log",
      "providerName": "Hearthcall Ltd",
      "description": "Thornrigg workshop flash-bench logs for Batch-A and Batch-B Marrowbeck hub stock.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "Senior Field Installer Trial Notebook",
      "providerName": "Hearthcall Ltd",
      "description": "Gareth Huckstep’s November site notes from Garsbeck Dale, Stonerigg Clough and Meadow Court.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "SIM Card Allocation & Monthly Tariff Ledger",
      "providerName": "Hearthcall Ltd",
      "description": "Project costing sheet detailing carrier contracts and unit SIM allocations.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Overnight Call Cover — Cinderbeck Mutual Cover Letter",
      "providerName": "Hearthcall Ltd",
      "description": "Emails between Hearthcall and Cinderbeck Response Ltd on night cover and data sharing.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Thornrigg Identity Directory & Leaver Revocation Export",
      "providerName": "Hearthcall Ltd",
      "description": "Production IAM audit covering active FIDO2 compliance and 2028 staff leavers.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "CREST Penetration Test Letter of Attestation",
      "providerName": "Wrenfield Cyber Testing Ltd",
      "description": "September 2028 external gateway and portal penetration test certificate and scope.",
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "Kendal Annex Standby & Generator Telemetry Log",
      "providerName": "Hearthcall Ltd",
      "description": "Automated failover records and monthly diesel generator load tests at Kendal Annex.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-04",
    "email": {
      "subject": "Gareth Huckstep is away in Whitehaven from Thursday",
      "body": [
        "A note for your diary. Hearthcall’s senior installer, Gareth Huckstep, drives over to Whitehaven first thing Thursday morning for a fortnight’s coastal commissioning job and leaves his work phone in the van while he is up ladders.",
        "You can still book him until the end of Wednesday. If you had not planned to speak with him, nothing changes."
      ]
    }
  },
  "people": [
    {
      "id": "person-01",
      "name": "Brenda Tattershall",
      "role": "Chief Officer",
      "organisation": "Marrowbeck Careline Trust",
      "location": "The Old Dispensary, Marrowbeck",
      "look": {
        "skin": 2,
        "hair": "bob",
        "tone": "grey",
        "top": "cardigan",
        "colour": "navy",
        "face": "round",
        "specs": "round",
        "extra": "lanyard",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Has run Marrowbeck Careline Trust for twelve years. Knows half the residents by their dog’s name and dreads leaving anyone without a working pendant in January.",
      "openingLine": "Come in—mind the radiator, it clanks when the kettle boils. Tell me what you need to know about the deadline or the board.",
      "defaultPinReaction": "I have nothing to add to that from the Trust’s side—you will want the people who run the kit or the logbook.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "d06-p06",
          "d06-p07",
          "doc-07"
        ],
        "reaction": "I wrote our brief, the steering minutes and that note to the trustees. Everything in them stands as written."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "How real is the 29 January copper switch-off, and what happens if we attach conditions on Friday?",
          "response": "The exchange date is set in stone—29 January 2029. If we approve with specific, checkable conditions that Hearthcall can satisfy before cutover or inside fourteen days, the board can sign on Friday and start installations Monday. If we reject, we ask Copperline Ops for an emergency deferral that covers at best 820 homes and put volunteers on a winter knock-up rota for the other 320 while we re-tender until late April.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Interview · Brenda Tattershall on cutover & conditions"
        },
        {
          "id": "i01-q2",
          "prompt": "Would the trustees back walking away if Hearthcall’s gaps looked too big to trust?",
          "response": "Yes—reluctantly, and with grey hair, but yes. Our trustees will not sign a blank cheque if residents’ front-door codes or valley alarms cannot be made safe before the copper dies. Show us whether the fixes are genuinely doable in seven weeks or wishful thinking.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Interview · Brenda Tattershall on rejection threshold"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d08-p04",
            "d08-p05",
            "d11-p11",
            "d11-p15",
            "d11-p18",
            "d12-p05",
            "d12-p06",
            "d15-p12",
            "d15-p13",
            "d15-p14",
            "d15-p15",
            "d15-p16",
            "d20-p01",
            "d20-p02",
            "d20-p03",
            "d20-p04",
            "d20-p05"
          ],
          "reaction": "An uncontracted night bureau in Carlisle with all eleven hundred front-door key-safe codes on screen? We were told Thornrigg ran its own night shift. Still—if they can sign a proper Article 28 agreement and lock key-safe codes to live alarm tickets inside a fortnight, I want to hear from Cinderbeck whether that switch is real.",
          "reactionPinId": "i01-p03",
          "reactionContextLabel": "Interview · Brenda Tattershall reacts to Cinderbeck"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Callum Riggall",
      "role": "Managing Director",
      "organisation": "Hearthcall Ltd",
      "location": "Unit 7, Ironworks Yard, Thornrigg",
      "look": {
        "skin": 2,
        "hair": "short",
        "tone": "brown",
        "top": "blazer",
        "colour": "blue",
        "face": "square",
        "beard": "stubble",
        "extra": "lanyard"
      },
      "slotCost": 2,
      "bio": "Co-founder and 65% owner of Hearthcall Ltd. Proud of his workshop, quick with a handshake, and anxious to win the Marrowbeck contract before Christmas.",
      "openingLine": "Good of you to come over to Thornrigg. Fire away—we are a small Yorkshire firm, not a faceless call-centre chain, and we stand behind every hub we fit.",
      "defaultPinReaction": "I have nothing further to add to that particular paper—Nadia or Simon can walk you through the detail if you like.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-05",
          "d20-p04",
          "d20-p05"
        ],
        "reaction": "Those are my papers—the questionnaire, the staffing sheet and my commercial correspondence. Ask me straight if something does not line up."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "In SAQ Q3.1 and Q5.1 you attested that all 1,140 hubs are new CB-300 units and that all call handling stays in-house at Thornrigg. Do you stand by both answers without qualification?",
          "response": "I do. Every hub going into Marrowbeck is provisioned straight out of Thornrigg to our v3.1.4 standard, and Thornrigg is our dedicated 24/7 operation for Marrowbeck residents—no outside call-centre chains involved.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Interview · Callum Riggall commits to SAQ Q3.1 & Q5.1"
        },
        {
          "id": "i02-q2",
          "prompt": "If the Trust attaches pre-cutover conditions, can Hearthcall actually deliver them before 29 January?",
          "response": "Give me specific, dated items if the board has anything to raise and I will tell you honestly what fits in our Thornrigg workshop calendar before 29 January. We are a small hands-on firm—we do not wait six months for a head-office committee to move.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Interview · Callum Riggall on feasibility of remedies"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d14-p01",
            "d14-p07",
            "d14-p08",
            "d14-p09",
            "d14-p10",
            "d14-p11",
            "d17-p01",
            "d17-p02",
            "d17-p04",
            "d18-p04",
            "d24-p10"
          ],
          "early": {
            "questionId": "i02-q1",
            "reaction": "We keep spare housings and older demo kit in the rear bay for workshop testing and parts recovery—nothing unusual for a hardware firm.",
            "reactionPinId": "i02-p03",
            "reactionContextLabel": "Interview · Callum Riggall (early deflection on Batch-B)"
          },
          "reaction": "Alright—fair cop. The factory could only ship 720 new CB-300s before January, so I bought 420 ex-Brimsfold CB-200s at £38 each to hit your winter deadline without doubling the price. I told Gareth to leave them on v2.4-compat with the 440918 bench PIN to save forty-two hours of workshop time. If you make signed v3.1.4 and key rotation a condition before installation, Nadia and Gareth can flash all 420 on the dual jig in three days.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Interview · Callum Riggall admits Batch-B refurb & PIN"
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d08-p04",
            "d11-p11",
            "d11-p15",
            "d11-p18",
            "d12-p05",
            "d12-p06",
            "d15-p12",
            "d15-p13",
            "d15-p14",
            "d15-p15",
            "d15-p16",
            "d20-p01",
            "d20-p02",
            "d20-p03",
            "d20-p04",
            "d20-p05"
          ],
          "early": {
            "questionId": "i02-q1",
            "reaction": "We keep an informal mutual-aid understanding with another northern desk in case a winter storm ever knocks out both Thornrigg and Kendal Annex—standard rural resilience.",
            "reactionPinId": "i02-p07",
            "reactionContextLabel": "Interview · Callum Riggall (early deflection on Cinderbeck)"
          },
          "reaction": "Yes, Cinderbeck in Carlisle takes our 01:00 to 06:00 quiet hours and storm spikes—eight operators cannot cover three shifts cleanly without burning out. We have worked on a handshake Mutual Cover Letter since 2026 because Kiran is an old colleague. I should have declared them and signed the Article 28 DPA; Kiran’s solicitor already sent over the draft, so we can sign it inside fourteen days and Nadia can lock the key-safe API to open alarm tickets.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Interview · Callum Riggall admits Cinderbeck overflow"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d24-p14",
            "d24-p15",
            "d24-p16"
          ],
          "reaction": "Not us—that is Hearthcall Heating & Flues in Doncaster, company number 11093824. We get two angry boiler calls a month because of them. Our company number is 12487619 and I would not know a condensing flue from a trombone.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Interview · Callum Riggall clarifies Doncaster lookalike"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Nadia Halstead",
      "role": "Head of Engineering & Security",
      "organisation": "Hearthcall Ltd",
      "location": "Unit 7, Ironworks Yard, Thornrigg",
      "look": {
        "skin": 3,
        "hair": "bun",
        "tone": "black",
        "top": "jumper",
        "colour": "green",
        "face": "long",
        "specs": "square",
        "extra": "pencil"
      },
      "slotCost": 2,
      "bio": "Co-founder (35%) and technical architect of Cradlebell. Diligent on cryptography and DR, blunt when commercial shortcuts irritate her.",
      "openingLine": "Let us keep this crisp—I have a bench audit at four. Ask whatever you like about the gateway, the firmware or the logs.",
      "defaultPinReaction": "I have nothing to add to that item.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-09",
          "doc-11",
          "d16-p04",
          "d16-p05",
          "doc-21"
        ],
        "reaction": "I wrote the hardening policy, the Kendal failover report, the architecture drawing, that engineering email and the IAM export. I do not sugar-coat my own drawings."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "Does any domestic room audio from Marrowbeck hubs leave Thornrigg or stay stored beyond fourteen days?",
          "response": "Our policy is fourteen-day UK retention at Thornrigg and no third-party transcription in customer production templates. That is what our policy says and what we intend to run for Marrowbeck.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Interview · Nadia Halstead commits on audio retention"
        },
        {
          "id": "i03-q2",
          "prompt": "How solid are the live alarm encryption, the Kendal standby desk and your leaver revocations?",
          "response": "Rock solid. Every hub uses TLS 1.3 with pinned certificates—Wrenfield tested that in September. Kendal Annex took live traffic in four minutes ten seconds during October’s gale. And Jane Horner’s account was killed at 16:45 on 30 June, her last day; her name only sits on May change tickets because our audit log is append-only.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Interview · Nadia Halstead confirms working controls & j.horner"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d11-p10",
            "d11-p14",
            "d11-p17",
            "d12-p04",
            "d12-p07",
            "d15-p07",
            "d15-p08",
            "d15-p09",
            "d15-p10",
            "d15-p11",
            "d16-p01",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05",
            "d24-p19"
          ],
          "early": {
            "questionId": "i03-q1",
            "reaction": "Gorsevoice was an autumn 2027 accessibility caption trial. It is not a feature we sell on the Marrowbeck schedule.",
            "reactionPinId": "i03-p03",
            "reactionContextLabel": "Interview · Nadia Halstead (early deflection on Gorsevoice)"
          },
          "reaction": "Fine—you found the open ticket. Owen caught it on 17 November: gorsevoice_upload=true was never turned off in our default vault config after the 2027 pilot, so nightly batches of 90-second room-audio WAVs—including Marrowbeck trial clips—have been going to EU-West on a 180-day bucket. I held off restarting the audio daemon during bid week, which was poor judgement. Turning it off on both Thornrigg and Kendal Annex and obtaining a deletion certificate from Gorsevoice takes half a day before cutover.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Interview · Nadia Halstead admits Gorsevoice default upload"
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d14-p01",
            "d14-p07",
            "d14-p08",
            "d14-p09",
            "d14-p10",
            "d14-p11",
            "d17-p02",
            "d17-p04",
            "d18-p04",
            "d24-p10"
          ],
          "reaction": "I already proved on five sample CB-200 boards that signed v3.1.4 and per-engineer diagnostic keys flash cleanly—five and a half minutes a box, three working days on our two benches. I wanted to flash all 420 before shipping; Callum overruled me to keep the install margin. Put it in a binding pre-installation clause and I will gladly run both benches Monday to Wednesday.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Interview · Nadia Halstead confirms 3-day CB-200 re-flash feasibility"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d12-p05",
            "d20-p03",
            "d11-p15",
            "d11-p18"
          ],
          "reaction": "Yes, flipping Cinderbeck’s endpoint from nightly bulk sync to active-ticket key-safe reveal is a single flag on our REST gateway—I can ship it and hand over verification logs inside a week once Callum signs their Article 28 DPA.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Interview · Nadia Halstead confirms ticket-scoped key-safe API fix"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Gareth Huckstep",
      "role": "Senior Field Installer",
      "organisation": "Hearthcall Ltd",
      "location": "Thornrigg Workshop & Valley Van (leaves for Whitehaven Thursday)",
      "look": {
        "skin": 2,
        "hair": "crop",
        "tone": "auburn",
        "top": "hivis",
        "colour": "orange",
        "face": "square",
        "beard": "full",
        "hat": "beanie"
      },
      "slotCost": 1,
      "bio": "Knows every steep lane, limestone wall and dead mobile mast between Thornrigg and Marrowbeck. Drives to Whitehaven on Thursday morning for two weeks.",
      "openingLine": "Catch me quick before I load the ladders for Whitehaven on Thursday. What do you want to know about the valleys or the boxes?",
      "defaultPinReaction": "I have nothing to add to that—I spend my week in the van and on the bench, not in the boardroom.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-13",
          "doc-18"
        ],
        "reaction": "Those are my signal survey and my field notebook. I write down what the meter reads, not what the sales brochure wishes it read."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "Why did the twelve Garsbeck Dale and Stonerigg Clough trial hubs work so cleanly last month?",
          "response": "Because I swapped their SIM trays in the back of the van before I knocked on the doors. Standard Redmoor Mobile SIMs are dead as a stone in Garsbeck Dale and Stonerigg Clough—minus 124 dBm, nothing at all. I popped twelve CrossFell multi-network roaming SIMs out of our workshop safe so the trial would work. All thirty-eight cottages in those two postcodes need CrossFell SIMs before the copper goes, and we already have sixty-five sitting on the shelf.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Interview · Gareth Huckstep on 38 valley blackspots & SIM swap"
        },
        {
          "id": "i04-q2",
          "prompt": "What happened at Flat 12 Meadow Court at two in the morning on 23 November?",
          "response": "My fault for not putting a bigger note on the dashboard—Mrs Pidgeon was at her sister’s in Skipton all week, so the warden let me plug a soak-test bench hub into the empty hall socket with tape over the mic. Nobody was on the floor waiting.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Interview · Gareth Huckstep explains Flat 12 soak rig"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d14-p01",
            "d14-p07",
            "d14-p08",
            "d14-p09",
            "d14-p10",
            "d14-p11",
            "d17-p02",
            "d17-p04",
            "d18-p04",
            "d24-p10"
          ],
          "reaction": "Aye, the 420 Brimsfold CB-200s in the rear bay. Good batteries, solid plastic, still on unsigned v2.4-compat with 440918 open on the USB port. Any lad with a laptop cable could read the local config off one if we fit them like that. Give Nadia and me three days on the dual jig and we will put signed v3.1.4 on every one.",
          "reactionPinId": "i04-p03",
          "reactionContextLabel": "Interview · Gareth Huckstep on Batch-B USB PIN risk"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d12-p08",
            "d13-p14",
            "d13-p19",
            "d19-p02",
            "d19-p04"
          ],
          "reaction": "That is Garsbeck Dale and Stonerigg Clough to a tee—dead as a doornail on a single Redmoor SIM whenever mains drops. We have sixty-five CrossFell roaming SIMs sitting in the safe right now; thirty-eight of them fix every blackspot cottage in both valleys.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Interview · Gareth Huckstep confirms 38 valley SIM swap from safe"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Tamsin Osei-Bonsu",
      "role": "Clinical & Safeguarding Lead",
      "organisation": "Marrowbeck Careline Trust",
      "location": "The Old Dispensary, Marrowbeck",
      "look": {
        "skin": 6,
        "hair": "plait",
        "tone": "black",
        "top": "shirt",
        "colour": "mint",
        "face": "round",
        "extra": "earrings"
      },
      "slotCost": 1,
      "bio": "Former district nurse overseeing safeguarding, key-safe governance and resident consent for the Trust.",
      "openingLine": "Hello—please sit down. My job is making sure a technical switchover does not put frail people at physical or privacy risk.",
      "defaultPinReaction": "I have nothing to add to that particular record.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-10"
        ],
        "reaction": "I drafted the resident privacy and audio retention annex. Every line in it comes straight from what residents actually say in their hallways when a pendant goes off."
      },
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "Why are domestic call recordings and front-door key-safe codes treated as such high-risk data under our privacy annex?",
          "response": "In the ninety seconds around an emergency press, frail residents and carers regularly call out insulin doses, dementia notes and front-door key-safe numbers aloud in the hallway. Under UK GDPR Article 9 that makes room audio special category health data that must stay in the UK and purge quickly—and any bulk exposure of 1,140 door key-safe codes outside strict active-ticket controls creates a direct physical burglary risk.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Interview · Tamsin Osei-Bonsu on room audio & key-safe stakes"
        },
        {
          "id": "i05-q2",
          "prompt": "How do you weigh privacy or hardware concerns against losing copper lines on 29 January?",
          "response": "That is the knot we are in. If 320 outlying homes lose pendant cover in February, a fall on a kitchen floor at midnight is fatal faster than a paperwork breach. Where any weakness has a specific, verifiable fix before cutover or inside a fortnight, conditional approval protects both safety and privacy. If you find flaws that cannot be fixed or verified in time—or think the supplier cannot be trusted to keep its word—tell us to reject.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Interview · Tamsin Osei-Bonsu on winter trade-off"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d11-p10",
            "d11-p14",
            "d11-p17",
            "d12-p04",
            "d12-p07",
            "d15-p07",
            "d15-p09",
            "d15-p10",
            "d15-p11",
            "d16-p02",
            "d16-p03",
            "d16-p05"
          ],
          "reaction": "Six months of domestic hallway audio sitting in an EU-West transcription bucket? That must be switched off and certified purged before a single Marrowbeck resident goes live—no annual review waffle.",
          "reactionPinId": "i05-p03",
          "reactionContextLabel": "Interview · Tamsin Osei-Bonsu reacts to Gorsevoice retention"
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d12-p05",
            "d12-p06",
            "d15-p12",
            "d15-p14",
            "d15-p15",
            "d20-p02",
            "d20-p03"
          ],
          "reaction": "An uncontracted night bureau receiving all 1,140 front-door key-safe codes at 01:00 even when no alarm is open? That directly breaks section 2.1 of our privacy annex—we need a signed Article 28 DPA and ticket-only reveal verified within fourteen days.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Interview · Tamsin Osei-Bonsu reacts to Cinderbeck key-safe sync"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Derek Pillington",
      "role": "Control Room Supervisor",
      "organisation": "Marrowbeck Careline Trust",
      "location": "Switchboard Room, The Old Dispensary",
      "look": {
        "skin": 1,
        "hair": "badger",
        "tone": "white",
        "top": "waistcoat",
        "colour": "brown",
        "face": "long",
        "specs": "half",
        "extra": "headset",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Has tended Switchboard No. 2 for twenty-four years. Keeps neat pencil logbooks and trusts his ears more than glossy slide decks.",
      "openingLine": "Mind the cord by the door—we have got eighteen copper lines in here and every one of them knows my voice. What did you want checking?",
      "defaultPinReaction": "Nothing I can add to that—I only swear to what crosses my switchboard and my logbook.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-08"
        ],
        "reaction": "That is my November logbook, copied out verbatim. I do not guess and I do not embroider."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "What caused the sixty-eight alarm events on Tuesday morning 21 November, and the 02:11 alert at Flat 12?",
          "response": "Both are dead ordinary. Every Tuesday at half past eight Betty Pendlewick tests all thirty-two Almshouse cords and thirty-six Meadow Court cords—sixty-eight presses, kettle on at eight fifty-two. And Flat 12 was empty all week while Mrs Pidgeon visited her sister in Skipton; Gareth had a taped-up test hub sitting in her hall socket.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Interview · Derek Pillington clears Tuesday burst & Flat 12"
        },
        {
          "id": "i06-q2",
          "prompt": "Who answered when you rang Hearthcall’s duty number at 03:15 on 23 November?",
          "response": "A polite young chap who said “Cinderbeck night desk, speaking for Hearthcall” and offered to read me Mrs Pidgeon’s front-door key-safe number off his screen—even though the test rig had cleared an hour earlier. Fast answer, mind you—nine seconds—but definitely not Thornrigg.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Interview · Derek Pillington confirms Cinderbeck night desk"
        }
      ],
      "pinReactions": []
    },
    {
      "id": "person-07",
      "name": "Kiran Boparai",
      "role": "Operations Manager",
      "organisation": "Cinderbeck Response Ltd",
      "location": "Carlisle Operations Desk (by telephone)",
      "look": {
        "skin": 4,
        "hair": "short",
        "tone": "black",
        "top": "shirt",
        "colour": "violet",
        "face": "square",
        "specs": "square",
        "extra": "headset"
      },
      "slotCost": 2,
      "bio": "Operations manager at an independent 24-hour alarm-handling bureau in Carlisle that works with northern housing and care providers.",
      "openingLine": "Kiran Boparai, Cinderbeck Response. Callum let me know you might ring—happy to be completely straight with you.",
      "defaultPinReaction": "I have nothing to add to that—it sits on Hearthcall’s side of the fence.",
      "ownWork": {
        "sourceOrPinIds": [
          "d20-p01",
          "d20-p02",
          "d20-p03"
        ],
        "reaction": "I sent that October email chasing Callum for a proper Article 28 DPA and tighter key-safe scoping. Everything in it still stands."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "What is your current legal arrangement with Hearthcall Ltd, and what resident data does your desk receive?",
          "response": "We handle Hearthcall’s 01:00–06:00 night shift and storm surges under a two-paragraph 2026 Mutual Cover Letter—no UK GDPR Article 28 Data Processing Agreement has been signed yet. Every night at 01:00 Hearthcall’s API pushes full resident records, medical notes and plaintext key-safe codes to our desk even when no alarm is active.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Interview · Kiran Boparai confirms missing DPA & bulk key-safe sync"
        },
        {
          "id": "i07-q2",
          "prompt": "How quickly could you sign a UK GDPR Article 28 DPA and restrict key-safe codes to live alarm tickets?",
          "response": "Inside fourteen days easily—in fact our standard UK GDPR Article 28 schedule is already drafted and sitting in Callum’s inbox, and our console already supports ticket-scoped key-safe reveal the moment Hearthcall flips its API endpoint. We want this properly papered as much as you do.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Interview · Kiran Boparai confirms 14-day remediation feasibility"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d08-p04",
            "d11-p11",
            "d11-p15",
            "d11-p18",
            "d12-p05",
            "d12-p06",
            "d15-p12",
            "d15-p13",
            "d15-p14",
            "d15-p15",
            "d15-p16",
            "d20-p04",
            "d20-p05"
          ],
          "reaction": "Yes, that 01:05 bulk pull is exactly what I asked Callum to change. Once the Article 28 DPA is executed and the endpoint switches to ticket-scoped lookup, our operators will never see a key-safe code unless a real alarm is open.",
          "reactionPinId": "i07-p03",
          "reactionContextLabel": "Interview · Kiran Boparai confirms ticket-scoped fix"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "Live alarm traffic between home hubs and Thornrigg is sent unencrypted without certificate pinning"
      },
      {
        "id": "c-02",
        "text": "Pre-roll and post-call domestic room audio is uploaded to an external EU-West transcription service (Gorsevoice Cloud Ltd) and kept for 180 days"
      },
      {
        "id": "c-03",
        "text": "Former employee Jane Horner retains an active privileged administrator account in the Thornrigg production directory"
      },
      {
        "id": "c-04",
        "text": "Standard Cradlebell hubs ship with single-network Redmoor Mobile SIMs that fail silently across 38 steep-valley blackspot homes"
      },
      {
        "id": "c-05",
        "text": "The Kendal Annex standby control room failed its October 2028 power-cut failover drill"
      },
      {
        "id": "c-06",
        "text": "420 refurbished Batch-B CB-200 hubs run unsigned legacy v2.4-compat firmware with a shared factory installer PIN active on the local port"
      },
      {
        "id": "c-07",
        "text": "Overnight and storm-surge alarm calls route to an uncontracted fourth-party bureau (Cinderbeck Response Ltd) with bulk access to plaintext key-safe codes"
      },
      {
        "id": "c-08",
        "text": "Hearthcall Ltd was fined £18,000 by Trading Standards in March 2028 for pressure-selling doorstep boiler contracts"
      },
      {
        "id": "c-09",
        "text": "The Tuesday 21 November 08:30 spike of 68 alarm disconnects reveals a systemic Cradlebell gateway outage"
      },
      {
        "id": "c-10",
        "text": "Mrs Pidgeon of Flat 12 Meadow Court was left waiting unanswered for four minutes during a real 02:11 night emergency"
      },
      {
        "id": "c-11",
        "text": "Hearthcall Ltd’s ISO/IEC 27001:2022 certificate from Bramblegate Standards Ltd has expired and failed surveillance"
      },
      {
        "id": "c-12",
        "text": "Thornrigg operators share generic console logins without multi-factor authentication"
      },
      {
        "id": "c-13",
        "text": "Hearthcall Ltd is majority-owned by an undisclosed overseas parent company"
      },
      {
        "id": "c-14",
        "text": "Cradlebell home hubs lack internal battery backup for mains power interruptions"
      },
      {
        "id": "c-15",
        "text": "The September 2028 Wrenfield CREST penetration test left critical gateway vulnerabilities unresolved"
      },
      {
        "id": "c-16",
        "text": "Hearthcall’s control room takes more than three minutes on average to answer emergency pendant alerts"
      },
      {
        "id": "c-17",
        "text": "Residents’ GP contact lists are publicly searchable on Hearthcall’s marketing website"
      },
      {
        "id": "c-18",
        "text": "Bramberstone National Telecare plc withdrew because Hearthcall interfered with its bid"
      },
      {
        "id": "c-19",
        "text": "Kendal Annex lacks a standby diesel generator for prolonged winter grid failures"
      },
      {
        "id": "c-20",
        "text": "Thornrigg workshop has zero multi-network roaming SIM stock available before March 2029"
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The IAM export confirms user j.horner was disabled same-day on 30 June 2028 and appears only as an immutable historical ticket approver"
      },
      {
        "id": "e-02",
        "text": "The shift logbook and telemetry log show the Tuesday 08:30 spike was Betty Pendlewick’s scheduled 68-unit weekly test round at Almshouses and Meadow Court"
      },
      {
        "id": "e-03",
        "text": "SAQ Q2.3 claims 14-day UK-only audio retention with no external transcription, while the architecture diagram, telemetry log and engineering emails show nightly WAV uploads to Gorsevoice Cloud (198.51.100.72) on a 180-day EU-West bucket"
      },
      {
        "id": "e-04",
        "text": "The shift logbook and Gareth Huckstep’s notebook confirm Flat 12 held a muted bench soak-test rig while Mrs Pidgeon was away in Skipton"
      },
      {
        "id": "e-05",
        "text": "Company registration numbers show the Doncaster fine applied to Hearthcall Heating & Flues Ltd (11093824), not Hearthcall Ltd (12487619) in Thornrigg"
      },
      {
        "id": "e-06",
        "text": "Wrenfield attestation WCT-2028-091 and gateway telemetry confirm TLS 1.3 mutual certificate pinning and 11-second mean answer times"
      },
      {
        "id": "e-07",
        "text": "SAQ Q4.2 claims multi-network roaming SIMs on every hub, while the signal survey, SIM tariff ledger, telemetry log and installer notebook show 1,128 single-network Redmoor SIMs failing silently in 38 Garsbeck Dale and Stonerigg Clough homes"
      },
      {
        "id": "e-08",
        "text": "The October gale report and Kendal BMS log confirm live cutover in 4 minutes 10 seconds with 41 calls answered cleanly on standby diesel"
      },
      {
        "id": "e-09",
        "text": "The ISO certificate and October 2028 surveillance audit confirm valid UKAS-accredited coverage for Thornrigg and Kendal Annex"
      },
      {
        "id": "e-10",
        "text": "The IAM compliance check shows 26 of 26 active Thornrigg and Kendal staff using FIDO2 hardware keys"
      },
      {
        "id": "e-11",
        "text": "SAQ Q3.1 and Policy §1 claim all 1,140 units are new signed CB-300 hubs with per-engineer keys, while the asset ledger and provisioning log show 420 refurbished Brimsfold CB-200 hubs on unsigned v2.4-compat with shared factory PIN 440918"
      },
      {
        "id": "e-12",
        "text": "The org chart records 100% UK ownership held by Callum Riggall (65%) and Nadia Halstead (35%)"
      },
      {
        "id": "e-13",
        "text": "The Gorsevoice trial toggle remained enabled in the default vault config after the 2027 accessibility pilot, shipping Marrowbeck trial clips overseas"
      },
      {
        "id": "e-14",
        "text": "Only twelve valley trial hubs were hand-swapped to CrossFell Roam SIMs in the installer’s van, masking dead Redmoor coverage in 38 cottages"
      },
      {
        "id": "e-15",
        "text": "SAQ Q5.1 claims 24/7 in-house Thornrigg call handling with no fourth-party key-safe access, while the sub-processor register, telemetry log and October emails show Cinderbeck Response Ltd handling 01:00–06:00 traffic without an Art. 28 DPA and pulling plaintext key-safe codes"
      },
      {
        "id": "e-16",
        "text": "The bench provisioning log shows CB-200 upgrades to signed v3.1.4 were deferred to save 42 workshop hours despite testing cleanly on five sample boards"
      },
      {
        "id": "e-17",
        "text": "Derek Pillington’s 03:15 duty call and Kiran Boparai’s October email confirm Cinderbeck operators view resident key-safe codes on a 2026 handshake letter"
      },
      {
        "id": "e-18",
        "text": "The PSTN closure notice confirms Marrowbeck Exchange EX-MBK-01 closes permanently on 29 January 2029"
      },
      {
        "id": "e-19",
        "text": "Bramberstone’s 27 November email withdrew its tender solely due to its 5,000-connection minimum rural patch policy"
      },
      {
        "id": "e-20",
        "text": "The SIM ledger shows 65 spare CrossFell Roam multi-network SIMs already in the Thornrigg safe at £1.40/month extra"
      },
      {
        "id": "e-21",
        "text": "Wrenfield attestation WCT-2028-091 explicitly excluded physical hub diagnostic ports and external third-party APIs from test scope"
      },
      {
        "id": "e-22",
        "text": "The sub-processor register lists expired click-through trial terms for Gorsevoice Cloud Ltd and no Article 28 DPA for Cinderbeck Response Ltd"
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Alarm packets could be read or forged in transit across public networks"
      },
      {
        "id": "m-02",
        "text": "Departed administrators could still log into Thornrigg consoles and alter resident records"
      },
      {
        "id": "m-03",
        "text": "Special-category domestic health and key-safe audio from frail residents is unlawfully transferred and held for six months outside UK control in breach of UK GDPR"
      },
      {
        "id": "m-04",
        "text": "A winter mains outage at Thornrigg would silence the entire alarm receiving centre"
      },
      {
        "id": "m-05",
        "text": "Residents would face delayed ambulance dispatch due to three-minute operator pickup times"
      },
      {
        "id": "m-06",
        "text": "Thirty-eight housebound residents in steep valley blackspots could suffer silent alarm failure during winter power or broadband outages"
      },
      {
        "id": "m-07",
        "text": "A Trading Standards prosecution could force immediate liquidation of the supplier mid-contract"
      },
      {
        "id": "m-08",
        "text": "An overseas parent company could compel transfer of resident records outside UK jurisdiction"
      },
      {
        "id": "m-09",
        "text": "Unsigned legacy firmware and a shared factory diagnostic PIN expose 420 installed home hubs to tampering, credential extraction or unverified code execution"
      },
      {
        "id": "m-10",
        "text": "Unpatched critical vulnerabilities in the operator web portal could enable mass account takeover"
      },
      {
        "id": "m-11",
        "text": "False Tuesday morning alarms could overwhelm emergency ambulance control rooms"
      },
      {
        "id": "m-12",
        "text": "Vulnerable residents’ GP details could be harvested directly from public web pages"
      },
      {
        "id": "m-13",
        "text": "An uncontracted fourth-party bureau holds continuous access to 1,140 vulnerable adults’ medical notes and front-door key-safe codes without UK GDPR Article 28 safeguards"
      },
      {
        "id": "m-14",
        "text": "The Trust would breach its charitable objects by failing to test weekly sheltered-housing cords"
      },
      {
        "id": "m-15",
        "text": "Home hubs would die immediately whenever a household toaster tripped the kitchen circuit"
      },
      {
        "id": "m-16",
        "text": "The supplier’s ISO 27001 certification would be invalid at contract commencement"
      },
      {
        "id": "m-17",
        "text": "Operator actions could not be attributed to named individuals during a safeguarding investigation"
      },
      {
        "id": "m-18",
        "text": "Overnight call handling would collapse whenever Thornrigg operators took annual leave"
      }
    ]
  },
  "clauses": [
    {
      "id": "cl-01",
      "text": "Ask Hearthcall Ltd to review its call-recording retention guidance at the next annual service review."
    },
    {
      "id": "cl-02",
      "text": "Disable Gorsevoice cloud audio uploads, enforce 14-day UK-only retention and deliver a signed bucket-deletion certificate before cutover."
    },
    {
      "id": "cl-03",
      "text": "Execute a UK GDPR Article 28 agreement with Cinderbeck Response Ltd, restrict key-safe access to active alarm tickets and deliver API verification logs within 14 days."
    },
    {
      "id": "cl-04",
      "text": "Fit multi-network roaming SIMs in all 38 Garsbeck Dale and Stonerigg Clough blackspot postcodes and supply signed signal-test logs by 15 January 2029."
    },
    {
      "id": "cl-05",
      "text": "Re-flash all 420 Batch-B CB-200 hubs to signed v3.1.4 firmware, replace the shared factory diagnostic PIN with per-engineer keys and deliver signed bench logs before installation."
    },
    {
      "id": "cl-06",
      "text": "Request a quarterly verbal update on mobile-network signal reliability across the Trust’s service area."
    },
    {
      "id": "cl-07",
      "text": "Require Hearthcall Ltd to publish a written apology for the March 2028 Doncaster boiler-plan Trading Standards fine before signing."
    },
    {
      "id": "cl-08",
      "text": "Require immediate removal of former administrator j.horner from the Thornrigg production directory before cutover."
    }
  ],
  "encodedSolution": "dd1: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"
};
