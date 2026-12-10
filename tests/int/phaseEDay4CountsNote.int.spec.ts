import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { statisticsFrames } from '@/lib/statisticsFrames'

describe('phase E day 4 counts note', () => {
  it('lists the counts and the empty screen', () => {
    const note = readFileSync('docs/phase-e-day-4-counts.md', 'utf8')
    const frames = statisticsFrames()
    expect(note).toContain('sign-ups, active subscriptions, listings by status, alerts, saved listings, inquiries, and coworking referrals')
    expect(note).toContain('waiting, available, and unavailable')
    expect(note).toContain('shows zero for each count')
    expect(frames.empty.listingsWaiting).toBe(0)
    expect(frames.counts.listingsWaiting).toBe(1)
    expect(frames.counts.inquiries).toBe(1)
  })
})
