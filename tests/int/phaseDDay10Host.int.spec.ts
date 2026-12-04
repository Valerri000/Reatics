import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase D day 10 host', () => {
  it('records the staging address without a push', () => {
    const note = readFileSync('docs/phase-d-day-10-host.md', 'utf8')
    expect(note).toContain('The Phase D revision is frozen. It is not pushed.')
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('https://18.118.84.127/admin')
    expect(note).toContain('The certificate warning is expected.')
    expect(note).toContain('Review-day9-shell')
    expect(note).toContain('This revision is in the local repository.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(note).toContain('The milestone list was checked against the local revision.')
  })
})
