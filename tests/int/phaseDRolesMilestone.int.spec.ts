import { describe, expect, it } from 'vitest'

import { phaseDRolesMilestone } from '@/lib/phaseDRolesMilestone'

describe('phase D roles milestone', () => {
  it('registers the five roles and keeps the DRE and referral rules', () => {
    const check = phaseDRolesMilestone()
    expect(check.roles).toEqual(['space-seeker', 'broker', 'owner', 'broker-owner', 'coworking'])
    expect(check.seekerFree).toBe(true)
    expect(check.brokerDre).toBe(true)
    expect(check.seekerSkipsDre).toBe(true)
    expect(check.coworkingReferral).toBe(true)
  })
})
