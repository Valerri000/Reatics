import { describe, expect, it } from 'vitest'

import { prepareRecipients } from '@/lib/searchRecipients'

describe('search recipients', () => {
  it('keeps at most five people', () => {
    const five = prepareRecipients('a@example.com, b@example.com; c@example.com d@example.com e@example.com')
    const six = prepareRecipients('a@example.com b@example.com c@example.com d@example.com e@example.com f@example.com')
    expect(five.ok && five.addresses).toHaveLength(5)
    expect(six.ok).toBe(false)
    expect(prepareRecipients('not-an-email').ok).toBe(false)
  })
})
