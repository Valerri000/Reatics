import { describe, expect, it } from 'vitest'

import { day8Page, pageComesBack } from '@/lib/day8PageRestore'

describe('day 8 page restore', () => {
  it('brings the backed-up page back', () => {
    expect(pageComesBack(day8Page)).toBe(true)
    expect(pageComesBack({ slug: 'about' })).toBe(false)
  })
})
