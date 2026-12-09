import { describe, expect, it } from 'vitest'

import { redirectDifference } from '@/lib/redirectCount'

describe('redirect count', () => {
  it('counts redirect rows against the old public URLs', () => {
    expect(redirectDifference(['/a', '/b'], [{ fromPath: '/a' }])).toEqual({
      oldUrls: 2,
      redirects: 1,
      missing: ['/b'],
      extra: [],
    })
    expect(redirectDifference([], [])).toEqual({
      oldUrls: 0,
      redirects: 0,
      missing: [],
      extra: [],
    })
  })
})
