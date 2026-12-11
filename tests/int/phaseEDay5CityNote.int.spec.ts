import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { cityCollectionPath } from '@/lib/editorGuideCity'

describe('phase E day 5 city note', () => {
  it('records how a new hire opens a city', () => {
    const note = readFileSync('docs/phase-e-day-5-city.md', 'utf8')
    expect(note).toContain('opens Cities in the admin')
    expect(note).toContain('sets Status to Published')
    expect(cityCollectionPath).toBe('/admin/collections/cities')
  })
})
