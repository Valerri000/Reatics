import { describe, expect, it } from 'vitest'

import { newsletterAddress, newsletterError } from '@/lib/newsletterSignup'

describe('newsletter signup', () => {
  it('keeps a usable address and rejects a blank or invalid one', () => {
    expect(newsletterAddress('  Avery@Example.com ')).toBe('avery@example.com')
    expect(newsletterError('')).toBe('Enter your email address.')
    expect(newsletterError('avery')).toBe('Enter a valid email address.')
    expect(newsletterError('avery@example.com')).toBe('')
  })
})
