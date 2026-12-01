import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseDDay6Check } from '@/lib/phaseDDay6'

describe('phase D day 6', () => {
  it('matches the day 6 note to the saved search rules', () => {
    const check = phaseDDay6Check()
    expect(check.name).toBe('Glendale office')
    expect(check.alertName).toBe(check.name)
    expect(check.sendName).toBe(check.name)
    expect(check.limited).toBe(true)
    expect(check.five).toBe(5)
    expect(check.cadence).toBe('weekly')
    expect(check.months).toBe(3)
    expect(check.senderRuns).toBe(false)
    expect(check.stored).toBe('stored')
    expect(check.sent).toBe(false)
    const note = readFileSync('docs/phase-d-day-6.md', 'utf8')
    expect(note).toContain('same name')
    expect(note).toContain('at most five')
    expect(note).toContain('sender does not run')
  })
})
