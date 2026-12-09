import { describe, expect, it } from 'vitest'

import { phaseEDay3Check } from '@/lib/phaseEDay3'

describe('phase E day 3', () => {
  it('checks the redirect list without switching the old site', () => {
    expect(phaseEDay3Check()).toEqual({
      status: 301,
      fromPath: '/listings/201-n-brand',
      toPath: '/listings/201-n-brand-blvd',
      sameSlug: true,
      editable: 'fromPath,toPath,statusCode',
      oneToOne: true,
      produced: 0,
      oldUrls: 0,
      missing: 0,
      extra: 0,
      switched: false,
      drupalUp: true,
      dnsChanged: false,
      empty: 0,
      one: 1,
      listing: true,
      phone: true,
      desktop: true,
    })
  })
})
