import { describe, expect, it } from 'vitest'

import { day7Frames } from '@/lib/day7Frames'

describe('phase E day 7 frames', () => {
  it('covers the homepage, search, a listing, and a city page', () => {
    const frames = day7Frames()
    expect(frames.screens).toEqual(['homepage', 'search', 'listing', 'city'])
    expect(frames.columns).toContain('grid-cols-1')
    expect(frames.columns).toContain('md:grid-cols-2')
  })
})
