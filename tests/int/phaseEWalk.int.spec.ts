import { describe, expect, it } from 'vitest'

import { phaseEEditorWalk } from '@/lib/phaseEWalk'

describe('phase E walk', () => {
  it('reuses the city page, a listing, and the map', () => {
    expect(phaseEEditorWalk()).toEqual({
      city: '/glendale',
      listing: '/listings/201-n-brand',
      map: '/map?city=Glendale',
      stops: [],
    })
  })
})
