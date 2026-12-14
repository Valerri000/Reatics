import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { securityNoteOmitsLegal } from '@/lib/securityLegal'

describe('phase E day 6 legal note', () => {
  it('records that the security note omits Terms and Privacy copy', () => {
    const legal = readFileSync('docs/phase-e-day-6-legal.md', 'utf8')
    const note = readFileSync('docs/security.md', 'utf8')
    expect(legal).toContain('does not contain Terms or Privacy copy')
    expect(securityNoteOmitsLegal(note)).toBe(true)
  })
})
