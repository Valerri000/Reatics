import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { securitySessionRules } from '@/lib/securitySessionRules'

describe('phase E day 6 session note', () => {
  it('records the lock and the session limits', () => {
    const note = readFileSync('docs/phase-e-day-6-session.md', 'utf8')
    expect(note).toContain('Five failed sign-ins lock the account for 15 minutes.')
    expect(note).toContain('8 hours')
    expect(note).toContain('30 minutes with no activity')
    expect(securitySessionRules().attempts).toBe(5)
  })
})
