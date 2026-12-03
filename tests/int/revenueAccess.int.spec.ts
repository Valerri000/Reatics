import { describe, expect, it } from 'vitest'

import { canReadRevenue } from '@/lib/revenueAccess'

describe('revenue access', () => {
  it('leaves the report with the owner', () => {
    expect(canReadRevenue({ adminRole: 'owner' })).toBe(true)
    expect(canReadRevenue({ adminRole: 'content-manager' })).toBe(false)
    expect(canReadRevenue({ adminRole: 'moderator' })).toBe(false)
    expect(canReadRevenue(null)).toBe(false)
  })
})
