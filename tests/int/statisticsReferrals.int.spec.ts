import { describe, expect, it } from 'vitest'

import { countReferrals } from '@/lib/statisticsReferrals'

describe('statistics referrals', () => {
  it('counts coworking referral records and an empty list', () => {
    expect(countReferrals([])).toBe(0)
    expect(countReferrals([{}])).toBe(1)
  })
})
