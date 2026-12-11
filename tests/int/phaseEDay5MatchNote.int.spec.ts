import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seoBlockMatchesScreen } from '@/lib/editorGuideMatch'

describe('phase E day 5 match note', () => {
  it('records that the guide matches the city screen', () => {
    const note = readFileSync('docs/phase-e-day-5-match.md', 'utf8')
    expect(note).toContain('fields on the city screen')
    expect(note).toContain('No SEO step is marked as a mismatch.')
    expect(seoBlockMatchesScreen()).toBe(true)
  })
})
