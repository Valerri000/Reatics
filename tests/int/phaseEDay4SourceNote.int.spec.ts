import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { statisticsSource } from '@/lib/statisticsSource'

describe('phase E day 4 source note', () => {
  it('keeps money on the revenue report', () => {
    const note = readFileSync('docs/phase-e-day-4-source.md', 'utf8')
    const source = statisticsSource()
    expect(note).toContain('Counts come from Reatics records.')
    expect(note).toContain('The Phase D revenue report stays the money view.')
    expect(note).toContain('Stripe remains the accounting source.')
    expect(source.records).toBe('reatics')
    expect(source.money).toBe('revenue-report')
    expect(source.accounting).toBe('stripe')
  })
})
