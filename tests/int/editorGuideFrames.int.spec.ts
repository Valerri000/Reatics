import { describe, expect, it } from 'vitest'

import { editorGuideFrames } from '@/lib/editorGuideFrames'

describe('editor guide frames', () => {
  it('sends the Monday review screens', () => {
    const frames = editorGuideFrames()
    expect(frames.screens).toEqual(['city', 'seo', 'redirect', 'statistics'])
    expect(frames.columns).toContain('grid-cols-1')
    expect(frames.columns).toContain('md:grid-cols-2')
  })
})
