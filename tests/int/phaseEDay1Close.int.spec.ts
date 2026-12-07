import { describe, expect, it } from 'vitest'

import { phaseEDay1Close } from '@/lib/phaseEDay1Close'

describe('phase E day 1 close', () => {
  it('ends the day with no search row', () => {
    expect(phaseEDay1Close()).toEqual({
      ready: true,
      held: true,
      walked: true,
    })
  })
})
