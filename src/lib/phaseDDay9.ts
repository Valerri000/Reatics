import { referralCreatesCharge, referralHidesProvider, referralPayload } from '@/lib/referralRecord'
import { referralColumns } from '@/lib/referralLayout'
import { nextReferralStatus } from '@/lib/referralStatus'
import { canReadRevenue } from '@/lib/revenueAccess'
import { revenueReport, revenueSample } from '@/lib/revenueReport'
import { reviewCardAllowed, reviewCardLive, reviewStoresCard } from '@/lib/reviewCard'
import { seekerCanSave } from '@/lib/reviewSaves'
import { canceledListingAnswers, canceledListingCopy, canceledListingHidden } from '@/lib/reviewVisibility'
import { unavailableListing } from '@/lib/listingPage'

export function phaseDDay9Check() {
  const stored = referralPayload({
    name: 'Avery Lane',
    email: 'avery@example.com',
    message: 'A desk for two in Glendale.',
    listing: '1000-e-walnut',
    providerPhone: '555-0100',
    providerEmail: 'hidden@provider.test',
  })
  const report = revenueReport(revenueSample)
  return {
    status: stored.status,
    feePercent: stored.feePercent,
    createsCharge: referralCreatesCharge(),
    hidesProvider: referralHidesProvider(stored),
    signed: nextReferralStatus('received'),
    settled: nextReferralStatus('signed'),
    ownerRevenue: canReadRevenue({ adminRole: 'owner' }),
    managerRevenue: canReadRevenue({ adminRole: 'content-manager' }),
    moderatorRevenue: canReadRevenue({ adminRole: 'moderator' }),
    source: report.source,
    newSubscriptions: report.newSubscriptions,
    activeSubscriptions: report.activeSubscriptions,
    churn: report.churn,
    compedAccounts: report.compedAccounts,
    testCard: reviewCardAllowed('4242 4242 4242 4242'),
    liveCard: reviewCardLive('4111111111111111'),
    storesCard: reviewStoresCard(),
    canceledHidden: canceledListingHidden('lease'),
    coworkingStays: canceledListingHidden('coworking'),
    canceledCopy: canceledListingCopy() === unavailableListing,
    canceledAnswers: canceledListingAnswers(),
    seekerSaves: seekerCanSave({ id: 4 }),
    signedOutSaves: seekerCanSave(null),
    columns: referralColumns(),
  }
}
