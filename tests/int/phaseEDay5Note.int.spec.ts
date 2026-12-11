import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay5Check } from '@/lib/phaseEDay5'

describe('phase E day 5 note', () => {
  it('matches the editor guide check', () => {
    const note = readFileSync('docs/phase-e-day-5.md', 'utf8')
    const check = phaseEDay5Check()
    expect(note).toContain('without a developer')
    expect(note).toContain('SEO block, a slug change, and the 301')
    expect(note).toContain('Screenshots come from staging.')
    expect(note).toContain('does not contain Terms or Privacy copy')
    expect(note).toContain('one migrated draft, one redirect, and the statistics screen')
    expect(note).toContain('ready for the Monday review')
    expect(note).toContain('The editor guide is ready for the content person.')
    expect(check.legal).toBe(true)
    expect(check.draft).toBe(true)
    expect(check.status).toBe(301)
  })
})
