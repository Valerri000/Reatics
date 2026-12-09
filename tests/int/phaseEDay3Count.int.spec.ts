import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { redirectDifference } from '@/lib/redirectCount'
import { redirectGapLines } from '@/lib/redirectGap'

describe('phase E day 3 count', () => {
  it('records the listed difference', () => {
    const note = readFileSync('docs/phase-e-day-3-count.md', 'utf8')
    const diff = redirectDifference(['/a'], [])
    expect(note).toContain('counted against the old public URLs')
    expect(note).toContain('listed as missing')
    expect(note).toContain('listed as extra')
    expect(note).toContain('The difference is listed.')
    expect(redirectGapLines(diff)).toEqual(['missing /a'])
  })
})
