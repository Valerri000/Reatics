import { describe, expect, it } from 'vitest'

import { applyQueueAction, canWorkQueues, queueActions } from '@/lib/listingQueue'

describe('listing queue', () => {
  it('lets a moderator or an owner approve, edit, or delete', () => {
    expect(queueActions).toEqual(['approve', 'edit', 'delete'])
    expect(canWorkQueues({ adminRole: 'moderator' })).toBe(true)
    expect(canWorkQueues({ adminRole: 'owner' })).toBe(true)
    expect(canWorkQueues({ adminRole: 'content-manager' })).toBe(false)
    const listing = { id: 4, slug: '201-n-brand', approved: false }
    expect(applyQueueAction('approve', listing).approved).toBe(true)
    expect(applyQueueAction('edit', listing).edited).toBe(true)
    expect(applyQueueAction('delete', listing).deleted).toBe(true)
  })
})
