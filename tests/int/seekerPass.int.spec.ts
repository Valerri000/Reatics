import { describe, expect, it } from 'vitest'

import { emptyMapFilters } from '@/lib/mapFilters'
import { seekerAlert, seekerFilter, seekerSaves, seekerSearch } from '@/lib/seekerPass'

describe('seeker pass', () => {
  it('searches, filters, saves, and stores an alert', () => {
    const search = seekerSearch({ place: 'Glendale', kind: 'lease', type: 'Office' })
    expect(search.place).toBe('Glendale')
    expect(search.kind).toBe('lease')
    expect(search.propertyType).toBe('Office')
    const filtered = seekerFilter({ ...emptyMapFilters(), kind: 'lease', propertyType: 'Flex' }, 'sale')
    expect(filtered.kind).toBe('sale')
    expect(filtered.propertyType).toBe('')
    expect(seekerSaves(null)).toBe(false)
    expect(seekerSaves({ id: 4 })).toBe(true)
    expect(seekerAlert('weekly', 3)).toEqual({
      saved: true,
      cadence: 'weekly',
      months: 3,
      senderRuns: false,
    })
  })
})
