import { describe, expect, it } from 'vitest'

import { emptyMapFilters } from '@/lib/mapFilters'
import { searchSnapshot } from '@/lib/searchSnapshot'

describe('search snapshot', () => {
  it('keeps the current map search', () => {
    const snapshot = searchSnapshot({
      ...emptyMapFilters(),
      place: 'Glendale',
      kind: 'lease',
      propertyType: 'Office',
      keywords: ' retail ',
    })
    expect(snapshot).toMatchObject({ place: 'Glendale', kind: 'lease', propertyType: 'Office', keywords: 'retail' })
  })
})
