import { describe, expect, it } from 'vitest'

import { mapDrupalFile } from '@/lib/drupalFile'

describe('drupal file', () => {
  it('maps a Drupal file onto the media collection', () => {
    expect(mapDrupalFile({ filename: 'public://photos/property-1.jpg' })).toEqual({
      collection: 'media',
      filename: 'property-1.jpg',
      url: '/media/property-1.jpg',
    })
    expect(mapDrupalFile({ filename: '   ' }).url).toBe('')
  })
})
