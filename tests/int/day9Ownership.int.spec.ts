import { describe, expect, it } from 'vitest'

import { day9Ownership } from '@/lib/day9Ownership'

describe('day 9 ownership', () => {
  it('records the repository, the review host, and the unchanged DNS', () => {
    expect(day9Ownership()).toEqual({
      repository: 'https://github.com/Valerri000/Reatics',
      companyOrganization: false,
      hosting: 'https://77.113.55.110',
      backupAccount: 'company',
      backupSchedule: 'daily',
      backupRetentionDays: 30,
      dnsChanged: false,
      switched: false,
      host: 'myperfectworkplace.com',
    })
  })
})
