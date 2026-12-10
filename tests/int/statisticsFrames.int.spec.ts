import { describe, expect, it } from 'vitest'

import { statisticsFrames } from '@/lib/statisticsFrames'

describe('statistics frames', () => {
  it('shows an empty screen and the test counts on phone and desktop', () => {
    const frames = statisticsFrames()
    expect(frames.empty.signups).toBe(0)
    expect(frames.empty.referrals).toBe(0)
    expect(frames.counts.signups).toBe(3)
    expect(frames.counts.activeSubscriptions).toBe(2)
    expect(frames.counts.savedListings).toBe(2)
    expect(frames.columns).toContain('grid-cols-1')
    expect(frames.columns).toContain('md:grid-cols-2')
  })
})
