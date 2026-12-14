import { describe, expect, it } from 'vitest'

import { securitySessionRules } from '@/lib/securitySessionRules'

describe('security session', () => {
  it('locks after five failures and ends the session on the product limits', () => {
    expect(securitySessionRules()).toEqual({
      attempts: 5,
      lockMinutes: 15,
      sessionHours: 8,
      idleMinutes: 30,
    })
  })
})
