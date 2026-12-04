import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase D day 10 review', () => {
  it('records the review without claiming the host was opened', () => {
    const note = readFileSync('docs/phase-d-day-10-review.md', 'utf8')
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('click list')
    expect(note).toContain('design walkthrough')
    expect(note).toContain('open list')
    expect(note).toContain('The milestone list was checked against the local revision.')
    expect(note).toContain('No change from Vee was recorded at this review.')
    expect(note).toContain('Phase E starts after this review is accepted.')
  })
})
