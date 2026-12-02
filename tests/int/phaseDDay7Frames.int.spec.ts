import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase D day 7 frames', () => {
  it('covers the dashboards, the directory card, and the empty states', () => {
    const frames = readFileSync('docs/phase-d-day-7-frames.md', 'utf8')
    expect(frames).toContain('Seeker dashboard')
    expect(frames).toContain('Broker dashboard')
    expect(frames).toContain('one column')
    expect(frames).toContain('Empty directory')
    expect(frames).toContain('No add-listing control')
  })
})
