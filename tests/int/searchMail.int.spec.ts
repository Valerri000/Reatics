import { describe, expect, it } from 'vitest'

import { searchMessageRecord, searchShareLink, searchShareMessage } from '@/lib/searchMail'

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

  it('addresses one person and includes the map link', () => {
    expect(searchShareLink('/map?city=Glendale', 'http://localhost:3000/')).toBe(
      'http://localhost:3000/map?city=Glendale',
    )
    expect(
      searchShareMessage({
        name: 'Glendale office',
        address: 'a@example.com',
        link: 'http://localhost:3000/map?city=Glendale',
        replyTo: 'ada@example.com',
      }),
    ).toEqual({
      from: 'Reatics <info@reatics.com>',
      to: ['a@example.com'],
      reply_to: 'ada@example.com',
      subject: 'A Reatics search: Glendale office',
      text: 'Glendale office\n\nOpen this search:\nhttp://localhost:3000/map?city=Glendale',
    })
  })
})
