import { describe, expect, it } from 'vitest'

import { canPublishCity } from '@/lib/editorGuideAccess'

describe('editor guide access', () => {
  it('lets an owner and a content manager publish a city', () => {
    expect(canPublishCity({ adminRole: 'owner' })).toBe(true)
    expect(canPublishCity({ adminRole: 'content-manager' })).toBe(true)
    expect(canPublishCity({ adminRole: 'moderator' })).toBe(false)
    expect(canPublishCity(null)).toBe(false)
  })
})
