import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseDOpenItems } from '@/lib/phaseDOpen'

describe('phase D day 10 open items', () => {
  it('lists what is still open after the freeze', () => {
    const note = readFileSync('docs/phase-d-day-10-open.md', 'utf8')
    expect(phaseDOpenItems.map((item) => item.id)).toEqual([
      'stripe-company',
      'dre-validator',
      'coworking-wording',
      'mapbox-quote',
      'sample-listings',
      'github',
      'terms',
      'privacy',
      'contact-email',
      'object-storage',
    ])
    expect(note).toContain('live Stripe company details')
    expect(note).toContain('named DRE validator')
    expect(note).toContain('coworking wording')
    expect(note).toContain('Mapbox quote')
    expect(note).toContain('sample listings')
    expect(note).toContain('company GitHub transfer')
    expect(note).toContain('Terms and Privacy copy')
    expect(note).toContain('contact email sending')
    expect(note).toContain('object storage')
    for (const item of phaseDOpenItems) {
      expect(note).toContain(item.label)
    }
  })
})
