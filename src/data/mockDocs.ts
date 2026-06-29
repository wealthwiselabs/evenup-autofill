// Believable (but illustrative) document pages for the source-review panel.
// We have no real document store — these bodies are fabricated per document
// "style", with the field's actual cited snippet inserted and highlighted in
// context so a reviewer can scroll the surrounding text.

export interface DocParagraph {
  text: string
  cited?: boolean
}
export interface DocPageContent {
  header: string
  paragraphs: DocParagraph[]
}

type DocStyle = 'crash' | 'deposition' | 'interrogatory' | 'clinical' | 'ime' | 'complaint' | 'generic'

function styleOf(source: string): DocStyle {
  const s = source.toLowerCase()
  if (s.includes('crash_report')) return 'crash'
  if (s.includes('deposition')) return 'deposition'
  if (s.includes('interrogator')) return 'interrogatory'
  if (s.includes('ime')) return 'ime'
  if (s.includes('complaint')) return 'complaint'
  if (/ems|er_|er_bill|pain|therapy|imaging|psychotherapy|surgical|anesthesia|medical|orthopedic|record/.test(s))
    return 'clinical'
  return 'generic'
}

const TEMPLATES: Record<DocStyle, { header: string; lead: string[]; trail: string[] }> = {
  crash: {
    header: 'FLORIDA TRAFFIC CRASH REPORT — OFFICER NARRATIVE',
    lead: [
      'Agency: Miami-Dade Police Department. Report No. 2024-05-17-1942-A79. Reporting Officer: M. Rodriguez (#4782).',
      'On 05/17/2024 at approximately 1942 hours, units were dispatched to I-95 Southbound at NW 79th Street regarding a two-vehicle collision with reported injuries.',
      'Vehicle 1 (2018 Honda CR-V, operator A. Monroe) was slowing for construction-related congestion in the center lane. Vehicle 2 (2021 Freightliner Cascadia tractor-trailer, operator S. Qureshi) was traveling in the same lane to the rear.',
      'Roadway surface was dry; lighting was dusk. Posted speed was 65 mph; an active construction advisory reduced the effective flow of traffic.',
    ],
    trail: [
      'Vehicle 1 sustained severe rear-end damage with airbag deployment and rotated counterclockwise into the center barrier wall.',
      'EMS transported the operator of Vehicle 1 to Jackson Memorial Hospital. The operator of Vehicle 2 declined transport at the scene.',
      'Witness statements were collected on the supplemental witness sheet. Photographs were taken and entered into evidence.',
    ],
  },
  deposition: {
    header: 'DEPOSITION TRANSCRIPT — VOLUME I',
    lead: [
      'Q.  You understand you are under oath today?',
      'A.  Yes.',
      'Q.  Directing your attention to the afternoon of May 17, 2024 — describe your delivery schedule that day.',
      'A.  I was running behind. I had two more stops before the yard.',
      'Q.  Were you aware of the construction advisory on I-95 southbound?',
      'A.  I saw it, but traffic was still moving when I came up on it.',
    ],
    trail: [
      'Q.  When did you first apply your brakes?',
      "A.  It happened fast. I don't think I got to them in time.",
      "Q.  You're aware the vehicle's ECM recorded no braking for 3.1 seconds before impact?",
      'A.  That is what the report says.',
    ],
  },
  interrogatory: {
    header: "DEFENDANT'S RESPONSES TO PLAINTIFF'S FIRST INTERROGATORIES",
    lead: [
      'INTERROGATORY NO. 1: Identify the owner and operator of the commercial vehicle involved in the subject incident.',
      'RESPONSE: The vehicle is owned by Lone Star Logistics, LLC, a Texas limited liability company engaged in interstate freight transportation, and was operated by its employee, Samir Qureshi.',
      'INTERROGATORY NO. 7: State all liability insurance coverage applicable to the incident, including carrier, policy number, and limits.',
    ],
    trail: [
      'RESPONSE (cont.): Coverage is subject to a reservation of rights as stated in correspondence dated June 3, 2024.',
      'INTERROGATORY NO. 9: Identify all maintenance and inspection records for the subject tractor-trailer.',
      'RESPONSE: Responsive records are being collected and will be produced subject to objection.',
    ],
  },
  clinical: {
    header: 'CLINICAL RECORD — JACKSON MEMORIAL HOSPITAL',
    lead: [
      'Patient: Avery Monroe. Date of service: 05/17/2024. Mechanism: high-speed rear-end motor vehicle collision.',
      'Chief complaint: neck and lower-back pain, headache, and right shoulder pain following the collision.',
      'Examination: cervical paraspinal tenderness with reduced range of motion; positive Spurling on the right. Distal neurovascular status intact.',
    ],
    trail: [
      'Imaging ordered: CT head (negative for acute hemorrhage); cervical and lumbar radiographs.',
      'Plan: analgesia and muscle relaxant; referral to pain management and orthopedics; return precautions reviewed.',
      'Disposition: discharged in stable condition with written follow-up instructions.',
    ],
  },
  ime: {
    header: 'INDEPENDENT MEDICAL EXAMINATION — REPORT OF FINDINGS',
    lead: [
      'Examinee: Avery Monroe. Examination performed at the request of the defense.',
      'Records reviewed: emergency-department records, diagnostic imaging, pain-management and therapy notes, and prior medical history.',
      'History: the examinee reports persistent cervical and lumbar pain with intermittent right shoulder symptoms since the date of loss.',
    ],
    trail: [
      'In my opinion, the lumbar annular tear at L5-S1 is the finding most consistent with an acute traumatic etiology.',
      'Apportionment between pre-existing degenerative change and acute injury is addressed in the body of this report.',
    ],
  },
  complaint: {
    header: 'COMPLAINT FOR DAMAGES',
    lead: [
      'Plaintiff, AVERY MONROE, by and through undersigned counsel, sues Defendants and alleges as follows:',
      'COUNT I — NEGLIGENCE. At all material times, the Defendant operator owed a duty to operate the commercial vehicle with reasonable care.',
    ],
    trail: [
      'As a direct and proximate result of the Defendants’ negligence, Plaintiff suffered bodily injury and resulting pain and suffering.',
      'WHEREFORE, Plaintiff demands judgment for damages, costs, and such further relief as the Court deems just and proper.',
    ],
  },
  generic: {
    header: 'CASE DOCUMENT',
    lead: ['The following excerpt is drawn from the case record relevant to this field.'],
    trail: ['Additional pages are available in the full record.'],
  },
}

