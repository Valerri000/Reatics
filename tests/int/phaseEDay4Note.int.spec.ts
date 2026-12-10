import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay4Check } from '@/lib/phaseEDay4'

describe('phase E day 4 note', () => {
  it('matches the statistics check', () => {
    const note = readFileSync('docs/phase-e-day-4.md', 'utf8')
    const check = phaseEDay4Check()
    expect(note).toContain('sign-ups, active subscriptions, listings by status, alerts, saved listings, inquiries, and coworking referrals')
    expect(note).toContain('Counts come from Reatics records.')
    expect(note).toContain('The Phase D revenue report stays the money view.')
    expect(note).toContain('Stripe remains the accounting source.')
    expect(note).toContain('Only an owner can read statistics.')
    expect(note).toContain('A content manager and a moderator cannot.')
    expect(note).toContain('does not add ads, email campaigns, or a prospect list')
    expect(note).toContain('does not change a record')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
    expect(check.owner).toBe(true)
    expect(check.manager).toBe(false)
    expect(check.accounting).toBe('stripe')
    expect(check.omitted).toBe(true)
    expect(check.emptySignups).toBe(0)
  })
})
