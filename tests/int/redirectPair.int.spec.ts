import { describe, expect, it } from 'vitest'

import { migrationRedirect } from '@/lib/migrationRedirect'
import { redirectIsOneToOne } from '@/lib/redirectPair'

describe('redirect pair', () => {
  it('keeps each old path pointed at one Reatics path', () => {
    const first = migrationRedirect('/offices/glendale', '/glendale')
    const second = migrationRedirect('/property/201-n-brand', '/listings/201-n-brand')
    expect(first && second && redirectIsOneToOne([first, second])).toBe(true)
    expect(first && redirectIsOneToOne([first, first])).toBe(false)
    expect(redirectIsOneToOne([])).toBe(true)
  })
})
