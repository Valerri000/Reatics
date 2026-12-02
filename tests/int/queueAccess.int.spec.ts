import { describe, expect, it } from 'vitest'

import { moderatorQueueOnly } from '@/lib/queueAccess'

describe('queue billing', () => {
  it('lets a moderator work the queues and leaves billing with the owner', () => {
    expect(moderatorQueueOnly({ adminRole: 'moderator' })).toBe(true)
    expect(moderatorQueueOnly({ adminRole: 'owner' })).toBe(false)
    expect(moderatorQueueOnly({ adminRole: 'content-manager' })).toBe(false)
  })
})
