import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 8 match note', () => {
  it('records that the restored page matches', () => {
    const note = readFileSync('docs/phase-e-day-8-match.md', 'utf8')
    expect(note).toContain('matches the page that was backed up')
    expect(note).toContain('slug')
    expect(note).toContain('title')
  })
})
