import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { securityReaders } from '@/lib/securityReaders'

describe('phase E day 6 readers note', () => {
  it('records who can see a stored record', () => {
    const note = readFileSync('docs/phase-e-day-6-readers.md', 'utf8')
    expect(note).toContain('Only an owner can read billing, the audit log, and statistics.')
    expect(securityReaders({ adminRole: 'owner' }).audit).toBe(true)
    expect(securityReaders({ adminRole: 'content-manager' }).audit).toBe(false)
  })
})
