import { describe, expect, it } from 'vitest'

import { drupalExportOnHand } from '@/lib/drupalInventory'
import { importTestData } from '@/lib/drupalTestImport'
import { searchRowsFromImport } from '@/lib/migrationLoad'
import { importLogCount } from '@/lib/phaseEImportLog'

describe('test import', () => {
  it('maps the fixture into drafts and leaves the live listings alone', () => {
    const result = importTestData()
    expect(result.listings.map((listing) => listing.slug)).toEqual([
      '88-test-harbor',
      '14-sample-court',
    ])
    expect(result.listings.every((listing) => listing.approved === false)).toBe(true)
    expect(result.listings.every((listing) => listing.robots === 'noindex')).toBe(true)
    expect(result.listings.every((listing) => listing.sitemap === false)).toBe(true)
    expect(result.listings.every((listing) => listing.source === 'drupal')).toBe(true)
    expect(result.searchable).toBe(0)
    expect(result.held).toEqual(['201-n-brand', 'untitled-test-row'])
    expect(result.users).toEqual([
      {
        collection: 'users',
        email: 'test.broker@example.com',
        role: 'broker',
        dreNumber: '0000000',
        dreValidated: false,
      },
    ])
    expect(JSON.stringify(result).includes('not-copied')).toBe(false)
    expect(result.files).toEqual([
      { collection: 'media', filename: 'test-harbor.jpg', url: '/media/test-harbor.jpg' },
    ])
    expect(result.listings[0]?.photos).toEqual(['/media/test-harbor.jpg'])
    expect(drupalExportOnHand.present).toBe(false)
    expect(searchRowsFromImport()).toEqual([])
    expect(importLogCount()).toBe(0)
  })
})
