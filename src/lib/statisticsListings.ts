export type ListingStatistic = {
  approved?: boolean | null
  availability?: string | null
}

export function listingStatisticStatus(listing: ListingStatistic) {
  if (listing.availability === 'unavailable') return 'unavailable' as const
  if (listing.approved === false) return 'waiting' as const
  return 'available' as const
}

export function countListingStatuses(listings: readonly ListingStatistic[]) {
  return listings.reduce(
    (counts, listing) => {
      counts[listingStatisticStatus(listing)] += 1
      return counts
    },
    { waiting: 0, available: 0, unavailable: 0 },
  )
}
