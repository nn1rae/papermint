import type { CaseDefinition } from '../src/engine/types';

export const CASE_02: CaseDefinition = {
  "id": "keldmoor-weirpulse-2026",
  "title": "One Hundred and Forty-Two Boxes",
  "clientOrganisation": "Fenmere Water plc",
  "clientSector": "UK water utility and critical national infrastructure",
  "supplierName": "Keldmoor Telemetry Ltd",
  "proposedService": "WeirPulse v3.6 collects meter readings via KM-G42 field units, tracks leaks and helps us dispatch support during outages.",
  "dataHeldSummary": "Meter readings and addresses for 641,200 East Anglian households, including medical needs for 98,400 on Priority Services, plus live pump and reservoir readings",
  "contractValueSummary": "£610,000 a year for five years (£3.05m)",
  "decisionDeadlineSummary": "Friday 13 November 2026, 17:00 GMT (5 working days · 15 slots)",
  "briefLeadText": "When a main goes, we need to know which streets will lose their water and who on those streets is on home dialysis. Keldmoor’s proposal starts with 142 boxes on our sites. Water Operations wants them in by January. There’s £310,000 riding on the leakage target, and the Committee sits on Friday.",
  "managerName": "Briony Pendergast",
  "managerRole": "Head of Cyber Resilience & Third-Party Assurance",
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
      "name": "Fenmere Water HQ",
      "kindLabel": "CLIENT · NORWICH",
      "city": "Norwich, UK",
      "summary": "Whiffler House cyber resilience desk, OT architecture team, and AMP8 water operations hub.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Keldmoor Corporate HQ",
      "kindLabel": "SUPPLIER HQ · SHEFFIELD",
      "city": "Sheffield, UK",
      "summary": "Kelham Wharf House executive, legal, commercial bids, InfoSec, and cloud SRE offices (38 FTE).",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-03",
      "name": "Fossgate Works Lab",
      "kindLabel": "FIRMWARE & OT · YORK",
      "city": "York, UK",
      "summary": "KM-G42 embedded firmware engineering, hardware burn-in bench, and cellular APN bastion (19 FTE).",
      "tileAccent": "amber"
    },
    {
      "id": "place-04",
      "name": "Lydgate Sovereign Cloud",
      "kindLabel": "HOSTING · SLOUGH & NEWPORT",
      "city": "Slough / Newport, UK",
      "summary": "Primary uk-slh-1 Slough production tenant and uk-npt-2 Newport South Wales standby DR vault.",
      "tileAccent": "coral"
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
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Keldmoor Telemetry Ltd — proposed installation",
      "subtitle": "For the Risk Committee · Metering, leakage and Priority Services",
      "categoryLabel": "INTERNAL BRIEF",
      "date": "9 Nov 2026",
      "author": "Briony Pendergast",
      "fromRole": "Head of Cyber Resilience & Third-Party Assurance, Fenmere Water plc",
      "toRole": "Senior Third-Party Risk Analyst (Norwich Risk Desk)",
      "metadataRows": [
        {
          "label": "Client Entity",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Brief · Client Entity",
            "text": "Fenmere Water plc (02418903), statutory water and sewerage undertaker. Whiffler House, Norwich NR3 9ZZ."
          }
        },
        {
          "label": "Regulatory Regime",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Brief · Regulatory Regime",
            "text": "Operator of essential services under the NIS Regulations 2018. Drinking Water Inspectorate, Defra and NCSC Cyber Assessment Framework. Ofwat leakage targets (AMP8). Information Commissioner’s Office (ICO) for UK GDPR and Data Protection Act 2018."
          }
        },
        {
          "label": "Assessed Supplier",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Brief · Supplier",
            "text": "Keldmoor Telemetry Ltd (19418295), Kelham Wharf House, Sheffield S3 9ZZ. 57 staff across Sheffield and York."
          }
        },
        {
          "label": "Proposed Service & Scope",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Brief · Service Scope",
            "text": "142 ruggedised KM-G42 concentrators collect meter readings by radio (LoRaWAN) and relay them over the mobile network. Sites include pumping stations, booster sites and treated-water reservoirs. WeirPulse v3.6 tracks leaks in the cloud and coordinates Priority Services dispatch during outages."
          }
        },
        {
          "label": "Personal & Operational Data",
          "valuePin": {
            "pinId": "d01-p05",
            "contextLabel": "Brief · Data in Scope",
            "text": "641,200 East Anglian households. Property reference (UPRN), address and consumption, plus live reservoir pressure and pump readings. For 98,400 households on the Priority Services Register (PSR), medical needs include home dialysis, oxygen and help with mobility (UK GDPR Article 9)."
          }
        },
        {
          "label": "Contract & Decision Deadline",
          "valuePin": {
            "pinId": "d01-p06",
            "contextLabel": "Brief · Value & Deadline",
            "text": "£610,000 a year under the five-year AMP8 framework (£3.05m). Risk Committee decision due by 17:00 GMT on Friday 13 November 2026."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p07",
          "contextLabel": "Brief · Commercial Pressure",
          "text": "Water Operations wants a signature on Friday to start fitting units in Norfolk and Suffolk next month. Missing Ofwat’s January 2027 leakage milestone carries a £310,000 penalty under AMP8. In October the Board set the money aside and minuted that it would sooner pay than be hurried. Malcolm Bickerdyke was at that meeting and does not always mention it."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Brief · Assurance Objective",
          "text": "The chief executive has signed the questionnaire. The pack includes Keldmoor’s ISO 27001 certificate, details of the Slough and Newport hosting sites and a quarterly summary showing no overdue high or critical items. The proposal covers our entire Priority Services Register."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Brief · Working Method",
          "text": "The papers on your desk cost no time. You have fifteen slots over five working days for interviews and further files. There’s more on offer than you can fit in. Give the Committee your recommendation and the independent evidence for it."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Brief · Pilot Context",
          "text": "Rowan Kettlewell went to Bungay on Thursday. I’ve put his site notes in with the tender papers. He was pleased with the readings and the cabinet. I’d like a second pair of eyes on the visit."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Keldmoor Telemetry — supplier questionnaire",
      "subtitle": "Fenmere Water · Tier 1 suppliers · WeirPulse v3.6 and KM-G42",
      "categoryLabel": "VENDOR SAQ",
      "date": "2 Nov 2026",
      "author": "Verity Fothergill & Samira Benkaddour",
      "respondentOrg": "Keldmoor Telemetry Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Executive Attestation",
        "text": "I attest that the responses below accurately and completely describe Keldmoor Telemetry Ltd’s corporate governance, WeirPulse v3.6 SaaS platform, and KM-G42 field gateway estate as of 02 November 2026. Signed: Alistair Pargeter, Chief Executive Officer, Keldmoor Telemetry Ltd."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "GOV-02",
          "domain": "Corporate Ownership & Control",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · GOV-02 Question",
            "text": "List any parent, shareholder controlling over 25% of votes, foreign state affiliation or investor veto over UK critical infrastructure contracts or data governance."
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · GOV-02 Response",
            "text": "None. Keldmoor is wholly UK-owned and founder-controlled. Alistair Pargeter holds 74% of ordinary shares. No foreign parent, state-linked entity or external investor has voting control or a veto over governance, CISO appointments or UK utility contracts."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · GOV-02 Notes",
            "text": "Minority institutional growth investors hold non-controlling preference equity with standard financial reporting rights only."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "GOV-04",
          "domain": "Independent Assurance & ISO 27001",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · GOV-04 Question",
            "text": "Confirm whether your ISO/IEC 27001 certification covers all UK offices, cloud operations, and hardware/firmware engineering facilities supporting the proposed service."
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · GOV-04 Response",
            "text": "Yes. The entire WeirPulse v3.6 SaaS platform, KM-G42 gateway engineering lifecycle, and all Keldmoor UK operating sites are independently certified to ISO/IEC 27001:2022 under UKAS-accredited certificate LCA-27001-88412."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · GOV-04 Notes",
            "text": "Certificate issued by Linton Conformity Assessment Ltd, valid through March 2027. Surveillance audit completed cleanly in Q1 2026."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "DPR-01",
          "domain": "Data Residency & Sub-Processors",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · DPR-01 Question",
            "text": "Will all records, including Article 9 health flags on the Priority Services Register, stay in the UK? Have you listed all sub-processors and signed Article 28 agreements?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · DPR-01 Response",
            "text": "Yes. We store and process all customer, metering and Priority Services data in the UK. Both our sub-processors, Lydgate Cloud Infrastructure Ltd and FarrowRelay Communications Ltd, are UK companies with signed Article 28 agreements. There are no restricted international transfers."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · DPR-01 Notes",
            "text": "See REG-07. All analytics and leakage forecasts run in our Slough tenant."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "DEV-03",
          "domain": "Firmware Provenance & Code Signing",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · DEV-03 Question",
            "text": "How do you build KM-G42 firmware, check third-party components and authenticate each image before over-the-air (OTA) deployment?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · DEV-03 Response",
            "text": "We compile every image in-house in the UK, supply a complete CycloneDX software bill of materials (SBOM) and sign with our offline hardware security module key (KM-FW-ROOT-2025). Gateways verify signatures before installation and reject unsigned files."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · DEV-03 Notes",
            "text": "Governed by Secure Firmware Development Standard KM-SEC-014 v2.3."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "IAM-01",
          "domain": "Web Portal & Admin Authentication",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · IAM-01 Question",
            "text": "How is administrative and customer access to the WeirPulse web portal and cloud console authenticated?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · IAM-01 Response",
            "text": "All administrators and tenant operators use Entra ID single sign-on with phishing-resistant FIDO2/WebAuthn hardware keys. Access is role-based. A password alone cannot grant access."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · IAM-01 Notes",
            "text": "Annual CREST grey-box test by Loxley Security Testing Ltd, 2–6 November 2026."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "IAM-05",
          "domain": "OT Field Gateway Access & Isolation",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · IAM-05 Question",
            "text": "How is administrative shell access to deployed KM-G42 field gateways controlled, rotated, and network-segmented across pumping stations?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · IAM-05 Response",
            "text": "Each KM-G42 has unique credentials. Short-lived SSH certificates require multi-factor authentication through corporate single sign-on. Leavers lose access immediately. The private mobile network (APN) uses a hub and spoke layout and blocks direct traffic between gateways."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · IAM-05 Notes",
            "text": "No shared static root credentials exist across deployed utility hardware."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "NET-02",
          "domain": "Encryption in Transit & At Rest",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · NET-02 Question",
            "text": "Confirm encryption standards applied to web APIs, telemetry ingestion, and customer databases."
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · NET-02 Response",
            "text": "All external HTTPS and MQTT telemetry channels enforce TLS 1.3 with mutual certificate authentication (mTLS); legacy TLS 1.0/1.1/1.2 fallback is disabled at the ingress edge. Production databases in Slough use AES-256-GCM encryption at rest."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · NET-02 Notes",
            "text": "Verified continuously via automated TLS edge policy checks and CREST testing."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "BCP-02",
          "domain": "Disaster Recovery & Regional Failover",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · BCP-02 Question",
            "text": "Give your recovery time and data loss limits, describe the second UK region and state how often you test a live switch."
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · BCP-02 Response",
            "text": "We guarantee recovery within two hours and at most 15 minutes’ data loss. Lydgate Newport (uk-npt-2) stands by for Lydgate Slough (uk-slh-1) with independent key management. We test live failover every six months."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · BCP-02 Notes",
            "text": "Immutable object-lock backups replicate asynchronously to Newport every 15 minutes."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "LOG-04",
          "domain": "Security Logging & Continuous Monitoring",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · LOG-04 Question",
            "text": "How long do you retain central security logs? Do both cloud services and KM-G42 units send events to the central monitoring system (SIEM)?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · LOG-04 Response",
            "text": "All WeirPulse cloud services and deployed KM-G42 field concentrators stream tamper-evident authentication and operational security logs to our central SIEM with 365-day immutable retention, aligned with NCSC CAF Objective C."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · LOG-04 Notes",
            "text": "Cold log archives are retained in Lydgate S3 object-lock storage for forensic review."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "VUL-02",
          "domain": "Vulnerability Management & Patching SLAs",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · VUL-02 Question",
            "text": "State remediation SLAs for Critical/High vulnerabilities across internet-facing infrastructure and confirm whether any overdue Critical/High findings are currently open."
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · VUL-02 Response",
            "text": "Critical vulnerabilities (CVSS >= 9.0) are remediated within 7 days and High vulnerabilities within 14 days across all internet-facing services. Zero Critical or High vulnerabilities older than 14 days are currently open."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · VUL-02 Notes",
            "text": "Supported by Q3 2026 Executive Vulnerability & Patching Summary (REG-09)."
          }
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-03",
      "code": "CERT-03",
      "title": "ISO/IEC 27001:2022 Certificate of Registration",
      "subtitle": "Independent Information Security Management System Certification",
      "categoryLabel": "CERTIFICATE",
      "date": "12 Mar 2024",
      "author": "Linton Conformity Assessment Ltd",
      "issuerName": "Linton Conformity Assessment Ltd (Coventry, UK)",
      "standardTitle": "ISO/IEC 27001:2022 — Information Security Management System",
      "certificateNumberPin": {
        "pinId": "d03-p01",
        "contextLabel": "ISO Cert · Certificate Number",
        "text": "Certificate No: LCA-27001-88412 (Statement of Applicability Rev 4.1, dated 04 Feb 2026)"
      },
      "registeredEntityPin": {
        "pinId": "d03-p02",
        "contextLabel": "ISO Cert · Registered Entity",
        "text": "Keldmoor Telemetry Ltd (Company Registration No. 19418295)"
      },
      "scopeStatementPin": {
        "pinId": "d03-p03",
        "contextLabel": "ISO Cert · Certified Scope",
        "text": "Commercial SaaS application hosting oversight, customer portal administration, UK corporate IT functions supporting the WeirPulse web service, and KM-G42 firmware development and field-gateway provisioning."
      },
      "coveredLocationsPin": {
        "pinId": "d03-p04",
        "contextLabel": "ISO Cert · Covered Locations",
        "text": "Certified Site(s): Kelham Wharf House, Sheffield, S3 9ZZ, and Fossgate Works, York, YO1 9ZZ, United Kingdom. (Certification applies to the management system. It is not an assurance of any individual product.)"
      },
      "validityDatesPin": {
        "pinId": "d03-p05",
        "contextLabel": "ISO Cert · Validity Dates",
        "text": "Initial Certification: 12 March 2024 · Current Issue: 18 March 2026 · Expiry Date: 11 March 2027 (subject to annual surveillance)."
      },
      "accreditationNotePin": {
        "pinId": "d03-p06",
        "contextLabel": "ISO Cert · Accreditation",
        "text": "UKAS Accredited Certification Body No. 0491. Verification portal: verify.linton-conformity.example/LCA-27001-88412."
      },
      "signatory": "Clive Thwaites, Lead Certification Auditor — Linton Conformity Assessment Ltd"
    },
    {
      "kind": "policy",
      "id": "doc-04",
      "code": "POL-04",
      "title": "Secure Firmware Development, Cryptographic Signing & Logging Standard",
      "subtitle": "Controlled Engineering Governance Document KM-SEC-014",
      "categoryLabel": "SECURITY POLICY",
      "date": "19 Feb 2026",
      "author": "Samira Benkaddour",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "contextLabel": "Policy KM-SEC-014 · Version",
          "text": "Version 2.3 — Approved 19 February 2026"
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "contextLabel": "Policy KM-SEC-014 · Owner",
          "text": "Samira Benkaddour, Head of Information Security & Assurance (Sheffield)"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "contextLabel": "Policy KM-SEC-014 · Review Cycle",
          "text": "Annual review (next scheduled: February 2027)"
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "contextLabel": "Policy KM-SEC-014 · Classification",
          "text": "EXTERNAL ASSURANCE SHAREABLE · CONTROLLED"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Firmware Build Provenance & Component Transparency",
          "clauses": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Policy KM-SEC-014 · Clause 1.1",
              "text": "1.1 All production firmware binaries distributed to KM-G42 field concentrators shall be compiled within Keldmoor’s controlled UK build environment from peer-reviewed source repositories."
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Policy KM-SEC-014 · Clause 1.2",
              "text": "1.2 Every release artefact shall include a machine-readable CycloneDX Software Bill of Materials (SBOM) archived alongside the release manifest prior to customer rollout."
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Policy KM-SEC-014 · Clause 1.3",
              "text": "1.3 Production firmware images must be signed using Keldmoor’s offline Hardware Security Module key (KM-FW-ROOT-2025). The OTA client daemon (km-g42-agent) shall invoke `sigverify --strict` and abort installation on any missing or invalid signature."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Central Security Logging & Forensic Retention",
          "clauses": [
            {
              "pinId": "d04-p08",
              "contextLabel": "Policy KM-SEC-014 · Clause 2.1",
              "text": "2.1 All production cloud tiers and field KM-G42 gateways shall forward authentication, privilege escalation, firmware update, and egress transfer events to Keldmoor’s central SIEM."
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Policy KM-SEC-014 · Clause 2.2",
              "text": "2.2 Central SIEM logs shall remain searchable online for a minimum of 30 days and be archived automatically to immutable Lydgate S3 object-lock storage for 365 days to support UK NIS incident investigation."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Routine Document Hygiene & Training",
          "clauses": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Policy KM-SEC-014 · Clause 3.1",
              "text": "3.1 All permanent Sheffield and York engineering personnel complete annual secure-coding and OWASP embedded-device awareness modules within 30 days of onboarding."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-p11",
          "contextLabel": "Policy KM-SEC-014 · Rev 2.1",
          "text": "v2.1 (Mar 2025): Updated UK NIS CAF terminology and aligned encryption standards to TLS 1.3."
        },
        {
          "pinId": "d04-p12",
          "contextLabel": "Policy KM-SEC-014 · Rev 2.3",
          "text": "v2.3 (Feb 2026): Inserted temporary transition note permitting an interim CI/CD HSM signing waiver for legacy hardware builds pending York enclave HSM commissioning (target Q2 2026)."
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-05",
      "code": "ORG-05",
      "title": "Keldmoor Telemetry — organisation chart",
      "subtitle": "Executive Reporting Lines, Engineering Sites & Headcount (57 FTE)",
      "categoryLabel": "ORG CHART",
      "date": "1 Oct 2026",
      "author": "People Operations & Corporate Secretariat (Sheffield)",
      "entityHeaderPin": {
        "pinId": "d05-p01",
        "contextLabel": "Org Chart · Entity Summary",
        "text": "Keldmoor Telemetry Ltd (Co. No. 19418295) — 57 Permanent FTE across two UK sites: Kelham Wharf House, Sheffield (38 FTE) and Fossgate Works, York (19 FTE)."
      },
      "nodes": [
        {
          "id": "org-ceo",
          "pinId": "d05-p02",
          "contextLabel": "Org Chart · CEO",
          "roleTitle": "Chief Executive Officer & Founder",
          "holderName": "Alistair Pargeter",
          "department": "Executive & Finance · Sheffield HQ (2 FTE)",
          "meta": "74% Ordinary Shares · Primary Bid Signatory",
          "tier": 0
        },
        {
          "id": "org-legal",
          "pinId": "d05-p03",
          "contextLabel": "Org Chart · General Counsel",
          "roleTitle": "Company Secretary & General Counsel",
          "holderName": "Morag Finlayson",
          "department": "Legal & Privacy · Sheffield HQ (3 FTE)",
          "meta": "DPA, Companies House & Board Secretariat",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-comm",
          "pinId": "d05-p04",
          "contextLabel": "Org Chart · VP Commercial",
          "roleTitle": "VP of Commercial & Public Sector Bids",
          "holderName": "Verity Fothergill",
          "department": "Commercial & Bids · Sheffield HQ (11 FTE)",
          "meta": "UK Water & Utility Frameworks",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-sec",
          "pinId": "d05-p05",
          "contextLabel": "Org Chart · Head of InfoSec",
          "roleTitle": "Head of Information Security & Assurance",
          "holderName": "Samira Benkaddour",
          "department": "Security & Compliance · Sheffield HQ (4 FTE)",
          "meta": "Joined Sep 2025 · ISO 27001 ISMS Manager",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-sre",
          "pinId": "d05-p06",
          "contextLabel": "Org Chart · Cloud SRE Lead",
          "roleTitle": "Cloud Platform & SRE Lead",
          "holderName": "Piotr Stasiakiewicz",
          "department": "Cloud SaaS & Data Ops · Sheffield HQ (18 FTE)",
          "meta": "WeirPulse Slough/Newport & ETL Pipelines",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-fw",
          "pinId": "d05-p07",
          "contextLabel": "Org Chart · York Firmware Lab",
          "roleTitle": "Principal Firmware & Embedded Systems Engineer",
          "holderName": "Fergus MacQuillan",
          "department": "Embedded Firmware & OT Lab · Fossgate Works, York (19 FTE)",
          "meta": "KM-G42 Hardware Integration, OTA Builds & Field Commissioning",
          "parentId": "org-sre",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d05-p08",
          "contextLabel": "Org Chart · Board Observer Note",
          "text": "Note 1: Non-Executive Board Observer (Series B Investor Representative): Siew-Heng Low (Kalmor Industrial Holdings Pte. Ltd., Singapore). Attends quarterly Risk & Strategy Committee meetings."
        },
        {
          "pinId": "d05-p09",
          "contextLabel": "Org Chart · York Facility Note",
          "text": "Note 2: Fossgate Works (York, YO1 9ZZ) houses the KM-G42 hardware bench, cellular APN bastion (ot-jump-yk01), firmware staging server (fw-stage-yk01), and all 19 embedded/OT engineers."
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-06",
      "code": "ARCH-06",
      "title": "WeirPulse v3.6 and KM-G42 data flows",
      "subtitle": "Cloud regions, field network and external connections",
      "categoryLabel": "NETWORK DIAGRAM",
      "date": "22 Oct 2026",
      "author": "Piotr Stasiakiewicz",
      "revisionPin": {
        "pinId": "d06-p01",
        "contextLabel": "Diagram · Revision Block",
        "text": "Schematic Ref: WP-ARCH-3.6-PROD · Rev 4.2 (22 Oct 2026) · Maintained by Cloud Platform Team (Sheffield)."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 560,
      "zones": [
        {
          "id": "z-ot",
          "pinId": "d06-p02",
          "contextLabel": "Diagram · Zone Field OT",
          "label": "FIELD OT & OPS ACCESS",
          "sublabel": "Cellular APN 172.24.0.0/16 · Client SSO",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 310
        },
        {
          "id": "z-up",
          "pinId": "d06-p03",
          "contextLabel": "Diagram · Zone External Build Upstream",
          "label": "EXTERNAL BUILD UPSTREAM",
          "sublabel": "Third-party binary drop",
          "x": 16,
          "y": 354,
          "width": 222,
          "height": 186
        },
        {
          "id": "z-slh",
          "pinId": "d06-p04",
          "contextLabel": "Diagram · Zone Lydgate Slough",
          "label": "LYDGATE CLOUD · SLOUGH (uk-slh-1)",
          "sublabel": "Primary Tenant · 10.42.0.0/16",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 348
        },
        {
          "id": "z-york",
          "pinId": "d06-p05",
          "contextLabel": "Diagram · Zone York Enclave",
          "label": "YORK ENCLAVE · FOSSGATE WORKS",
          "sublabel": "OT Jump & Firmware Stage · YO1 9ZZ",
          "x": 362,
          "y": 386,
          "width": 240,
          "height": 154
        },
        {
          "id": "z-npt",
          "pinId": "d06-p06",
          "contextLabel": "Diagram · Zone Lydgate Newport",
          "label": "LYDGATE STANDBY · NEWPORT (uk-npt-2)",
          "sublabel": "DR Region · 10.48.0.0/16",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 196
        },
        {
          "id": "z-ext",
          "pinId": "d06-p07",
          "contextLabel": "Diagram · Zone External Egress",
          "label": "EXTERNAL EGRESS ENDPOINTS",
          "sublabel": "Notification & Analytics Partners",
          "x": 728,
          "y": 236,
          "width": 236,
          "height": 304
        }
      ],
      "nodes": [
        {
          "id": "n-fleet",
          "pinId": "d06-p08",
          "contextLabel": "Diagram · KM-G42 Field Fleet",
          "label": "KM-G42 Field Fleet (142)",
          "sublabel": "172.24.0.0/16 · apn-km-ot01",
          "nodeType": "client",
          "x": 30,
          "y": 78,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-admin",
          "pinId": "d06-p09",
          "contextLabel": "Diagram · Fenmere Ops Portal",
          "label": "Fenmere Ops & Admin",
          "sublabel": "FIDO2 WebAuthn SSO · HTTPS",
          "nodeType": "client",
          "x": 30,
          "y": 214,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-drevor",
          "pinId": "d06-p10",
          "contextLabel": "Diagram · Drevor Binary Drop",
          "label": "drops.drevor-micro.example",
          "sublabel": "198.51.100.44 · .bin firmware",
          "nodeType": "external",
          "x": 30,
          "y": 416,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-kms",
          "pinId": "d06-p12",
          "contextLabel": "Diagram · Slough KMS HSM",
          "label": "Slough KMS HSM (Primary)",
          "sublabel": "kms.uk-slh-1.lydgate-cloud.example",
          "nodeType": "compute",
          "x": 376,
          "y": 74,
          "width": 212,
          "height": 74
        },
        {
          "id": "n-api",
          "pinId": "d06-p11",
          "contextLabel": "Diagram · Ingress & MQTT Broker",
          "label": "api.weirpulse & mqtt-ingest-01",
          "sublabel": "192.0.2.24 · .28 (MoorMQ)",
          "nodeType": "edge",
          "x": 376,
          "y": 164,
          "width": 212,
          "height": 78
        },
        {
          "id": "n-db",
          "pinId": "d06-p13",
          "contextLabel": "Diagram · Core DB & ETL",
          "label": "wp-core-db-01 & wp-etl-01",
          "sublabel": "10.42.18.10 / .20 · PSR & Meters",
          "nodeType": "data",
          "x": 376,
          "y": 260,
          "width": 212,
          "height": 84
        },
        {
          "id": "n-york",
          "pinId": "d06-p14",
          "contextLabel": "Diagram · York Staging & Jump",
          "label": "fw-stage-yk01 & ot-jump-yk01",
          "sublabel": "172.24.0.14 / .10 · ot-key-profile",
          "nodeType": "ops",
          "x": 376,
          "y": 440,
          "width": 212,
          "height": 80
        },
        {
          "id": "n-dr",
          "pinId": "d06-p15",
          "contextLabel": "Diagram · Newport Standby",
          "label": "wp-dr-standby (Newport)",
          "sublabel": "10.48.4.10 · encrypted vault",
          "nodeType": "data",
          "x": 742,
          "y": 82,
          "width": 208,
          "height": 86
        },
        {
          "id": "n-sms",
          "pinId": "d06-p16",
          "contextLabel": "Diagram · FarrowRelay SMS",
          "label": "api.farrowrelay.example",
          "sublabel": "203.0.113.18 · Edinburgh SMS",
          "nodeType": "external",
          "x": 742,
          "y": 294,
          "width": 208,
          "height": 78
        },
        {
          "id": "n-veldor",
          "pinId": "d06-p17",
          "contextLabel": "Diagram · Veldor Analytics SFTP",
          "label": "ingest.veldor-analytics.example",
          "sublabel": "203.0.113.71 · Nightly ML Sync",
          "nodeType": "external",
          "x": 742,
          "y": 400,
          "width": 208,
          "height": 78
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d06-p18",
          "contextLabel": "Diagram · Flow Telemetry Ingest",
          "fromNodeId": "n-fleet",
          "toNodeId": "n-api",
          "label": "Telemetry Ingest",
          "protocol": "mTLS 1.3 · 8883"
        },
        {
          "id": "e-02",
          "pinId": "d06-p19",
          "contextLabel": "Diagram · Flow Portal HTTPS",
          "fromNodeId": "n-admin",
          "toNodeId": "n-db",
          "label": "Portal & Admin",
          "protocol": "HTTPS · FIDO2"
        },
        {
          "id": "e-03",
          "pinId": "d06-p20",
          "contextLabel": "Diagram · Flow Drevor Firmware Pull",
          "fromNodeId": "n-drevor",
          "toNodeId": "n-york",
          "label": "Firmware Pull",
          "protocol": "HTTPS · .bin"
        },
        {
          "id": "e-04",
          "pinId": "d06-p21",
          "contextLabel": "Diagram · Flow DR Snapshot Sync",
          "fromNodeId": "n-db",
          "toNodeId": "n-dr",
          "label": "DB Snapshot Sync",
          "protocol": "AES-256-GCM"
        },
        {
          "id": "e-05",
          "pinId": "d06-p22",
          "contextLabel": "Diagram · Flow DR Keys",
          "fromNodeId": "n-kms",
          "toNodeId": "n-dr",
          "label": "Key Replica",
          "protocol": "Continuous copy"
        },
        {
          "id": "e-06",
          "pinId": "d06-p23",
          "contextLabel": "Diagram · Flow Outage SMS",
          "fromNodeId": "n-db",
          "toNodeId": "n-sms",
          "label": "Outage Alerts",
          "protocol": "TLS 1.3 · REST"
        },
        {
          "id": "e-07",
          "pinId": "d06-p24",
          "contextLabel": "Diagram · Flow Nightly ML SFTP",
          "fromNodeId": "n-db",
          "toNodeId": "n-veldor",
          "label": "Nightly ML Sync",
          "protocol": "SFTP · TCP 22"
        }
      ],
      "notes": [
        {
          "pinId": "d06-p25",
          "contextLabel": "Diagram · Note 1 (DR KMS)",
          "text": "Architecture Note 1: Standby database snapshots in Newport (uk-npt-2) are encrypted with keys held in Newport’s own KMS HSM. The Slough KMS keeps it up to date and is not needed for a restore (internal item INFRA-418, closed February 2026)."
        },
        {
          "pinId": "d06-p26",
          "contextLabel": "Diagram · Note 2 (Staging & CMDB)",
          "text": "Architecture Note 2: Non-production staging host wp-uat-02 (10.42.30.14) runs in a segregated Slough VPC using synthetic load fixtures. Legacy relay scada-relay-old01 (10.42.99.12) was removed from diagram Rev 3.9."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-07",
      "code": "REG-07",
      "title": "Authorised sub-processors",
      "subtitle": "UK GDPR Article 28 · Schedule to the draft Fenmere agreement",
      "categoryLabel": "SUB-PROCESSORS",
      "date": "30 Sep 2026",
      "author": "Verity Fothergill (Commercial Bids)",
      "headerNotePin": {
        "pinId": "d07-p01",
        "contextLabel": "Sub-Processor Register · Attestation",
        "text": "Complete schedule of all authorised sub-processors and fourth-party infrastructure/data vendors processing Fenmere Water personal data or supporting WeirPulse v3.6 & KM-G42 delivery as of 30 September 2026. No unlisted sub-processors are engaged."
      },
      "columns": [
        "Sub-Processor Legal Entity",
        "Service Function",
        "Processing Location(s)",
        "UK GDPR / Transfer Mechanism",
        "Assurance Status"
      ],
      "rows": [
        {
          "rowId": "sp-01",
          "cells": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Sub-Processor · Lydgate Entity",
              "text": "Lydgate Cloud Infrastructure Ltd (lydgate-cloud.example)"
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Sub-Processor · Lydgate Service",
              "text": "Primary IaaS hosting, managed PostgreSQL, KMS HSM, and object-lock backup vault"
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Sub-Processor · Lydgate Location",
              "text": "Slough (uk-slh-1) & Newport, South Wales (uk-npt-2) — UK Only"
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "Sub-Processor · Lydgate Legal",
              "text": "Executed UK GDPR Art. 28 DPA (Nov 2024); zero non-UK transfers"
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Sub-Processor · Lydgate Assurance",
              "text": "ISO/IEC 27001:2022 & Cyber Essentials Plus verified"
            }
          ]
        },
        {
          "rowId": "sp-02",
          "cells": [
            {
              "pinId": "d07-p07",
              "contextLabel": "Sub-Processor · FarrowRelay Entity",
              "text": "FarrowRelay Communications Ltd (farrowrelay.example)"
            },
            {
              "pinId": "d07-p08",
              "contextLabel": "Sub-Processor · FarrowRelay Service",
              "text": "Outbound SMS & automated voice outage / boil-water household alerts"
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "Sub-Processor · FarrowRelay Location",
              "text": "Edinburgh, Scotland — UK Only"
            },
            {
              "pinId": "d07-p10",
              "contextLabel": "Sub-Processor · FarrowRelay Legal",
              "text": "Executed UK GDPR Art. 28 DPA (14 Jan 2025); minimal phone/token payload; 72h auto-purge"
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "Sub-Processor · FarrowRelay Assurance",
              "text": "ISO/IEC 27001:2022 verified annually"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-08",
      "code": "POL-08",
      "title": "Service recovery and field access policy",
      "subtitle": "KM-BCP-009 · WeirPulse and KM-G42",
      "categoryLabel": "BC/DR & OT POLICY",
      "date": "4 Apr 2026",
      "author": "Samira Benkaddour",
      "docControl": {
        "versionPin": {
          "pinId": "d08-p01",
          "contextLabel": "Policy KM-BCP-009 · Version",
          "text": "Version 3.1 — Effective 04 April 2026"
        },
        "ownerPin": {
          "pinId": "d08-p02",
          "contextLabel": "Policy KM-BCP-009 · Owner",
          "text": "Samira Benkaddour, Head of Information Security & Assurance"
        },
        "reviewCyclePin": {
          "pinId": "d08-p03",
          "contextLabel": "Policy KM-BCP-009 · Review Cycle",
          "text": "Semi-annual DR validation; annual policy approval"
        },
        "classificationPin": {
          "pinId": "d08-p04",
          "contextLabel": "Policy KM-BCP-009 · Classification",
          "text": "EXTERNAL ASSURANCE SHAREABLE"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Service Recovery Objectives & Regional Independence",
          "clauses": [
            {
              "pinId": "d08-p05",
              "contextLabel": "Policy KM-BCP-009 · Clause 1.1",
              "text": "1.1 WeirPulse production workloads hosted in Lydgate Slough (uk-slh-1) maintain a binding 2-hour Recovery Time Objective (RTO) and 15-minute Recovery Point Objective (RPO) via failover to Lydgate Newport (uk-npt-2)."
            },
            {
              "pinId": "d08-p06",
              "contextLabel": "Policy KM-BCP-009 · Clause 1.2",
              "text": "1.2 Newport standby recovery infrastructure shall operate independently of Slough control-plane and cryptographic key services so a full primary-region outage does not impede restoration."
            },
            {
              "pinId": "d08-p07",
              "contextLabel": "Policy KM-BCP-009 · Clause 1.3",
              "text": "1.3 Live end-to-end failover exercises from Slough to Newport shall be executed every six months with documented timings and executive sign-off."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Field OT Concentrator Access Control & Segmentation",
          "clauses": [
            {
              "pinId": "d08-p08",
              "contextLabel": "Policy KM-BCP-009 · Clause 2.1",
              "text": "2.1 Administrative SSH sessions to KM-G42 field concentrators require individual engineer identities backed by MFA-issued ephemeral certificates. Shared or static root keys across multiple customer sites are strictly prohibited."
            },
            {
              "pinId": "d08-p09",
              "contextLabel": "Policy KM-BCP-009 · Clause 2.2",
              "text": "2.2 Private cellular APN routing (172.24.0.0/16) shall disable peer-to-peer client routing so an individual pumping-station gateway cannot initiate network connections to any sibling site."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d08-p10",
          "contextLabel": "Policy KM-BCP-009 · Rev 3.0",
          "text": "v3.0 (Oct 2025): Aligned RTO/RPO commitments to UK water utility AMP8 tender schedules."
        },
        {
          "pinId": "d08-p11",
          "contextLabel": "Policy KM-BCP-009 · Rev 3.1",
          "text": "v3.1 (Apr 2026): Recovery steps updated after the live DR exercise of 19 March 2026, including the new Newport key store."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-09",
      "code": "REG-09",
      "title": "Q3 2026 vulnerability and patching summary",
      "subtitle": "WeirPulse · Customer report",
      "categoryLabel": "VULNERABILITY SUMMARY",
      "date": "2 Nov 2026",
      "author": "Verity Fothergill (prepared from Security Ops summary)",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Exec Vuln Summary · Scope Footnote",
        "text": "1 August to 31 October 2026 · WeirPulse web and API containers (wp-web-app, wp-api-core). The separate infrastructure ledger covers telemetry brokers and older asset records. Loxley Security Testing Ltd will assess the web service and API on 2–6 November (annual CREST grey-box test)."
      },
      "columns": [
        "Severity Band",
        "SLA Target",
        "Open Within SLA",
        "Open Overdue (>SLA)",
        "Remediation Notes"
      ],
      "rows": [
        {
          "rowId": "vs-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Exec Vuln · Critical Row",
              "text": "Critical (CVSS 9.0–10.0)"
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Exec Vuln · Critical SLA",
              "text": "7 calendar days"
            },
            {
              "pinId": "d09-p04",
              "contextLabel": "Exec Vuln · Critical Open",
              "text": "0"
            },
            {
              "pinId": "d09-p05",
              "contextLabel": "Exec Vuln · Critical Overdue",
              "text": "0"
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Exec Vuln · Critical Notes",
              "text": "All container base images rebuilt weekly via automated CI."
            }
          ]
        },
        {
          "rowId": "vs-02",
          "cells": [
            {
              "pinId": "d09-p07",
              "contextLabel": "Exec Vuln · High Row",
              "text": "High (CVSS 7.0–8.9)"
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "Exec Vuln · High SLA",
              "text": "14 calendar days"
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Exec Vuln · High Open",
              "text": "1"
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Exec Vuln · High Overdue",
              "text": "0"
            },
            {
              "pinId": "d09-p11",
              "contextLabel": "Exec Vuln · High Notes",
              "text": "Single OpenSSL minor patch scheduled for 08 Nov 2026 maintenance window."
            }
          ]
        },
        {
          "rowId": "vs-03",
          "cells": [
            {
              "pinId": "d09-p12",
              "contextLabel": "Exec Vuln · Medium Row",
              "text": "Medium (CVSS 4.0–6.9)"
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Exec Vuln · Medium SLA",
              "text": "30 calendar days"
            },
            {
              "pinId": "d09-p14",
              "contextLabel": "Exec Vuln · Medium Open",
              "text": "4"
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "Exec Vuln · Medium Overdue",
              "text": "0"
            },
            {
              "pinId": "d09-p16",
              "contextLabel": "Exec Vuln · Medium Notes",
              "text": "Routine front-end npm dependency updates queued in Sprint 44."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-10",
      "code": "NOTE-10",
      "title": "Bungay pumping station · Pilot visit",
      "subtitle": "Field notes and Norwich acceptance tests",
      "categoryLabel": "SITE VISIT NOTES",
      "date": "5 Nov 2026",
      "author": "Rowan Kettlewell",
      "meetingLocation": "Bungay Pumping Station (Suffolk) & Norwich UAT Desk",
      "attendeesPin": {
        "pinId": "d10-p01",
        "contextLabel": "Pilot Notes · Attendees",
        "text": "Rowan Kettlewell (Fenmere Principal OT Architect), Fergus MacQuillan (Keldmoor Principal Firmware Engineer, York), Malcolm Bickerdyke (Fenmere Water Operations — morning walkthrough only)."
      },
      "agendaItems": [
        {
          "heading": "1. Cabinet and readings",
          "entries": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Pilot Notes · Hardware Quality",
              "text": "Solid IP66 cabinet. The KM-G42 sits on a DIN rail. Over 72 hours the flow and reservoir pressure readings from 172.24.12.14 stayed within 0.2% of our own SCADA instruments. Malcolm asked to see the pressure drop on the graph again."
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Pilot Notes · mTLS Verification",
              "text": "Captured the mobile traffic to mqtt-ingest-01 (192.0.2.28:8883). TLS 1.3, certificates at both ends. No Modbus or MQTT in clear text."
            }
          ]
        },
        {
          "heading": "2. Antenna warning",
          "entries": [
            {
              "pinId": "d10-p04",
              "contextLabel": "Pilot Notes · Fast Root SSH",
              "text": "Antenna gain warning on 172.24.12.14. From his laptop Fergus had a root SSH prompt via ot-jump-yk01 in about four seconds. I saw no YubiKey or code. Asked how long the certificate lasted. His words were “the fleet key is already loaded in our York laptop profile”. Check against IAM-05."
            },
            {
              "pinId": "d10-p05",
              "contextLabel": "Pilot Notes · Firmware Versioning",
              "text": "Build on the unit was km-g42-fw-3.6.4.bin. Over tea Fergus said the baseband and Linux image came straight from the supplier. Malcolm wanted to know when the rest could go in."
            }
          ]
        },
        {
          "heading": "3. Back in Norwich",
          "entries": [
            {
              "pinId": "d10-p06",
              "contextLabel": "Pilot Notes · UAT Load File",
              "text": "On the Norwich test desk I watched wp-uat-02 (10.42.30.14) load uat_fenmere_load_50k.parquet. Column headings included uprn, postcode and psr_code. Ask Sheffield to confirm where the household rows came from."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d10-p07",
          "contextLabel": "Pilot Notes · Action 1",
          "text": "Risk desk to request the central and gateway access logs and York’s field guide before the Committee on 13 November."
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "Pilot Notes · Action 2",
          "text": "Site team to get a price for cable gland sealing kits for the other 141 units if the contract goes ahead."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-11",
      "code": "LOG-11",
      "title": "WeirPulse security event log",
      "subtitle": "Gateway access and outbound traffic · Two weeks requested",
      "categoryLabel": "SIEM TELEMETRY LOG",
      "date": "9 Nov 2026",
      "author": "Piotr Stasiakiewicz (Cloud Platform Export)",
      "systemName": "Keldmoor Central SIEM (siem-slh-01.keldmoor-telemetry.example)",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "SIEM Log · Query Metadata",
        "text": "EXPORT WINDOW: 2026-10-26 00:00 UTC to 2026-11-08 23:59 UTC (window set by requester; online index 30 days; archive 365 days; s3_archive_sink=ENABLED; active_syslog_sources=cloud-slh-01,ot-jump-yk01,km-g42-fleet)."
      },
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "SIEM Log · Row 1 (Web FIDO2 MFA)",
          "timestamp": "2026-11-02 08:41:12Z",
          "actor": "s.benkaddour@keldmoor-telemetry.example",
          "sourceIp": "192.0.2.104",
          "action": "SSO_LOGIN_FIDO2",
          "target": "admin.weirpulse.keldmoor-telemetry.example",
          "outcome": "ALLOW",
          "detail": "Entra ID SAML assertion verified; hardware FIDO2 WebAuthn resident key asserted (uv=true); password-only fallback disabled."
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "SIEM Log · Row 2 (Password-Only Block)",
          "timestamp": "2026-11-02 09:14:07Z",
          "actor": "probe-anon",
          "sourceIp": "198.51.100.91",
          "action": "HTTP_POST /api/v3/auth/login",
          "target": "api.weirpulse.keldmoor-telemetry.example",
          "outcome": "BLOCK_WAF",
          "detail": "Automated SQLi payload & credential-stuffing burst (412 req/min) blocked by edge WAF rule OWASP-SQLI-942100; TLS 1.1 downgrade rejected (TLS 1.3 enforced)."
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "SIEM Log · Row 3 (CREST Probe Burst)",
          "timestamp": "2026-11-03 14:22:55Z",
          "actor": "probe-anon",
          "sourceIp": "198.51.100.91",
          "action": "API_FUZZ_IDOR",
          "target": "api.weirpulse.keldmoor-telemetry.example",
          "outcome": "DENY_403",
          "detail": "1,280 sequential tenant-ID enumeration requests rejected with HTTP 403; cross-tenant isolation intact; zero sensitive fields leaked."
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "SIEM Log · Row 4 (UAT Load Pull)",
          "timestamp": "2026-11-04 11:05:19Z",
          "actor": "svc-qa-runner-04",
          "sourceIp": "10.42.30.14",
          "action": "S3_GET_OBJECT",
          "target": "s3://km-uat-fixtures/uat_fenmere_load_50k.parquet",
          "outcome": "ALLOW",
          "detail": "Staging load test ingested 50,000 rows (schema: uprn, postcode, psr_code); tag=SYNTHETIC_SEED_4491; sha256=9f4e2b71c0a3d91e...c81a."
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "SIEM Log · Row 5 (Unsigned OTA Push)",
          "timestamp": "2026-11-05 03:12:44Z",
          "actor": "svc-ota-deploy",
          "sourceIp": "172.24.0.14",
          "action": "OTA_FIRMWARE_PUSH",
          "target": "km-g42-pilot-group (172.24.12.14..19)",
          "outcome": "DEPLOYED",
          "detail": "Fetched km-g42-fw-3.6.4.bin from https://drops.drevor-micro.example (198.51.100.44); sig_check=SKIPPED (env VERIFY_SIG=0)."
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "SIEM Log · Row 6 (Shared Root SSH — Engineer)",
          "timestamp": "2026-11-05 11:18:33Z",
          "actor": "f.macquillan -> root",
          "sourceIp": "172.24.0.10",
          "action": "SSH_PUBLICKEY_AUTH",
          "target": "172.24.12.14 (KM-G42 Bungay)",
          "outcome": "ALLOW",
          "detail": "Accepted publickey root using key km_fleet_master_ed25519 (SHA256:kM9xV3pR7nL2wQ8tJ5zB1cF6dH0yA4mN9sE2uG44Qp); mfa_challenge=NONE; bastion_cert=NONE."
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "SIEM Log · Row 7 (FarrowRelay SMS)",
          "timestamp": "2026-11-05 16:40:02Z",
          "actor": "svc-alert-dispatch",
          "sourceIp": "10.42.18.20",
          "action": "HTTPS_POST /v2/sms/batch",
          "target": "api.farrowrelay.example (203.0.113.18)",
          "outcome": "ALLOW_200",
          "detail": "TLS 1.3 mTLS verified; dispatched 24 pilot test alert tokens (fields: mobile_e164, template_id=BOIL_NOTICE_TEST); zero PSR medical attributes included."
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "SIEM Log · Row 8 (Veldor SFTP PSR Export)",
          "timestamp": "2026-11-06 01:30:08Z",
          "actor": "svc-etl-export",
          "sourceIp": "10.42.18.20",
          "action": "SFTP_PUT",
          "target": "ingest.veldor-analytics.example (203.0.113.71:22)",
          "outcome": "COMPLETED",
          "detail": "Uploaded psr_uk_tenant_households_full_20261106.csv.gz (112.4 MB · 482,500 rows; cols: uprn, full_address, meter_id, nhs_dialysis_flag, oxygen_dependency, mobility_code)."
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "SIEM Log · Row 9 (Disabled Contractor Root SSH)",
          "timestamp": "2026-11-07 21:04:17Z",
          "actor": "ext-p.kett -> root",
          "sourceIp": "172.24.0.10",
          "action": "SSH_PUBLICKEY_AUTH",
          "target": "172.24.12.19 -> 172.24.14.88 (18 KM-G42 hosts)",
          "outcome": "ALLOW",
          "detail": "Account ext-p.kett (idp_state=DISABLED_2026-07-31) authenticated as root via km_fleet_master_ed25519 (SHA256:kM9x...44Qp) across 18 field gateways including direct lateral SSH hop 172.24.12.19 -> 172.24.14.88."
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "SIEM Log · Row 10 (Veldor SFTP Repeat)",
          "timestamp": "2026-11-08 01:30:11Z",
          "actor": "svc-etl-export",
          "sourceIp": "10.42.18.20",
          "action": "SFTP_PUT",
          "target": "ingest.veldor-analytics.example (203.0.113.71:22)",
          "outcome": "COMPLETED",
          "detail": "Nightly scheduled upload psr_uk_tenant_households_full_20261108.csv.gz (112.6 MB · 482,500 rows; cols: uprn, full_address, nhs_dialysis_flag, oxygen_dependency) completed in 39s."
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "SIEM Log · Row 11 (mTLS Telemetry Handshake)",
          "timestamp": "2026-11-08 06:00:01Z",
          "actor": "km-g42-0014",
          "sourceIp": "172.24.12.14",
          "action": "MQTT_CONNECT",
          "target": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28:8883)",
          "outcome": "ALLOW",
          "detail": "Mutual TLS 1.3 cipher TLS_AES_256_GCM_SHA384 established; client device certificate CN=km-g42-0014 validated cleanly."
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-12",
      "code": "FILING-12",
      "title": "Keldmoor Telemetry — ownership and voting rights",
      "subtitle": "Companies House filings (SH01, PSC08) and Singapore registry extract (ACRA)",
      "categoryLabel": "STATUTORY FILING",
      "date": "4 Nov 2026",
      "author": "Fenmere Legal & Corporate Registry Desk",
      "issuerName": "Companies House Public Register (Cardiff) & Singapore ACRA Extract",
      "standardTitle": "Companies Act 2006 (SH01 / PSC08 / CS01) & Overseas Beneficial Ownership Verification",
      "certificateNumberPin": {
        "pinId": "d12-p01",
        "contextLabel": "Companies House · Filing Reference",
        "text": "Filing Barcode: XE94K201 (Filed 21 February 2025 following Series B Recapitalisation completed 18 February 2025)"
      },
      "registeredEntityPin": {
        "pinId": "d12-p02",
        "contextLabel": "Companies House · Company Details",
        "text": "Keldmoor Telemetry Ltd (Company No. 19418295) · Registered Office: Kelham Wharf House, Sheffield, S3 9ZZ."
      },
      "scopeStatementPin": {
        "pinId": "d12-p03",
        "contextLabel": "Companies House · Share Rights & Voting Control",
        "text": "Issued capital. Ordinary shares carry one vote each. Alistair Pargeter holds 740,000 of 1,000,000 (74%). Kalmor Industrial Holdings Pte. Ltd. holds 1,057,613 Class B convertible preference shares with equal voting rights (51.4% of all votes)."
      },
      "coveredLocationsPin": {
        "pinId": "d12-p04",
        "contextLabel": "Companies House · PSC & Reserved-Matter Veto",
        "text": "Kalmor Industrial Holdings Pte. Ltd. (Singapore UEN 202148912K, 18 Marina View, Singapore) holds more than 50% of voting rights, and reserved-matter veto powers under Amended Articles Clause 7.3. A private overseas company cannot be entered as a relevant legal entity, so a PSC statement (PSC08) is filed in its place."
      },
      "validityDatesPin": {
        "pinId": "d12-p05",
        "contextLabel": "Companies House · ACRA Beneficial Ownership Cross-Check",
        "text": "Cross-referenced Singapore ACRA Business Profile (extracted 04 Nov 2026): Kalmor Industrial Holdings Pte. Ltd. is 82% owned by Qiaoteng Utility Group, a non-UK state-affiliated municipal water & energy infrastructure conglomerate."
      },
      "accreditationNotePin": {
        "pinId": "d12-p06",
        "contextLabel": "Companies House · Confirmation Status",
        "text": "Filing confirmed active as of Confirmation Statement CS01 dated 14 March 2026. No subsequent change of PSC recorded."
      },
      "signatory": "Compiled 04 Nov 2026 from Companies House Record XE94K201 (filed by Morag Finlayson) & Singapore ACRA Profile UEN 202148912K"
    },
    {
      "kind": "notes",
      "id": "doc-13",
      "code": "NOTE-13",
      "title": "Slough to Newport recovery tests",
      "subtitle": "Minutes · October 2025 exercise and 2026 results",
      "categoryLabel": "POST-MORTEM MINUTES",
      "date": "22 Sep 2026",
      "author": "Piotr Stasiakiewicz",
      "meetingLocation": "Kelham Wharf House, Sheffield (Room 3B) & Video",
      "attendeesPin": {
        "pinId": "d13-p01",
        "contextLabel": "DR Post-Mortem · Attendees",
        "text": "Piotr Stasiakiewicz (Cloud SRE Lead), Samira Benkaddour (Head of InfoSec), Alistair Pargeter (CEO), Finance Controller (observer)."
      },
      "agendaItems": [
        {
          "heading": "1. Recap of the Failed Regional Failover (14 Oct 2025)",
          "entries": [
            {
              "pinId": "d13-p02",
              "contextLabel": "DR Post-Mortem · 6h 40m Abort",
              "text": "14 October 2025. Stopped the live switch from Slough (uk-slh-1) to Newport (uk-npt-2) after six hours and forty minutes. Service had still not resumed."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "DR Post-Mortem · Root Cause KMS & DNS",
              "text": "Newport needed Slough’s keys to read its snapshots. The telemetry service also had Slough’s DNS records hard-coded. Both items closed in February 2026. Newport now has its own hardware key store (INFRA-418, £34,000) and the DNS records switch automatically."
            }
          ]
        },
        {
          "heading": "2. Status of 2026 Semi-Annual Failover Exercises",
          "entries": [
            {
              "pinId": "d13-p04",
              "contextLabel": "DR Post-Mortem · 2026 Exercises",
              "text": "Both 2026 exercises were live, with Slough’s network routes cut. On 19 March service was back in Newport after 1 hour 52 minutes. On 17 September it took 1 hour 31 minutes, with 9 minutes of data to catch up. Alistair Pargeter signed both reports."
            }
          ]
        },
        {
          "heading": "3. Routine Office & Backup Hygiene",
          "entries": [
            {
              "pinId": "d13-p05",
              "contextLabel": "DR Post-Mortem · Routine Snapshots",
              "text": "Single-region point-in-time recovery inside Slough (same-zone restore) passed within 28 minutes during June testing, and object-lock immutability flags are active on backup buckets."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d13-p06",
          "contextLabel": "DR Post-Mortem · Next Exercise",
          "text": "Action: Book the next live Slough→Newport exercise for the week of 15 March 2027. Order better biscuits than last time."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-14",
      "code": "MAIL-14",
      "title": "KM-G42 firmware release and broker compatibility",
      "subtitle": "York and Brno · August to October 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "14 Oct 2026",
      "author": "Fergus MacQuillan",
      "messages": [
        {
          "messageId": "m14-1",
          "from": "Vojtech Kralik <v.kralik@drevor-micro.example>",
          "to": "Fergus MacQuillan <f.macquillan@keldmoor-telemetry.example>",
          "sentAt": "18 Aug 2026, 14:22 BST",
          "subject": "RE: KM-G42 v3.6.4 · component list and signing",
          "headerPin": {
            "pinId": "d14-p01",
            "contextLabel": "Firmware Mail · Drevor Header",
            "text": "From: Vojtech Kralik (Drevor Microelectronics s.r.o., Brno) to Fergus MacQuillan (York Lab) · 18 Aug 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Firmware Mail · Drevor Refuses SBOM",
              "text": "Hi Fergus, km-g42-fw-3.6.4.bin is up on drops.drevor-micro.example. I checked again with Legal after our call last quarter. They regard the package list as a trade secret. We can’t supply source or a CycloneDX bill of materials for the cellular baseband and embedded Linux board support package."
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Firmware Mail · Unsigned Binaries",
              "text": "The image still ships unsigned. A custom bootloader for Q2 2027 depends on Keldmoor paying the one-off engineering costs. Please keep MoorMQ at 2.4.1 until the modem refresh next year. This build expects its MQTT 3.1.1 handshake and the units will drop offline on MoorMQ 3.x."
            }
          ],
          "signature": "Vojtech Kralik | Firmware Delivery Manager, Drevor Microelectronics s.r.o."
        },
        {
          "messageId": "m14-2",
          "from": "Fergus MacQuillan <f.macquillan@keldmoor-telemetry.example>",
          "to": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "cc": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "14 Oct 2026, 09:47 BST",
          "subject": "FW: KM-G42 v3.6.4 · Bungay pilot",
          "headerPin": {
            "pinId": "d14-p04",
            "contextLabel": "Firmware Mail · Fergus Forward Header",
            "text": "From: Fergus MacQuillan to Piotr Stasiakiewicz (Cc: Samira Benkaddour) · 14 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d14-p05",
              "contextLabel": "Firmware Mail · VERIFY_SIG=0 Admitted",
              "text": "Piotr, for Bungay you’ll need the image in Vojtech’s note. All we write in York is the Python wrapper for the telemetry. We’re still waiting for the signing module (HSM) to be commissioned."
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Firmware Mail · MoorMQ Freeze",
              "text": "Can you keep mqtt-ingest-01 on MoorMQ 2.4.1? Drevor’s modems won’t talk to 3.x. We’re due the new ones in Q2 2027."
            }
          ],
          "signature": "Fergus MacQuillan | Principal Firmware & Embedded Systems Engineer, Fossgate Works, York"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-15",
      "code": "NOTE-15",
      "title": "Keldmoor Telemetry Q3 2026 Board Risk & Strategy Committee Minutes",
      "subtitle": "Confidential Board Minutes — Kelham Wharf House, Sheffield",
      "categoryLabel": "BOARD MINUTES",
      "date": "29 Sep 2026",
      "author": "Morag Finlayson (Company Secretary)",
      "meetingLocation": "Boardroom A, Kelham Wharf House, Sheffield & Singapore Video Link",
      "attendeesPin": {
        "pinId": "d15-p01",
        "contextLabel": "Board Minutes · Attendees",
        "text": "Alistair Pargeter (CEO, Chair), Siew-Heng Low (Managing Director, Kalmor Industrial Holdings Pte. Ltd. — attending via video under Series B Reserved-Matter rights), Verity Fothergill (VP Commercial), Morag Finlayson (Company Secretary), Finance Director."
      },
      "agendaItems": [
        {
          "heading": "1. Commercial Pipeline & Sheffield Premises",
          "entries": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Board Minutes · Routine Premises",
              "text": "Commercial reported strong positioning for the Fenmere Water AMP8 framework (£3.05m over 5 years). Approved £11,400 exhibition stand budget for the UK Water Utilities Summit and routine 3-year lease extension for Kelham Wharf House floors 2–3."
            }
          ]
        },
        {
          "heading": "2. Series B Reserved-Matter Governance (Clause 7.3)",
          "entries": [
            {
              "pinId": "d15-p03",
              "contextLabel": "Board Minutes · Clause 7.3 Export",
              "text": "Mr Low invoked clause 7.3 on behalf of Kalmor Industrial Holdings (51.4% of votes through Class B). For each UK Tier 1 water contract above £500,000 a year, the company must lodge quarterly returns on Kalmor’s Singapore portal. The parent group requires network topology plans, telemetry schemas and pumping site asset lists for technical benchmarking."
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Board Minutes · Kalmor’s Position",
              "text": "Mr Low confirmed that Kalmor will not waive or narrow Clause 7.3 for any customer. He said that this was put to the Company Secretary in writing on 22 September 2026, that it is final, and that he does not wish to be asked again. Kalmor also keeps its veto over any permanent CISO appointment and any UK ring-fencing of the business."
            }
          ]
        },
        {
          "heading": "3. Certificate and Cloud Costs",
          "entries": [
            {
              "pinId": "d15-p05",
              "contextLabel": "Board Minutes · York Certificate",
              "text": "The Board noted that Fossgate Works, York joined the ISO/IEC 27001 certificate in March 2026, at a cost of £68,000. A request for a brass plaque in the York reception (£240) was declined."
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Board Minutes · SIEM Archive",
              "text": "Finance asked again whether SIEM archival could be switched off, to save £25,200 a year. Management declined. The archive stays at 365 days, as customers have been told."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d15-p07",
          "contextLabel": "Board Minutes · Action",
          "text": "Action (Company Secretary): Prepare quarterly Fenmere utility topology submission pack for Kalmor Singapore portal within 30 days of contract signature."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-16",
      "code": "NOTE-16",
      "title": "Data protection impact assessment · Draft",
      "subtitle": "Sub-processor review · Internal circulation only",
      "categoryLabel": "LEGAL MEMO (DRAFT)",
      "date": "3 Nov 2026",
      "author": "Morag Finlayson",
      "meetingLocation": "Legal & Privacy Desk, Kelham Wharf House, Sheffield",
      "attendeesPin": {
        "pinId": "d16-p01",
        "contextLabel": "DPIA Draft · Author & Status",
        "text": "Prepared by Morag Finlayson (Company Secretary & General Counsel) · Status: INCOMPLETE DRAFT v0.6 · Review requested by Samira Benkaddour."
      },
      "agendaItems": [
        {
          "heading": "1. UK sub-processors",
          "entries": [
            {
              "pinId": "d16-p02",
              "contextLabel": "DPIA Draft · FarrowRelay Compliant",
              "text": "FarrowRelay Communications Ltd, Edinburgh. Article 28 agreement signed 14 January 2025. ISO 27001 verified. UK processing only. Mobile number and generic outage template ID deleted after 72 hours. No medical flags sent to FarrowRelay."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "DPIA Draft · Lydgate Compliant",
              "text": "Lydgate Cloud Infrastructure Ltd, Slough and Newport. Article 28 agreement signed. Hosting confined to the UK."
            }
          ]
        },
        {
          "heading": "2. Pending Vendor Privacy Review — Veldor Analytics Pvt Ltd",
          "entries": [
            {
              "pinId": "d16-p04",
              "contextLabel": "DPIA Draft · Veldor Onboarded by Product",
              "text": "Product engaged Veldor Analytics Pvt Ltd (Bengaluru, India) in March 2026 under a standard commercial Master Services Agreement to tune WeirPulse leakage-priority and outage-vulnerability models using nightly production extracts."
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "DPIA Draft · Missing Art 28 & IDTA",
              "text": "No UK adequacy regulation covers India. At 3 November we have no signed Article 28 data processing agreement or UK International Data Transfer Agreement (IDTA) for Veldor. The transfer risk assessment is outstanding. The nightly job is still running in production."
            }
          ]
        },
        {
          "heading": "3. Open Legal Housekeeping",
          "entries": [
            {
              "pinId": "d16-p06",
              "contextLabel": "DPIA Draft · ICO Fee Routine",
              "text": "Routine check: Keldmoor’s ICO Data Protection Fee registration was renewed on schedule in August 2026. [TODO: finish Retention Schedule Appendix C before Q1 2027.]"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-p07",
          "contextLabel": "DPIA Draft · Legal Action",
          "text": "Legal and Cloud to stop the Bengaluru feed now or complete the IDTA, risk assessment and client disclosure before loading Fenmere records. Raised twice with Commercial. No reply to date."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-17",
      "code": "MAIL-17",
      "title": "Newport key store and log retention",
      "subtitle": "Cloud operations and Finance · April to October 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "21 Oct 2026",
      "author": "Piotr Stasiakiewicz",
      "messages": [
        {
          "messageId": "m17-1",
          "from": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "to": "Alistair Pargeter <a.pargeter@keldmoor-telemetry.example>",
          "cc": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "2 Apr 2026, 16:08 BST",
          "subject": "SIEM S3 cold archive & OT gateway logging",
          "headerPin": {
            "pinId": "d17-p01",
            "contextLabel": "Cloud Mail · Archive Header",
            "text": "From: Piotr Stasiakiewicz to Alistair Pargeter (Cc: Samira Benkaddour) · 2 Apr 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Cloud Mail · Finance Request",
              "text": "Finance asked me yesterday (1 April) to switch off the Lydgate S3 Glacier cold-log archive, to trim £2,100/month off our cloud bill. I took it for a joke, given the date. It was not one. I have said no. We tell customers 365 days, so it stays at 365 days."
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Cloud Mail · Gateway Logging",
              "text": "For completeness, KM-G42 field concentrators send their security events to our SIEM every hour. The 4 MB local buffer holds about 18 hours, so a unit can lose its signal overnight and still catch up in the morning."
            }
          ],
          "signature": "Piotr Stasiakiewicz | Cloud Platform & SRE Lead, Sheffield"
        },
        {
          "messageId": "m17-2",
          "from": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "to": "Alistair Pargeter <a.pargeter@keldmoor-telemetry.example>",
          "cc": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "21 Oct 2026, 11:32 BST",
          "subject": "Q4 Infrastructure Risk Update — INFRA-418 Newport KMS",
          "headerPin": {
            "pinId": "d17-p04",
            "contextLabel": "Cloud Mail · KMS Header",
            "text": "From: Piotr Stasiakiewicz to Alistair Pargeter (Cc: Samira Benkaddour) · 21 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p05",
              "contextLabel": "Cloud Mail · INFRA-418",
              "text": "INFRA-418 can come off the risk list. Newport has had its own KMS HSM since February, and September’s live exercise ran on it for a whole morning with Slough cut off: 1 hour 31 minutes. Next one in March."
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Cloud Mail · Routine Patch Note",
              "text": "On a brighter note, TLS 1.3 mTLS edge enforcement and FIDO2 admin SSO are completely solid ahead of Loxley’s CREST pen-test next month."
            }
          ],
          "signature": "Piotr Stasiakiewicz | Cloud Platform & SRE Lead, Sheffield"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-18",
      "code": "RUN-18",
      "title": "York Field Gateway Provisioning & Maintenance Runbook",
      "subtitle": "Internal Operational Procedure KM-OT-OPS-04 (Fossgate Works, York)",
      "categoryLabel": "OT RUNBOOK",
      "date": "11 Sep 2026",
      "author": "Fergus MacQuillan",
      "docControl": {
        "versionPin": {
          "pinId": "d18-p01",
          "contextLabel": "York Runbook · Version",
          "text": "Version 1.9 (Internal Working Draft) — Updated 11 September 2026"
        },
        "ownerPin": {
          "pinId": "d18-p02",
          "contextLabel": "York Runbook · Owner",
          "text": "Fergus MacQuillan, Principal Firmware & Embedded Systems Engineer (York)"
        },
        "reviewCyclePin": {
          "pinId": "d18-p03",
          "contextLabel": "York Runbook · Review",
          "text": "Reviewed every year under ISO 27001 document control (next review: September 2027)"
        },
        "classificationPin": {
          "pinId": "d18-p04",
          "contextLabel": "York Runbook · Classification",
          "text": "INTERNAL ENGINEERING ONLY"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "KM-G42 Factory Imaging & Root SSH Key Handling",
          "clauses": [
            {
              "pinId": "d18-p05",
              "contextLabel": "York Runbook · Static Root Key",
              "text": "1.1 Every KM-G42 unit flashed at Fossgate Works receives the root SSH public key km_fleet_master_ed25519 (fingerprint SHA256:kM9xV3pR7nL2wQ8tJ5zB1cF6dH0yA4mN9sE2uG44Qp) baked into /root/.ssh/authorized_keys inside the base factory image."
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "York Runbook · Unrotated NAS Key",
              "text": "1.2 The corresponding private key is stored without a passphrase on the York engineering NAS (\\\\yk-nas-01\\ot-tools\\keys\\km_fleet_master_ed25519) so field technicians and contractors can load it onto diagnostic laptops. The key has not been rotated since November 2023 because a failed OTA rotation risks bricking remote pumping-station gateways."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Cellular APN Routing & Remote Diagnostics",
          "clauses": [
            {
              "pinId": "d18-p07",
              "contextLabel": "York Runbook · Flat Client-to-Client APN",
              "text": "2.1 The private cellular APN concentrator (172.24.0.0/16, profile apn-km-ot01) leaves `client-to-client` routing enabled so engineers logged into one site gateway can SSH directly across the APN to neighbouring concentrators when ot-jump-yk01 experiences latency."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Legacy Hardware Disposal Log",
          "clauses": [
            {
              "pinId": "d18-p08",
              "contextLabel": "York Runbook · scada-relay-old01 Disposal",
              "text": "3.1 Legacy test relay scada-relay-old01 (10.42.99.12) was powered down, null-routed, cryptographically wiped, and transferred to certified WEEE disposal on 14 February 2025 (Disposal Certificate WEE-2025-0881). Its archived CMDB row remains read-only for five-year fixed-asset depreciation tracking."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-19",
      "code": "MAIL-19",
      "title": "Linton Conformity Assessment — ISO 27001 Surveillance Audit Notice",
      "subtitle": "External Certification Body Correspondence (Mar 2026)",
      "categoryLabel": "EMAIL THREAD",
      "date": "19 Mar 2026",
      "author": "Clive Thwaites",
      "messages": [
        {
          "messageId": "m19-1",
          "from": "Clive Thwaites <c.thwaites@linton-conformity.example>",
          "to": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "cc": "Morag Finlayson <m.finlayson@keldmoor-telemetry.example>",
          "sentAt": "19 Mar 2026, 10:15 GMT",
          "subject": "Certificate LCA-27001-88412 Re-issue & Scope",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Certifier Mail · Header",
            "text": "From: Clive Thwaites (Linton Conformity Assessment Ltd) to Samira Benkaddour (Cc: Morag Finlayson) · 19 Mar 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Certifier Mail · Audit Result",
              "text": "Dear Samira, thank you for hosting a well-organised Year 2 surveillance audit in Sheffield and York. No major non-conformities were raised, and re-issued certificate LCA-27001-88412 is attached."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Certifier Mail · York",
              "text": "Fossgate Works, York (YO1 9ZZ), KM-G42 firmware development and OT field-gateway provisioning are now inside your certified boundary. My usual reminder under Clause 9.6 of our agreement: we looked at how York’s work is documented, owned and reviewed. We did not test a gateway. Please do not offer the certificate to customers as a test of one."
            }
          ],
          "signature": "Clive Thwaites | Lead Certification Auditor, Linton Conformity Assessment Ltd (UKAS 0491)"
        },
        {
          "messageId": "m19-2",
          "from": "Morag Finlayson <m.finlayson@keldmoor-telemetry.example>",
          "to": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "19 Mar 2026, 11:02 GMT",
          "subject": "RE: Certificate LCA-27001-88412 Re-issue & Scope",
          "headerPin": {
            "pinId": "d19-p04",
            "contextLabel": "Certifier Mail · Morag Reply Header",
            "text": "From: Morag Finlayson to Samira Benkaddour · 19 Mar 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Certifier Mail · Bid Wording Note",
              "text": "Noted. I have told Commercial that they may now say “all UK sites”, and that they may not say “tested by Linton”. They took it quite well."
            }
          ],
          "signature": "Morag Finlayson | Company Secretary & General Counsel, Keldmoor Telemetry Ltd"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-20",
      "code": "REG-20",
      "title": "Infrastructure scan and asset ledger",
      "subtitle": "Raw export · Slough cloud and telemetry brokers",
      "categoryLabel": "ASSET & SCAN LEDGER",
      "date": "7 Nov 2026",
      "author": "Security Operations Scanner Export",
      "headerNotePin": {
        "pinId": "d20-p01",
        "contextLabel": "Raw Vuln Ledger · Export Header",
        "text": "Automated scanner & CMDB ledger generated 07 Nov 2026 04:00 UTC across all Slough DMZ brokers, cloud application containers, and archived fixed-asset entries."
      },
      "columns": [
        "Asset Hostname & IP",
        "Component / Service",
        "Advisory & CVSS",
        "First Detected / Age",
        "Lifecycle & Remediation Status"
      ],
      "rows": [
        {
          "rowId": "vl-01",
          "cells": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Raw Vuln · mqtt-ingest-01 Host",
              "text": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28 — Internet-Facing DMZ)"
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Raw Vuln · MoorMQ Component",
              "text": "MoorMQ Broker 2.4.1 (TCP 8883 telemetry ingress)"
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Raw Vuln · Critical RCE",
              "text": "ADV-MMQ-2026-09 · CRITICAL (CVSS 9.6) — Unauthenticated pre-auth packet-parser remote code execution"
            },
            {
              "pinId": "d20-p05",
              "contextLabel": "Raw Vuln · 148 Days Open",
              "text": "Detected 12 Jun 2026 (Age: 148 days)"
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Raw Vuln · Deferred Status",
              "text": "OPEN / DEFERRED — Upgrading to MoorMQ 3.x breaks KM-G42 modem handshakes; target Q2 2027."
            }
          ]
        },
        {
          "rowId": "vl-02",
          "cells": [
            {
              "pinId": "d20-p07",
              "contextLabel": "Raw Vuln · mqtt-ingest-01 High",
              "text": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28 — Internet-Facing DMZ)"
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Raw Vuln · Broker TLS Lib",
              "text": "MoorMQ Broker 2.4.1 / libpacket-parse 1.8"
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Raw Vuln · High DoS",
              "text": "ADV-MMQ-2026-14 · HIGH (CVSS 7.8) — Remote heap exhaustion DoS via malformed QoS-2 frame"
            },
            {
              "pinId": "d20-p10",
              "contextLabel": "Raw Vuln · 94 Days Open",
              "text": "Detected 05 Aug 2026 (Age: 94 days)"
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Raw Vuln · Deferred Status 2",
              "text": "OPEN / DEFERRED — Tracked under MoorMQ 2.4.1 freeze dependency (target Q2 2027)."
            }
          ]
        },
        {
          "rowId": "vl-03",
          "cells": [
            {
              "pinId": "d20-p12",
              "contextLabel": "Raw Vuln · wp-api-core Host",
              "text": "api.weirpulse.keldmoor-telemetry.example (192.0.2.24 — Web/API Tier)"
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Raw Vuln · OpenSSL Minor",
              "text": "openssl-3.0.13-r1 (container image)"
            },
            {
              "pinId": "d20-p14",
              "contextLabel": "Raw Vuln · High Within SLA",
              "text": "ADV-TLS-2026-41 · HIGH (CVSS 7.1) — Non-default ASN.1 verification edge case"
            },
            {
              "pinId": "d20-p15",
              "contextLabel": "Raw Vuln · 6 Days Open",
              "text": "Detected 30 Oct 2026 (8 days open · within 14-day SLA)"
            },
            {
              "pinId": "d20-p16",
              "contextLabel": "Raw Vuln · Patch Scheduled",
              "text": "SCHEDULED — Automated container rebuild queued for 08 Nov 2026 window."
            }
          ]
        },
        {
          "rowId": "vl-04",
          "cells": [
            {
              "pinId": "d20-p17",
              "contextLabel": "Raw Vuln · scada-relay-old01 Host",
              "text": "scada-relay-old01.keldmoor-telemetry.example (10.42.99.12 — Legacy CMDB Record)"
            },
            {
              "pinId": "d20-p18",
              "contextLabel": "Raw Vuln · Archived Kernel/Cert",
              "text": "Debian 10 / Expired 2024 Self-Signed TLS Cert (last scan 09 Feb 2025)"
            },
            {
              "pinId": "d20-p19",
              "contextLabel": "Raw Vuln · Historical Flag",
              "text": "HISTORICAL ARCHIVE — No active network reachability"
            },
            {
              "pinId": "d20-p20",
              "contextLabel": "Raw Vuln · Decommissioned Date",
              "text": "Decommissioned 14 Feb 2025"
            },
            {
              "pinId": "d20-p21",
              "contextLabel": "Raw Vuln · WEEE Certified",
              "text": "DECOMMISSIONED_2025-02-14 · NIC_STATE=NULL_ROUTED · WEEE_DISPOSAL_CERT=WEE-2025-0881 (retained read-only for asset audit)."
            }
          ]
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-21",
      "code": "CERT-21",
      "title": "Loxley Security Testing Ltd — CREST Penetration Test Attestation",
      "subtitle": "Independent Grey-Box Web Application & API Assessment Summary (02–06 Nov 2026)",
      "categoryLabel": "PEN-TEST REPORT",
      "date": "8 Nov 2026",
      "author": "Kirsty Alderson",
      "issuerName": "Loxley Security Testing Ltd (Harrogate, UK — CREST Member)",
      "standardTitle": "CREST-Approved Grey-Box Web & REST API Penetration Test Attestation",
      "certificateNumberPin": {
        "pinId": "d21-p01",
        "contextLabel": "Pen-Test · Engagement Ref",
        "text": "Engagement Ref: LXT-2026-0914 · Testing Window: 02–06 November 2026 (08:00–18:00 GMT daily)."
      },
      "registeredEntityPin": {
        "pinId": "d21-p02",
        "contextLabel": "Pen-Test · Authorised Egress IP",
        "text": "Authorised Testing Source Egress IP: 198.51.100.91 (Loxley Harrogate Lab NAT). All SQLi, API fuzzing, tenant-enumeration, and TLS downgrade probes from 198.51.100.91 during 02–06 Nov 2026 were authorised CREST test traffic."
      },
      "scopeStatementPin": {
        "pinId": "d21-p03",
        "contextLabel": "Pen-Test · Scoped Targets & Exclusions",
        "text": "Tested the WeirPulse portal (admin.weirpulse.keldmoor-telemetry.example) and REST API (api.weirpulse.keldmoor-telemetry.example, 192.0.2.24). Client exclusions were the MQTT broker (mqtt-ingest-01, 192.0.2.28), KM-G42 hardware and firmware, and York engineering systems."
      },
      "coveredLocationsPin": {
        "pinId": "d21-p04",
        "contextLabel": "Pen-Test · Verified Controls",
        "text": "All admin routes required Entra ID and FIDO2/WebAuthn hardware keys. No bypass found. Mutual TLS 1.3 enforced, versions 1.0–1.2 refused. The firewall blocked all SQL injection and cross-tenant object access attempts. Verified AES-256-GCM encryption at rest on PostgreSQL in Slough."
      },
      "validityDatesPin": {
        "pinId": "d21-p05",
        "contextLabel": "Pen-Test · Findings Count",
        "text": "Findings on In-Scope Web/API Tier: 0 Critical, 0 High, 1 Low (missing Permissions-Policy HTTP header), 2 Informational."
      },
      "accreditationNotePin": {
        "pinId": "d21-p06",
        "contextLabel": "Pen-Test · CREST Credentials",
        "text": "Executed by CREST Registered Penetration Testers (CRT) under signed Rules of Engagement dated 23 Oct 2026."
      },
      "signatory": "Kirsty Alderson, Principal Security Consultant — Loxley Security Testing Ltd"
    },
    {
      "kind": "email",
      "id": "doc-22",
      "code": "MAIL-22",
      "title": "Norwich load test · Data sign-off",
      "subtitle": "Norwich and Sheffield · October to November 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "4 Nov 2026",
      "author": "Piotr Stasiakiewicz",
      "messages": [
        {
          "messageId": "m22-1",
          "from": "Eileen Brambleby <e.brambleby@fenmere-water.example>",
          "to": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "sentAt": "29 Oct 2026, 15:14 GMT",
          "subject": "Norwich load test · uat_fenmere_load_50k.parquet",
          "headerPin": {
            "pinId": "d22-p01",
            "contextLabel": "UAT Mail · Eileen Header",
            "text": "From: Eileen Brambleby (Fenmere Water Data QA Lead) to Piotr Stasiakiewicz (Keldmoor) · 29 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p02",
              "contextLabel": "UAT Mail · Synthetic Verification",
              "text": "Hi Piotr, I ran the checks here before uploading uat_fenmere_load_50k.parquet to staging. SHA-256 9f4e2b71c0a3d91e...c81a. All 50,000 rows came from Faker, seed SYNTHETIC_SEED_4491. The postcodes are all NR99. No Fenmere addresses or real Priority Services records."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "UAT Mail · Routine UI Defect",
              "text": "One for after launch. Print the leakage chart on A4 portrait and you lose the end of the key on the right. It’s the PDF that does it."
            }
          ],
          "signature": "Eileen Brambleby | Lead QA & Data Engineering Analyst, Fenmere Water plc (Norwich)"
        },
        {
          "messageId": "m22-2",
          "from": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "to": "Eileen Brambleby <e.brambleby@fenmere-water.example>",
          "sentAt": "4 Nov 2026, 11:28 GMT",
          "subject": "RE: Norwich load test · uat_fenmere_load_50k.parquet",
          "headerPin": {
            "pinId": "d22-p04",
            "contextLabel": "UAT Mail · Piotr Header",
            "text": "From: Piotr Stasiakiewicz to Eileen Brambleby · 4 Nov 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p05",
              "contextLabel": "UAT Mail · Staging Run Confirmed",
              "text": "Thanks Eileen. Same digest here. I’ve just had the figures back from svc-qa-runner-04 on wp-uat-02 (10.42.30.14). All 50,000 rows, peak latency 140 ms. I’ve put the PDF on the list for the front-end team."
            }
          ],
          "signature": "Piotr Stasiakiewicz | Cloud Platform & SRE Lead, Sheffield"
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "REG-23",
      "title": "Public Search: Company register",
      "subtitle": "Results for “Keldmoor”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "9 Nov 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "Company register · Heading",
        "text": "Every result for “Keldmoor”, newest first."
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
              "pinId": "d23-p02",
              "contextLabel": "Company register · Company 1",
              "text": "Keldmoor Telematics Ltd"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Company register · Entry 1",
              "text": "In liquidation since 14 September 2026. Vehicle trackers and dashcams. Statement of affairs lists £412,000 owed to unsecured creditors."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Company register · Office 1",
              "text": "Leeds"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Company register · Filed 1",
              "text": "02 Nov 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "Company register · Company 2",
              "text": "Keldmoor Telemetry Ltd"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Company register · Entry 2",
              "text": "Active. Company No. 19418295. Accounts to 31 December 2025 filed on time. Confirmation statement dated 14 March 2026. Share classes: Ordinary, Class B Preference. No charges registered."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Company register · Office 2",
              "text": "Sheffield"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Company register · Filed 2",
              "text": "21 Aug 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Company register · Company 3",
              "text": "Keldmoor Tea Rooms Ltd"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "Company register · Entry 3",
              "text": "Active. Two cafés and a bakery. Accounts filed 11 days late."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Company register · Office 3",
              "text": "Harrogate"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "Company register · Filed 3",
              "text": "14 May 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Company register · Company 4",
              "text": "Keldmoor Estate LLP"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "Company register · Entry 4",
              "text": "Active. Grouse moor, holiday cottages and forestry. Four members."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "Company register · Office 4",
              "text": "Hexham"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "Company register · Filed 4",
              "text": "03 Feb 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "Company register · Company 5",
              "text": "Keldmoor Instruments Ltd"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "Company register · Entry 5",
              "text": "Dissolved at its own request. Maker of rain gauges and barometers. No debts recorded."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "Company register · Office 5",
              "text": "York"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "Company register · Filed 5",
              "text": "06 Dec 2021"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "NEWS-24",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Keldmoor”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "9 Nov 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Keldmoor”, newest first."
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
              "pinId": "d24-p02",
              "contextLabel": "News and notices · Headline 1",
              "text": "Keldmoor fined after van routes left open online"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "News and notices · Extract 1",
              "text": "Keldmoor Telematics Ltd must pay £90,000 after the movements of 3,100 delivery vans could be read without a password. The Leeds firm called in liquidators last month."
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "News and notices · Source 1",
              "text": "Aire Valley Courier"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "News and notices · Date 1",
              "text": "30 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p06",
              "contextLabel": "News and notices · Headline 2",
              "text": "Keldmoor Telemetry on Fenmere shortlist"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "News and notices · Extract 2",
              "text": "“Sovereign, reliable and engineered in Yorkshire,” says Verity Fothergill of Keldmoor Telemetry. The firm hopes to supply 142 field units."
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "News and notices · Source 2",
              "text": "Water Network Weekly"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "News and notices · Date 2",
              "text": "13 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p10",
              "contextLabel": "News and notices · Headline 3",
              "text": "Yorkshire telemetry firm shortlisted by Fenmere Water"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "News and notices · Extract 3",
              "text": "“Sovereign, reliable and engineered in Yorkshire,” says Verity Fothergill of Keldmoor Telemetry. The firm hopes to supply 142 field units. Issued by Keldmoor Telemetry Ltd."
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "News and notices · Source 3",
              "text": "Northern Business Wire"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "News and notices · Date 3",
              "text": "12 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "News and notices · Headline 4",
              "text": "Speaker notes: ranking burst mains"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "News and notices · Extract 4",
              "text": "Veldor Analytics described its work for Keldmoor Telemetry, a British metering company. A new household file reaches the Bengaluru office each night, and the ranking model is retuned by morning."
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "News and notices · Source 4",
              "text": "Bengaluru Data Forum"
            },
            {
              "pinId": "d24-p17",
              "contextLabel": "News and notices · Date 4",
              "text": "24 Jul 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p18",
              "contextLabel": "News and notices · Headline 5",
              "text": "On the bench: KM-G42 field unit"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "News and notices · Extract 5",
              "text": "The Keldmoor cabinet stayed dry through our hose and tank tests. Flow readings kept within 0.3% of the reference meter for a week. The door hinge is stiff."
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "News and notices · Source 5",
              "text": "Utility Engineer"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "News and notices · Date 5",
              "text": "18 May 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p22",
              "contextLabel": "News and notices · Headline 6",
              "text": "Keldmoor Telemetry closes Series B round"
            },
            {
              "pinId": "d24-p23",
              "contextLabel": "News and notices · Extract 6",
              "text": "Founder Alistair Pargeter says that the money will pay for more engineers in York. The company did not name the investor."
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "News and notices · Source 6",
              "text": "Steel City Ledger"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "News and notices · Date 6",
              "text": "20 Feb 2025"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-25",
      "kind": "register",
      "code": "JOBS-25",
      "title": "Public Search: Job adverts",
      "subtitle": "Results for “Keldmoor”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "9 Nov 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d25-p01",
        "contextLabel": "Job adverts · Heading",
        "text": "Every result for “Keldmoor”, newest first."
      },
      "columns": [
        "Vacancy",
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
              "contextLabel": "Job adverts · Vacancy 1",
              "text": "Embedded integration engineer, Keldmoor Telemetry"
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Job adverts · Extract 1",
              "text": "York. You will take finished firmware images from our overseas board supplier, add our Python telemetry layer and load them on to field units. You do not need experience of building Linux images."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Job adverts · Source 1",
              "text": "York Engineering Jobs"
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "Job adverts · Date 1",
              "text": "26 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d25-p06",
              "contextLabel": "Job adverts · Vacancy 2",
              "text": "Bid writer, Keldmoor Telemetry"
            },
            {
              "pinId": "d25-p07",
              "contextLabel": "Job adverts · Extract 2",
              "text": "Sheffield. Water and local-authority tenders. You will look after our library of standard answers and work to short deadlines."
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "Job adverts · Source 2",
              "text": "Sheffield Vacancies"
            },
            {
              "pinId": "d25-p09",
              "contextLabel": "Job adverts · Date 2",
              "text": "14 Sep 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d25-p10",
              "contextLabel": "Job adverts · Vacancy 3",
              "text": "Complaints adviser, Keldmoor Telematics"
            },
            {
              "pinId": "d25-p11",
              "contextLabel": "Job adverts · Extract 3",
              "text": "Leeds. Temporary, paid weekly. High call volume following a data incident. Immediate start."
            },
            {
              "pinId": "d25-p12",
              "contextLabel": "Job adverts · Source 3",
              "text": "Leeds Vacancies"
            },
            {
              "pinId": "d25-p13",
              "contextLabel": "Job adverts · Date 3",
              "text": "28 Aug 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d25-p14",
              "contextLabel": "Job adverts · Vacancy 4",
              "text": "Cloud support engineer, Keldmoor Telemetry"
            },
            {
              "pinId": "d25-p15",
              "contextLabel": "Job adverts · Extract 4",
              "text": "Sheffield. Shift work on the WeirPulse platform, on call one week in five. You will be given a hardware security key on your first day."
            },
            {
              "pinId": "d25-p16",
              "contextLabel": "Job adverts · Source 4",
              "text": "Sheffield Vacancies"
            },
            {
              "pinId": "d25-p17",
              "contextLabel": "Job adverts · Date 4",
              "text": "11 Aug 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d25-p18",
              "contextLabel": "Job adverts · Vacancy 5",
              "text": "Field technician, Keldmoor Telemetry"
            },
            {
              "pinId": "d25-p19",
              "contextLabel": "Job adverts · Extract 5",
              "text": "York. Fit and service units at pumping stations across northern England. Van, tools and wet-weather clothing supplied."
            },
            {
              "pinId": "d25-p20",
              "contextLabel": "Job adverts · Source 5",
              "text": "York Engineering Jobs"
            },
            {
              "pinId": "d25-p21",
              "contextLabel": "Job adverts · Date 5",
              "text": "02 Jun 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d25-p22",
              "contextLabel": "Job adverts · Vacancy 6",
              "text": "Seasonal beaters, Keldmoor Estate"
            },
            {
              "pinId": "d25-p23",
              "contextLabel": "Job adverts · Extract 6",
              "text": "Hexham. August to December. Lunch and transport from the station provided. Dogs welcome."
            },
            {
              "pinId": "d25-p24",
              "contextLabel": "Job adverts · Source 6",
              "text": "Tynedale Notices"
            },
            {
              "pinId": "d25-p25",
              "contextLabel": "Job adverts · Date 6",
              "text": "17 Mar 2026"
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
      "title": "WeirPulse security event log",
      "providerName": "Keldmoor Cloud Ops (Sheffield)",
      "description": "Recent logins, field access, over-the-air updates and outbound file transfers from the central log (SIEM).",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "UK and Singapore company filings",
      "providerName": "UK Public Registry & ACRA Cross-Check",
      "description": "Share allotments, votes and control statements from Companies House (SH01, PSC08) and the Singapore registry (ACRA).",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "Slough to Newport recovery tests",
      "providerName": "Keldmoor Resilience Desk (Sheffield)",
      "description": "Minutes of the review, including live exercise timings and decisions for 2026.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "York firmware correspondence",
      "providerName": "Keldmoor Engineering Archive (York)",
      "description": "Engineers and suppliers discuss build manifests and compatibility with the telemetry broker.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Q3 2026 Risk and Strategy Committee minutes",
      "providerName": "Keldmoor Corporate Secretariat",
      "description": "Board discussions on investor rights, security budgets and cloud costs.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Draft data protection impact assessment",
      "providerName": "Keldmoor Legal & Privacy Desk",
      "description": "Legal’s review of sub-processors and the arrangements for transferring data abroad.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Cloud operations correspondence",
      "providerName": "Keldmoor SRE Mail Archive",
      "description": "Internal emails about log retention, key management and regional recovery.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "York field guide (KM-OT-OPS-04)",
      "providerName": "Keldmoor OT Lab (Fossgate Works, York)",
      "description": "How York sets up the KM-G42, manages access and mobile connections, and disposes of old kit.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Linton ISO 27001 audit letters",
      "providerName": "Keldmoor Compliance Archive",
      "description": "Correspondence with the certification body after its March visit.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Infrastructure scan and asset ledger",
      "providerName": "Keldmoor Security Operations",
      "description": "Unfiltered results for internet-facing brokers and cloud hosts, with archived asset records.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "Loxley penetration test report",
      "providerName": "Loxley Security Testing Ltd / InfoSec",
      "description": "The November 2026 CREST test, including authorised addresses, scope and results.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Norwich load test emails",
      "providerName": "Fenmere OT & Keldmoor QA Archive",
      "description": "How the teams prepared and checked the 50,000-row staging file, including its SHA-256 digest.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Company register",
      "providerName": "Public sources",
      "description": "Registered companies with the supplier’s name in theirs.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "Job adverts",
      "providerName": "Public sources",
      "description": "Vacancies, open and closed, that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Samira Benkaddour",
      "role": "Head of Information Security & Assurance",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "Sheffield, UK",
      "look": { "skin": 3, "hair": "waves", "tone": "black", "top": "blazer", "colour": "green", "extra": "earrings" },
      "slotCost": 2,
      "bio": "Joined fourteen months ago from a Midlands NHS trust. Responsible for cloud security in Sheffield and still negotiating a budget and access to the York lab.",
      "openingLine": "Have you got the questionnaire we sent in? Verity and I put it together. I’ve got my copy here with the dates of the tests in the margin.",
      "defaultPinReaction": "Which control would you like me to check? I’d need to go back to the team for anything beyond what’s there.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-04",
          "doc-08"
        ],
        "reaction": "Yes, my name is on that one. I’ve nothing to add to what we put in writing."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How do you protect the web portal and its connections?",
          "response": "Try signing in as an administrator with just a password. Entra ID will ask for your FIDO2 hardware key. We insist on certificates at both ends of the connection and TLS 1.3. Loxley spent last week testing the web portal and API. Nothing high or critical.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Interview (Samira) · Web MFA & TLS"
        },
        {
          "id": "p01-q02",
          "prompt": "Does your ISO 27001 certification cover the York firmware and OT engineering lab?",
          "response": "Yes, since March. That was my first big project here. Linton spent a day in York and looked at how the work is written down and who owns it. Clive was careful to tell me that they had not tested a gateway, and I’d ask you to be just as careful.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Interview (Samira) · York and ISO"
        },
        {
          "id": "p01-q03",
          "prompt": "Did the Q3 summary cover every production server open to the internet?",
          "response": "It covered the web and API containers, wp-web-app and wp-api-core. We scan the telemetry broker, mqtt-ingest-01, separately because a patch there depends on the firmware in the field. I wanted both tables in the PDF. Bids took the second one out.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Interview (Samira) · Filtered Vuln Scope"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d11-p03",
            "d11-p04",
            "d21-p02"
          ],
          "reaction": "That address, 198.51.100.91, belongs to Loxley’s Harrogate lab. I booked them for 2 to 6 November. The firewall stopped every SQL injection attempt and they couldn’t get us to accept an older version of TLS.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Interview (Samira) · Loxley IP Confirmed"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d11-p09",
            "d11-p10",
            "d18-p05",
            "d18-p06"
          ],
          "reaction": "I signed off the leaver’s record for ext-p.kett at the end of July. We closed his Entra account that afternoon. Hang on. If York still uses a shared root key instead of short-lived certificates, what I signed off makes no difference at all to his access in the field.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Interview (Samira) · Offboarding Bypass Admitted"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d20-p02",
            "d20-p04",
            "d20-p05",
            "d20-p06",
            "d09-p01"
          ],
          "reaction": "I recorded ADV-MMQ-2026-09 against mqtt-ingest-01 in June. A score of 9.6. It’s in the infrastructure ledger as overdue critical. Commercial took the table out of REG-09 on the grounds that the broker belonged to field operations. I have my objection in writing, for what it’s worth.",
          "reactionPinId": "p01-rp03",
          "reactionContextLabel": "Interview (Samira) · Critical Broker RCE Stripped"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-p04",
            "d19-p03",
            "d15-p05"
          ],
          "reaction": "York went on to the certificate in March, so the questionnaire is right on that one. Clive Thwaites did warn us not to sell it as a product test. A certificate tells you that we review the runbook. It doesn’t tell you what is in it.",
          "reactionPinId": "p01-rp04",
          "reactionContextLabel": "Interview (Samira) · York Certificate"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Fergus MacQuillan",
      "role": "Principal Firmware & Embedded Systems Engineer",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "York, UK",
      "look": { "skin": 1, "hair": "short", "tone": "auburn", "top": "overalls", "colour": "navy", "beard": "full", "lines": true },
      "slotCost": 2,
      "bio": "Runs the 19-person hardware and firmware lab at Fossgate Works, York. Splits his time between the test bench and site visits.",
      "openingLine": "I’ve got twelve units on the burn-in bench. We’ve a bit of time before I need to check them again. What do you want to know about the KM-G42?",
      "defaultPinReaction": "You’d have to ask Sheffield. If it was on this bench I could tell you.",
      "ownWork": {
        "sourceOrPinIds": [
          "d14-p04",
          "d14-p05",
          "d14-p06",
          "doc-18"
        ],
        "reaction": "Aye, I wrote that. It says what I had to say."
      },
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "Who builds the KM-G42 image? How do you check the signature?",
          "response": "The Python wrapper’s ours. The file you’re looking at, km-g42-fw-3.6.4.bin, comes from Drevor Microelectronics in Brno. They build the Linux and cellular baseband image. Won’t give us a bill of materials, say it’s a trade secret. Sheffield never put the money up for our signing module.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Interview (Fergus) · Unsigned Drevor Firmware"
        },
        {
          "id": "p02-q02",
          "prompt": "How do your field engineers log into deployed KM-G42 gateways during maintenance?",
          "response": "With km_fleet_master_ed25519. Same key every time. Get a remote key change wrong and somebody’s driving round every pumping station with a serial cable. So it stays put. We leave routing open between boxes on the private mobile network as well. Saves going back through York each time.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Interview (Fergus) · Shared Root Key & Flat APN"
        },
        {
          "id": "p02-q03",
          "prompt": "Why hasn’t the MoorMQ telemetry broker on mqtt-ingest-01 been upgraded?",
          "response": "Piotr tried MoorMQ 3.x in staging. I lost half the bench. Drevor’s modems expect the MQTT 3.1.1 handshake they get from MoorMQ 2.4.1, so that’s what stays on mqtt-ingest-01 until the new firmware comes in. Q2 2027, they tell me.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Interview (Fergus) · MoorMQ Frozen on Drevor"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d06-p10",
            "d06-p20",
            "d11-p06",
            "d14-p02",
            "d14-p05",
            "d25-p02",
            "d25-p03",
            "d14-p03",
            "d10-p05"
          ],
          "reaction": "We fetch the image from Vojtech’s server in Brno, drops.drevor-micro.example. No CycloneDX list with it, no signature from our offline module. Our update script runs with VERIFY_SIG=0. Nobody asked York what to put in the bid.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Interview (Fergus) · Drevor Provenance Confirmed"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d10-p04",
            "d11-p09",
            "d11-p10",
            "d18-p05",
            "d18-p07",
            "d18-p06"
          ],
          "reaction": "Took me four seconds to get root at Bungay, no second factor. Same ed25519 key on every box. I’ve seen the logs for ext-p.kett on eighteen of them. I raised that key on the shared drive two years ago. We’ve still got the same one.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "Interview (Fergus) · Fleet Key Exposure Confirmed"
        },
        {
          "id": "p02-r03",
          "triggerPinIds": [
            "d20-p17",
            "d20-p21",
            "d18-p08",
            "d06-p26"
          ],
          "reaction": "I wheeled scada-relay-old01 into the recycling cage myself in February 2025. Took the drives out and null-routed 10.42.99.12. Finance are still writing it down, so it has to stay on the asset list.",
          "reactionPinId": "p02-rp03",
          "reactionContextLabel": "Interview (Fergus) · Legacy Relay Decommissioned"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Verity Fothergill",
      "role": "VP of Commercial & Public Sector Bids",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "Sheffield, UK",
      "look": { "skin": 1, "hair": "long", "tone": "blond", "top": "blazer", "colour": "red", "extra": "pearls" },
      "slotCost": 1,
      "bio": "Handles water and local authority bids from Kelham Wharf House. Fenmere’s five-year contract is worth £3.05m.",
      "openingLine": "Malcolm tells me the visit to Bungay went well. If you let me know what your Committee needs in the pack, I’ll see you have it in time for Friday.",
      "defaultPinReaction": "I could ask Engineering for the detail. Would a copy of the warranty do for the Committee?",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-07",
          "doc-09"
        ],
        "reaction": "That one went out under my name, yes. I’d let the wording stand as submitted."
      },
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Who owns Keldmoor Telemetry Ltd, and what role does Kalmor Industrial Holdings play?",
          "response": "Alistair founded the firm in Sheffield and still holds 74% of the ordinary shares. Kalmor is simply a Singapore institutional Series B investor with a non-executive board observer—they don’t run our day-to-day UK operations.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Interview (Verity) · Kalmor Downplayed"
        },
        {
          "id": "p03-q02",
          "prompt": "Are there any analytics or engineering partners outside the two sub-processors listed in REG-07?",
          "response": "Our only production sub-processors are Lydgate Cloud and FarrowRelay. Product did have a machine-learning consultancy in briefly to work on a leakage model. A research commission. Our commitment to keep your data in the UK stands.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Interview (Verity) · Veldor Framed as R&D"
        },
        {
          "id": "p03-q03",
          "prompt": "Why did the Q3 Executive Vulnerability Summary exclude mqtt-ingest-01?",
          "response": "Fenmere asked us for a snapshot of the application. We supplied the web and API figures in REG-09. The broker sits with the field equipment and next year’s firmware programme.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Interview (Verity) · Vuln Exclusion Defended"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d12-p03",
            "d12-p04",
            "d15-p03"
          ],
          "reaction": "Equal votes for preference shares and portfolio reporting under clause 7.3 are quite usual in a Series B round. The figure we gave you was Alistair’s share of the ordinary capital. That’s still 74%.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Interview (Verity) · Concedes Class B & Clause 7.3",
          "early": {
            "questionId": "p03-q01",
            "reaction": "Every growth company files papers like that after a funding round. It’s investor boilerplate about share classes, and nobody in Singapore has ever told us how to run this business. I’d hate for it to distract your Committee from the pilot results.",
            "reactionPinId": "p03-rp04",
            "reactionContextLabel": "Interview (Verity) · Kalmor Paperwork"
          }
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d06-p17",
            "d06-p24",
            "d11-p08",
            "d11-p12",
            "d16-p05",
            "d16-p04",
            "d24-p14"
          ],
          "reaction": "I was told Bengaluru got anonymised consumption curves. If the nightly job is still sending Veldor full addresses and dialysis flags before Legal has signed the transfer agreement, I’ll need that dealt with before we go live.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Interview (Verity) · Caught Out on Veldor PSR",
          "early": {
            "questionId": "p03-q02",
            "reaction": "That will be the leakage modelling trial. It was a small research exercise on sample data, and as far as I know it’s winding down. It has no bearing on the service Fenmere is buying.",
            "reactionPinId": "p03-rp05",
            "reactionContextLabel": "Interview (Verity) · Leakage Modelling Records"
          }
        },
        {
          "id": "p03-r03",
          "triggerPinIds": [
            "d20-p04",
            "d20-p05",
            "d09-p05",
            "d20-p07",
            "d09-p01"
          ],
          "reaction": "We put the scope at the top of page one. If your Committee wants the broker table, the full ledger is available on request.",
          "reactionPinId": "p03-rp03",
          "reactionContextLabel": "Interview (Verity) · Defends Filtered REG-09"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Piotr Stasiakiewicz",
      "role": "Cloud Platform & SRE Lead",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "Sheffield, UK",
      "look": { "skin": 1, "hair": "crop", "tone": "blond", "top": "jumper", "colour": "grey", "specs": "square" },
      "slotCost": 2,
      "bio": "Runs the Slough and Newport sites and the jobs that move records between WeirPulse and its partners.",
      "openingLine": "I drew ARCH-06. If you have a particular transfer in mind, give me the time as well as the date. My logs are in UTC.",
      "defaultPinReaction": "I can speak for the two sites, the export jobs and the logs. I can’t add anything to that one.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-06",
          "doc-11",
          "doc-13",
          "d17-p01",
          "d17-p02",
          "d17-p03",
          "d17-p04",
          "d17-p05",
          "d17-p06",
          "d22-p04",
          "d22-p05"
        ],
        "reaction": "That came from me. I have nothing to add to it today."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "If Slough went down tomorrow, could Newport take over within two hours?",
          "response": "Yes. We failed at it badly in October 2025, six hours forty and then we gave up. The keys were only in Slough. So we bought Newport its own key store, and I’ve cut Slough off twice this year to be sure. September took an hour and thirty-one minutes. It’s the part of this I sleep well about.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Interview (Piotr) · Newport Recovery"
        },
        {
          "id": "p04-q02",
          "prompt": "How far back can you search security logs across cloud workloads and KM-G42 gateways?",
          "response": "Thirty days online and 365 in the archive, and the field units report in every hour. Finance asked me to switch the archive off in April. I said no, and I said it in writing. You only have two weeks there because two weeks is what your desk asked for.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Interview (Piotr) · Log Retention"
        },
        {
          "id": "p04-q03",
          "prompt": "What data leaves Slough for external analytics or alerting partners?",
          "response": "Two routes. FarrowRelay in Edinburgh gets a mobile number and a message template ID over TLS 1.3. At 01:30 we send a file by SFTP to Veldor Analytics in Bengaluru for their leakage priority model. That one runs every night.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Interview (Piotr) · Veldor Unmasked PSR vs FarrowRelay"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d06-p12",
            "d06-p15",
            "d06-p22",
            "d13-p02",
            "d13-p03",
            "d17-p05",
            "d06-p25"
          ],
          "reaction": "I used to draw the arrow the other way. Newport had to ask Slough for its keys, which is no help when Slough is the thing that is down. Newport has its own copy now. The failed exercise is still in the minutes because I think people should be able to read it.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Interview (Piotr) · Key Stores"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d11-p01",
            "d15-p06",
            "d17-p02",
            "d17-p03"
          ],
          "reaction": "Your desk asked me for a fortnight. The archive goes back a year. If you want a longer extract I can run you one, but it takes about a day.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Interview (Piotr) · Log Window"
        },
        {
          "id": "p04-r03",
          "triggerPinIds": [
            "d06-p17",
            "d06-p24",
            "d11-p08",
            "d11-p12",
            "d24-p14",
            "d24-p15",
            "d16-p05"
          ],
          "reaction": "At 01:30 UTC, yes. The job is svc-etl-export. It sends psr_uk_tenant_households_full to Bengaluru every night. Product wanted the actual NHS dialysis and oxygen flags to set dispatch priorities after a burst. I was never given a masking specification.",
          "reactionPinId": "p04-rp03",
          "reactionContextLabel": "Interview (Piotr) · Bengaluru Export Confirmed"
        },
        {
          "id": "p04-r04",
          "triggerPinIds": [
            "d10-p06",
            "d11-p05",
            "d22-p02"
          ],
          "reaction": "I matched the SHA-256 digest of uat_fenmere_load_50k.parquet to the one Eileen Brambleby checked on 29 October. The seed is SYNTHETIC_SEED_4491. Faker put every address in NR99. No real Fenmere data on wp-uat-02.",
          "reactionPinId": "p04-rp04",
          "reactionContextLabel": "Interview (Piotr) · UAT Synthetic Confirmed"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Malcolm Bickerdyke",
      "role": "Director of Water Operations & AMP8 Delivery",
      "organisation": "Fenmere Water plc",
      "location": "Norwich, UK",
      "look": { "skin": 2, "hair": "bald", "tone": "grey", "top": "suit", "colour": "brown", "beard": "moustache", "lines": true, "face": "square" },
      "slotCost": 1,
      "bio": "Responsible for reducing leakage in Norfolk and Suffolk. Sponsored the Bungay pilot and wants the rollout under way by January.",
      "openingLine": "Look, I respect what your risk desk does, truly—but if we miss our January AMP8 telemetry rollout, Ofwat docks us £310,000 and re-tendering puts us back a full year. The Board says it can live with that. I’m the one who has to explain it.",
      "defaultPinReaction": "I need to know if we can put it in the contract and still have the kit in by January.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "Why is Friday’s signature deadline so hard to move?",
          "response": "Ofwat’s AMP8 leakage penalty bites in January 2027, and Keldmoor’s Bungay pilot already beat every competing bid on pressure-drop accuracy by a mile. If you recommend a flat Reject, we lose 9 to 14 months re-procuring. We’d carry on with the loggers we have. The Board has put the £310,000 aside already, so I can’t pretend that it would sink us.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Interview (Malcolm) · AMP8 Business Case"
        },
        {
          "id": "p05-q02",
          "prompt": "Who did you meet during the executive bid dinner in Sheffield last month?",
          "response": "Alistair and Verity, and Siew-Heng Low, their investor from Singapore. Low wanted to know how the treated-water reservoirs in Norfolk link up and exactly how we record the readings. When we got to the volume discount, Alistair waited for Low to give him the nod.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Interview (Malcolm) · Siew-Heng Low Oversight"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": ["d15-p03", "d15-p07"],
          "reaction": "Hold on—their investor has 51.4% voting control and wants quarterly copies of Fenmere’s reservoir topology sent to Singapore for an overseas state-linked utility group? Bloody hell. I can sell the Board a late project. I can’t sell them that. If Kalmor won’t sign that right away, there’s nothing for me to sign either.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Interview (Malcolm) · Alarmed by Clause 7.3 Export"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d11-p08",
            "d16-p05",
            "d11-p12"
          ],
          "reaction": "Dialysis and oxygen details going to India without a transfer agreement? Can they stop that feed tomorrow? If I have to explain this to the people on our register, I’d like to be able to tell them when it stopped.",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "Interview (Malcolm) · Alarmed by PSR Transfer"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Morag Finlayson",
      "role": "Company Secretary & General Counsel",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "Sheffield, UK",
      "look": { "skin": 1, "hair": "bun", "tone": "grey", "top": "cardigan", "colour": "navy", "specs": "half", "lines": true },
      "slotCost": 2,
      "bio": "Solicitor qualified in Scotland and England. Keeps the statutory registers and advises the board on contracts and data protection.",
      "openingLine": "I have the filings in date order. If we’re discussing a clause, would you give me the number so I can read the wording back to you?",
      "defaultPinReaction": "I have nothing to add to that on the record.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-15",
          "doc-16",
          "d19-p04",
          "d19-p05"
        ],
        "reaction": "I drafted that. It is the record, and I will not gloss it in conversation."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "Does any overseas shareholder hold controlling voting rights or veto powers over Keldmoor?",
          "response": "The ordinary share register gives Mr Pargeter 74% of that class. For voting rights you need the SH01 allotment. Kalmor Industrial Holdings Pte. Ltd. of Singapore holds Class B convertible preference shares carrying 51.4% of all votes. Clause 7.3 gives it a veto over reserved matters.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Interview (Morag) · Kalmor 51.4% Voting Confirmed"
        },
        {
          "id": "p06-q02",
          "prompt": "Do all suppliers handling customer records have Article 28 agreements and the necessary transfer safeguards?",
          "response": "Lydgate Cloud and FarrowRelay have signed Article 28 agreements. Both process in the UK. For Veldor Analytics in Bengaluru I have only the commercial agreement Product signed. No Article 28 agreement, no transfer risk assessment and no UK International Data Transfer Agreement.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Interview (Morag) · Missing Veldor DPA & IDTA"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d12-p03",
            "d12-p04",
            "d12-p05",
            "d15-p03",
            "d15-p04"
          ],
          "reaction": "I cannot dispute my own statutory filing or Board minutes. Kalmor holds 51.4% voting control, and Qiaoteng Utility Group is Kalmor’s 82% parent per ACRA records. I asked Kalmor for a waiver of Clause 7.3 in September. The refusal came in writing and was described as final. Anything that Keldmoor promised you on that point without Kalmor’s signature would not bind Kalmor, and I would have to tell you so.",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Interview (Morag) · Qiaoteng & Clause 7.3 Confirmed"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d16-p04",
            "d16-p05",
            "d11-p08",
            "d07-p01",
            "d24-p14",
            "d24-p15",
            "d11-p12",
            "d16-p07"
          ],
          "reaction": "I put this in my draft assessment. Veldor is missing from REG-07. Sending identifiable Priority Services health data to Bengaluru without the Article 28 agreement, risk assessment or transfer agreement is already a breach. I have asked Commercial to stop the transfers before Fenmere comes on board.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Interview (Morag) · Active UK GDPR Breach Confirmed"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d03-p04",
            "d19-p03",
            "d19-p05"
          ],
          "reaction": "Linton added Fossgate Works, York to the certificate in March, so that line of the SAQ is correct. I checked it twice. I would only ask you to read Mr Thwaites’ last two sentences as well.",
          "reactionPinId": "p06-rp03",
          "reactionContextLabel": "Interview (Morag) · York Certificate"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "Supplier attested it is 100% UK founder-owned with no foreign parent, state linkage, or external investor veto rights."
      },
      {
        "id": "c-02",
        "text": "Supplier attested its executive directors hold UK SC security clearance for all water-sector bids."
      },
      {
        "id": "c-03",
        "text": "Supplier claimed its ICO Data Protection Fee registration and UK corporate filings are current."
      },
      {
        "id": "c-04",
        "text": "Supplier claimed ISO/IEC 27001:2022 covers the entire WeirPulse platform, KM-G42 gateway lifecycle, and all UK operating sites."
      },
      {
        "id": "c-05",
        "text": "Supplier claimed its Sheffield headquarters holds physical CCTV and biometric access controls."
      },
      {
        "id": "c-06",
        "text": "Supplier stated its November 2026 CREST penetration test covered both web APIs and field hardware."
      },
      {
        "id": "c-07",
        "text": "Supplier declared 100% UK data residency with only two UK sub-processors and no restricted international transfers of Art. 9 PSR data."
      },
      {
        "id": "c-08",
        "text": "Supplier claimed FarrowRelay Communications processes outage SMS alerts solely in Edinburgh without Art. 9 health data."
      },
      {
        "id": "c-09",
        "text": "Supplier claimed non-production UAT environments use strictly synthetic datasets with zero live customer records."
      },
      {
        "id": "c-10",
        "text": "Supplier stated all Sheffield customer support staff undergo annual UK GDPR training."
      },
      {
        "id": "c-11",
        "text": "Supplier attested KM-G42 firmware is compiled in-house in the UK with a CycloneDX SBOM and enforced offline HSM signature checks."
      },
      {
        "id": "c-12",
        "text": "Supplier claimed all open-source web libraries are scanned weekly for licence compliance."
      },
      {
        "id": "c-13",
        "text": "Supplier claimed legacy hardware assets are formally decommissioned and wiped under WEEE disposal controls."
      },
      {
        "id": "c-14",
        "text": "Supplier claimed WeirPulse admin and portal users enforce phishing-resistant FIDO2 hardware MFA with Entra ID SSO."
      },
      {
        "id": "c-15",
        "text": "Supplier attested field KM-G42 gateways use unique per-device credentials, MFA ephemeral SSH certs, and isolated hub-and-spoke APN routing."
      },
      {
        "id": "c-16",
        "text": "Supplier claimed all external HTTPS and MQTT telemetry channels enforce TLS 1.3 with mutual certificate authentication."
      },
      {
        "id": "c-17",
        "text": "Supplier stated edge WAF rules block automated SQL injection and cross-tenant enumeration against the WeirPulse API."
      },
      {
        "id": "c-18",
        "text": "Supplier guaranteed a 2-hour RTO / 15-minute RPO with independent Slough-to-Newport failover validated by live semi-annual tests."
      },
      {
        "id": "c-19",
        "text": "Supplier stated Slough PostgreSQL backups use immutable object-lock storage and AES-256-GCM encryption."
      },
      {
        "id": "c-20",
        "text": "Supplier claimed its Sheffield office maintains dual-fibre ISP failover for helpdesk voice calls."
      },
      {
        "id": "c-21",
        "text": "Supplier attested both WeirPulse cloud workloads and KM-G42 field gateways stream logs to a central SIEM with 365-day immutable retention."
      },
      {
        "id": "c-22",
        "text": "Supplier claimed Critical vulnerabilities are patched within 7 days and zero overdue Critical or High flaws remain open."
      },
      {
        "id": "c-23",
        "text": "Supplier stated automated container builds patch web-tier OpenSSL findings within its 14-day High SLA."
      },
      {
        "id": "c-24",
        "text": "Supplier claimed cyber-insurance coverage of £10m applies automatically to all third-party sub-contractors."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "An overseas investor holds more than half of the votes and can veto contracts."
      },
      {
        "id": "e-02",
        "text": "The founder has sold his shares to an overseas investor, who now runs the company."
      },
      {
        "id": "e-03",
        "text": "An overseas investor has lent the company money and may take control if it is not repaid."
      },
      {
        "id": "e-04",
        "text": "The certificate leaves out the York site, where the gateways are made ready."
      },
      {
        "id": "e-05",
        "text": "The certificate was suspended after faults were found at head office."
      },
      {
        "id": "e-06",
        "text": "The outside testers looked at the web service and did not test the gateways."
      },
      {
        "id": "e-07",
        "text": "Household health details go abroad every night to a company that is not on the list."
      },
      {
        "id": "e-08",
        "text": "The staging server holds the addresses of real customers."
      },
      {
        "id": "e-09",
        "text": "The text-message company receives only a telephone number and a template."
      },
      {
        "id": "e-10",
        "text": "The staging server holds made-up customers and no real ones."
      },
      {
        "id": "e-11",
        "text": "The gateway firmware is built by another company and installed without a signature check."
      },
      {
        "id": "e-12",
        "text": "The gateway firmware is built in York, and it is sent to the gateways without encryption."
      },
      {
        "id": "e-14",
        "text": "One key opens every gateway, and somebody who has left still uses it."
      },
      {
        "id": "e-16",
        "text": "An outside attacker got past the firewall and copied customer records."
      },
      {
        "id": "e-17",
        "text": "The attack on the web service was a test that had been agreed."
      },
      {
        "id": "e-18",
        "text": "The last live failover was given up, and the tests since then were on paper only."
      },
      {
        "id": "e-19",
        "text": "The backups are stored without encryption and can be overwritten."
      },
      {
        "id": "e-20",
        "text": "The restore tests failed and damaged the main database."
      },
      {
        "id": "e-21",
        "text": "The log archive was switched off, and only two weeks are kept."
      },
      {
        "id": "e-22",
        "text": "A critical flaw has been open for months and is not in the summary that we were sent."
      },
      {
        "id": "e-23",
        "text": "The old relay server is still running and can be reached from the internet."
      },
      {
        "id": "e-24",
        "text": "Critical flaws in the web service have been open for months."
      },
      {
        "id": "e-25",
        "text": "The gateway firmware is built in York and signed with a key that has expired."
      },
      {
        "id": "e-26",
        "text": "Household health details stay in the UK, and staff of an overseas company can look at them."
      },
      {
        "id": "e-27",
        "text": "Each gateway has its own key, and somebody who has left still holds copies of them."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Another country could learn how our water network is laid out."
      },
      {
        "id": "m-02",
        "text": "We could be tied to a supplier that is about to be sold."
      },
      {
        "id": "m-03",
        "text": "The riskiest site could be working without any outside audit."
      },
      {
        "id": "m-04",
        "text": "We could be told that a certificate covers us when it has lapsed."
      },
      {
        "id": "m-05",
        "text": "Private facts about ill customers could be handled with no legal protection."
      },
      {
        "id": "m-06",
        "text": "Customers could miss a warning not to drink the water."
      },
      {
        "id": "m-07",
        "text": "Customers’ bank details could be exposed."
      },
      {
        "id": "m-08",
        "text": "Somebody could put tampered software into our pumping stations."
      },
      {
        "id": "m-09",
        "text": "An attack could spoil the backups as well as the live system."
      },
      {
        "id": "m-10",
        "text": "One lost laptop could give control of every pumping station."
      },
      {
        "id": "m-11",
        "text": "Somebody could sign in to the web service with a stolen password."
      },
      {
        "id": "m-12",
        "text": "We could lose sight of the network for a day or more in an outage."
      },
      {
        "id": "m-13",
        "text": "One customer of the supplier could read another’s data."
      },
      {
        "id": "m-14",
        "text": "Nobody could find out afterwards how an attacker got in."
      },
      {
        "id": "m-15",
        "text": "A faulty backup could go unnoticed until it was needed."
      },
      {
        "id": "m-16",
        "text": "An attacker could get in from the internet through a known hole."
      },
      {
        "id": "m-17",
        "text": "An old machine that nobody looks after could be used as a way in."
      },
      {
        "id": "m-18",
        "text": "Real customer data could leak from a test server."
      },
      {
        "id": "m-19",
        "text": "An attacker could still be inside the customer service."
      },
      {
        "id": "m-20",
        "text": "Discarded equipment could still hold our data."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every gateway has its own key, the old keys are withdrawn, and gateways can no longer reach each other, all tested by our own engineers before one is fitted."
    },
    {
      "id": "k-02",
      "text": "Firmware is signed in the UK, gateways refuse anything unsigned, and we receive a full parts list for every release, starting before the first delivery."
    },
    {
      "id": "k-03",
      "text": "Keldmoor consults us, where it is able to, before its investors use any right that affects Fenmere."
    },
    {
      "id": "k-04",
      "text": "Keldmoor uses all reasonable endeavours to restore the service within two hours if Slough fails."
    },
    {
      "id": "k-05",
      "text": "Text alerts about outages move to a second UK company, with a signed data agreement, before the first alert is sent."
    },
    {
      "id": "k-06",
      "text": "The 50,000 rows on the staging server are erased, with a certificate of destruction, before the pilot goes any further."
    },
    {
      "id": "k-07",
      "text": "The message broker is patched, and an outside tester confirms it from the internet, before any Fenmere meter connects."
    },
    {
      "id": "k-08",
      "text": "The nightly transfer to Bengaluru stops before signature, and the company there certifies that all UK household records are deleted."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-03",
    "email": {
      "subject": "Verity Fothergill is away from Thursday",
      "body": [
        "A diary note. Keldmoor has a stand at the UK Water Utilities Summit, and Verity Fothergill is running it from Thursday. She will not be free again before our Committee meets.",
        "She can still be booked until the end of Wednesday. If you had not planned to see her, nothing changes and you need not reply."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
