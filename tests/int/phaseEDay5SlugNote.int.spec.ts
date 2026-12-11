import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { citySlugChange } from '@/lib/editorGuideSlug'

describe('phase E day 5 slug note', () => {
  it('records the 301 that follows a slug change', () => {
    const note = readFileSync('docs/phase-e-day-5-slug.md', 'utf8')
    const change = citySlugChange('glendale', 'glendale-ca')
    expect(note).toContain('301')
    expect(note).toContain(change?.fromPath)
    expect(note).toContain(change?.toPath)
  })
})
