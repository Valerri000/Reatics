import { describe, expect, it } from 'vitest'

import { migratedBrokerListed } from '@/lib/drupalDirectory'

describe('drupal directory', () => {
  it('keeps a migrated broker out of the directory', () => {
    expect(migratedBrokerListed({ mail: 'broker@example.com', roles: ['broker'], dre: '01234567' })).toBe(false)
    expect(migratedBrokerListed({ mail: 'seeker@example.com', roles: ['authenticated'] })).toBe(false)
  })
})
