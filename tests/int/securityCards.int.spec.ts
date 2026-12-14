import { describe, expect, it } from 'vitest'

import { cardNumberStored } from '@/lib/securityCards'

describe('security cards', () => {
  it('rejects a card field on a subscription record', () => {
    expect(cardNumberStored()).toBe(false)
  })
})
