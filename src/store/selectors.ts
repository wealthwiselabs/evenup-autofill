import type { SmartField, Stage } from '../data/types'

export const cleanFieldCount = (fields: SmartField[]): number =>
  fields.filter((f) => f.status === 'auto_accepted').length

export const needsReviewCount = (fields: SmartField[]): number =>
  fields.filter((f) => f.status === 'needs_review' || f.status === 'conflict' || f.status === 'missing').length

export const fieldsForStage = (fields: SmartField[], stage: Stage): SmartField[] =>
  fields.filter((f) => f.stages.includes(stage))

const FLAGGED = new Set(['conflict', 'needs_review', 'missing'])
export const sortNeedsFirst = (fields: SmartField[]): SmartField[] =>
  [...fields].sort((a, b) => Number(FLAGGED.has(b.status)) - Number(FLAGGED.has(a.status)))

export const groupBySection = (fields: SmartField[]): Record<string, SmartField[]> => {
  const out: Record<string, SmartField[]> = {}
  for (const field of fields) (out[field.section] ??= []).push(field)
  return out
}
