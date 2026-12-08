import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { importMarkedForIndex } from '@/lib/drupalIndex'
import { mapDrupalListing } from '@/lib/drupalListing'

describe('phase E day 2 listings', () => {
  it('records the field map and the index hold', () => {
    const note = readFileSync('docs/phase-e-day-2-listings.md', 'utf8')
    const node = {
      title: '201 N Brand',
      alias: '/listings/201-n-brand',
      street: '201 N Brand Blvd',
      type: 'For lease',
      price: '4500',
      size: '12500',
      status: '1',
      photos: ['property-1.jpg'],
    }
    expect(note).toContain('street, city, state, ZIP code, photos, type, price, size, and status')
    expect(note).toContain('Nothing from the import is marked correct for the public index.')
    expect(note).toContain('no file was written')
    expect(mapDrupalListing(node).price).toBe(4500)
    expect(importMarkedForIndex(node)).toBe(false)
  })
})
