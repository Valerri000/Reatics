import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { migrationPair } from '@/lib/drupalCompare'

describe('phase E day 2 frames', () => {
  it('records the side-by-side listing', () => {
    const note = readFileSync('docs/phase-e-day-2-frames.md', 'utf8')
    const pair = migrationPair({
      title: '201 N Brand',
      alias: '/listings/201-n-brand',
      street: '201 N Brand Blvd',
      type: 'For lease',
      price: '4500',
      photos: ['property-1.jpg'],
    })
    expect(note).toContain('201 N Brand Blvd')
    expect(note).toContain('The street, the price, and the photo match.')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
    expect(pair.street).toBe(true)
    expect(pair.price).toBe(true)
    expect(pair.photos).toBe(true)
    expect(pair.columns).toContain('grid-cols-1')
    expect(pair.columns).toContain('md:grid-cols-2')
  })
})
