import { describe, expect, it } from 'vitest'

import { unavailableListing } from '@/lib/listingPage'
import { canceledListingAnswers, canceledListingCopy, canceledListingHidden } from '@/lib/reviewVisibility'

describe('review visibility', () => {
  it('hides a canceled listing and still answers the URL', () => {
    expect(canceledListingHidden('lease')).toBe(true)
    expect(canceledListingHidden('sale')).toBe(true)
    expect(canceledListingHidden('coworking')).toBe(false)
    expect(canceledListingCopy()).toBe(unavailableListing)
    expect(canceledListingAnswers()).toBe(true)
  })
})
