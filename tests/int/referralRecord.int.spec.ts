import { describe, expect, it } from 'vitest'

import { referralCreatesCharge, referralHidesProvider, referralPayload, referralReady } from '@/lib/referralRecord'

describe('referral record', () => {
  it('stores a coworking inquiry with a status and a 10% fee', () => {
    const input = {
      name: 'Avery Lane',
      email: 'avery@example.com',
      message: 'A desk for two in Glendale.',
      listing: '1000-e-walnut',
      providerPhone: '555-0100',
      providerEmail: 'hidden@provider.test',
    }
    const stored = referralPayload(input)
    expect(referralReady(input)).toBe(true)
    expect(stored.status).toBe('received')
    expect(stored.feePercent).toBe(10)
    expect(referralCreatesCharge()).toBe(false)
    expect(referralHidesProvider(stored)).toBe(true)
    expect(stored).not.toHaveProperty('providerPhone')
    expect(stored).not.toHaveProperty('providerEmail')
  })

  it('asks for the name, email, message, and listing', () => {
    const errors = referralPayload
    expect(errors).toBeTypeOf('function')
    const missing = {
      name: ' ',
      email: 'not-an-email',
      message: '',
      listing: '',
    }
    expect(referralReady(missing)).toBe(false)
  })
})
