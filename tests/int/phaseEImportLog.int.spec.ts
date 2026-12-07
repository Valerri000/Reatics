import { describe, expect, it } from 'vitest'

import { importLogCount, phaseEImportLog } from '@/lib/phaseEImportLog'

describe('phase E import log', () => {
  it('stays empty until a batch is approved', () => {
    expect(phaseEImportLog).toEqual([])
    expect(importLogCount()).toBe(0)
  })
})
