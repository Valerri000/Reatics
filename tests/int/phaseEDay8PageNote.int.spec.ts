import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 8 page note', () => {
  it('records the restored page', () => {
    const note = readFileSync('docs/phase-e-day-8-page.md', 'utf8')
    expect(note).toContain('Glendale')
    expect(note).toContain('slug')
  })
})
