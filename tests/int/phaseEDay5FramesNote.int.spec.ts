import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { editorGuideFrames } from '@/lib/editorGuideFrames'

describe('phase E day 5 frames note', () => {
  it('records the Monday review frames', () => {
    const note = readFileSync('docs/phase-e-day-5-frames.md', 'utf8')
    const frames = editorGuideFrames()
    expect(note).toContain('city form')
    expect(note).toContain('SEO block')
    expect(note).toContain('redirect row')
    expect(note).toContain('statistics screen')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
    expect(frames.screens).toEqual(['city', 'seo', 'redirect', 'statistics'])
  })
})
