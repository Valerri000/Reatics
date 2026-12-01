import { describe, expect, it } from 'vitest'

import { brokerDashboard, dashboardFor, dashboardOffersAddListing, seekerDashboard } from '@/lib/dashboardLinks'

describe('dashboards', () => {
  it('gives a seeker profile, favorites, searches, alerts, and saved brokers', () => {
    expect(dashboardFor('space-seeker')).toEqual(seekerDashboard)
    expect(dashboardFor('coworking')).toEqual(seekerDashboard)
    expect(dashboardFor(null)).toEqual(seekerDashboard)
    expect(seekerDashboard.map((link) => link.label)).toEqual([
      'Profile',
      'Favorites',
      'Searches',
      'Alerts',
      'Saved brokers',
    ])
    expect(dashboardOffersAddListing(seekerDashboard)).toBe(false)
  })

  it('gives a broker profile, listings, and inquiries', () => {
    expect(dashboardFor('broker')).toEqual(brokerDashboard)
    expect(dashboardFor('owner')).toEqual(brokerDashboard)
    expect(dashboardFor('broker-owner')).toEqual(brokerDashboard)
    expect(brokerDashboard.map((link) => link.label)).toEqual(['Profile', 'Listings', 'Inquiries'])
    expect(dashboardOffersAddListing(brokerDashboard)).toBe(false)
  })
})
