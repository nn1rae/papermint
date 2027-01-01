import type { CaseDefinition } from '../src/engine/types';

export const REPLAY: CaseDefinition = {
  "replayVersion": 1,
  "id": "marrowbeck-cradlebell-2028",
  "title": "Before the Copper Goes",
  "clientOrganisation": "Marrowbeck Careline Trust",
  "clientSector": "Rural community telecare & emergency pendant alarms, 1,140 residents",
  "supplierName": "Hearthcall Ltd",
  "proposedService": "Cradlebell: digital home alarm hubs, neck pendants, 24/7 alarm receiving and call-handling platform",
  "dataHeldSummary": "Names, home addresses, medical alert notes, GP contacts, front-door key-safe codes and alarm call recordings for 1,140 mostly housebound residents",
  "contractValueSummary": "£138,000 over three years (plus £28,500 one-off hub supply and installation)",
  "decisionDeadlineSummary": "Friday 8 December 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "A lady in Garsbeck asked whether she should put the new pendant on her Christmas list or wait for us. I told her I’d ring on Friday. Our eighteen copper lines go in January, the national bidder has pulled out and Hearthcall can start fitting hubs on Monday. They even kept answering calls through the October gale. Read what we’re buying for the next three winters before I give her an answer.",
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
          "text": "If we walk away, Copperline might defer 820 lines for up to eight weeks. We would have to organise daily calls and warden visits for 320 homes from 29 January and all 1,140 once the extra weeks run out. The parish wardens have asked who will cover lambing time."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · Scope of review",
          "text": "We timed the trial calls at eleven seconds on average. Derek wants to know about the Tuesday burst and a four-minute alert from an empty flat. Tamsin has put a pencil mark against the recording schedule. Give us terms we can check before the old switchboard goes, or tell us why we should take our chances on a deferral."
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
            "text": "We keep recordings in the UK for fourteen days, then erase them at both desks. There is no external transcription."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ Q2.3 · Commentary",
            "text": "The same limit applies to the room sound either side of a call. A safeguarding hold requires a named case and written authority."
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
            "text": "We offer 720 new CB-300s and 420 reconditioned CB-200s. Both batches leave our bench on signed v3.1.4 with individual engineer keys."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ Q3.1 · Commentary",
            "text": "The Brimsfold units have new batteries. We disable the factory diagnostic PIN during provisioning."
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
            "text": "A 40-hour battery and automatic mobile backup. We fit roaming cards as standard at every address where Redmoor alone cannot carry an alarm."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ Q4.2 · Commentary",
            "text": "The installer checks each valley address with the mains off. The same card stays in for service."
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
              "text": "2.1 Both UK desks shall erase encrypted call recordings, including the 15 seconds before the call and the 75 seconds after it, fourteen days after capture unless a safeguarding hold has been authorised."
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
          "text": "Headcount includes team leads. One managing director, five in engineering, eight at the desks, nine installers and three in the office. The two founders are trained relief operators. Both can cover nights for up to a fortnight."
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
              "text": "Callum confirmed the whole order is in stock, 720 from the factory and 420 in the rear bay. Six fitting weeks at 190 homes a week from 11 December. Christmas week off. Finish by 28 January, with the two upper valleys booked in the first three fitting weeks."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Minutes · Valley parishes",
              "text": "Tamsin noted that twelve trial hubs in the two upper valleys worked faultlessly. Gareth had mentioned swapping the SIM trays in the van before fitting them. Simon wants all twelve demonstration cards back in the town office in December."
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
              "text": "08:25–08:50. Betty Pendlewick and her deputy did the usual Tuesday round in parallel, 32 flats at Marrowbeck Almshouses and 36 at Meadow Court. First test at 08:30. All 68 cleared within twenty minutes. Kettle went on at 08:52."
            }
          ]
        },
        {
          "heading": "Thursday 23 November 2028 — Night Handover Note",
          "entries": [
            {
              "pinId": "d08-p03",
              "contextLabel": "Logbook · Flat 12 note",
              "text": "02:11: Trial hub CB-TRIAL-12 registered a button press from Flat 12, Meadow Court; no voice heard on line for 4m 08s until auto-clear. Checked duty diary: Mrs Pidgeon of Flat 12 is away with her sister in Skipton from 20–27 Nov. Flat 12’s spare wall socket was lent to Hearthcall’s installer on 22 Nov for a soak-test bench rig with the microphone taped off."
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
          "text": "The observer signed off the transfer time and the call count. The shift lead replayed the first call on the Kendal training screen at handover. The replay test is recorded separately in the annex log."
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
              "text": "1.1 The microphone picks up the room for fifteen seconds before the press and seventy-five after the call ends. Residents and carers have been heard reading out prescriptions and door codes during these intervals."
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
          "sublabel": "10.43.10.14 · Live + replay",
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
          "label": "Calls + clips",
          "protocol": "IPsec VPN"
        },
        {
          "id": "ed-3",
          "pinId": "d11-p14",
          "contextLabel": "Diagram · Vault to Gorsevoice",
          "fromNodeId": "nd-vault",
          "toNodeId": "nd-gorse",
          "label": "Caption pilot",
          "protocol": "Closed 2027"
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
          "text": "Note 2. The caption pilot closed on 18 December 2027. The gateway sends a separate copy of each call to Kendal for shift review."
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
          "timestamp": "2028-11-21 08:50:00",
          "actor": "warden-test-batch",
          "sourceIp": "10.42.10.14",
          "action": "PENDANT_TEST_EVENT",
          "target": "almshouses+meadow-ct (68 units)",
          "outcome": "CLEARED_OK",
          "detail": "68 scheme test presses between 08:30 and 08:49. Test flag set. Mean TLS 1.3 handshake 42ms. Zero drops."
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
          "actor": "svc-shift-copy",
          "sourceIp": "10.42.10.14",
          "action": "COPY_CALL",
          "target": "10.43.10.14 / shift review",
          "outcome": "STORED",
          "detail": "Marrowbeck MB-419. WAV with both room buffers. Recorded 21 Nov 14:18 UTC. Class SHIFT. Hold none."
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
          "action": "RECONCILE",
          "target": "Thornrigg vault + Kendal shift review",
          "outcome": "COMPLETE",
          "detail": "No external audio transfers. Trial MB-107 from 08 Nov expired in vault on 22 Nov. SHIFT index at Kendal returns 1 playable file. Hold none."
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
        "text": "Radio survey at 1,140 addresses, October and November. Baseline readings on Redmoor Mobile. Gareth fitted twelve trial units with CrossFell Roam cards to test the alternate mast."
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
              "text": "Signed v3.1.4, batch receipt B420 dated 22 Nov"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Asset · Batch-B hardening",
              "text": "Individual keys. USB factory access disabled on 420 units"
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
        "text": "Register of current and former third parties handling Cradlebell traffic, audio or call data."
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
              "text": "Caption trial audio, six weeks in 2027"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Sub-Proc · Gorsevoice DPA",
              "text": "Pilot agreement ended December 2027"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Sub-Proc · Gorsevoice status",
              "text": "Closed. Deletion receipt GV-77 dated 18 December 2027"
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
              "text": "Active on 12 trial units, then Meadow Court"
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
      "subtitle": "Caption pilot closure and the November storage bill",
      "categoryLabel": "EMAIL THREAD",
      "date": "18 Nov 2028",
      "author": "Nadia Halstead",
      "messages": [
        {
          "messageId": "m1",
          "from": "Owen Craggston <o.craggston@hearthcall.example>",
          "to": "Nadia Halstead <n.halstead@hearthcall.example>",
          "sentAt": "17 Nov 2028, 16:20",
          "subject": "November audio charges",
          "headerPin": {
            "pinId": "d16-p01",
            "contextLabel": "Email · November charges",
            "text": "Owen Craggston to Nadia Halstead, 17 November. Subject — November audio charges"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Email · Storage bill",
              "text": "The Gorsevoice credit matches deletion receipt GV-77. No outbound Gorsevoice traffic since December. The additional disk charge is for local storage at Kendal. File names in SHIFT match those in the vault."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Email · October call",
              "text": "First October call on the gale sheet remains playable at the shift lead’s desk. Recording includes a resident asking about a green inhaler. No incident number. Please confirm the billing period."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Nadia Halstead <n.halstead@hearthcall.example>",
          "to": "Owen Craggston <o.craggston@hearthcall.example>",
          "sentAt": "18 Nov 2028, 08:45",
          "subject": "Re: November audio charges",
          "headerPin": {
            "pinId": "d16-p04",
            "contextLabel": "Email · Engineering reply",
            "text": "Nadia Halstead to Owen Craggston, 18 November. Re — November audio charges"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Email · Shift review",
              "text": "SHIFT inherited the quarterly training setting at commissioning. The gateway copies calls to both desks. Only the vault receives the deletion list. Allow one morning to link the lists and clear old copies. Please ask Mavis to reserve the training desk for a witnessed check before the next intake."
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
          "pinId": "d17-p06",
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
          "outcome": "QUARANTINE",
          "detail": "As received, unsigned v2.4-compat with shared factory installer PIN. Hold all 420 for battery change and signed image before release."
        },
        {
          "pinId": "d17-p07",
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
          "pinId": "d17-p08",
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
          "pinId": "d17-p09",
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
          "timestamp": "2028-11-13 09:42:30",
          "actor": "n.halstead",
          "sourceIp": "10.42.30.11",
          "action": "TEST_UPGRADE_CB200",
          "target": "sample:CB-200-001..005",
          "outcome": "UPGRADE_FEASIBLE",
          "detail": "Signed v3.1.4 and individual keys 5/5 · 5.5 min/unit · two benches · return samples for full run"
        },
        {
          "pinId": "d17-p05",
          "contextLabel": "LOG-02 · Row 08",
          "timestamp": "2028-11-22 15:40:00",
          "actor": "n.halstead",
          "sourceIp": "10.42.30.11",
          "action": "RELEASE_B420",
          "target": "Batch-B CB-200 (420 units)",
          "outcome": "420/420 PASS",
          "detail": "Signed v3.1.4 verified on 420 boards. Old PIN rejected on 420. Daily engineer keys enabled. Dual bench run 20–22 November."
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
              "text": "Lost Redmoor under the bridge in both valleys. Fitted CrossFell cards in the van for the twelve houses we had keys for. Eight in the Dale, four in the Clough. Each one found an alternate mast."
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
              "text": "The rear bay still says Brimsfold on the shutter. Found new batteries and Nadia’s green B420 slips inside. Tried the old workshop PIN on the first and last hub. Had to walk back to the van for my own key both times."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d18-p05",
          "contextLabel": "Field Notes · Workshop reminder",
          "text": "Return all twelve demonstration cards to the town office by 11 December. Simon’s booked them for the trainers at Meadow Court."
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
        "text": "Marrowbeck allocation at handover. 1,128 Redmoor Mobile and 12 CrossFell Roam. See movement note for the trial set."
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
              "text": "12 trial cards reserved for Meadow Court from 11 December. 65 more in stock."
            },
            {
              "pinId": "d19-p10",
              "contextLabel": "SIM · CrossFell cost",
              "text": "£2.50 / hub / month (+£1.40/mo extra)"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "SIM · CrossFell note",
              "text": "The 38 upper valley addresses are on the standard tariff. Moving them to CrossFell adds £1.40 each per month. The 65 spare cards are unallocated."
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
              "contextLabel": "Email · Cover arrangements",
              "text": "Please forward the template. We can adopt ticket-based release and cover nights with our own leads for up to fourteen days if transfers are suspended. Defer agreement until after the board vote."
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
      "subtitle": "Switchover, monthly load and console tests · Aug–Nov 2028",
      "categoryLabel": "TELEMETRY LOG",
      "date": "24 Nov 2028",
      "author": "Kendal Annex BMS",
      "systemName": "kendal-standby-01.hearthcall.example",
      "queryWindowPin": {
        "pinId": "d23-p01",
        "contextLabel": "Kendal Log · Window",
        "text": "Kendal Annex. Standby traffic, power and shift review checks, August to November 2028."
      },
      "entries": [
        {
          "pinId": "d23-p06",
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
          "pinId": "d23-p07",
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
          "pinId": "d23-p08",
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
        },
        {
          "pinId": "d23-p04",
          "contextLabel": "LOG-04 · Row 06",
          "timestamp": "2028-11-17 15:12:00",
          "actor": "op.mthrelkeld",
          "sourceIp": "10.43.10.14",
          "action": "PLAY",
          "target": "SHIFT / 18 Oct 19:17",
          "outcome": "AUDIO OK",
          "detail": "First call after October transfer. Age 30 days. Hold none. SHIFT expiry 90 days from capture."
        },
        {
          "pinId": "d23-p05",
          "contextLabel": "LOG-04 · Row 07",
          "timestamp": "2028-11-24 09:15:00",
          "actor": "op.mthrelkeld",
          "sourceIp": "10.43.10.14",
          "action": "PLAY",
          "target": "SHIFT / MB-107",
          "outcome": "AUDIO OK",
          "detail": "Marrowbeck trial. Captured 8 Nov. Hold none. Source vault returns expired. Local player includes both room buffers."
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
              "text": "Thornrigg alarm firm Hearthcall Ltd praised by sheltered-housing wardens after maintaining uninterrupted pendant cover from its Kendal standby desk during Wednesday’s power cut."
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
      "description": "Owen and Nadia reconcile the latest audio bill with the caption pilot records.",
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
      "description": "Kendal Annex records of failover, diesel load and shift console tests.",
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
          "response": "We can sign on Friday and fit the first boxes on Monday. I can hold back activation until the checks are in. If we walk away, at best we keep 820 lines for another eight weeks. That leaves 320 doors to knock on from January and all 1,140 by the end of March.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Interview · Brenda Tattershall on cutover & conditions"
        },
        {
          "id": "i01-q2",
          "prompt": "Would the trustees back walking away if Hearthcall’s gaps looked too big to trust?",
          "response": "Yes. They want to see the calls get through at the top of the Dale and they’ll ask me who can see the door numbers. There’s a difference between seven weeks to fix something and seven weeks to find out whether it can be fixed.",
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
          "reaction": "Carlisle? I’ve been sending the night staff’s Christmas biscuits to Thornrigg. Ask Kiran whether we can pause that feed and test a single call before anybody sees another door number.",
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
          "prompt": "Can you confirm the origin of both batches of hubs and who covers the night shift?",
          "response": "Seven hundred and twenty from the factory, four hundred and twenty from Brimsfold. We’ve allowed for the bench time in the price. The night shift is part of our twenty-four-hour service out of Thornrigg.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Interview · Callum Riggall on supply and staffing"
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
            "d24-p10",
            "d17-p05"
          ],
          "early": {
            "questionId": "i02-q1",
            "reaction": "That bay has everything from bench spares to stock ready to go out on the road. Simon keeps the ledger.",
            "reactionPinId": "i02-p03",
            "reactionContextLabel": "Interview · Callum Riggall on stock"
          },
          "reaction": "We bought the whole Brimsfold lot at £38 a box. Paid for new batteries and three days on both benches. Ask Nadia for B420 if you want to see what we got for the money.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Interview · Callum Riggall on Batch B"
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
            "reactionContextLabel": "Interview · Callum Riggall on relief"
          },
          "reaction": "Cinderbeck takes one till six and helps out in storms. Kiran and I signed two paragraphs over lunch in 2026. The agreement is still in my tray. Nadia and I can cover nights ourselves for a fortnight while we sort out the paperwork and test the new arrangement.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Interview · Callum Riggall on night cover"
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
          "prompt": "Who can play a recording at either desk and how long do they have it?",
          "response": "The duty leads have a review screen. They get a fortnight with a call unless Tamsin puts a case number against it. Thornrigg sends me the deletion count every night.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Interview · Nadia Halstead on call review"
        },
        {
          "id": "i03-q2",
          "prompt": "How solid are the live alarm encryption, the Kendal standby desk and your leaver revocations?",
          "response": "Rock solid. Every hub uses TLS 1.3 with pinned certificates—Wrenfield tested that in September. Kendal Annex took live traffic in four minutes ten seconds during October’s gale. And Jane Horner’s account was killed at 16:45 on 30 June, her last day; her name only sits on May change tickets because our audit log is append-only.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Interview · Nadia Halstead on the trial and staffing"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d02-p06",
            "d02-p07",
            "d03-p07",
            "d09-p04",
            "d10-p06",
            "d11-p09",
            "d11-p13",
            "d11-p17",
            "d12-p04",
            "d12-p07",
            "d16-p02",
            "d16-p03",
            "d16-p05",
            "d23-p04",
            "d23-p05",
            "d15-p11"
          ],
          "early": {
            "questionId": "i03-q1",
            "reaction": "The annex keeps its own console log. Mavis needs the training screen for the shift change at three.",
            "reactionPinId": "i03-p03",
            "reactionContextLabel": "Interview · Nadia Halstead on the annex"
          },
          "reaction": "I checked the other counter after Owen wrote. The vault counts deletions at Thornrigg. At Kendal the shift leads get ninety days to play the copy, even with no safeguarding hold. I can stop playback today, fit the same expiry rule and clear the backlog in a morning. Bring Tamsin and a call number and we can check both screens.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Interview · Nadia Halstead on the two counters"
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
            "d24-p10",
            "d17-p05"
          ],
          "reaction": "Five samples in the first run. Then both benches from Monday the 20th through Wednesday. B420 is the release receipt for the whole lot, including the five we did twice. Signed build, separate keys and a refused factory login on every box.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Interview · Nadia Halstead on the release receipt"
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
          "reactionContextLabel": "Interview · Nadia Halstead on the night desk"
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
          "prompt": "How did the twelve upper valley trial hubs perform last month?",
          "response": "I’ve got a box of twelve demonstration cards. Eight went in at Garsbeck Dale and four at Stonerigg Clough. They can find another mast below the bridge. Simon’s booked the lot for Meadow Court in December. I’ve still got thirty-eight valley addresses pencilled in for the ordinary Redmoor cards.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Interview · Gareth Huckstep on the trial fittings"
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
            "d24-p10",
            "d17-p05"
          ],
          "reaction": "I’d recognise those Brimsfold boxes anywhere. I tried the factory PIN on two after Nadia handed the batch back. Had to use the key with my name on it. Check B420 on the flash bench for the other 418.",
          "reactionPinId": "i04-p03",
          "reactionContextLabel": "Interview · Gareth Huckstep on the rear bay"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d12-p08",
            "d13-p14",
            "d13-p19",
            "d19-p02",
            "d19-p04",
            "d19-p09",
            "d19-p11",
            "d18-p05"
          ],
          "reaction": "That is Garsbeck Dale and Stonerigg Clough to a tee—dead as a doornail on a single Redmoor SIM whenever mains drops. We have sixty-five CrossFell roaming SIMs sitting in the safe right now; thirty-eight of them fix every blackspot cottage in both valleys.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Interview · Gareth Huckstep on workshop stock"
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
          "response": "Listen at the end of a call and you may hear somebody reading the medicine label to a neighbour. We allow a fortnight for review, then every ordinary copy must go. A named safeguarding case takes written authority. And the front door number belongs on the screen only while somebody needs to get help inside.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Interview · Tamsin Osei-Bonsu on room audio & key-safe stakes"
        },
        {
          "id": "i05-q2",
          "prompt": "How do you weigh privacy or hardware concerns against losing copper lines on 29 January?",
          "response": "A daily knock is a poor substitute for a pendant at midnight. On the other hand I can’t let a firm keep sending out door numbers on a promise to tidy up later. I’d want to see what we can stop today, who covers tonight and what we can prove by January.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Interview · Tamsin Osei-Bonsu on winter trade-off"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d09-p04",
            "d11-p09",
            "d11-p13",
            "d11-p17",
            "d12-p04",
            "d12-p07",
            "d16-p02",
            "d16-p03",
            "d16-p05",
            "d23-p04",
            "d23-p05"
          ],
          "reaction": "I let Mavis play a call back for the next shift. I’d want to see the same call disappear from both desks on day fourteen. If anybody says we asked to keep it, ask for my signature against a case number.",
          "reactionPinId": "i05-p03",
          "reactionContextLabel": "Interview · Tamsin Osei-Bonsu on playback"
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
          "reaction": "Those combinations open front doors. I want that feed stopped and the copies cleared today. Let me see a signed agreement and test what an operator sees when I close the ticket before we start again.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Interview · Tamsin Osei-Bonsu on the night shift"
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
          "responseContextLabel": "Interview · Derek Pillington on November entries"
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
          "responseContextLabel": "Interview · Kiran Boparai on cover arrangements"
        },
        {
          "id": "i07-q2",
          "prompt": "What can you do about the night feed while the two firms agree terms?",
          "response": "We can stop transfers now and finish the paperwork and ticket tests inside a fortnight. Our desk already supports a lookup against an open alarm. Callum has our draft agreement.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Interview · Kiran Boparai on timing"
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
          "reaction": "That bulk job at five past one is the one I wrote about. We can suspend the feed today, clear the cache and wait for a signed agreement and a test of both open and closed tickets. Callum has the night rota to cover us.",
          "reactionPinId": "i07-p03",
          "reactionContextLabel": "Interview · Kiran Boparai on the night feed"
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
        "text": "Kendal shift leads can replay ordinary alarm recordings beyond the agreed fourteen days without a safeguarding hold"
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
        "text": "The Gorsevoice route on the drawing still carries live domestic audio to a 180-day transcription bucket"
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
        "text": "The survey records 38 addresses without Redmoor service and the allocation ledger puts all 38 on Redmoor after the trial"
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
        "text": "The intake entry for 420 Brimsfold hubs shows unsigned firmware and a shared PIN on arrival"
      },
      {
        "id": "e-12",
        "text": "The org chart records 100% UK ownership held by Callum Riggall (65%) and Nadia Halstead (35%)"
      },
      {
        "id": "e-13",
        "text": "The Thornrigg vault expires calls after a fortnight but the Kendal SHIFT copy stays playable for ninety days"
      },
      {
        "id": "e-14",
        "text": "The twelve cards used to demonstrate valley cover are booked for Meadow Court when the trial finishes"
      },
      {
        "id": "e-15",
        "text": "The questionnaire promises in-house handling while the partner register and night log show Cinderbeck taking key-safe codes without a processing agreement"
      },
      {
        "id": "e-16",
        "text": "The five-board test was the last entry for Batch B and 415 units went out without a bench check"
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
        "text": "The 65 roaming cards in the safe remain unallocated while the upper valleys are booked for single-network cards"
      },
      {
        "id": "e-21",
        "text": "Wrenfield attestation WCT-2028-091 explicitly excluded physical hub diagnostic ports and external third-party APIs from test scope"
      },
      {
        "id": "e-22",
        "text": "Cinderbeck still relies on the 2026 Mutual Cover Letter for access to overnight records"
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
        "text": "A speech service could keep recordings of residents discussing medication and door codes overseas for six months"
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
        "text": "Duty staff could listen to private conversations about medication or door codes long after the agreed review period"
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
      "text": "Apply the fourteen-day limit at both desks, clear overdue copies and show the Trust a witnessed playback refusal at Kendal before cutover."
    },
    {
      "id": "cl-02",
      "text": "Disable the Gorsevoice export and produce a signed deletion receipt for its caption trial before fitting the first hub."
    },
    {
      "id": "cl-03",
      "text": "Execute an Article 28 agreement with Cinderbeck, clear existing copies and prove that only open alarms reveal door codes before restarting the suspended feed."
    },
    {
      "id": "cl-04",
      "text": "Obtain a verbal update on mobile coverage at the next quarterly service review."
    },
    {
      "id": "cl-05",
      "text": "Re-flash all 420 Brimsfold hubs and demonstrate individual installer keys on every unit before fitting."
    },
    {
      "id": "cl-06",
      "text": "Require deletion of Jane Horner’s name from all historical change tickets before cutover."
    },
    {
      "id": "cl-07",
      "text": "Reserve roaming cards for all 38 upper valley homes and submit signed mains-off call tests with the cards fitted at each address by 15 January 2029."
    },
    {
      "id": "cl-08",
      "text": "Review Hearthcall’s call-recording guidance at the next annual service review."
    }
  ],
  "encodedSolution": "dd1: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"
};
