import { listingLeftPublic } from '@/lib/listingVisibility'
import { referralCreatesCharge, referralHidesProvider, referralPayload } from '@/lib/referralRecord'
import { canceledListingHidden } from '@/lib/reviewVisibility'

export function phaseDCoworkMilestone() {
  const stored = referralPayload({
    name: 'Avery Lane',
    email: 'avery@example.com',
    message: 'A desk for two in Glendale.',
    listing: '1000-e-walnut',
    providerPhone: '555-0100',
    providerEmail: 'hidden@provider.test',
  })
  return {
    stays: canceledListingHidden('coworking') === false,
    unpublished: listingLeftPublic({ kind: 'coworking', published: false, availability: 'available' }),
    revoked: listingLeftPublic({ kind: 'coworking', verified: false, availability: 'available' }),
    status: stored.status,
    fee: stored.feePercent,
    charge: referralCreatesCharge(),
    hides: referralHidesProvider(stored),
  }
}
