import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase D day 8 frames', () => {
  it('records the wizard, the removal reasons, and the queues', () => {
    const note = readFileSync('docs/phase-d-day-8-frames.md', 'utf8')
    expect(note).toContain('empty')
    expect(note).toContain('error')
    expect(note).toContain('confirmation')
    expect(note).toContain('leased, lost, or withdrawn')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
  })
})
