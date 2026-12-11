import { describe, expect, it } from 'vitest'

import { cityPublicPath, citySlugChange, citySlugSteps } from '@/lib/editorGuideSlug'

describe('editor guide slug', () => {
  it('stores a 301 when the city slug changes', () => {
    expect(cityPublicPath('glendale')).toBe('/glendale')
    expect(citySlugChange('glendale', 'glendale')).toBeNull()
    expect(citySlugChange('glendale', 'glendale-ca')).toEqual({
      fromPath: '/glendale',
      toPath: '/glendale-ca',
      statusCode: 301,
    })
    expect(citySlugSteps.at(-1)).toBe('The previous address is stored as a 301 to the new address.')
  })
})
