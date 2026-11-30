import { describe, expect, it } from 'vitest'

import { searchMessageRecord } from '@/lib/searchMail'

describe('search mail', () => {
  it('stores the message until the mailbox is connected', () => {
    const stored = searchMessageRecord({
      name: 'Glendale office',
      address: 'a@example.com',
      path: '/map?city=Glendale',
      connected: false,
    })
    expect(stored.status).toBe('stored')
    expect(stored.sent).toBe(false)
    expect(stored.waiting).toBe(true)
    expect(stored.name).toBe('Glendale office')
  })
})
