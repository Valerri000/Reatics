import { describe, expect, it } from 'vitest'

import { oldPublicPath, oldSiteHost } from '@/lib/oldPublicUrl'

describe('old public url', () => {
  it('reads a myperfectworkplace.com address as one path', () => {
    expect(oldSiteHost).toBe('myperfectworkplace.com')
    expect(oldPublicPath('https://myperfectworkplace.com/offices/glendale')).toBe('/offices/glendale')
    expect(oldPublicPath('https://www.myperfectworkplace.com/offices/glendale/')).toBe('/offices/glendale')
    expect(oldPublicPath('https://myperfectworkplace.com')).toBe('/')
    expect(oldPublicPath('/offices/glendale')).toBe('/offices/glendale')
    expect(oldPublicPath('https://reatics.com/offices/glendale')).toBe('')
    expect(oldPublicPath('')).toBe('')
  })
})
