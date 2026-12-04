import { phaseDCoworkMilestone } from '@/lib/phaseDCoworkMilestone'
import { phaseDDirectoryMilestone } from '@/lib/phaseDDirectoryMilestone'
import { phaseDFrozen, phaseDPushed, phaseDStaging } from '@/lib/phaseDFreeze'
import { phaseDPlansMilestone } from '@/lib/phaseDPlansMilestone'
import { phaseDPortalMilestone } from '@/lib/phaseDPortalMilestone'
import { phaseDRevenueMilestone } from '@/lib/phaseDRevenueMilestone'
import { phaseDRolesMilestone } from '@/lib/phaseDRolesMilestone'
import { phaseDSavesMilestone } from '@/lib/phaseDSavesMilestone'
import { phaseDVisibilityMilestone } from '@/lib/phaseDVisibilityMilestone'
import { phaseDWizardMilestone } from '@/lib/phaseDWizardMilestone'

export function phaseDDay10Check() {
  const roles = phaseDRolesMilestone()
  const plans = phaseDPlansMilestone()
  const portal = phaseDPortalMilestone()
  const visibility = phaseDVisibilityMilestone()
  const cowork = phaseDCoworkMilestone()
  const saves = phaseDSavesMilestone()
  const directory = phaseDDirectoryMilestone()
  const wizard = phaseDWizardMilestone()
  const revenue = phaseDRevenueMilestone()
  return {
    frozen: phaseDFrozen,
    pushed: phaseDPushed,
    staging: phaseDStaging,
    roleCount: roles.roles.length,
    brokerDre: roles.brokerDre,
    coworkingReferral: roles.coworkingReferral,
    brokerCents: plans.brokerCents,
    ownerCents: plans.ownerCents,
    storesCard: plans.storesCard,
    testCard: plans.testCard,
    portal: portal.updatesCard && portal.cancels && portal.receipts && portal.session,
    ownerRefund: portal.ownerRefund,
    comped: portal.comped,
    hidden: visibility.hidden,
    answers: visibility.answers,
    samePath: visibility.samePath,
    returns: visibility.returns,
    coworkingStays: cowork.stays,
    referralFee: cowork.fee,
    five: saves.five,
    overLimit: saves.overLimit,
    alertMonths: saves.months.join(','),
    seekerDashboard: directory.seeker,
    brokerDashboard: directory.broker,
    directory: directory.listed,
    wizard: wizard.opens,
    held: wizard.held,
    removal: wizard.reasons.join(','),
    revenue: revenue.owner && revenue.source === 'stripe',
    grossCharges: revenue.grossCharges,
  }
}
