import { describe, expect, it } from 'vitest'

import { photoSizeMessage } from '@/lib/photoSize'

describe('photo size', () => {
  it('accepts a photo of 10 MB and rejects a larger one', () => {
    expect(photoSizeMessage(10 * 1024 * 1024)).toBe('')
    expect(photoSizeMessage(10 * 1024 * 1024 + 1)).toBe('The photo must be 10 MB or smaller.')
  })
})
