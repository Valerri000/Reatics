export const auditEntryFields = ['time', 'actor', 'action', 'target'] as const

export function auditEntry(input: { time: string; actor: string | null; action: string; target: string }) {
  return {
    time: input.time,
    actor: input.actor,
    action: input.action,
    target: input.target,
  }
}
