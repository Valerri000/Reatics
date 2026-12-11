import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { cityPublishMessage } from '@/lib/editorGuidePublish'

describe('phase E day 5 publish note', () => {
  it('records the publish check', () => {
    const note = readFileSync('docs/phase-e-day-5-publish.md', 'utf8')
    expect(note).toContain('Publishing needs a title, an H1, and a body.')
    expect(note).toContain(cityPublishMessage)
  })
})
