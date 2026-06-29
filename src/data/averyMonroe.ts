import type { CaseDoc, CaseHeader, SmartField } from './types'

export const POLICY_NUMBER_ID = 'policy-number'
export const POLICY_LIMIT_ID = 'policy-limit'
export const PT_NOTE_UPDATED_IDS = ['early-medical-packet', 'highest-treatment', 'injury-severity']
// Human labels for the fields the PT note refreshes (shown in the Add-document review step).
export const PT_NOTE_LABELS = ['Injury Severity', 'Highest Level of Treatment', 'Early Medical Packet & Bills']

// Real total in the EvenUp case file list; the entrance page shows a representative subset.
export const TOTAL_FILE_COUNT = 36

export const caseHeader: CaseHeader = {
  plaintiff: 'Avery Monroe',
  doi: '05/17/2024',
  caseType: 'Motor Vehicle Collision',
  state: 'Florida',
  injurySeverity: 'Serious', // matches the real EvenUp UI header chip
  status: 'Open',
}

// Representative real files (the case has 36 total). Names per docs/ground-truth-avery-monroe.md §5.
export const documents: CaseDoc[] = [
  { name: '01_Florida_Crash_Report' },
  { name: '02_EMS_Record' },
  { name: '03_EMS_Bills' },
  { name: '04_ER_Record_2' },
  { name: '05_ER_Bill' },
  { name: '06_Physical_Therapy_Records' },
  { name: '08_Pain_Management_Records_2' },
  { name: '10_Diagnostic_Imaging_Records_2' },
  { name: '15_Surgical_Consult' },
  { name: '20_Psychotherapy_Records' },
  { name: '22_Prior_Unrelated_Injury_Medical_Bill' },
  { name: '30_Complaint_for_Damages' },
  { name: '31_b_responses_to_interrogatories_to_lone_star' },
  { name: '38_Vehicle_Expert_Report' },
  { name: '39_IME_Report' },
  { name: '44_Deposition_Transcript_Samir_Qureshi' },
]

const f = (x: Omit<SmartField, 'candidates'> & { candidates?: SmartField['candidates'] }): SmartField => ({
  ...x,
  candidates: x.candidates ?? (x.citation ? [{ value: x.value, ...x.citation, authorityRank: 1 }] : []),
})

