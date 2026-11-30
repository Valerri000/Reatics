import { describe, expect, it } from 'vitest'

import { sharedSearchName } from '@/lib/searchName'

describe('search name', () => {
  it('uses one name for the saved search', () => {
    expect(sharedSearchName('  Glendale office  ')).toBe('Glendale office')
    expect(sharedSearchName('   ')).toBe('')
  })
})
