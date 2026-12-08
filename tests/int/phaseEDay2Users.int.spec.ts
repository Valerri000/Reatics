import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { migratedPasswordReset } from '@/lib/drupalPassword'
import { mapDrupalUser } from '@/lib/drupalUser'

describe('phase E day 2 users', () => {
  it('records the user map without a copied password', () => {
    const note = readFileSync('docs/phase-e-day-2-users.md', 'utf8')
    const user = mapDrupalUser({ mail: 'broker@example.com', roles: ['broker'], pass: 'secret' })
    expect(note).toContain('email and a role')
    expect(note).toContain('The Drupal password is not copied.')
    expect(note).toContain('waits until the mailbox is connected')
    expect(note).toContain('not marked DRE validated')
    expect(user.dreValidated).toBe(false)
    expect(JSON.stringify(user)).not.toContain('secret')
    expect(migratedPasswordReset(user.email).waiting).toBe(true)
  })
})
