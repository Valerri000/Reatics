import { describe, expect, it } from 'vitest'

import { day10Redirects } from '@/lib/day10Redirects'

describe('day 10 redirects', () => {
  it('records a zero count and the 301 sample', () => {
    expect(day10Redirects()).toEqual({
      oldUrls: 0,
      redirects: 0,
      listInHand: false,
      sampleFrom: '/listings/brand-glendale',
      sampleTo: '/listings/201-n-brand',
      sampleStatus: 301,
    })
  })
})
