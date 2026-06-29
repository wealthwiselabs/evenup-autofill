export type Status = 'auto_accepted' | 'needs_review' | 'conflict' | 'missing' | 'confirmed'
export type Conf = 'high' | 'medium' | 'low'
export type Stage = 'intake' | 'investigation'

export interface Candidate {
  value: string
  source: string
  page: string
  authorityRank: number // lower = higher authority; 1 is highest
  snippet: string
}

export interface Citation {
  source: string
  page: string
  snippet: string
}

export interface SmartField {
  id: string
  label: string
  section: string
  stages: Stage[] // a field can surface in more than one stage (e.g. carried facts)
  type: 'fact' | 'analysis'
  value: string
  status: Status
  confidence: Conf
  candidates: Candidate[] // 1 normally; 2+ when conflict
  citation: Citation | null // null only for missing/conflict-unresolved rows
  sources?: Citation[] // multiple supporting documents (drives the source-panel accordion)
  // When set, the field is a structured decision verdict (value = chosen verdict) rather than free text.
  decision?: { recommended: string; rationale: string }
  caseSpecific?: boolean
  updated?: boolean // set by the PT-note smart trigger (moment 6)
}

export interface CaseDoc {
  name: string // verbatim document name, e.g. "01_Florida_Crash_Report"
}

export interface CaseHeader {
  plaintiff: string
  doi: string
  caseType: string
  state: string
  injurySeverity: string
  status: string
}
