import { describe, expect, it } from 'vitest'

import {
  day9CanceledListing,
  day9DraftListing,
  day9HiddenListing,
  day9SearchPages,
  day9VisibleListing,
  listingIndexable,
  mapIndexable,
  mapLeftOut,
  searchPageIndexable,
} from '@/lib/day9Index'

describe('day 9 index', () => {
  it('keeps published search pages indexable and drafts and hidden listings out', () => {
    expect(day9SearchPages.every(searchPageIndexable)).toBe(true)
    expect(listingIndexable(day9VisibleListing)).toBe(true)
    expect(listingIndexable(day9DraftListing)).toBe(false)
    expect(listingIndexable(day9HiddenListing)).toBe(false)
    expect(listingIndexable(day9CanceledListing)).toBe(false)
    expect(mapIndexable()).toBe(false)
    expect(mapLeftOut(['/map', '/glendale'])).toBe(true)
  })
})
