import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('referral migration', () => {
  it('stores the referral, the status, and the fee', () => {
    const source = readFileSync('src/migrations/20261203_081500_referrals.ts', 'utf8')
    const index = readFileSync('src/migrations/index.ts', 'utf8')
    expect(source).toContain('"referrals"')
    expect(source).toContain('"status"')
    expect(source).toContain('"fee_percent"')
    expect(source).toContain('"referrals_id"')
    expect(source).not.toContain('provider_phone')
    expect(source).not.toContain('provider_email')
    expect(index).toContain('20261203_081500_referrals')
  })
})
