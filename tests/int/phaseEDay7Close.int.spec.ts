import { describe, expect, it } from 'vitest'

import { phaseEDay7Close } from '@/lib/phaseEDay7Close'

describe('phase E day 7 close', () => {
  it('closes the passed checks and keeps the open list', () => {
    expect(phaseEDay7Close()).toEqual({
      editor: true,
      seeker: true,
      broker: true,
      redirects: true,
      frames: true,
      open: 'broker-hide,redirect-list',
    })
  })
})
