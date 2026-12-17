import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 8 note', () => {
  it('records the restore, the mail, and the unchanged DNS', () => {
    const note = readFileSync('docs/phase-e-day-8.md', 'utf8')
    expect(note).toContain('201 N Brand')
    expect(note).toContain('Glendale')
    expect(note).toContain('matches the page that was backed up')
    expect(note).toContain('30 days')
    expect(note).toContain('valeeri@myperfectworkplace.com')
    expect(note).toContain('No new screen is added.')
    expect(note).toContain('Production DNS is not changed.')
  })
})
