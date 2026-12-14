import { describe, expect, it } from 'vitest'

import { auditRetentionMonths } from '@/lib/securityRetention'

describe('security retention', () => {
  it('keeps audit rows for 24 months', () => {
    expect(auditRetentionMonths).toBe(24)
  })
})
