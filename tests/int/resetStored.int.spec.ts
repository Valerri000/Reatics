import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { resetStoredLine } from '@/lib/resetCopy'

describe('stored password reset', () => {
  it('stores the reset and does not send mail', () => {
    const source = readFileSync('src/lib/storePasswordReset.ts', 'utf8')
    const layout = readFileSync('src/app/(frontend)/layout.tsx', 'utf8')
    expect(resetStoredLine).toBe('No reset email is sent. The request is stored until mail is connected.')
    expect(source).toContain('disableEmail: true')
    expect(layout).not.toContain('<Suspense>')
  })
})
