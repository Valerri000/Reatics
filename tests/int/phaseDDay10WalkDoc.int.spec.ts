import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase D day 10 walkthrough', () => {
  it('walks signup, a dashboard, and the add-listing wizard', () => {
    const note = readFileSync('docs/phase-d-day-10-walk.md', 'utf8')
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('Desktop and phone.')
    expect(note).toContain('Sign up, empty')
    expect(note).toContain('Sign up, error')
    expect(note).toContain('DRE number')
    expect(note).toContain('referral checkbox')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
    expect(note).toContain('three')
    expect(note).toContain('Add-listing wizard, empty')
    expect(note).toContain('Add-listing wizard, error')
    expect(note).toContain('Add-listing wizard, confirmation')
    expect(note).toContain('stays off the map')
    expect(note).toContain('leased, lost, or withdrawn')
    expect(note).toContain('A visual correction inside these screens is included in the Phase D close.')
  })
})
