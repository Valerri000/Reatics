import { describe, expect, it } from 'vitest'

import { nextReferralStatus, referralFeeTracked } from '@/lib/referralStatus'

describe('referral status', () => {
  it('moves from received to signed to settled without a charge', () => {
    expect(nextReferralStatus('received')).toBe('signed')
    expect(nextReferralStatus('signed')).toBe('settled')
    expect(nextReferralStatus('settled')).toBe('settled')
    expect(referralFeeTracked('received')).toBe(false)
    expect(referralFeeTracked('signed')).toBe(true)
    expect(referralFeeTracked('settled')).toBe(true)
  })
})
