import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 address note', () => {
  it('records Search Console, the change of address, and the 301 sample', () => {
    const note = readFileSync('docs/phase-e-day-9-address.md', 'utf8')
    expect(note).toContain('Search Console is not connected')
    expect(note).toContain('myperfectworkplace.com')
    expect(note).toContain('reatics.com')
    expect(note).toContain('change-of-address step is written and is not run')
    expect(note).toContain('/listings/brand-glendale')
    expect(note).toContain('/listings/201-n-brand')
  })
})
