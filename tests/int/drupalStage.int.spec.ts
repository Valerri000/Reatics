import { describe, expect, it } from 'vitest'

import { stageDrupalExport, stageDrupalRecords } from '@/lib/drupalStage'

describe('drupal stage', () => {
  it('writes nothing while the export is absent', () => {
    expect(stageDrupalExport()).toEqual({ staged: 0, loaded: 0 })
    expect(stageDrupalRecords(true)).toEqual({ staged: 0, loaded: 0 })
  })
})
