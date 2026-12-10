import { describe, expect, it } from 'vitest'

import { accountLinks } from '@/lib/access'

describe('statistics menu', () => {
  it('shows the statistics link to an owner only', () => {
    const owner = accountLinks({ id: 7, email: 'admin@example.com', adminRole: 'owner' })
    const manager = accountLinks({ id: 8, email: 'manager@example.com', adminRole: 'content-manager' })
    const moderator = accountLinks({ id: 9, email: 'moderator@example.com', adminRole: 'moderator' })
    const member = accountLinks({ id: 6, email: 'coworking@example.com', role: 'coworking', verified: true })
    expect(owner.some((link) => link.href === '/statistics' && link.label === 'Statistics')).toBe(true)
    expect(manager.some((link) => link.href === '/statistics')).toBe(false)
    expect(moderator.some((link) => link.href === '/statistics')).toBe(false)
    expect(member.some((link) => link.href === '/statistics')).toBe(false)
  })
})
