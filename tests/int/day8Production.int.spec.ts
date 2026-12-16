import { describe, expect, it } from 'vitest'

import { day8BackupHold } from '@/lib/day8Production'

describe('day 8 production hold', () => {
  it('keeps daily backups and leaves production DNS unchanged', () => {
    expect(day8BackupHold()).toEqual({
      schedule: 'daily',
      retentionDays: 30,
      account: 'company',
      productionChanged: false,
      dnsChanged: false,
      switched: false,
    })
  })
})
