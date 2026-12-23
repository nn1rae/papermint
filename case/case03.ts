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
              "text": "Saoirse Kellanby of Merrowby Health described two versions of an attendance score. The first knew only published tables. The second has had two years of clinics to learn from, and it is much better at January."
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
