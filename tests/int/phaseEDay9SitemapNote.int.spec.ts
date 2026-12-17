import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 sitemap note', () => {
  it('records the XML sitemap', () => {
    const note = readFileSync('docs/phase-e-day-9-sitemap.md', 'utf8')
    expect(note).toContain('/sitemap.xml')
    expect(note).toContain('A draft stays off it.')
    expect(note).toContain('The map stays off it.')
  })
})
