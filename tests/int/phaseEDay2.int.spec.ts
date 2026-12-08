import { describe, expect, it } from 'vitest'

import { phaseEDay2Check } from '@/lib/phaseEDay2'

describe('phase E day 2', () => {
  it('maps a sample record and writes no search row', () => {
    expect(phaseEDay2Check()).toEqual({
      role: 'broker-owner',
      email: 'broker@example.com',
      passwordCopied: false,
      resetWaiting: true,
      dreValidated: false,
      listed: false,
      street: '201 N Brand Blvd',
      price: 4500,
      size: 12500,
      photos: 1,
      draft: true,
      indexed: false,
      matchesPhaseC: true,
      phone: true,
      desktop: true,
      staged: 0,
      loaded: 0,
    })
  })
})
