import { describe, expect, it } from 'vitest'

import { referralMailMessage } from '@/lib/referralMail'

describe('referral mail', () => {
  it('addresses the office and names the listing', () => {
    expect(
      referralMailMessage(
        {
          name: 'Avery Lane',
          email: 'avery@example.com',
          message: 'A desk for two in Glendale.',
          listing: '1000-e-walnut',
        },
        'valeeri@myperfectworkplace.com',
      ),
    ).toEqual({
      from: 'Reatics <info@reatics.com>',
      to: ['valeeri@myperfectworkplace.com'],
      reply_to: 'avery@example.com',
      subject: 'Coworking referral from Avery Lane',
      text: 'Avery Lane\navery@example.com\n1000-e-walnut\n\nA desk for two in Glendale.',
    })
  })
})
