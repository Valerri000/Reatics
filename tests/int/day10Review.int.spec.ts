import { describe, expect, it } from 'vitest'

import { day10Review } from '@/lib/day10Review'

describe('day 10 review', () => {
  it('walks the draft, the statistics screen, and a redirect', () => {
    expect(day10Review()).toEqual({
      draft: true,
      statistics: true,
      redirect: true,
      corrections: 0,
      scopeChanges: 0,
    })
  })
})
