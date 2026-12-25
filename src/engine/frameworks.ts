import type { NistCsfFunction } from './types';

export const CSF_FUNCTION_NAMES: Record<NistCsfFunction, string> = {
  GV: 'Govern',
  ID: 'Identify',
  PR: 'Protect',
  DE: 'Detect',
  RS: 'Respond',
  RC: 'Recover',
};

/** What each function covers, in the words of the finding form. */
export const CSF_FUNCTION_SCOPE: Record<NistCsfFunction, string> = {
  GV: 'law, contracts, suppliers, who is in charge',
  ID: 'know what you have, test it, find its weak points',
  PR: 'access, set-up and backups that stop it beforehand',
  DE: 'watch, and notice when something is wrong',
  RS: 'act on an incident and tell people',
  RC: 'get back to normal afterwards',
};

/**
 * For each NIST CSF 2.0 subcategory that a case uses: why the problem belongs to that function,
 * and the closest controls in ISO/IEC 27001:2022 Annex A. The matches are this game's own reading,
 * not an official mapping.
 */
export const CSF_GUIDE: Record<string, { why: string; iso: string[] }> = {
  'GV.OC-03': {
    why: 'Govern, because the root of it is a legal or contractual duty that was not understood or managed.',
    iso: ['A.5.31 Legal, statutory, regulatory and contractual requirements', 'A.5.34 Privacy and protection of PII'],
  },
  'GV.OC-05': {
    why: 'Govern, because the organisation did not know what its service depends on.',
    iso: ['A.5.19 Information security in supplier relationships', 'A.5.21 Managing information security in the ICT supply chain'],
  },
  'GV.SC-05': {
    why: 'Govern, because the contract is where limits on a supplier have to be written.',
    iso: ['A.5.20 Addressing information security within supplier agreements', 'A.5.14 Information transfer'],
  },
  'GV.SC-06': {
    why: 'Govern, because this is due diligence: the facts have to be checked before anybody signs.',
    iso: ['A.5.19 Information security in supplier relationships', 'A.5.21 Managing information security in the ICT supply chain'],
  },
  'GV.SC-07': {
    why: 'Govern, because the risk comes from the supplier itself and has to be recorded, assessed and watched.',
    iso: ['A.5.19 Information security in supplier relationships', 'A.5.22 Monitoring, review and change management of supplier services'],
  },
  'GV.SC-08': {
    why: 'Govern, because the supplier’s part in an incident has to be planned with it beforehand.',
    iso: ['A.5.20 Addressing information security within supplier agreements', 'A.5.24 Information security incident management planning and preparation'],
  },
  'GV.SC-10': {
    why: 'Govern, because the end of a contract has to be planned before it starts.',
    iso: ['A.5.20 Addressing information security within supplier agreements', 'A.5.11 Return of assets'],
  },
  'ID.AM-01': {
    why: 'Identify, because nobody had a true count of the devices in use.',
    iso: ['A.5.9 Inventory of information and other associated assets'],
  },
  'ID.AM-04': {
    why: 'Identify, because a supplier’s service was missing from the inventory.',
    iso: ['A.5.9 Inventory of information and other associated assets', 'A.5.21 Managing information security in the ICT supply chain'],
  },
  'ID.AM-07': {
    why: 'Identify, because the records do not say correctly which data belongs to which thing.',
    iso: ['A.5.9 Inventory of information and other associated assets', 'A.5.33 Protection of records'],
  },
  'ID.AM-08': {
    why: 'Identify, because an asset has to be managed through its whole life, and that includes its end.',
    iso: ['A.8.10 Information deletion', 'A.7.14 Secure disposal or re-use of equipment'],
  },
  'ID.IM-02': {
    why: 'Identify, because a test should show what needs to improve, and this one did not show the truth.',
    iso: ['A.5.35 Independent review of information security', 'A.8.29 Security testing in development and acceptance'],
  },
  'ID.IM-04': {
    why: 'Identify, because the framework puts keeping plans for bad days up to date under improvement.',
    iso: ['A.5.24 Information security incident management planning and preparation', 'A.5.29 Information security during disruption', 'A.5.30 ICT readiness for business continuity'],
  },
  'ID.RA-01': {
    why: 'Identify, because a weakness has to be found and recorded before anybody can fix it.',
    iso: ['A.8.8 Management of technical vulnerabilities'],
  },
  'ID.RA-07': {
    why: 'Identify, because a change was made and its risk was not assessed.',
    iso: ['A.8.32 Change management'],
  },
  'ID.RA-09': {
    why: 'Identify, because a product has to be checked before it is bought and used.',
    iso: ['A.5.21 Managing information security in the ICT supply chain', 'A.8.29 Security testing in development and acceptance'],
  },
  'PR.AA-01': {
    why: 'Protect, because accounts and keys were not managed from issue to removal.',
    iso: ['A.5.16 Identity management', 'A.5.17 Authentication information', 'A.5.18 Access rights'],
  },
  'PR.AA-02': {
    why: 'Protect, because nobody proved that an identity belonged to the real person.',
    iso: ['A.5.16 Identity management'],
  },
  'PR.AA-03': {
    why: 'Protect, because the system did not properly check who, or what, was speaking to it.',
    iso: ['A.8.5 Secure authentication', 'A.5.17 Authentication information'],
  },
  'PR.AA-05': {
    why: 'Protect, because the problem is what somebody was allowed to do.',
    iso: ['A.5.15 Access control', 'A.5.18 Access rights', 'A.5.3 Segregation of duties'],
  },
  'PR.DS-01': {
    why: 'Protect, because stored data was changed or lost.',
    iso: ['A.5.33 Protection of records', 'A.8.3 Information access restriction'],
  },
  'PR.DS-02': {
    why: 'Protect, because a message has to arrive whole, and mean the same at the far end.',
    iso: ['A.5.14 Information transfer', 'A.8.24 Use of cryptography', 'A.8.26 Application security requirements'],
  },
  'PR.DS-10': {
    why: 'Protect, because the data was exposed or lost while it was being used.',
    iso: ['A.8.12 Data leakage prevention', 'A.8.3 Information access restriction'],
  },
  'PR.DS-11': {
    why: 'Protect, because backups have to be made, kept and tested before the day they are needed.',
    iso: ['A.8.13 Information backup'],
  },
  'PR.IR-03': {
    why: 'Protect, because resilience has to be built in before the failure comes.',
    iso: ['A.8.14 Redundancy of information processing facilities', 'A.5.30 ICT readiness for business continuity'],
  },
  'PR.IR-04': {
    why: 'Protect, because there was not enough capacity for the load.',
    iso: ['A.8.6 Capacity management'],
  },
  'PR.PS-01': {
    why: 'Protect, because the system worked as it was set up, and the set-up was wrong.',
    iso: ['A.8.9 Configuration management'],
  },
  'PR.PS-02': {
    why: 'Protect, because old software was not repaired or replaced.',
    iso: ['A.8.8 Management of technical vulnerabilities', 'A.8.19 Installation of software on operational systems'],
  },
  'PR.PS-03': {
    why: 'Protect, because hardware has to be suitable, looked after and replaced in time.',
    iso: ['A.7.8 Equipment siting and protection', 'A.7.13 Equipment maintenance'],
  },
  'PR.PS-06': {
    why: 'Protect, because safe software comes from the way it is built and released.',
    iso: ['A.8.25 Secure development life cycle', 'A.8.30 Outsourced development'],
  },
  'DE.CM-02': {
    why: 'Detect, because the system was meant to watch the real world and got it wrong.',
    iso: ['A.7.4 Physical security monitoring', 'A.8.16 Monitoring activities'],
  },
  'DE.CM-09': {
    why: 'Detect, because a failure in the equipment or its data went unnoticed.',
    iso: ['A.8.15 Logging', 'A.8.16 Monitoring activities'],
  },
  'DE.AE-02': {
    why: 'Detect, because the event was recorded and nobody worked out what it meant.',
    iso: ['A.5.25 Assessment and decision on information security events', 'A.8.16 Monitoring activities'],
  },
  'DE.AE-03': {
    why: 'Detect, because the answer was in two sources that nobody put together.',
    iso: ['A.5.25 Assessment and decision on information security events', 'A.8.15 Logging'],
  },
  'DE.AE-06': {
    why: 'Detect, because the system noticed something and did not tell the people who needed to know.',
    iso: ['A.8.16 Monitoring activities', 'A.6.8 Information security event reporting'],
  },
  'RS.CO-02': {
    why: 'Respond, because the people affected by an incident have to be told about it.',
    iso: ['A.5.26 Response to information security incidents', 'A.5.24 Information security incident management planning and preparation'],
  },
  'RC.RP-03': {
    why: 'Recover, because a backup has to be proved usable before a restore depends on it.',
    iso: ['A.8.13 Information backup', 'A.5.30 ICT readiness for business continuity'],
  },
  'RC.RP-05': {
    why: 'Recover, because a restored system has to be checked before people trust it again.',
    iso: ['A.8.13 Information backup', 'A.5.29 Information security during disruption'],
  },
};
