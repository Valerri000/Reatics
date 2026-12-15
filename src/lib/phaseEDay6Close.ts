import { phaseEDay6Check } from '@/lib/phaseEDay6'

export function phaseEDay6Close() {
  const check = phaseEDay6Check()
  return {
    stored: check.password === 'hash' && check.card === false,
    session:
      check.attempts === 5 &&
      check.lockMinutes === 15 &&
      check.sessionHours === 8 &&
      check.idleMinutes === 30,
    audit:
      check.ownerAudit === true &&
      check.managerAudit === false &&
      check.moderatorBilling === false &&
      check.entry === 'time, actor, action, target' &&
      check.signIn === 'audit-log' &&
      check.listingDelete === 'audit-log' &&
      check.listingPublish === 'listings' &&
      check.refund === 'billing' &&
      check.subscription === 'subscriptions' &&
      check.redirect === 'redirects' &&
      check.phaseDStays === true &&
      check.retentionMonths === 24 &&
      check.statisticsWrites === false,
    deletion:
      check.profileRemoved === true &&
      check.messagesRemoved === true &&
      check.actorCleared === true &&
      check.stripeKept === true,
    legal: check.legal === true && check.member === 'This account is locked. Try again in 15 minutes.',
    page: check.publicPages === 0,
  }
}
