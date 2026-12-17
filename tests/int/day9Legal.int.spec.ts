import { describe, expect, it } from 'vitest'

import { day9Legal, day9LegalReady } from '@/lib/day9Legal'

describe('day 9 legal', () => {
  it('keeps Terms and Privacy unpublished until the copy is in hand', () => {
    expect(day9LegalReady()).toBe(true)
    expect(day9Legal()).toEqual([
      {
        slug: 'terms',
        status: 'draft',
        robots: 'noindex',
        sitemap: false,
        published: false,
        copyInHand: false,
      },
      {
        slug: 'privacy',
        status: 'draft',
        robots: 'noindex',
        sitemap: false,
        published: false,
        copyInHand: false,
      },
    ])
  })
})
