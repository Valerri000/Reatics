import { describe, expect, it } from 'vitest'

import { phaseDAdmin, phaseDFrozen, phaseDPushed, phaseDStaging, phaseEStarts } from '@/lib/phaseDFreeze'

describe('phase D freeze', () => {
  it('keeps the revision local', () => {
    expect(phaseDFrozen).toBe(true)
    expect(phaseDPushed).toBe(false)
    expect(phaseDStaging).toBe('https://18.118.84.127')
    expect(phaseDAdmin).toBe('https://18.118.84.127/admin')
    expect(phaseEStarts).toBe('after this review is accepted')
  })
})
