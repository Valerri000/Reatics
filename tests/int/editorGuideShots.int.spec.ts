import { describe, expect, it } from 'vitest'

import { editorGuideShotHost, editorGuideShots } from '@/lib/editorGuideShots'

describe('editor guide shots', () => {
  it('names the staging screens', () => {
    expect(editorGuideShotHost).toBe('staging')
    expect(editorGuideShots).toEqual(['cities-list', 'city-fields', 'city-seo', 'redirect-row'])
  })
})
