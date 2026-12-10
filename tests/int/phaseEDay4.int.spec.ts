import { describe, expect, it } from 'vitest'

import { phaseEDay4Check } from '@/lib/phaseEDay4'

describe('phase E day 4', () => {
  it('checks the statistics screen against the local records', () => {
    expect(phaseEDay4Check()).toEqual({
      owner: true,
      manager: false,
      moderator: false,
      records: 'reatics',
      money: 'revenue-report',
      accounting: 'stripe',
      signups: 3,
      activeSubscriptions: 2,
      listingsWaiting: 1,
      listingsAvailable: 1,
      listingsUnavailable: 1,
      alerts: 1,
      savedListings: 2,
      inquiries: 1,
      referrals: 1,
      emptySignups: 0,
      omitted: true,
      held: 'prospects,ads,referrals',
      phone: true,
      desktop: true,
    })
  })
})
