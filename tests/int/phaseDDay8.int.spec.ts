import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseDDay8Check } from '@/lib/phaseDDay8'

describe('phase D day 8', () => {
  it('matches the day 8 note to the wizard and the queues', () => {
    const check = phaseDDay8Check()
    expect(check.seekerWizard).toBe(false)
    expect(check.activeWizard).toBe(true)
    expect(check.pastDueWizard).toBe(false)
    expect(check.waitingHidden).toBe(false)
    expect(check.reasons).toEqual(['leased', 'lost', 'withdrawn'])
    expect(check.sameSlug).toBe('201-n-brand')
    expect(check.noindex).toBe('noindex')
    expect(check.offSitemap).toBe(false)
    expect(check.createsLease).toBe(false)
    expect(check.queue).toEqual(['approve', 'edit', 'delete'])
    expect(check.moderatorQueues).toBe(true)
    expect(check.managerQueues).toBe(false)
    expect(check.moderatorBilling).toBe(true)
    expect(check.approved).toBe(true)
    expect(check.blocked).toBe(true)
    expect(check.columns).toContain('md:grid-cols-2')
    const note = readFileSync('docs/phase-d-day-8.md', 'utf8')
    expect(note).toContain('space seeker does not')
    expect(note).toContain('do not generate a lease')
    expect(note).toContain('Billing actions stay with the owner')
  })
})
