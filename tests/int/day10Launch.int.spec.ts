import { describe, expect, it } from 'vitest'

import { day10Launch } from '@/lib/day10Launch'

describe('day 10 launch', () => {
  it('keeps production unswitched until the checklist is accepted', () => {
    expect(day10Launch()).toEqual({
      checklistAccepted: false,
      redirectSampleApproved: false,
      listingCountApproved: false,
      switched: false,
      dnsChanged: false,
      host: 'myperfectworkplace.com',
      drupalUp: true,
    })
  })
})
