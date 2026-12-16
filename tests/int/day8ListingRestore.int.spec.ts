import { describe, expect, it } from 'vitest'

import { day8Listing, listingComesBack } from '@/lib/day8ListingRestore'

describe('day 8 listing restore', () => {
  it('brings the backed-up listing back', () => {
    expect(listingComesBack(day8Listing)).toBe(true)
    expect(listingComesBack({ slug: '450-n-brand' })).toBe(false)
  })
})
