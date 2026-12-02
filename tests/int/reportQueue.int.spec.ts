import { describe, expect, it } from 'vitest'

import { canReadReportQueue, reportQueue } from '@/lib/reportQueue'

describe('report queue', () => {
  it('lists a stored report for a moderator', () => {
    expect(canReadReportQueue({ adminRole: 'moderator' })).toBe(true)
    expect(canReadReportQueue({ adminRole: 'content-manager' })).toBe(false)
    expect(
      reportQueue([
        {
          id: 3,
          name: 'Ada',
          email: 'ada@example.com',
          errorType: 'incorrect-price',
          description: 'The price is old.',
        },
      ]),
    ).toEqual([
      {
        id: 3,
        name: 'Ada',
        email: 'ada@example.com',
        errorType: 'incorrect-price',
        description: 'The price is old.',
      },
    ])
  })
})
