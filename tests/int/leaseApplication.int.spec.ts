import { describe, expect, it } from 'vitest'

import { emptyLeaseApplication, leaseApplicationErrors, leaseApplicationPacket } from '@/lib/leaseApplication'

describe('lease application', () => {
  it('requires the business, the guarantor, and screening authorization', () => {
    const empty = leaseApplicationErrors(emptyLeaseApplication())
    expect(empty.businessName).toBeTruthy()
    expect(empty.guarantorName).toBeTruthy()
    expect(empty.authorized).toBeTruthy()
    const filled = leaseApplicationPacket({
      businessName: ' Test Co ',
      contactName: 'Alex Test',
      email: 'alex@example.com',
      phone: '555-0100',
      guarantorName: 'Alex Test',
      authorized: true,
    })
    expect(filled.businessName).toBe('Test Co')
    expect(filled.authorized).toBe(true)
  })
})
