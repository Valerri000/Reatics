import { describe, expect, it } from 'vitest'

import { migrationFrameColumns, migrationPair, phaseCCompareListing } from '@/lib/drupalCompare'

describe('drupal compare', () => {
  it('matches the Phase C listing on address, price, and photo', () => {
    const pair = migrationPair({
      title: '201 N Brand',
      alias: '/listings/201-n-brand',
      street: '201 N Brand Blvd',
      type: 'For lease',
      price: '4500',
      size: '12500',
      status: '1',
      photos: ['property-1.jpg'],
    })
    expect(phaseCCompareListing.street).toBe('201 N Brand Blvd')
    expect(phaseCCompareListing.price).toBe(4500)
    expect(pair).toEqual({
      street: true,
      price: true,
      photos: true,
      columns: 'grid grid-cols-1 gap-6 md:grid-cols-2',
    })
    expect(migrationFrameColumns()).toContain('grid-cols-1')
    expect(migrationFrameColumns()).toContain('md:grid-cols-2')
  })
})
