import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay9Close } from '@/lib/phaseEDay9Close'

describe('phase E day 9 review', () => {
  it('records the checklist and leaves DNS unchanged', () => {
    const note = readFileSync('docs/phase-e-day-9-review.md', 'utf8')
    const close = phaseEDay9Close()
    expect(note).toContain('local repository')
    expect(note).toContain('The launch checklist is written.')
    expect(note).toContain('Production DNS is not changed.')
    expect(note).toContain('Drupal stays in place.')
    expect(note).toContain('14 days')
    expect(note).toContain('until the copy is in hand')
    expect(note).toContain('No live card is used.')
    expect(note).toContain('No visual correction was recorded.')
    expect(close.open).toBe('')
    expect(close.review).toBe(true)
    expect(close.walkthrough).toBe(true)
    expect(close.legal).toBe(true)
    expect(close.drupal).toBe(true)
  })
})
