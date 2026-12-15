import { describe, expect, it } from 'vitest'

import { day7CorrectionCount } from '@/lib/day7Corrections'

describe('day 7 corrections', () => {
  it('records no visual correction inside the passed screens', () => {
    expect(day7CorrectionCount()).toBe(0)
  })
})
