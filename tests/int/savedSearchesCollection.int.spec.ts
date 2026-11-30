import { describe, expect, it } from 'vitest'

import { SavedSearches } from '@/collections/SavedSearches'

describe('saved searches collection', () => {
  it('stores a named map search for a member', () => {
    expect(SavedSearches.slug).toBe('saved-searches')
    const names = SavedSearches.fields.map((field) => ('name' in field ? field.name : ''))
    expect(names).toContain('name')
    expect(names).toContain('user')
    expect(names).toContain('place')
    expect(names).toContain('kind')
  })
})
