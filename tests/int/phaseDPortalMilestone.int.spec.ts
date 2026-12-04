import { describe, expect, it } from 'vitest'

import { phaseDPortalMilestone } from '@/lib/phaseDPortalMilestone'

describe('phase D portal milestone', () => {
  it('keeps portal, coupon, refund, and comped behavior in test mode', () => {
    const check = phaseDPortalMilestone()
    expect(check.updatesCard).toBe(true)
    expect(check.cancels).toBe(true)
    expect(check.receipts).toBe(true)
    expect(check.session).toBe(true)
    expect(check.coupon).toBe('SAVE10')
    expect(check.ownerRefund).toBe(true)
    expect(check.memberRefund).toBe(false)
    expect(check.comped).toBe(true)
    expect(check.compedVisible).toBe(true)
  })
})
