import { describe, expect, it } from 'vitest'

import { phaseDPlansMilestone } from '@/lib/phaseDPlansMilestone'

describe('phase D plans milestone', () => {
  it('prices both paid plans at $129 and refuses a stored card', () => {
    const check = phaseDPlansMilestone()
    expect(check.brokerCents).toBe(12900)
    expect(check.ownerCents).toBe(12900)
    expect(check.brokerCheckout).toBe(true)
    expect(check.ownerCheckout).toBe(true)
    expect(check.testCard).toBe(true)
    expect(check.liveCard).toBe(true)
    expect(check.storesCard).toBe(false)
  })
})
