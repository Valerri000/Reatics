import { describe, expect, it } from 'vitest'

import { phaseEDay5Close } from '@/lib/phaseEDay5Close'

describe('phase E day 5 close', () => {
  it('closes the day with the editor guide ready', () => {
    expect(phaseEDay5Close()).toEqual({
      guide: true,
      shots: true,
      midday: true,
      match: true,
      frame: true,
    })
  })
})
