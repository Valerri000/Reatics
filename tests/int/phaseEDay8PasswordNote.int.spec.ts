import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 8 password note', () => {
  it('records the password-reset test', () => {
    const note = readFileSync('docs/phase-e-day-8-password.md', 'utf8')
    expect(note).toContain('valeeri@myperfectworkplace.com')
    expect(note).toContain('Reatics <info@reatics.com>')
    expect(note).toContain('mailbox is connected')
    expect(note).toContain('open list')
  })
})
