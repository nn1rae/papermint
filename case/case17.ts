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
          "pinId": "d12-p09",
          "contextLabel": "LOG-01 · Row 01",
          "timestamp": "2028-11-21 08:00:01",
          "actor": "hub:CB-TRIAL-12",
          "sourceIp": "192.0.2.64",
          "action": "HEARTBEAT",
          "target": "cradlebell-gw-01",
          "outcome": "200 OK",
          "detail": "power=mains · battery=98% · alarm=false"
        },
        {
          "pinId": "d12-p02",
          "contextLabel": "LOG-01 · Row 02",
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
          "contextLabel": "LOG-01 · Row 03",
          "timestamp": "2028-11-21 14:18:22",
          "actor": "op.mthrelkeld",
          "sourceIp": "10.42.14.21",
          "action": "ALARM_ANSWER",
          "target": "hub:CB-300-00419",
          "outcome": "OK (11.2s)",
          "detail": "mTLS verified · TLS 1.3 · pickup 11.2 s · resident assisted · local vault index 14d"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "LOG-01 · Row 04",
          "timestamp": "2028-11-21 15:00:00",
          "actor": "svc-gw-monitor",
          "sourceIp": "10.42.10.14",
          "action": "GET /health",
          "target": "cradlebell-gw-01",
          "outcome": "200 OK",
          "detail": "queue=0 · latency=32ms"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "LOG-01 · Row 05",
          "timestamp": "2028-11-21 23:30:11",
          "actor": "svc-audio-sync",
          "sourceIp": "10.42.20.40",
          "action": "HTTPS_POST_WAV",
          "target": "198.51.100.72 (api.gorsevoice.example)",
          "outcome": "200 OK",
          "detail": "19 pre-roll and call WAVs incl. Marrowbeck · bucket=gv-eu-west-audio-77 · retention_policy=180_days · gorsevoice_upload=true"
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "LOG-01 · Row 06",
          "timestamp": "2028-11-22 01:15:06",
          "actor": "svc-audio-sync",
          "sourceIp": "10.42.20.40",
          "action": "VERIFY_INDEX",
          "target": "Thornrigg vault",
          "outcome": "OK",
          "detail": "index=20281121 · missing=0"
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "LOG-01 · Row 07",
          "timestamp": "2028-11-22 14:00:02",
          "actor": "hub:CB-300-00511",
          "sourceIp": "192.0.2.88",
          "action": "HEARTBEAT",
          "target": "cradlebell-gw-01",
          "outcome": "200 OK",
          "detail": "power=mains · battery=99% · transport=broadband"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "LOG-01 · Row 08",
          "timestamp": "2028-11-23 01:05:00",
          "actor": "cinderbeck-night-api",
          "sourceIp": "203.0.113.88",
          "action": "GET /api/v2/residents/full",
          "target": "resident-db (1,140 profiles)",
          "outcome": "200 OK",
          "detail": "01:00 handover · Marrowbeck trial/staging · 1,140 profiles · plaintext fields medical_notes, keysafe_code · active_alarm=false"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "LOG-01 · Row 09",
          "timestamp": "2028-11-23 02:15:17",
          "actor": "hub:CB-TRIAL-12",
          "sourceIp": "192.0.2.64",
          "action": "ALARM_TEST_PING",
          "target": "cinderbeck-overflow-desk",
          "outcome": "AUTO_CLEAR_4M08S",
          "detail": "Start 02:11:09 · bench_soak_rig=true · Meadow Court Flat 12 vacant · mic muted · Cinderbeck Response Ltd 203.0.113.88 · display=resident_record,keysafe_code"
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "LOG-01 · Row 10",
          "timestamp": "2028-11-23 02:30:01",
          "actor": "hub:CB-TRIAL-12",
          "sourceIp": "192.0.2.64",
          "action": "HEARTBEAT",
          "target": "cradlebell-gw-01",
          "outcome": "200 OK",
          "detail": "power=mains · battery=98% · alarm=false"
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "LOG-01 · Row 11",
          "timestamp": "2028-11-23 23:30:15",
          "actor": "svc-audio-sync",
          "sourceIp": "10.42.20.40",
          "action": "HTTPS_POST_WAV",
          "target": "198.51.100.72 (api.gorsevoice.example)",
          "outcome": "200 OK",
          "detail": "24 pre-roll and call WAVs · 90 s · 18.6 MB · bucket=gv-eu-west-audio-77 · region=EU-West · retention_policy=180_days"
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "LOG-01 · Row 12",
          "timestamp": "2028-11-24 07:06:14",
          "actor": "hub:CB-300-00511",
          "sourceIp": "192.0.2.88",
          "action": "CELLULAR_FAILOVER",
          "target": "APN:m2m.redmoor.example",
          "outcome": "NO_SIGNAL_TIMEOUT",
          "detail": "Garsbeck Dale MB4 7LQ · mains test 06:44:12 · Redmoor single-network SIM · -124 dBm · roaming off · broadband restored after 22m"
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "LOG-01 · Row 13",
          "timestamp": "2028-11-24 12:00:00",
          "actor": "svc-gw-monitor",
          "sourceIp": "10.42.10.14",
          "action": "GET /health",
          "target": "cradlebell-gw-01",
          "outcome": "200 OK",
          "detail": "queue=0 · latency=35ms"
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
              "text": "Production uploads active. Deactivation pending."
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
              "text": "No DPA executed. Mutual Cover Letter dated 2026 on file."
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
          "subject": "Monthly audio charges",
          "headerPin": {
            "pinId": "d16-p01",
            "contextLabel": "Email · Monthly audio charges",
            "text": "Owen Craggston to Nadia Halstead · Monthly audio charges"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Email · Default config flag",
              "text": "The monthly bill includes nightly batches of 90-second pre-roll and call WAVs. The default vault template still has gorsevoice_upload=true from the 2027 caption pilot. Destination for svc-audio-sync is Gorsevoice Cloud, EU-West (198.51.100.72). Retention is 180 days."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Email · Trial recordings",
              "text": "This month’s transfers include Marrowbeck trial calls. Medication doses and key-safe numbers are audible in the room recordings before call clearance."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Nadia Halstead <n.halstead@hearthcall.example>",
          "to": "Owen Craggston <o.craggston@hearthcall.example>",
          "sentAt": "18 Nov 2028, 08:45",
          "subject": "Re: Monthly audio charges",
          "headerPin": {
            "pinId": "d16-p04",
            "contextLabel": "Email · Nadia Reply",
            "text": "Nadia Halstead to Owen Craggston · Monthly audio charges"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Email · December sprint",
              "text": "Defer until the December sprint to avoid a restart during the Marrowbeck trial and bid week. Allow ten minutes to disable uploads at Thornrigg and Kendal Annex, then request deletion from Gorsevoice."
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
          "pinId": "d17-p05",
          "contextLabel": "LOG-02 · Row 01",
          "timestamp": "2028-10-16 13:58:04",
          "actor": "g.huckstep",
          "sourceIp": "10.42.30.12",
          "action": "BENCH_SELF_TEST",
          "target": "Thornrigg 02",
          "outcome": "PASS",
          "detail": "Power, USB and serial loopback 3/3."
        },
        {
          "pinId": "d17-p02",
          "contextLabel": "LOG-02 · Row 02",
          "timestamp": "2028-10-16 14:05:18",
          "actor": "g.huckstep",
          "sourceIp": "10.42.30.12",
          "action": "INTAKE_REFURB_LOT",
          "target": "Batch-B CB-200 (420 units, ex-Brimsfold)",
          "outcome": "BYPASS_SIGN_CHECK",
          "detail": "Unsigned bootloader v2.4-compat · shared factory DIAG_PIN=440918 active · signed v3.1.4 estimate 6 min/unit (42 h) · MD instruction: pack as received to retain December installation margin"
        },
        {
          "pinId": "d17-p06",
          "contextLabel": "LOG-02 · Row 03",
          "timestamp": "2028-10-16 14:21:00",
          "actor": "g.huckstep",
          "sourceIp": "10.42.30.12",
          "action": "PRINT_LABELS",
          "target": "Batch-B",
          "outcome": "OK",
          "detail": "420 stock labels. Reprints 0."
        },
        {
          "pinId": "d17-p07",
          "contextLabel": "LOG-02 · Row 04",
          "timestamp": "2028-11-04 08:01:12",
          "actor": "n.halstead",
          "sourceIp": "10.42.30.11",
          "action": "BENCH_SELF_TEST",
          "target": "Thornrigg 01",
          "outcome": "PASS",
          "detail": "Power, USB and serial loopback 3/3."
        },
        {
          "pinId": "d17-p03",
          "contextLabel": "LOG-02 · Row 05",
          "timestamp": "2028-11-04 11:20:00",
          "actor": "n.halstead",
          "sourceIp": "10.42.30.11",
          "action": "FLASH_VERIFY_BATCH",
          "target": "Batch-A CB-300 (720 units)",
          "outcome": "SIGNED_OK",
          "detail": "cradlebell-v3.1.4.img · ECDSA-P256 verified · DIAG_PIN cleared · individual daily installer keys enabled"
        },
        {
          "pinId": "d17-p08",
          "contextLabel": "LOG-02 · Row 06",
          "timestamp": "2028-11-04 11:23:40",
          "actor": "n.halstead",
          "sourceIp": "10.42.30.11",
          "action": "PRINT_LABELS",
          "target": "Batch-A",
          "outcome": "OK",
          "detail": "720 stock labels. Reprints 0."
        },
        {
          "pinId": "d17-p04",
          "contextLabel": "LOG-02 · Row 07",
          "timestamp": "2028-11-12 09:42:30",
          "actor": "n.halstead",
          "sourceIp": "10.42.30.11",
          "action": "TEST_UPGRADE_CB200",
          "target": "sample:CB-200-001..005",
          "outcome": "UPGRADE_FEASIBLE",
          "detail": "Thornrigg jig · signed v3.1.4 bootloader and per-engineer key rotation 5/5 · 5.5 min/unit · 420 units, two benches, three working days"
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
          "subject": "Night cover agreement",
          "headerPin": {
            "pinId": "d20-p01",
            "contextLabel": "Email · Night cover agreement",
            "text": "Kiran Boparai, Cinderbeck Response Ltd, to Callum Riggall · Night cover agreement"
          },
          "bodyParagraphs": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Email · October 2026 letter",
              "text": "Cinderbeck provides cover from 01:00 to 06:00 and during storm surges under the two-paragraph Mutual Cover Letter of October 2026. Please arrange signature of an Article 28 data processing agreement before the December intake of 1,140 Marrowbeck residents."
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Email · Key-safe feed scope",
              "text": "The 01:00 JSON transfer to Carlisle includes every resident’s front-door key-safe code in plain text, including where no alarm is active. Nadia can restrict disclosure to requests against an active ticket through the existing API setting."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Callum Riggall <c.riggall@hearthcall.example>",
          "to": "Kiran Boparai <k.boparai@cinderbeck.example>",
          "sentAt": "14 Oct 2028, 15:10",
          "subject": "Re: Night cover agreement",
          "headerPin": {
            "pinId": "d20-p04",
            "contextLabel": "Email · Callum Reply",
            "text": "Callum Riggall to Kiran Boparai · Night cover agreement"
          },
          "bodyParagraphs": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Email · Agreement timetable",
              "text": "Please forward your standard Article 28 template. Allow up to one week for signature once Marrowbeck signs. The questionnaire omits night cover to avoid trustee enquiries. Keep both the agreement and the key-safe change scheduled for January."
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
          "pinId": "d21-p06",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "2028-05-31 08:00:00",
          "actor": "iam-audit-cron",
          "sourceIp": "10.42.12.9",
          "action": "DIRECTORY_SYNC",
          "target": "Thornrigg",
          "outcome": "OK",
          "detail": "Group changes 0. Replication lag 2 s."
        },
        {
          "pinId": "d21-p02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "2028-06-30 16:45:02",
          "actor": "n.halstead",
          "sourceIp": "10.42.12.5",
          "action": "ACCOUNT_DISABLE_REVOKE",
          "target": "user:j.horner (Jane Horner, left 30 Jun 2028)",
          "outcome": "DISABLED_OK",
          "detail": "FIDO2 and VPN certificate revoked. SSO tokens purged. May ticket author retained as “j.horner” (read-only)."
        },
        {
          "pinId": "d21-p07",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "2028-07-01 08:00:00",
          "actor": "iam-audit-cron",
          "sourceIp": "10.42.12.9",
          "action": "DIRECTORY_SYNC",
          "target": "Thornrigg",
          "outcome": "OK",
          "detail": "Group changes 0. Replication lag 1 s."
        },
        {
          "pinId": "d21-p03",
          "contextLabel": "LOG-03 · Row 04",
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
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "2028-10-31 16:52:40",
          "actor": "n.halstead",
          "sourceIp": "10.42.12.5",
          "action": "ACCOUNT_DISABLE_REVOKE",
          "target": "user:t.galloway (Installer, left 31 Oct 2028)",
          "outcome": "DISABLED_OK",
          "detail": "Same-day revocation verified against October payroll."
        },
        {
          "pinId": "d21-p08",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "2028-11-28 08:00:00",
          "actor": "iam-audit-cron",
          "sourceIp": "10.42.12.9",
          "action": "DIRECTORY_SYNC",
          "target": "Thornrigg",
          "outcome": "OK",
          "detail": "Group changes 0. Replication lag 2 s."
        },
        {
          "pinId": "d21-p05",
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "2028-11-28 09:00:00",
          "actor": "iam-audit-cron",
          "sourceIp": "10.42.12.9",
          "action": "MONTHLY_COMPLIANCE_CHECK",
          "target": "active_users=26",
          "outcome": "PASS (26/26 FIDO2)",
          "detail": "Thornrigg and Kendal · FIDO2 required 26/26 · dormant accounts 0 · successful logins by disabled leavers 0"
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
          "pinId": "d23-p04",
          "contextLabel": "LOG-04 · Row 01",
          "timestamp": "2028-08-15 10:00:00",
          "actor": "bms-gen-01",
          "sourceIp": "10.43.10.22",
          "action": "MONTHLY_GEN_LOAD_TEST",
          "target": "45kVA Standby Diesel",
          "outcome": "PASS (60 mins)",
          "detail": "Transfer 9 s. Tank 96%."
        },
        {
          "pinId": "d23-p05",
          "contextLabel": "LOG-04 · Row 02",
          "timestamp": "2028-09-15 10:00:00",
          "actor": "bms-gen-01",
          "sourceIp": "10.43.10.22",
          "action": "MONTHLY_GEN_LOAD_TEST",
          "target": "45kVA Standby Diesel",
          "outcome": "PASS (60 mins)",
          "detail": "Transfer 8 s. Tank 95%."
        },
        {
          "pinId": "d23-p02",
          "contextLabel": "LOG-04 · Row 03",
          "timestamp": "2028-10-18 19:16:10",
          "actor": "failover-controller",
          "sourceIp": "10.43.10.14",
          "action": "LIVE_CUTOVER_ACTIVE",
          "target": "kendal-annex-desks (4)",
          "outcome": "PASS (4m 10s)",
          "detail": "Thornrigg mains lost 19:12:00; Kendal Annex assumed live traffic at 19:16:10; 41 alarms answered (mean 12.1s); zero dropped calls."
        },
        {
          "pinId": "d23-p06",
          "contextLabel": "LOG-04 · Row 04",
          "timestamp": "2028-11-15 09:55:00",
          "actor": "bms-gen-01",
          "sourceIp": "10.43.10.22",
          "action": "STARTER_CHECK",
          "target": "45kVA Standby Diesel",
          "outcome": "PASS",
          "detail": "Battery 25.2 V. Charger online."
        },
        {
          "pinId": "d23-p03",
          "contextLabel": "LOG-04 · Row 05",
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
