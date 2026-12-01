export function inBrokerDirectory(account: {
  role?: string | null
  dreNumber?: string | null
  dreValidated?: boolean | null
  subscriptionStatus?: string | null
}) {
  if (account.role !== 'broker' && account.role !== 'broker-owner') return false
  if (account.subscriptionStatus !== 'active') return false
  return Boolean(account.dreNumber?.trim() && account.dreValidated)
}
