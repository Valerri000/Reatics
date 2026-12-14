import { describe, expect, it } from 'vitest'

import { passwordPlaintextStored, passwordStorage } from '@/lib/securityPassword'

describe('security password', () => {
  it('stores a hash and not the password itself', () => {
    expect(passwordStorage()).toBe('hash')
    expect(passwordPlaintextStored()).toBe(false)
  })
})
