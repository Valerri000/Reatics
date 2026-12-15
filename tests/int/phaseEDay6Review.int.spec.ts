import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay6Close } from '@/lib/phaseEDay6Close'

describe('phase E day 6 review', () => {
  it('records the local security note', () => {
    const note = readFileSync('docs/phase-e-day-6-review.md', 'utf8')
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('what is stored, who can see it, and how deletion works')
    expect(note).toContain('Passwords are hashed.')
    expect(note).toContain('Card numbers are not stored.')
    expect(note).toContain('15 minutes')
    expect(note).toContain('24 months')
    expect(note).toContain('Phase D already logs stay in that log')
    expect(note).toContain('does not contain Terms or Privacy copy')
    expect(note).toContain('There is no second public page.')
    expect(note).toContain('Production is not switched.')
    expect(phaseEDay6Close()).toEqual({
      stored: true,
      session: true,
      audit: true,
      deletion: true,
      legal: true,
      page: true,
    })
  })
})
