import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay4Close } from '@/lib/phaseEDay4Close'

describe('phase E day 4 review', () => {
  it('records the local statistics screen', () => {
    const note = readFileSync('docs/phase-e-day-4-review.md', 'utf8')
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The statistics screen counts Reatics records.')
    expect(note).toContain('The revenue report stays the money view.')
    expect(note).toContain('Stripe remains the accounting source.')
    expect(note).toContain('Only an owner can read the screen.')
    expect(note).toContain('does not add ads, email campaigns, or a prospect list')
    expect(note).toContain('Production is not switched.')
    expect(phaseEDay4Close()).toEqual({
      counted: true,
      owner: true,
      money: true,
      omitted: true,
      frame: true,
    })
  })
})
