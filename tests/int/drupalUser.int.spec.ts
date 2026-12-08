import { describe, expect, it } from 'vitest'

import { mapDrupalUser } from '@/lib/drupalUser'

describe('drupal user', () => {
  it('keeps the email and role and drops the password', () => {
    const user = mapDrupalUser({
      mail: ' Broker@Example.com ',
      roles: ['broker'],
      pass: 'drupal-hash',
      dre: ' 01234567 ',
    })
    expect(user).toEqual({
      collection: 'users',
      email: 'broker@example.com',
      role: 'broker',
      dreNumber: '01234567',
      dreValidated: false,
    })
    expect(Object.keys(user)).not.toContain('pass')
    expect(Object.keys(user)).not.toContain('password')
    expect(JSON.stringify(user)).not.toContain('drupal-hash')
  })
})
