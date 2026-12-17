import { describe, expect, it } from 'vitest'

import { day9From, day9Vendors } from '@/lib/day9Vendors'

describe('day 9 vendors', () => {
  it('keeps Stripe in test mode and records the open vendor items', () => {
    const vendors = day9Vendors({ RESEND_API_KEY: 'connected' })
    expect(vendors.stripeTestCard).toBe('4242424242424242')
    expect(vendors.liveCard).toBe(false)
    expect(vendors.storesCard).toBe(false)
    expect(vendors.stripeCompany).toBe(true)
    expect(vendors.mapboxQuote).toBe(true)
    expect(vendors.emailConnected).toBe(true)
    expect(vendors.from).toBe(day9From)
    expect(vendors.analyticsConnected).toBe(false)
  })

  it('leaves email unconnected when the mailbox key is missing', () => {
    expect(day9Vendors({}).emailConnected).toBe(false)
  })
})
