import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { memberErrorSentence, memberLockSentence, memberSentences } from '@/lib/securityMemberCopy'

describe('security member copy', () => {
  it('uses the lock sentence and the error sentence a member already sees', () => {
    const signIn = readFileSync('src/components/auth/SignInView.tsx', 'utf8')
    const error = readFileSync('src/app/(frontend)/error.tsx', 'utf8')
    expect(memberSentences()).toEqual([memberLockSentence, memberErrorSentence])
    expect(signIn).toContain(memberLockSentence)
    expect(error).toContain(memberErrorSentence)
  })
})
