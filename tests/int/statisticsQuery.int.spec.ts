import { describe, expect, it } from 'vitest'

import { statisticsLeftOut } from '@/lib/statisticsExcluded'
import { statisticsCountPlan, statisticsQueryCollections } from '@/lib/statisticsQuery'

describe('statistics query', () => {
  it('reads the record collections and leaves the held-back lists out', () => {
    const collections = statisticsQueryCollections()
    expect(collections).toEqual([
      'listings',
      'users',
      'subscriptions',
      'alerts',
      'favorites',
      'contact-messages',
      'referrals',
    ])
    expect(statisticsCountPlan.find((item) => item.field === 'activeSubscriptions')?.where).toEqual({
      status: { equals: 'active' },
    })
    expect(statisticsLeftOut.every((key) => !collections.includes(key))).toBe(true)
  })
})
