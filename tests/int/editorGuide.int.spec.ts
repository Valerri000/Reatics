import { describe, expect, it } from 'vitest'

import { editorGuide, editorGuideOmitsLegal, editorGuideText } from '@/lib/editorGuide'

describe('editor guide', () => {
  it('covers publishing, a title change, the SEO block, and the 301', () => {
    const guide = editorGuide()
    const text = editorGuideText()
    expect(guide.hire).toContain('without a developer')
    expect(guide.publish).toContain('Set Status to Published.')
    expect(guide.title).toContain('The slug stays the same, so the public address does not change.')
    expect(guide.seo).toContain('H1')
    expect(guide.seo).toContain('Include in sitemap')
    expect(guide.redirect).toContain('301')
    expect(text).toContain(guide.publishMessage)
    expect(text).toContain('Screenshots come from staging.')
    expect(editorGuideOmitsLegal(text)).toBe(true)
  })
})
