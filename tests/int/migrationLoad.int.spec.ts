import { describe, expect, it } from 'vitest'

import { loadMigratedRows, searchRowsFromImport } from '@/lib/migrationLoad'

describe('migration load', () => {
  it('does not load a row into search', () => {
    expect(loadMigratedRows({ exportPresent: true, reviewAccepted: false, rows: 4 })).toEqual({
      loaded: 0,
      reason: 'review',
    })
    expect(loadMigratedRows({ exportPresent: false, reviewAccepted: true, rows: 4 })).toEqual({
      loaded: 0,
      reason: 'export',
    })
    expect(loadMigratedRows({ exportPresent: true, reviewAccepted: true, rows: 4 })).toEqual({
      loaded: 0,
      reason: 'draft',
      held: 4,
    })
    expect(searchRowsFromImport()).toEqual([])
  })
})
