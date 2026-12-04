import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseDDay10Check } from '@/lib/phaseDDay10'

describe('phase D day 10 note', () => {
  it('matches the frozen milestone list', () => {
    const note = readFileSync('docs/phase-d-day-10.md', 'utf8')
    const check = phaseDDay10Check()
    expect(note).toContain('The Phase D revision is frozen. It is not pushed.')
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('The milestone list was checked against the local revision.')
    expect(note).toContain('DRE number')
    expect(note).toContain('referral checkbox')
    expect(note).toContain('$129')
    expect(note).toContain('4242 4242 4242 4242')
    expect(note).toContain('No card number is stored')
    expect(note).toContain('This listing is no longer available.')
    expect(note).toContain('at most five people')
    expect(note).toContain('1, 3, 6, or 12 months')
    expect(note).toContain('test-mode revenue report')
    expect(note).toContain('Phase E starts after this review is accepted.')
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(check.frozen).toBe(true)
    expect(check.pushed).toBe(false)
    expect(check.brokerCents).toBe(12900)
    expect(check.answers).toBe(true)
    expect(check.revenue).toBe(true)
  })
})
