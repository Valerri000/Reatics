import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay8Close } from '@/lib/phaseEDay8Close'

describe('phase E day 8 review', () => {
  it('records the restore and leaves DNS unchanged', () => {
    const note = readFileSync('docs/phase-e-day-8-review.md', 'utf8')
    const close = phaseEDay8Close()
    expect(note).toContain('local repository')
    expect(note).toContain('come back')
    expect(note).toContain('matches the backup')
    expect(note).toContain('30 days')
    expect(note).toContain('review inbox')
    expect(note).toContain('No new screen is added.')
    expect(note).toContain('Production DNS is not changed.')
    expect(close.open).toBe('')
    expect(close.listing).toBe(true)
    expect(close.page).toBe(true)
    expect(close.password).toBe(true)
    expect(close.contact).toBe(true)
  })
})
