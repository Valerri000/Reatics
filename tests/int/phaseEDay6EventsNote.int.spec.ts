import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { staysInPhaseDLog } from '@/lib/securityEventLog'

describe('phase E day 6 events note', () => {
  it('records where each event is kept', () => {
    const note = readFileSync('docs/phase-e-day-6-events.md', 'utf8')
    expect(note).toContain('listing publish')
    expect(note).toContain('A refund stays on the billing record.')
    expect(note).toContain('Billing and admin actions that Phase D already logs stay in that log.')
    expect(staysInPhaseDLog('refund')).toBe(true)
  })
})
