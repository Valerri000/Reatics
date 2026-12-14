import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { statisticsViewWrites } from '@/lib/securityStatistics'

describe('security statistics', () => {
  it('does not write a record when the screen is opened', () => {
    const source = readFileSync('src/lib/loadStatistics.ts', 'utf8')
    expect(statisticsViewWrites()).toBe(false)
    expect(source).not.toContain('.create(')
    expect(source).not.toContain('.update(')
    expect(source).not.toContain('.delete(')
  })
})
