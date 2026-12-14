import { describe, expect, it } from 'vitest'

import { auditEntry, auditEntryFields } from '@/lib/securityAuditEntry'

describe('security audit entry', () => {
  it('keeps the time, the actor, the action, and the target', () => {
    expect(auditEntryFields).toEqual(['time', 'actor', 'action', 'target'])
    expect(
      auditEntry({ time: '2026-12-14T16:00:00.000Z', actor: '7', action: 'sign-in', target: 'users/7' }),
    ).toEqual({
      time: '2026-12-14T16:00:00.000Z',
      actor: '7',
      action: 'sign-in',
      target: 'users/7',
    })
  })
})
