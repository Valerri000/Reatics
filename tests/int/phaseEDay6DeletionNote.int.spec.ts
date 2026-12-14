import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { deletionRequest } from '@/lib/securityDeletion'

describe('phase E day 6 deletion note', () => {
  it('records that fraud and billing rows stay without the person', () => {
    const note = readFileSync('docs/phase-e-day-6-deletion.md', 'utf8')
    const result = deletionRequest({
      userId: 12,
      messages: [{ id: 4 }],
      audit: [{ time: '2026-12-14T16:00:00.000Z', actor: '12', action: 'delete', target: 'users/12' }],
    })
    expect(note).toContain('removes the person\'s profile and their messages')
    expect(note).toContain('Stripe keeps its own billing records.')
    expect(result.audit[0]?.actor).toBeNull()
    expect(result.stripe).toBe('kept')
  })
})
