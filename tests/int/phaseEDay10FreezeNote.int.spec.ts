import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 10 freeze note', () => {
  it('records the frozen revision', () => {
    const note = readFileSync('docs/phase-e-day-10-freeze.md', 'utf8')
    expect(note).toContain('frozen in the local repository')
    expect(note).toContain('https://77.113.55.110')
    expect(note).toContain('Production DNS is not changed.')
    expect(note).toContain('myperfectworkplace.com is not switched.')
  })
})
