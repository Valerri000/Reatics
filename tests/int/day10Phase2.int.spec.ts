import { describe, expect, it } from 'vitest'

import { day10Phase2 } from '@/lib/day10Phase2'

describe('day 10 phase 2', () => {
  it('keeps Phase 2 waiting on a live site and an approved kickoff', () => {
    expect(day10Phase2()).toEqual({
      live: false,
      kickoffApproved: false,
      starts: false,
    })
  })
})
