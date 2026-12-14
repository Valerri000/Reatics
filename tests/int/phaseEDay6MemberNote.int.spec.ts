import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { memberErrorSentence, memberLockSentence } from '@/lib/securityMemberCopy'

describe('phase E day 6 member note', () => {
  it('records the words a member would see', () => {
    const note = readFileSync('docs/phase-e-day-6-member.md', 'utf8')
    expect(note).toContain(memberLockSentence)
    expect(note).toContain(memberErrorSentence)
  })
})
