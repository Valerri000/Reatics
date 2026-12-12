import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay5Close } from '@/lib/phaseEDay5Close'

describe('phase E day 5 review', () => {
  it('records the local editor guide', () => {
    const note = readFileSync('docs/phase-e-day-5-review.md', 'utf8')
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('SEO block')
    expect(note).toContain('301')
    expect(note).toContain('Screenshots come from staging.')
    expect(note).toContain('does not contain Terms or Privacy copy')
    expect(note).toContain('Production is not switched.')
    expect(phaseEDay5Close()).toEqual({
      guide: true,
      shots: true,
      midday: true,
      match: true,
      frame: true,
    })
  })
})
