import { describe, expect, it } from 'vitest'

import { statisticsHeldBack, statisticsLeftOut, statisticsOmitsLeftOut } from '@/lib/statisticsExcluded'

describe('statistics exclusions', () => {
  it('leaves ads, campaigns, and the prospect list out of the screen', () => {
    expect(statisticsLeftOut).toEqual(['ads', 'campaigns', 'prospects'])
    expect(statisticsOmitsLeftOut({ signups: 0, referrals: 0 })).toBe(true)
    expect(statisticsOmitsLeftOut({ ads: 1 })).toBe(false)
    expect(statisticsHeldBack()).toEqual(['prospects', 'ads', 'referrals'])
  })
})
