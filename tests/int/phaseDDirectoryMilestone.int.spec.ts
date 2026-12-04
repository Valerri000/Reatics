import { describe, expect, it } from 'vitest'

import { phaseDDirectoryMilestone } from '@/lib/phaseDDirectoryMilestone'

describe('phase D directory milestone', () => {
  it('opens both dashboards and lists only a validated broker on an active plan', () => {
    const check = phaseDDirectoryMilestone()
    expect(check.seeker).toBe(true)
    expect(check.broker).toBe(true)
    expect(check.listed).toBe(true)
    expect(check.unvalidated).toBe(false)
    expect(check.inactive).toBe(false)
  })
})
