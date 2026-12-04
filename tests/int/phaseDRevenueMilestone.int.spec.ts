import { describe, expect, it } from 'vitest'

import { phaseDRevenueMilestone } from '@/lib/phaseDRevenueMilestone'

describe('phase D revenue milestone', () => {
  it('lets the owner read the test-mode revenue report', () => {
    const check = phaseDRevenueMilestone()
    expect(check.owner).toBe(true)
    expect(check.manager).toBe(false)
    expect(check.source).toBe('stripe')
    expect(check.newSubscriptions).toBe(3)
    expect(check.activeSubscriptions).toBe(3)
    expect(check.churn).toBe(1)
    expect(check.grossCharges).toBe(51600)
    expect(check.refunds).toBe(12900)
    expect(check.couponDiscounts).toBe(2000)
    expect(check.compedAccounts).toBe(1)
  })
})
