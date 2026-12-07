import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEHostCheck } from '@/lib/phaseEHost'

describe('phase E day 1 host', () => {
  it('records the staging address without claiming the host was opened', () => {
    const note = readFileSync('docs/phase-e-day-1-host.md', 'utf8')
    const host = phaseEHostCheck()
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('https://18.118.84.127/admin')
    expect(note).toContain('Review-day9-shell')
    expect(note).toContain('staging-owner@example.com')
    expect(note).toContain('staging-content@example.com')
    expect(note).toContain('staging-moderator@example.com')
    expect(note).toContain('staging-member@example.com')
    expect(note).toContain('This check is against the local revision.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('The certificate warning is expected.')
    expect(host.passwordKept).toBe(true)
  })
})
