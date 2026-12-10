import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { canReadStatistics } from '@/lib/statisticsAccess'

describe('phase E day 4 access note', () => {
  it('keeps statistics to an owner', () => {
    const note = readFileSync('docs/phase-e-day-4-access.md', 'utf8')
    expect(note).toContain('Only an owner can read statistics.')
    expect(note).toContain('A content manager and a moderator cannot.')
    expect(canReadStatistics({ adminRole: 'owner' })).toBe(true)
    expect(canReadStatistics({ adminRole: 'content-manager' })).toBe(false)
    expect(canReadStatistics({ adminRole: 'moderator' })).toBe(false)
  })
})
