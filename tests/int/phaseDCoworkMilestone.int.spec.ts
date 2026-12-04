import { describe, expect, it } from 'vitest'

import { phaseDCoworkMilestone } from '@/lib/phaseDCoworkMilestone'

describe('phase D coworking milestone', () => {
  it('keeps coworking up and stores an inquiry as a referral', () => {
    const check = phaseDCoworkMilestone()
    expect(check.stays).toBe(true)
    expect(check.unpublished).toBe(true)
    expect(check.revoked).toBe(true)
    expect(check.status).toBe('received')
    expect(check.fee).toBe(10)
    expect(check.charge).toBe(false)
    expect(check.hides).toBe(true)
  })
})
