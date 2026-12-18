import { describe, expect, it } from 'vitest'

import { day10ClickList } from '@/lib/day10Clicks'

describe('day 10 clicks', () => {
  it('lists the pages for the review', () => {
    expect(day10ClickList()).toEqual([
      'https://77.113.55.110/',
      'https://77.113.55.110/map',
      'https://77.113.55.110/listings/201-n-brand',
      'https://77.113.55.110/statistics',
      'https://77.113.55.110/listings/brand-glendale',
    ])
  })
})
