import { describe, expect, it } from 'vitest'

import { cityCollectionPath, cityDocumentPath, cityPublishSteps } from '@/lib/editorGuideCity'

describe('editor guide city', () => {
  it('opens the city collection in the admin', () => {
    expect(cityCollectionPath).toBe('/admin/collections/cities')
    expect(cityDocumentPath(4)).toBe('/admin/collections/cities/4')
    expect(cityPublishSteps).toContain('Open Cities.')
    expect(cityPublishSteps).toContain('Set Status to Published.')
    expect(cityPublishSteps).toContain('Save.')
  })
})
