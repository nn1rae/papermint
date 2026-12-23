import type { CaseDefinition } from '../src/engine/types';

export const CASE_03: CaseDefinition = {
  "id": "merrowby-lanternpost-2026",
  "title": "Merrowby Lanternpost Patient Messaging and Results",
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
            "text": "Digital Risk Group, Friday 4 December 2026, 17:00. Approve, approve with conditions, or reject."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p07",
          "contextLabel": "Brief · Why now",
          "text": "Our present reminder contract ends on Friday 29 January 2027 and will not be renewed. About one outpatient in eleven does not turn up, and we still post most of our letters. Devika Pellingford is sponsoring this one and will ask you about it in the lift."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Brief · What we hold",
          "text": "Merrowby answered our questionnaire on 20 November and sent a bundle with it. I have not checked the answers against anything. The questionnaire does not cover support access or clinical safety, because they sent their access procedure and hazard log and I did not want the same answer twice."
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
            "text": "None. No incident in the period involved personal data."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · INC-01 notes",
            "text": "If one occurred, the customer would be told within 24 hours of our becoming aware."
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
              "text": "3.4 The on-call phone receives approval requests outside 08:00 to 18:00."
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
          "text": "v3.1 (July 2026): Clause 3.4 added after the rota moved to one person on call. Typing errors fixed."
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
          "text": "Note 2: The reporting store is refreshed overnight. It feeds customer dashboards and the attendance predictor."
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
              "text": "CS-T-041, build 5.8, 11 September 2025, pass"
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
      "date": "31 Oct 2025",
      "author": "Haldreth Security Ltd",
      "issuerName": "Haldreth Security Ltd (Sheffield, UK)",
      "standardTitle": "Summary of External Penetration Test",
      "certificateNumberPin": {
        "pinId": "d08-p01",
        "contextLabel": "Test letter · Reference",
        "text": "HS-25-1187"
      },
      "registeredEntityPin": {
        "pinId": "d08-p02",
        "contextLabel": "Test letter · Client",
        "text": "Merrowby Health Ltd, Tannery Court, Leeds"
      },
      "scopeStatementPin": {
        "pinId": "d08-p03",
        "contextLabel": "Test letter · Scope",
        "text": "Lanternpost build 5.8: clinic web portal, patient web pages and public API. Tested against the OWASP Top 10 with test accounts supplied by the client."
      },
      "coveredLocationsPin": {
        "pinId": "d08-p04",
        "contextLabel": "Test letter · Targets",
        "text": "Hosted service at Slough. Remote testing only."
      },
      "validityDatesPin": {
        "pinId": "d08-p05",
        "contextLabel": "Test letter · Dates",
        "text": "Testing 6 to 17 October 2025. Report issued 31 October 2025."
      },
      "accreditationNotePin": {
        "pinId": "d08-p06",
        "contextLabel": "Test letter · Result",
        "text": "Critical 0, high 0, medium 3, low 5. The three medium findings were retested on 28 October 2025 and are closed."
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
              "text": "She said letters “went a bit strange” for an afternoon in October and were put right the same day. She was not sure what it was."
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
              "text": "Results: timed release added. The result opens a set number of hours after the laboratory authorises it"
            },
            {
              "pinId": "d11-p17",
              "contextLabel": "Ledger · LC-215, setting for a new customer",
              "text": "Timed, 0 hours"
            },
            {
              "pinId": "d11-p18",
              "contextLabel": "Ledger · LC-215, safety reference",
              "text": "–"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Ledger · LC-215, notes",
              "text": "Can be changed for each customer on request"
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
          "detail": "Ticket LP-88164. Approver j.birtwhist. Wait 8 s. 4 records opened. Closed 20:26."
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
          "detail": "Ticket LP-88233. Approver j.birtwhist. Wait 11 s. 37 records opened. Closed 23:02."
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
          "detail": "Ticket LP-88301. Approver j.birtwhist. Wait 6 s. 3 records opened. Closed 20:40."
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
              "text": "Status page is green again. What would you like me to tell the trust? I am in until six."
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
              "text": "Status page went out as “display issue affecting letters, now resolved” and I closed the ticket with the same words. Do the two counts go to hbr from me or from you?"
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
              "text": "I will take the counts once Marcus has done the write-up. It is on the tracker under service faults, number 61."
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
              "text": "Monthly call with hbr done. They asked about the letters on the 6th. I gave them the status page wording and the time it was fixed. Then Christmas opening hours, and they want the Polish menus switched on."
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
              "text": "Yearly licence fee to Talvern Messaging Corp., Delaware, USA. The licence renews each 1 July. Either side may end it on 90 days’ notice."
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
              "text": "Archive storage"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Statement · wxv store, quantity",
              "text": "418,260 PDFs"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Statement · wxv store, unit price",
              "text": "£0.0005"
            },
            {
              "pinId": "d17-p26",
              "contextLabel": "Statement · wxv store, amount",
              "text": "£209.13"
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
        "text": "Live index, reporting store and standby copy, Fellbridge Slough and Cardiff. Backups expired on 27 April 2026."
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
              "text": "1.0 (2024): published national attendance tables and a synthetic set of 200,000 bookings. 2.3 (July 2026): rebuilt from scratch."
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
              "text": "1,914,220 bookings dated 1 July 2024 to 30 June 2026, from wh.appt_outcomes."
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
              "text": "27 July 2026, on wh-01, Slough. Nothing left the reporting store."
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
          "sourceIp": "10.30.8.6",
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
          "subject": "Your next test",
          "headerPin": {
            "pinId": "d22-p01",
            "contextLabel": "Renewals mail · Haldreth header",
            "text": "From: Ilse Garthmoor (Haldreth Security Ltd). To: Philippa Cranswold. 19 October 2026, 10:05. Subject: Your next test"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Renewals mail · Haldreth on dates",
              "text": "It is a year since we were last in, so I have pencilled you for 11 to 22 January 2027. I can hold those dates until the end of November."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Renewals mail · Haldreth on scope",
              "text": "Please confirm what you would like covered. I have quoted for the web portal, the API and the two phone apps. The apps would be new to us, so allow three extra days."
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
              "text": "Can you raise the order for Haldreth in January? No rush on the one for the exhibition stand."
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
              "text": "Jolyon: ticket LP-86950 is closed. hbr has had the display wording. Marcus still owes Philippa the write-up with the counts."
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
              "text": "Marcus: customers love the new score. Saoirse wants to refresh it every quarter from the reporting store. Agreed. Marcus to think about how we describe it on the website."
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Minutes · Safety time",
              "text": "Nkechi has asked for time with the product team on the changes made between May and September. Marcus to find a date in the new year."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d23-p10",
          "contextLabel": "Minutes · Action on write-up",
          "text": "Marcus: write-up for LP-86950. No date set."
        },
        {
          "pinId": "d23-p11",
          "contextLabel": "Minutes · Action on party",
          "text": "Tamsin: book the Christmas meal, 17 December."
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
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Idris Vellacott",
      "role": "Finance Director",
      "organisation": "Merrowby Health Ltd",
      "location": "Leeds",
      "tileAccent": "amber",
      "portraitVariant": 3,
      "slotCost": 1,
      "bio": "Chartered accountant. Joined three years ago from a parcel company. Likes a question that has a number in it.",
      "openingLine": "Come in. I have the accounts here and a pot of tea. Which page?",
      "defaultPinReaction": "Not one of mine, I am afraid. If it has a pound sign on it I can help.",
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
            "d16-p07"
          ],
          "reaction": "Yes, that is the queue and the templates. It came with the first version, before my time. Ninety days, both ways. Curtis Wendelholt at Talvern signs the renewal and I send the money. Marcus would like to write our own one day.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Vellacott · Shown the licence line"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d15-p15",
            "d15-p14",
            "d15-p16",
            "d15-p12"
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
      "tileAccent": "mint",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Still works one day a week as a doctor in acute medicine. Three months into the job and working through what she was left.",
      "openingLine": "Hello. I have an hour before clinic. Ask me about the hazard log, that is the part I own.",
      "defaultPinReaction": "I do not think I can add anything on that one. My side is the hazard log and the safety case.",
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "What did you do before you approved issue 4 of the safety case?",
          "response": "I had ten days. I reran the tests for the hazards marked as changed on the list Product gave me. The rest I took across from issue 3 with their test records. HZ-14 was not on the list, so that one came across as it was.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Arkwell · Issue 4"
        },
        {
          "id": "p02-q02",
          "prompt": "How does a patient at a typical customer get to see a new result?",
          "response": "I have not watched one go through from end to end at a live site, which I am not proud of. On calls the trusts say it is quick and that fewer patients ring the ward. I have asked Marcus for a session on it.",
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
          "reaction": "May I keep a copy of that? I have not seen this row. Nobody brought it to a workshop. So that is why the trusts say it is quick. I will need to reopen HZ-14.",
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
          "reaction": "That is Piers’s wording and his test from September 2025. The script opens a result, checks the patient cannot see it, presses Release, and checks again. It is a good script for how the product was then.",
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
      "tileAccent": "coral",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Employee number six. Customers have his mobile number and use it. Has not taken two weeks off together since 2023.",
      "openingLine": "Sorry, sorry, one second. Right. The phone is face down. Fire away.",
      "defaultPinReaction": "Not my patch, that. Leeds would know.",
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "How does it work when a ticket needs a patient record late at night?",
          "response": "So, there is one person on call, and that is mostly me, because Anouk has the children and the others are newer. The ward rings, or it comes in on the desk, and we raise the role against the ticket like we would in the day. The request goes to the on-call phone. It is quick, honestly it is quicker than the daytime, and then we get the ward sorted and close it off.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Birtwhist · Out of hours"
        },
        {
          "id": "p03-q02",
          "prompt": "What was the trouble with letters in October?",
          "response": "That was the inbox list for one trust, one afternoon. Anouk spotted it and had it back by quarter past three, she was brilliant. I spoke to the trust on the monthly call. There is a write-up to come from Marcus with the numbers in it.",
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
            "d12-p11"
          ],
          "reaction": "Yes, both of those accounts are me. The Saturday was a trust with a batch of clinic letters stuck. I had to look through the batch to find the bad one. Clause 3.4 sends it to the on-call phone, and I am the on-call phone.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Birtwhist · Shown his requests"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d12-p05",
            "d12-p06"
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
            "d13-p11"
          ],
          "reaction": "One row out, so yes, people had the next person’s letter. I did ask about the numbers, on the Wednesday. Philippa looks after the incident returns, so it went to her, and then it was with Marcus. I have not sent them, no.",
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 5,
      "slotCost": 2,
      "bio": "Physicist by training. Built the attendance predictor twice and is proud of the second one.",
      "openingLine": "Hi! Is this about the predictor? People usually only want to know if it is AI. It is mostly counting.",
      "defaultPinReaction": "I would be guessing. I live in the reporting store and do not get out much.",
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "Why did the attendance score improve so much this summer?",
          "response": "Oh, loads of things. The first one was a bit of a toy, it thought every clinic was the same clinic. This one has a proper run of history behind it, winters and school holidays and all that, so it knows a Monday in January is not a Monday in June. I also fixed a rounding thing that had been annoying me for a year.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Kellanby · Better score"
        },
        {
          "id": "p04-q02",
          "prompt": "Who agreed what the predictor could be trained on?",
          "response": "Marcus asked for a better one and I wrote up what I used on the model card, that is what the card is for. There are no names or NHS numbers in it. I do not really deal with the trusts, so how it gets described to them is a question for Product.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Kellanby · Permission"
        },
        {
          "id": "p04-q03",
          "prompt": "Does any of the predictor’s work happen outside your own hosting?",
          "response": "No. It trains and runs on wh-01 in Slough. I have a laptop and a coffee machine and neither of them has any patients on it.",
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
            "d20-p02"
          ],
          "reaction": "That is the view, yes. It fills from the live index every night for the dashboards, so it was sitting there. Eleven site codes, one for each trust we run. If Ellerwick joins it would make twelve.",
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
      "tileAccent": "white",
      "portraitVariant": 1,
      "slotCost": 2,
      "bio": "Ran a mobile network’s night desk for nine years. Keeps the carrier contacts on a laminated card.",
      "openingLine": "Good morning. I have the September timeline printed, if that is what you came for.",
      "defaultPinReaction": "I have not worked on that. I do texts, app messages and paper.",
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
          "response": "The print file goes after 14 days. If the customer took the archive, the PDFs stay until we send a closing form for that code. I send the form when Assurance asks me to. I have not had one to send this year.",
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
            "d14-p08"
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
            "d18-p02"
          ],
          "reaction": "WXV is Wexcombe Vale. That line has been on every statement this year and I pass them because the total looks right. I can ask Lowenna in their accounts, but I think it is simply still there.",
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
      "tileAccent": "coral",
      "portraitVariant": 6,
      "slotCost": 1,
      "bio": "Has answered some two hundred supplier questionnaires. Carries the Ellerwick bid and the incident tracker.",
      "openingLine": "Lovely to put a face to the name. Everything should be in the pack, but do ask.",
      "defaultPinReaction": "I would want to check that with the owner before I said anything on the record.",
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
          "response": "Autumn 2025. The letter has the dates and the scope. They have offered January for the next one and I have asked them to price the phone apps as well.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Cranswold · Last test"
        },
        {
          "id": "p06-q03",
          "prompt": "How do you decide which incidents go in a customer questionnaire?",
          "response": "I go by the tracker. If it is logged as information governance, it goes in. If it is a service fault, it goes in the service report. There was nothing in the first list.",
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
            "d13-p05"
          ],
          "reaction": "I was waiting for the write-up. I did not want to send a trust numbers that might change. It is still waiting, I think.",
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
          "reaction": "Engineering sent me the job reports for Slough and Cardiff and I signed on those. For anything on paper I would have to ask Radek.",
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
      "tileAccent": "white",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Sponsor of the project. Runs outpatients, theatres and the winter plan, in whichever order is on fire.",
      "openingLine": "Walk with me, I am due in theatres. How is it looking?",
      "defaultPinReaction": "Tell me what it means for the 18th of January. The detail I will leave with you.",
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "How firm are the two go-live dates?",
          "response": "January is firm, because the old reminders stop on the 29th. Results in April is my date, not anyone else’s. If you told me results had to wait until something was put right, I could live with that.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Pellingford · The dates"
        },
        {
          "id": "p07-q02",
          "prompt": "What happens if we do not sign?",
          "response": "We ask the present supplier for an extension at a silly price, or reception phones people. I had a quote for three more months at 31,000. Not nice, not the end of the world.",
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
            "d11-p19"
          ],
          "reaction": "So who presses the button? I was told a consultant does. Put that in the contract, please, in words I can read out to the cancer team.",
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
      "text": "Merrowby works with its two text message carriers to improve resilience over the life of the contract."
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
      "text": "The system refuses any request for patient records that one person has both raised and approved, shown to us before go-live, with a report each month."
    },
    {
      "id": "k-08",
      "text": "The trust affected in October gets the full facts before we sign, and Merrowby must report any suspected data breach to us within 24 hours."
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
