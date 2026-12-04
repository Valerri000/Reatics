import { describe, expect, it } from 'vitest'

import { alertIsDue, alertNoticeMessage } from '@/lib/alertMail'

describe('alert mail', () => {
  it('sends the search, the schedule, and the matches', () => {
    expect(
      alertNoticeMessage({
        name: 'filter name',
        email: 'admin@example.com',
        cadence: 'weekly',
        endsOn: '2027-03-04T04:12:31.621Z',
        link: 'http://localhost:3000/map?kind=sale&type=Office',
        listings: [],
      }),
    ).toEqual({
      from: 'Reatics <info@reatics.com>',
      to: ['admin@example.com'],
      subject: 'Reatics alert: filter name',
      text: 'filter name\nWeekly. Ends 2027-03-04.\n\nOpen this search:\nhttp://localhost:3000/map?kind=sale&type=Office\n\nNo listings match this search.',
    })
  })

  it('waits until the cadence has passed', () => {
    const sent = '2026-12-04T04:12:31.621Z'
    expect(alertIsDue({ lastSentAt: null, cadence: 'weekly', endsOn: '2027-03-04T00:00:00.000Z', now: sent })).toBe(true)
    expect(alertIsDue({ lastSentAt: sent, cadence: 'weekly', endsOn: '2027-03-04T00:00:00.000Z', now: sent })).toBe(false)
    expect(
      alertIsDue({
        lastSentAt: sent,
        cadence: 'weekly',
        endsOn: '2027-03-04T00:00:00.000Z',
        now: '2026-12-11T04:12:31.621Z',
      }),
    ).toBe(true)
    expect(
      alertIsDue({
        lastSentAt: null,
        cadence: 'weekly',
        endsOn: '2026-12-01T00:00:00.000Z',
        now: sent,
      }),
    ).toBe(false)
  })
})
