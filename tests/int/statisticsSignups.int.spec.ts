import { describe, expect, it } from 'vitest'

import { countSignups } from '@/lib/statisticsSignups'

describe('statistics sign-ups', () => {
  it('counts account records and an empty list', () => {
    expect(countSignups([])).toBe(0)
    expect(countSignups([{}, {}, {}])).toBe(3)
  })
})
