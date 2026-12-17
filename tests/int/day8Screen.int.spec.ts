import { describe, expect, it } from 'vitest'

import { day8Screen } from '@/lib/day8Screen'

describe('day 8 screen', () => {
  it('adds no new screen', () => {
    expect(day8Screen()).toEqual({ added: 0 })
  })
})
