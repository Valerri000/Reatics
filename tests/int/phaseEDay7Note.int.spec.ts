import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay7Check } from '@/lib/phaseEDay7'

describe('phase E day 7 note', () => {
  it('matches the recorded checks', () => {
    const note = readFileSync('docs/phase-e-day-7.md', 'utf8')
    const check = phaseEDay7Check()
    expect(note).toContain('content manager')
    expect(note).toContain('alert sender does not run until the mailbox is connected')
    expect(note).toContain('No live card is used.')
    expect(note).toContain('hide check stays open')
    expect(note).toContain('zero old URLs and zero redirect rows')
    expect(note).toContain('No visual correction was recorded')
    expect(check.open).toBe('broker-hide,redirect-list')
    expect(check.editorPublish).toBe(true)
    expect(check.seekerAlert).toBe(true)
  })
})
