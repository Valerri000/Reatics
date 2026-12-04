import { dashboardFor } from '@/lib/dashboardLinks'
import { inBrokerDirectory } from '@/lib/directoryRule'

export function phaseDDirectoryMilestone() {
  const seeker = dashboardFor('space-seeker').map((link) => link.href)
  const broker = dashboardFor('broker').map((link) => link.href)
  return {
    seeker: seeker.includes('/account/favorites') && seeker.includes('/account/searches') && seeker.includes('/account/alerts'),
    broker: broker.includes('/account/listings') && broker.includes('/account/inquiries'),
    listed: inBrokerDirectory({
      role: 'broker',
      dreNumber: '01234567',
      dreValidated: true,
      subscriptionStatus: 'active',
    }),
    unvalidated: inBrokerDirectory({
      role: 'broker',
      dreNumber: '01234567',
      dreValidated: false,
      subscriptionStatus: 'active',
    }),
    inactive: inBrokerDirectory({
      role: 'broker',
      dreNumber: '01234567',
      dreValidated: true,
      subscriptionStatus: 'canceled',
    }),
  }
}
