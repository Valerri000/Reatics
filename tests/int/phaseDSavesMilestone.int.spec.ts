import { describe, expect, it } from 'vitest'

import { phaseDSavesMilestone } from '@/lib/phaseDSavesMilestone'

describe('phase D saves milestone', () => {
  it('saves a folder, limits a share to five people, and accepts the alert lengths', () => {
    const check = phaseDSavesMilestone()
    expect(check.folder).toBe(true)
    expect(check.signedIn).toBe(true)
    expect(check.signedOut).toBe(false)
    expect(check.five).toBe(true)
    expect(check.overLimit).toBe(true)
    expect(check.months).toEqual([1, 3, 6, 12])
    expect(check.weekly).toBe(true)
  })
})
