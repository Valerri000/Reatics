import { describe, expect, it } from 'vitest'

import { mapDrupalKind, mapDrupalListing } from '@/lib/drupalListing'

describe('drupal listing', () => {
  it('keeps address, photos, type, price, size, and status', () => {
    expect(mapDrupalKind('For lease')).toBe('lease')
    expect(mapDrupalKind('For sale')).toBe('sale')
    expect(mapDrupalKind('Coworking')).toBe('coworking')
    const listing = mapDrupalListing({
      title: '201 N Brand',
      alias: '/listings/201-n-brand',
      street: ' 201 N Brand Blvd ',
      city: 'Glendale',
      state: 'CA',
      postalCode: '91203',
      type: 'For lease',
      price: '$4,500',
      size: '12,500',
      status: '1',
      photos: ['public://photos/property-1.jpg'],
    })
    expect(listing.street).toBe('201 N Brand Blvd')
    expect(listing.kind).toBe('lease')
    expect(listing.price).toBe(4500)
    expect(listing.squareFootage).toBe(12500)
    expect(listing.availability).toBe('available')
    expect(listing.photos).toEqual(['/media/property-1.jpg'])
    expect(listing.slug).toBe('201-n-brand')
    expect(mapDrupalListing({ title: 'Closed', status: '0', type: 'sale' }).availability).toBe('unavailable')
  })
})
