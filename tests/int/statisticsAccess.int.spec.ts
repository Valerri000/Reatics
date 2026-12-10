import { describe, expect, it } from 'vitest'

import { canReadStatistics, statisticsHref } from '@/lib/statisticsAccess'

describe('statistics access', () => {
  it('lets an owner read statistics and keeps the other staff roles out', () => {
    expect(canReadStatistics({ adminRole: 'owner' })).toBe(true)
    expect(canReadStatistics({ adminRole: 'content-manager' })).toBe(false)
    expect(canReadStatistics({ adminRole: 'moderator' })).toBe(false)
    expect(canReadStatistics(null)).toBe(false)
    expect(statisticsHref({ adminRole: 'owner' })).toBe('/statistics')
    expect(statisticsHref({ adminRole: 'content-manager' })).toBe('')
    expect(statisticsHref({ adminRole: 'moderator' })).toBe('')
    expect(statisticsHref(null)).toBe('')
  })
})
