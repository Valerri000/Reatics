import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { titleChange } from '@/lib/editorGuideTitle'

describe('phase E day 5 title note', () => {
  it('records that a title change leaves the slug in place', () => {
    const note = readFileSync('docs/phase-e-day-5-title.md', 'utf8')
    expect(note).toContain('leaves the slug in place')
    expect(note).toContain('The public address does not change.')
    expect(titleChange({ title: 'Glendale', slug: 'glendale' }, 'Glendale offices').slug).toBe('glendale')
  })
})
