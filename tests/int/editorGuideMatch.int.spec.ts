import { describe, expect, it } from 'vitest'

import { editorGuideMismatches, seoBlockMatchesScreen } from '@/lib/editorGuideMatch'
import { editorSeoLabels } from '@/lib/editorGuideSeo'

describe('editor guide match', () => {
  it('marks a step that is not on the city screen', () => {
    expect(seoBlockMatchesScreen()).toBe(true)
    expect(editorGuideMismatches(editorSeoLabels())).toEqual([])
    expect(editorGuideMismatches(['Page title', 'Missing field'])).toEqual(['Missing field'])
  })
})
