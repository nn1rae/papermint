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
