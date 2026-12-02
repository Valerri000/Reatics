import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('directory security note', () => {
  it('records who can appear in the public directory', () => {
    const note = readFileSync('docs/security.md', 'utf8')
    expect(note).toContain('validated and the $129 plan is active')
    expect(note).toContain('unverified coworking provider')
    expect(note).toContain('comped account with no DRE stay out')
    expect(note).toContain('Help video slots stay empty')
  })
})
