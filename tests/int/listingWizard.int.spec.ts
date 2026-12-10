import { describe, expect, it } from 'vitest'

import {
  assignListingImages,
  emptyWizardDraft,
  listingAddressTaken,
  listingSaveTarget,
  wizardErrors,
  wizardMove,
  wizardPayload,
} from '@/lib/listingWizard'

const ready = {
  ...emptyWizardDraft,
  street: '201 N Brand Blvd',
  city: 'Glendale',
  state: 'CA',
  postalCode: '91203',
  kind: 'lease',
  propertyType: 'Office',
  price: '4500',
  pricePeriod: 'month',
  description: 'Office space on Brand.',
  photoName: 'office.jpg',
  photoSize: 1200,
  photoType: 'image/jpeg',
  photoId: 4,
}

describe('listing wizard', () => {
  it('moves back and next, names an empty field, and confirms a complete listing', () => {
    expect(wizardMove('place', 'next')).toBe('details')
    expect(wizardMove('details', 'back')).toBe('place')
    expect(wizardMove('confirm', 'next')).toBe('confirm')
    expect(wizardErrors('place', emptyWizardDraft).street).toBe('Enter the street.')
    expect(wizardErrors('details', emptyWizardDraft).price).toBe('Enter the price.')
    expect(wizardErrors('details', { ...ready, price: '4500/mo' }).price).toBe('Enter the price as a number.')
    expect(wizardErrors('details', { ...ready, pricePeriod: '' }).pricePeriod).toBe('Choose how often this price is charged.')
    expect(wizardErrors('details', { ...ready, propertyType: 'Desk' }).propertyType).toBe('Choose the property type.')
    expect(wizardErrors('details', { ...ready, kind: 'coworking', propertyType: '1–2' }).propertyType).toBeUndefined()
    expect(wizardErrors('story', emptyWizardDraft).description).toBe('Enter a description.')
    expect(wizardMove('story', 'next')).toBe('photos')
    expect(wizardMove('photos', 'next')).toBe('confirm')
    expect(wizardErrors('photos', emptyWizardDraft).photo).toBe('Add a photo of the property.')
    expect(wizardErrors('photos', { ...ready, photoName: 'office.gif', photoType: 'image/gif' }).photo).toBe(
      'Use a JPEG, PNG, or WebP photo.',
    )
    expect(
      wizardErrors('photos', {
        ...ready,
        details: [{ name: 'room.gif', size: 20, type: 'image/gif', id: 5 }],
      }).details,
    ).toBe('Use a JPEG, PNG, or WebP photo.')
    expect(wizardErrors('photos', { ...ready, photoId: 0 }).photo).toBe('Add a photo of the property.')
    const saved = wizardPayload(ready)
    expect(saved).not.toHaveProperty('photoName')
    expect(saved?.approved).toBe(false)
    expect(saved?.robots).toBe('noindex')
    expect(saved?.sitemap).toBe(false)
    expect(saved?.slug).toBe('201-n-brand-blvd')
    expect(saved?.pricePeriod).toBe('month')
    const first = assignListingImages(
      { primary: null, details: [] },
      [{ name: 'front.jpg', size: 100, type: 'image/jpeg', id: 1 }],
    )
    const second = assignListingImages(
      { primary: first.primary, details: first.details },
      [{ name: 'room.jpg', size: 120, type: 'image/jpeg', id: 2 }],
    )
    expect(second.primary?.id).toBe(1)
    expect(second.details.map((image) => image.id)).toEqual([2])
    expect(second.error).toBe('')
    expect(listingSaveTarget(6, null).action).toBe('create')
    expect(listingSaveTarget(6, { id: 10, accountId: 6, approved: false })).toMatchObject({
      action: 'update',
      id: 10,
      keepApproved: false,
    })
    expect(listingSaveTarget(6, { id: 10, accountId: 2, approved: false })).toEqual({
      action: 'reject',
      message: listingAddressTaken,
    })
  })
})
