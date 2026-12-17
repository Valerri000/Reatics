import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 ownership note', () => {
  it('records the repository, hosting, and DNS', () => {
    const note = readFileSync('docs/phase-e-day-9-ownership.md', 'utf8')
    expect(note).toContain('https://github.com/Valerri000/Reatics')
    expect(note).toContain('not in a company GitHub organization')
    expect(note).toContain('https://77.113.55.110')
    expect(note).toContain('company hosting account')
    expect(note).toContain('30 days')
    expect(note).toContain('Production DNS is not changed.')
  })
})
