import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 7 editor note', () => {
  it('records the content manager publish and the old URL', () => {
    const note = readFileSync('docs/phase-e-day-7-editor.md', 'utf8')
    expect(note).toContain('content manager')
    expect(note).toContain('not the developer')
    expect(note).toContain('301')
    expect(note).toContain('same slug does not store a redirect')
  })
})
