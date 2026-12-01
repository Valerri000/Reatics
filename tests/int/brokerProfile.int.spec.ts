import { describe, expect, it } from 'vitest'

import { brokerName, brokerProfileFields, profileUpdate, profileView } from '@/lib/brokerProfile'

describe('broker profile', () => {
  it('stores a photo, name, title, bio, phones, email, company, DRE, markets, and property types', () => {
    expect([...brokerProfileFields]).toEqual([
      'photo',
      'name',
      'title',
      'bio',
      'officePhone',
      'mobilePhone',
      'email',
      'company',
      'dreNumber',
      'markets',
      'propertyTypes',
    ])
    expect(brokerName({ firstName: 'Ada', lastName: 'Lee' })).toBe('Ada Lee')
    const view = profileView({
      firstName: 'Ada',
      lastName: 'Lee',
      jobTitle: 'Broker',
      bio: '  Short   bio  ',
      officePhone: '818-555-0100',
      mobilePhone: '818-555-0101',
      email: 'ada@example.com',
      company: 'Lee Co',
      dreNumber: '01234567',
      markets: 'Encino',
      propertyTypes: 'Office',
      photoUrl: ' /photo.jpg ',
    })
    expect(view.name).toBe('Ada Lee')
    expect(view.bio).toBe('Short bio')
    expect(view.photoUrl).toBe('/photo.jpg')
    expect(profileUpdate({ role: 'space-seeker', dreNumber: '01234567', firstName: 'Ada' }).dreNumber).toBeUndefined()
    expect(profileUpdate({ role: 'broker', dreNumber: '01234567', title: 'Broker' }).dreNumber).toBe('01234567')
  })
})
