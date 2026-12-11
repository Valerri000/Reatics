import { describe, expect, it } from 'vitest'

import { cityPublishErrors, cityPublishMessage } from '@/lib/editorGuidePublish'

describe('editor guide publish', () => {
  it('requires a title, an H1, and a body before publishing', () => {
    expect(cityPublishMessage).toBe('Add a title, an H1, and a body before publishing.')
    expect(cityPublishErrors({ status: 'draft', title: '', h1: '', content: '' })).toEqual([])
    expect(cityPublishErrors({ status: 'published', title: '', h1: '', content: '' }).length).toBe(3)
    expect(
      cityPublishErrors({
        status: 'published',
        title: 'Glendale',
        h1: 'Glendale',
        content: { root: { children: [{ text: 'Office space in Glendale.' }] } },
      }),
    ).toEqual([])
  })
})
