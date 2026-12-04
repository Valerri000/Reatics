import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase D day 10 clicks', () => {
  it('lists what Vee clicks on staging', () => {
    const note = readFileSync('docs/phase-d-day-10-clicks.md', 'utf8')
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('No DRE number is asked.')
    expect(note).toContain('A DRE number is required.')
    expect(note).toContain('The referral checkbox is required.')
    expect(note).toContain('seeker dashboard')
    expect(note).toContain('broker dashboard')
    expect(note).toContain('active $129 plan')
    expect(note).toContain('add-listing wizard')
    expect(note).toContain('leased, lost, or withdrawn')
    expect(note).toContain('five people')
    expect(note).toContain('customer portal')
    expect(note).toContain('/billing/revenue')
    expect(note).toContain('This listing is no longer available.')
    expect(note).toContain('4242 4242 4242 4242')
    expect(note).toContain('Do not use a live card.')
  })
})
