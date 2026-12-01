import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('search frames', () => {
  it('records the empty, saved, and delete frames', () => {
    const frames = readFileSync('docs/phase-d-day-6-frames.md', 'utf8')
    expect(frames).toContain('## Empty')
    expect(frames).toContain('## Saved')
    expect(frames).toContain('## Delete confirmation')
    expect(frames).toContain('one column')
    expect(frames).toContain('two columns')
    expect(frames).toContain('three columns')
  })
})
