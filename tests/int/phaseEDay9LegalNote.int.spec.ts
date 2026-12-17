import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 legal note', () => {
  it('records that Terms and Privacy stay unpublished', () => {
    const note = readFileSync('docs/phase-e-day-9-legal.md', 'utf8')
    expect(note).toContain('published only when the copy is in hand')
    expect(note).toContain('The copy is not in hand.')
    expect(note).toContain('noindex')
  })
})
