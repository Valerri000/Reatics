import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseDDay9Check } from '@/lib/phaseDDay9'

describe('phase D day 9', () => {
  it('matches the referral, the revenue report, and the review checks', () => {
    const note = readFileSync('docs/phase-d-day-9.md', 'utf8')
    const check = phaseDDay9Check()
    expect(note).toContain('referral')
    expect(note).toContain('10%')
    expect(note).toContain('Stripe remains the accounting source')
    expect(note).toContain('4242 4242 4242 4242')
    expect(note).toContain('This listing is no longer available.')
    expect(note).toContain('save a folder, save a search, and set an alert')
    expect(check.createsCharge).toBe(false)
    expect(check.hidesProvider).toBe(true)
    expect(check.feePercent).toBe(10)
    expect(check.signed).toBe('signed')
    expect(check.settled).toBe('settled')
    expect(check.ownerRevenue).toBe(true)
    expect(check.managerRevenue).toBe(false)
    expect(check.moderatorRevenue).toBe(false)
    expect(check.source).toBe('stripe')
    expect(check.testCard).toBe(true)
    expect(check.liveCard).toBe(true)
    expect(check.storesCard).toBe(false)
    expect(check.canceledHidden).toBe(true)
    expect(check.coworkingStays).toBe(false)
    expect(check.canceledCopy).toBe(true)
    expect(check.canceledAnswers).toBe(true)
    expect(check.seekerSaves).toBe(true)
    expect(check.signedOutSaves).toBe(false)
    expect(check.columns).toContain('grid-cols-1')
    expect(check.columns).toContain('md:grid-cols-2')
  })
})
