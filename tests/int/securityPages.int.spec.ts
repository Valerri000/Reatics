import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { securityPublicPages } from '@/lib/securityPages'

describe('security pages', () => {
  it('does not add a public page for the security note', () => {
    expect(securityPublicPages()).toEqual([])
    expect(existsSync('src/app/(frontend)/security/page.tsx')).toBe(false)
    expect(existsSync('src/app/(frontend)/security-note/page.tsx')).toBe(false)
  })
})
