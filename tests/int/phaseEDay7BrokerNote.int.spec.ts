import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 7 broker note', () => {
  it('records the test card and the open hide check', () => {
    const note = readFileSync('docs/phase-e-day-7-broker.md', 'utf8')
    expect(note).toContain('Stripe test card')
    expect(note).toContain('No live card is used.')
    expect(note).toContain('stays visible')
    expect(note).toContain('same URL')
  })
})
