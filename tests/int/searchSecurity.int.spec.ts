import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('search security note', () => {
  it('records the stored search and the waiting sender', () => {
    const note = readFileSync('docs/security.md', 'utf8')
    expect(note).toContain('save a map search under a name')
    expect(note).toContain('at most five people')
    expect(note).toContain('alert sender does not run until the mailbox is connected')
  })
})
