import { auditEntryFields } from '@/lib/securityAuditEntry'
import { cardNumberStored } from '@/lib/securityCards'
import { deletionRequest } from '@/lib/securityDeletion'
import { securityEventLog, staysInPhaseDLog } from '@/lib/securityEventLog'
import { securityNoteOmitsLegal } from '@/lib/securityLegal'
import { memberLockSentence } from '@/lib/securityMemberCopy'
import { securityNoteText } from '@/lib/securityNoteText'
import { securityPublicPages } from '@/lib/securityPages'
import { passwordStorage } from '@/lib/securityPassword'
import { securityReaders } from '@/lib/securityReaders'
import { auditRetentionMonths } from '@/lib/securityRetention'
import { securitySessionRules } from '@/lib/securitySessionRules'
import { statisticsViewWrites } from '@/lib/securityStatistics'

const removed = deletionRequest({
  userId: 12,
  messages: [{ id: 4 }],
  audit: [{ time: '2026-12-14T16:00:00.000Z', actor: '12', action: 'sign-in', target: 'users/12' }],
})

export function phaseEDay6Check() {
  const session = securitySessionRules()
  const owner = securityReaders({ adminRole: 'owner' })
  const manager = securityReaders({ adminRole: 'content-manager' })
  const moderator = securityReaders({ adminRole: 'moderator' })
  return {
    password: passwordStorage(),
    card: cardNumberStored(),
    attempts: session.attempts,
    lockMinutes: session.lockMinutes,
    sessionHours: session.sessionHours,
    idleMinutes: session.idleMinutes,
    ownerAudit: owner.audit,
    managerAudit: manager.audit,
    moderatorBilling: moderator.billing,
    entry: auditEntryFields.join(', '),
    signIn: securityEventLog['sign-in'],
    roleChange: securityEventLog['role-change'],
    listingPublish: securityEventLog['listing-publish'],
    listingDelete: securityEventLog['listing-delete'],
    subscription: securityEventLog['subscription-change'],
    refund: securityEventLog.refund,
    redirect: securityEventLog.redirect,
    phaseDStays: staysInPhaseDLog('refund') && staysInPhaseDLog('subscription-change'),
    retentionMonths: auditRetentionMonths,
    statisticsWrites: statisticsViewWrites(),
    profileRemoved: removed.profile === null,
    messagesRemoved: removed.messages.length === 0,
    actorCleared: removed.audit[0]?.actor === null && removed.audit[0]?.target === 'users/12',
    stripeKept: removed.stripe === 'kept',
    legal: securityNoteOmitsLegal(securityNoteText()),
    member: memberLockSentence,
    publicPages: securityPublicPages().length,
  }
}
