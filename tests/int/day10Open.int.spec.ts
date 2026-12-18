import { describe, expect, it } from 'vitest'

import { day10Open } from '@/lib/day10Open'

describe('day 10 open list', () => {
  it('keeps the launch gaps open and drops contact email when the mailbox is connected', () => {
    expect(day10Open({ RESEND_API_KEY: 'connected' })).toEqual([
      'drupal-export',
      'search-console',
      'dns',
      'terms',
      'privacy',
      'mapbox',
      'stripe',
      'dre',
      'coworking',
      'sample-listings',
      'github',
      'object-storage',
      'content-manager',
    ])
  })

  it('keeps contact email open when the mailbox is not connected', () => {
    expect(day10Open({})).toContain('contact-email')
  })
})
