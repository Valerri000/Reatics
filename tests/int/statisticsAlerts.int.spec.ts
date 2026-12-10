import { describe, expect, it } from 'vitest'

import { countAlerts } from '@/lib/statisticsAlerts'

describe('statistics alerts', () => {
  it('counts alert records and an empty list', () => {
    expect(countAlerts([])).toBe(0)
    expect(countAlerts([{}])).toBe(1)
  })
})
