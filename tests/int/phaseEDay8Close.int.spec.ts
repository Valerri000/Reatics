import { describe, expect, it } from 'vitest'

import { phaseEDay8Close } from '@/lib/phaseEDay8Close'

describe('phase E day 8 close', () => {
  it('closes the restore and the mail checks', () => {
    expect(phaseEDay8Close()).toEqual({
      listing: true,
      page: true,
      match: true,
      production: true,
      password: true,
      contact: true,
      screen: true,
      open: '',
    })
  })
})
