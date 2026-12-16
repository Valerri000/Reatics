import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 8 contact note', () => {
  it('records the stored contact message', () => {
    const note = readFileSync('docs/phase-e-day-8-contact.md', 'utf8')
    expect(note).toContain('valeeri@myperfectworkplace.com')
    expect(note).toContain('Reatics <info@reatics.com>')
    expect(note).toContain('not added to the open list')
    expect(note).toContain('stays stored')
  })
})
