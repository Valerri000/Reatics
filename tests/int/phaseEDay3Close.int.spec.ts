import { describe, expect, it } from 'vitest'

import { phaseEDay3Close } from '@/lib/phaseEDay3Close'

describe('phase E day 3 close', () => {
  it('closes the day with the old site still up', () => {
    expect(phaseEDay3Close()).toEqual({
      mapped: true,
      counted: true,
      held: true,
      frame: true,
    })
  })
})
