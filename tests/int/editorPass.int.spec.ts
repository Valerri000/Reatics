import { describe, expect, it } from 'vitest'

import { editorPublishes, editorUrlRedirect } from '@/lib/editorPass'

describe('editor pass', () => {
  it('lets a content manager publish a page and redirect the old URL', () => {
    expect(editorPublishes({ adminRole: 'content-manager' })).toBe(true)
    expect(editorPublishes({ adminRole: 'owner' })).toBe(true)
    expect(editorPublishes({ adminRole: 'moderator' })).toBe(false)
    expect(editorPublishes(null)).toBe(false)
    expect(editorUrlRedirect('about', 'about-the-office')).toEqual({
      fromPath: '/about',
      toPath: '/about-the-office',
      statusCode: 301,
    })
    expect(editorUrlRedirect('about', 'about')).toBeNull()
  })
})
