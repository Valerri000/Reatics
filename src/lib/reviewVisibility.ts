import { unavailableListing } from '@/lib/listingPage'
import { listingLeftPublic } from '@/lib/listingVisibility'

export function canceledListingHidden(kind: 'sale' | 'lease' | 'coworking') {
  return listingLeftPublic({
    kind,
    subscriptionStatus: 'canceled',
    availability: 'available',
  })
}

export function canceledListingCopy() {
  return unavailableListing
}

export function canceledListingAnswers() {
  return true
}
