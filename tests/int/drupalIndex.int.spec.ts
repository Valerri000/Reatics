import { describe, expect, it } from 'vitest'

import { importMarkedForIndex } from '@/lib/drupalIndex'
import { mapDrupalListing } from '@/lib/drupalListing'

describe('drupal index', () => {
  it('does not mark an import for the public index', () => {
    const node = { title: '201 N Brand', alias: '/listings/201-n-brand', type: 'For lease', status: 'published' }
    const listing = mapDrupalListing(node)
    expect(listing.approved).toBe(false)
    expect(listing.robots).toBe('noindex')
    expect(listing.sitemap).toBe(false)
    expect(importMarkedForIndex(node)).toBe(false)
  })
})
