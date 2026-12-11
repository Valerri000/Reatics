import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay5Midday } from '@/lib/phaseEDay5Midday'

describe('phase E day 5 midday note', () => {
  it('records the draft, the redirect, and the statistics screen', () => {
    const note = readFileSync('docs/phase-e-day-5-midday.md', 'utf8')
    const check = phaseEDay5Midday()
    expect(note).toContain('One migrated listing stays a draft.')
    expect(note).toContain(check.redirectFrom)
    expect(note).toContain(check.redirectTo)
    expect(note).toContain('301')
    expect(note).toContain('test counts for an owner')
    expect(check.draft).toBe(true)
    expect(check.statisticsSignups).toBe(3)
  })
})
