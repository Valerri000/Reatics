import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { domainHold } from '@/lib/domainHold'

describe('phase E day 3 hold', () => {
  it('records that the old site stays up', () => {
    const note = readFileSync('docs/phase-e-day-3-hold.md', 'utf8')
    const hold = domainHold()
    expect(note).toContain('myperfectworkplace.com is not switched.')
    expect(note).toContain('The Drupal site stays up.')
    expect(note).toContain('DNS is not changed.')
    expect(hold.switched).toBe(false)
    expect(hold.drupalUp).toBe(true)
    expect(hold.dnsChanged).toBe(false)
  })
})
