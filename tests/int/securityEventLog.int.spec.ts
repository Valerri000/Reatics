import { describe, expect, it } from 'vitest'

import { securityEventLog, staysInPhaseDLog } from '@/lib/securityEventLog'

describe('security event log', () => {
  it('leaves a refund and a subscription change in the Phase D records', () => {
    expect(securityEventLog['sign-in']).toBe('audit-log')
    expect(securityEventLog['role-change']).toBe('audit-log')
    expect(securityEventLog['listing-delete']).toBe('audit-log')
    expect(securityEventLog['listing-publish']).toBe('listings')
    expect(securityEventLog.refund).toBe('billing')
    expect(securityEventLog['subscription-change']).toBe('subscriptions')
    expect(securityEventLog.redirect).toBe('redirects')
    expect(staysInPhaseDLog('refund')).toBe(true)
    expect(staysInPhaseDLog('subscription-change')).toBe(true)
  })
})
