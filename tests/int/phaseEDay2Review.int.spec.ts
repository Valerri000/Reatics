import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay2Close } from '@/lib/phaseEDay2Close'

describe('phase E day 2 review', () => {
  it('records the map without a production switch', () => {
    const note = readFileSync('docs/phase-e-day-2-review.md', 'utf8')
    const close = phaseEDay2Close()
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('Passwords are not copied.')
    expect(note).toContain('stay drafts')
    expect(note).toContain('stay off the public index')
    expect(note).toContain('stays out of the directory')
    expect(note).toContain('The Drupal export is still not in hand.')
    expect(note).toContain('No row was written into search.')
    expect(note).toContain('Production is not switched.')
    expect(close.mapped).toBe(true)
    expect(close.held).toBe(true)
    expect(close.written).toBe(true)
    expect(close.frame).toBe(true)
  })
})
