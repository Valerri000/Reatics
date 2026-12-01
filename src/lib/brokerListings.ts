import { listingUnavailable } from '@/lib/listingPage'
import type { ListingVisibilityInput } from '@/lib/listingVisibility'

export function brokerPageListings<T extends ListingVisibilityInput & { slug?: string | null }>(listings: T[]) {
  return listings.filter((listing) => Boolean(listing.slug?.trim()) && !listingUnavailable(listing))
}

export function visibleBrokerListings<
  T extends ListingVisibilityInput & { id: number; title: string; slug: string },
>(listings: T[], account: { subscriptionStatus?: string | null; verified?: boolean | null }) {
  return brokerPageListings(
    listings.map((listing) => ({
      ...listing,
      subscriptionStatus: account.subscriptionStatus,
      verified: listing.verified ?? account.verified,
    })),
  )
}
