import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { passwordStorage } from '@/lib/securityPassword'

describe('phase E day 6 password note', () => {
  it('records that the password is a hash', () => {
    const note = readFileSync('docs/phase-e-day-6-password.md', 'utf8')
    expect(note).toContain('The password is stored as a hash.')
    expect(note).toContain('The password itself is not stored.')
    expect(passwordStorage()).toBe('hash')
  })
})
