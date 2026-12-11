import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { canPublishCity } from '@/lib/editorGuideAccess'

describe('phase E day 5 access note', () => {
  it('records who can publish a city page', () => {
    const note = readFileSync('docs/phase-e-day-5-access.md', 'utf8')
    expect(note).toContain('A content manager or an owner can publish a city page.')
    expect(note).toContain('A moderator cannot.')
    expect(canPublishCity({ adminRole: 'content-manager' })).toBe(true)
    expect(canPublishCity({ adminRole: 'moderator' })).toBe(false)
  })
})
