import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { editorGuideShotHost } from '@/lib/editorGuideShots'

describe('phase E day 5 screenshot note', () => {
  it('records that the screenshots come from staging', () => {
    const note = readFileSync('docs/phase-e-day-5-shots.md', 'utf8')
    expect(note).toContain('Screenshots come from staging.')
    expect(note).toContain('city list')
    expect(note).toContain('SEO block')
    expect(note).toContain('redirect row')
    expect(editorGuideShotHost).toBe('staging')
  })
})
