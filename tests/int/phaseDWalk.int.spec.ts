import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseDWalk } from '@/lib/phaseDWalk'

describe('phase D walk', () => {
  it('names the screens the designer walks', () => {
    const note = readFileSync('docs/phase-d-day-10-walk.md', 'utf8')
    const review = readFileSync('docs/phase-d-day-10-review.md', 'utf8')
    expect(phaseDWalk()).toEqual(['sign up', 'dashboard', 'add-listing wizard'])
    for (const step of phaseDWalk()) {
      expect(note.toLowerCase()).toContain(step)
      expect(review.toLowerCase()).toContain(step)
    }
  })
})
