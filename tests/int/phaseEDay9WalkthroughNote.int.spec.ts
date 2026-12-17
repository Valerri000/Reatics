import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 walkthrough note', () => {
  it('prepares the statistics screen, the draft, and the redirect', () => {
    const note = readFileSync('docs/phase-e-day-9-walkthrough.md', 'utf8')
    expect(note).toContain('https://77.113.55.110')
    expect(note).toContain('Stripe test card')
    expect(note).toContain('No live card is used.')
    expect(note).toContain('Only an owner can read it.')
    expect(note).toContain('201 N Brand')
    expect(note).toContain('/offices/glendale')
    expect(note).toContain('/glendale')
    expect(note).toContain('No visual correction was recorded.')
  })
})
