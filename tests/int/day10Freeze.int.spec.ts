import { describe, expect, it } from 'vitest'

import { day10Freeze } from '@/lib/day10Freeze'

describe('day 10 freeze', () => {
  it('freezes the Phase E revision and leaves DNS unchanged', () => {
    expect(day10Freeze()).toEqual({
      frozen: true,
      host: 'https://77.113.55.110',
      pushed: false,
      dnsChanged: false,
      switched: false,
    })
  })
})
