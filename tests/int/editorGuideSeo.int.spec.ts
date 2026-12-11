import { describe, expect, it } from 'vitest'

import { seoFieldList } from '@/fields/seo'
import { editorSeoFields, editorSeoLabels } from '@/lib/editorGuideSeo'

describe('editor guide seo', () => {
  it('lists the SEO fields on the city screen', () => {
    const labels = seoFieldList.map((field) => ('label' in field ? field.label : ''))
    expect(editorSeoFields.map((field) => field.name)).toEqual([
      'pageTitle',
      'metaDescription',
      'robots',
      'canonicalUrl',
      'h1',
      'imageAlt',
      'socialTitle',
      'socialDescription',
      'sitemap',
    ])
    expect(editorSeoLabels()).toEqual(labels)
  })
})
