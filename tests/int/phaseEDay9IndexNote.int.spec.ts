import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 index note', () => {
  it('records which pages and listings are indexable', () => {
    const note = readFileSync('docs/phase-e-day-9-index.md', 'utf8')
    expect(note).toContain('Published city pages and property-type pages are indexable.')
    expect(note).toContain('A draft listing stays noindex.')
    expect(note).toContain('A hidden listing stays noindex.')
    expect(note).toContain('The map stays out of the index')
  })
})
