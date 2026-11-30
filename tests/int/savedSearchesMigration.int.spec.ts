import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('saved searches migration', () => {
  it('adds the saved search tables', () => {
    const source = readFileSync('src/migrations/20261130_081500_saved_searches.ts', 'utf8')
    const index = readFileSync('src/migrations/index.ts', 'utf8')
    expect(source).toContain('saved_searches')
    expect(source).toContain('"alerts"')
    expect(source).toContain('search_messages')
    expect(source).toContain('saved_searches_id')
    expect(source).toContain('alerts_id')
    expect(source).toContain('search_messages_id')
    expect(index).toContain('20261130_081500_saved_searches')
  })
})
