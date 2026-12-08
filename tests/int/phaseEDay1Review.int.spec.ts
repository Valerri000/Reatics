import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay1Close } from '@/lib/phaseEDay1Close'

describe('phase E day 1 review', () => {
  it('records the inventory without a production switch', () => {
    const note = readFileSync('docs/phase-e-day-1-review.md', 'utf8')
    const close = phaseEDay1Close()
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('The Phase D correction list is empty.')
    expect(note).toContain('The Drupal export is not in hand.')
    expect(note).toContain('No row was loaded into search.')
    expect(note).toContain('Production is not switched.')
    expect(close.ready).toBe(true)
    expect(close.held).toBe(true)
    expect(close.walked).toBe(true)
  })
})
