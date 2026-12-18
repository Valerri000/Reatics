import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 10 milestone note', () => {
  it('records the milestone check', () => {
    const note = readFileSync('docs/phase-e-day-10-milestone.md', 'utf8')
    expect(note).toContain('https://77.113.55.110')
    expect(note).toContain('The Drupal export has not arrived')
    expect(note).toContain('zero old URLs and zero redirect rows')
    expect(note).toContain('Stripe remains the accounting source')
    expect(note).toContain('who can see it')
    expect(note).toContain('The launch checklist is written.')
  })
})
