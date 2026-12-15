import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 7 open note', () => {
  it('keeps the failed checks on the list', () => {
    const note = readFileSync('docs/phase-e-day-7-open.md', 'utf8')
    expect(note).toContain('stays on the list until it is fixed')
    expect(note).toContain('listing hide after a failed payment')
    expect(note).toContain('highest-traffic old URL list')
  })
})
