import { describe, expect, it } from 'vitest'

import { phaseDWizardMilestone } from '@/lib/phaseDWizardMilestone'

describe('phase D wizard milestone', () => {
  it('holds a new listing off the map and asks why it is removed', () => {
    const check = phaseDWizardMilestone()
    expect(check.opens).toBe(true)
    expect(check.seeker).toBe(false)
    expect(check.held).toBe(true)
    expect(check.reasons).toEqual(['leased', 'lost', 'withdrawn'])
    expect(check.lease).toBe(false)
  })
})
