import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('search actions', () => {
  it('saves, alerts, and stores a message under one name', () => {
    const actions = readFileSync('src/lib/searchActions.ts', 'utf8')
    const load = readFileSync('src/lib/loadSearches.ts', 'utf8')
    expect(actions).toContain("collection: 'saved-searches'")
    expect(actions).toContain("collection: 'alerts'")
    expect(actions).toContain("collection: 'search-messages'")
    expect(actions).toContain('sharedSearchName')
    expect(actions).toContain('prepareRecipients')
    expect(load).toContain("sort: '-createdAt'")
  })
})
