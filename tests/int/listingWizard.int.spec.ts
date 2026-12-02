import { describe, expect, it } from 'vitest'

import { emptyWizardDraft, wizardErrors, wizardMove, wizardPayload } from '@/lib/listingWizard'

const ready = {
  ...emptyWizardDraft,
  street: '201 N Brand Blvd',
  city: 'Glendale',
  state: 'CA',
  postalCode: '91203',
  kind: 'lease',
  propertyType: 'Office',
  price: '4500',
  description: 'Office space on Brand.',
}

describe('listing wizard', () => {
  it('moves back and next, names an empty field, and confirms a complete listing', () => {
    expect(wizardMove('place', 'next')).toBe('details')
    expect(wizardMove('details', 'back')).toBe('place')
    expect(wizardMove('confirm', 'next')).toBe('confirm')
    expect(wizardErrors('place', emptyWizardDraft).street).toBe('Enter the street.')
    expect(wizardErrors('details', emptyWizardDraft).price).toBe('Enter the price.')
    expect(wizardErrors('story', emptyWizardDraft).description).toBe('Enter a description.')
    const saved = wizardPayload(ready)
    expect(saved?.approved).toBe(false)
    expect(saved?.robots).toBe('noindex')
    expect(saved?.sitemap).toBe(false)
    expect(saved?.slug).toBe('201-n-brand-blvd')
  })
})
