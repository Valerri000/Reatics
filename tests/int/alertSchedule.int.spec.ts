import { describe, expect, it } from 'vitest'

import { alertEndsOn, alertSchedule } from '@/lib/alertSchedule'

describe('alert schedule', () => {
  it('accepts a cadence and an end of 1, 3, 6, or 12 months', () => {
    expect(alertSchedule('weekly', 3)).toEqual({ cadence: 'weekly', months: 3 })
    expect(alertSchedule('yearly', 3)).toBeNull()
    expect(alertSchedule('daily', 2)).toBeNull()
    expect(alertEndsOn('2026-11-30T12:00:00.000Z', 1)).toBe('2026-12-30T12:00:00.000Z')
  })
})
