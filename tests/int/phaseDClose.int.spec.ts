import { describe, expect, it } from 'vitest'

import { phaseDClose } from '@/lib/phaseDClose'

describe('phase D close', () => {
  it('freezes the milestone and leaves Phase E waiting', () => {
    const close = phaseDClose()
    expect(close.frozen).toBe(true)
    expect(close.pushed).toBe(false)
    expect(close.milestone).toBe(true)
    expect(close.openCount).toBe(10)
    expect(close.walk).toEqual(['sign up', 'dashboard', 'add-listing wizard'])
    expect(close.phaseE).toBe('after this review is accepted')
  })
})
