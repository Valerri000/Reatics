import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 10 launch note', () => {
  it('records that production stays unswitched', () => {
    const note = readFileSync('docs/phase-e-day-10-launch.md', 'utf8')
    expect(note).toContain('only after the launch checklist is accepted')
    expect(note).toContain('That acceptance has not happened.')
    expect(note).toContain('myperfectworkplace.com is not switched.')
    expect(note).toContain('The Drupal site is still up.')
  })
})
