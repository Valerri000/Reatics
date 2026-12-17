import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 vendor note', () => {
  it('records Stripe, Mapbox, email, and analytics', () => {
    const note = readFileSync('docs/phase-e-day-9-vendors.md', 'utf8')
    expect(note).toContain('Stripe test card')
    expect(note).toContain('No live card is used')
    expect(note).toContain('Live Stripe company details are not on file.')
    expect(note).toContain('Mapbox commercial quote has not arrived.')
    expect(note).toContain('Reatics <info@reatics.com>')
    expect(note).toContain('Analytics is not connected.')
  })
})
