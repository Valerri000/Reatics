import { describe, expect, it } from 'vitest'

import { countInquiries } from '@/lib/statisticsInquiries'

describe('statistics inquiries', () => {
  it('counts inquiry records and an empty list', () => {
    expect(countInquiries([])).toBe(0)
    expect(countInquiries([{}])).toBe(1)
  })
})
