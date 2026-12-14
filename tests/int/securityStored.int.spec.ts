import { describe, expect, it } from 'vitest'

import { securityStored } from '@/lib/securityStored'

describe('security stored', () => {
  it('names the account fields and stores the password as a hash', () => {
    const stored = securityStored()
    expect(stored.account).toContain('email')
    expect(stored.account).toContain('dre')
    expect(stored.password).toBe('hash')
    expect(stored.card).toBe(false)
  })
})
