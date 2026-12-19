import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay10Close } from '@/lib/phaseEDay10Close'

describe('phase E day 10 review', () => {
  it('records the frozen revision and the unswitched domain', () => {
    const note = readFileSync('docs/phase-e-day-10-review.md', 'utf8')
    const close = phaseEDay10Close()
    expect(note).toContain('local repository')
    expect(note).toContain('The Phase E revision is frozen.')
    expect(note).toContain('Production DNS is not changed.')
    expect(note).toContain('ready for Vee')
    expect(note).toContain('The redirect count is zero.')
    expect(note).toContain('myperfectworkplace.com is not switched.')
    expect(note).toContain('Phase 2 does not start.')
    expect(close.open).toBe('')
    expect(close.freeze).toBe(true)
    expect(close.launch).toBe(true)
    expect(close.phase2).toBe(true)
  })
})
