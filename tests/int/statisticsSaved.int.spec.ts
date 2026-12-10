import { describe, expect, it } from 'vitest'

import { countSavedListings } from '@/lib/statisticsSaved'

describe('statistics saved listings', () => {
  it('counts saved listing records and an empty list', () => {
    expect(countSavedListings([])).toBe(0)
    expect(countSavedListings([{}, {}])).toBe(2)
  })
})
