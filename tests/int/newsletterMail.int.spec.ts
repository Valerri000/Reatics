import { describe, expect, it } from 'vitest'

import { newsletterMailMessage } from '@/lib/newsletterMail'

describe('newsletter mail', () => {
  it('tells the office which address asked for news', () => {
    expect(newsletterMailMessage(' Avery@Example.com ', 'valeeri@myperfectworkplace.com')).toEqual({
      from: 'Reatics <info@reatics.com>',
      to: ['valeeri@myperfectworkplace.com'],
      reply_to: 'avery@example.com',
      subject: 'Newsletter signup',
      text: 'avery@example.com\n\nPlease add this address to news and updates.',
    })
  })
})