// Document-type taxonomy + a keyword classifier (drives the New Case "detect types" step).
export const DOC_TYPES = [
  'Police / Crash Report',
  'EMS / Pre-hospital Record',
  'Emergency / ER Record',
  'Medical Bill',
  'Diagnostic Imaging',
  'Pain Management Record',
  'Physical Therapy / Treatment Note',
  'Psychotherapy Record',
  'Surgical / Orthopedic Record',
  'Expert Report',
  'IME Report',
  'Deposition Transcript',
  'Interrogatory Responses',
  'Complaint / Pleading',
  'Prior Medical Record',
  'Other',
]

const TYPE_RULES: [RegExp, string][] = [
  [/crash_report/i, 'Police / Crash Report'],
  [/deposition/i, 'Deposition Transcript'],
  [/interrogator/i, 'Interrogatory Responses'],
  [/ime/i, 'IME Report'],
  [/complaint/i, 'Complaint / Pleading'],
  [/ems/i, 'EMS / Pre-hospital Record'],
  [/_bill/i, 'Medical Bill'],
  [/er_record|er_/i, 'Emergency / ER Record'],
  [/pain/i, 'Pain Management Record'],
  [/therapy/i, 'Physical Therapy / Treatment Note'],
  [/imaging/i, 'Diagnostic Imaging'],
  [/psychotherapy/i, 'Psychotherapy Record'],
  [/surgical|orthopedic/i, 'Surgical / Orthopedic Record'],
  [/expert/i, 'Expert Report'],
  [/prior/i, 'Prior Medical Record'],
]

export function classifyDoc(source: string): { type: string; confidence: number } {
  const match = TYPE_RULES.find(([re]) => re.test(source))
  let sum = 0
  for (let i = 0; i < source.length; i++) sum += source.charCodeAt(i)
  // deterministic confidence: high for a keyword match, lower otherwise
  return match ? { type: match[1], confidence: 90 + (sum % 9) } : { type: 'Other', confidence: 68 + (sum % 14) }
}

export function buildDocPage(source: string, citedSnippet: string): DocPageContent {
  const t = TEMPLATES[styleOf(source)]
  return {
    header: t.header,
    paragraphs: [...t.lead.map((text) => ({ text })), { text: citedSnippet, cited: true }, ...t.trail.map((text) => ({ text }))],
  }
}
