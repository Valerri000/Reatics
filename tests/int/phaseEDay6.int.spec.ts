import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay6Check } from '@/lib/phaseEDay6'
import { securityNoteText } from '@/lib/securityNoteText'

describe('phase E day 6', () => {
  it('checks the security note against the local revision', () => {
    const note = readFileSync('docs/security.md', 'utf8')
    for (const line of securityNoteText().split('\n')) {
      expect(note).toContain(line)
    }
    expect(phaseEDay6Check()).toEqual({
      password: 'hash',
      card: false,
      attempts: 5,
      lockMinutes: 15,
      sessionHours: 8,
      idleMinutes: 30,
      ownerAudit: true,
      managerAudit: false,
      moderatorBilling: false,
      entry: 'time, actor, action, target',
      signIn: 'audit-log',
      roleChange: 'audit-log',
      listingPublish: 'listings',
      listingDelete: 'audit-log',
      subscription: 'subscriptions',
      refund: 'billing',
      redirect: 'redirects',
      phaseDStays: true,
      retentionMonths: 24,
      statisticsWrites: false,
      profileRemoved: true,
      messagesRemoved: true,
      actorCleared: true,
      stripeKept: true,
      legal: true,
      member: 'This account is locked. Try again in 15 minutes.',
      publicPages: 0,
    })
  })
})
