import { describe, expect, it } from 'vitest'

import { redirectsFromExport, redirectsFromPublicUrls } from '@/lib/redirectBatch'

const urls = [
  { url: 'https://myperfectworkplace.com/property/201-n-brand', toPath: '/listings/201-n-brand' },
  { url: 'https://reatics.com/other', toPath: '/other' },
]

describe('redirect batch', () => {
  it('produces a redirect only while the export is in hand', () => {
    expect(redirectsFromPublicUrls(false, urls)).toEqual([])
    expect(redirectsFromPublicUrls(true, urls)).toEqual([
      {
        fromPath: '/property/201-n-brand',
        toPath: '/listings/201-n-brand',
        statusCode: 301,
      },
    ])
    expect(redirectsFromExport(urls)).toEqual([])
  })
})
