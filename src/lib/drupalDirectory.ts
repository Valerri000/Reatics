import { inBrokerDirectory } from '@/lib/directoryRule'
import { mapDrupalUser } from '@/lib/drupalUser'

export function migratedBrokerListed(input: { mail: string; roles: string[]; dre?: string }) {
  const user = mapDrupalUser(input)
  return inBrokerDirectory({
    role: user.role,
    dreNumber: user.dreNumber,
    dreValidated: user.dreValidated,
    subscriptionStatus: 'active',
  })
}
