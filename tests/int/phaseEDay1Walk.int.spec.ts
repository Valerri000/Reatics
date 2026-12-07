import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEEditorWalk } from '@/lib/phaseEWalk'

describe('phase E day 1 walk', () => {
  it('notes that the three screens do not stop a non-developer', () => {
    const note = readFileSync('docs/phase-e-day-1-walk.md', 'utf8')
    const walk = phaseEEditorWalk()
    expect(note).toContain(walk.city)
    expect(note).toContain(walk.listing)
    expect(note).toContain(walk.map)
    expect(note).toContain('Nothing on them stops a person who is not the developer.')
    expect(note).toContain('The certificate warning is on the staging address, not on these screens.')
    expect(walk.stops).toEqual([])
  })
})
