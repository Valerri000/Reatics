import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 8 listing note', () => {
  it('records the restored listing', () => {
    const note = readFileSync('docs/phase-e-day-8-listing.md', 'utf8')
    expect(note).toContain('201 N Brand')
    expect(note).toContain('30 days')
    expect(note).toContain('company hosting account')
    expect(note).toContain('does not change production')
  })
})
