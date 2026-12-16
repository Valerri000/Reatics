import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay7Close } from '@/lib/phaseEDay7Close'

describe('phase E day 7 review', () => {
  it('records the open checks and leaves DNS unchanged', () => {
    const note = readFileSync('docs/phase-e-day-7-review.md', 'utf8')
    const close = phaseEDay7Close()
    expect(note).toContain('local repository')
    expect(note).toContain('does not hide the listing')
    expect(note).toContain('not in hand')
    expect(note).toContain('No live card is used.')
    expect(note).toContain('Production DNS is not changed.')
    expect(close.open).toBe('broker-hide,redirect-list')
    expect(close.editor).toBe(true)
    expect(close.seeker).toBe(true)
  })
})
