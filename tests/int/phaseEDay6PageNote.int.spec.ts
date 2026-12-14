import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { securityPublicPages } from '@/lib/securityPages'

describe('phase E day 6 page note', () => {
  it('records that there is no second public page', () => {
    const note = readFileSync('docs/phase-e-day-6-page.md', 'utf8')
    expect(note).toContain('There is no second public page.')
    expect(securityPublicPages()).toEqual([])
  })
})
