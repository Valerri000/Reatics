import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay3Check } from '@/lib/phaseEDay3'

describe('phase E day 3 note', () => {
  it('matches the redirect check', () => {
    const note = readFileSync('docs/phase-e-day-3.md', 'utf8')
    const check = phaseEDay3Check()
    expect(note).toContain('one-to-one 301')
    expect(note).toContain('stay editable in the admin')
    expect(note).toContain('already in place from Phase B')
    expect(note).toContain('The difference is listed.')
    expect(note).toContain('no redirect row was produced')
    expect(note).toContain('myperfectworkplace.com is not switched.')
    expect(note).toContain('The Drupal site stays up.')
    expect(note).toContain('one column')
    expect(note).toContain('three columns')
    expect(check.produced).toBe(0)
    expect(check.switched).toBe(false)
    expect(check.drupalUp).toBe(true)
    expect(check.listing).toBe(true)
  })
})
