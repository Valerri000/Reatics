import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { redirectFrames } from '@/lib/redirectFrames'

describe('phase E day 3 frames', () => {
  it('records the phone and desktop redirect frames', () => {
    const note = readFileSync('docs/phase-e-day-3-frames.md', 'utf8')
    const frames = redirectFrames()
    expect(note).toContain('shown empty, with one row')
    expect(note).toContain('/listings/201-n-brand')
    expect(note).toContain('A phone uses one column.')
    expect(note).toContain('A desktop uses three columns.')
    expect(frames.empty).toHaveLength(0)
    expect(frames.one).toHaveLength(1)
    expect(frames.listing[0]?.toPath).toBe('/listings/201-n-brand')
    expect(frames.columns.includes('grid-cols-1')).toBe(true)
    expect(frames.columns.includes('md:grid-cols-3')).toBe(true)
  })
})
