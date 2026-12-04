import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { reviewWalk } from '@/lib/reviewWalk'

describe('phase D day 9 review', () => {
  it('records the staging review without claiming the host was opened', () => {
    const note = readFileSync('docs/phase-d-day-9-review.md', 'utf8')
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('https://18.118.84.127/admin')
    expect(note).toContain('Review-day9-shell')
    expect(note).toContain('staging-owner@example.com')
    expect(note).toContain('staging-content@example.com')
    expect(note).toContain('staging-moderator@example.com')
    expect(note).toContain('staging-member@example.com')
    expect(note).toContain('4242 4242 4242 4242')
    expect(note).toContain('Do not use a live card.')
    expect(note).toContain('/billing/revenue')
    expect(note).toContain('contact email sending')
    expect(note).toContain('Terms and Privacy')
    expect(note).toContain('walkthrough for the Day 10 review')
    for (const click of reviewWalk()) {
      expect(note.toLowerCase()).toContain(click)
    }
  })
})
