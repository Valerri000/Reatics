import { describe, expect, it } from 'vitest'

import { countListingStatuses, listingStatisticStatus } from '@/lib/statisticsListings'

describe('statistics listings', () => {
  it('splits listings into waiting, available, and unavailable', () => {
    expect(countListingStatuses([])).toEqual({ waiting: 0, available: 0, unavailable: 0 })
    expect(listingStatisticStatus({ approved: false, availability: 'unavailable' })).toBe('unavailable')
    expect(
      countListingStatuses([
        { approved: false, availability: 'available' },
        { approved: true, availability: 'available' },
        { approved: true, availability: 'unavailable' },
        { approved: false, availability: 'unavailable' },
      ]),
    ).toEqual({ waiting: 1, available: 1, unavailable: 2 })
  })
})
