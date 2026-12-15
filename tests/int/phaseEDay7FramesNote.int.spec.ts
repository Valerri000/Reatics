import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 7 frame note', () => {
  it('names the four screens and both columns', () => {
    const note = readFileSync('docs/phase-e-day-7-frames.md', 'utf8')
    expect(note).toContain('homepage, search, a listing, and a city page')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
  })
})
