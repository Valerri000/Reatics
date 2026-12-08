import { describe, expect, it } from 'vitest'

import { migratedPasswordReset } from '@/lib/drupalPassword'

describe('drupal password reset', () => {
  it('waits until the mailbox is connected', () => {
    expect(migratedPasswordReset(' Broker@Example.com ')).toEqual({
      to: 'broker@example.com',
      sent: false,
      waiting: true,
    })
  })
})
