import { brokerProfileFields } from '@/lib/brokerProfile'
import { dashboardFor, dashboardOffersAddListing } from '@/lib/dashboardLinks'
import { inBrokerDirectory } from '@/lib/directoryRule'
import { helpSlotFile, helpVideoSlots } from '@/lib/helpSlots'
import { monthlyAmountCents } from '@/lib/plans'

export function phaseDDay7Check() {
  const seeker = dashboardFor('space-seeker')
  const broker = dashboardFor('broker')
  return {
    seeker: seeker.map((link) => link.label),
    broker: broker.map((link) => link.label),
    seekerAddsListing: dashboardOffersAddListing(seeker),
    brokerAddsListing: dashboardOffersAddListing(broker),
    seekerListed: inBrokerDirectory({
      role: 'space-seeker',
      dreNumber: '01234567',
      dreValidated: true,
      subscriptionStatus: 'active',
    }),
    coworkingListed: inBrokerDirectory({
      role: 'coworking',
      dreNumber: '',
      dreValidated: false,
      subscriptionStatus: 'comped',
    }),
    compedListed: inBrokerDirectory({
      role: 'broker',
      dreNumber: '',
      dreValidated: false,
      subscriptionStatus: 'comped',
    }),
    activeListed: inBrokerDirectory({
      role: 'broker',
      dreNumber: '01234567',
      dreValidated: true,
      subscriptionStatus: 'active',
    }),
    planCents: monthlyAmountCents,
    helpFiles: helpVideoSlots.map((slot) => helpSlotFile(slot)),
    profileFields: [...brokerProfileFields],
  }
}
