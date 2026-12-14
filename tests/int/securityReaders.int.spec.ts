import { describe, expect, it } from 'vitest'

import { securityReaders } from '@/lib/securityReaders'

describe('security readers', () => {
  it('lets an owner read billing, the audit log, and statistics', () => {
    expect(securityReaders({ adminRole: 'owner' })).toEqual({
      ownAccount: true,
      anyAccount: true,
      billing: true,
      audit: true,
      statistics: true,
      redirects: true,
    })
    expect(securityReaders({ adminRole: 'content-manager' })).toEqual({
      ownAccount: true,
      anyAccount: false,
      billing: false,
      audit: false,
      statistics: false,
      redirects: true,
    })
    expect(securityReaders({ adminRole: 'moderator' }).billing).toBe(false)
    expect(securityReaders({ adminRole: 'moderator' }).audit).toBe(false)
    expect(securityReaders(null).ownAccount).toBe(false)
  })
})
