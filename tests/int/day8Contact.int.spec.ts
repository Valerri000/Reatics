import { describe, expect, it } from 'vitest'

import { day8Contact } from '@/lib/day8Contact'
import { day8ReviewInbox } from '@/lib/day8PasswordReset'

describe('day 8 contact', () => {
  it('sends one stored contact when the mailbox is connected', () => {
    const sent = day8Contact({ RESEND_API_KEY: 'connected' })
    expect(sent.connected).toBe(true)
    expect(sent.sent).toBe(true)
    expect(sent.stored).toBe(false)
    expect(sent.to).toBe(day8ReviewInbox)
    expect(sent.from).toBe('Reatics <info@reatics.com>')
  })

  it('leaves the contact stored when the mailbox is not connected', () => {
    const stored = day8Contact({})
    expect(stored.sent).toBe(false)
    expect(stored.stored).toBe(true)
  })
})
