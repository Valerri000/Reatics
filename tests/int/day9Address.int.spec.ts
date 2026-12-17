import { describe, expect, it } from 'vitest'

import { day9Address } from '@/lib/day9Address'

describe('day 9 address', () => {
  it('records Search Console, the change-of-address step, and the 301 sample', () => {
    expect(day9Address()).toEqual({
      domains: ['myperfectworkplace.com', 'reatics.com'],
      searchConsole: false,
      changeOfAddress: false,
      dnsChanged: false,
      fromPath: '/listings/brand-glendale',
      toPath: '/listings/201-n-brand',
      statusCode: 301,
    })
  })
})
