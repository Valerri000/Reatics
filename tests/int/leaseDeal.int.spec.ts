import { describe, expect, it } from 'vitest'

import {
  airOpen,
  dealReader,
  docusignOpen,
  leaseFeeCharged,
  liveSendOpen,
  nextDecision,
  screeningOpen,
} from '@/lib/leaseDeal'

describe('lease deal', () => {
  it('records one decision and never charges the lease fee', () => {
    expect(nextDecision(null, 'approved')).toBe('approved')
    expect(nextDecision('approved', 'declined')).toBe('approved')
    expect(nextDecision(null, 'maybe')).toBe(null)
    expect(screeningOpen(null)).toBe(true)
    expect(screeningOpen('declined')).toBe(false)
    expect(airOpen(null)).toBe(false)
    expect(airOpen('approved')).toBe(true)
    expect(docusignOpen(false)).toBe(false)
    expect(docusignOpen(true)).toBe(true)
    expect(liveSendOpen('')).toBe(false)
    expect(leaseFeeCharged()).toBe(false)
  })

  it('limits a deal to the people on it', () => {
    expect(dealReader({ userId: 2, applicantId: 2 })).toBe(true)
    expect(dealReader({ userId: 3, listingAccountId: 3 })).toBe(true)
    expect(dealReader({ userId: 4, participantIds: [4] })).toBe(true)
    expect(dealReader({ userId: 9, applicantId: 2, listingAccountId: 3 })).toBe(false)
    expect(dealReader({ userId: 7, staff: true, applicantId: 2, listingAccountId: 3 })).toBe(true)
    expect(dealReader({ userId: null })).toBe(false)
  })
})
