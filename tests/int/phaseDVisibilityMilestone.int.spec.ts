import { describe, expect, it } from 'vitest'

import { phaseDVisibilityMilestone } from '@/lib/phaseDVisibilityMilestone'

describe('phase D visibility milestone', () => {
  it('hides a canceled listing and keeps the same URL', () => {
    const check = phaseDVisibilityMilestone()
    expect(check.hidden).toBe(true)
    expect(check.copy).toBe(true)
    expect(check.answers).toBe(true)
    expect(check.offMap).toBe(true)
    expect(check.offSitemap).toBe(true)
    expect(check.samePath).toBe(true)
    expect(check.returns).toBe(true)
  })
})
