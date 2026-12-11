import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { editorSeoLabels } from '@/lib/editorGuideSeo'

describe('phase E day 5 SEO note', () => {
  it('records the SEO block', () => {
    const note = readFileSync('docs/phase-e-day-5-seo.md', 'utf8')
    for (const label of editorSeoLabels()) expect(note).toContain(label)
  })
})
