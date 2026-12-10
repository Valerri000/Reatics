import { describe, expect, it } from 'vitest'

import { revenueReport, revenueSample } from '@/lib/revenueReport'
import { statisticsSource } from '@/lib/statisticsSource'

describe('statistics source', () => {
  it('counts Reatics records and leaves money on the revenue report', () => {
    expect(statisticsSource()).toEqual({
      records: 'reatics',
      money: 'revenue-report',
      accounting: 'stripe',
    })
    expect(revenueReport(revenueSample).source).toBe('stripe')
  })
})
