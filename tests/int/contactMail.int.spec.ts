import { describe, expect, it } from 'vitest'

import { contactMailMessage, contactRecipient } from '@/lib/contactMail'

const message = {
  name: 'Avery Lane',
  email: 'avery@example.com',
  message: 'I am looking for an office in Glendale.',
}

describe('contact mail', () => {
  it('addresses the office and replies to the visitor', () => {
    expect(contactRecipient({})).toBe('info@reatics.com')
    expect(contactRecipient({ CONTACT_TO: ' valeeri@myperfectworkplace.com ' })).toBe(
      'valeeri@myperfectworkplace.com',
    )
    expect(contactMailMessage(message, 'valeeri@myperfectworkplace.com')).toEqual({
      from: 'Reatics <info@reatics.com>',
      to: ['valeeri@myperfectworkplace.com'],
      reply_to: 'avery@example.com',
      subject: 'Message from Avery Lane',
      text: 'Avery Lane\navery@example.com\n\nI am looking for an office in Glendale.',
    })
  })
})
