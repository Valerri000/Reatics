import { describe, expect, it } from 'vitest'

import { accountGuide } from '@/lib/accountGuide'

describe('account guidance', () => {
  it('gives each account its own steps', () => {
    expect(accountGuide('broker')?.heading).toBe('Broker')
    expect(accountGuide('broker')?.steps.map((step) => step.label)).toContain('Purchase a plan')
    expect(accountGuide('owner')?.intro).toContain('Find a broker is for broker accounts')
    expect(accountGuide('broker-owner')?.steps.map((step) => step.href)).toContain('/account/listings')
    expect(accountGuide('coworking')?.intro).toContain('verifies this account')
    expect(accountGuide('coworking')?.intro).toContain('unverified')
    expect(accountGuide('coworking')?.intro).toContain('verification link was sent to your email')
    expect(accountGuide('coworking', true)?.intro).toContain('This account is verified.')
    expect(accountGuide('coworking')?.steps.map((step) => step.text).join(' ')).toContain('1-888-518-9168')
    expect(accountGuide('space-seeker')?.steps.map((step) => step.href)).toContain('/map')
    expect(accountGuide(null)).toBeNull()
  })
})
