import { beforeEach, describe, expect, it } from 'vitest'
import { useCaseStore } from './useCaseStore'
import { cleanFieldCount, fieldsForStage, needsReviewCount, sortNeedsFirst } from './selectors'
import { POLICY_LIMIT_ID, POLICY_NUMBER_ID } from '../data/averyMonroe'

beforeEach(() => useCaseStore.getState().reset())

describe('selectors', () => {
  it('cleanFieldCount counts auto_accepted only', () => {
    const fields = fieldsForStage(useCaseStore.getState().fields, 'intake')
    expect(cleanFieldCount(fields)).toBe(15)
  })
  it('needsReviewCount counts needs_review + conflict + missing', () => {
    const fields = fieldsForStage(useCaseStore.getState().fields, 'intake')
    expect(needsReviewCount(fields)).toBe(3)
  })
  it('sortNeedsFirst puts flagged rows before calm rows', () => {
    const fields = fieldsForStage(useCaseStore.getState().fields, 'intake')
    const sorted = sortNeedsFirst(fields)
    const firstCalm = sorted.findIndex((x) => x.status === 'auto_accepted')
    const lastFlagged = sorted.map((x) => x.status).lastIndexOf('needs_review')
    expect(lastFlagged).toBeLessThan(firstCalm)
  })
})

describe('store actions', () => {
  it('confirmField flips a row to confirmed and drops the clean count', () => {
    const before = cleanFieldCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))
    useCaseStore.getState().confirmField(POLICY_LIMIT_ID)
    const after = cleanFieldCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))
    expect(after).toBe(before - 1) // 15 -> 14, the demo-critical transition
    expect(useCaseStore.getState().fields.find((x) => x.id === POLICY_LIMIT_ID)!.status).toBe('confirmed')
  })

  it('bulkApprove reads 14 after Policy Limit is confirmed, then clears all clean fields', () => {
    useCaseStore.getState().confirmField(POLICY_LIMIT_ID)
    const remaining = cleanFieldCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))
    expect(remaining).toBe(14)
    useCaseStore.getState().bulkApprove()
    const after = cleanFieldCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))
    expect(after).toBe(0)
    // flagged rows are untouched
    expect(needsReviewCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))).toBe(3)
  })

  it('resolveConflict sets the chosen value and confirms the row', () => {
    useCaseStore.getState().resolveConflict(POLICY_NUMBER_ID, 'FL-M524-789-91-611')
    const field = useCaseStore.getState().fields.find((x) => x.id === POLICY_NUMBER_ID)!
    expect(field.status).toBe('confirmed')
    expect(field.value).toBe('FL-M524-789-91-611')
  })

  it('advanceStage moves to investigation and sets justAdvanced', () => {
    useCaseStore.getState().advanceStage()
    expect(useCaseStore.getState().currentStage).toBe('investigation')
    expect(useCaseStore.getState().justAdvanced).toBe(true)
  })

  it('applyPtNote badges ONLY the 3 treatment/impact fields', () => {
    useCaseStore.getState().applyPtNote()
    const updated = useCaseStore.getState().fields.filter((x) => x.updated).map((x) => x.id).sort()
    expect(updated).toEqual(['early-medical-packet', 'highest-treatment', 'injury-severity'])
    // policy + liability untouched
    expect(useCaseStore.getState().fields.find((x) => x.id === POLICY_NUMBER_ID)!.updated).toBeFalsy()
    expect(useCaseStore.getState().fields.find((x) => x.id === 'liability-conclusion')!.updated).toBeFalsy()
  })

  it('runAutofill marks autofill complete', () => {
    useCaseStore.getState().runAutofill()
    expect(useCaseStore.getState().autofillComplete).toBe(true)
  })
})
