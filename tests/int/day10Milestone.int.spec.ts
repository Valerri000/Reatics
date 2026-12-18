import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { day10Milestone } from '@/lib/day10Milestone'

describe('day 10 milestone', () => {
  it('records the close list against the review host', () => {
    const milestone = day10Milestone()
    expect(milestone.exportPresent).toBe(false)
    expect(milestone.migratedDraft).toBe(true)
    expect(milestone.oldUrls).toBe(0)
    expect(milestone.redirects).toBe(0)
    expect(milestone.statisticsOwner).toBe(true)
    expect(milestone.statisticsManager).toBe(false)
    expect(milestone.accounting).toBe('stripe')
    expect(milestone.dnsChanged).toBe(false)
    expect(milestone.drupalUp).toBe(true)
    expect(milestone.checklistWritten).toBe(true)
    expect(readFileSync('docs/security.md', 'utf8')).toContain('Who can see it')
    expect(readFileSync('docs/phase-e-day-9.md', 'utf8')).toContain('launch checklist')
  })
})
