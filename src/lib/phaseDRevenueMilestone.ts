import { canReadRevenue } from '@/lib/revenueAccess'
import { revenueReport, revenueSample } from '@/lib/revenueReport'

export function phaseDRevenueMilestone() {
  const report = revenueReport(revenueSample)
  return {
    owner: canReadRevenue({ adminRole: 'owner' }),
    manager: canReadRevenue({ adminRole: 'content-manager' }),
    source: report.source,
    newSubscriptions: report.newSubscriptions,
    activeSubscriptions: report.activeSubscriptions,
    churn: report.churn,
    grossCharges: report.grossCharges,
    refunds: report.refunds,
    couponDiscounts: report.couponDiscounts,
    compedAccounts: report.compedAccounts,
  }
}
