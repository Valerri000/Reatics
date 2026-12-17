import { day8Contact } from '@/lib/day8Contact'
import { day8Listing, listingComesBack } from '@/lib/day8ListingRestore'
import { day8PageMatch } from '@/lib/day8PageMatch'
import { day8Page, pageComesBack } from '@/lib/day8PageRestore'
import { day8PasswordReset, day8ReviewInbox } from '@/lib/day8PasswordReset'
import { day8BackupHold } from '@/lib/day8Production'
import { day8Screen } from '@/lib/day8Screen'

export type Day8Result = { id: string; passed: boolean }

export function phaseEDay8Results(env: { RESEND_API_KEY?: string }): Day8Result[] {
  const hold = day8BackupHold()
  const password = day8PasswordReset(env)
  const contact = day8Contact(env)
  return [
    { id: 'listing', passed: listingComesBack(day8Listing) },
    { id: 'page', passed: pageComesBack(day8Page) },
    { id: 'match', passed: day8PageMatch() },
    {
      id: 'production',
      passed:
        hold.schedule === 'daily' &&
        hold.retentionDays === 30 &&
        hold.account === 'company' &&
        hold.productionChanged === false &&
        hold.dnsChanged === false &&
        hold.switched === false,
    },
    {
      id: 'password',
      passed: password.sent && password.stored === false && password.to === day8ReviewInbox && password.from === 'Reatics <info@reatics.com>',
    },
    {
      id: 'contact',
      passed: contact.sent && contact.stored === false && contact.to === day8ReviewInbox && contact.from === 'Reatics <info@reatics.com>',
    },
    { id: 'screen', passed: day8Screen().added === 0 },
  ]
}

export function phaseEDay8Check() {
  const results = phaseEDay8Results({ RESEND_API_KEY: 'connected' })
  const passed = (id: string) => results.find((result) => result.id === id)?.passed === true
  return {
    listing: passed('listing'),
    page: passed('page'),
    match: passed('match'),
    production: passed('production'),
    password: passed('password'),
    contact: passed('contact'),
    screen: passed('screen'),
    open: results
      .filter((result) => !result.passed)
      .map((result) => result.id)
      .join(','),
  }
}
