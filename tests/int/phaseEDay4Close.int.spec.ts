import { describe, expect, it } from 'vitest'

import { phaseEDay4Close } from '@/lib/phaseEDay4Close'

describe('phase E day 4 close', () => {
  it('closes the statistics screen without adding ads or a prospect list', () => {
    expect(phaseEDay4Close()).toEqual({
      counted: true,
      owner: true,
      money: true,
      omitted: true,
      frame: true,
    })
  })
})
