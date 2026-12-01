import { describe, expect, it } from 'vitest'

import { brokerPageListings, visibleBrokerListings } from '@/lib/brokerListings'

describe('broker page listings', () => {
  it('drops a canceled listing and keeps the same slug when the subscription returns', () => {
    const hidden = brokerPageListings([
      { slug: 'open-office', kind: 'lease', availability: 'available', subscriptionStatus: 'active' },
      { slug: 'canceled-office', kind: 'lease', availability: 'available', subscriptionStatus: 'canceled' },
      { slug: 'desk', kind: 'coworking', availability: 'available', subscriptionStatus: 'canceled', verified: true },
    ])
    expect(hidden.map((listing) => listing.slug)).toEqual(['open-office', 'desk'])
    const restored = brokerPageListings([
      { slug: 'canceled-office', kind: 'lease', availability: 'available', subscriptionStatus: 'active' },
    ])
    expect(restored.map((listing) => listing.slug)).toEqual(['canceled-office'])
  })

  it('uses the broker account status for that broker page', () => {
    const sale = { id: 1, title: 'Brand', slug: 'brand', kind: 'sale', availability: 'available' }
    const closed = { id: 2, title: 'Closed', slug: 'closed', kind: 'lease', availability: 'unavailable' }
    const visible = visibleBrokerListings([sale, closed], { subscriptionStatus: 'active', verified: true })
    expect(visible.map((listing) => listing.slug)).toEqual(['brand'])
    expect(visibleBrokerListings([sale], { subscriptionStatus: 'canceled', verified: true })).toEqual([])
  })
})
