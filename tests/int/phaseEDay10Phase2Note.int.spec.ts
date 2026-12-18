import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 10 phase 2 note', () => {
  it('records that Phase 2 does not start', () => {
    const note = readFileSync('docs/phase-e-day-10-phase2.md', 'utf8')
    expect(note).toContain('only after 1.0 has been live')
    expect(note).toContain('1.0 is not live.')
    expect(note).toContain('The kickoff is not approved.')
    expect(note).toContain('Phase 2 does not start.')
  })
})
