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
    ]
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
