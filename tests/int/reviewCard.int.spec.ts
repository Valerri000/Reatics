import { describe, expect, it } from 'vitest'

import { reviewCardAllowed, reviewCardLive, reviewStoresCard, stripeTestCard } from '@/lib/reviewCard'

describe('review card', () => {
  it('accepts the Stripe test card and refuses a live card', () => {
    expect(stripeTestCard).toBe('4242424242424242')
    expect(reviewCardAllowed('4242 4242 4242 4242')).toBe(true)
    expect(reviewCardAllowed('4111111111111111')).toBe(false)
    expect(reviewCardLive('4111111111111111')).toBe(true)
    expect(reviewCardLive(stripeTestCard)).toBe(false)
    expect(reviewStoresCard()).toBe(false)
  })
})
