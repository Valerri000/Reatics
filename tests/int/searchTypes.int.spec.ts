import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('search registration', () => {
  it('registers the saved search collections', () => {
    const config = readFileSync('src/payload.config.ts', 'utf8')
    const types = readFileSync('src/payload-types.ts', 'utf8')
    expect(config).toContain('SavedSearches')
    expect(config).toContain('Alerts')
    expect(config).toContain('SearchMessages')
    expect(types).toContain("'saved-searches': SavedSearch")
    expect(types).toContain('alerts: Alert')
    expect(types).toContain("'search-messages': SearchMessage")
  })
})
