import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase D day 10 packet', () => {
  it('sends Vee the staging link, the click list, and the walkthrough', () => {
    const note = readFileSync('docs/phase-d-day-10-packet.md', 'utf8')
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('https://18.118.84.127/admin')
    expect(note).toContain('The certificate warning is expected.')
    expect(note).toContain('Review-day9-shell')
    expect(note).toContain('staging-owner@example.com')
    expect(note).toContain('staging-content@example.com')
    expect(note).toContain('staging-moderator@example.com')
    expect(note).toContain('staging-member@example.com')
    expect(note).toContain('docs/phase-d-day-10-clicks.md')
    expect(note).toContain('docs/phase-d-day-10-walk.md')
    expect(note).toContain('contact email sending')
    expect(note).toContain('object storage')
  })
})
