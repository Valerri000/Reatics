export const phaseDReviewRecord = {
  walked: true,
  corrections: [] as const,
}

export function phaseDReviewAccepted(record: { walked: boolean; corrections: readonly string[] } = phaseDReviewRecord) {
  return record.walked === true && record.corrections.length === 0
}

export function importGate(record: { walked: boolean; corrections: readonly string[] } = phaseDReviewRecord) {
  if (!record.walked) return { open: false as const, reason: 'review' as const }
  if (record.corrections.length > 0) return { open: false as const, reason: 'correction' as const }
  return { open: true as const, reason: 'clear' as const }
}
