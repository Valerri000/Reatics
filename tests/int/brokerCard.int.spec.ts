import { describe, expect, it } from 'vitest'

import { brokerCardFrom } from '@/lib/brokerCard'

const listed = {
  id: 8,
  role: 'broker',
  firstName: 'Ada',
  lastName: 'Lee',
  jobTitle: 'Broker',
  bio: 'Office broker',
  officePhone: '818-555-0100',
  mobilePhone: '818-555-0101',
  email: 'ada@example.com',
  company: 'Lee Co',
  dreNumber: '01234567',
  dreValidated: true,
  markets: 'Encino',
  propertyTypes: 'Office',
  subscriptionStatus: 'active',
  photoUrl: '/ada.jpg',
}

describe('broker card', () => {
  it('builds a public card only for a listed broker', () => {
    const card = brokerCardFrom(listed)
    expect(card?.href).toBe('/brokers/8')
    expect(card?.name).toBe('Ada Lee')
    expect(card?.markets).toBe('Encino')
    expect(card?.propertyTypes).toBe('Office')
    expect(
      brokerCardFrom({ ...listed, role: 'space-seeker' }),
    ).toBeNull()
    expect(brokerCardFrom({ ...listed, subscriptionStatus: 'comped', dreNumber: '' })).toBeNull()
  })
})
