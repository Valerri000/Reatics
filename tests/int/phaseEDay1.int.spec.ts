import { describe, expect, it } from 'vitest'

import { phaseEDay1Check } from '@/lib/phaseEDay1'

describe('phase E day 1', () => {
  it('checks the host, the empty export, and the draft hold', () => {
    expect(phaseEDay1Check()).toEqual({
      home: 'https://18.118.84.127',
      admin: 'https://18.118.84.127/admin',
      passwordKept: true,
      reviewAccepted: true,
      corrections: 0,
      exportPresent: false,
      nodes: 0,
      users: 0,
      files: 0,
      aliases: 0,
      listings: 0,
      publicUrls: 0,
      searchable: false,
      loaded: 0,
      searchRows: 0,
      log: 0,
      city: '/glendale',
      listing: '/listings/201-n-brand',
      map: '/map?city=Glendale',
      stops: 0,
    })
  })
})
