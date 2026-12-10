import { describe, expect, it } from 'vitest'

import {
  emptyStatisticsRecords,
  statisticsFromCounts,
  statisticsReport,
  statisticsSample,
} from '@/lib/statisticsReport'
import { statisticsOmitsLeftOut } from '@/lib/statisticsExcluded'

describe('statistics report', () => {
  it('turns records into the screen counts', () => {
    expect(statisticsReport(emptyStatisticsRecords)).toEqual({
      signups: 0,
      activeSubscriptions: 0,
      listingsWaiting: 0,
      listingsAvailable: 0,
      listingsUnavailable: 0,
      alerts: 0,
      savedListings: 0,
      inquiries: 0,
      referrals: 0,
    })
    const sample = statisticsReport(statisticsSample)
    expect(sample).toEqual({
      signups: 3,
      activeSubscriptions: 2,
      listingsWaiting: 1,
      listingsAvailable: 1,
      listingsUnavailable: 1,
      alerts: 1,
      savedListings: 2,
      inquiries: 1,
      referrals: 1,
    })
    expect(
      statisticsFromCounts({
        signups: sample.signups,
        activeSubscriptions: sample.activeSubscriptions,
        listings: statisticsSample.listings,
        alerts: sample.alerts,
        savedListings: sample.savedListings,
        inquiries: sample.inquiries,
        referrals: sample.referrals,
      }),
    ).toEqual(sample)
    expect(statisticsOmitsLeftOut(sample)).toBe(true)
    expect(sample).not.toHaveProperty('grossCharges')
  })
})
