export const securityEventLog = {
  'sign-in': 'audit-log',
  'role-change': 'audit-log',
  'listing-publish': 'listings',
  'listing-delete': 'audit-log',
  'subscription-change': 'subscriptions',
  refund: 'billing',
  redirect: 'redirects',
} as const

export function staysInPhaseDLog(event: 'refund' | 'subscription-change') {
  return event === 'refund' || event === 'subscription-change'
}
