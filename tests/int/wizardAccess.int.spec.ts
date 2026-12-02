import { describe, expect, it } from 'vitest'

import { canOpenWizard } from '@/lib/wizardAccess'

describe('wizard access', () => {
  it('opens the wizard for an active subscriber and keeps a space seeker out', () => {
    expect(canOpenWizard({ role: 'space-seeker', subscriptionStatus: 'active' })).toBe(false)
    expect(canOpenWizard({ role: 'broker', subscriptionStatus: 'past_due' })).toBe(false)
    expect(canOpenWizard({ role: 'broker', subscriptionStatus: 'active' })).toBe(true)
    expect(canOpenWizard({ role: 'owner', subscriptionStatus: 'active' })).toBe(true)
    expect(canOpenWizard({ role: 'broker-owner', subscriptionStatus: 'active' })).toBe(true)
    expect(canOpenWizard({ role: 'coworking', subscriptionStatus: 'active', verified: false })).toBe(false)
    expect(canOpenWizard({ role: 'coworking', subscriptionStatus: 'active', verified: true })).toBe(true)
  })
})
