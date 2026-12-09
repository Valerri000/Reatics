import { describe, expect, it } from 'vitest'

import { phaseEDay2Close } from '@/lib/phaseEDay2Close'

describe('phase E day 2 close', () => {
  it('ends the day with the map ready and no search row', () => {
    expect(phaseEDay2Close()).toEqual({
      mapped: true,
      held: true,
      written: true,
      frame: true,
    })
  })
})
