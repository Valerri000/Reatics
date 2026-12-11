import { describe, expect, it } from 'vitest'

import { titleChange, titleChangeSteps } from '@/lib/editorGuideTitle'

describe('editor guide title', () => {
  it('changes the title and keeps the slug', () => {
    expect(titleChange({ title: 'Glendale', slug: 'glendale' }, 'Glendale offices')).toEqual({
      title: 'Glendale offices',
      slug: 'glendale',
    })
    expect(titleChangeSteps.at(-1)).toBe('The slug stays the same, so the public address does not change.')
  })
})
