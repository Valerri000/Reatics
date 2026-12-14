import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { auditRetentionMonths } from '@/lib/securityRetention'

describe('phase E day 6 retention note', () => {
  it('records the 24-month retention', () => {
    const note = readFileSync('docs/phase-e-day-6-retention.md', 'utf8')
    expect(note).toContain('Audit rows are kept for 24 months.')
    expect(auditRetentionMonths).toBe(24)
  })
})
