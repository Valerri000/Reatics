import { describe, expect, it } from 'vitest'

import { reviewWalk } from '@/lib/reviewWalk'

describe('review walk', () => {
  it('lists the screens for the day 10 walkthrough', () => {
    expect(reviewWalk()).toEqual([
      'sign up',
      'dashboard',
      'broker profile',
      'add-listing wizard',
      'coworking referral',
      'revenue report',
    ])
  })
})
