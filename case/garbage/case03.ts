import type { CaseDefinition } from '../src/engine/types';

export const CASE_03: CaseDefinition = {
  "id": "merrowby-lanternpost-2026",
  "title": "Your Results Are Ready",
  "clientOrganisation": "Ellerwick Hospitals NHS Foundation Trust",
  "clientSector": "NHS acute hospital trust",
  "supplierName": "Merrowby Health Ltd",
  "proposedService": "Lanternpost 6.2, a cloud service for appointment reminders, digital outpatient letters and release of pathology results to patients",
  "dataHeldSummary": "412,000 patients: identity and contact details, NHS numbers, appointments, clinic letters and pathology results (special category data under UK GDPR Article 9)",
  "contractValueSummary": "£186,000 a year for three years (£558,000)",
  "decisionDeadlineSummary": "Friday 4 December 2026, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Merrowby would text our patients, hold their letters and show them their blood tests. Outpatients want it live in January, when the present reminder contract ends. The supplier has filled in our questionnaire and sent a bundle. Nobody here has checked one against the other yet. That is your week.",
  "managerName": "Harriet Solenby",
  "managerRole": "Head of Information Governance and Supplier Assurance",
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
      "13:00 MIDDAY",
      "16:30 LATE"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Ellerwick General",
      "kindLabel": "CLIENT · LINCOLNSHIRE",
      "city": "Ellerwick, Lincolnshire",
      "summary": "Main hospital, outpatient clinics and the information governance office.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Tannery Court",
      "kindLabel": "SUPPLIER HQ · LEEDS",
      "city": "Leeds, UK",
      "summary": "Merrowby’s product, engineering, finance and assurance teams (33 staff).",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-03",
      "name": "Dock Street",
      "kindLabel": "SUPPORT · CARDIFF",
      "city": "Cardiff, UK",
      "summary": "Merrowby’s service desk and messaging operations (13 staff).",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Fellbridge Cloud",
      "kindLabel": "HOSTING · SLOUGH & CARDIFF",
      "city": "Slough / Cardiff, UK",
      "summary": "Data centres that run Lanternpost and its standby copy.",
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
    "doc-09",
    "doc-10"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Supplier Review Instruction: Merrowby Health Ltd",
      "subtitle": "Patient messaging and results service (Lanternpost), pre-contract review",
      "categoryLabel": "INTERNAL BRIEF",
      "date": "30 Nov 2026",
      "author": "Harriet Solenby",
      "fromRole": "Head of Information Governance and Supplier Assurance, Ellerwick Hospitals NHS Foundation Trust",
      "toRole": "Third-Party Risk Analyst, Supplier Assurance",
      "metadataRows": [
        {
          "label": "Client",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Brief · Client",
            "text": "Ellerwick Hospitals NHS Foundation Trust. Acute trust, two sites: Ellerwick General and Saltreach Hospital, Lincolnshire."
          }
        },
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Brief · Supplier",
            "text": "Merrowby Health Ltd (Company No. 19417206), Tannery Court, Leeds, LS10 9ZZ. 46 staff in Leeds and Cardiff."
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Brief · Service",
            "text": "Lanternpost 6.2: appointment reminders by SMS and app, digital outpatient letters, and release of pathology results to patients."
          }
        },
        {
          "label": "Data",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Brief · Data",
            "text": "412,000 patients on our index: name, date of birth, NHS number, contact details, appointments, clinic letters and pathology results. Health data is special category data under UK GDPR Article 9. The trust is controller and Merrowby would be our processor."
          }
        },
        {
          "label": "Value and dates",
          "valuePin": {
            "pinId": "d01-p05",
            "contextLabel": "Brief · Value and dates",
            "text": "£186,000 a year for three years (£558,000). Phase 1, reminders and letters: Monday 18 January 2027. Phase 2, results: Monday 12 April 2027."
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p06",
            "contextLabel": "Brief · Decision",
            "text": "Digital Risk Group, Friday 4 December 2026, 17:00. The group can approve or reject on the day. It cannot attach conditions. A conditional approval goes to the Trust Board, which next meets on Wednesday 3 February 2027."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p07",
          "contextLabel": "Brief · Why now",
          "text": "Our present reminder contract ends on Friday 29 January 2027. That supplier is closing its service, so there is nothing to extend. About one outpatient in eleven does not turn up as it is, and we still post most of our letters. Devika Pellingford is sponsoring this one and will ask you about it in the lift."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Brief · What we hold",
          "text": "Merrowby answered our questionnaire on 20 November and sent a bundle with it. I have not checked the answers against anything. They have accepted our standard contract as it stands: same-day cover by telephone and post when messages fail, 18 months of continued service if a company behind them withdraws, and a free exit for us if they break either term. The questionnaire does not cover support access or clinical safety, because they sent their access procedure and hazard log and I did not want the same answer twice."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Brief · How to work",
          "text": "You have five days, three slots a day. What is on your desk costs nothing to read. Files from the data room and interviews cost slots, and there is more on offer than you can fit in."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Brief · What I need",
          "text": "Tell the group what Merrowby told us, what you found, and why it matters to patients or to the trust. If something looks odd and turns out to be nothing, leave it out. I would rather have a short list I can defend than a long one I cannot."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Brief · Clinical safety",
          "text": "As the deploying organisation we write our own clinical safety case under DCB0160. It leans on the one Merrowby keeps under DCB0129, so the state of theirs matters. Your notes will also go into our DTAC file and the data protection impact assessment, which I have started."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Security and Information Governance Questionnaire",
      "subtitle": "Completed by Merrowby Health Ltd for Lanternpost 6.2",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "20 Nov 2026",
      "author": "Philippa Cranswold",
      "respondentOrg": "Merrowby Health Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "The answers below are accurate to the best of our knowledge on 20 November 2026. Signed: Tamsin Ollerdine, Chief Executive, Merrowby Health Ltd."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "GOV-01",
          "domain": "Company",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · GOV-01 question",
            "text": "Who owns the company, and is it financially able to deliver for the contract term?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · GOV-01 response",
            "text": "Merrowby Health Ltd is a UK company owned by its two founders (71%) and its staff share trust (29%). We are financially able to deliver for the full term."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · GOV-01 notes",
            "text": "Accounts for the year to 31 March 2026 are filed. A copy is in the data room."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "GOV-03",
          "domain": "Software rights",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · GOV-03 question",
            "text": "Who owns the software you would supply? List any part you do not own."
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · GOV-03 response",
            "text": "Lanternpost, including its messaging engine, was designed by Merrowby. Merrowby owns all rights in it. There is nothing to list."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · GOV-03 notes",
            "text": "Source code is lodged with Stavewell Escrow Ltd for the benefit of customers."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "ASR-02",
          "domain": "Security testing",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · ASR-02 question",
            "text": "Has the live service, including any mobile app, had an external penetration test in the last 12 months?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · ASR-02 response",
            "text": "Yes. Haldreth Security Ltd tested the live service, including the patient app, within the last 12 months. No critical or high findings are open."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · ASR-02 notes",
            "text": "Summary letter enclosed."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "ASR-04",
          "domain": "Certification",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · ASR-04 question",
            "text": "Do you hold current Cyber Essentials Plus certification?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · ASR-04 response",
            "text": "Yes. Merrowby holds current Cyber Essentials Plus certification for the whole organisation."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · ASR-04 notes",
            "text": "Certificate enclosed."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "ASR-05",
          "domain": "NHS toolkit",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · ASR-05 question",
            "text": "Have you published a Data Security and Protection Toolkit assessment for 2025-26?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · ASR-05 response",
            "text": "Yes. Published on 25 June 2026, standards met."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · ASR-05 notes",
            "text": "We publish every June."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "IDN-01",
          "domain": "Patient sign-in",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · IDN-01 question",
            "text": "How do patients prove who they are before they see a letter or a result?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · IDN-01 response",
            "text": "Patients sign in with NHS login. Results open only for accounts verified to level P9. Lower levels see bookings only."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · IDN-01 notes",
            "text": "There is no separate Lanternpost password."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "HRS-02",
          "domain": "Staff location",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · HRS-02 question",
            "text": "Where do staff with access to patient data work?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · HRS-02 response",
            "text": "All staff with access to patient data work in the United Kingdom."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · HRS-02 notes",
            "text": "Offices in Leeds and Cardiff, with home working."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "DAT-02",
          "domain": "Use of patient data",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · DAT-02 question",
            "text": "Do you use patient data for anything other than delivering the service to the trust that supplied it?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · DAT-02 response",
            "text": "No. Patient data is used only to deliver the service to the trust that supplied it. It is not used for product development."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · DAT-02 notes",
            "text": "Our attendance predictor was built with published and synthetic data sets."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "DAT-05",
          "domain": "Exit and deletion",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · DAT-05 question",
            "text": "What happens to patient data when a customer leaves?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · DAT-05 response",
            "text": "All copies, including those held by sub-processors, are destroyed within 30 days of the contract ending. The customer receives a destruction certificate."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · DAT-05 notes",
            "text": "The last customer to leave was Wexcombe Vale Hospitals NHS Trust. Their contract ended on 31 March 2026."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "MSG-03",
          "domain": "SMS delivery",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · MSG-03 question",
            "text": "What happens to reminders if an SMS carrier fails?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · MSG-03 response",
            "text": "We use two independent SMS carriers, Lindral Mobile Ltd and Corvane Telecom Ltd. If one fails, traffic moves to the other within five minutes and delivery continues."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · MSG-03 notes",
            "text": "The switch is automatic."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "MSG-04",
          "domain": "SMS content",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · MSG-04 question",
            "text": "What patient information appears in an SMS?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · MSG-04 response",
            "text": "An SMS never contains clinical detail. It says there is something to read and asks the patient to sign in."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · MSG-04 notes",
            "text": "Templates are locked. Customers can change the hospital name and phone number only."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "INC-01",
          "domain": "Incidents",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · INC-01 question",
            "text": "List all incidents in the last 24 months that involved personal data, and say how you told the customers affected."
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · INC-01 response",
            "text": "One. On 6 October 2026 a list fault at one trust put 1,146 letters one row out for two hours, and 312 were opened by the wrong patient. The trust was told the same afternoon and had both counts the next morning."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · INC-01 notes",
            "text": "Customers are told within 24 hours of our becoming aware."
          }
        },
        {
          "rowId": "r-13",
          "refCode": "BCP-01",
          "domain": "Recovery",
          "questionPin": {
            "pinId": "d02-p38",
            "contextLabel": "SAQ · BCP-01 question",
            "text": "What are your recovery targets, and when did you last test them?"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "contextLabel": "SAQ · BCP-01 response",
            "text": "Service restored within four hours with no more than 15 minutes of data lost. Last tested in September 2026."
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "contextLabel": "SAQ · BCP-01 notes",
            "text": "We restore at a second Fellbridge site in Cardiff."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "policy",
      "code": "SUP-03",
      "title": "Support Access Procedure SUP-07",
      "subtitle": "How Merrowby staff reach customer systems and patient records",
      "categoryLabel": "PROCEDURE",
      "date": "06 Jul 2026",
      "author": "Jolyon Birtwhist",
      "docControl": {
        "versionPin": {
          "pinId": "d03-p01",
          "contextLabel": "SUP-07 · Version",
          "text": "Version 3.1, approved 6 July 2026"
        },
        "ownerPin": {
          "pinId": "d03-p02",
          "contextLabel": "SUP-07 · Owner",
          "text": "Jolyon Birtwhist, Head of Customer Support (Cardiff)"
        },
        "reviewCyclePin": {
          "pinId": "d03-p03",
          "contextLabel": "SUP-07 · Review",
          "text": "Every 12 months. Next review July 2027."
        },
        "classificationPin": {
          "pinId": "d03-p04",
          "contextLabel": "SUP-07 · Marking",
          "text": "Internal. May be shared with customers."
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Scope",
          "clauses": [
            {
              "pinId": "d03-p05",
              "contextLabel": "SUP-07 · Clause 1.1",
              "text": "1.1 This procedure applies to everyone who supports a live customer, including contractors."
            },
            {
              "pinId": "d03-p06",
              "contextLabel": "SUP-07 · Clause 1.2",
              "text": "1.2 Most tickets are closed without opening a patient record. Try that first."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Accounts",
          "clauses": [
            {
              "pinId": "d03-p07",
              "contextLabel": "SUP-07 · Clause 2.1",
              "text": "2.1 Every person has a named account in the form first initial, dot, surname. Sign-in needs a hardware key."
            },
            {
              "pinId": "d03-p08",
              "contextLabel": "SUP-07 · Clause 2.2",
              "text": "2.2 Staff who raise access to patient records also hold a second account. It is made from their initials and ends in -adm."
            },
            {
              "pinId": "d03-p09",
              "contextLabel": "SUP-07 · Clause 2.3",
              "text": "2.3 Accounts close just after midnight at the end of a person’s last day. The HR system sends the date."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Opening patient records",
          "clauses": [
            {
              "pinId": "d03-p10",
              "contextLabel": "SUP-07 · Clause 3.1",
              "text": "3.1 Access to patient records is off by default. Staff request the role patient-record-support against a ticket."
            },
            {
              "pinId": "d03-p11",
              "contextLabel": "SUP-07 · Clause 3.2",
              "text": "3.2 A second person approves each request before the role is granted. This applies at all hours."
            },
            {
              "pinId": "d03-p12",
              "contextLabel": "SUP-07 · Clause 3.3",
              "text": "3.3 The role ends when the ticket closes, or after four hours if that is sooner."
            },
            {
              "pinId": "d03-p13",
              "contextLabel": "SUP-07 · Clause 3.4",
              "text": "3.4 Outside 08:00 to 18:00 the request goes to the second person on call. The system does not let anybody approve their own."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Working away from the office",
          "clauses": [
            {
              "pinId": "d03-p14",
              "contextLabel": "SUP-07 · Clause 4.1",
              "text": "4.1 Home working is allowed on a company laptop over the VPN."
            },
            {
              "pinId": "d03-p15",
              "contextLabel": "SUP-07 · Clause 4.2",
              "text": "4.2 Staff may work abroad for up to 20 days a year if their manager agrees. Patient records and attachments are blocked from outside the UK."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d03-p16",
          "contextLabel": "SUP-07 · Change note 3.0",
          "text": "v3.0 (July 2025): Hardware keys replace app codes."
        },
        {
          "pinId": "d03-p17",
          "contextLabel": "SUP-07 · Change note 3.1",
          "text": "v3.1 (July 2026): Clause 3.4 added after the rota moved to two people on call. Typing errors fixed."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "orgchart",
      "code": "ORG-04",
      "title": "Merrowby Health Ltd: Who We Are",
      "subtitle": "Teams, leads and sites",
      "categoryLabel": "ORG CHART",
      "date": "02 Nov 2026",
      "author": "People team, Leeds",
      "entityHeaderPin": {
        "pinId": "d04-p01",
        "contextLabel": "Org chart · Summary",
        "text": "Merrowby Health Ltd, 46 staff. Tannery Court, Leeds: 33. Dock Street, Cardiff: 13."
      },
      "nodes": [
        {
          "id": "org-ceo",
          "pinId": "d04-p02",
          "contextLabel": "Org chart · Chief Executive and Co-founder",
          "roleTitle": "Chief Executive and Co-founder",
          "holderName": "Tamsin Ollerdine",
          "department": "Executive and Finance · Leeds (4 staff)",
          "meta": "In post since the company began",
          "tier": 0
        },
        {
          "id": "org-fin",
          "pinId": "d04-p03",
          "contextLabel": "Org chart · Finance Director",
          "roleTitle": "Finance Director",
          "holderName": "Idris Vellacott",
          "department": "Executive and Finance · Leeds",
          "meta": "Company accounts, insurance, supplier contracts",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-prd",
          "pinId": "d04-p04",
          "contextLabel": "Org chart · Product Director and Co-founder",
          "roleTitle": "Product Director and Co-founder",
          "holderName": "Marcus Deverling",
          "department": "Product and Clinical Safety · Leeds (9 staff)",
          "meta": "Roadmap, releases, customer settings",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-bid",
          "pinId": "d04-p05",
          "contextLabel": "Org chart · Head of Assurance and Bids",
          "roleTitle": "Head of Assurance and Bids",
          "holderName": "Philippa Cranswold",
          "department": "Assurance and Bids · Leeds (3 staff)",
          "meta": "Questionnaires, certificates, incident returns",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-sup",
          "pinId": "d04-p06",
          "contextLabel": "Org chart · Head of Customer Support",
          "roleTitle": "Head of Customer Support",
          "holderName": "Jolyon Birtwhist",
          "department": "Customer Support · Cardiff (8 staff)",
          "meta": "Service desk, on-call rota, status page",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-ops",
          "pinId": "d04-p07",
          "contextLabel": "Org chart · Messaging Operations Manager",
          "roleTitle": "Messaging Operations Manager",
          "holderName": "Radek Ostrivny",
          "department": "Messaging Operations · Cardiff (5 staff)",
          "meta": "SMS carriers, print and post",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-cso",
          "pinId": "d04-p08",
          "contextLabel": "Org chart · Clinical Safety Officer",
          "roleTitle": "Clinical Safety Officer",
          "holderName": "Dr Nkechi Arkwell",
          "department": "Product and Clinical Safety · Leeds",
          "meta": "Registered doctor. In post since 1 September 2026",
          "parentId": "org-prd",
          "tier": 2
        },
        {
          "id": "org-dat",
          "pinId": "d04-p09",
          "contextLabel": "Org chart · Data Science Lead",
          "roleTitle": "Data Science Lead",
          "holderName": "Saoirse Kellanby",
          "department": "Engineering and Data · Leeds (17 staff)",
          "meta": "Reporting store, attendance predictor",
          "parentId": "org-prd",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d04-p10",
          "contextLabel": "Org chart · Note on leavers",
          "text": "Dr Piers Haddonleigh left on 29 May 2026. Thank you, Piers, and enjoy the boat."
        },
        {
          "pinId": "d04-p11",
          "contextLabel": "Org chart · Note on engineering",
          "text": "Marcus Deverling is covering as head of engineering until the post is filled."
        },
        {
          "pinId": "d04-p12",
          "contextLabel": "Org chart · Note on fire wardens",
          "text": "Fire wardens: Leeds, Marcus Deverling. Cardiff, Anouk Tressidale (Senior Support Analyst)."
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "diagram",
      "code": "ARCH-05",
      "title": "Lanternpost 6.2 Data Flow Diagram",
      "subtitle": "Hosted service, trust connections and delivery partners",
      "categoryLabel": "NETWORK DIAGRAM",
      "date": "02 Nov 2026",
      "author": "Engineering team, Leeds",
      "revisionPin": {
        "pinId": "d05-p01",
        "contextLabel": "Diagram · Title block",
        "text": "LP-DFD-11, drawn for build 6.2 (live 2 November 2026). Replaces LP-DFD-10 (build 6.1)."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 560,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d05-p02",
          "contextLabel": "Diagram · Zone TRUST AND PATIENTS",
          "label": "TRUST AND PATIENTS",
          "sublabel": "Hospital network and internet",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 380
        },
        {
          "id": "z-b",
          "pinId": "d05-p03",
          "contextLabel": "Diagram · Zone LANTERNPOST · SLOUGH",
          "label": "LANTERNPOST · SLOUGH",
          "sublabel": "Fellbridge Cloud · 10.30.0.0/16",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 520
        },
        {
          "id": "z-c",
          "pinId": "d05-p04",
          "contextLabel": "Diagram · Zone STANDBY · CARDIFF",
          "label": "STANDBY · CARDIFF",
          "sublabel": "Fellbridge Cloud · 10.34.0.0/16",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 140
        },
        {
          "id": "z-d",
          "pinId": "d05-p05",
          "contextLabel": "Diagram · Zone DELIVERY PARTNERS",
          "label": "DELIVERY PARTNERS",
          "sublabel": "SMS and post",
          "x": 728,
          "y": 172,
          "width": 236,
          "height": 368
        }
      ],
      "nodes": [
        {
          "id": "n-tie",
          "pinId": "d05-p06",
          "contextLabel": "Diagram · Box Trust integration engine",
          "label": "Trust integration engine",
          "sublabel": "HL7 v2 · bookings, results",
          "nodeType": "client",
          "x": 30,
          "y": 78,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-sta",
          "pinId": "d05-p07",
          "contextLabel": "Diagram · Box Clinic staff",
          "label": "Clinic staff",
          "sublabel": "Web portal · trust sign-in",
          "nodeType": "client",
          "x": 30,
          "y": 188,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-pat",
          "pinId": "d05-p08",
          "contextLabel": "Diagram · Box Patients",
          "label": "Patients",
          "sublabel": "App or web · NHS login",
          "nodeType": "client",
          "x": 30,
          "y": 298,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-int",
          "pinId": "d05-p09",
          "contextLabel": "Diagram · Box Intake and index",
          "label": "Intake and index",
          "sublabel": "lp-intake-01 · 10.30.4.11",
          "nodeType": "compute",
          "x": 376,
          "y": 70,
          "width": 212,
          "height": 80
        },
        {
          "id": "n-web",
          "pinId": "d05-p10",
          "contextLabel": "Diagram · Box Portal, app and results",
          "label": "Portal, app and results",
          "sublabel": "lp-web-01 · 192.0.2.61",
          "nodeType": "edge",
          "x": 376,
          "y": 170,
          "width": 212,
          "height": 80
        },
        {
          "id": "n-cor",
          "pinId": "d05-p11",
          "contextLabel": "Diagram · Box Skeinward 4.3",
          "label": "Skeinward 4.3",
          "sublabel": "Queue, templates · 10.30.6.20",
          "nodeType": "compute",
          "x": 376,
          "y": 290,
          "width": 212,
          "height": 80
        },
        {
          "id": "n-rep",
          "pinId": "d05-p12",
          "contextLabel": "Diagram · Box Reporting store",
          "label": "Reporting store",
          "sublabel": "wh-01 · 10.30.8.5",
          "nodeType": "data",
          "x": 376,
          "y": 410,
          "width": 212,
          "height": 80
        },
        {
          "id": "n-dr",
          "pinId": "d05-p13",
          "contextLabel": "Diagram · Box Standby copy",
          "label": "Standby copy",
          "sublabel": "lp-dr-01 · 10.34.4.11",
          "nodeType": "data",
          "x": 742,
          "y": 70,
          "width": 208,
          "height": 76
        },
        {
          "id": "n-lin",
          "pinId": "d05-p14",
          "contextLabel": "Diagram · Box Lindral Mobile",
          "label": "Lindral Mobile",
          "sublabel": "SMS route A",
          "nodeType": "external",
          "x": 742,
          "y": 224,
          "width": 208,
          "height": 80
        },
        {
          "id": "n-cov",
          "pinId": "d05-p15",
          "contextLabel": "Diagram · Box Corvane Telecom",
          "label": "Corvane Telecom",
          "sublabel": "SMS route B",
          "nodeType": "external",
          "x": 742,
          "y": 330,
          "width": 208,
          "height": 80
        },
        {
          "id": "n-pen",
          "pinId": "d05-p16",
          "contextLabel": "Diagram · Box Penhallam Print & Post",
          "label": "Penhallam Print & Post",
          "sublabel": "Paper letters",
          "nodeType": "external",
          "x": 742,
          "y": 436,
          "width": 208,
          "height": 80
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d05-p17",
          "contextLabel": "Diagram · Flow Hospital feed",
          "fromNodeId": "n-tie",
          "toNodeId": "n-int",
          "label": "Hospital feed",
          "protocol": "HL7 over VPN"
        },
        {
          "id": "e-02",
          "pinId": "d05-p18",
          "contextLabel": "Diagram · Flow Staff portal",
          "fromNodeId": "n-sta",
          "toNodeId": "n-web",
          "label": "Staff portal",
          "protocol": "HTTPS · SAML"
        },
        {
          "id": "e-03",
          "pinId": "d05-p19",
          "contextLabel": "Diagram · Flow Patient access",
          "fromNodeId": "n-pat",
          "toNodeId": "n-web",
          "label": "Patient access",
          "protocol": "HTTPS · NHS login"
        },
        {
          "id": "e-04",
          "pinId": "d05-p20",
          "contextLabel": "Diagram · Flow Standby feed",
          "fromNodeId": "n-int",
          "toNodeId": "n-dr",
          "label": "Standby feed",
          "protocol": "Encrypted · 5 min"
        },
        {
          "id": "e-05",
          "pinId": "d05-p21",
          "contextLabel": "Diagram · Flow SMS first choice",
          "fromNodeId": "n-cor",
          "toNodeId": "n-lin",
          "label": "SMS first choice",
          "protocol": "HTTPS · API"
        },
        {
          "id": "e-06",
          "pinId": "d05-p22",
          "contextLabel": "Diagram · Flow SMS second choice",
          "fromNodeId": "n-cor",
          "toNodeId": "n-cov",
          "label": "SMS second choice",
          "protocol": "HTTPS · API"
        },
        {
          "id": "e-07",
          "pinId": "d05-p23",
          "contextLabel": "Diagram · Flow Print files",
          "fromNodeId": "n-cor",
          "toNodeId": "n-pen",
          "label": "Print files",
          "protocol": "SFTP"
        }
      ],
      "notes": [
        {
          "pinId": "d05-p24",
          "contextLabel": "Diagram · Note one",
          "text": "Note 1: All storage in Slough and Cardiff is encrypted. Keys are held in both sites."
        },
        {
          "pinId": "d05-p25",
          "contextLabel": "Diagram · Note two",
          "text": "Note 2: The reporting store is refreshed overnight. It feeds customer dashboards and holds the bookings that the attendance predictor scores."
        },
        {
          "pinId": "d05-p26",
          "contextLabel": "Diagram · Note three",
          "text": "Note 3: Skeinward has its own version number and is updated separately from Lanternpost."
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "register",
      "code": "REG-06",
      "title": "Sub-processor Register",
      "subtitle": "Companies that handle customer data for Merrowby Health Ltd",
      "categoryLabel": "REGISTER",
      "date": "16 Nov 2026",
      "author": "Philippa Cranswold",
      "headerNotePin": {
        "pinId": "d06-p01",
        "contextLabel": "Register · Heading",
        "text": "Companies we engage as sub-processors under UK GDPR Article 28. Each has a signed data processing agreement. Customers get 30 days’ notice of a change."
      },
      "columns": [
        "Company",
        "Service",
        "Data",
        "Place",
        "Connection",
        "Since"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Register · Fellbridge, company",
              "text": "Fellbridge Cloud Ltd"
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Register · Fellbridge, service",
              "text": "Hosting"
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Register · Fellbridge, data",
              "text": "All service data, encrypted"
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Register · Fellbridge, place",
              "text": "Slough and Cardiff"
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Register · Fellbridge, connection",
              "text": "Own network"
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Register · Fellbridge, since",
              "text": "March 2021"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d06-p08",
              "contextLabel": "Register · Lindral, company",
              "text": "Lindral Mobile Ltd"
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Register · Lindral, service",
              "text": "SMS route A"
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Register · Lindral, data",
              "text": "Mobile number, message text"
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Register · Lindral, place",
              "text": "Reading"
            },
            {
              "pinId": "d06-p12",
              "contextLabel": "Register · Lindral, connection",
              "text": "API over the internet. Handover: Skelder Exchange, Slough"
            },
            {
              "pinId": "d06-p13",
              "contextLabel": "Register · Lindral, since",
              "text": "June 2022"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d06-p14",
              "contextLabel": "Register · Corvane, company",
              "text": "Corvane Telecom Ltd"
            },
            {
              "pinId": "d06-p15",
              "contextLabel": "Register · Corvane, service",
              "text": "SMS route B"
            },
            {
              "pinId": "d06-p16",
              "contextLabel": "Register · Corvane, data",
              "text": "Mobile number, message text"
            },
            {
              "pinId": "d06-p17",
              "contextLabel": "Register · Corvane, place",
              "text": "Bristol"
            },
            {
              "pinId": "d06-p18",
              "contextLabel": "Register · Corvane, connection",
              "text": "API over a private link. Handover: Skelder Exchange, Slough"
            },
            {
              "pinId": "d06-p19",
              "contextLabel": "Register · Corvane, since",
              "text": "February 2024"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d06-p20",
              "contextLabel": "Register · Penhallam, company",
              "text": "Penhallam Print & Post Ltd"
            },
            {
              "pinId": "d06-p21",
              "contextLabel": "Register · Penhallam, service",
              "text": "Paper letters, optional archive"
            },
            {
              "pinId": "d06-p22",
              "contextLabel": "Register · Penhallam, data",
              "text": "Name, address, letter content"
            },
            {
              "pinId": "d06-p23",
              "contextLabel": "Register · Penhallam, place",
              "text": "Truro"
            },
            {
              "pinId": "d06-p24",
              "contextLabel": "Register · Penhallam, connection",
              "text": "SFTP from Slough"
            },
            {
              "pinId": "d06-p25",
              "contextLabel": "Register · Penhallam, since",
              "text": "October 2022"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "register",
      "code": "HAZ-07",
      "title": "Lanternpost Hazard Log Extract",
      "subtitle": "Supports Clinical Safety Case Report LP-CSCR, issue 4",
      "categoryLabel": "CLINICAL SAFETY",
      "date": "11 Sep 2026",
      "author": "Dr Nkechi Arkwell",
      "headerNotePin": {
        "pinId": "d07-p01",
        "contextLabel": "Hazard log · Heading",
        "text": "Kept under DCB0129. Issue 4 approved by Dr Nkechi Arkwell, Clinical Safety Officer, 11 September 2026. Risk is scored 1 (lowest) to 5 (highest). The test record shows the latest run. Rows carried over from issue 3 keep the record they had."
      },
      "columns": [
        "Hazard",
        "Start risk",
        "Control",
        "Test record",
        "End risk",
        "State"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Hazard log · HZ-03, hazard",
              "text": "HZ-03 Letter shown to the wrong patient"
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Hazard log · HZ-03, start risk",
              "text": "4"
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Hazard log · HZ-03, control",
              "text": "NHS number and date of birth must both match before a letter is filed"
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "Hazard log · HZ-03, test record",
              "text": "CS-T-012, build 6.1, 9 September 2026, pass"
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Hazard log · HZ-03, end risk",
              "text": "2"
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Hazard log · HZ-03, state",
              "text": "Closed"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d07-p08",
              "contextLabel": "Hazard log · HZ-08, hazard",
              "text": "HZ-08 Patient misses a reminder"
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "Hazard log · HZ-08, start risk",
              "text": "3"
            },
            {
              "pinId": "d07-p10",
              "contextLabel": "Hazard log · HZ-08, control",
              "text": "Second SMS carrier. Undelivered messages listed for the clinic each morning"
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "Hazard log · HZ-08, test record",
              "text": "CS-T-027, build 6.1, 9 September 2026, pass"
            },
            {
              "pinId": "d07-p12",
              "contextLabel": "Hazard log · HZ-08, end risk",
              "text": "2"
            },
            {
              "pinId": "d07-p13",
              "contextLabel": "Hazard log · HZ-08, state",
              "text": "Closed"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d07-p14",
              "contextLabel": "Hazard log · HZ-14, hazard",
              "text": "HZ-14 Patient reads a serious result before a clinician has spoken to them"
            },
            {
              "pinId": "d07-p15",
              "contextLabel": "Hazard log · HZ-14, start risk",
              "text": "4"
            },
            {
              "pinId": "d07-p16",
              "contextLabel": "Hazard log · HZ-14, control",
              "text": "Result stays hidden until the responsible clinician presses Release"
            },
            {
              "pinId": "d07-p17",
              "contextLabel": "Hazard log · HZ-14, test record",
              "text": "CS-T-041, build 6.1, 9 September 2026, pass"
            },
            {
              "pinId": "d07-p18",
              "contextLabel": "Hazard log · HZ-14, end risk",
              "text": "2"
            },
            {
              "pinId": "d07-p19",
              "contextLabel": "Hazard log · HZ-14, state",
              "text": "Closed"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d07-p20",
              "contextLabel": "Hazard log · HZ-17, hazard",
              "text": "HZ-17 Text too small to read on older phones"
            },
            {
              "pinId": "d07-p21",
              "contextLabel": "Hazard log · HZ-17, start risk",
              "text": "2"
            },
            {
              "pinId": "d07-p22",
              "contextLabel": "Hazard log · HZ-17, control",
              "text": "Follows the phone’s own text size setting"
            },
            {
              "pinId": "d07-p23",
              "contextLabel": "Hazard log · HZ-17, test record",
              "text": "CS-T-050, build 6.1, 10 September 2026, pass"
            },
            {
              "pinId": "d07-p24",
              "contextLabel": "Hazard log · HZ-17, end risk",
              "text": "1"
            },
            {
              "pinId": "d07-p25",
              "contextLabel": "Hazard log · HZ-17, state",
              "text": "Closed"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d07-p26",
              "contextLabel": "Hazard log · HZ-19, hazard",
              "text": "HZ-19 Clinic relies on the attendance predictor to cancel a slot"
            },
            {
              "pinId": "d07-p27",
              "contextLabel": "Hazard log · HZ-19, start risk",
              "text": "3"
            },
            {
              "pinId": "d07-p28",
              "contextLabel": "Hazard log · HZ-19, control",
              "text": "Score shown as low, medium or high. Screen says it must not be used to cancel"
            },
            {
              "pinId": "d07-p29",
              "contextLabel": "Hazard log · HZ-19, test record",
              "text": "CS-T-058, build 6.1, 10 September 2026, pass"
            },
            {
              "pinId": "d07-p30",
              "contextLabel": "Hazard log · HZ-19, end risk",
              "text": "2"
            },
            {
              "pinId": "d07-p31",
              "contextLabel": "Hazard log · HZ-19, state",
              "text": "Closed"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "certificate",
      "code": "TEST-08",
      "title": "Penetration Test Summary Letter",
      "subtitle": "Issued to the client for sharing with customers",
      "categoryLabel": "TEST LETTER",
      "date": "18 Nov 2026",
      "author": "Haldreth Security Ltd",
      "issuerName": "Haldreth Security Ltd (Sheffield, UK)",
      "standardTitle": "Summary of External Penetration Test",
      "certificateNumberPin": {
        "pinId": "d08-p01",
        "contextLabel": "Test letter · Reference",
        "text": "HS-26-1187"
      },
      "registeredEntityPin": {
        "pinId": "d08-p02",
        "contextLabel": "Test letter · Client",
        "text": "Merrowby Health Ltd, Tannery Court, Leeds"
      },
      "scopeStatementPin": {
        "pinId": "d08-p03",
        "contextLabel": "Test letter · Scope",
        "text": "Lanternpost build 6.2: clinic web portal, patient web pages, public API, and the iPhone and Android apps. Tested against the OWASP Top 10 with test accounts supplied by the client."
      },
      "coveredLocationsPin": {
        "pinId": "d08-p04",
        "contextLabel": "Test letter · Targets",
        "text": "Hosted service at Slough. Remote testing only."
      },
      "validityDatesPin": {
        "pinId": "d08-p05",
        "contextLabel": "Test letter · Dates",
        "text": "Testing 3 to 13 November 2026. Report issued 18 November 2026."
      },
      "accreditationNotePin": {
        "pinId": "d08-p06",
        "contextLabel": "Test letter · Result",
        "text": "Critical 0, high 0, medium 3, low 5. The three medium findings were retested on 17 November 2026 and are closed."
      },
      "signatory": "Ilse Garthmoor, Lead Tester, Haldreth Security Ltd"
    },
    {
      "id": "doc-09",
      "kind": "certificate",
      "code": "CERT-09",
      "title": "Cyber Essentials Plus Certificate",
      "subtitle": "Certificate of Assurance",
      "categoryLabel": "CERTIFICATE",
      "date": "12 Nov 2025",
      "author": "Orbeck Assurance Ltd",
      "issuerName": "Orbeck Assurance Ltd (Derby, UK)",
      "standardTitle": "Cyber Essentials Plus",
      "certificateNumberPin": {
        "pinId": "d09-p01",
        "contextLabel": "CE Plus · Number",
        "text": "OA-CEP-20417"
      },
      "registeredEntityPin": {
        "pinId": "d09-p02",
        "contextLabel": "CE Plus · Holder",
        "text": "Merrowby Health Ltd"
      },
      "scopeStatementPin": {
        "pinId": "d09-p03",
        "contextLabel": "CE Plus · Scope",
        "text": "Whole organisation"
      },
      "coveredLocationsPin": {
        "pinId": "d09-p04",
        "contextLabel": "CE Plus · Sites",
        "text": "Tannery Court, Leeds, and Dock Street, Cardiff, with home workers"
      },
      "validityDatesPin": {
        "pinId": "d09-p05",
        "contextLabel": "CE Plus · Dates",
        "text": "Issued 12 November 2025. Expires 12 November 2026."
      },
      "accreditationNotePin": {
        "pinId": "d09-p06",
        "contextLabel": "CE Plus · Assessor note",
        "text": "Sample of laptops, phones and cloud accounts checked on site and remotely. No exceptions."
      },
      "signatory": "Colm Wetherstock, Lead Assessor, Orbeck Assurance Ltd"
    },
    {
      "id": "doc-10",
      "kind": "notes",
      "code": "NOTE-10",
      "title": "Lanternpost Demonstration and Reference Call Notes",
      "subtitle": "Outpatients, Ellerwick General",
      "categoryLabel": "MEETING NOTES",
      "date": "27 Oct 2026",
      "author": "Oonagh Brathwell",
      "meetingLocation": "Outpatients seminar room, then a phone call",
      "attendeesPin": {
        "pinId": "d10-p01",
        "contextLabel": "Demo notes · Present",
        "text": "Oonagh Brathwell (Outpatient Digital Lead Nurse), two reception supervisors, Devika Pellingford for the first ten minutes, Marcus Deverling and Philippa Cranswold (Merrowby)."
      },
      "agendaItems": [
        {
          "heading": "What we saw",
          "entries": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Demo notes · Reminders",
              "text": "Reminders are easy to set up. Text arrived on my phone in seconds. It said I had an appointment and to sign in. It did not say which clinic, and reception liked that."
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Demo notes · Sign-in",
              "text": "Signed in with my own NHS login. My colleague’s login had never been fully verified and she could only see bookings, not the dummy result."
            },
            {
              "pinId": "d10-p04",
              "contextLabel": "Demo notes · Results tab",
              "text": "Results tab looks different from the version we saw in spring. There is a little clock symbol in the settings. Marcus said the starting settings suit most trusts and moved on to letters."
            },
            {
              "pinId": "d10-p05",
              "contextLabel": "Demo notes · Attendance score",
              "text": "Each booking has a score for how likely the patient is to come. Marcus said it has got much better since the summer. The supervisors want to know if it learns our patients. Nobody answered that."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Demo notes · App",
              "text": "The phone app came out in June. It is nicer than the web page. Welsh and Polish are there, Romanian is not."
            }
          ]
        },
        {
          "heading": "Reference call",
          "entries": [
            {
              "pinId": "d10-p07",
              "contextLabel": "Demo notes · Reference on service",
              "text": "Spoke to an outpatient manager at one of their other trusts. Happy overall. Support pick up the phone, and it is often Jolyon himself, even at weekends."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Demo notes · Reference on letters",
              "text": "She said letters “went a bit strange” for an afternoon in October. Merrowby rang her manager about it before anybody here had noticed, and the letters were right again by teatime."
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Demo notes · Reference on texts",
              "text": "One Monday morning in September no texts went out for a few hours and the phones were busy. Fine since."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d10-p10",
          "contextLabel": "Demo notes · Action on languages",
          "text": "Oonagh to ask for a date for Romanian."
        },
        {
          "pinId": "d10-p11",
          "contextLabel": "Demo notes · Action on scripts",
          "text": "Reception to draft a short phone script for patients without a smartphone."
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "register",
      "code": "REL-11",
      "title": "Release and Customer Settings Ledger",
      "subtitle": "Lanternpost builds 5.8 to 6.2",
      "categoryLabel": "CHANGE LEDGER",
      "date": "16 Nov 2026",
      "author": "Marcus Deverling",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Ledger · Heading",
        "text": "One row for each change that customers can see. The setting column shows what a new customer gets on day one. Safety reference is the hazard workshop number, where there was one. Live customers on 16 November 2026: 11."
      },
      "columns": [
        "Change",
        "Live",
        "What changed",
        "Setting for a new customer",
        "Safety reference",
        "Notes"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Ledger · LC-201, change",
              "text": "LC-201"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Ledger · LC-201, live",
              "text": "15 September 2025, build 5.8"
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Ledger · LC-201, what changed",
              "text": "Results: list view, print button"
            },
            {
              "pinId": "d11-p05",
              "contextLabel": "Ledger · LC-201, setting for a new customer",
              "text": "Release by clinician"
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Ledger · LC-201, safety reference",
              "text": "HW-19"
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Ledger · LC-201, notes",
              "text": "Tidy-up before the autumn test"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p08",
              "contextLabel": "Ledger · LC-214, change",
              "text": "LC-214"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Ledger · LC-214, live",
              "text": "22 June 2026, build 6.0"
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Ledger · LC-214, what changed",
              "text": "Phone app for iPhone and Android"
            },
            {
              "pinId": "d11-p11",
              "contextLabel": "Ledger · LC-214, setting for a new customer",
              "text": "On"
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Ledger · LC-214, safety reference",
              "text": "HW-22"
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Ledger · LC-214, notes",
              "text": "Same sign-in as the web"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p14",
              "contextLabel": "Ledger · LC-215, change",
              "text": "LC-215"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Ledger · LC-215, live",
              "text": "22 June 2026, build 6.0"
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Ledger · LC-215, what changed",
              "text": "Results: timed release added as an option. The result opens a set number of hours after the laboratory authorises it"
            },
            {
              "pinId": "d11-p17",
              "contextLabel": "Ledger · LC-215, setting for a new customer",
              "text": "Release by clinician"
            },
            {
              "pinId": "d11-p18",
              "contextLabel": "Ledger · LC-215, safety reference",
              "text": "HW-22, HZ-14"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Ledger · LC-215, notes",
              "text": "Timer stays off unless the customer’s own safety officer asks for it in writing. Nobody has"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p20",
              "contextLabel": "Ledger · LC-223, change",
              "text": "LC-223"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Ledger · LC-223, live",
              "text": "17 August 2026, build 6.1"
            },
            {
              "pinId": "d11-p22",
              "contextLabel": "Ledger · LC-223, what changed",
              "text": "Attendance predictor version 2"
            },
            {
              "pinId": "d11-p23",
              "contextLabel": "Ledger · LC-223, setting for a new customer",
              "text": "On"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Ledger · LC-223, safety reference",
              "text": "HW-24"
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Ledger · LC-223, notes",
              "text": "Screen wording agreed at the workshop"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p26",
              "contextLabel": "Ledger · LC-226, change",
              "text": "LC-226"
            },
            {
              "pinId": "d11-p27",
              "contextLabel": "Ledger · LC-226, live",
              "text": "17 August 2026, build 6.1"
            },
            {
              "pinId": "d11-p28",
              "contextLabel": "Ledger · LC-226, what changed",
              "text": "Letters: Polish and Welsh menus"
            },
            {
              "pinId": "d11-p29",
              "contextLabel": "Ledger · LC-226, setting for a new customer",
              "text": "On"
            },
            {
              "pinId": "d11-p30",
              "contextLabel": "Ledger · LC-226, safety reference",
              "text": "HW-24"
            },
            {
              "pinId": "d11-p31",
              "contextLabel": "Ledger · LC-226, notes",
              "text": "Romanian on the list for spring"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d11-p32",
              "contextLabel": "Ledger · LC-231, change",
              "text": "LC-231"
            },
            {
              "pinId": "d11-p33",
              "contextLabel": "Ledger · LC-231, live",
              "text": "26 October 2026, build 6.1"
            },
            {
              "pinId": "d11-p34",
              "contextLabel": "Ledger · LC-231, what changed",
              "text": "Demonstration site made for Ellerwick"
            },
            {
              "pinId": "d11-p35",
              "contextLabel": "Ledger · LC-231, setting for a new customer",
              "text": "As new customer"
            },
            {
              "pinId": "d11-p36",
              "contextLabel": "Ledger · LC-231, safety reference",
              "text": "–"
            },
            {
              "pinId": "d11-p37",
              "contextLabel": "Ledger · LC-231, notes",
              "text": "Dummy patients only. Remove after contract"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d11-p38",
              "contextLabel": "Ledger · LC-233, change",
              "text": "LC-233"
            },
            {
              "pinId": "d11-p39",
              "contextLabel": "Ledger · LC-233, live",
              "text": "2 November 2026, build 6.2"
            },
            {
              "pinId": "d11-p40",
              "contextLabel": "Ledger · LC-233, what changed",
              "text": "Letters: NHS number check repeated when the inbox list is built"
            },
            {
              "pinId": "d11-p41",
              "contextLabel": "Ledger · LC-233, setting for a new customer",
              "text": "On"
            },
            {
              "pinId": "d11-p42",
              "contextLabel": "Ledger · LC-233, safety reference",
              "text": "HW-25"
            },
            {
              "pinId": "d11-p43",
              "contextLabel": "Ledger · LC-233, notes",
              "text": "Follows ticket LP-86950"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "LOG-12",
      "title": "Support Access Log, 9 to 20 November 2026",
      "subtitle": "Sign-ins, role requests and account changes",
      "categoryLabel": "ACCESS LOG",
      "date": "20 Nov 2026",
      "author": "Exported by Anouk Tressidale",
      "systemName": "Merrowby access service",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Access log · Export note",
        "text": "Two weeks, 9 to 20 November 2026, times in UTC. Routine daytime sign-ins left out. Wait means the time between a request and its approval."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Access log · 9 Nov 08:52",
          "timestamp": "2026-11-09 08:52:10",
          "actor": "at-adm",
          "sourceIp": "192.0.2.40",
          "action": "ROLE_REQUEST",
          "target": "patient-record-support",
          "outcome": "GRANTED",
          "detail": "Ticket LP-88121. Approver j.birtwhist. Wait 6 min 12 s. 1 record opened. Closed 09:31."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Access log · 10 Nov 19:41",
          "timestamp": "2026-11-10 19:41:37",
          "actor": "jb-adm",
          "sourceIp": "10.30.90.14",
          "action": "ROLE_REQUEST",
          "target": "patient-record-support",
          "outcome": "GRANTED",
          "detail": "Ticket LP-88164. Approver a.tressidale. Wait 7 min 20 s. 4 records opened. Closed 20:26."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Access log · 11 Nov 00:05",
          "timestamp": "2026-11-11 00:05:00",
          "actor": "hr-sync",
          "sourceIp": "10.30.8.20",
          "action": "ACCOUNT_CLOSE",
          "target": "temp.support02",
          "outcome": "DONE",
          "detail": "End date 10 November 2026 received from HR."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Access log · 12 Nov 09:14",
          "timestamp": "2026-11-12 09:14:26",
          "actor": "r.quennby",
          "sourceIp": "203.0.113.77",
          "action": "SIGN_IN",
          "target": "status-page-editor",
          "outcome": "ALLOWED",
          "detail": "Country PT. Hardware key used."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Access log · 12 Nov 09:20",
          "timestamp": "2026-11-12 09:20:03",
          "actor": "r.quennby",
          "sourceIp": "203.0.113.77",
          "action": "OPEN_ATTACHMENT",
          "target": "Ticket LP-88190",
          "outcome": "DENIED",
          "detail": "Country PT. Patient attachments open from UK addresses only."
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Access log · 14 Nov 22:15",
          "timestamp": "2026-11-14 22:15:44",
          "actor": "jb-adm",
          "sourceIp": "10.30.90.14",
          "action": "ROLE_REQUEST",
          "target": "patient-record-support",
          "outcome": "GRANTED",
          "detail": "Ticket LP-88233. Approver a.tressidale. Wait 12 min 5 s. 37 records opened. Closed 23:02."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Access log · 16 Nov 10:05",
          "timestamp": "2026-11-16 10:05:18",
          "actor": "at-adm",
          "sourceIp": "192.0.2.40",
          "action": "ROLE_REQUEST",
          "target": "patient-record-support",
          "outcome": "REFUSED",
          "detail": "Ticket LP-88240. Approver j.birtwhist. Wait 14 min 3 s. Reason: try the message ID first."
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Access log · 17 Nov 14:20",
          "timestamp": "2026-11-17 14:20:51",
          "actor": "jb-adm",
          "sourceIp": "192.0.2.40",
          "action": "ROLE_REQUEST",
          "target": "patient-record-support",
          "outcome": "GRANTED",
          "detail": "Ticket LP-88259. Approver a.tressidale. Wait 9 min 40 s. 2 records opened. Closed 15:02."
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Access log · 18 Nov 03:12",
          "timestamp": "2026-11-18 03:12:09",
          "actor": "unknown",
          "sourceIp": "2001:db8:5a::17",
          "action": "SIGN_IN",
          "target": "j.birtwhist",
          "outcome": "DENIED",
          "detail": "Password wrong. No hardware key offered. Five tries, then blocked."
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Access log · 19 Nov 20:08",
          "timestamp": "2026-11-19 20:08:30",
          "actor": "jb-adm",
          "sourceIp": "10.30.90.14",
          "action": "ROLE_REQUEST",
          "target": "patient-record-support",
          "outcome": "GRANTED",
          "detail": "Ticket LP-88301. Approver a.tressidale. Wait 5 min 41 s. 3 records opened. Closed 20:40."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "email",
      "code": "MAIL-13",
      "title": "Service Desk Emails: Ticket LP-86950",
      "subtitle": "Letters, 6 to 13 October 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "13 Oct 2026",
      "author": "Customer Support mailbox",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Anouk Tressidale",
          "to": "Jolyon Birtwhist",
          "cc": "Marcus Deverling",
          "sentAt": "6 October 2026, 16:20",
          "subject": "LP-86950 letters, client hbr",
          "headerPin": {
            "pinId": "d13-p01",
            "contextLabel": "Ticket mail · 6 Oct header",
            "text": "From: Anouk Tressidale. To: Jolyon Birtwhist. Cc: Marcus Deverling. 6 October 2026, 16:20. Subject: LP-86950 letters, client hbr"
          },
          "bodyParagraphs": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Ticket mail · 6 Oct first paragraph",
              "text": "Fixed at 15:15. The inbox list for client hbr slipped by one row at 13:05 and everything after that was one row out. 1,146 letters. The NHS number check at filing was green all afternoon, because the list is built after it. Put back by script. The app counter for those rows says 312 opened."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Ticket mail · 6 Oct second paragraph",
              "text": "Status page is green again. The trust needs both numbers. I am in until six if you want me on the call."
            }
          ],
          "signature": "Anouk Tressidale, Senior Support Analyst"
        },
        {
          "messageId": "m-02",
          "from": "Jolyon Birtwhist",
          "to": "Philippa Cranswold",
          "cc": "Anouk Tressidale",
          "sentAt": "7 October 2026, 09:12",
          "subject": "Re: LP-86950 letters, client hbr",
          "headerPin": {
            "pinId": "d13-p04",
            "contextLabel": "Ticket mail · 7 Oct header",
            "text": "From: Jolyon Birtwhist. To: Philippa Cranswold. Cc: Anouk Tressidale. 7 October 2026, 09:12. Subject: Re: LP-86950 letters, client hbr"
          },
          "bodyParagraphs": [
            {
              "pinId": "d13-p05",
              "contextLabel": "Ticket mail · 7 Oct first paragraph",
              "text": "Thank you for staying. We rang hbr at 17:10 yesterday and I sent both counts at half past eight this morning. Status page says “some letters were shown to the wrong patients, now corrected”. Can you do the written report?"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Ticket mail · 7 Oct second paragraph",
              "text": "Separately, two of the new headsets are faulty. I am sending them back."
            }
          ],
          "signature": "Jolyon"
        },
        {
          "messageId": "m-03",
          "from": "Philippa Cranswold",
          "to": "Jolyon Birtwhist",
          "sentAt": "9 October 2026, 17:48",
          "subject": "Re: LP-86950 letters, client hbr",
          "headerPin": {
            "pinId": "d13-p07",
            "contextLabel": "Ticket mail · 9 Oct header",
            "text": "From: Philippa Cranswold. To: Jolyon Birtwhist. 9 October 2026, 17:48. Subject: Re: LP-86950 letters, client hbr"
          },
          "bodyParagraphs": [
            {
              "pinId": "d13-p08",
              "contextLabel": "Ticket mail · 9 Oct first paragraph",
              "text": "Written report sent to hbr today. It is on the tracker under information governance, number 61, so it will go in every questionnaire from now on. Marcus is moving the NHS number check so that it runs again after the list is built."
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Ticket mail · 9 Oct second paragraph",
              "text": "Fine about the headsets. Keep the postage receipt."
            }
          ],
          "signature": "Philippa Cranswold, Head of Assurance and Bids"
        },
        {
          "messageId": "m-04",
          "from": "Jolyon Birtwhist",
          "to": "Philippa Cranswold",
          "cc": "Anouk Tressidale",
          "sentAt": "13 October 2026, 15:36",
          "subject": "Re: LP-86950 letters, client hbr",
          "headerPin": {
            "pinId": "d13-p10",
            "contextLabel": "Ticket mail · 13 Oct header",
            "text": "From: Jolyon Birtwhist. To: Philippa Cranswold. Cc: Anouk Tressidale. 13 October 2026, 15:36. Subject: Re: LP-86950 letters, client hbr"
          },
          "bodyParagraphs": [
            {
              "pinId": "d13-p11",
              "contextLabel": "Ticket mail · 13 Oct first paragraph",
              "text": "Monthly call with hbr done. They have written to the 312 patients and told the ICO, and they are happy with what we sent. Then Christmas opening hours, and they want the Polish menus switched on."
            }
          ],
          "signature": "Jolyon"
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "notes",
      "code": "NOTE-14",
      "title": "Messaging Operations Review, 14 September 2026",
      "subtitle": "What happened and what we do next",
      "categoryLabel": "INCIDENT REVIEW",
      "date": "18 Sep 2026",
      "author": "Radek Ostrivny",
      "meetingLocation": "Dock Street, Cardiff",
      "attendeesPin": {
        "pinId": "d14-p01",
        "contextLabel": "SMS review · Present",
        "text": "Radek Ostrivny (chair), two messaging operators, Anouk Tressidale for the service desk."
      },
      "agendaItems": [
        {
          "heading": "Timeline",
          "entries": [
            {
              "pinId": "d14-p02",
              "contextLabel": "SMS review · 07:40",
              "text": "07:40. Delivery receipts from Lindral stop. Alarm sounds in the office and on Radek’s phone."
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "SMS review · 07:44",
              "text": "07:44. Traffic moves to Corvane. The switch itself worked as designed. No receipts from Corvane either."
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "SMS review · 08:30",
              "text": "08:30. Lindral’s notice quotes fault SKX-20917. Corvane’s notice arrives ten minutes later and quotes SKX-20917."
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "SMS review · 11:25",
              "text": "11:25. Receipts return on both routes in the same minute. 61,380 reminders in the queue. Queue empty at 13:10."
            }
          ]
        },
        {
          "heading": "Discussion",
          "entries": [
            {
              "pinId": "d14-p06",
              "contextLabel": "SMS review · Clinics",
              "text": "Three trusts rang. The listing of undelivered messages reached clinics the next morning, as it should."
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "SMS review · App messages",
              "text": "App messages went out on time. About four patients in ten have the app, and fewer among the over-75s."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d14-p08",
          "contextLabel": "SMS review · Action for Radek",
          "text": "Radek: ask both carriers for route maps. Due 30 October 2026. Open."
        },
        {
          "pinId": "d14-p09",
          "contextLabel": "SMS review · Action for desk",
          "text": "Anouk: add a line on SMS delays to the phone greeting. Done."
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "FIN-15",
      "title": "Annual Accounts Extract, Year to 31 March 2026",
      "subtitle": "Merrowby Health Ltd (Company No. 19417206)",
      "categoryLabel": "STATUTORY ACCOUNTS",
      "date": "24 Jul 2026",
      "author": "Idris Vellacott",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Accounts · Heading",
        "text": "Approved by the board on 24 July 2026. Audited by Dunmarrow LLP, opinion unmodified. Figures in pounds. Last year’s figures in brackets."
      },
      "columns": [
        "Item",
        "Amount",
        "Note to the accounts"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Accounts · Turnover, item",
              "text": "Turnover"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Accounts · Turnover, amount",
              "text": "4,906,000 (4,212,000)"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Accounts · Turnover, note to the accounts",
              "text": "All from UK hospital trusts."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p05",
              "contextLabel": "Accounts · Cash, item",
              "text": "Cash at bank"
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Accounts · Cash, amount",
              "text": "2,870,000 (2,115,000)"
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Accounts · Cash, note to the accounts",
              "text": "Held with two UK banks."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p08",
              "contextLabel": "Accounts · Deferred income, item",
              "text": "Deferred income"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Accounts · Deferred income, amount",
              "text": "3,260,000 (2,740,000)"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Accounts · Deferred income, note to the accounts",
              "text": "Customers pay a year in advance. The amount becomes turnover as the service is delivered."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p11",
              "contextLabel": "Accounts · Loan, item",
              "text": "Loan, Greyholt Capital LLP"
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Accounts · Loan, amount",
              "text": "1,740,000 (1,740,000)"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Accounts · Loan, note to the accounts",
              "text": "UK lender. Interest only. Repayable in one sum on 30 June 2031. Secured on trade debtors."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Accounts · Net position, item",
              "text": "Net liabilities"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Accounts · Net position, amount",
              "text": "(1,418,000) ((1,655,000))"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Accounts · Net position, note to the accounts",
              "text": "The directors have reviewed cash forecasts to September 2027 and prepared the accounts on a going concern basis."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p17",
              "contextLabel": "Accounts · Commitments, item",
              "text": "Commitments: Skeinward"
            },
            {
              "pinId": "d15-p18",
              "contextLabel": "Accounts · Commitments, amount",
              "text": "284,000 (251,000)"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Accounts · Commitments, note to the accounts",
              "text": "Yearly licence fee to Talvern Messaging Corp., Delaware, USA. The licence renews each 1 July. Either side may end it on 90 days’ notice. Customers who are live on that day may go on using it for 18 months."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p20",
              "contextLabel": "Accounts · Leases, item",
              "text": "Commitments: offices"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Accounts · Leases, amount",
              "text": "196,000 (191,000)"
            },
            {
              "pinId": "d15-p22",
              "contextLabel": "Accounts · Leases, note to the accounts",
              "text": "Leeds to 2029, Cardiff to 2028."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p23",
              "contextLabel": "Accounts · Staff, item",
              "text": "Average staff"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Accounts · Staff, amount",
              "text": "43 (38)"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Accounts · Staff, note to the accounts",
              "text": "Includes directors."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "policy",
      "code": "ESC-16",
      "title": "Source Code Deposit Agreement and Schedule",
      "subtitle": "Merrowby Health Ltd and Stavewell Escrow Ltd",
      "categoryLabel": "AGREEMENT",
      "date": "19 Aug 2026",
      "author": "Stavewell Escrow Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d16-p01",
          "contextLabel": "Deposit · Reference",
          "text": "SE-4471, schedule updated 19 August 2026"
        },
        "ownerPin": {
          "pinId": "d16-p02",
          "contextLabel": "Deposit · Parties",
          "text": "Depositor: Merrowby Health Ltd. Agent: Stavewell Escrow Ltd, Chester. Beneficiaries: registered customers."
        },
        "reviewCyclePin": {
          "pinId": "d16-p03",
          "contextLabel": "Deposit · Refresh",
          "text": "New deposit within 90 days of each main build. Last deposit: build 6.1."
        },
        "classificationPin": {
          "pinId": "d16-p04",
          "contextLabel": "Deposit · Marking",
          "text": "Confidential to the parties and beneficiaries"
        }
      },
      "sections": [
        {
          "number": "4.",
          "heading": "Release to a beneficiary",
          "clauses": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Deposit · Clause 4.1",
              "text": "4.1 The agent releases the deposit if the depositor stops trading, or stops supporting the product for 60 days."
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Deposit · Clause 4.2",
              "text": "4.2 A beneficiary may use released material only to keep its own service running."
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Deposit · Clause 4.3",
              "text": "4.3 Items marked X in the schedule belong to another company. The agent releases them only with that company’s written consent."
            }
          ]
        },
        {
          "number": "S.",
          "heading": "Schedule of deposited items",
          "clauses": [
            {
              "pinId": "d16-p08",
              "contextLabel": "Deposit · Item one",
              "text": "Item 1. Portal and patient web pages. Source code. Owner: Merrowby Health Ltd."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Deposit · Item two",
              "text": "Item 2. Phone app, iPhone and Android. Source code. Owner: Merrowby Health Ltd."
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Deposit · Item three",
              "text": "Item 3. Intake and index. Source code. Owner: Merrowby Health Ltd."
            },
            {
              "pinId": "d16-p11",
              "contextLabel": "Deposit · Item four",
              "text": "Item 4. Skeinward 4.3, queue and templates. Compiled files. X. Contact: Talvern Messaging Corp."
            },
            {
              "pinId": "d16-p12",
              "contextLabel": "Deposit · Item five",
              "text": "Item 5. Build notes and test scripts. Owner: Merrowby Health Ltd."
            }
          ]
        },
        {
          "number": "9.",
          "heading": "General",
          "clauses": [
            {
              "pinId": "d16-p13",
              "contextLabel": "Deposit · Clause 9.1",
              "text": "9.1 The agent checks that each deposit opens and is free of malware, and sends the depositor a receipt."
            },
            {
              "pinId": "d16-p14",
              "contextLabel": "Deposit · Clause 9.2",
              "text": "9.2 This agreement follows the law of England and Wales. Third-party items follow their own licence. For item 4 that is the law of Delaware."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "INV-17",
      "title": "Print and Post Statement, October 2026",
      "subtitle": "Penhallam Print & Post Ltd to Merrowby Health Ltd",
      "categoryLabel": "SUPPLIER STATEMENT",
      "date": "31 Oct 2026",
      "author": "Lowenna Tregarrick, Accounts",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Statement · Heading",
        "text": "Statement PPP-10-2261. Payment due in 30 days. Lines are grouped by your client code. Prices exclude VAT."
      },
      "columns": [
        "Client code",
        "Service",
        "Quantity",
        "Unit price",
        "Amount"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Statement · hbr print, client code",
              "text": "HBR"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Statement · hbr print, service",
              "text": "Print and post, second class"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Statement · hbr print, quantity",
              "text": "14,220 letters"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Statement · hbr print, unit price",
              "text": "£0.68"
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Statement · hbr print, amount",
              "text": "£9,669.60"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p07",
              "contextLabel": "Statement · hbr store, client code",
              "text": "HBR"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Statement · hbr store, service",
              "text": "Archive storage"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Statement · hbr store, quantity",
              "text": "201,900 PDFs"
            },
            {
              "pinId": "d17-p10",
              "contextLabel": "Statement · hbr store, unit price",
              "text": "£0.0005"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Statement · hbr store, amount",
              "text": "£100.95"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p12",
              "contextLabel": "Statement · sdl print, client code",
              "text": "SDL"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Statement · sdl print, service",
              "text": "Print and post, second class"
            },
            {
              "pinId": "d17-p14",
              "contextLabel": "Statement · sdl print, quantity",
              "text": "9,875 letters"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Statement · sdl print, unit price",
              "text": "£0.68"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Statement · sdl print, amount",
              "text": "£6,715.00"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p17",
              "contextLabel": "Statement · sdl large, client code",
              "text": "SDL"
            },
            {
              "pinId": "d17-p18",
              "contextLabel": "Statement · sdl large, service",
              "text": "Large print, first class"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Statement · sdl large, quantity",
              "text": "312 letters"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Statement · sdl large, unit price",
              "text": "£1.94"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Statement · sdl large, amount",
              "text": "£605.28"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Statement · wxv store, client code",
              "text": "WXV"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Statement · wxv store, service",
              "text": "Archive storage, closed 20 April 2026"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Statement · wxv store, quantity",
              "text": "0 PDFs"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Statement · wxv store, unit price",
              "text": "£0.0005"
            },
            {
              "pinId": "d17-p26",
              "contextLabel": "Statement · wxv store, amount",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p27",
              "contextLabel": "Statement · paper, client code",
              "text": "All"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Statement · paper, service",
              "text": "Envelope stock, window C5"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Statement · paper, quantity",
              "text": "25,000"
            },
            {
              "pinId": "d17-p30",
              "contextLabel": "Statement · paper, unit price",
              "text": "£0.021"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Statement · paper, amount",
              "text": "£525.00"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "certificate",
      "code": "CERT-18",
      "title": "Customer Data Destruction Certificate",
      "subtitle": "Issued at the end of a contract",
      "categoryLabel": "CERTIFICATE",
      "date": "28 Apr 2026",
      "author": "Merrowby Health Ltd",
      "issuerName": "Merrowby Health Ltd",
      "standardTitle": "Certificate of Data Destruction",
      "certificateNumberPin": {
        "pinId": "d18-p01",
        "contextLabel": "Destruction · Number",
        "text": "DC-2026-03"
      },
      "registeredEntityPin": {
        "pinId": "d18-p02",
        "contextLabel": "Destruction · Customer",
        "text": "Wexcombe Vale Hospitals NHS Trust. Contract ended 31 March 2026."
      },
      "scopeStatementPin": {
        "pinId": "d18-p03",
        "contextLabel": "Destruction · Statement",
        "text": "All copies of the customer’s data held by Merrowby and its sub-processors were destroyed by 28 April 2026."
      },
      "coveredLocationsPin": {
        "pinId": "d18-p04",
        "contextLabel": "Destruction · Systems listed",
        "text": "Live index, reporting store and standby copy, Fellbridge Slough and Cardiff. Print archive, Penhallam, Truro. Backups expired on 27 April 2026."
      },
      "validityDatesPin": {
        "pinId": "d18-p05",
        "contextLabel": "Destruction · Dates",
        "text": "Work carried out 13 to 28 April 2026."
      },
      "accreditationNotePin": {
        "pinId": "d18-p06",
        "contextLabel": "Destruction · Method",
        "text": "Encryption keys deleted, then storage released. Deletion job reports are kept for six years."
      },
      "signatory": "Philippa Cranswold, Head of Assurance and Bids"
    },
    {
      "id": "doc-19",
      "kind": "register",
      "code": "MOD-19",
      "title": "Attendance Predictor Model Card",
      "subtitle": "Version 2.3",
      "categoryLabel": "MODEL CARD",
      "date": "29 Jul 2026",
      "author": "Saoirse Kellanby",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "Model card · Heading",
        "text": "One page for each model we ship. Written for the product team. Ask Saoirse before you quote it outside the company."
      },
      "columns": [
        "Field",
        "Entry"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Model card · Purpose, field",
              "text": "Purpose"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Model card · Purpose, entry",
              "text": "Scores how likely a patient is to attend an outpatient booking. Low, medium or high."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p04",
              "contextLabel": "Model card · Version history, field",
              "text": "Version history"
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Model card · Version history, entry",
              "text": "1.0 (2024): published national attendance tables and a synthetic set of 200,000 bookings. 2.3 (July 2026): rebuilt from scratch on a larger synthetic set."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p06",
              "contextLabel": "Model card · Training rows, field",
              "text": "Training rows, 2.3"
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Model card · Training rows, entry",
              "text": "1,914,220 made-up bookings dated 1 July 2024 to 30 June 2026, from syn.appt_outcomes. Generated from the published national tables."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p08",
              "contextLabel": "Model card · Features, field",
              "text": "Features"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Model card · Features, entry",
              "text": "Age band, postcode sector, specialty, language, weekday, days since booking."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Model card · Left out, field",
              "text": "Left out"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Model card · Left out, entry",
              "text": "Name, NHS number, ethnicity."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d19-p12",
              "contextLabel": "Model card · Accuracy, field",
              "text": "Accuracy"
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Model card · Accuracy, entry",
              "text": "Version 1.0: 0.61. Version 2.3: 0.79. Measured on a tenth of the rows, held back."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Model card · Fairness check, field",
              "text": "Fairness check"
            },
            {
              "pinId": "d19-p15",
              "contextLabel": "Model card · Fairness check, entry",
              "text": "Scores compared by age band and language. Small gap for patients who need an interpreter. Review in January 2027."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d19-p16",
              "contextLabel": "Model card · Trained on, field",
              "text": "Trained"
            },
            {
              "pinId": "d19-p17",
              "contextLabel": "Model card · Trained on, entry",
              "text": "27 July 2026, on trn-01, Slough. That server has no connection to the reporting store."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "log",
      "code": "LOG-20",
      "title": "Platform Job and Message Log, 9 to 15 November 2026",
      "subtitle": "Overnight jobs, sign-ins and message samples",
      "categoryLabel": "PLATFORM LOG",
      "date": "16 Nov 2026",
      "author": "Engineering team, Leeds",
      "systemName": "Lanternpost production, Slough",
      "queryWindowPin": {
        "pinId": "d20-p01",
        "contextLabel": "Platform log · Export note",
        "text": "One week, times in UTC. A sample of entries for each type. Phone numbers and names removed."
      },
      "entries": [
        {
          "pinId": "d20-p02",
          "contextLabel": "Platform log · 9 Nov 02:10",
          "timestamp": "2026-11-09 02:10:00",
          "actor": "svc-reporting",
          "sourceIp": "10.30.8.5",
          "action": "REFRESH",
          "target": "wh.appt_outcomes",
          "outcome": "OK",
          "detail": "Copied from the live index. Site codes 11. Rows 2,061,744. Columns: booking date, specialty, age band, postcode sector, language, attended."
        },
        {
          "pinId": "d20-p03",
          "contextLabel": "Platform log · 9 Nov 09:03",
          "timestamp": "2026-11-09 09:03:41",
          "actor": "skeinward",
          "sourceIp": "10.30.6.20",
          "action": "SMS_SEND",
          "target": "Template APPT-2",
          "outcome": "DELIVERED",
          "detail": "Text: “Your hospital has sent you an appointment. Sign in to Lanternpost to read it.”"
        },
        {
          "pinId": "d20-p04",
          "contextLabel": "Platform log · 9 Nov 11:26",
          "timestamp": "2026-11-09 11:26:15",
          "actor": "skeinward",
          "sourceIp": "10.30.6.20",
          "action": "SMS_SEND",
          "target": "Template RES-1",
          "outcome": "DELIVERED",
          "detail": "Text: “Your hospital has sent you a message. Sign in to Lanternpost to read it.”"
        },
        {
          "pinId": "d20-p05",
          "contextLabel": "Platform log · 10 Nov 08:15",
          "timestamp": "2026-11-10 08:15:09",
          "actor": "nhs-login",
          "sourceIp": "192.0.2.61",
          "action": "PATIENT_SIGN_IN",
          "target": "Result page",
          "outcome": "OPENED",
          "detail": "Identity level P9."
        },
        {
          "pinId": "d20-p06",
          "contextLabel": "Platform log · 10 Nov 08:31",
          "timestamp": "2026-11-10 08:31:52",
          "actor": "nhs-login",
          "sourceIp": "192.0.2.61",
          "action": "PATIENT_SIGN_IN",
          "target": "Result page",
          "outcome": "REFUSED",
          "detail": "Identity level P5. Bookings shown instead."
        },
        {
          "pinId": "d20-p07",
          "contextLabel": "Platform log · 11 Nov 10:00",
          "timestamp": "2026-11-11 10:00:00",
          "actor": "route-check",
          "sourceIp": "10.30.6.21",
          "action": "TRACE",
          "target": "Lindral, SMS route A",
          "outcome": "OK",
          "detail": "Next hop 198.51.100.66, skelder-h2. 14 ms."
        },
        {
          "pinId": "d20-p08",
          "contextLabel": "Platform log · 11 Nov 10:01",
          "timestamp": "2026-11-11 10:01:00",
          "actor": "route-check",
          "sourceIp": "10.30.6.21",
          "action": "TRACE",
          "target": "Corvane, SMS route B",
          "outcome": "OK",
          "detail": "Next hop 198.51.100.66, skelder-h2. 15 ms."
        },
        {
          "pinId": "d20-p09",
          "contextLabel": "Platform log · 12 Nov 03:00",
          "timestamp": "2026-11-12 03:00:00",
          "actor": "svc-backup",
          "sourceIp": "10.30.4.30",
          "action": "COPY_CHECK",
          "target": "lp-dr-01, Cardiff",
          "outcome": "OK",
          "detail": "Standby copy is 5 minutes behind."
        },
        {
          "pinId": "d20-p10",
          "contextLabel": "Platform log · 13 Nov 04:20",
          "timestamp": "2026-11-13 04:20:00",
          "actor": "svc-predictor",
          "sourceIp": "10.30.8.5",
          "action": "SCORE",
          "target": "All customers",
          "outcome": "OK",
          "detail": "Model attendance-2.3. 31,906 bookings scored."
        },
        {
          "pinId": "d20-p11",
          "contextLabel": "Platform log · 15 Nov 01:00",
          "timestamp": "2026-11-15 01:00:00",
          "actor": "cert-renew",
          "sourceIp": "10.30.4.12",
          "action": "RENEW",
          "target": "lanternpost.merrowby.example",
          "outcome": "OK",
          "detail": "New web certificate, 90 days."
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "notes",
      "code": "NOTE-21",
      "title": "Recovery Exercise Record, 23 September 2026",
      "subtitle": "Slough to Cardiff",
      "categoryLabel": "EXERCISE RECORD",
      "date": "25 Sep 2026",
      "author": "Engineering team, Leeds",
      "meetingLocation": "Tannery Court, Leeds, and by video",
      "attendeesPin": {
        "pinId": "d21-p01",
        "contextLabel": "Recovery · Present",
        "text": "Four platform engineers, Anouk Tressidale (service desk), one observer from Fellbridge Cloud."
      },
      "agendaItems": [
        {
          "heading": "Exercise",
          "entries": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Recovery · Start",
              "text": "09:00. Slough network links cut for the test copy. Team told to treat Slough as gone."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Recovery · Restore",
              "text": "12:06. Portal, letters and results answering from Cardiff. Three test patients signed in and read a letter. A test reminder arrived by SMS and in the app."
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Recovery · Data gap",
              "text": "Last booking in Cardiff was made nine minutes before the cut. Everything earlier was present."
            },
            {
              "pinId": "d21-p05",
              "contextLabel": "Recovery · Keys",
              "text": "Cardiff opened the storage with its own copy of the keys. No call to Slough."
            }
          ]
        },
        {
          "heading": "Snags",
          "entries": [
            {
              "pinId": "d21-p06",
              "contextLabel": "Recovery · Runbook",
              "text": "Step 14 of the runbook had an old host name. Corrected on the day."
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "Recovery · Phones",
              "text": "Two people could not join the call until 09:20. Dial-in number corrected."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d21-p08",
          "contextLabel": "Recovery · Action",
          "text": "Book the next exercise for March 2027."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "email",
      "code": "MAIL-22",
      "title": "Assurance Renewals Email Thread",
      "subtitle": "Testing and certification, October and November 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "23 Nov 2026",
      "author": "Philippa Cranswold",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Ilse Garthmoor (Haldreth Security Ltd)",
          "to": "Philippa Cranswold",
          "sentAt": "19 October 2026, 10:05",
          "subject": "This year’s test",
          "headerPin": {
            "pinId": "d22-p01",
            "contextLabel": "Renewals mail · Haldreth header",
            "text": "From: Ilse Garthmoor (Haldreth Security Ltd). To: Philippa Cranswold. 19 October 2026, 10:05. Subject: This year’s test"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Renewals mail · Haldreth on dates",
              "text": "It is a year since we were last in. I have you down for 3 to 13 November, starting the day after build 6.2 goes live."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Renewals mail · Haldreth on scope",
              "text": "As agreed, this covers the web portal, the API and the two phone apps. The apps are new to us, so I have allowed three extra days."
            }
          ],
          "signature": "Ilse Garthmoor, Lead Tester"
        },
        {
          "messageId": "m-02",
          "from": "Colm Wetherstock (Orbeck Assurance Ltd)",
          "to": "Philippa Cranswold",
          "sentAt": "10 November 2026, 16:32",
          "subject": "Cyber Essentials Plus: pass",
          "headerPin": {
            "pinId": "d22-p04",
            "contextLabel": "Renewals mail · Orbeck header",
            "text": "From: Colm Wetherstock (Orbeck Assurance Ltd). To: Philippa Cranswold. 10 November 2026, 16:32. Subject: Cyber Essentials Plus: pass"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p05",
              "contextLabel": "Renewals mail · Orbeck on the result",
              "text": "Good news, you have passed. Certificate OA-CEP-23388 was issued today, 10 November 2026, and runs to 10 November 2027. Whole organisation, both offices."
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Renewals mail · Orbeck on the laptop",
              "text": "One laptop in Cardiff needed an update while I was there. It was done before I left."
            }
          ],
          "signature": "Colm Wetherstock, Lead Assessor"
        },
        {
          "messageId": "m-03",
          "from": "Philippa Cranswold",
          "to": "Idris Vellacott",
          "sentAt": "23 November 2026, 08:50",
          "subject": "Ellerwick pack and two purchase orders",
          "headerPin": {
            "pinId": "d22-p07",
            "contextLabel": "Renewals mail · Internal header",
            "text": "From: Philippa Cranswold. To: Idris Vellacott. 23 November 2026, 08:50. Subject: Ellerwick pack and two purchase orders"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p08",
              "contextLabel": "Renewals mail · Internal on the pack",
              "text": "Ellerwick’s bundle went on Friday. I used last year’s folder as the base and have just noticed that the Cyber Essentials file in it is the old one. I will swap it when they ask."
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Renewals mail · Internal on purchase orders",
              "text": "Can you pay the Haldreth invoice this week? No rush on the one for the exhibition stand."
            }
          ],
          "signature": "Philippa"
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "notes",
      "code": "MIN-23",
      "title": "Merrowby Management Meeting Minutes, 21 October 2026",
      "subtitle": "Monthly meeting",
      "categoryLabel": "MINUTES",
      "date": "21 Oct 2026",
      "author": "Executive assistant, Leeds",
      "meetingLocation": "Tannery Court, Leeds",
      "attendeesPin": {
        "pinId": "d23-p01",
        "contextLabel": "Minutes · Present",
        "text": "Tamsin Ollerdine (chair), Idris Vellacott, Marcus Deverling, Philippa Cranswold, Jolyon Birtwhist, Radek Ostrivny. Apologies: Dr Nkechi Arkwell (clinic day)."
      },
      "agendaItems": [
        {
          "heading": "Money and contracts",
          "entries": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Minutes · Sales",
              "text": "Ellerwick is the largest open bid. Tamsin wants it closed before Christmas. Two renewals signed since the last meeting."
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Minutes · Talvern",
              "text": "Idris: Talvern put the Skeinward fee up again in July. Marcus has priced writing our own: fourteen months and five engineers. Not this year."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Minutes · Offices",
              "text": "Leeds lease review is due in the spring. No action yet."
            }
          ]
        },
        {
          "heading": "Service",
          "entries": [
            {
              "pinId": "d23-p05",
              "contextLabel": "Minutes · Letters",
              "text": "Jolyon: ticket LP-86950 is closed. hbr has the written report and both counts, and has written to its patients. Marcus: the second NHS number check goes live with build 6.2."
            },
            {
              "pinId": "d23-p06",
              "contextLabel": "Minutes · Carriers",
              "text": "Radek: no route maps yet from Lindral or Corvane. He will chase. Nobody has raised SMS since September."
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Minutes · Working abroad",
              "text": "Agreed: Rhian Quennby may work from Faro from 9 to 20 November. She edits the status page and help articles."
            }
          ]
        },
        {
          "heading": "Product",
          "entries": [
            {
              "pinId": "d23-p08",
              "contextLabel": "Minutes · Predictor",
              "text": "Marcus: customers love the new score. Saoirse asked whether she might refresh it from the reporting store. Refused, because those are patients. She will make a bigger synthetic set instead."
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Minutes · Safety time",
              "text": "Nkechi has now been through the changes made between May and September with the product team. Nothing to reopen."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d23-p10",
          "contextLabel": "Minutes · Action on write-up",
          "text": "Marcus: second check in build 6.2, live on 2 November."
        },
        {
          "pinId": "d23-p11",
          "contextLabel": "Minutes · Action on party",
          "text": "Tamsin: book the Christmas meal, 17 December."
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "REG-24",
      "title": "Public Search: Company register",
      "subtitle": "Results for “Merrowby”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "30 Nov 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Company register · Heading",
        "text": "Every result for “Merrowby”, newest first."
      },
      "columns": [
        "Company",
        "Entry",
        "Registered office",
        "Last filing"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Company register · Company 1",
              "text": "Merrowby Healthcare Ltd"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Company register · Entry 1",
              "text": "Active. Home care visits. A notice to strike the company off was withdrawn when its late accounts arrived."
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Company register · Office 1",
              "text": "Doncaster"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "Company register · Filed 1",
              "text": "09 Nov 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p06",
              "contextLabel": "Company register · Company 2",
              "text": "Merrowby Health Ltd"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "Company register · Entry 2",
              "text": "Active. Company No. 19417206. Accounts to 31 March 2026 filed on time. One charge registered: Greyholt Capital LLP, over trade debtors."
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "Company register · Office 2",
              "text": "Leeds"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Company register · Filed 2",
              "text": "14 Aug 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p10",
              "contextLabel": "Company register · Company 3",
              "text": "Merrowby Dairy Ltd"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "Company register · Entry 3",
              "text": "Active. Cheese, butter and a farm shop. Accounts filed four days late."
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "Company register · Office 3",
              "text": "Skipton"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Company register · Filed 3",
              "text": "02 Jun 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "Company register · Company 4",
              "text": "Merrowby Show CIC"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Company register · Entry 4",
              "text": "Active. Annual village show. The accounts list one marquee, written off."
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Company register · Office 4",
              "text": "Ripon"
            },
            {
              "pinId": "d24-p17",
              "contextLabel": "Company register · Filed 4",
              "text": "19 Jan 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p18",
              "contextLabel": "Company register · Company 5",
              "text": "Merrowby Motor Repairs Ltd"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Company register · Entry 5",
              "text": "Dissolved at its own request. Garage and tyre fitting. No debts recorded."
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "Company register · Office 5",
              "text": "York"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Company register · Filed 5",
              "text": "30 Sep 2020"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-25",
      "kind": "register",
      "code": "NEWS-25",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Merrowby”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "30 Nov 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d25-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Merrowby”, newest first."
      },
      "columns": [
        "Headline",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d25-p02",
              "contextLabel": "News and notices · Headline 1",
              "text": "Merrowby fined after care notes left on a bus"
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "News and notices · Extract 1",
              "text": "Merrowby Healthcare Ltd must pay £24,000. The notes of 61 people were found on the top deck of the number 14. The Doncaster firm sends carers to people’s homes."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "News and notices · Source 1",
              "text": "The Don Valley Packet"
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "News and notices · Date 1",
              "text": "12 Nov 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d25-p06",
              "contextLabel": "News and notices · Headline 2",
              "text": "Speaker notes: why Mondays are different"
            },
            {
              "pinId": "d25-p07",
              "contextLabel": "News and notices · Extract 2",
              "text": "Saoirse Kellanby of Merrowby Health described two versions of an attendance score. The first knew only published tables. The second learned from two years of clinics that never took place, and it is much better at January."
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "News and notices · Source 2",
              "text": "Leeds Numbers Evening"
            },
            {
              "pinId": "d25-p09",
              "contextLabel": "News and notices · Date 2",
              "text": "24 Sep 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d25-p10",
              "contextLabel": "News and notices · Headline 3",
              "text": "Hospital letters move to the phone"
            },
            {
              "pinId": "d25-p11",
              "contextLabel": "News and notices · Extract 3",
              "text": "“Your hospital letters, in your pocket,” says Marcus Deverling of Merrowby Health. The Lanternpost app is free to patients of every trust that uses the service."
            },
            {
              "pinId": "d25-p12",
              "contextLabel": "News and notices · Source 3",
              "text": "Clinic Systems Weekly"
            },
            {
              "pinId": "d25-p13",
              "contextLabel": "News and notices · Date 3",
              "text": "24 Jun 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d25-p14",
              "contextLabel": "News and notices · Headline 4",
              "text": "Lanternpost app launched for iPhone and Android"
            },
            {
              "pinId": "d25-p15",
              "contextLabel": "News and notices · Extract 4",
              "text": "“Your hospital letters, in your pocket,” says Marcus Deverling of Merrowby Health. The Lanternpost app is free to patients of every trust that uses the service. Issued by Merrowby Health Ltd."
            },
            {
              "pinId": "d25-p16",
              "contextLabel": "News and notices · Source 4",
              "text": "Pennine Trade Wire"
            },
            {
              "pinId": "d25-p17",
              "contextLabel": "News and notices · Date 4",
              "text": "22 Jun 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d25-p18",
              "contextLabel": "News and notices · Headline 5",
              "text": "Dock Street bakes for the lifeboat"
            },
            {
              "pinId": "d25-p19",
              "contextLabel": "News and notices · Extract 5",
              "text": "The support team at Merrowby Health raised £640 with a cake sale. Jolyon Birtwhist answered the telephone throughout, with icing on it."
            },
            {
              "pinId": "d25-p20",
              "contextLabel": "News and notices · Source 5",
              "text": "The Taffside Courier"
            },
            {
              "pinId": "d25-p21",
              "contextLabel": "News and notices · Date 5",
              "text": "09 Mar 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d25-p22",
              "contextLabel": "News and notices · Headline 6",
              "text": "Merrowby Show to go ahead without marquee"
            },
            {
              "pinId": "d25-p23",
              "contextLabel": "News and notices · Extract 6",
              "text": "The marquee was last seen above the reservoir. The committee would be glad to hear from anybody who has it."
            },
            {
              "pinId": "d25-p24",
              "contextLabel": "News and notices · Source 6",
              "text": "Dales Notices"
            },
            {
              "pinId": "d25-p25",
              "contextLabel": "News and notices · Date 6",
              "text": "21 Aug 2018"
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "Product release ledger",
      "providerName": "Merrowby, Product",
      "description": "Changes customers can see since autumn 2025, with starting settings.",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "Support desk access log",
      "providerName": "Merrowby, Customer Support",
      "description": "Two weeks of sign-ins and requests to open patient records.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "Emails on ticket LP-86950",
      "providerName": "Merrowby, Customer Support",
      "description": "A service desk thread about letters from October 2026.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "September SMS review",
      "providerName": "Merrowby, Messaging Operations",
      "description": "Notes of a review meeting held after a morning of delayed texts.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Annual accounts",
      "providerName": "Merrowby, Finance",
      "description": "Extract for the year to 31 March 2026, with notes.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Escrow agreement",
      "providerName": "Stavewell Escrow Ltd",
      "description": "Terms and the list of items on deposit.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Print supplier statement",
      "providerName": "Merrowby, Finance",
      "description": "One month of charges from the print and post company.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "Destruction certificate DC-2026-03",
      "providerName": "Merrowby, Assurance and Bids",
      "description": "Certificate given to the last customer to leave.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Attendance score model card",
      "providerName": "Merrowby, Engineering and Data",
      "description": "One-page description of the predictor.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Production platform log",
      "providerName": "Merrowby, Engineering and Data",
      "description": "One week of overnight jobs, sign-ins, route checks and message samples.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "September recovery exercise",
      "providerName": "Merrowby, Engineering and Data",
      "description": "Record of a restore at the Cardiff site.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Certificate and test renewals",
      "providerName": "Merrowby, Assurance and Bids",
      "description": "Emails with the test company and the certifier.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "October management minutes",
      "providerName": "Merrowby, Executive office",
      "description": "Minutes of a monthly meeting of the senior team.",
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Company register",
      "providerName": "Public sources",
      "description": "Registered companies with the supplier’s name in theirs.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Idris Vellacott",
      "role": "Finance Director",
      "organisation": "Merrowby Health Ltd",
      "location": "Leeds",
      "look": { "skin": 5, "hair": "crop", "tone": "black", "top": "suit", "colour": "navy", "specs": "square" },
      "slotCost": 1,
      "bio": "Chartered accountant. Joined three years ago from a parcel company. Likes a question that has a number in it.",
      "openingLine": "Come in. I have the accounts here and a pot of tea. Which page?",
      "defaultPinReaction": "Nothing to add on that one, I am afraid. If it has a pound sign on it I can usually find something to say.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-15"
        ],
        "reaction": "That is my extract. The figures will have to speak for themselves."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Your liabilities are larger than your assets. How do you plan for that?",
          "response": "Look at what they are. Most of it is trusts paying us a year ahead, which we owe back in service, not in cash. We had 2.9 million in the bank in March. The Greyholt loan is not due until June 2031 and I have the forecast to September 2027 if you want to go through it.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Vellacott · Balance sheet"
        },
        {
          "id": "p01-q02",
          "prompt": "Which yearly supplier fees matter most to the service?",
          "response": "Hosting is the big one. Then Talvern, which was 284,000 in the last accounts and went up again when it renewed in July. Then the carriers. I pay Talvern in dollars, so I notice it.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Vellacott · Yearly fees"
        },
        {
          "id": "p01-q03",
          "prompt": "What insurance do you carry?",
          "response": "Cyber cover of five million and professional indemnity of ten. Both run to the end of June. The broker’s letter is dull but you may have it.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Vellacott · Insurance"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d15-p18",
            "d15-p19",
            "d15-p17",
            "d16-p11",
            "d16-p07",
            "d23-p03"
          ],
          "reaction": "Yes, that is the queue and the templates. It came with the first version, before my time. Ninety days, both ways, and then our customers may run on for 18 months. Curtis Wendelholt at Talvern signs the renewal and I send the money. Marcus would like to write our own one day.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Vellacott · Shown the licence line"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d15-p15",
            "d15-p14",
            "d15-p16"
          ],
          "reaction": "It is smaller than last year, and it is mostly the prepaid contracts in the line above. Dunmarrow went through the forecasts and signed without a comment.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Vellacott · Shown the net position"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Dr Nkechi Arkwell",
      "role": "Clinical Safety Officer",
      "organisation": "Merrowby Health Ltd",
      "location": "Leeds",
      "look": { "skin": 6, "hair": "bun", "tone": "black", "top": "coat", "colour": "blue" },
      "slotCost": 2,
      "bio": "Still works one day a week as a doctor in acute medicine. Three months into the job and working through what she was left.",
      "openingLine": "Hello. I have an hour before clinic. Ask me about the hazard log, that is the part I own.",
      "defaultPinReaction": "I do not think I can add anything on that one. My side is the hazard log and the safety case.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-07"
        ],
        "reaction": "Yes, I keep that log. I have nothing to add to the entry."
      },
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "What did you do before you approved issue 4 of the safety case?",
          "response": "I had ten days. I reran the tests for the hazards marked as changed on the list Product gave me. HZ-14 was not on the list, and I reran it anyway. It is the one that would keep me awake.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Arkwell · Issue 4"
        },
        {
          "id": "p02-q02",
          "prompt": "How does a patient at a typical customer get to see a new result?",
          "response": "The laboratory authorises it, the consultant sees it, the consultant presses Release. I went to one of the trusts in October and stood behind a doctor while she did it. She rang the patient first. I had not asked her to.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Arkwell · Results in practice"
        },
        {
          "id": "p02-q03",
          "prompt": "Who looked after clinical safety between Dr Haddonleigh leaving and you starting?",
          "response": "There was a clinical adviser on a day rate who came to workshops when invited. I have the notes from two workshops in that time, HW-22 and HW-24.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Arkwell · Between May and September"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d11-p17",
            "d11-p16",
            "d11-p18",
            "d11-p19",
            "d11-p14",
            "d11-p15"
          ],
          "reaction": "I know that row. The option was talked through at HW-22, before my time, and the answer was that it stays off. If a trust ever wants the timer, its own safety officer has to write to me. I am rather hoping that nobody does.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Arkwell · Shown the timed setting"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d07-p16",
            "d07-p17",
            "d07-p14",
            "d07-p18",
            "d07-p19",
            "d07-p15"
          ],
          "reaction": "That is Piers’s wording and my test. The script opens a result, checks the patient cannot see it, presses Release, and checks again. I ran it on 9 September and it passed.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "Arkwell · Shown the hazard row"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Jolyon Birtwhist",
      "role": "Head of Customer Support",
      "organisation": "Merrowby Health Ltd",
      "location": "Cardiff",
      "look": { "skin": 2, "hair": "curls", "tone": "brown", "top": "shirt", "colour": "orange", "face": "round", "beard": "stubble", "extra": "headset" },
      "slotCost": 2,
      "bio": "Employee number six. Customers have his mobile number and use it. Has not taken two weeks off together since 2023.",
      "openingLine": "Sorry, sorry, one second. Right. The phone is face down. Fire away.",
      "defaultPinReaction": "Nothing to add to that, sorry. I would only be filling the silence.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "d13-p04",
          "d13-p05",
          "d13-p06",
          "d13-p10",
          "d13-p11"
        ],
        "reaction": "I wrote that, yes. Nothing to add to it."
      },
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "How does it work when a ticket needs a patient record late at night?",
          "response": "So, there are two of us on call now, which is mostly me and Anouk. The ward rings, or it comes in on the desk, and one of us raises the role against the ticket. The other one gets the approval on their phone and has to ask why. You cannot do your own. I know, because I tried it once at two in the morning and it told me off.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Birtwhist · Out of hours"
        },
        {
          "id": "p03-q02",
          "prompt": "What was the trouble with letters in October?",
          "response": "That was the inbox list for one trust, one afternoon, and people saw letters that were not theirs. Anouk spotted it and had it back by quarter past three. We rang the trust that day. It was not a nice call. They said that they would rather have it from us than from a patient.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Birtwhist · October letters"
        },
        {
          "id": "p03-q03",
          "prompt": "What happens to accounts when somebody leaves the support team?",
          "response": "HR puts the date in and it closes itself just after midnight. We had a temp finish on 10 November and it had gone before I remembered to check.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Birtwhist · Leavers"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d12-p07",
            "d12-p03",
            "d12-p11",
            "d12-p09"
          ],
          "reaction": "Those are me, and Anouk approved them. The Saturday was a trust with a batch of clinic letters stuck. I had to look through the batch to find the bad one, so thirty-seven. She rang me to ask why it was so many, which is what she is for.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Birtwhist · Shown his requests"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d12-p05",
            "d12-p06",
            "d23-p07"
          ],
          "reaction": "Rhian. She was in Faro with her mum for a fortnight, Tamsin signed it off, and she is back now. She writes the status page. She has never had the patient role, and the ticket would not even show her the picture.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Birtwhist · Shown the sign-in from Portugal"
        },
        {
          "id": "p03-r03",
          "triggerPinIds": [
            "d13-p02",
            "d13-p05",
            "d13-p08",
            "d13-p11",
            "d23-p05",
            "d10-p08"
          ],
          "reaction": "One row out, so yes, people had the next person’s letter. We rang at ten past five and I sent both counts in the morning. Philippa did the report. I still do not like looking at it.",
          "reactionPinId": "p03-rp03",
          "reactionContextLabel": "Birtwhist · Shown the letters ticket"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Saoirse Kellanby",
      "role": "Data Science Lead",
      "organisation": "Merrowby Health Ltd",
      "location": "Leeds",
      "look": { "skin": 1, "hair": "curls", "tone": "auburn", "top": "jumper", "colour": "green", "specs": "round" },
      "slotCost": 2,
      "bio": "Physicist by training. Built the attendance predictor twice and is proud of the second one.",
      "openingLine": "Hi! Is this about the predictor? People usually only want to know if it is AI. It is mostly counting.",
      "defaultPinReaction": "I would be guessing. I live in the reporting store and do not get out much.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-19"
        ],
        "reaction": "That is mine. I wrote down what I had, and I have nothing more."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "Why did the attendance score improve so much this summer?",
          "response": "Oh, loads of things. The first one was a bit of a toy, it thought every clinic was the same clinic. For this one I made up two years of clinics out of the national tables, with winters and school holidays and all that, so it knows a Monday in January is not a Monday in June. I also fixed a rounding thing that had been annoying me for a year.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Kellanby · Better score"
        },
        {
          "id": "p04-q02",
          "prompt": "Who agreed what the predictor could be trained on?",
          "response": "Marcus, and he says no a lot. I asked for the reporting store and he said that those are patients. So I make my own. There is a clinic in there run entirely by people named after biscuits.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Kellanby · Permission"
        },
        {
          "id": "p04-q03",
          "prompt": "Does any of the predictor’s work happen outside your own hosting?",
          "response": "No. It trains on a box of its own and it scores on wh-01, and they are both in Slough. I have a laptop and a coffee machine and neither of them has any patients on it.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Kellanby · Where it runs"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d19-p07",
            "d19-p06",
            "d19-p05",
            "d20-p02",
            "d05-p25"
          ],
          "reaction": "That is the view for the dashboards, yes. It fills from the live index every night. Mine starts with syn, for synthetic, and that one starts with wh. They look alike because I copied the columns. The predictor scores real bookings, because that is its job, but it did not learn from them.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Kellanby · Shown the training rows",
          "early": {
            "questionId": "p04-q01",
            "reaction": "Oh, you have found my tables! It is rows and rows of counting, honestly, I could bore you for an hour. Nobody ever wants the tables. They want to know if it is AI.",
            "reactionPinId": "p04-rp03",
            "reactionContextLabel": "Kellanby · Shown the booking tables"
          }
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d19-p15",
            "d19-p09"
          ],
          "reaction": "The gap is about bookings where the letter was in the wrong language. I would like to fix the letters, not the score.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Kellanby · Shown the fairness check"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Radek Ostrivny",
      "role": "Messaging Operations Manager",
      "organisation": "Merrowby Health Ltd",
      "location": "Cardiff",
      "look": { "skin": 2, "hair": "crop", "tone": "grey", "top": "polo", "colour": "black", "beard": "goatee" },
      "slotCost": 2,
      "bio": "Ran a mobile network’s night desk for nine years. Keeps the carrier contacts on a laminated card.",
      "openingLine": "Good morning. I have the September timeline printed, if that is what you came for.",
      "defaultPinReaction": "I have nothing to add to that. Texts, app messages and paper, ask me anything.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-14"
        ],
        "reaction": "I wrote that one. I would not change the words today."
      },
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "What do you know about how the two SMS carriers are connected?",
          "response": "Different companies, different contracts, different offices. I know our side of it. For what happens after we hand a text over I depend on what they tell me, and I have been asking both of them for route maps since September.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Ostrivny · Carriers"
        },
        {
          "id": "p05-q02",
          "prompt": "What does Penhallam keep after a letter is posted?",
          "response": "The print file goes after 14 days. If the customer took the archive, the PDFs stay until we send a closing form for that code. I sent one this year, in April, and Lowenna in their accounts sent back a note to say that it was done.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Ostrivny · Paper archive"
        },
        {
          "id": "p05-q03",
          "prompt": "Can a customer change the wording of a text?",
          "response": "Hospital name and phone number. That is all. A clinic once asked us to put “your biopsy” in one. No.",
          "responsePinId": "p05-qp03",
          "responseContextLabel": "Ostrivny · Wording"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d14-p04",
            "d14-p03",
            "d14-p02",
            "d14-p05",
            "d14-p08",
            "d10-p09"
          ],
          "reaction": "A bad morning. We moved over in four minutes and it made no difference. Both of them read me the same fault number down the phone.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Ostrivny · Shown the September review"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d17-p23",
            "d17-p24",
            "d17-p22",
            "d17-p26",
            "d18-p03",
            "d18-p02",
            "d18-p04"
          ],
          "reaction": "WXV is Wexcombe Vale. We closed that archive on 20 April and it is empty. The line stays on the statement for a year, at nothing pounds, because their system will not let Lowenna delete it. She has apologised for it twice.",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "Ostrivny · Shown the print statement"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Philippa Cranswold",
      "role": "Head of Assurance and Bids",
      "organisation": "Merrowby Health Ltd",
      "location": "Leeds",
      "look": { "skin": 1, "hair": "bob", "tone": "blond", "top": "cardigan", "colour": "violet", "specs": "half", "lines": true },
      "slotCost": 1,
      "bio": "Has answered some two hundred supplier questionnaires. Carries the Ellerwick bid and the incident tracker.",
      "openingLine": "Lovely to put a face to the name. Everything should be in the pack, but do ask.",
      "defaultPinReaction": "I would want to check that with the owner before I said anything on the record.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-06",
          "d13-p07",
          "d13-p08",
          "d13-p09",
          "d22-p07",
          "d22-p08",
          "d22-p09"
        ],
        "reaction": "That went out under my name. I have nothing to add on the record."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "The Cyber Essentials Plus certificate in the bundle has passed its end date. Is there another?",
          "response": "Oh, that is last year’s. My fault, I reused the folder. We passed again on 10 November. The new one ends in 23388 and Orbeck can confirm it.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Cranswold · Cyber Essentials"
        },
        {
          "id": "p06-q02",
          "prompt": "When was Haldreth’s last test, and what did they look at?",
          "response": "This November. They came the day after 6.2 went live and they did both phone apps as well as the web. Three medium things, all closed. The letter is in the bundle.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Cranswold · Last test"
        },
        {
          "id": "p06-q03",
          "prompt": "How do you decide which incidents go in a customer questionnaire?",
          "response": "I go by the tracker. If it is logged as information governance, it goes in. There is one in there at the moment, from October, and I would rather that you read it from me than heard it from somebody else.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Cranswold · Incident returns"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d13-p08",
            "d13-p02",
            "d13-p05",
            "d23-p05",
            "d10-p08"
          ],
          "reaction": "That is the one we declared. The trust had the counts the next morning and my report two days later. I have done two hundred of these forms and that was the hardest line to type.",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Cranswold · Shown the letters email"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d18-p03",
            "d18-p04",
            "d17-p23"
          ],
          "reaction": "Engineering sent me the job reports for Slough and Cardiff, and Radek sent me the note from Penhallam about the paper archive. I signed when I had all three.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Cranswold · Shown the destruction certificate",
          "early": {
            "questionId": "p06-q01",
            "reaction": "That contract ended in the spring and the file is closed. I have not heard a word from them since. I would rather not go through somebody else’s paperwork with you, if you do not mind.",
            "reactionPinId": "p06-rp03",
            "reactionContextLabel": "Cranswold · Shown the Wexcombe Vale papers"
          }
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Devika Pellingford",
      "role": "Deputy Chief Operating Officer",
      "organisation": "Ellerwick Hospitals NHS Foundation Trust",
      "location": "Ellerwick General",
      "look": { "skin": 4, "hair": "long", "tone": "black", "top": "blazer", "colour": "mustard", "extra": "lanyard" },
      "slotCost": 1,
      "bio": "Sponsor of the project. Runs outpatients, theatres and the winter plan, in whichever order is on fire.",
      "openingLine": "Walk with me, I am due in theatres. How is it looking?",
      "defaultPinReaction": "Tell me what it means for the 18th of January. The detail I will leave with you.",
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "How firm are the two go-live dates?",
          "response": "January is firm, because the old reminders stop on the 29th and there is nobody to carry on with them. If this goes to the Board in February, we have weeks with no reminders at all. Results in April is my date, not anyone else’s.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Pellingford · The dates"
        },
        {
          "id": "p07-q02",
          "prompt": "What happens if we do not sign?",
          "response": "Nothing gets sent. The old supplier is closing, so I cannot buy more time from them. I did ask. Reception would have to telephone people, and there are six of them and eleven hundred appointments a day.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Pellingford · Without it"
        },
        {
          "id": "p07-q03",
          "prompt": "What do the consultants think about patients seeing results in an app?",
          "response": "They are for it, as long as they get there first with the bad news. The cancer nurses made that point to me twice.",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Pellingford · Results by phone"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d11-p17",
            "d11-p16",
            "d11-p19",
            "d07-p14"
          ],
          "reaction": "Good. So a consultant presses the button. That is what I told the cancer team, and I should have hated to go back and tell them something else.",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Pellingford · Shown the results setting"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says it is financially able to deliver for the full contract term."
      },
      {
        "id": "c-02",
        "text": "The supplier says it owns all rights in Lanternpost, including the messaging engine."
      },
      {
        "id": "c-03",
        "text": "The supplier says its source code is lodged in escrow for the benefit of customers."
      },
      {
        "id": "c-04",
        "text": "The supplier says the live service and app had an external test in the last 12 months."
      },
      {
        "id": "c-05",
        "text": "The supplier says no critical or high penetration test findings are open."
      },
      {
        "id": "c-06",
        "text": "The supplier says it holds current Cyber Essentials Plus certification."
      },
      {
        "id": "c-07",
        "text": "The supplier says patients must verify through NHS login before results open."
      },
      {
        "id": "c-08",
        "text": "The supplier says all staff with access to patient data work in the UK."
      },
      {
        "id": "c-09",
        "text": "The supplier says a second person approves each request to open patient records."
      },
      {
        "id": "c-10",
        "text": "The supplier says access to patient records ends after four hours at most."
      },
      {
        "id": "c-11",
        "text": "The supplier says patient data is used only to serve the trust that supplied it."
      },
      {
        "id": "c-12",
        "text": "The supplier says its attendance predictor was built with published and synthetic data."
      },
      {
        "id": "c-13",
        "text": "The supplier says its register lists every company that handles customer data."
      },
      {
        "id": "c-14",
        "text": "The supplier says all copies of a leaving customer’s data are destroyed within 30 days."
      },
      {
        "id": "c-15",
        "text": "The supplier says its destruction certificate covers copies held by sub-processors."
      },
      {
        "id": "c-16",
        "text": "The supplier says it uses two independent SMS carriers."
      },
      {
        "id": "c-17",
        "text": "The supplier says SMS delivery continues within five minutes if a carrier fails."
      },
      {
        "id": "c-18",
        "text": "The supplier says an SMS never contains clinical detail."
      },
      {
        "id": "c-19",
        "text": "The supplier says a result stays hidden until the responsible clinician releases it."
      },
      {
        "id": "c-20",
        "text": "The supplier says the hazard of seeing a serious result too early is tested and closed."
      },
      {
        "id": "c-21",
        "text": "The supplier says no incident in the last 24 months involved personal data."
      },
      {
        "id": "c-22",
        "text": "The supplier says customers are told of a personal data incident within 24 hours."
      },
      {
        "id": "c-23",
        "text": "The supplier says service is restored within four hours, losing 15 minutes of data at most."
      },
      {
        "id": "c-24",
        "text": "The supplier says accounts close at the end of a person’s last day."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Net liabilities in the accounts have no funding behind them beyond the present year."
      },
      {
        "id": "e-02",
        "text": "Net liabilities come mostly from prepaid contracts, and the loan falls due after the term."
      },
      {
        "id": "e-03",
        "text": "The messaging engine is licensed from another company, which can end the licence."
      },
      {
        "id": "e-04",
        "text": "The messaging engine was written by the supplier and its source code is in escrow."
      },
      {
        "id": "e-05",
        "text": "The last test is over 12 months old and did not cover the current build or the app."
      },
      {
        "id": "e-06",
        "text": "The last test covered the current build and the app, and its findings are closed."
      },
      {
        "id": "e-07",
        "text": "Cyber Essentials Plus lapsed in November 2026 and has not been renewed since."
      },
      {
        "id": "e-08",
        "text": "Cyber Essentials Plus was renewed shortly before the old certificate ran out."
      },
      {
        "id": "e-09",
        "text": "Patients whose NHS login is only partly verified can open results as well as bookings."
      },
      {
        "id": "e-10",
        "text": "A member of staff opened patient attachments while signed in from Portugal."
      },
      {
        "id": "e-11",
        "text": "One person both raised and approved some requests to open patient records."
      },
      {
        "id": "e-12",
        "text": "Several support staff use one shared account to open patient records at night."
      },
      {
        "id": "e-13",
        "text": "Bookings from customer trusts were used to train the attendance predictor."
      },
      {
        "id": "e-14",
        "text": "The attendance predictor was trained only on public tables and made-up bookings."
      },
      {
        "id": "e-15",
        "text": "A sub-processor still stores letters that belong to a customer that has left."
      },
      {
        "id": "e-16",
        "text": "Every store that held the former customer’s data was cleared before sign-off."
      },
      {
        "id": "e-17",
        "text": "Both SMS carriers depend on the same exchange, so one fault can stop both."
      },
      {
        "id": "e-18",
        "text": "SMS traffic moved to the second carrier in September and reminders kept flowing."
      },
      {
        "id": "e-19",
        "text": "Text messages sent to patients name the clinic and the type of result that is ready to read."
      },
      {
        "id": "e-20",
        "text": "New customers start with results on a timer, which opens them with no clinician step."
      },
      {
        "id": "e-21",
        "text": "The results timer went through a safety workshop before customers could use it."
      },
      {
        "id": "e-22",
        "text": "Clinicians cannot see a new result in their worklist until after the patient has opened it."
      },
      {
        "id": "e-23",
        "text": "Patients were shown other people’s letters, and the trust was not given the facts."
      },
      {
        "id": "e-24",
        "text": "The October letters fault changed how letters looked, and none went astray."
      },
      {
        "id": "e-25",
        "text": "An outside attacker signed in to a support account and read patient letters."
      },
      {
        "id": "e-26",
        "text": "The September recovery exercise took longer than four hours to restore the service."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "The supplier could fail during the contract and leave the trust with no messaging service."
      },
      {
        "id": "m-02",
        "text": "A company outside the UK could end or limit a core part, and escrow would not replace it."
      },
      {
        "id": "m-03",
        "text": "The trust could face a price rise in the first year of the contract with no right to refuse it."
      },
      {
        "id": "m-04",
        "text": "Weaknesses in the current build and app could go unnoticed until someone uses them."
      },
      {
        "id": "m-05",
        "text": "The trust would be relying on a supplier with no independent check of basic controls."
      },
      {
        "id": "m-06",
        "text": "Someone who knows a patient’s name and date of birth could open that patient’s results."
      },
      {
        "id": "m-07",
        "text": "Patient data could be opened from abroad, which the supplier’s own procedure forbids."
      },
      {
        "id": "m-08",
        "text": "One person could open patient records with no independent check, and misuse could go unseen."
      },
      {
        "id": "m-09",
        "text": "Actions on patient records could not be traced to a named person if a complaint were made."
      },
      {
        "id": "m-10",
        "text": "The supplier could use health data for its own ends, outside the trust’s instructions."
      },
      {
        "id": "m-11",
        "text": "The trust’s letters could remain with another company after the contract has ended."
      },
      {
        "id": "m-12",
        "text": "One fault could stop all SMS reminders, and patients could miss their appointments."
      },
      {
        "id": "m-13",
        "text": "Anyone who picks up a patient’s phone could learn about their condition from a message."
      },
      {
        "id": "m-14",
        "text": "A patient could read a serious result alone, before any clinician has spoken to them."
      },
      {
        "id": "m-15",
        "text": "The trust’s own DCB0160 safety case would rest on a control that is not in use."
      },
      {
        "id": "m-16",
        "text": "The trust could be unable to assess a breach, report it to the ICO or warn its patients."
      },
      {
        "id": "m-17",
        "text": "An outage could last longer than clinics can manage on paper, and appointments could be lost."
      },
      {
        "id": "m-18",
        "text": "Patients without a smartphone could be left out of the service and miss their hospital letters."
      },
      {
        "id": "m-19",
        "text": "Clinic staff could have to enter each booking twice, which takes time and leads to mistakes."
      },
      {
        "id": "m-20",
        "text": "The laboratory could match a result to the wrong patient and a clinician could act on it."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Merrowby arranges penetration tests from time to time, and gives us a summary on request."
    },
    {
      "id": "k-02",
      "text": "Merrowby lodges a bank guarantee for £1.4 million before signature, to cover its net liabilities."
    },
    {
      "id": "k-03",
      "text": "Merrowby tells us within five working days of any change to the Talvern licence, and gives us an exit plan before go-live that works without Talvern’s files."
    },
    {
      "id": "k-04",
      "text": "No Ellerwick booking is used to train any model without our written instruction, and Merrowby shows us its training sources before our data is loaded."
    },
    {
      "id": "k-05",
      "text": "Results stay closed to patients until a clinician releases them, tested on the current build with our own safety officer before results are switched on."
    },
    {
      "id": "k-06",
      "text": "Text messages to patients are rewritten to remove all clinical detail, and our governance team signs off each one before launch."
    },
    {
      "id": "k-07",
      "text": "The second text message route avoids Skelder Exchange, proven by switching off the first route in a test before go-live."
    },
    {
      "id": "k-08",
      "text": "Undelivered texts are listed for each clinic by 15:00 on the same day, shown to us in a test before go-live."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-05",
    "email": {
      "subject": "Radek Ostrivny is away from Thursday",
      "body": [
        "A diary note. Radek Ostrivny at Merrowby starts two weeks’ leave on Thursday. It has been booked since the summer, and he will not be taking calls.",
        "He can still be booked until the end of Wednesday. If you had not planned to see him, nothing changes and you need not reply."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
