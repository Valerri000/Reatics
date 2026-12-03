import { standingBlocksEntry } from '@/lib/accountStanding'
import { searchableListing } from '@/lib/listingApproval'
import { removalCreatesLease, removalReasons, removalUpdate } from '@/lib/listingRemoval'
import { applyQueueAction, canWorkQueues, queueActions } from '@/lib/listingQueue'
import { moderatorQueueOnly } from '@/lib/queueAccess'
import { canOpenWizard } from '@/lib/wizardAccess'
import { wizardColumns } from '@/lib/wizardLayout'

export function phaseDDay8Check() {
  const removed = removalUpdate({
    slug: '201-n-brand',
    reason: 'leased',
    leasedTo: 'North Office LLC',
    leaseAmount: '4500',
    leaseTerm: '36 months',
  })
  return {
    seekerWizard: canOpenWizard({ role: 'space-seeker', subscriptionStatus: 'active' }),
    activeWizard: canOpenWizard({ role: 'broker', subscriptionStatus: 'active' }),
    pastDueWizard: canOpenWizard({ role: 'broker', subscriptionStatus: 'past_due' }),
    waitingHidden: searchableListing({
      approved: false,
      kind: 'lease',
      availability: 'available',
      subscriptionStatus: 'active',
    }),
    reasons: removalReasons.map((item) => item.value),
    sameSlug: removed.slug,
    noindex: removed.robots,
    offSitemap: removed.sitemap,
    createsLease: removalCreatesLease(),
    queue: [...queueActions],
    moderatorQueues: canWorkQueues({ adminRole: 'moderator' }),
    managerQueues: canWorkQueues({ adminRole: 'content-manager' }),
    moderatorBilling: moderatorQueueOnly({ adminRole: 'moderator' }),
    approved: applyQueueAction('approve', { id: 1, slug: '201-n-brand', approved: false }).approved,
    blocked: standingBlocksEntry('blocked'),
    columns: wizardColumns(),
  }
}
