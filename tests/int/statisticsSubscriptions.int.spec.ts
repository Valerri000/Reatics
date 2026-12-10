import { describe, expect, it } from 'vitest'

import { countActiveSubscriptions } from '@/lib/statisticsSubscriptions'

describe('statistics subscriptions', () => {
  it('counts active subscription records and skips the rest', () => {
    expect(countActiveSubscriptions([])).toBe(0)
    expect(
      countActiveSubscriptions([{ status: 'active' }, { status: 'active' }, { status: 'canceled' }, { status: null }]),
    ).toBe(2)
  })
})
