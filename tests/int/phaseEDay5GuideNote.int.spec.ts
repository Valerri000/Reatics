import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { editorGuideOmitsLegal } from '@/lib/editorGuide'

describe('phase E day 5 guide note', () => {
  it('keeps Terms and Privacy copy out of the editor guide', () => {
    const guide = readFileSync('docs/editor-guide.md', 'utf8')
    const note = readFileSync('docs/phase-e-day-5-guide.md', 'utf8')
    expect(guide).toContain('without a developer')
    expect(guide).toContain('SEO block')
    expect(guide).toContain('301')
    expect(guide).toContain('Screenshots come from staging.')
    expect(editorGuideOmitsLegal(guide)).toBe(true)
    expect(note).toContain('does not contain Terms or Privacy copy')
  })
})
