import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { statisticsViewWrites } from '@/lib/securityStatistics'

describe('phase E day 6 statistics note', () => {
  it('records that opening statistics does not change a record', () => {
    const note = readFileSync('docs/phase-e-day-6-statistics.md', 'utf8')
    expect(note).toContain('Opening the statistics screen does not change a record.')
    expect(statisticsViewWrites()).toBe(false)
  })
})
