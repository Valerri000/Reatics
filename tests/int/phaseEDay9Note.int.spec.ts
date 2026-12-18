import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 note', () => {
  it('records the launch checklist', () => {
    const note = readFileSync('docs/phase-e-day-9.md', 'utf8')
    expect(note).toContain('https://github.com/Valerri000/Reatics')
    expect(note).toContain('https://77.113.55.110')
    expect(note).toContain('30 days')
    expect(note).toContain('No live card is used.')
    expect(note).toContain('Mapbox commercial quote has not arrived.')
    expect(note).toContain('Reatics <info@reatics.com>')
    expect(note).toContain('Analytics is not connected.')
    expect(note).toContain('Draft and hidden listings are not indexable.')
    expect(note).toContain('/sitemap.xml')
    expect(note).toContain('Search Console is not connected')
    expect(note).toContain('/listings/brand-glendale')
    expect(note).toContain('14 days')
    expect(note).toContain('Drupal stays in place')
    expect(note).toContain('No visual correction was recorded.')
  })
})
