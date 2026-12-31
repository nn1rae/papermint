export interface GlossaryEntry {
  /** The spelling to look for in the game's text. A plural "s" and a capital first letter also match. */
  term: string;
  /** Other spellings of the same thing. */
  also?: string[];
  meaning: string;
  /** Set this for everyday words such as "accept". Only the game's own labels explain them, not every text. */
  labelOnly?: true;
}

/**
 * Words that a student may not know. Add an entry anywhere in the list and it works at once: the
 * term is underlined wherever the game shows it, and it joins the TERMS window.
 *
 * Say only what the word means. Never say what to look for in a document, because players must
 * spot problems by themselves.
 */
export const GLOSSARY: readonly GlossaryEntry[] = [
  // Risk
  { term: 'likelihood', labelOnly: true, meaning: 'How probable it is that a risk really happens, given how things are today.' },
  { term: 'impact', labelOnly: true, meaning: 'How much harm there would be if a risk did happen: to people, or to the client’s money, service or duties in law.' },
  { term: 'inherent risk', meaning: 'The size of a risk before anything is done about it.' },
  { term: 'residual risk', meaning: 'The risk that is left after the treatment is in place.' },
  { term: 'risk appetite', meaning: 'How much risk an organisation is willing to live with to get what it wants.' },
  { term: 'risk treatment', meaning: 'What you decide to do about a risk: mitigate, transfer, avoid or accept it.' },
  { term: 'mitigate', labelOnly: true, meaning: 'Make a risk smaller by adding or repairing a control.' },
  { term: 'transfer', labelOnly: true, meaning: 'Share the cost of a risk with somebody else, by insurance or contract. You stay accountable for it.' },
  { term: 'avoid', labelOnly: true, meaning: 'Remove a risk by not doing the thing that causes it.' },
  { term: 'accept', labelOnly: true, meaning: 'Live with a risk on purpose, with a named person who signs for that choice.' },
  { term: 'risk owner', meaning: 'The person who answers for a risk and has the power to do something about it.' },
  { term: 'risk register', meaning: 'The list of known risks, with their ratings, owners, treatments and dates.' },
  { term: 'control', labelOnly: true, meaning: 'Anything that makes a risk smaller: a rule, a check, a lock or a piece of software.' },
  { term: 'remediation', meaning: 'The work that fixes a known problem.' },
  { term: 'due diligence', meaning: 'The checks you make on a company before you sign with it.' },
  { term: 'third-party', also: ['third party'], meaning: 'An outside organisation that you depend on, such as a supplier.' },
  { term: 'fourth party', also: ['fourth-party'], meaning: 'A supplier of your supplier. You have no contract with it, but its failures can reach you.' },

  // Standards, assurance and governance
  { term: 'NIST CSF', meaning: 'The Cybersecurity Framework from the US standards body NIST. Version 2.0 sorts security work into Govern, Identify, Protect, Detect, Respond and Recover.' },
  { term: 'ISO 27001', also: ['ISO/IEC 27001', 'ISO/IEC 27001:2022', 'ISO 27001:2022'], meaning: 'The international standard for running information security as a managed system. An outside auditor can certify an organisation against it.' },
  { term: 'ISMS', meaning: 'Information security management system: the policies, roles, risk work and checks that ISO 27001 asks for.' },
  { term: 'Statement of Applicability', meaning: 'An ISO 27001 document that lists the controls an organisation uses, and why it left any out.' },
  { term: 'UKAS', meaning: 'The UK’s national accreditation body. It checks the companies that issue certificates.' },
  { term: 'certification body', meaning: 'An independent company that audits an organisation and issues a certificate.' },
  { term: 'surveillance audit', meaning: 'A smaller audit between full certification audits, usually once a year.' },
  { term: 'accredited', meaning: 'Checked by an official body and found competent to test or certify others.' },
  { term: 'SOC 2', meaning: 'An auditor’s report on a service company’s controls. Type I looks at their design on one date. Type II tests how they worked over a period.' },
  { term: 'CREST', meaning: 'A not-for-profit body that accredits security testing companies and certifies testers.' },
  { term: 'SAQ', meaning: 'Self-assessment questionnaire: the supplier answers questions about its own security.' },
  { term: 'attestation', meaning: 'A signed statement that something is true.' },
  { term: 'NCSC', meaning: 'The UK’s National Cyber Security Centre, the government’s technical authority on cyber security.' },
  { term: 'CAF', meaning: 'Cyber Assessment Framework: the NCSC’s way to assess organisations that run essential services.' },
  { term: 'SLA', meaning: 'Service level agreement: the promised level of a service, such as uptime or reply time.' },
  { term: 'escrow', meaning: 'Something held by a neutral third party, often source code, and released only if agreed events happen.' },
  { term: 'covenant', meaning: 'A binding promise in a loan or contract about what a company must or must not do.' },
  { term: 'business continuity', also: ['BCP'], meaning: 'Keeping the important work going during a disruption. A BCP is the written plan for it.' },

  // Data protection
  { term: 'UK GDPR', also: ['GDPR'], meaning: 'The UK’s main law on personal data. It says when data may be used, how it must be protected and what rights people have.' },
  { term: 'personal data', meaning: 'Information about a living person who can be identified, directly or by putting facts together.' },
  { term: 'special category', also: ['special category data'], meaning: 'Personal data with extra protection under Article 9 of the UK GDPR, such as health, religion or biometric data used to identify someone.' },
  { term: 'data controller', also: ['controller'], meaning: 'In data protection: the organisation that decides why and how personal data is used.' },
  { term: 'data processor', also: ['processor'], meaning: 'In data protection: an organisation that handles personal data for a controller, on its instructions.' },
  { term: 'sub-processor', meaning: 'Another company that a processor brings in to handle the controller’s personal data.' },
  { term: 'Article 28', also: ['Art. 28'], meaning: 'The part of the UK GDPR on using processors: a written contract, documented instructions and permission for sub-processors.' },
  { term: 'Article 9', also: ['Art. 9'], meaning: 'The part of the UK GDPR on special category data, such as health and biometric data.' },
  { term: 'Article 33', also: ['Art. 33'], meaning: 'The part of the UK GDPR on reporting personal data breaches to the ICO, within 72 hours where that is feasible, unless a breach is unlikely to put people at risk.' },
  { term: 'DPIA', also: ['data protection impact assessment'], meaning: 'Data protection impact assessment: a study of the risks to people before a high-risk use of their data.' },
  { term: 'DPA', meaning: 'Data processing agreement: the contract between a controller and a processor. DPA can also mean the Data Protection Act 2018.' },
  { term: 'DPO', meaning: 'Data protection officer: an independent adviser on data protection inside an organisation.' },
  { term: 'IDTA', meaning: 'International Data Transfer Agreement: a UK contract that protects personal data sent abroad.' },
  { term: 'ICO', also: ['Information Commission'], meaning: 'The UK’s data protection regulator. Its legal name has been the Information Commission since 30 September 2026. Before that, ICO stood for Information Commissioner’s Office.' },
  { term: 'retention', also: ['retention period'], meaning: 'How long records or data are kept before they are deleted.' },
  { term: 'biometric', also: ['biometric data'], meaning: 'Data made by technical processing of a body or behaviour, such as a face template or voiceprint, that can identify one person.' },

  // Access
  { term: 'MFA', also: ['multi-factor authentication'], meaning: 'Multi-factor authentication: signing in with two or more kinds of proof, such as a password and a phone.' },
  { term: 'SSO', meaning: 'Single sign-on: one login that opens many systems.' },
  { term: 'IAM', meaning: 'Identity and access management: deciding who has an account and what it may do.' },
  { term: 'FIDO2', meaning: 'A standard for signing in with a security key or device in place of a password. It resists phishing.' },
  { term: 'phishing', meaning: 'A false message that tricks somebody into giving away a password, money or access.' },
  { term: 'least privilege', meaning: 'Giving each person or system only the access that its job needs.' },
  { term: 'segregation of duties', also: ['separation of duties'], meaning: 'Splitting a sensitive task so that no one person can do all of it alone.' },
  { term: 'bastion', also: ['jumpbox', 'jump box'], meaning: 'One guarded computer that administrators must pass through to reach other systems.' },
  { term: 'SSH', meaning: 'Secure Shell: an encrypted way to log in to a computer from far away.' },
  { term: 'root', meaning: 'In computing: the most powerful account on a Linux computer. It can change anything.' },

  // Systems and testing
  { term: 'SaaS', meaning: 'Software as a service: software that the supplier runs and you use over the internet.' },
  { term: 'tenant', meaning: 'One customer’s separate space inside a system that many customers share.' },
  { term: 'API', meaning: 'Application programming interface: the way one program asks another for data or work.' },
  { term: 'OT', meaning: 'Operational technology: computers that control physical things, such as pumps, doors and machines.' },
  { term: 'firmware', meaning: 'The software built into a device that makes its hardware work.' },
  { term: 'gateway', meaning: 'A device or service that passes traffic between two networks.' },
  { term: 'OTA', meaning: 'Over the air: sending updates to devices through a network.' },
  { term: 'SBOM', meaning: 'Software bill of materials: a list of all the parts inside a piece of software.' },
  { term: 'CVE', meaning: 'Common Vulnerabilities and Exposures: a public list that gives each known software weakness its own number.' },
  { term: 'CVSS', meaning: 'A score from 0 to 10 for how severe a software weakness is.' },
  { term: 'RCE', meaning: 'Remote code execution: a weakness that lets an attacker run their own program on your computer from far away.' },
  { term: 'patch', labelOnly: true, meaning: 'A software update that repairs a fault or a weakness.' },
  { term: 'penetration test', also: ['pen test', 'pen-test', 'pentest'], meaning: 'An authorised attack on a system, made to find weaknesses. It covers an agreed scope at one point in time.' },
  { term: 'UAT', meaning: 'User acceptance testing: the customer tries a system before it goes live.' },
  { term: 'SIEM', meaning: 'Security information and event management: a system that collects logs in one place and raises alerts.' },
  { term: 'audit log', meaning: 'A record of who did what in a system, and when.' },
  { term: 'TLS', meaning: 'Transport Layer Security: the encryption that protects data while it travels, as in HTTPS.' },
  { term: 'HSM', meaning: 'Hardware security module: a tamper-resistant device that keeps encryption keys and uses them inside.' },
  { term: 'KMS', meaning: 'Key management service: the system that creates, stores and controls encryption keys.' },
  { term: 'checksum', meaning: 'A short value worked out from a file. If the file changes, the value almost certainly changes too.' },

  // Recovery
  { term: 'RTO', meaning: 'Recovery time objective: how soon a service must be working again after a failure.' },
  { term: 'RPO', meaning: 'Recovery point objective: how much recent data, measured in time, you can afford to lose.' },
  { term: 'DR', also: ['disaster recovery'], meaning: 'Disaster recovery: getting systems and data back after a serious failure.' },
  { term: 'failover', meaning: 'Switching to a standby system when the main one stops.' },
  { term: 'tabletop', also: ['tabletop exercise'], meaning: 'A practice in which people talk through an incident and no real system is touched.' },
  { term: 'restore test', meaning: 'Bringing data back from a backup to prove that the backup can be used.' },
  { term: 'snapshot', meaning: 'A copy of a system or its data at one moment.' },

  // Trades, tides and tax
  { term: 'loupe', meaning: 'A small, strong magnifying glass that is held close to the eye.' },
  { term: 'counterfoil', meaning: 'The part of a ticket or tag that stays in the book when the other part is torn off.' },
  { term: 'lessor', meaning: 'The company that owns a leased thing and rents it out.' },
  { term: 'HMRC', meaning: 'HM Revenue and Customs: the UK’s tax office. Employers report everybody’s pay to it.' },
  { term: 'coxswain', meaning: 'The person in charge of a small boat and its crew. It is said “coxun”.' },
  { term: 'Candlemas', meaning: 'A church day on 2 February.' },
  { term: 'Martinmas', meaning: 'A church day on 11 November.' },
  { term: 'slack water', meaning: 'The few minutes when the tide has stopped running one way and has not begun to run the other.' },
  { term: 'Wh', also: ['watt-hour'], meaning: 'Watt-hour: a measure of stored energy. Divide it by the watts in use, and you have the hours that it will last.' },
];
