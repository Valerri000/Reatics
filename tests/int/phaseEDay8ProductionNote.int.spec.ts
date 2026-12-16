import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 8 production note', () => {
  it('records the backup hold and the unchanged DNS', () => {
    const note = readFileSync('docs/phase-e-day-8-production.md', 'utf8')
    expect(note).toContain('30 days')
    expect(note).toContain('company hosting account')
    expect(note).toContain('does not change production')
    expect(note).toContain('Production DNS is not changed.')
  })
})