export const intakeFields: SmartField[] = [
  // --- 8 plain fact fields (all auto_accepted / high, each grounded) ---
  f({ id: 'plaintiff-name', label: 'Plaintiff Name', section: 'Incident', stages: ['intake'], type: 'fact',
      value: 'Avery Monroe', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Driver 1: Avery Monroe (2018 Honda CR-V)' } }),
  f({ id: 'date-of-incident', label: 'Date of Incident', section: 'Incident', stages: ['intake'], type: 'fact',
      value: '05/17/2024, 7:42 PM', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Date/time of crash: 05/17/2024, 19:42' } }),
  f({ id: 'state', label: 'State', section: 'Incident', stages: ['intake'], type: 'fact',
      value: 'Florida', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'I-95 SB at NW 79th St, Miami-Dade County, Florida' } }),
  f({ id: 'case-type', label: 'Case Type', section: 'Incident', stages: ['intake'], type: 'fact',
      value: 'Motor Vehicle Collision', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Crash type: rear-end collision (commercial vehicle)' } }),
  f({ id: 'crash-report-no', label: 'Crash Report #', section: 'Incident', stages: ['intake'], type: 'fact',
      value: '2024-05-17-1942-A79', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.3', snippet: 'Miami-Dade PD Report No. 2024-05-17-1942-A79; Ofc. Rodriguez #4782' } }),
  f({ id: 'defendant-name', label: 'Defendant Name', section: 'Liability', stages: ['intake'], type: 'fact',
      value: 'Lone Star Logistics, LLC (driver: Samir Qureshi)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Driver 2: Samir Qureshi; carrier Lone Star Logistics, LLC' } }),
  f({ id: 'defendant-insurer', label: 'Insurance — Defendant Carrier (BI)', section: 'Insurance', stages: ['intake'], type: 'fact',
      value: 'Great West Casualty Company', status: 'auto_accepted', confidence: 'high',
      citation: { source: '31_b_responses_to_interrogatories_to_lone_star', page: 'p.3', snippet: 'Bodily injury carrier: Great West Casualty Company' } }),
  f({ id: 'defendant-policy-number', label: 'Insurance — Defendant Policy #', section: 'Insurance', stages: ['intake'], type: 'fact',
      value: 'GWC-LSL-2024-001', status: 'auto_accepted', confidence: 'high',
      citation: { source: '31_b_responses_to_interrogatories_to_lone_star', page: 'p.3', snippet: 'Policy No. GWC-LSL-2024-001 (Great West Casualty)' } }),

  // --- table fields ---
  f({ id: 'incident-summary', label: 'Incident Summary', section: 'Incident', stages: ['intake'], type: 'analysis',
      value: 'Rear-end MVC, I-95 SB, Miami-Dade FL, 05/17/2024; commercial tractor-trailer struck plaintiff at 58 mph (no braking 3.1s)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'pp.1-2', snippet: 'Vehicle 2 (Freightliner Cascadia) struck Vehicle 1 from behind; 58 mph, no pre-impact braking' },
      sources: [
        { source: '01_Florida_Crash_Report', page: 'pp.1-2', snippet: 'Vehicle 2 (Freightliner Cascadia) struck Vehicle 1 from behind; 58 mph, no pre-impact braking' },
        { source: '38_Vehicle_Expert_Report', page: 'p.2', snippet: 'ECM data: impact speed 58 mph; no pre-impact braking for 3.1 seconds' },
      ] }),
  f({ id: 'injury-severity', label: 'Injury Severity', section: 'Injury', stages: ['intake', 'investigation'], type: 'analysis',
      value: 'Serious — cervical & lumbar disc bulges, L5-S1 annular tear, right-shoulder Type II SLAP tear; PTSD/MDD/GAD', status: 'auto_accepted', confidence: 'high',
      citation: { source: '04_ER_Record_2', page: 'p.3', snippet: 'Disc bulges cervical/lumbar; annular tear L5-S1; SLAP tear right shoulder' } }),
  f({ id: 'liability-conclusion', label: 'Liability Conclusion', section: 'Liability', stages: ['intake'], type: 'analysis',
      value: 'Defendant at fault (rear-end). Comparative fault ~80/20 (Qureshi/Lone Star) — verify impairment & equipment evidence', status: 'needs_review', confidence: 'medium',
      citation: { source: '44_Deposition_Transcript_Samir_Qureshi', page: 'p.6', snippet: 'Driver impairment (BAC 0.06%, THC+), cell-phone use, brakes overdue; 80/20 split proposed' },
      sources: [
        { source: '44_Deposition_Transcript_Samir_Qureshi', page: 'p.6', snippet: 'Driver impairment (BAC 0.06%, THC+), cell-phone use, brakes overdue; 80/20 split proposed' },
        { source: '01_Florida_Crash_Report', page: 'p.3', snippet: 'Citation issued to Driver 2 for following too closely' },
        { source: '38_Vehicle_Expert_Report', page: 'p.2', snippet: 'Brakes ~9,247 miles overdue; vehicle overloaded ~1,200 lbs above legal weight' },
      ] }),
  f({ id: 'defendant-commercial', label: 'Defendant Commercial Entity', section: 'Liability', stages: ['intake'], type: 'fact', caseSpecific: true,
      value: 'Yes — commercial tractor-trailer (2021 Freightliner Cascadia, 53-ft); Lone Star Logistics, LLC', status: 'auto_accepted', confidence: 'high',
      citation: { source: '31_b_responses_to_interrogatories_to_lone_star', page: 'p.1', snippet: 'Texas LLC, interstate freight; 2021 Freightliner Cascadia, 53-ft trailer' } }),
  f({ id: POLICY_LIMIT_ID, label: 'Insurance — Policy Limit (BI)', section: 'Insurance', stages: ['intake'], type: 'fact',
      value: '$1,000,000 CSL + $5,000,000 umbrella (commercial)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '31_b_responses_to_interrogatories_to_lone_star', page: 'p.3', snippet: '$1,000,000 combined single limit and $5,000,000 umbrella coverage' } }),
  f({ id: POLICY_NUMBER_ID, label: 'Insurance — Plaintiff Policy # (State Farm)', section: 'Insurance', stages: ['intake'], type: 'fact',
      value: 'FL-M524-789-91-611', status: 'conflict', confidence: 'low', citation: null,
      candidates: [
        { value: 'FL-M524-789-91-611', source: '01_Florida_Crash_Report', page: 'p.1', authorityRank: 1,
          snippet: 'Plaintiff vehicle insured by State Farm; Policy No. FL-M524-789-91-611' },
        { value: 'POL-2018-FL-789456', source: '05_ER_Bill', page: 'p.3', authorityRank: 3,
          snippet: 'Insurance ref POL-2018-FL-789456 (State Farm) on file' },
      ] }),
  f({ id: 'highest-treatment', label: 'Highest Level of Treatment', section: 'Injury', stages: ['intake', 'investigation'], type: 'analysis',
      value: 'Interventional — cervical C6-C7 + lumbar epidural steroid injections; ACDF C5-C6 recommended (~$85,000 est., not yet performed)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '08_Pain_Management_Records_2', page: 'p.3', snippet: 'Cervical ESI C6-C7 06/19/2024; ACDF C5-C6 recommended, est. $85,000' } }),
  f({ id: 'sol-expiration', label: 'SOL Expiration', section: 'Incident', stages: ['intake'], type: 'fact',
      value: '05/17/2026 (FL 2-yr SOL, post-2023 HB 837)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'computed from DOI 05/17/2024 (Florida 2-year PI SOL)' } }),
  f({ id: 'prior-injury', label: 'Prior Injury / Bad Fact', section: 'Injury', stages: ['intake'], type: 'analysis', caseSpecific: true,
      value: '08/15/2022 ladder fall (~8 ft): left ankle bimalleolar fracture (ORIF) + grade I concussion. Cervical C5-C6 changes on 05/17/2024 imaging are pre-existing degenerative (age-related)', status: 'needs_review', confidence: 'medium',
      citation: { source: '22_Prior_Unrelated_Injury_Medical_Bill', page: 'p.3', snippet: 'Fall from ladder 08/15/2022; closed bimalleolar fracture left ankle (Weber B), ORIF; grade I concussion' } }),
  f({ id: 'intake-decision', label: 'Intake Decision', section: 'Decision', stages: ['intake'], type: 'analysis',
      value: 'Accept', status: 'auto_accepted', confidence: 'high',
      decision: {
        recommended: 'Accept',
        rationale: 'Strong liability, serious injuries, $1M CSL + $5M umbrella. Red flags: defendant BAC 0.06% + THC; full records pending.',
      },
      citation: { source: '38_Vehicle_Expert_Report', page: 'p.47', snippet: 'Composite: liability strong for plaintiff; coverage adequate; records partial' } }),
]

export const investigationFields: SmartField[] = [
  f({ id: 'crash-report-status', label: 'Police/Crash Report status', section: 'Reports', stages: ['investigation'], type: 'fact',
      value: 'Obtained — complete (Miami-Dade PD #2024-05-17-1942-A79, Ofc. Rodriguez #4782)', status: 'confirmed', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Full crash report on file; supplementals recommended' } }),
  f({ id: 'parties-vehicles', label: 'Parties & Vehicles Index', section: 'Parties', stages: ['investigation'], type: 'fact',
      value: '3 parties: Monroe (Honda CR-V, State Farm), Qureshi (Freightliner), Lone Star Logistics (Great West). Address discrepancies flagged', status: 'needs_review', confidence: 'medium',
      citation: { source: '31_b_responses_to_interrogatories_to_lone_star', page: 'p.1', snippet: 'Defendant address differs between crash report and interrogatory responses' } }),
  f({ id: 'insurance-claim-setup', label: 'Insurance & Claim Setup', section: 'Insurance', stages: ['investigation'], type: 'fact',
      value: 'Defendant: Great West GWC-LSL-2024-001 ($1M CSL + $5M umbrella). Plaintiff: State Farm POL-2018-FL-789456. Claim # & adjuster — not on file, request needed', status: 'needs_review', confidence: 'medium',
      citation: { source: '31_b_responses_to_interrogatories_to_lone_star', page: 'p.3', snippet: 'Carrier Great West Casualty; claim # and adjuster contact pending' } }),
  f({ id: 'media-inventory', label: 'Vehicle Custody & Damage Records', section: 'Evidence', stages: ['investigation'], type: 'fact',
      value: 'Scene photos + defendant dashcam present; tow/impound, repair estimate, total-loss & rental records NOT secured', status: 'missing', confidence: 'low', citation: null }),
  f({ id: 'witness-roster', label: 'Witness Roster & Contactability', section: 'Evidence', stages: ['investigation'], type: 'fact',
      value: '8 eyewitnesses listed (crash report) — contact info absent for all; next step: supplemental sheets', status: 'needs_review', confidence: 'medium',
      citation: { source: '01_Florida_Crash_Report', page: 'pp.3-11', snippet: 'Witnesses #1–#8 identified; no contact details recorded' } }),
  f({ id: 'early-medical-packet', label: 'Early Medical Packet & Bills', section: 'Medical', stages: ['investigation'], type: 'analysis',
      value: 'PT 43 sessions; bills $71,155; 29-day gap (ER 05/17 → first follow-up therapy 06/15) flagged', status: 'auto_accepted', confidence: 'high',
      citation: { source: '06_Physical_Therapy_Records', page: 'p.8', snippet: '43 PT sessions; first session 06/25/2024; ER-to-therapy gap ~29 days' } }),
  f({ id: 'bad-facts', label: 'Bad Facts / Key Facts', section: 'Medical', stages: ['investigation'], type: 'analysis',
      value: 'Prior 2022 ankle fracture + concussion; cervical/lumbar degenerative changes pre-existing (05/17 imaging); IME calls findings mixed aggravation/new; ~29-day care gap; delayed PT (~38 days)', status: 'needs_review', confidence: 'medium',
      citation: { source: '39_IME_Report', page: 'p.38', snippet: 'Degenerative changes may pre-date accident; L5-S1 annular tear the clearest acute finding' },
      sources: [
        { source: '39_IME_Report', page: 'p.38', snippet: 'Degenerative changes may pre-date accident; L5-S1 annular tear the clearest acute finding' },
        { source: '22_Prior_Unrelated_Injury_Medical_Bill', page: 'p.3', snippet: 'Fall from ladder 08/15/2022; bimalleolar ankle fracture (ORIF) + grade I concussion' },
        { source: '04_ER_Record_2', page: 'p.3', snippet: 'Degenerative changes C5-C6 and L4-L5/L5-S1 noted on 05/17/2024 imaging' },
      ] }),
]

export const allFields: SmartField[] = [
  ...intakeFields,
  ...investigationFields.filter((iv) => !intakeFields.some((ik) => ik.id === iv.id)),
]
