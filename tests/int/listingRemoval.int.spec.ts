import { describe, expect, it } from 'vitest'

import { removalCreatesLease, removalErrors, removalUpdate } from '@/lib/listingRemoval'
import { listingOnMap, listingOnSitemap, listingRobots } from '@/lib/listingPage'

describe('listing removal', () => {
  it('records leased, lost, or withdrawn and leaves the same url off the map', () => {
    expect(removalErrors({ slug: '201-n-brand', reason: '' }).reason).toBeTruthy()
    expect(removalErrors({ slug: '201-n-brand', reason: 'lost' })).toEqual({})
    const leased = removalUpdate({
      slug: '201-n-brand',
      reason: 'leased',
      leasedTo: 'North Office LLC',
      leaseAmount: '4500',
      leaseTerm: '36 months',
    })
    expect(leased.slug).toBe('201-n-brand')
    expect(leased.availability).toBe('unavailable')
    expect(leased.leasedTo).toBe('North Office LLC')
    expect(leased.leaseAmount).toBe(4500)
    expect(leased.leaseTerm).toBe('36 months')
    expect(leased.createsLease).toBe(false)
    expect(removalCreatesLease()).toBe(false)
    expect(listingRobots(leased)).toBe('noindex')
    expect(listingOnMap(leased)).toBe(false)
    expect(listingOnSitemap({ ...leased, sitemap: false })).toBe(false)
    const lost = removalUpdate({ slug: '201-n-brand', reason: 'lost' })
    expect(lost.leasedTo).toBe('')
    expect(lost.removalReason).toBe('lost')
  })
})
