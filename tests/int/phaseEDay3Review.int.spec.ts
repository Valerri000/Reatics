import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay3Close } from '@/lib/phaseEDay3Close'

describe('phase E day 3 review', () => {
  it('records the redirect check without a production switch', () => {
    const note = readFileSync('docs/phase-e-day-3-review.md', 'utf8')
    const close = phaseEDay3Close()
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('one old path for one Reatics path')
    expect(note).toContain('A slug change still keeps a 301.')
    expect(note).toContain('the produced list is empty')
    expect(note).toContain('myperfectworkplace.com is not switched.')
    expect(note).toContain('The Drupal site stays up.')
    expect(note).toContain('DNS is not changed.')
    expect(note).toContain('Production is not switched.')
    expect(close.mapped).toBe(true)
    expect(close.counted).toBe(true)
    expect(close.held).toBe(true)
    expect(close.frame).toBe(true)
  })
})
