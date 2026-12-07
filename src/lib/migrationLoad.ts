export function loadMigratedRows(input: { exportPresent: boolean; reviewAccepted: boolean; rows: number }) {
  if (!input.reviewAccepted) return { loaded: 0, reason: 'review' as const }
  if (!input.exportPresent) return { loaded: 0, reason: 'export' as const }
  return { loaded: 0, reason: 'draft' as const, held: input.rows }
}

export function searchRowsFromImport() {
  return [] as const
}
