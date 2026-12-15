import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay6Check } from '@/lib/phaseEDay6'

describe('phase E day 6 note', () => {
  it('matches the security note check', () => {
    const note = readFileSync('docs/phase-e-day-6.md', 'utf8')
    const check = phaseEDay6Check()
    expect(note).toContain('what is stored, who can see it, and how deletion works')
    expect(note).toContain('rules already in the product')
    expect(note).toContain('Passwords are hashed.')
    expect(note).toContain('Card numbers are not stored.')
    expect(note).toContain('24 months')
    expect(note).toContain('does not contain Terms or Privacy copy')
    expect(note).toContain('words a member would see')
    expect(note).toContain('There is no second public page.')
    expect(check.password).toBe('hash')
    expect(check.card).toBe(false)
    expect(check.retentionMonths).toBe(24)
    expect(check.publicPages).toBe(0)
  })
})
