import { describe, expect, it } from 'vitest'

import { deletionRequest } from '@/lib/securityDeletion'

describe('security deletion', () => {
  it('removes the profile and messages and clears the actor on a kept audit row', () => {
    const result = deletionRequest({
      userId: 12,
      messages: [{ id: 4 }],
      audit: [{ time: '2026-12-14T16:00:00.000Z', actor: '12', action: 'sign-in', target: 'users/12' }],
    })
    expect(result.profile).toBeNull()
    expect(result.messages).toEqual([])
    expect(result.audit).toEqual([
      { time: '2026-12-14T16:00:00.000Z', actor: null, action: 'sign-in', target: 'users/12' },
    ])
    expect(result.stripe).toBe('kept')
  })
})
