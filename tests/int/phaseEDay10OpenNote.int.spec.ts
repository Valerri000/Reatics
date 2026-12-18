import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 10 open note', () => {
  it('records the items that stay open', () => {
    const note = readFileSync('docs/phase-e-day-10-open.md', 'utf8')
    expect(note).toContain('Drupal export')
    expect(note).toContain('Search Console')
    expect(note).toContain('Terms and Privacy copy')
    expect(note).toContain('Mapbox quote')
    expect(note).toContain('named DRE validator')
    expect(note).toContain('coworking wording')
    expect(note).toContain('sample listings')
    expect(note).toContain('company GitHub transfer')
    expect(note).toContain('object storage')
    expect(note).toContain('named content manager')
    expect(note).toContain('Contact email sending is connected')
  })
})
