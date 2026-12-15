import { describe, expect, it } from 'vitest'

import { brokerCanList, brokerCard, brokerFailedPayment, brokerRestoredUrl } from '@/lib/brokerPass'

describe('broker pass', () => {
  it('uses the test card and leaves a failed payment visible', () => {
    expect(brokerCard('4242 4242 4242 4242')).toEqual({ test: true, live: false })
    expect(brokerCard('4111111111111111')).toEqual({ test: false, live: true })
    expect(brokerCanList('active')).toBe(true)
    expect(brokerCanList('past_due')).toBe(false)
    const failed = brokerFailedPayment()
    expect(failed.accepted).toBe(true)
    expect(failed.status).toBe('past_due')
    expect(failed.hidden).toBe(false)
    expect(brokerRestoredUrl(failed.slug)).toBe('450-n-brand')
  })
})
