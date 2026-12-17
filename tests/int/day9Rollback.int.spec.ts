import { describe, expect, it } from 'vitest'

import { day9Rollback } from '@/lib/day9Rollback'

describe('day 9 rollback', () => {
  it('keeps a 14-day DNS return and leaves Drupal in place', () => {
    expect(day9Rollback()).toEqual({
      days: 14,
      accepted: false,
      dnsChanged: false,
      switched: false,
      drupalUp: true,
      shutdownApproved: false,
      host: 'myperfectworkplace.com',
    })
  })
})
