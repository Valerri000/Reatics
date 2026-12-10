import { phaseEDay4Check } from '@/lib/phaseEDay4'

export function phaseEDay4Close() {
  const check = phaseEDay4Check()
  return {
    counted:
      check.signups === 3 &&
      check.activeSubscriptions === 2 &&
      check.listingsWaiting === 1 &&
      check.listingsAvailable === 1 &&
      check.listingsUnavailable === 1 &&
      check.alerts === 1 &&
      check.savedListings === 2 &&
      check.inquiries === 1 &&
      check.referrals === 1 &&
      check.emptySignups === 0,
    owner: check.owner === true && check.manager === false && check.moderator === false,
    money: check.records === 'reatics' && check.money === 'revenue-report' && check.accounting === 'stripe',
    omitted: check.omitted === true && check.held === 'prospects,ads,referrals',
    frame: check.phone === true && check.desktop === true,
  }
}
