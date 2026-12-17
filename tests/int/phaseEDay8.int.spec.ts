import { describe, expect, it } from 'vitest'

import { phaseEDay8Check, phaseEDay8Results } from '@/lib/phaseEDay8'

describe('phase E day 8', () => {
  it('records the restore and the mail checks', () => {
    expect(phaseEDay8Check()).toEqual({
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

  it('keeps mail on the open list when the mailbox is not connected', () => {
    const open = phaseEDay8Results({})
      .filter((result) => !result.passed)
      .map((result) => result.id)
    expect(open).toEqual(['password', 'contact'])
  })
})
