import { searchableListing } from '@/lib/listingApproval'
import { removalCreatesLease, removalReasons } from '@/lib/listingRemoval'
import { canOpenWizard } from '@/lib/wizardAccess'

export function phaseDWizardMilestone() {
  return {
    opens: canOpenWizard({ role: 'broker', subscriptionStatus: 'active' }),
    seeker: canOpenWizard({ role: 'space-seeker', subscriptionStatus: 'active' }),
    held: searchableListing({ approved: false, availability: 'available', kind: 'lease' }) === false,
    reasons: removalReasons.map((reason) => reason.value),
    lease: removalCreatesLease(),
  }
}
