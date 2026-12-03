import { referralStatuses, type ReferralStatus } from '@/lib/referralRecord'

export function nextReferralStatus(status: ReferralStatus): ReferralStatus {
  const index = referralStatuses.indexOf(status)
  if (index < 0 || index >= referralStatuses.length - 1) return 'settled'
  return referralStatuses[index + 1]
}

export function referralFeeTracked(status: ReferralStatus) {
  return status === 'signed' || status === 'settled'
}
