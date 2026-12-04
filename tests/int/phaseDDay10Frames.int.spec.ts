import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase D day 10 frames', () => {
  it('records signup, the dashboards, and the wizard', () => {
    const note = readFileSync('docs/phase-d-day-10-frames.md', 'utf8')
    expect(note).toContain('Sign up, empty')
    expect(note).toContain('Sign up, error')
    expect(note).toContain('DRE number')
    expect(note).toContain('referral checkbox')
    expect(note).toContain('Seeker dashboard')
    expect(note).toContain('Broker dashboard')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
    expect(note).toContain('three columns')
    expect(note).toContain('Add-listing wizard, empty')
    expect(note).toContain('Add-listing wizard, error')
    expect(note).toContain('Add-listing wizard, confirmation')
    expect(note).toContain('No change from Vee was recorded at this review.')
  })
})
