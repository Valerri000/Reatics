import { describe, expect, it } from 'vitest'

import { day9Review } from '@/lib/day9Review'

describe('day 9 review', () => {
  it('uses the review accounts and the Stripe test card', () => {
    expect(day9Review()).toEqual({
      host: 'https://77.113.55.110',
      accounts: [
        'staging-owner@example.com',
        'staging-content@example.com',
        'staging-moderator@example.com',
        'staging-member@example.com',
      ],
      testCard: true,
      liveCard: false,
      statistics: true,
      statisticsWrites: false,
      draft: true,
      redirect: true,
      corrections: 0,
      screens: ['statistics', 'draft', 'redirect'],
    })
  })
})
