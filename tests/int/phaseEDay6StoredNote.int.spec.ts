import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { securityStored } from '@/lib/securityStored'

describe('phase E day 6 stored note', () => {
  it('records the account fields', () => {
    const note = readFileSync('docs/phase-e-day-6-stored.md', 'utf8')
    expect(note).toContain('email, name, company, title, phone numbers, account role, admin role, and DRE number')
    expect(securityStored().account).toContain('email')
  })
})
