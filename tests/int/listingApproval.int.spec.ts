import { describe, expect, it } from 'vitest'

import { homeListingRecords } from '@/lib/homeListings'
import { listingOnMap, listingOnSitemap, listingRobots } from '@/lib/listingPage'
import { approvedListing, listingAwaitingApproval } from '@/lib/listingApproval'

const waiting = {
  slug: 'new-office',
  title: 'New office',
  robots: 'index' as const,
  sitemap: true,
  approved: false,
  kind: 'lease' as const,
  availability: 'available' as const,
  subscriptionStatus: 'active',
}

describe('listing approval', () => {
  it('keeps a new listing out of search, the map, and the sitemap', () => {
    expect(listingAwaitingApproval(waiting)).toBe(true)
    expect(listingOnMap(waiting)).toBe(false)
    expect(listingOnSitemap(waiting)).toBe(false)
    expect(listingRobots(waiting)).toBe('noindex')
    expect(homeListingRecords([waiting])).toEqual([])
    const approved = approvedListing(waiting)
    expect(listingOnMap(approved)).toBe(true)
    expect(listingRobots(approved)).toBe('index')
  })
})
