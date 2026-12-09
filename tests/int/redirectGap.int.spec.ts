import { describe, expect, it } from 'vitest'

import { redirectDifference } from '@/lib/redirectCount'
import { redirectGapLines } from '@/lib/redirectGap'

describe('redirect gap', () => {
  it('lists every missing and extra path', () => {
    const diff = redirectDifference(['/a', '/b'], [{ fromPath: '/a' }, { fromPath: '/c' }])
    expect(redirectGapLines(diff)).toEqual(['missing /b', 'extra /c'])
    expect(redirectGapLines(redirectDifference([], []))).toEqual([])
  })
})
