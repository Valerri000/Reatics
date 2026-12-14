export type KeptAuditRow = {
  time: string
  actor: string | null
  action: string
  target: string
}

export function deletionRequest(input: { userId: number; messages: { id: number }[]; audit: KeptAuditRow[] }) {
  return {
    profile: null,
    messages: [] as { id: number }[],
    audit: input.audit.map((row) => ({
      time: row.time,
      actor: null,
      action: row.action,
      target: row.target,
    })),
    stripe: 'kept' as const,
  }
}
