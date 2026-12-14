import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { securityNoteOmitsLegal } from '@/lib/securityLegal'

describe('security legal', () => {
  it('keeps Terms and Privacy copy out of the security note', () => {
    const note = readFileSync('docs/security.md', 'utf8')
    expect(securityNoteOmitsLegal(note)).toBe(true)
    expect(securityNoteOmitsLegal('Terms')).toBe(false)
    expect(securityNoteOmitsLegal('Privacy')).toBe(false)
  })
})
