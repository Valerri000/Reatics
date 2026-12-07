import { describe, expect, it } from 'vitest'

import { migratedListingDraft, migratedListingSearchable } from '@/lib/migratedListing'

describe('migrated listing', () => {
  it('stays a draft off search until the batch is approved', () => {
    const listing = migratedListingDraft({ title: '  Imported office ', slug: ' imported-office ' })
    expect(listing).toEqual({
      title: 'Imported office',
      slug: 'imported-office',
      approved: false,
      availability: 'available',
      robots: 'noindex',
      sitemap: false,
      source: 'drupal',
    })
    expect(migratedListingSearchable(listing)).toBe(false)
  })
})
