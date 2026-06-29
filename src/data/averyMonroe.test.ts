import { describe, expect, it } from 'vitest'
import {
  allFields, documents, intakeFields, TOTAL_FILE_COUNT,
  PT_NOTE_UPDATED_IDS, POLICY_NUMBER_ID,
} from './averyMonroe'

const byStatus = (fields: typeof intakeFields, s: string) => fields.filter((f) => f.status === s)

describe('Avery Monroe mock data (source-grounded)', () => {
  it('surfaces exactly 18 intake fields with the demo-critical status split', () => {
    expect(intakeFields).toHaveLength(18)
    expect(byStatus(intakeFields, 'auto_accepted')).toHaveLength(15)
    expect(byStatus(intakeFields, 'needs_review')).toHaveLength(2)
    expect(byStatus(intakeFields, 'conflict')).toHaveLength(1)
  })

  it('lists representative real documents and records the real total of 36 files', () => {
    expect(TOTAL_FILE_COUNT).toBe(36)
    expect(documents.length).toBeGreaterThanOrEqual(12)
    const names = documents.map((d) => d.name)
    expect(names).toContain('01_Florida_Crash_Report')
    expect(names).toContain('31_b_responses_to_interrogatories_to_lone_star')
    expect(names).not.toContain('Declarations_Page') // does not exist in the real case file set
  })

  it('SOL reflects the real 2-year Florida statute (05/17/2026, not 2028)', () => {
    const sol = intakeFields.find((f) => f.id === 'sol-expiration')!
    expect(sol.value).toContain('05/17/2026')
  })

  it('models the policy-number conflict as the plaintiff State Farm policy with two ranked candidates', () => {
    const conflict = intakeFields.find((f) => f.id === POLICY_NUMBER_ID)!
    expect(conflict.status).toBe('conflict')
    expect(conflict.candidates).toHaveLength(2)
    const a = conflict.candidates.find((c) => c.authorityRank === 1)!
    expect(a.value).toBe('FL-M524-789-91-611')
    expect(a.source).toBe('01_Florida_Crash_Report')
    const b = conflict.candidates.find((c) => c.authorityRank === 3)!
    expect(b.source).toBe('05_ER_Bill') // real source is the ER bill, not 04_ER_Record_2
  })

  it('every non-missing, non-conflict field carries a citation source', () => {
    for (const f of allFields) {
      if (f.status === 'missing' || f.status === 'conflict') continue
      expect(f.citation, `${f.id} needs a citation`).not.toBeNull()
    }
  })

  it('all PT-note-updated ids exist in the seed data', () => {
    for (const id of PT_NOTE_UPDATED_IDS) {
      expect(allFields.find((f) => f.id === id), `missing ${id}`).toBeTruthy()
    }
  })
})
