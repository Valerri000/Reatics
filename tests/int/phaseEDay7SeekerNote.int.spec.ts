import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 7 seeker note', () => {
  it('records search, filter, save, and the stored alert', () => {
    const note = readFileSync('docs/phase-e-day-7-seeker.md', 'utf8')
    expect(note).toContain('searches by place')
    expect(note).toContain('signed-out visitor to sign in')
    expect(note).toContain('alert sender does not run until the mailbox is connected')
  })
})
