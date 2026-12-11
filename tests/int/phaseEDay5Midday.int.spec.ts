import { describe, expect, it } from 'vitest'

import { phaseEDay5Midday } from '@/lib/phaseEDay5Midday'

describe('phase E day 5 midday', () => {
  it('checks one migrated draft, one redirect, and the statistics screen', () => {
    expect(phaseEDay5Midday()).toEqual({
      draft: true,
      redirectFrom: '/offices/glendale',
      redirectTo: '/glendale',
      redirectStatus: 301,
      statisticsOwner: true,
      statisticsSignups: 3,
    })
  })
})
