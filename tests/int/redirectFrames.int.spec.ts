import { describe, expect, it } from 'vitest'

import { redirectFrames } from '@/lib/redirectFrames'

describe('redirect frames', () => {
  it('shows an empty list, one row, and a listing row', () => {
    const frames = redirectFrames()
    expect(frames.empty).toEqual([])
    expect(frames.one).toEqual([{ fromPath: '/offices/glendale', toPath: '/glendale', statusCode: 301 }])
    expect(frames.listing).toEqual([
      { fromPath: '/property/201-n-brand', toPath: '/listings/201-n-brand', statusCode: 301 },
    ])
    expect(frames.columns).toContain('grid-cols-1')
    expect(frames.columns).toContain('md:grid-cols-3')
  })
})
