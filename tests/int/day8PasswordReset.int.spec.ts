import { describe, expect, it } from 'vitest'

import { day8PasswordReset, day8ReviewInbox } from '@/lib/day8PasswordReset'

describe('day 8 password reset', () => {
  it('sends one test when the mailbox is connected', () => {
    const sent = day8PasswordReset({ RESEND_API_KEY: 'connected' })
    expect(sent.connected).toBe(true)
    expect(sent.sent).toBe(true)
    expect(sent.stored).toBe(false)
    expect(sent.to).toBe(day8ReviewInbox)
    expect(sent.from).toBe('Reatics <info@reatics.com>')
  })

  it('leaves the message stored when the mailbox is not connected', () => {
    const stored = day8PasswordReset({})
    expect(stored.sent).toBe(false)
    expect(stored.stored).toBe(true)
  })
})
