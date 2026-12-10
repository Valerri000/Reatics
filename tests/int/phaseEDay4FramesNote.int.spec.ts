import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { statisticsFrames } from '@/lib/statisticsFrames'

describe('phase E day 4 frames note', () => {
  it('records the empty screen, the test counts, and the columns', () => {
    const note = readFileSync('docs/phase-e-day-4-frames.md', 'utf8')
    const frames = statisticsFrames()
    expect(note).toContain('shown empty and with the test counts')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
    expect(frames.empty.alerts).toBe(0)
    expect(frames.counts.alerts).toBe(1)
    expect(frames.columns.includes('grid-cols-1')).toBe(true)
    expect(frames.columns.includes('md:grid-cols-2')).toBe(true)
  })
})
