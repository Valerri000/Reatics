import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('listing review migration', () => {
  it('stores approval, removal, and standing', () => {
    const source = readFileSync('src/migrations/20261202_081500_listing_review.ts', 'utf8')
    const index = readFileSync('src/migrations/index.ts', 'utf8')
    expect(source).toContain('"approved"')
    expect(source).toContain('"removal_reason"')
    expect(source).toContain('"leased_to"')
    expect(source).toContain('"lease_amount"')
    expect(source).toContain('"lease_term"')
    expect(source).toContain('"standing"')
    expect(index).toContain('20261202_081500_listing_review')
  })
})
