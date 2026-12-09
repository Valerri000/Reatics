import { describe, expect, it } from 'vitest'

import { slugStillRedirects } from '@/lib/slugStillRedirects'

describe('slug still redirects', () => {
  it('keeps the previous listing URL as a 301', () => {
    expect(slugStillRedirects('201-n-brand', '201-n-brand-blvd')).toEqual({
      fromPath: '/listings/201-n-brand',
      toPath: '/listings/201-n-brand-blvd',
      statusCode: 301,
    })
    expect(slugStillRedirects('201-n-brand', '201-n-brand')).toBeNull()
  })
})
