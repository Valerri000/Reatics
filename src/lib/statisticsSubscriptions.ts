export function countActiveSubscriptions(rows: readonly { status?: string | null }[]) {
  return rows.filter((row) => row.status === 'active').length
}
